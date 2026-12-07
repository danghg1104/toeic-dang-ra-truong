'use strict';

const assert = require('assert');
const fs = require('fs');
const http = require('http');
const path = require('path');
const puppeteer = require('puppeteer-core');

const ROOT = path.resolve(__dirname, '..');
const HskExamStudio = require(path.join(ROOT, 'js', 'hsk-exam-studio.js'));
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
  const exams = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'hsk', 'exams_hsk.json'), 'utf8'));
  const allCorrect = {};
  exams.placementTest.forEach(q => { allCorrect[q.id] = q.answer; });
  const rMax = HskExamStudio.computePlacementResult(exams.placementTest, allCorrect);
  assert.strictEqual(rMax.rawCorrect, 15);
  assert.strictEqual(rMax.pct, 100);
  assert.strictEqual(rMax.recommendedLevel, 7);

  const rZero = HskExamStudio.computePlacementResult(exams.placementTest, {});
  assert.strictEqual(rZero.rawCorrect, 0);
  assert.strictEqual(rZero.recommendedLevel, 0);

  const svg = HskExamStudio.buildHskRadarSvg(rMax.radar);
  assert.ok(svg.includes('<polygon') && svg.includes('Nghe &amp; Thanh (100%)'), 'Invalid HSK Radar SVG');

  const d0 = exams.sentenceDrills[0];
  assert.strictEqual(HskExamStudio.gradeSentenceDrill(d0.tokens, d0.answer).ok, true);
  assert.strictEqual(HskExamStudio.gradeSentenceDrill(d0.tokens.slice().reverse(), d0.answer).ok, false);
  console.log('H4_UNIT_TESTS_PASS');
}

async function runBrowserE2E() {
  const staticServer = createStaticServer({ publicDir: ROOT });
  const hskMedia = createHskMediaService({
    dataDir: path.join(ROOT, 'data'),
    getCorsHeaders: staticServer.getCorsHeaders
  });
  const srv = http.createServer((req, res) => {
    const u = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    if (hskMedia.handleHskMediaRequest(req, res, u)) return;
    staticServer.serveStatic(req, res, u);
  });

  await new Promise(resolve => srv.listen(0, '127.0.0.1', resolve));
  const port = srv.address().port;
  const baseUrl = `http://127.0.0.1:${port}`;
  const exams = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'hsk', 'exams_hsk.json'), 'utf8'));

  const browser = await puppeteer.launch({
    executablePath: findBrowserExecutable(),
    headless: 'new',
    args: ['--no-sandbox', '--disable-dev-shm-usage']
  });

  try {
    const page = await browser.newPage();
    const errors = [];
    const badHttp = [];
    page.on('pageerror', e => errors.push(`PAGEERROR: ${e.message}`));
    page.on('console', m => { if (m.type() === 'error') errors.push(`CONSOLE: ${m.text()}`); });
    page.on('response', r => {
      if (r.url().startsWith(baseUrl) && r.status() >= 400) {
        badHttp.push(`${r.status()} ${r.url()}`);
      }
    });

    await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
    await page.goto(baseUrl + '/', { waitUntil: 'networkidle2', timeout: 25000 });

    if (await page.$('#vn3dHeroGuestTrialBtn')) {
      await page.click('#vn3dHeroGuestTrialBtn');
      await page.waitForSelector('#heroActionCardContainer', { visible: true, timeout: 10000 });
    }

    await page.click('[data-tab="lo-trinh"]');
    await page.waitForSelector('[data-pick-track="hsk"]', { visible: true, timeout: 10000 });
    await page.click('[data-pick-track="hsk"]');
    await page.waitForSelector('#btnHskRoadmapPlacement', { visible: true, timeout: 10000 });
    await page.click('#btnHskRoadmapPlacement');
    await page.waitForSelector('#hskSubmitPlacementBtn', { timeout: 10000 });

    // Answer all 15 placement questions correctly
    for (const q of exams.placementTest) {
      await page.click(`[data-pl-qid="${q.id}"][data-pl-opt="${q.answer}"]`);
    }
    await page.click('#hskSubmitPlacementBtn');
    await page.waitForSelector('#hskJumpPlacementTargetBtn', { timeout: 5000 });
    const radarPresent = await page.$('#hskSkillRadarSvg');
    assert.ok(radarPresent, 'Missing #hskSkillRadarSvg after submitting placement test');
    await page.screenshot({ path: path.join(ROOT, 'tests', 'h4_placement_radar.png') });

    // Switch to Split-Screen Reading Comprehension
    await page.click('#hskGoReadingFromPlacementBtn');
    await page.waitForSelector('#hskReadingPassageText', { timeout: 10000 });

    // Trigger Evidence Highlight for Q1 -> must highlight sentence s2
    await page.click('[data-ev-sid="s2"]');
    const s2Highlighted = await page.$eval('#hskSent_s2', el => el.className.includes('bg-amber-200'));
    assert.strictEqual(s2Highlighted, true, 'Evidence sentence s2 was not highlighted');

    // Click any Chinese token in the passage -> Trie lookup card must pop up
    await page.click('[data-read-tok]');
    await page.waitForSelector('#hskReadLookupCard', { timeout: 5000 });

    // Answer all 3 questions on passage 0 and submit
    for (const q of exams.splitPassages[0].questions) {
      await page.click(`[data-rd-qid="${q.id}"][data-rd-opt="${q.answer}"]`);
    }
    await page.click('#hskSubmitReadingBtn');
    const rdStat = await page.$eval('#hskReadingResultStat', el => el.textContent);
    assert.ok(rdStat.includes('3/3'), `Expected 3/3 reading score, got: ${rdStat}`);
    await page.screenshot({ path: path.join(ROOT, 'tests', 'h4_reading_split.png') });

    // Switch to Sentence Reordering / Translation drills
    await page.click('[data-exam-sub="ordering"]');
    await page.waitForSelector('#hskCheckDrillBtn', { timeout: 5000 });
    const d0 = exams.sentenceDrills[0];
    for (const tok of d0.tokens) {
      await page.evaluate(targetTok => {
        const btns = Array.from(document.querySelectorAll('#hskDrillTokenBank [data-pick-tok]:not([disabled])'));
        const hit = btns.find(b => b.textContent.trim() === targetTok.trim());
        if (hit) hit.click();
      }, tok);
    }
    await page.click('#hskCheckDrillBtn');
    await page.waitForSelector('#hskDrillFeedback', { timeout: 5000 });
    const fbTxt = await page.$eval('#hskDrillFeedback', el => el.textContent);
    assert.ok(fbTxt.includes('Chính xác tuyệt đối'), `Expected drill pass, got: ${fbTxt}`);
    await page.screenshot({ path: path.join(ROOT, 'tests', 'h4_ordering_drill.png') });

    // Close studio and verify HSK Roadmap placement KPI badge updates to HSK 7-9
    await page.click('#hskStudioCloseBtn');
    const homePlacement = await page.$eval('#hskRoadmapPlacementVal', el => el.textContent);
    assert.strictEqual(homePlacement, 'HSK 7–9');

    // Mobile 390x844 responsive check on fresh page
    const mobilePage = await browser.newPage();
    mobilePage.on('pageerror', err => errors.push(`MOBILE_PAGEERROR: ${err.message}`));
    mobilePage.on('console', m => { if (m.type() === 'error') errors.push(`MOBILE_CONSOLE: ${m.text()}`); });
    await mobilePage.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, hasTouch: true });
    await mobilePage.goto(baseUrl + '/', { waitUntil: 'networkidle2', timeout: 25000 });
    if (await mobilePage.$('#vn3dHeroGuestTrialBtn')) {
      await mobilePage.click('#vn3dHeroGuestTrialBtn');
      await mobilePage.waitForSelector('#heroActionCardContainer', { visible: true, timeout: 10000 });
    }
    await mobilePage.click('[data-tab="lo-trinh"]');
    await mobilePage.waitForSelector('#hskRoadmapRoot', { visible: true, timeout: 10000 });
    const mobileRoadmapOverflow = await mobilePage.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 4);
    assert.strictEqual(mobileRoadmapOverflow, false, 'Horizontal overflow detected on 390x844 HSK Roadmap view');
    await mobilePage.waitForFunction(() => {
      const b = document.getElementById('btnHskRoadmapPlacement');
      if (!b || b.offsetParent === null) return false;
      b.scrollIntoView({ block: 'center' });
      const r = b.getBoundingClientRect();
      return r.width > 0 && r.height > 0 && document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)?.closest('#btnHskRoadmapPlacement');
    }, { timeout: 10000 });
    await mobilePage.click('#btnHskRoadmapPlacement');
    await mobilePage.waitForSelector('#hskStudioDialog[open]', { timeout: 10000 });
    await mobilePage.waitForSelector('#hskSkillRadarSvg', { timeout: 10000 });
    const mobileRadarOverflow = await mobilePage.evaluate(() => {
      const b = document.getElementById('hskStudioBody');
      return !b || b.scrollWidth > b.clientWidth + 4;
    });
    assert.strictEqual(mobileRadarOverflow, false, 'Horizontal overflow detected on 390x844 H4 Radar view');
    await mobilePage.click('#hskGoReadingFromPlacementBtn');
    await mobilePage.waitForSelector('#hskReadingPassageText', { timeout: 10000 });
    const mobileOverflow = await mobilePage.evaluate(() => {
      const b = document.getElementById('hskStudioBody');
      return !b || b.scrollWidth > b.clientWidth + 4;
    });
    assert.strictEqual(mobileOverflow, false, 'Horizontal overflow detected on 390x844 H4 Reading view');
    await mobilePage.close();

    assert.strictEqual(badHttp.length, 0, `Bad HTTP responses: ${badHttp.join('; ')}`);
    assert.strictEqual(errors.length, 0, `Browser errors: ${errors.join('; ')}`);
    console.log('H4_BROWSER_E2E_PASS', JSON.stringify({ homePlacement, rdStat: rdStat.trim(), mobileOverflow }));
  } finally {
    await browser.close();
    await new Promise(resolve => srv.close(resolve));
  }
}

(async () => {
  runUnitTests();
  await runBrowserE2E();
})().catch(err => {
  console.error('H4_TEST_FAIL:', err);
  process.exit(1);
});
