'use strict';
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const os = require('os');
const vm = require('vm');
const net = require('net');
const http = require('http');
const { spawn } = require('child_process');

const root = path.resolve(__dirname, '..');
const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'toeic-license-gate-'));
let serverProcess;
let serverOutput = '';

function delay(ms) { return new Promise(resolve => setTimeout(resolve, ms)); }
function freePort() {
  return new Promise((resolve, reject) => {
    const server = net.createServer();
    server.once('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const port = server.address().port;
      server.close(() => resolve(port));
    });
  });
}
function request(port, urlPath, method = 'GET') {
  return new Promise((resolve, reject) => {
    const req = http.request({ hostname: '127.0.0.1', port, method, path: urlPath }, res => {
      const chunks = [];
      res.on('data', c => chunks.push(c));
      res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, body: Buffer.concat(chunks).toString('utf8') }));
    });
    req.on('error', reject);
    req.end();
  });
}

async function testWorkstationGate() {
  let audioPlays = 0;
  let audioPauses = 0;
  let audioSrc = '';
  let datasetSummaryCalls = 0;
  let datasetLoadCalls = 0;
  let container = { innerHTML: '' };

  class FakeAudio {
    constructor() { this.currentTime = 0; this.duration = 0; this.playbackRate = 1; }
    addEventListener() {}
    removeAttribute(name) { if (name === 'src') audioSrc = ''; }
    set src(value) { audioSrc = value; }
    get src() { return audioSrc; }
    play() { audioPlays++; return Promise.resolve(); }
    pause() { audioPauses++; }
  }

  const window = {
    addEventListener() {},
    SpeechRecognition: null,
    webkitSpeechRecognition: null,
    DailyDictationDatabase: {
      getSummary() { datasetSummaryCalls++; return [{ testNum: 1, lessons: [] }]; },
      async loadTest() { datasetLoadCalls++; return { lessons: [] }; }
    }
  };
  const document = {
    getElementById(id) { return id === 'licenseGateContainer' ? container : null; },
    activeElement: null
  };
  const context = {
    window, document, localStorage: { getItem() { return null; }, setItem() {} },
    Audio: FakeAudio, console, setTimeout, clearTimeout, Promise, Math, Date,
    JSON, Array, Object, String, Number, RegExp, Set, Map
  };

  vm.runInNewContext(fs.readFileSync(path.join(root, 'js/dailydictation-workstation.js'), 'utf8'), context, {
    filename: 'dailydictation-workstation.js',
    timeout: 10000
  });

  const workstation = window.DailyDictationWorkstation;
  assert.ok(workstation, 'legacy workstation module must still initialize');

  workstation.renderInto('licenseGateContainer');
  assert.match(container.innerHTML, /đang tạm khóa/i, 'the external archive must render a clear license hold');
  assert.strictEqual(datasetSummaryCalls, 0, 'the external catalog must not be read');
  assert.strictEqual(audioPlays, 0, 'rendering the lock screen must not play audio');
  assert.strictEqual(audioSrc, '', 'rendering the lock screen must not set an external audio URL');

  const opened = await workstation.openLesson(1, 'legacy-test-lesson');
  assert.strictEqual(opened, false, 'direct calls must not open an unlicensed lesson');
  assert.strictEqual(datasetLoadCalls, 0, 'direct open must not load third-party lesson JSON');

  workstation.activeLesson = {
    audioSrc: 'https://dailydictation.com/upload/toeic/sample.mp3',
    challenges: [{ audioSrc: 'https://dailydictation.com/upload/toeic/sample-sentence.mp3' }]
  };
  workstation.playCurrentSentenceAudio();
  workstation.playSentenceAtIndex(0);
  workstation.playFullAudio();
  assert.strictEqual(audioPlays, 0, 'all direct audio methods must remain disabled');
  assert.strictEqual(audioSrc, '', 'no external MP3 URL may be assigned while the license gate is closed');
  assert.ok(audioPauses >= 1, 'the gate must stop any previously playing clip');

  return {
    lockScreen: true,
    catalogNotRead: true,
    lessonNotOpened: true,
    directAudioMethodsBlocked: true
  };
}

async function testPublicRoutes() {
  fs.mkdirSync(path.join(tempDir, 'profiles'), { recursive: true });
  fs.writeFileSync(path.join(tempDir, 'users_database.json'), '[]');
  fs.writeFileSync(path.join(tempDir, 'sessions_database.json'), '{}');
  fs.writeFileSync(path.join(tempDir, 'study_sync_store.json'), '{}');

  const port = await freePort();
  serverProcess = spawn(process.execPath, [path.join(root, 'server.js')], {
    cwd: root,
    env: { ...process.env, PORT: String(port), HTTPS_PORT: '0', DATA_DIR: tempDir, NODE_ENV: 'test' },
    stdio: ['ignore', 'pipe', 'pipe']
  });
  serverProcess.stdout.on('data', chunk => serverOutput += chunk.toString());
  serverProcess.stderr.on('data', chunk => serverOutput += chunk.toString());

  let healthy = false;
  for (let i = 0; i < 80; i++) {
    try {
      const response = await request(port, '/health');
      if (response.status === 200) { healthy = true; break; }
    } catch (e) {}
    await delay(100);
  }
  assert.ok(healthy, 'isolated server did not become healthy: ' + serverOutput.slice(-2000));

  const rootPage = await request(port, '/');
  assert.strictEqual(rootPage.status, 200);
  assert.ok(!/<script[^>]+src=["'][^"']*dailydictation-toeic-data\.js/i.test(rootPage.body),
    'initial HTML must not load the unlicensed metadata dataset');
  assert.ok(!rootPage.body.includes('Bẫy đồng âm PassToeic'),
    'PassTOEIC-derived entry point must be absent from the listening tools');  assert.ok(!/<script[^>]+src=["'][^"']*ets2026-data\.js/i.test(rootPage.body),
    'official-test data module must not load into the browser');
  assert.ok(!rootPage.body.includes('Official ETS') && !rootPage.body.includes('BỘ ĐỀ THI CHÍNH THỨC ETS'),
    'the UI must not advertise the withheld archive as an official live feature');
  assert.ok(rootPage.body.includes('Kho đề Listening bên thứ ba đang tạm khóa'),
    'Listening area must show an explicit rights hold notice');
  assert.ok(rootPage.body.includes('Kho đề Reading bên thứ ba đang tạm khóa'),
    'Reading area must show an explicit rights hold notice');
  assert.ok(!rootPage.body.includes('etsArenaCardsContainer'),
    'the public mock-test cards for the withheld 10-test archive must be removed');

  const dataset = await request(port, '/js/dailydictation-toeic-data.js');
  assert.strictEqual(dataset.status, 404, 'the third-party MP3 index must not be directly served');

  const legacyLesson = await request(port, '/data/dailydictation/test_01.json');
  assert.strictEqual(legacyLesson.status, 404, 'the old third-party lesson JSON must remain private');

  const etsScript = await request(port, '/js/ets2026-data.js');
  assert.strictEqual(etsScript.status, 404, 'the official-test client bundle must not be public');
  const readingDb = await request(port, '/js/reading-practice-database.js');
  assert.strictEqual(readingDb.status, 404, 'the legacy mixed ETS Reading database must not be public');
  const etsJson = await request(port, '/data/ets2026/test01_full.json');
  assert.strictEqual(etsJson.status, 404, 'ETS full-test JSON must not be directly served');
  const etsAudio = await request(port, '/audio/ets2026/test1/E26-T01-01.mp3');
  assert.strictEqual(etsAudio.status, 404, 'ETS full-test audio must not be directly served');
  const etsImage = await request(port, '/assets/listening/ets2026/test1/p1_q01.jpg');
  assert.strictEqual(etsImage.status, 404, 'ETS full-test images must not be directly served');
  const etsListApi = await request(port, '/api/ets2026/list');
  assert.strictEqual(etsListApi.status, 403, 'ETS list API must be disabled');
  const etsTestApi = await request(port, '/api/ets2026/test/1');
  assert.strictEqual(etsTestApi.status, 403, 'ETS test API must be disabled');

  for (const recPath of [
    '/recordings/human-incoming/README.md',
    '/Recordings/Human-Incoming/README.md',
    '/%72ecordings/human-incoming/README.md',
    '/recordings/human-incoming/README.md/',
    '/recordings/human-incoming/manifest.example.json'
  ]) {
    const recRes = await request(port, recPath);
    assert.strictEqual(recRes.status, 404, recPath + ' must not be publicly served');
  }
  const recBackslashRes = await request(port, '/recordings%5Chuman-incoming%5CREADME.md');
  assert.strictEqual(recBackslashRes.status, 400, 'encoded backslash recordings path must be rejected');

  const workstation = await request(port, '/js/dailydictation-workstation.js');
  assert.strictEqual(workstation.status, 200, 'the license-gated workstation may remain available to show its hold screen');
  assert.match(workstation.body, /DAILYDICTATION_REUSE_LICENSE_CONFIRMED = false/);

  const appCore = fs.readFileSync(path.join(root, 'js/app-core.bundle.js'), 'utf8');
  assert.ok(!appCore.includes('passtoeic_listening:'), 'the PassTOEIC question pool must not ship to clients');
  assert.match(appCore, /type[\s\S]{0,200}passtoeic_listening[\s\S]{0,220}return false/i,
    'direct PassTOEIC quiz calls must be rejected');

  return {
    unlicensedDatasetNotLoaded: true,
    directDatasetRouteBlocked: true,
    externalLessonJsonPrivate: true,
    PassToeicCardRemoved: true,
    ETSArchiveModuleNotLoaded: true,
    ETSJsonAudioImageRoutesBlocked: true,
    ETSApiRoutesForbidden: true,
    recordingsIntakeBlocked: true,
    mockTestCardsRemoved: true,
    workstationLockAvailable: true
  };
}

(async () => {
  const workstation = await testWorkstationGate();
  const publicRoutes = await testPublicRoutes();
  console.log(JSON.stringify({ result: 'PASS', workstation, publicRoutes }, null, 2));
})().catch(error => {
  console.error(error.stack || error);
  console.error(serverOutput.slice(-3000));
  process.exitCode = 1;
}).finally(async () => {
  if (serverProcess) serverProcess.kill();
  await delay(100);
  fs.rmSync(tempDir, { recursive: true, force: true });
});
