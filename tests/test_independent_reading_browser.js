'use strict';

const assert = require('assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const net = require('net');
const http = require('http');
const { spawn } = require('child_process');
const puppeteer = require('puppeteer-core');

const root = path.resolve(__dirname, '..');
const candidates = [
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/CocCoc/Browser/Application/browser.exe'
];
const executablePath = candidates.find(fs.existsSync);
assert.ok(executablePath, 'A Chromium browser executable is required');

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
function request(port, route) {
  return new Promise((resolve, reject) => {
    const req = http.get({ hostname: '127.0.0.1', port, path: route }, res => {
      const chunks = [];
      res.on('data', chunk => chunks.push(chunk));
      res.on('end', () => resolve({ status: res.statusCode, body: Buffer.concat(chunks).toString('utf8') }));
    });
    req.on('error', reject);
  });
}
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

(async () => {
  const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'toeic-reading-browser-'));
  const profileDir = fs.mkdtempSync(path.join(os.tmpdir(), 'toeic-reading-edge-'));
  const port = await getPort();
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
    fs.writeFileSync(path.join(dataDir, 'users_database.json'), '[]');
    fs.writeFileSync(path.join(dataDir, 'sessions_database.json'), '{}');
    fs.writeFileSync(path.join(dataDir, 'study_sync_store.json'), '{}');

    let ready = false;
    for (let i = 0; i < 60; i++) {
      try {
        const health = await request(port, '/health');
        if (health.status === 200) { ready = true; break; }
      } catch (_) {}
      await delay(150);
    }
    assert.ok(ready, 'Local app server must start');

    browser = await puppeteer.launch({
      executablePath,
      headless: true,
      userDataDir: profileDir,
      args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu']
    });
    const page = await browser.newPage();
    const pageErrors = [];
    const blockedArchiveRequests = [];
    page.on('pageerror', error => pageErrors.push(error.message));
    page.on('request', req => {
      if (/reading-practice-database\.js|ets2026-data\.js|\/api\/ets2026\//i.test(req.url())) {
        blockedArchiveRequests.push(req.url());
      }
    });

    await page.setViewport({ width: 1365, height: 900 });
    await page.goto('http://127.0.0.1:' + port + '/', { waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.waitForFunction(() => !!window.ToeicReadingWorkstation, { timeout: 15000 });

    const result = await page.evaluate(async () => {
      const ws = window.ToeicReadingWorkstation;
      ws.cacheDom();
      const loaded = await ws.ensureReadingDatabase(true);
      if (!loaded || !window.ReadingPracticeDatabase) throw new Error('Independent Reading bank failed to lazy-load');

      ws.showBilingual = true;
      const parts = [];
      for (const part of [5, 6, 7]) {
        ws.part = part;
        ws.currentTopic = '';
        ws.testNumber = 1;
        ws.isEts2026 = false;
        ws.currentIndex = 0;
        ws.items = [];
        await ws.loadItems();
        ws.render();
        const passage = ws.dom.passageContainer ? ws.dom.passageContainer.innerText : '';
        const questions = ws.dom.questionsContainer ? ws.dom.questionsContainer.innerText : '';
        const translationMarkers = {
          5: 'Người quản lý vận hành',
          6: 'Kính gửi cô Tran',
          7: 'Northline Travel đang tìm kiếm'
        };
        parts.push({
          part,
          itemCount: ws.items.length,
          passageChars: passage.length,
          questionChars: questions.length,
          hasVietnameseTranslation: passage.includes(translationMarkers[part]),
          hasQuestionText: questions.length > 25
        });
      }

      await ws.open({ part: 5 });
      const dropdownTopics = Array.from(
        document.querySelectorAll('#trwTestDropdown button[onclick*="selectTestOrTopic(\'subtopic\'"]')
      ).map(btn => {
        const match = (btn.getAttribute('onclick') || '').match(/selectTestOrTopic\('subtopic',\s*'([^']+)'\)/);
        return match ? match[1] : null;
      }).filter(Boolean);

      const subtopicChecks = {};
      for (const topic of ['collocations', 'email_letter', 'notice_memo', 'single_passage', 'double_passage', 'triple_passage', 'word_form', 'tenses_voice', 'prep_conj']) {
        await ws.selectTestOrTopic('subtopic', topic);
        subtopicChecks[topic] = {
          part: ws.part,
          currentTopic: ws.currentTopic,
          itemCount: ws.items.length,
          selectorLabel: ws.dom.testSelectorLabel ? ws.dom.testSelectorLabel.textContent : '',
          evidenceHidden: ws.dom.btnEvidence ? ws.dom.btnEvidence.classList.contains('hidden') : null,
          passageHasEmailVn: (ws.dom.passageContainer?.innerText || '').includes('Kính gửi cô Tran'),
          passagePreview: (ws.dom.passageContainer?.innerText || '').slice(0, 120)
        };
      }
      ws.close();

      ws.part = 6;
      ws.isEts2026 = true;
      ws.items = [];
      await ws.loadItems();
      ws.render();
      const lockedArchiveMessage = (ws.dom.passageContainer?.innerText || '').includes('tạm khóa');

      return {
        loaded,
        meta: window.ReadingPracticeDatabase.meta,
        parts,
        dropdownTopics,
        subtopicChecks,
        legacyArchiveItems: ws.items.length,
        lockedArchiveMessage
      };
    });

    assert.strictEqual(result.loaded, true);
    assert.deepStrictEqual(result.parts.map(x => x.itemCount), [40, 4, 16]);
    assert.ok(result.parts.every(x => x.passageChars > 40 && x.questionChars > 25), 'All three Reading parts must render passage/question text');
    assert.ok(result.parts.every(x => x.hasVietnameseTranslation), 'A known Vietnamese translation sentence must render in Parts 5, 6 and 7');
    const expectedSubtopics = {
      collocations: { part: 5, count: 8, evidenceHidden: true },
      email_letter: { part: 6, count: 2, evidenceHidden: false },
      notice_memo: { part: 6, count: 2, evidenceHidden: false },
      single_passage: { part: 7, count: 6, evidenceHidden: false },
      double_passage: { part: 7, count: 4, evidenceHidden: false },
      triple_passage: { part: 7, count: 6, evidenceHidden: false },
      word_form: { part: 5, count: 11, evidenceHidden: true },
      tenses_voice: { part: 5, count: 9, evidenceHidden: true },
      prep_conj: { part: 5, count: 12, evidenceHidden: true }
    };
    assert.deepStrictEqual(
      new Set(result.dropdownTopics),
      new Set(Object.keys(expectedSubtopics)),
      'Every dropdown subtopic in #trwTestDropdown must be covered'
    );
    for (const [topic, expected] of Object.entries(expectedSubtopics)) {
      const actual = result.subtopicChecks[topic];
      assert.strictEqual(actual.part, expected.part, topic + ' must resolve part ' + expected.part);
      assert.strictEqual(actual.currentTopic, topic, topic + ' must set currentTopic');
      assert.strictEqual(actual.itemCount, expected.count, topic + ' must filter to ' + expected.count + ' items');
      assert.strictEqual(actual.evidenceHidden, expected.evidenceHidden, topic + ' evidence toggle visibility mismatch');
    }
    assert.ok(result.subtopicChecks.email_letter.passageHasEmailVn, 'Switching from Part 5 to email_letter must render Part 6 Email passage');
    assert.strictEqual(result.legacyArchiveItems, 0);
    assert.strictEqual(result.lockedArchiveMessage, true);
    assert.deepStrictEqual(blockedArchiveRequests, [], 'Browser must not request private legacy ETS/Reading assets');

    const viewportChecks = [];
    for (const width of [375, 320]) {
      await page.setViewport({ width, height: 812 });
      const metrics = await page.evaluate(() => ({
        width: window.innerWidth,
        documentWidth: document.documentElement.scrollWidth,
        bodyWidth: document.body.scrollWidth
      }));
      viewportChecks.push(metrics);
      assert.ok(metrics.documentWidth <= width + 1, 'No horizontal overflow at ' + width + 'px: ' + JSON.stringify(metrics));
    }

    assert.deepStrictEqual(pageErrors, [], 'No uncaught browser page errors');
    console.log(JSON.stringify({
      result: 'PASS',
      browser: path.basename(executablePath),
      reading: result,
      viewportChecks,
      noLegacyArchiveRequests: true,
      uncaughtPageErrors: pageErrors
    }, null, 2));
  } finally {
    if (browser) await browser.close().catch(() => {});
    child.kill();
    await delay(150);
    fs.rmSync(dataDir, { recursive: true, force: true });
    fs.rmSync(profileDir, { recursive: true, force: true });
  }
})().catch(error => {
  console.error(error.stack || error);
  process.exitCode = 1;
});
