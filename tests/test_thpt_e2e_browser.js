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
assert.ok(executablePath, 'A Chromium/Edge executable is required for E2E verification');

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
  const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'thpt-e2e-data-'));
  const profileDir = fs.mkdtempSync(path.join(os.tmpdir(), 'thpt-e2e-browser-'));
  const port = await getPort();
  const origin = 'http://127.0.0.1:' + port;
  const child = spawn(process.execPath, [path.join(root, 'server.js')], {
    cwd: root,
    env: {
      ...process.env,
      PORT: String(port),
      DATA_DIR: dataDir,
      HTTPS_PORT: '0',
      NODE_ENV: 'test'
    },
    stdio: ['ignore', 'pipe', 'pipe']
  });

  let browser;
  let serverLogs = '';
  const pageErrors = [];
  const consoleErrors = [];
  const httpFailures = [];
  child.stdout.on('data', chunk => { serverLogs += chunk.toString(); });
  child.stderr.on('data', chunk => { serverLogs += chunk.toString(); });

  try {
    fs.mkdirSync(path.join(dataDir, 'profiles'), { recursive: true });
    fs.writeFileSync(path.join(dataDir, 'users_database.json'), '[]');
    fs.writeFileSync(path.join(dataDir, 'sessions_database.json'), '{}');
    fs.writeFileSync(path.join(dataDir, 'study_sync_store.json'), '{}');

    let ready = false;
    for (let i = 0; i < 60; i++) {
      try {
        const res = await fetch(origin + '/health');
        if (res.status === 200) { ready = true; break; }
      } catch (_) {}
      await delay(150);
    }
    assert.ok(ready, 'Isolated test server must start');

    browser = await puppeteer.launch({
      executablePath,
      headless: true,
      userDataDir: profileDir,
      args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu']
    });
    const page = await browser.newPage();

    page.on('pageerror', err => pageErrors.push(err.message));
    page.on('console', msg => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('response', res => {
      if (res.url().startsWith(origin) && res.status() >= 400 && !res.url().includes('/favicon.ico')) {
        httpFailures.push(`${res.status()} ${res.url()}`);
      }
    });

    await page.setViewport({ width: 1365, height: 900 });
    await page.goto(origin + '/', { waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.waitForFunction(
      () => typeof window.switchTab === 'function' && window.DocumentToolkit && typeof window.DocumentToolkit.ensureThptWorkstation === 'function',
      { timeout: 20000 }
    );

    // 1) Confirm THPT workstation stays lazy (not loaded at boot)
    const loadedAtBoot = await page.evaluate(() => Boolean(window.ThptExamWorkstation));
    assert.strictEqual(loadedAtBoot, false, 'ThptExamWorkstation must stay lazy at boot');

    // Enter Guest Trial from 3D Landing Overlay if visible (real fresh-user flow)
    const guestBtn = await page.$('#vn3dHeroGuestTrialBtn');
    if (guestBtn) {
      await page.click('#vn3dHeroGuestTrialBtn');
      await page.waitForFunction(() => {
        const l = document.getElementById('vn3dPortfolioLanding');
        return !l || l.classList.contains('hidden') || getComputedStyle(l).display === 'none';
      }, { timeout: 10000 }).catch(() => {});
      await delay(900);
    }

    // 2) Open Roadmap tab -> lazy-loads listening-roadmap.bundle.js & switches to THPT 360-step track
    await page.evaluate(async () => {
      await window.DocumentToolkit.ensureBundle('listening-roadmap');
      window.switchTab('lo-trinh');
    });
    await page.waitForFunction(
      () => Boolean(window.PersonalizedRoadmapEngine && typeof window.PersonalizedRoadmapEngine.switchTrack === 'function'),
      { timeout: 20000 }
    );
    await page.evaluate(() => {
      window.PersonalizedRoadmapEngine.switchTrack('thpt');
      window.PersonalizedRoadmapEngine.renderRoadmapView();
    });
    await page.waitForSelector('#view-lo-trinh [onclick*="openThptMockLibrary"]', { timeout: 10000 });
    const roadmapText = await page.$eval('#view-lo-trinh', el => el.innerText);
    assert.ok(roadmapText.includes('THPT') && roadmapText.length > 200, 'THPT 360-step roadmap must render cleanly');
    assert.ok(!roadmapText.includes('29 Đề'), 'Stage 8: obsolete "29 Đề" label must not appear on THPT roadmap');

    // Wait for background THPT vocab hydration render settle before clicking
    await page.evaluate(async () => {
      if (window.DocumentToolkit && typeof window.DocumentToolkit.ensureThptVocabBanks === 'function') {
        await window.DocumentToolkit.ensureThptVocabBanks().catch(() => {});
      }
    });
    await delay(150);

    // 3) Click open Kho Đề Mock -> loads Stage 1 + Stage 4 66 mock exams
    await page.$eval('#view-lo-trinh [onclick*="openThptMockLibrary"]', el => el.scrollIntoView({ block: 'center' }));
    await page.click('#view-lo-trinh [onclick*="openThptMockLibrary"]');
    try {
      await page.waitForFunction(() => {
        const m = document.getElementById('thptExamWorkstation');
        return m && m.classList.contains('is-open') && m.querySelectorAll('button').length > 20;
      }, { timeout: 15000 });
    } catch (e) {
      const snap = await page.evaluate(() => ({
        hasWs: Boolean(window.ThptExamWorkstation),
        modalHtml: document.getElementById('thptExamWorkstation')?.innerHTML?.slice(0, 300) || null,
        modalCls: document.getElementById('thptExamWorkstation')?.className || null,
        btnText: document.querySelector('#view-lo-trinh [onclick*="openThptMockLibrary"]')?.innerText
      }));
      console.error('OPEN LIB TIMEOUT SNAP:', snap);
      throw e;
    }
    const totalMockCards = await page.$$eval('#thptExamWorkstation button', btns => btns.filter(b => b.textContent.includes('Làm Full 40 Câu')).length);
    assert.ok(totalMockCards >= 78, `Expected >= 78 mock exams (Stage 1+4+7 VIP) in Library UI, got ${totalMockCards}`);

    // Filter to Stage 4 B2-C2 exams
    await page.type('#thptExamWorkstation input[type="text"]', 'B2–C2');
    const b2c2Cards = await page.$$eval('#thptExamWorkstation button', btns => btns.filter(b => b.textContent.includes('Làm Full 40 Câu')).length);
    assert.ok(b2c2Cards >= 20, `Expected >= 20 Stage 4 B2-C2 exams via library search, got ${b2c2Cards}`);

    // 4) Open Stage 4 exam thpt-2026-60 via live click & test Split-Screen + Stage 3 strategy + Stage 5 bilingual
    await page.click('#thptExamWorkstation button[onclick*="thpt-2026-60"]');
    await page.waitForFunction(() => document.querySelectorAll('.thpt-pal-btn').length === 40, { timeout: 15000 });

    const preSubmitCheck = await page.evaluate(() => {
      const cardRect = document.getElementById('thptWsPassageCard')?.getBoundingClientRect();
      const rightRect = document.getElementById('thptWsRightCol')?.getBoundingClientRect();
      return {
        palCount: document.querySelectorAll('.thpt-pal-btn').length,
        hasStrategyGuide: Boolean(document.querySelector('.thpt-strategy-guide')),
        hasBiBtnBefore: Boolean(document.getElementById('thptWsBilingualBtn')),
        hasBiCardBefore: Boolean(document.getElementById('thptWsBilingualCard')),
        hasKillerBefore: Boolean(document.querySelector('.thpt-killer-strip')),
        leftW: cardRect ? Math.round(cardRect.width) : 0,
        rightW: rightRect ? Math.round(rightRect.width) : 0
      };
    });
    assert.strictEqual(preSubmitCheck.palCount, 40, 'Split-screen must render 40-question palette');
    assert.strictEqual(preSubmitCheck.hasStrategyGuide, true, 'Stage 3 strategy guide accordion must render');
    assert.strictEqual(preSubmitCheck.hasBiBtnBefore, false, 'Bilingual button must stay hidden before submit');
    assert.strictEqual(preSubmitCheck.hasBiCardBefore, false, 'Bilingual card must stay hidden before submit');
    assert.strictEqual(preSubmitCheck.hasKillerBefore, false, 'Killer vocab strip must stay hidden before submit');
    assert.ok(preSubmitCheck.leftW > 300 && preSubmitCheck.rightW > 300, `Split-screen widths invalid: left=${preSubmitCheck.leftW}, right=${preSubmitCheck.rightW}`);

    // Toggle Stage 3 tactical <details>
    await page.click('.thpt-strategy-guide summary');
    const strategyOpen = await page.$eval('.thpt-strategy-guide', el => el.open);
    assert.strictEqual(strategyOpen, true, 'Stage 3 strategy guide <details> must open on click');

    // Pick first option and submit live via UI button
    await page.click('.thpt-opt-btn');
    await page.evaluate(() => {
      const btn = [...document.querySelectorAll('#thptExamWorkstation button')].find(b => b.textContent.includes('Nộp bài'));
      btn.click();
    });
    await page.waitForSelector('#thptWsBilingualBtn', { timeout: 10000 });
    assert.strictEqual(await page.evaluate(() => Boolean(document.getElementById('thptWsBilingualCard'))), false, 'Bilingual card starts collapsed until toggled');

    // Toggle Stage 5 Bilingual view
    await page.click('#thptWsBilingualBtn');
    await page.waitForSelector('#thptWsBilingualCard', { timeout: 5000 });
    const postSubmitCheck = await page.evaluate(() => {
      const bi = document.getElementById('thptWsBilingualCard');
      const ks = document.querySelector('.thpt-killer-strip');
      return {
        biVisible: Boolean(bi && bi.offsetHeight > 40),
        biTextLen: bi ? bi.innerText.trim().length : 0,
        hasKillerStrip: Boolean(ks),
        killerText: ks ? ks.innerText : ''
      };
    });
    assert.ok(postSubmitCheck.biVisible && postSubmitCheck.biTextLen > 100, 'Bilingual Vietnamese card must render full passageVi visibly');
    assert.strictEqual(postSubmitCheck.hasKillerStrip, true, 'Post-submit Killer Vocab IPA strip must render');

    // Expand Killer Vocab & verify IPA formatting + TTS speaker button
    await page.click('.thpt-killer-strip summary');
    const killerOpenText = await page.$eval('.thpt-killer-strip', el => ({
      open: el.open,
      text: el.innerText,
      ttsBtns: el.querySelectorAll('.thpt-killer-tts-btn').length
    }));
    assert.ok(killerOpenText.open && /\/[^/]+\//.test(killerOpenText.text), 'Killer vocab strip must display IPA phonetics when expanded');
    assert.ok(killerOpenText.ttsBtns >= 1, 'Stage 8: Killer vocab strip must render TTS speaker button(s)');
    await page.click('.thpt-killer-strip .thpt-killer-tts-btn');

    // Check Xem dẫn chứng in reading section (section 5: reading_8)
    await page.evaluate(() => window.ThptExamWorkstation.jumpTo(4, 23));
    await delay(100);
    await page.evaluate(() => {
      const evBtn = [...document.querySelectorAll('#thptExamWorkstation button')].find(b => b.textContent.includes('Xem dẫn chứng'));
      if (evBtn) evBtn.click();
    });
    await page.waitForSelector('#thpt-evidence-active', { timeout: 5000 });

    // 5) Check Stage 2 Phong Toa drill bilingual passageVi + Paraphrase Drill rotation in live browser
    const s7ViIdx = await page.evaluate(async () => {
      const d = await window.DocumentToolkit.ensureThptData('drills/stage-07.json');
      const r8 = (d.units || []).filter(u => u.spiralRole !== 'spiral_review_30' && u.questionType === 'reading_8');
      return r8.findIndex(u => !!(u.passageVi && u.passageVi.trim()));
    });
    assert.ok(s7ViIdx >= 0, 'Stage 7 must contain a Phong Toa reading_8 unit with passageVi');
    await page.evaluate(async (idx) => {
      await window.ThptExamWorkstation.open({ isThpt: true, thptStageNum: 7, thptMode: 'stage_primary', questionType: 'reading_8', unitCursor: idx, count: 1, freshRestart: true });
      window.ThptExamWorkstation.submit(false);
    }, s7ViIdx);
    await page.waitForSelector('#thptWsBilingualBtn', { timeout: 5000 });
    await page.click('#thptWsBilingualBtn');
    const ptViLen = await page.$eval('#thptWsBilingualCard', el => el.innerText.trim().length);
    assert.ok(ptViLen > 300, `Phong Toa reading_8 bilingual card should display full Vietnamese passage (${ptViLen})`);

    // 6) Mobile 390x844 responsive check + Dark mode check
    await page.setViewport({ width: 390, height: 844 });
    await page.evaluate(() => {
      document.documentElement.classList.add('dark');
      window.ThptExamWorkstation.render();
    });
    const mobCheck = await page.evaluate(() => {
      const mobTabs = document.querySelector('.thpt-ws-mob-tabs');
      const display = mobTabs ? getComputedStyle(mobTabs).display : 'none';
      const overflowPx = document.documentElement.scrollWidth - window.innerWidth;
      return { display, overflowPx, leftHidden: document.getElementById('thptWsLeftCol')?.classList.contains('is-mob-hidden') };
    });
    assert.strictEqual(mobCheck.display, 'flex', 'Mobile viewport must show passage/questions switcher tabs');
    assert.ok(mobCheck.overflowPx <= 2, `Mobile viewport horizontal overflow detected: ${mobCheck.overflowPx}px`);

    await page.click('.thpt-ws-mob-tabs button:nth-child(2)');
    const rightVisibleOnMob = await page.evaluate(() => !document.getElementById('thptWsRightCol')?.classList.contains('is-mob-hidden'));
    assert.strictEqual(rightVisibleOnMob, true, 'Switching mobile tab must reveal questions column');

    assert.deepStrictEqual(pageErrors, [], `Uncaught pageerrors detected: ${pageErrors.join(' | ')}`);
    assert.deepStrictEqual(consoleErrors, [], `Browser console errors detected: ${consoleErrors.join(' | ')}`);
    assert.deepStrictEqual(httpFailures, [], `HTTP >=400 responses detected: ${httpFailures.join(' | ')}`);

    console.log(JSON.stringify({
      status: 'PASS',
      totalMockCards,
      b2c2Cards,
      preSubmitCheck,
      postSubmitCheck: { biVisible: postSubmitCheck.biVisible, biTextLen: postSubmitCheck.biTextLen, hasKillerStrip: postSubmitCheck.hasKillerStrip },
      ptViLen,
      mobCheck,
      pageErrors: pageErrors.length,
      consoleErrors: consoleErrors.length,
      httpFailures: httpFailures.length
    }, null, 2));
  } finally {
    if (pageErrors?.length || consoleErrors?.length || httpFailures?.length) {
      console.error('BROWSER DIAGNOSTICS:', { pageErrors, consoleErrors, httpFailures });
    }
    if (browser) await browser.close();
    child.kill();
    try { fs.rmSync(dataDir, { recursive: true, force: true }); } catch (_) {}
    try { fs.rmSync(profileDir, { recursive: true, force: true }); } catch (_) {}
  }
})().catch(err => {
  console.error('[test_thpt_e2e_browser] FAIL:', err);
  process.exit(1);
});
