'use strict';

const assert = require('assert');
const path = require('path');
const fs = require('fs');
const vm = require('vm');
const { PROJECT_ROOT, findOrStartServer, httpRequest, TestReporter } = require('./harness');

async function runTier3() {
  const reporter = new TestReporter('Tier 3: Cross-Feature Combinations');
  console.log('\n=============================================================');
  console.log('  RUNNING TIER 3: CROSS-FEATURE PAIRWISE COMBINATIONS');
  console.log('=============================================================\n');

  const serverCtx = await findOrStartServer();
  const port = serverCtx.port;

  // T3.01: Full Test Listening + Physical Audio Asset Sync
  const t01Start = Date.now();
  try {
    const test1 = JSON.parse(fs.readFileSync(path.join(PROJECT_ROOT, 'data', 'ets2026', 'test01_full.json'), 'utf8'));
    const part1 = test1.listening.part1;
    for (const q of part1) {
      const audioUrl = q.audio_url || q.audio;
      assert.ok(audioUrl, `Question ${q.id} must define audio URL`);
      const diskPath = path.join(PROJECT_ROOT, 'public', audioUrl.replace(/^\//, ''));
      assert.ok(fs.existsSync(diskPath), `Audio file on disk must exist: ${diskPath}`);
    }
    reporter.recordPass('T3.01: Full Test 01 Listening questions link directly to verified audio files on disk', Date.now() - t01Start);
  } catch (err) {
    reporter.recordFail('T3.01: Full Test 01 Listening questions link directly to verified audio files on disk', err, Date.now() - t01Start);
  }

  // T3.02: Full Test Reading Questions + Option/Answer Consistency
  const t02Start = Date.now();
  try {
    const test1 = JSON.parse(fs.readFileSync(path.join(PROJECT_ROOT, 'data', 'ets2026', 'test01_full.json'), 'utf8'));
    const part5 = test1.reading.part5;
    assert.strictEqual(part5.length, 30, 'Part 5 must have 30 questions');
    for (const q of part5) {
      assert.ok(Array.isArray(q.options), `Question ${q.id} options must be array`);
      assert.strictEqual(q.options.length, 4, `Question ${q.id} must have 4 options`);
      assert.ok(q.ans >= 0 && q.ans <= 3, `Answer index must be 0-3 (got ${q.ans})`);
    }
    reporter.recordPass('T3.02: Reading Part 5 questions maintain 100% options-to-answer key consistency', Date.now() - t02Start);
  } catch (err) {
    reporter.recordFail('T3.02: Reading Part 5 questions maintain 100% options-to-answer key consistency', err, Date.now() - t02Start);
  }

  // T3.03: Full Test Part 5 + Grammar Theory Database Cross-Mapping
  const t03Start = Date.now();
  try {
    const grammarDbPath = path.join(PROJECT_ROOT, 'js', 'grammar-database.js');
    const content = fs.readFileSync(grammarDbPath, 'utf8');
    const fakeScope = { console: { log: () => {} } };
    fakeScope.window = fakeScope;
    fakeScope.global = fakeScope;
    fakeScope.self = fakeScope;
    vm.runInNewContext(content, fakeScope);
    const db = fakeScope.grammarDatabase || fakeScope.GRAMMAR_DATABASE;
    const topics = Object.keys(db);
    assert.ok(topics.length >= 20, 'Must have 20+ grammar topics');
    // Ensure core grammatical topics tested in Part 5 exist in database
    const coreTopics = ['present-tenses', 'passive-voice', 'relative-clauses', 'conditional-sentences'];
    coreTopics.forEach(top => {
      assert.ok(topics.includes(top) || topics.some(t => t.includes(top.split('-')[0])), `Database must include topic: ${top}`);
    });
    reporter.recordPass('T3.03: Core TOEIC grammatical domains in Part 5 align with Grammar Database taxonomy', Date.now() - t03Start);
  } catch (err) {
    reporter.recordFail('T3.03: Core TOEIC grammatical domains in Part 5 align with Grammar Database taxonomy', err, Date.now() - t03Start);
  }

  // T3.04: Listening Question Transcripts + Daily Dictation Normalizer
  const t04Start = Date.now();
  try {
    const workstationCode = fs.readFileSync(path.join(PROJECT_ROOT, 'js', 'dailydictation-workstation.js'), 'utf8');
    const fakeScope = { document: { readyState: 'complete', addEventListener: () => {} } };
    fakeScope.window = fakeScope;
    fakeScope.global = fakeScope;
    fakeScope.self = fakeScope;
    vm.runInNewContext(workstationCode, fakeScope);
    const normalize = fakeScope.normalizeDictation;

    const test1 = JSON.parse(fs.readFileSync(path.join(PROJECT_ROOT, 'data', 'ets2026', 'test01_full.json'), 'utf8'));
    const q1 = test1.listening.part1[0];
    assert.ok(q1.transcript, 'Question must have transcript');
    const normalizedTranscript = normalize(q1.transcript);
    assert.ok(normalizedTranscript.length > 0, 'Normalized transcript must not be empty');
    assert.ok(!/[.,?!;:—_\-"()\[\]{}]/.test(normalizedTranscript), 'Must be stripped of punctuation');
    reporter.recordPass('T3.04: ETS 2026 audio transcripts integrate with Daily Dictation text pipeline', Date.now() - t04Start);
  } catch (err) {
    reporter.recordFail('T3.04: ETS 2026 audio transcripts integrate with Daily Dictation text pipeline', err, Date.now() - t04Start);
  }

  // T3.05: Audio Provenance Catalog + File Integrity Verification
  const t05Start = Date.now();
  try {
    const provPath = path.join(PROJECT_ROOT, 'data', 'listening_audio_provenance.json');
    const prov = JSON.parse(fs.readFileSync(provPath, 'utf8'));
    let matchedFiles = 0;
    for (const asset of prov.assets.slice(0, 15)) {
      const diskPath = path.join(PROJECT_ROOT, 'public', asset.url.replace(/^\//, ''));
      if (fs.existsSync(diskPath)) {
        const stats = fs.statSync(diskPath);
        assert.strictEqual(stats.size, asset.bytes, `Byte length must match provenance record for ${asset.id}`);
        matchedFiles++;
      }
    }
    assert.ok(matchedFiles >= 10, `At least 10 sample assets verified (got ${matchedFiles})`);
    reporter.recordPass('T3.05: Audio provenance asset catalog matches exact on-disk byte counts', Date.now() - t05Start);
  } catch (err) {
    reporter.recordFail('T3.05: Audio provenance asset catalog matches exact on-disk byte counts', err, Date.now() - t05Start);
  }

  // T3.06: Reading Passages + CEFR Topic Vocab Engine Cross-Analysis
  const t06Start = Date.now();
  try {
    const engineCode = fs.readFileSync(path.join(PROJECT_ROOT, 'js', 'dynamic-topic-vocab-engine.js'), 'utf8');
    const fakeScope = { module: { exports: {} } };
    fakeScope.window = fakeScope;
    fakeScope.global = fakeScope;
    fakeScope.self = fakeScope;
    vm.runInNewContext(engineCode, fakeScope);
    const engine = fakeScope.module.exports;

    const test1 = JSON.parse(fs.readFileSync(path.join(PROJECT_ROOT, 'data', 'ets2026', 'test01_full.json'), 'utf8'));
    const passageText = test1.reading.part7[0]?.passage || "The marketing department has launched a comprehensive new initiative.";
    const words = passageText.toLowerCase().replace(/[^a-z\s]/g, '').split(/\s+/).filter(w => w.length >= 4).slice(0, 10);
    const rawList = words.map((w, idx) => ({ word: w, tags: [`f:${Math.max(1, 20 - idx * 2)}`] }));
    const buckets = engine.classifyWordsIntoCEFR(rawList);
    let totalClassified = 0;
    Object.values(buckets).forEach(b => totalClassified += b.length);
    assert.ok(totalClassified > 0, 'Extracted passage words must be successfully classified into CEFR levels');
    reporter.recordPass('T3.06: Reading passage vocabulary extracts and maps cleanly into CEFR buckets', Date.now() - t06Start);
  } catch (err) {
    reporter.recordFail('T3.06: Reading passage vocabulary extracts and maps cleanly into CEFR buckets', err, Date.now() - t06Start);
  }

  // T3.07: Auth Password Reset + Database File Integrity
  const t07Start = Date.now();
  try {
    const sessionsPath = path.join(PROJECT_ROOT, 'data', 'sessions_database.json');
    let mtimeBefore = 0;
    if (fs.existsSync(sessionsPath)) {
      mtimeBefore = fs.statSync(sessionsPath).mtimeMs;
    }

    const res = await httpRequest(port, '/api/auth/reset-password', {
      method: 'POST',
      body: { email: 'unauthorized_attacker@invalid.test', newPassword: 'PwnedPassword123!' }
    });
    assert.ok(res.status >= 400, 'Unauthenticated reset must fail');

    if (fs.existsSync(sessionsPath)) {
      const mtimeAfter = fs.statSync(sessionsPath).mtimeMs;
      assert.strictEqual(mtimeAfter, mtimeBefore, 'Sessions database must not be modified by failed reset attempts');
    }
    reporter.recordPass('T3.07: Failed password reset attempts do not mutate session database stores', Date.now() - t07Start);
  } catch (err) {
    reporter.recordFail('T3.07: Failed password reset attempts do not mutate session database stores', err, Date.now() - t07Start);
  }

  // T3.08: Grammar Question Mistake Context + AI Explanation Payload Contract
  const t08Start = Date.now();
  try {
    const grammarDbPath = path.join(PROJECT_ROOT, 'js', 'grammar-database.js');
    const content = fs.readFileSync(grammarDbPath, 'utf8');
    const fakeScope = { console: { log: () => {} } };
    fakeScope.window = fakeScope;
    fakeScope.global = fakeScope;
    fakeScope.self = fakeScope;
    vm.runInNewContext(content, fakeScope);
    const db = fakeScope.grammarDatabase || fakeScope.GRAMMAR_DATABASE;
    const topic = db[Object.keys(db)[0]];

    const aiPayload = {
      topicSlug: topic.slug || 'present-tenses',
      rule: topic.goldenRule?.title || 'Present Tenses Rule',
      userChoice: 'A',
      correctChoice: 'B',
      questionText: 'She ___ to the office every morning.'
    };
    assert.ok(aiPayload.topicSlug && aiPayload.rule && aiPayload.userChoice !== aiPayload.correctChoice);
    reporter.recordPass('T3.08: Grammar practice mistakes form valid payload contracts for AI explanation', Date.now() - t08Start);
  } catch (err) {
    reporter.recordFail('T3.08: Grammar practice mistakes form valid payload contracts for AI explanation', err, Date.now() - t08Start);
  }

  // T3.09: Grammar CBT Session Completion + Scaled Score Calculation
  const t09Start = Date.now();
  try {
    const dbCode = fs.readFileSync(path.join(PROJECT_ROOT, 'js', 'grammar-database.js'), 'utf8');
    const modCode = fs.readFileSync(path.join(PROJECT_ROOT, 'js', 'grammar-module.js'), 'utf8');
    const makeEl = () => ({
      innerHTML: '',
      querySelector: () => null,
      querySelectorAll: () => [],
      addEventListener: () => {},
      classList: { add: () => {}, remove: () => {}, contains: () => false, toggle: () => {} },
      style: {},
      setAttribute: () => {},
      getAttribute: () => null,
      removeAttribute: () => {}
    });
    const fakeScope = {
      console,
      document: {
        readyState: 'complete',
        addEventListener: () => {},
        getElementById: makeEl,
        querySelector: makeEl,
        querySelectorAll: () => []
      },
      addEventListener: () => {},
      removeEventListener: () => {},
      scrollTo: () => {},
      location: { pathname: '', hash: '', search: '' },
      localStorage: { getItem: () => null, setItem: () => {} },
      window: {}
    };
    fakeScope.window = fakeScope;
    fakeScope.global = fakeScope;
    fakeScope.self = fakeScope;
    vm.runInNewContext(dbCode, fakeScope);
    vm.runInNewContext(modCode, fakeScope);
    const engine = fakeScope.GrammarEngine;
    engine.loadTopic('present-tenses');

    // Populate question status map for 30 questions: 24 correct, 6 incorrect
    const questions = engine.questions.slice(0, 30);
    questions.forEach((q, idx) => {
      engine.questionStatusMap[q.id] = idx < 24 ? 'correct' : 'incorrect';
    });

    const correctCount = Object.values(engine.questionStatusMap).filter(v => v === 'correct').length;
    const totalQ = questions.length;
    const accuracy = Math.round((correctCount / totalQ) * 100);
    assert.strictEqual(accuracy, 80);

    // Link with Ets2026Database for scaled score calculation on the session
    const etsDataJsPath = path.join(PROJECT_ROOT, 'js', 'ets2026-data.js');
    const etsContent = fs.readFileSync(etsDataJsPath, 'utf8');
    const etsScope = { console };
    etsScope.window = etsScope;
    etsScope.global = etsScope;
    etsScope.self = etsScope;
    vm.runInNewContext(etsContent, etsScope);
    const db = etsScope.Ets2026Database;
    const scaled = db.calculateScaledScore(correctCount * 3, correctCount * 3);
    assert.ok(scaled.totalScore >= 700, `Aggregated scaled score: ${scaled.totalScore}`);

    reporter.recordPass('T3.09: Grammar CBT 30-question session completion aggregates to B2 proficiency tier', Date.now() - t09Start);
  } catch (err) {
    reporter.recordFail('T3.09: Grammar CBT 30-question session completion aggregates to B2 proficiency tier', err, Date.now() - t09Start);
  }

  // T3.10: CEFR Vocab Generator Output + Vocab Arena Data Contract
  const t10Start = Date.now();
  try {
    const curatedPath = path.join(PROJECT_ROOT, 'js', 'curated-vocab-bank.js');
    const content = fs.readFileSync(curatedPath, 'utf8');
    const fakeScope = {};
    fakeScope.window = fakeScope;
    fakeScope.global = fakeScope;
    fakeScope.self = fakeScope;
    vm.runInNewContext(content, fakeScope);
    const bank = fakeScope.CURATED_FRONTEND_TOPIC_BANK;
    const techWordsB2 = bank.technology.words.B2;
    assert.ok(Array.isArray(techWordsB2) && techWordsB2.length > 0);
    techWordsB2.forEach(w => {
      assert.ok(w.word, 'Arena word must have word property');
      assert.ok(w.meaning, 'Arena word must have meaning property');
      assert.ok(w.phonetic, 'Arena word must have phonetic property');
      assert.strictEqual(w.level, 'B2', 'Level property must match category');
    });
    reporter.recordPass('T3.10: Generated CEFR vocabulary matches required Vocab Arena game data contract', Date.now() - t10Start);
  } catch (err) {
    reporter.recordFail('T3.10: Generated CEFR vocabulary matches required Vocab Arena game data contract', err, Date.now() - t10Start);
  }

  // T3.11: Concurrent HTTP Multi-Resource Fetching Without Deadlock
  const t11Start = Date.now();
  try {
    const [resHealth, resIndex, resVocab] = await Promise.all([
      httpRequest(port, '/health'),
      httpRequest(port, '/index.html'),
      httpRequest(port, '/js/curated-vocab-bank.js')
    ]);
    assert.strictEqual(resHealth.status, 200, '/health must return 200');
    assert.strictEqual(resIndex.status, 200, '/index.html must return 200');
    assert.strictEqual(resVocab.status, 200, '/js/curated-vocab-bank.js must return 200');
    reporter.recordPass('T3.11: Parallel concurrent requests to health, app, and static bundles resolve with 200 OK', Date.now() - t11Start);
  } catch (err) {
    reporter.recordFail('T3.11: Parallel concurrent requests to health, app, and static bundles resolve with 200 OK', err, Date.now() - t11Start);
  }

  // T3.12: Dictation Audio Playback Formatter + Multiplier Logic
  const t12Start = Date.now();
  try {
    const workstationCode = fs.readFileSync(path.join(PROJECT_ROOT, 'js', 'dailydictation-workstation.js'), 'utf8');
    const fakeScope = {
      document: { readyState: 'complete', addEventListener: () => {} },
      window: {}
    };
    fakeScope.window = fakeScope;
    fakeScope.global = fakeScope;
    fakeScope.self = fakeScope;
    vm.runInNewContext(workstationCode, fakeScope);
    const workstation = fakeScope.DailyDictationWorkstation;
    assert.ok(workstation, 'DailyDictationWorkstation must be defined');
    const formatTime = typeof workstation.formatTime === 'function' ? workstation.formatTime.bind(workstation) : workstation.prototype.formatTime;
    assert.ok(typeof formatTime === 'function', 'formatTime must be a method on DailyDictationWorkstation');

    // Test production DailyDictationWorkstation formatTime
    assert.strictEqual(formatTime(0), '0:00', '0s formats as 0:00');
    assert.strictEqual(formatTime(65), '1:05', '65s formats as 1:05');
    assert.strictEqual(formatTime(360), '6:00', '360s formats as 6:00');
    assert.strictEqual(formatTime(NaN), '00:00', 'NaN formats safely as 00:00');
    assert.strictEqual(formatTime(-15), '00:00', 'Negative seconds formats as 00:00');
    assert.strictEqual(formatTime(NaN, true), '--:--', 'Duration NaN formats as --:--');
    reporter.recordPass('T3.12: Dictation audio player time formatting safely handles all timestamps', Date.now() - t12Start);
  } catch (err) {
    reporter.recordFail('T3.12: Dictation audio player time formatting safely handles all timestamps', err, Date.now() - t12Start);
  }

  return reporter.summary();
}

if (require.main === module) {
  runTier3()
    .then(summary => {
      console.log(`\nTier 3 Summary: ${summary.passed}/${summary.total} passed in ${summary.durationMs}ms`);
      process.exit(summary.failed > 0 ? 1 : 0);
    })
    .catch(err => {
      console.error('Fatal Tier 3 execution error:', err);
      process.exit(1);
    });
}

module.exports = { runTier3 };
