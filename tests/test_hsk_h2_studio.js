'use strict';

const assert = require('assert');
const fs = require('fs');
const http = require('http');
const path = require('path');
const puppeteer = require('puppeteer-core');

const ROOT = path.resolve(__dirname, '..');
const HskStrokeStudio = require(path.join(ROOT, 'js', 'hsk-stroke-studio.js'));
const { createStaticServer } = require(path.join(ROOT, 'lib', 'static-server.js'));
const { createHskMediaService } = require(path.join(ROOT, 'lib', 'hsk-media-service.js'));

function findBrowserExecutable() {
  const candidates = [
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files\\CocCoc\\Browser\\Application\\browser.exe'
  ];
  const found = candidates.find(p => fs.existsSync(p));
  assert.ok(found, 'No Chromium/Edge/Chrome browser binary found');
  return found;
}

function runUnitTests() {
  const strokesH1 = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'hsk', 'strokes_h1.json'), 'utf8'));
  const yiMed = strokesH1['一'].medians[0];
  const svgYi = HskStrokeStudio.fontMedianToSvg(yiMed);
  // Slight realistic mouse wobble (~15px) along correct stroke should pass cleanly
  const validDraw = svgYi.map(([x, y], idx) => [x + (idx % 2 === 0 ? 8 : -8), y + 10]);
  const resOk = HskStrokeStudio.gradeStroke(validDraw, yiMed, { coarse: false });
  assert.strictEqual(resOk.ok, true, `Expected valid stroke to pass: ${JSON.stringify(resOk)}`);
  assert.ok(resOk.score >= 75, `Expected score >= 75, got ${resOk.score}`);

  // Drawing backwards (right-to-left) must be rejected as wrong direction
  const revDraw = svgYi.slice().reverse();
  const resRev = HskStrokeStudio.gradeStroke(revDraw, yiMed, { coarse: false });
  assert.strictEqual(resRev.ok, false);
  assert.strictEqual(resRev.reason, 'direction', `Expected direction rejection, got ${JSON.stringify(resRev)}`);

  // Accidental tiny tap must be rejected as short
  const shortDraw = [svgYi[0], [svgYi[0][0] + 5, svgYi[0][1] + 4]];
  const resShort = HskStrokeStudio.gradeStroke(shortDraw, yiMed);
  assert.strictEqual(resShort.ok, false);
  assert.strictEqual(resShort.reason, 'short');

  // Shifted off-grid stroke must fail position check
  const badPosDraw = svgYi.map(([x, y]) => [x, y + 320]);
  const resPos = HskStrokeStudio.gradeStroke(badPosDraw, yiMed);
  assert.strictEqual(resPos.ok, false);
  assert.strictEqual(resPos.reason, 'position');

  // F1: Compound Pinyin sequence & tone-4/tone-5 audio uniqueness
  const py = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'hsk', 'hsk0_pinyin.json'), 'utf8'));
  assert.deepStrictEqual(HskStrokeStudio.detectAllSyllableFiles('jīntiān', py.syllables), ['jin1.mp3', 'tian1.mp3']);
  assert.deepStrictEqual(HskStrokeStudio.detectAllSyllableFiles('gōngzuò', py.syllables), ['gong1.mp3', 'zuo4.mp3']);
  assert.deepStrictEqual(HskStrokeStudio.detectAllSyllableFiles('bù xìng', py.syllables), ['bu4.mp3', 'xing4.mp3']);
  const crypto = require('crypto');
  const mp3Dir = path.join(ROOT, 'data', 'hsk_raw', 'audio', 'mp3-chinese-pinyin', 'mp3');
  for (const [a, b] of [['ao1.mp3', 'ao4.mp3'], ['lian1.mp3', 'lian4.mp3'], ['ma1.mp3', 'ma5.mp3']]) {
    const ha = crypto.createHash('md5').update(fs.readFileSync(path.join(mp3Dir, a))).digest('hex');
    const hb = crypto.createHash('md5').update(fs.readFileSync(path.join(mp3Dir, b))).digest('hex');
    assert.notStrictEqual(ha, hb, `Audio ${a} and ${b} must differ`);
  }

  console.log('H2_UNIT_TESTS_PASS');
}

async function runBrowserTests() {
  const staticServer = createStaticServer({ publicDir: ROOT });
  const hskMedia = createHskMediaService({
    dataDir: path.join(ROOT, 'data'),
    getCorsHeaders: staticServer.getCorsHeaders
  });
  const srv = http.createServer((req, res) => {
    const u = new URL(req.url, 'http://localhost');
    const reqPath = decodeURIComponent(u.pathname);
    if (hskMedia.handleHskMediaRequest(req, res, reqPath)) return;
    staticServer.serveStatic(req, res, reqPath);
  });

  await new Promise(resolve => srv.listen(0, '127.0.0.1', resolve));
  const port = srv.address().port;
  const baseUrl = `http://127.0.0.1:${port}`;
  const strokesH1 = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'hsk', 'strokes_h1.json'), 'utf8'));

  const browser = await puppeteer.launch({
    executablePath: findBrowserExecutable(),
    headless: 'new',
    args: ['--no-sandbox', '--disable-dev-shm-usage']
  });

  try {
    const page = await browser.newPage();
    const errors = [];
    const failedUrls = [];
    page.on('pageerror', err => errors.push(`PAGEERROR: ${err.message}`));
    page.on('console', msg => {
      if (msg.type() === 'error') errors.push(`CONSOLE_ERROR: ${msg.text()}`);
    });
    page.on('response', res => {
      const u = res.url();
      if (u.startsWith(baseUrl) && (u.includes('/data/hsk/') || u.includes('/api/hsk/') || u.includes('hsk-stroke-studio')) && res.status() >= 400) {
        failedUrls.push(`${res.status()} ${u}`);
      }
    });

    await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
    await page.goto(baseUrl + '/', { waitUntil: 'networkidle2', timeout: 25000 });

    // Dismiss 3D Landing overlay via real guest trial CTA when shown
    const guestBtn = await page.$('#vn3dHeroGuestTrialBtn');
    if (guestBtn) {
      await page.click('#vn3dHeroGuestTrialBtn');
      await page.waitForFunction(() => {
        const btn = document.getElementById('btnOpenHskStudioHero');
        if (!btn) return false;
        const r = btn.getBoundingClientRect();
        return r.width > 0 && r.height > 0 && document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)?.closest('#btnOpenHskStudioHero');
      }, { timeout: 10000 });
    }

    // Open HSK Studio directly via the Home hero launcher button
    await page.waitForSelector('#btnOpenHskStudioHero', { timeout: 10000 });
    await page.click('#btnOpenHskStudioHero');
    await page.waitForSelector('#hskStudioDialog[open]', { timeout: 10000 });
    await page.waitForSelector('#hskStrokeSvg line', { timeout: 10000 });
    await page.waitForSelector('#hskCharGrid button', { timeout: 10000 });

    // Pick character "一" (1 stroke) in the picker to test real pointer rejection + completion
    await page.evaluate(() => {
      window.HskStrokeStudio.selectChar('一', false);
    });
    await page.waitForFunction(() => {
      const fb = document.getElementById('hskStrokeFeedback');
      return fb && fb.textContent.includes('1/1');
    }, { timeout: 6000 });

    const rect = await page.$eval('#hskStrokeSvg', el => {
      const r = el.getBoundingClientRect();
      return { left: r.left, top: r.top, width: r.width, height: r.height };
    });

    const svgPts = HskStrokeStudio.fontMedianToSvg(strokesH1['一'].medians[0]).map(([x, y]) => [
      rect.left + (x / 1024) * rect.width,
      rect.top + (y / 1024) * rect.height
    ]);

    // 1) Draw BACKWARDS first -> must trigger direction rejection
    const rev = svgPts.slice().reverse();
    await page.mouse.move(rev[0][0], rev[0][1]);
    await page.mouse.down();
    for (let i = 1; i < rev.length; i++) {
      await page.mouse.move(rev[i][0], rev[i][1], { steps: 3 });
    }
    await page.mouse.up();

    const errMsg = await page.$eval('#hskStrokeFeedback', el => el.textContent);
    assert.ok(errMsg.includes('Ngược chiều'), `Expected reverse stroke feedback, got: ${errMsg}`);

    // 2) Draw FORWARD accurately -> must complete character & save mastery
    await page.mouse.move(svgPts[0][0], svgPts[0][1]);
    await page.mouse.down();
    for (let i = 1; i < svgPts.length; i++) {
      await page.mouse.move(svgPts[i][0], svgPts[i][1], { steps: 3 });
    }
    await page.mouse.up();

    const okMsg = await page.$eval('#hskStrokeFeedback', el => el.textContent);
    assert.ok(okMsg.includes('Hoàn thành chữ "一"'), `Expected completion feedback, got: ${okMsg}`);
    const masteredStored = await page.evaluate(() => JSON.parse(localStorage.getItem('hsk_stroke_mastered_v1') || '{}'));
    assert.ok(masteredStored['一'] && masteredStored['一'].score >= 80, 'Mastery not saved in localStorage');

    // Switch back to "我" for a crisp visual QA desktop screenshot
    await page.evaluate(() => {
      window.HskStrokeStudio.selectChar('我', false);
    });
    await page.waitForFunction(() => {
      const fb = document.getElementById('hskStrokeFeedback');
      return fb && fb.textContent.includes('1/7');
    }, { timeout: 6000 });
    await page.screenshot({ path: path.join(ROOT, 'tests', 'h2_strokes_desktop.png') });

    // Switch to HSK 0 · Pinyin & Tones tab
    await page.click('#hskTabBtnPinyin');
    await page.waitForSelector('#hskPySyllableGrid button', { timeout: 10000 });
    const syllCount = await page.$$eval('#hskPySyllableGrid button', els => els.length);
    assert.ok(syllCount >= 400, `Expected >=400 syllables rendered, got ${syllCount}`);

    // Trigger real tone audio & answer mini tone quiz
    await page.click('[data-play-py="ma1.mp3"]');
    await page.click('[data-quiz-opt]');
    await page.screenshot({ path: path.join(ROOT, 'tests', 'h2_pinyin_desktop.png') });

    // Verify Mobile 390x844 on a clean touch viewport from entry through stroke grid
    const mobilePage = await browser.newPage();
    mobilePage.on('pageerror', err => errors.push(`MOBILE_PAGEERROR: ${err.message}`));
    mobilePage.on('console', msg => {
      if (msg.type() === 'error') errors.push(`MOBILE_CONSOLE_ERROR: ${msg.text()}`);
    });
    await mobilePage.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, hasTouch: true });
    await mobilePage.goto(baseUrl + '/', { waitUntil: 'networkidle2', timeout: 25000 });
    const mobGuest = await mobilePage.$('#vn3dHeroGuestTrialBtn');
    if (mobGuest) {
      await mobilePage.click('#vn3dHeroGuestTrialBtn');
      await mobilePage.waitForFunction(() => {
        const btn = document.getElementById('btnOpenHskStudioHero');
        if (!btn) return false;
        btn.scrollIntoView({ block: 'center' });
        const r = btn.getBoundingClientRect();
        return r.width > 0 && r.height > 0 && document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)?.closest('#btnOpenHskStudioHero');
      }, { timeout: 10000 });
    }
    await mobilePage.click('#btnOpenHskStudioHero');
    await mobilePage.waitForSelector('#hskStudioDialog[open]', { timeout: 10000 });
    await mobilePage.waitForSelector('#hskStrokeSvg line', { timeout: 10000 });
    const mobileStats = await mobilePage.evaluate(() => {
      const svg = document.getElementById('hskStrokeSvg');
      const box = document.querySelector('.hsk-grid-box');
      const dlg = document.getElementById('hskStudioDialog');
      return {
        touchSvg: getComputedStyle(svg).touchAction,
        touchBox: getComputedStyle(box).touchAction,
        dlgWidth: dlg.getBoundingClientRect().width,
        winWidth: window.innerWidth,
        bodyOverflowX: document.getElementById('hskStudioBody').scrollWidth > document.getElementById('hskStudioBody').clientWidth + 2
      };
    });
    assert.strictEqual(mobileStats.touchSvg, 'none', 'SVG touch-action must be none on mobile');
    assert.strictEqual(mobileStats.touchBox, 'none', 'Grid box touch-action must be none on mobile');
    assert.ok(mobileStats.dlgWidth <= mobileStats.winWidth, `Dialog wider than viewport: ${JSON.stringify(mobileStats)}`);
    await mobilePage.screenshot({ path: path.join(ROOT, 'tests', 'h2_strokes_mobile.png') });
    await mobilePage.close();

    assert.strictEqual(failedUrls.length, 0, `HTTP errors on HSK resources: ${failedUrls.join('; ')}`);
    assert.strictEqual(errors.length, 0, `Console/Page errors detected: ${errors.join('; ')}`);
    console.log('H2_BROWSER_E2E_PASS', JSON.stringify({ syllCount, mobileStats, masteredKeys: Object.keys(masteredStored) }));
  } finally {
    await browser.close();
    await new Promise(resolve => srv.close(resolve));
  }
}

(async () => {
  runUnitTests();
  await runBrowserTests();
})().catch(err => {
  console.error('H2_TEST_FAIL:', err);
  process.exit(1);
});
