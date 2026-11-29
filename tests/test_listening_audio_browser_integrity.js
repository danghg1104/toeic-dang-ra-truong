'use strict';

const assert = require('assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const net = require('net');
const { spawn } = require('child_process');
const puppeteer = require('puppeteer-core');

const root = path.resolve(__dirname, '..');
const executablePath = [
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/CocCoc/Browser/Application/browser.exe'
].find(fs.existsSync);
assert.ok(executablePath, 'A Chromium browser executable is required');

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : (entry.isFile() && /\.mp3$/i.test(entry.name) ? [full] : []);
  });
}
function getPort() {
  return new Promise((resolve, reject) => {
    const server = net.createServer();
    server.once('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const port = server.address().port;
      server.close(() => resolve(port));
    });
  });
}
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

(async () => {
  const files = walk(path.join(root, 'public', 'audio', 'listening'));
  assert.strictEqual(files.length, 91, 'Expected 91 Listening assets');
  const assets = files.map(filePath => {
    const relative = path.relative(root, filePath).split(path.sep).join('/');
    return {
      id: path.basename(filePath, '.mp3'),
      url: '/' + relative.replace(/^public\//, ''),
      bytes: fs.statSync(filePath).size
    };
  });

  const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'toeic-audio-check-'));
  const profileDir = fs.mkdtempSync(path.join(os.tmpdir(), 'toeic-audio-edge-'));
  const port = await getPort();
  const origin = 'http://127.0.0.1:' + port;
  const child = spawn(process.execPath, [path.join(root, 'server.js')], {
    cwd: root,
    env: { ...process.env, PORT: String(port), DATA_DIR: dataDir, HTTPS_PORT: '0' },
    stdio: ['ignore', 'pipe', 'pipe']
  });
  let browser;
  let serverLogs = '';
  child.stdout.on('data', chunk => serverLogs += chunk.toString());
  child.stderr.on('data', chunk => serverLogs += chunk.toString());

  try {
    fs.mkdirSync(path.join(dataDir, 'profiles'), { recursive: true });
    fs.writeFileSync(path.join(dataDir, 'users_database.json'), '[]');
    fs.writeFileSync(path.join(dataDir, 'sessions_database.json'), '{}');
    fs.writeFileSync(path.join(dataDir, 'study_sync_store.json'), '{}');

    let ready = false;
    for (let i = 0; i < 60; i++) {
      try {
        const response = await fetch(origin + '/health');
        if (response.status === 200) { ready = true; break; }
      } catch (_) {}
      await delay(150);
    }
    assert.ok(ready, 'Isolated app server must start');

    browser = await puppeteer.launch({
      executablePath,
      headless: true,
      userDataDir: profileDir,
      args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu', '--autoplay-policy=no-user-gesture-required']
    });
    const page = await browser.newPage();
    const failedRequests = [];
    const pageErrors = [];
    page.on('requestfailed', req => failedRequests.push({ url:req.url(), error:req.failure()?.errorText }));
    page.on('pageerror', error => pageErrors.push(error.message));
    page.on('console', msg => {
      if (msg.text().startsWith('AUDIO_PROGRESS ')) console.log(msg.text());
    });
    await page.goto(origin + '/', { waitUntil: 'domcontentloaded', timeout: 30000 });

    const result = await page.evaluate(async assetsToCheck => {
      const audio = new Audio();
      audio.preload = 'auto';
      audio.muted = true;
      audio.playbackRate = 16;
      const passed = [];
      const failed = [];
      const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

      for (let i = 0; i < assetsToCheck.length; i++) {
        const asset = assetsToCheck[i];
        try {
          audio.pause();
          audio.removeAttribute('src');
          audio.load();
          audio.src = asset.url;

          const metadata = new Promise((resolve, reject) => {
            const timeout = setTimeout(() => reject(new Error('metadata timeout')), 6000);
            audio.addEventListener('loadedmetadata', () => {
              clearTimeout(timeout);
              resolve();
            }, { once: true });
            audio.addEventListener('error', () => {
              clearTimeout(timeout);
              reject(new Error('media error code ' + (audio.error?.code || 'unknown')));
            }, { once: true });
          });
          audio.load();
          await metadata;

          if (!Number.isFinite(audio.duration) || audio.duration <= 0.5) {
            throw new Error('invalid duration: ' + audio.duration);
          }
          if (audio.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) {
            await new Promise((resolve, reject) => {
              const timeout = setTimeout(() => reject(new Error('audio data timeout')), 4000);
              audio.addEventListener('canplay', () => {
                clearTimeout(timeout);
                resolve();
              }, { once: true });
              audio.addEventListener('error', () => {
                clearTimeout(timeout);
                reject(new Error('media decode error'));
              }, { once: true });
            });
          }

          const startTime = audio.currentTime;
          await audio.play();
          await sleep(450);
          const playedSeconds = audio.currentTime - startTime;
          const isPlaying = !audio.paused && !audio.ended;
          if (!isPlaying || !(playedSeconds > 0)) {
            throw new Error('playback did not advance (paused=' + audio.paused + ', delta=' + playedSeconds + ')');
          }
          const durationSeconds = Number(audio.duration.toFixed(3));
          passed.push({
            id: asset.id,
            bytes: asset.bytes,
            durationSeconds,
            playbackAdvanceSeconds: Number(playedSeconds.toFixed(3)),
            decodedAndPlaying: true
          });
        } catch (error) {
          failed.push({ id:asset.id, url:asset.url, error:error.message });
        } finally {
          audio.pause();
          audio.removeAttribute('src');
          audio.load();
        }
        if ((i + 1) % 10 === 0 || i === assetsToCheck.length - 1) {
          console.log('AUDIO_PROGRESS ' + (i + 1) + '/' + assetsToCheck.length + ' passed=' + passed.length + ' failed=' + failed.length);
        }
      }

      return { passed, failed };
    }, assets);

    const totalBytes = result.passed.reduce((sum, item) => sum + item.bytes, 0);
    const totalDurationSeconds = result.passed.reduce((sum, item) => sum + item.durationSeconds, 0);
    const report = {
      schemaVersion: 1,
      generatedAt: new Date().toISOString(),
      method: 'Microsoft Edge HTMLMediaElement metadata load, decoder readiness, and playback-time advance for each asset',
      result: result.failed.length === 0 && result.passed.length === assets.length ? 'PASS' : 'FAIL',
      summary: {
        filesFound: assets.length,
        filesDecodedAndPlayed: result.passed.length,
        failedFiles: result.failed.length,
        totalBytes,
        totalMiB: Number((totalBytes / 1024 / 1024).toFixed(2)),
        totalDurationSeconds: Number(totalDurationSeconds.toFixed(3))
      },
      failures: result.failed,
      assets: result.passed
    };
    fs.writeFileSync(path.join(root, 'data', 'listening_audio_integrity_report.json'), JSON.stringify(report, null, 2) + '\n', 'utf8');

    const summary = {
      result: report.result,
      browser: path.basename(executablePath),
      ...report.summary,
      failures: result.failed.slice(0, 10),
      pageErrors
    };
    console.log(JSON.stringify(summary, null, 2));
    assert.strictEqual(report.result, 'PASS');
    assert.deepStrictEqual(pageErrors, []);
  } finally {
    if (browser) await browser.close().catch(() => {});
    child.kill();
    await delay(100);
    fs.rmSync(dataDir, { recursive:true, force:true });
    fs.rmSync(profileDir, { recursive:true, force:true });
  }
})().catch(error => {
  console.error(error.stack || error);
  process.exitCode = 1;
});
