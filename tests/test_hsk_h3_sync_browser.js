'use strict';

const assert = require('assert');
const fs = require('fs');
const http = require('http');
const os = require('os');
const path = require('path');
const puppeteer = require('puppeteer-core');

const ROOT = path.resolve(__dirname, '..');
const { createStaticServer } = require(path.join(ROOT, 'lib', 'static-server.js'));
const { createHskMediaService } = require(path.join(ROOT, 'lib', 'hsk-media-service.js'));
const { createSqliteStore } = require(path.join(ROOT, 'lib', 'sqlite-store.js'));
const { createSyncService } = require(path.join(ROOT, 'lib', 'sync-routes.js'));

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

function testBackendHskSyncMerge() {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'hsk-h3-sync-'));
  const profilesDir = path.join(tmpDir, 'profiles');
  fs.mkdirSync(profilesDir, { recursive: true });
  const usersFile = path.join(tmpDir, 'users.json');
  const sessionsFile = path.join(tmpDir, 'sessions.json');
  const syncFile = path.join(tmpDir, 'sync.json');
  fs.writeFileSync(usersFile, '[]');
  fs.writeFileSync(sessionsFile, '{}');

  const store = createSqliteStore({ dataDir: tmpDir, profilesDir, usersFile, sessionsFile });
  const profileCache = {};
  const syncSvc = createSyncService({
    syncFile,
    getCorsHeaders: () => ({}),
    parseJsonBody: () => {},
    getAuthenticatedUserId: () => 'u_hsk_test',
    loadUserProfile: uid => {
      if (profileCache[uid]) return profileCache[uid];
      return { state: { xp: 0 }, hskTelemetry: {} };
    },
    saveUserProfile: (uid, merged) => {
      profileCache[uid] = merged;
      store.saveProfile(uid, merged);
    },
    getVietnamDateString: () => '2026-12-06',
    calculateUserStreak: dates => ({ streak: dates.length })
  });

  // Device A push
  const m1 = syncSvc.saveAndMergeSyncStore({
    userId: 'u_hsk_test',
    state: { xp: 25 },
    hskTelemetry: {
      activeLevel: 3,
      learnedWords: ['爱', '学习'],
      completedGrammar: [1, 5],
      masteredStrokes: { '我': { score: 92, at: 1000 } },
      srsDeck: { '爱': { cardId: 'L1-0001', interval: 3, lastReview: 2000, nextReview: 9999999999999 } }
    }
  });
  assert.strictEqual(m1.hskTelemetry.learnedWords.length, 2);

  // Device B push (older review of '爱' must NOT clobber newer review from Device A)
  const m2 = syncSvc.saveAndMergeSyncStore({
    userId: 'u_hsk_test',
    state: { xp: 40 },
    hskTelemetry: {
      activeLevel: 4,
      learnedWords: ['学习', '汉语'],
      completedGrammar: [5, 12],
      masteredStrokes: { '我': { score: 98, at: 3000 }, '一': { score: 95, at: 3000 } },
      srsDeck: { '爱': { cardId: 'L1-0001', interval: 1, lastReview: 1000, nextReview: 5000 } }
    }
  });

  assert.deepStrictEqual(m2.hskTelemetry.learnedWords, ['爱', '学习', '汉语']);
  assert.deepStrictEqual(m2.hskTelemetry.completedGrammar, [1, 5, 12]);
  assert.strictEqual(m2.hskTelemetry.masteredStrokes['我'].score, 98);
  assert.strictEqual(m2.hskTelemetry.masteredStrokes['一'].score, 95);
  assert.strictEqual(m2.hskTelemetry.srsDeck['爱'].interval, 3, 'Newer SRS review must win over stale device payload');
  assert.strictEqual(m2.state.xp, 40);

  store.close();
  fs.rmSync(tmpDir, { recursive: true, force: true });
  console.log('H3_SYNC_MERGE_PASS');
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
      if (r.url().startsWith(baseUrl) && (r.url().includes('/data/hsk/') || r.url().includes('hsk-')) && r.status() >= 400) {
        badHttp.push(`${r.status()} ${r.url()}`);
      }
    });

    await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
    await page.goto(baseUrl + '/', { waitUntil: 'networkidle2', timeout: 25000 });

    if (await page.$('#vn3dHeroGuestTrialBtn')) {
      await page.click('#vn3dHeroGuestTrialBtn');
      await page.waitForSelector('#heroActionCardContainer', { visible: true, timeout: 10000 });
    }

    // 1. Verify obsolete image-2 bilingual bar was removed cleanly & switch into 10-stage HSK Roadmap
    const oldBarRemoved = await page.evaluate(() => !document.getElementById('hskLanguageModeBar') && !document.getElementById('hskHomeSummaryHub'));
    assert.strictEqual(oldBarRemoved, true, 'Obsolete home language switcher bar should be removed');

    await page.waitForSelector('[data-tab="lo-trinh"]', { visible: true, timeout: 10000 });
    await page.click('[data-tab="lo-trinh"]');
    await page.waitForSelector('[data-pick-track="hsk"]', { visible: true, timeout: 20000 });
    await page.click('[data-pick-track="hsk"]');
    await page.waitForSelector('#hskRoadmapRoot', { visible: true, timeout: 10000 });
    await page.waitForFunction(() => document.querySelectorAll('#hsk-stage-2 details').length === 13, { timeout: 10000 });

    const stageCount = await page.$$eval('#hskRoadmapRoot .rm-stage', els => els.length);
    const stepCount = await page.$$eval('#hskRoadmapRoot [data-hsk-step-btn]', els => els.length);
    const s2Topic1Kinds = await page.evaluate(() => {
      const mod = document.getElementById('hsk-mod-2-1');
      if (!mod) return { ok: false };
      const txt = mod.textContent || '';
      return {
        folders: document.querySelectorAll('#hsk-stage-2 details').length,
        hasVocab: txt.includes('Chào hỏi & Xưng hô'),
        hasWrite: txt.includes('Tập Viết Nét'),
        hasGram: txt.includes('Ngữ Pháp')
      };
    });
    assert.strictEqual(stageCount, 10, `Expected 10 HSK stages, got ${stageCount}`);
    assert.strictEqual(stepCount, 1482, `Expected 1482 HSK roadmap steps, got ${stepCount}`);
    assert.strictEqual(s2Topic1Kinds.folders, 13, 'Stage 2 must have 12 Topic Folders + 1 Stage Summary');
    assert.ok(s2Topic1Kinds.hasVocab && s2Topic1Kinds.hasWrite && s2Topic1Kinds.hasGram, 'Topic 1 folder must interleave Vocab, Write, and Grammar');

    // Test Guided Lesson Mode on Step 1 (tones intro) -> Complete & auto-advance to Step 2 (b/p/m/f)
    await page.click('[data-hsk-step-btn="hsk_s1_1"]');
    await page.waitForSelector('#hskGuidedLessonBar', { visible: true, timeout: 10000 });
    const tabsHiddenInGuided = await page.evaluate(() => getComputedStyle(document.getElementById('hskStudioTabsWrap')).display === 'none');
    assert.strictEqual(tabsHiddenInGuided, true, 'Irrelevant 7-tab switcher must be hidden during Guided Roadmap Lesson');
    const noFull413Dump = await page.evaluate(() => !document.getElementById('hskPySyllableGrid'));
    assert.strictEqual(noFull413Dump, true, 'Guided Lesson 1 (Tones) should NOT dump all 413 syllables');
    await page.click('#hskGuidedCompleteNextBtn');
    await page.waitForFunction(() => document.getElementById('hskGuidedLessonBar')?.textContent?.includes('Bài 2'), { timeout: 10000 });
    const filteredSylls = await page.$$eval('#hskPySyllableGrid button', els => els.length);
    assert.ok(filteredSylls > 5 && filteredSylls < 90, `Step 2 (b/p/m/f) must show only filtered group, got ${filteredSylls}`);
    await page.click('#hskStudioCloseBtn');

    // F2 check: Step 12 (Traps zh/z) shows accented zhī/zī and trap quiz
    await page.evaluate(() => window.PersonalizedRoadmapEngine.startHskStep('hsk_s1_12'));
    await page.waitForSelector('#hskPlayQuizToneBtn', { visible: true, timeout: 10000 });
    const f2Snap = await page.evaluate(() => ({
      bodyText: document.getElementById('hskStudioBody')?.innerText || '',
      playBtn: document.getElementById('hskPlayQuizToneBtn')?.textContent || ''
    }));
    assert.ok(f2Snap.bodyText.includes('zhī') && !f2Snap.bodyText.includes('zhi1'), 'Trap buttons must use accented Pinyin zhī instead of raw zhi1');
    assert.ok(f2Snap.playBtn.includes('cặp bẫy'), `Step 12 quiz should ask minimal-pair trap, got ${f2Snap.playBtn}`);
    await page.click('#hskStudioCloseBtn');

    // F3 checks: isolated exam/SRS completion, hidden level switchers in guided mode, leveled passage routing, & grammar quiz
    const f3Iso = await page.evaluate(() => {
      const eng = window.PersonalizedRoadmapEngine;
      const snap = { tel: {}, vocabCount: 0, strokeCount: 0, grammarCount: 0, srsTotal: 10, srsDue: 0, readingDone: 1, placementLevel: 0, mockScores: { hsk_read_1_2: { correct: 3, total: 3 } } };
      const pS2Read = eng.getHskStepProgress(eng.findHskStep('hsk_s2_e1').step, snap);
      const pS3Read = eng.getHskStepProgress(eng.findHskStep('hsk_s3_e1').step, snap);
      const pS2Srs = eng.getHskStepProgress(eng.findHskStep('hsk_s2_srs').step, snap);
      return { pS2Read: pS2Read.met, pS3Read: pS3Read.met, pS2Srs: pS2Srs.met };
    });
    assert.strictEqual(f3Iso.pS2Read, true, 'Stage 2 reading should complete when hsk_read_1_2 is scored');
    assert.strictEqual(f3Iso.pS3Read, false, 'Stage 3 reading must NOT auto-complete from Stage 2 score');
    assert.strictEqual(f3Iso.pS2Srs, false, 'Stage 2 SRS step must NOT auto-complete globally just because srsDue === 0');

    await page.evaluate(() => window.PersonalizedRoadmapEngine.startHskStep('hsk_s1_15'));
    await page.waitForSelector('#hskCharGrid', { visible: true, timeout: 10000 });
    const strokeTabsHidden = await page.evaluate(() => !document.getElementById('hskCharLevelTabs'));
    assert.strictEqual(strokeTabsHidden, true, 'Stroke level tabs #hskCharLevelTabs must be hidden during guided roadmap step');
    await page.click('#hskStudioCloseBtn');

    await page.evaluate(() => window.PersonalizedRoadmapEngine.startHskStep('hsk_s2_g1'));
    await page.waitForSelector('#hskGrammarMiniQuiz', { visible: true, timeout: 10000 });
    const gramGuideOk = await page.evaluate(() => !document.querySelector('[data-hsk-glv]') && !!document.getElementById('hskGrammarMiniQuiz'));
    assert.strictEqual(gramGuideOk, true, 'Guided grammar step should hide [data-hsk-glv] tabs and show #hskGrammarMiniQuiz');
    await page.click('#hskStudioCloseBtn');

    await page.evaluate(() => window.PersonalizedRoadmapEngine.startHskStep('hsk_s5_e1'));
    await page.waitForSelector('#hskReadingPassageText', { visible: true, timeout: 10000 });
    const s5PassageTitle = await page.evaluate(() => document.getElementById('hskStudioBody')?.innerText || '');
    assert.ok(s5PassageTitle.includes('HSK 3–4'), 'Stage 5 reading step should route to Stage 5 passage (HSK 3–4), not HSK 1–2');
    await page.click('#hskStudioCloseBtn');

    // N3 check: Guided Vocab Flashcard (8-10 words/lesson, clean gloss, 2-phase Quiz with unique options)
    await page.evaluate(() => window.PersonalizedRoadmapEngine.startHskStep('hsk_s2_v1'));
    await page.waitForSelector('.hsk-flash-card', { visible: true, timeout: 10000 });
    const flashInfo = await page.evaluate(() => ({
      listCount: document.querySelectorAll('[data-pick-flash]').length,
      hasSearchClutter: !!document.getElementById('hskVocabSearchInput'),
      flashText: document.querySelector('.hsk-flash-card')?.innerText || ''
    }));
    assert.ok(flashInfo.listCount >= 8 && flashInfo.listCount <= 10, `Guided vocab lesson must have 8-10 words, got ${flashInfo.listCount}`);
    assert.strictEqual(flashInfo.hasSearchClutter, false, 'Guided vocab Flashcard must hide search/filter clutter');
    assert.ok(!/\[[a-z0-9]+\]|LT:|biến thể cũ/i.test(flashInfo.flashText), 'Flashcard gloss must be clean Vietnamese without CEDICT markup');
    await page.click('#hskFlipBtn');
    await page.waitForSelector('#hskFlashFlipCard.is-flipped', { timeout: 3000 });
    await new Promise(r => setTimeout(r, 600));
    const expectedChars = await page.evaluate(() => Array.from(document.querySelector('[data-write-word]')?.getAttribute('data-write-word') || ''));
    await page.click('[data-write-word]');
    await page.waitForSelector('#hskStrokeSvg', { visible: true, timeout: 10000 });
    const strokeJump = await page.evaluate(() => ({
      activeGlyph: document.querySelector('#hskStudioBody .text-3xl')?.textContent?.trim(),
      wordBtns: Array.from(document.querySelectorAll('[data-pick-word-char]')).map(b => b.textContent.trim())
    }));
    assert.strictEqual(strokeJump.activeGlyph, expectedChars[0], `Expected Tập viết to open ${expectedChars[0]}, got ${strokeJump.activeGlyph}`);
    assert.deepStrictEqual(strokeJump.wordBtns, expectedChars, 'Expected all chars of active word to be selectable');
    await page.click('#hskBackFromStrokeBtn');
    await page.waitForSelector('#hskFlashFlipCard', { visible: true, timeout: 5000 });
    await page.click('#hskGoQuizQuickBtn');
    await page.waitForSelector('#hskVocabMiniQuiz', { visible: true, timeout: 5000 });
    const quizUnique = await page.evaluate(() => {
      const cards = Array.from(document.querySelectorAll('#hskVocabMiniQuiz .grid.md\\:grid-cols-2 > .hsk-sub-card'));
      return cards.length === 4 && cards.every(c => {
        const opts = Array.from(c.querySelectorAll('[data-vquiz-opt]')).map(b => b.textContent.trim());
        return opts.length === 4 && new Set(opts).size === 4;
      });
    });
    assert.strictEqual(quizUnique, true, 'Every vocab mini-quiz question must have 4 unique options');
    await page.click('#hskBackFlashBtn');
    await page.waitForSelector('.hsk-flash-card', { visible: true, timeout: 5000 });
    await page.click('#hskStudioCloseBtn');

    await page.click('#btnHskRoadmapVocab');
    await page.waitForSelector('#hskVocabCardsGrid article', { timeout: 10000 });

    // 2. Test Word-Graph drawer + "+ Học & SRS"
    await page.click('[data-graph-ch]');
    await page.waitForSelector('#hskCloseGraphBtn', { timeout: 5000 });
    await page.click('[data-learn-word]');
    await page.waitForFunction(() => Number(document.getElementById('hskVocabLearnedStat')?.textContent || 0) >= 1);
    await page.screenshot({ path: path.join(ROOT, 'tests', 'h3_vocab_desktop.png') });

    // 3. Test Grammar Tab + Trie Clickable Word Lookup + Jump to Stroke Writing
    await page.click('#hskTabBtnGrammar');
    await page.waitForSelector('[data-seg-tok]', { timeout: 10000 });
    await page.click('[data-seg-tok]');
    await page.waitForSelector('#hskGrammarTokenCard', { timeout: 5000 });
    await page.screenshot({ path: path.join(ROOT, 'tests', 'h3_grammar_desktop.png') });

    // Mark a grammar item as done
    await page.click('[data-done-gram]');
    await page.waitForFunction(() => {
      const k = window.AuthSyncManager && typeof window.AuthSyncManager._scopedKey === 'function'
        ? window.AuthSyncManager._scopedKey('hsk_telemetry_v1')
        : 'hsk_telemetry_v1';
      const t = JSON.parse(localStorage.getItem(k) || '{}');
      return Array.isArray(t.completedGrammar) && t.completedGrammar.length >= 1;
    }, { timeout: 10000 });

    // 4. Test SRS Tab Flip + FSRS v5 Rating
    await page.click('#hskTabBtnSrs');
    await page.waitForSelector('#hskSrsRevealBtn', { timeout: 10000 });
    await page.click('#hskSrsRevealBtn');
    await page.waitForSelector('[data-srs-grade="3"]', { timeout: 5000 });
    await page.screenshot({ path: path.join(ROOT, 'tests', 'h3_srs_desktop.png') });
    await page.click('[data-srs-grade="3"]');
    await page.waitForFunction(() => Number(document.getElementById('hskSrsDueCount')?.textContent || -1) === 0);

    // Verify Home Hero Card synced with HSK progress
    await page.click('#hskStudioCloseBtn');
    await page.click('[data-tab="hom-nay"]');
    await page.waitForSelector('#heroLessonCount', { visible: true, timeout: 5000 });
    const homeStats = await page.evaluate(() => {
      const k = window.AuthSyncManager && typeof window.AuthSyncManager._scopedKey === 'function'
        ? window.AuthSyncManager._scopedKey('hsk_telemetry_v1')
        : 'hsk_telemetry_v1';
      const tel = JSON.parse(localStorage.getItem(k) || '{}');
      return {
        heroBadge: document.getElementById('heroLessonBadgeText')?.textContent || '',
        heroText: document.getElementById('heroLessonCount')?.textContent || '',
        vocab: String((tel.learnedWords || []).length),
        grammar: String((tel.completedGrammar || []).length),
        due: String(Object.values(tel.srsDeck || {}).filter(c => !c.nextReview || Number(c.nextReview) <= Date.now()).length)
      };
    });
    assert.ok(homeStats.heroBadge.includes('HSK CHẶNG'), `Expected hero badge to reflect HSK track, got ${homeStats.heroBadge}`);
    assert.strictEqual(homeStats.vocab, '1');
    assert.strictEqual(homeStats.grammar, '1');
    assert.strictEqual(homeStats.due, '0');

    assert.strictEqual(badHttp.length, 0, `Bad HTTP responses: ${badHttp.join('; ')}`);
    assert.strictEqual(errors.length, 0, `Browser errors: ${errors.join('; ')}`);
    console.log('H3_BROWSER_E2E_PASS', JSON.stringify(homeStats));
  } finally {
    await browser.close();
    await new Promise(resolve => srv.close(resolve));
  }
}

(async () => {
  testBackendHskSyncMerge();
  await runBrowserE2E();
})().catch(err => {
  console.error('H3_TEST_FAIL:', err);
  process.exit(1);
});
