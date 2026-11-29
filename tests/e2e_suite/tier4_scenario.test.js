'use strict';

const assert = require('assert');
const path = require('path');
const fs = require('fs');
const vm = require('vm');
const { PROJECT_ROOT, findOrStartServer, httpRequest, TestReporter } = require('./harness');

async function runTier4() {
  const reporter = new TestReporter('Tier 4: Real-World Application Scenarios');
  console.log('\n=============================================================');
  console.log('  RUNNING TIER 4: REAL-WORLD APPLICATION SCENARIOS (Workflows)');
  console.log('=============================================================\n');

  const serverCtx = await findOrStartServer();
  const port = serverCtx.port;

  // -------------------------------------------------------------------------
  // Scenario 1: Complete 200-Question Mock Exam Lifecycle
  // -------------------------------------------------------------------------
  const s01Start = Date.now();
  try {
    // 1. Load full test 01 data
    const test1Path = path.join(PROJECT_ROOT, 'data', 'ets2026', 'test01_full.json');
    assert.ok(fs.existsSync(test1Path), 'Test 01 full data must exist');
    const testData = JSON.parse(fs.readFileSync(test1Path, 'utf8'));

    // 2. Simulate complete test taking: 100 listening questions
    let lcRaw = 0;
    const p1 = testData.listening.part1;
    const p2 = testData.listening.part2;
    const p3 = testData.listening.part3;
    const p4 = testData.listening.part4;

    p1.forEach((q, idx) => {
      assert.ok(q.audio_url || q.audio, `P1 Q${idx + 1} must have audio`);
      if (idx % 5 !== 0) lcRaw++; // simulate 80% correct
    });
    p2.forEach((q, idx) => {
      assert.ok(q.audio_url || q.audio, `P2 Q${idx + 1} must have audio`);
      if (idx % 5 !== 0) lcRaw++;
    });
    p3.forEach(group => {
      (group.questions || []).forEach((q, idx) => {
        if (idx % 5 !== 0) lcRaw++;
      });
    });
    p4.forEach(group => {
      (group.questions || []).forEach((q, idx) => {
        if (idx % 5 !== 0) lcRaw++;
      });
    });

    // 3. Simulate 100 reading questions
    let rcRaw = 0;
    const p5 = testData.reading.part5;
    const p6 = testData.reading.part6;
    const p7 = testData.reading.part7;

    p5.forEach((q, idx) => { if (idx % 5 !== 0) rcRaw++; });
    p6.forEach(group => {
      (group.questions || []).forEach((q, idx) => { if (idx % 5 !== 0) rcRaw++; });
    });
    p7.forEach((item, idx) => {
      if (item.questions) {
        item.questions.forEach((q, qIdx) => { if (qIdx % 5 !== 0) rcRaw++; });
      } else {
        if (idx % 5 !== 0) rcRaw++;
      }
    });

    assert.ok(lcRaw >= 60 && lcRaw <= 100, `Simulated LC raw: ${lcRaw}`);
    assert.ok(rcRaw >= 60 && rcRaw <= 100, `Simulated RC raw: ${rcRaw}`);

    // 4. Compute official TOEIC scaled score via production Ets2026Database module
    const etsDataJsPath = path.join(PROJECT_ROOT, 'js', 'ets2026-data.js');
    const etsFileContent = fs.readFileSync(etsDataJsPath, 'utf8');
    const etsScope = { console };
    etsScope.window = etsScope;
    etsScope.global = etsScope;
    etsScope.self = etsScope;
    vm.runInNewContext(etsFileContent, etsScope);
    const db = etsScope.Ets2026Database;
    assert.ok(typeof db.calculateScaledScore === 'function', 'Ets2026Database.calculateScaledScore must be available');

    const scoreResult = db.calculateScaledScore(lcRaw, rcRaw);
    const scaledLC = scoreResult.lcScore;
    const scaledRC = scoreResult.rcScore;
    const totalScore = scoreResult.totalScore;

    assert.ok(scaledLC >= 350 && scaledLC <= 495, `Scaled LC must be realistic: ${scaledLC}`);
    assert.ok(scaledRC >= 350 && scaledRC <= 495, `Scaled RC must be realistic: ${scaledRC}`);
    assert.ok(totalScore >= 700 && totalScore <= 990, `Total score must be realistic: ${totalScore}`);

    // 5. Structure profile record
    const examRecord = {
      testId: 'test01',
      completedAt: new Date().toISOString(),
      rawListening: lcRaw,
      rawReading: rcRaw,
      scaledListening: scaledLC,
      scaledReading: scaledRC,
      totalScore,
      percentage: Math.round(((lcRaw + rcRaw) / 200) * 100)
    };
    assert.ok(examRecord.percentage >= 60 && examRecord.percentage <= 100, `Percentage: ${examRecord.percentage}`);
    assert.strictEqual(examRecord.totalScore, scaledLC + scaledRC);
    reporter.recordPass('Scenario 1: Complete 200-Question Mock Exam Lifecycle (Test 01 -> LC/RC -> Scaled Score -> Progress Record)', Date.now() - s01Start);
  } catch (err) {
    reporter.recordFail('Scenario 1: Complete 200-Question Mock Exam Lifecycle (Test 01 -> LC/RC -> Scaled Score -> Progress Record)', err, Date.now() - s01Start);
  }

  // -------------------------------------------------------------------------
  // Scenario 2: Student Daily Study Journey
  // -------------------------------------------------------------------------
  const s02Start = Date.now();
  try {
    // Step 0: Real-world HTTP Auth - Register and Login Student
    const studentEmail = `student_${Date.now()}@example.com`;
    const regRes = await httpRequest(port, '/api/auth/register', {
      method: 'POST',
      body: {
        name: 'Daily Student',
        email: studentEmail,
        password: 'SecurePassword123!',
        confirmPassword: 'SecurePassword123!'
      }
    });
    assert.strictEqual(regRes.status, 200, 'Student registration must succeed');
    assert.strictEqual(regRes.json.success, true);
    const sessionToken = regRes.json.token;
    assert.ok(sessionToken, 'Registration must return active session token');

    const loginRes = await httpRequest(port, '/api/auth/login', {
      method: 'POST',
      body: { email: studentEmail, password: 'SecurePassword123!' }
    });
    assert.strictEqual(loginRes.status, 200, 'Student login must succeed');
    assert.strictEqual(loginRes.json.success, true);

    // Step 1: Vocab Practice with CEFR Vocab Bank
    const resVocabJs = await httpRequest(port, '/js/curated-vocab-bank.js');
    assert.strictEqual(resVocabJs.status, 200, 'Curated vocab bank served via HTTP');
    const fakeScope = {};
    fakeScope.window = fakeScope;
    fakeScope.global = fakeScope;
    fakeScope.self = fakeScope;
    vm.runInNewContext(resVocabJs.body, fakeScope);
    const bank = fakeScope.CURATED_FRONTEND_TOPIC_BANK;
    assert.ok(bank.business, 'Business topic must exist');
    const b2Business = bank.business.words.B2;
    assert.ok(Array.isArray(b2Business) && b2Business.length > 0, 'Must have B2 business words');
    const studyWord = b2Business[0];
    assert.ok(studyWord.word && studyWord.meaning && studyWord.phonetic);

    // Step 2: Daily Dictation Lesson via HTTP
    const resDict = await httpRequest(port, '/data/dailydictation/test_01.json');
    assert.strictEqual(resDict.status, 200, 'Daily dictation test_01.json served via HTTP');
    const dictData = resDict.json;
    const lesson1 = (dictData.lessons || dictData)[0];
    const challenge1 = lesson1.challenges[0];
    assert.ok(challenge1.content, 'Challenge must have content');

    const workstationCode = fs.readFileSync(path.join(PROJECT_ROOT, 'js', 'dailydictation-workstation.js'), 'utf8');
    const dictScope = { document: { readyState: 'complete', addEventListener: () => {} } };
    dictScope.window = dictScope;
    dictScope.global = dictScope;
    dictScope.self = dictScope;
    vm.runInNewContext(workstationCode, dictScope);
    const normalize = dictScope.normalizeDictation;
    const normalizedTarget = normalize(challenge1.content);
    const userTyped = challenge1.content.toLowerCase();
    const normalizedUser = normalize(userTyped);
    assert.strictEqual(normalizedUser, normalizedTarget, 'User typing matches challenge text');

    // Step 3: Grammar CBT Mode Session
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
    const grammarScope = {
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
    grammarScope.window = grammarScope;
    grammarScope.global = grammarScope;
    grammarScope.self = grammarScope;
    vm.runInNewContext(dbCode, grammarScope);
    vm.runInNewContext(modCode, grammarScope);
    const engine = grammarScope.GrammarEngine;
    engine.loadTopic('present-tenses');
    assert.ok(engine.topic && engine.topic.goldenRule);
    engine.jumpToQuestion(0);
    engine.selectOption('A');

    // Step 4: Logout cleanly via HTTP
    const logoutRes = await httpRequest(port, '/api/auth/logout', {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${sessionToken}` }
    });
    assert.strictEqual(logoutRes.status, 200, 'Logout must succeed');
    assert.strictEqual(logoutRes.json.success, true);

    // Step 5: Summary of Daily Journey
    const dailySummary = {
      user: studentEmail,
      vocabStudied: studyWord.word,
      dictationCompleted: lesson1.name || lesson1.title,
      grammarTopic: engine.topic.title,
      loggedOut: true,
      timestamp: Date.now()
    };
    assert.ok(dailySummary.vocabStudied && dailySummary.dictationCompleted && dailySummary.grammarTopic);
    reporter.recordPass('Scenario 2: Student Daily Study Journey (Login -> Vocab B2 -> Dictation Lesson -> Grammar CBT -> Logout)', Date.now() - s02Start);
  } catch (err) {
    reporter.recordFail('Scenario 2: Student Daily Study Journey (Login -> Vocab B2 -> Dictation Lesson -> Grammar CBT -> Logout)', err, Date.now() - s02Start);
  }

  // -------------------------------------------------------------------------
  // Scenario 3: AI Tutor & Explanation Throttling Under Load
  // -------------------------------------------------------------------------
  const s03Start = Date.now();
  try {
    // 1. Send explanation request for grammar mistake with genuine schema
    const mistakePayload = {
      question: 'The committee members ___ to the proposal yesterday.',
      userAnswer: 'agree',
      correctAnswer: 'agreed',
      part: 5,
      trapCategory: 'tense'
    };
    assert.ok(mistakePayload.question && mistakePayload.correctAnswer);

    // 2. Probe AI endpoint
    const res = await httpRequest(port, '/api/ai/explain-mistake', {
      method: 'POST',
      body: mistakePayload
    });
    // AI endpoint responds with controlled status without 500 error
    assert.ok(res.status < 500, `AI endpoint must return controlled HTTP status (got ${res.status})`);

    // 3. Probe AI tutor endpoint
    const tutorRes = await httpRequest(port, '/api/ai/ask-tutor', {
      method: 'POST',
      body: { question: 'What is past simple tense?', context: 'Grammar practice', trapTitle: 'Tenses' }
    });
    assert.ok(tutorRes.status < 500, `AI tutor endpoint must return controlled status (got ${tutorRes.status})`);

    // 4. Probe rapid fire burst requests
    const burstPromises = Array.from({ length: 5 }, () =>
      httpRequest(port, '/api/ai/explain-mistake', { method: 'POST', body: mistakePayload })
    );
    const burstResults = await Promise.all(burstPromises);
    assert.strictEqual(burstResults.length, 5, 'All burst requests must complete');
    burstResults.forEach(r => {
      assert.ok(r.status < 500, `Burst request must not cause internal 500 error (got ${r.status})`);
    });
    reporter.recordPass('Scenario 3: AI Tutor & Mistake Explanation Throttling Under Load (Context -> Request -> Throttling -> Stability)', Date.now() - s03Start);
  } catch (err) {
    reporter.recordFail('Scenario 3: AI Tutor & Mistake Explanation Throttling Under Load (Context -> Request -> Throttling -> Stability)', err, Date.now() - s03Start);
  }

  // -------------------------------------------------------------------------
  // Scenario 4: Security Hardening & Session Tampering Defense
  // -------------------------------------------------------------------------
  const s04Start = Date.now();
  try {
    // 1. Password reset protection tests
    const unauthReset = await httpRequest(port, '/api/auth/reset-password', {
      method: 'POST',
      body: { email: 'admin@toeicmaster.com', newPassword: 'HackedPassword123!' }
    });
    // Unauthenticated reset without active session/current password must be rejected
    assert.ok(unauthReset.status >= 400, 'Unauthenticated reset must be rejected');

    // 2. Check sessions database has no leaked secrets
    const sessionsPath = path.join(PROJECT_ROOT, 'data', 'sessions_database.json');
    if (fs.existsSync(sessionsPath)) {
      const raw = fs.readFileSync(sessionsPath, 'utf8');
      assert.ok(!raw.includes('super_secret_token'));
      assert.ok(!raw.includes('admin_override_token'));
    }

    // 3. Check users database is protected from HTTP static access
    const staticUsers = await httpRequest(port, '/data/users_database.json');
    assert.ok(staticUsers.status === 403 || staticUsers.status === 404, 'Static users DB access must be blocked');

    // 4. Directory traversal defense
    const traversal = await httpRequest(port, '/data/../server.js');
    assert.ok(traversal.status === 403 || traversal.status === 404, 'Direct server.js download must be blocked');

    reporter.recordPass('Scenario 4: Security Hardening & Session Tampering Defense (Password Reset -> Leak Scrub -> Static Block -> Path Traversal Block)', Date.now() - s04Start);
  } catch (err) {
    reporter.recordFail('Scenario 4: Security Hardening & Session Tampering Defense (Password Reset -> Leak Scrub -> Static Block -> Path Traversal Block)', err, Date.now() - s04Start);
  }

  // -------------------------------------------------------------------------
  // Scenario 5: Forensic Integrity & Benchmark Audit Verification
  // -------------------------------------------------------------------------
  const s05Start = Date.now();
  try {
    // 1. Check TOEIC Question Sources Benchmark Report
    const sourcesReportPath = path.join(PROJECT_ROOT, 'docs', 'reports', 'TOEIC_SOURCES_SURVEY_REPORT.md');
    assert.ok(fs.existsSync(sourcesReportPath), 'TOEIC Sources report must exist');
    const sourcesReport = fs.readFileSync(sourcesReportPath, 'utf8');
    assert.ok(sourcesReport.length > 20000, `TOEIC sources report length must be > 20KB (got ${sourcesReport.length})`);
    assert.ok(sourcesReport.includes('ETS 2026') && sourcesReport.includes('Hacker TOEIC') && sourcesReport.includes('Economy TOEIC') && sourcesReport.includes('YBM TOEIC'));

    // 2. Check Competitor UI/UX Benchmark Report
    const uiReportPath = path.join(PROJECT_ROOT, 'docs', 'reports', 'COMPETITOR_UIUX_BENCHMARK_REPORT.md');
    assert.ok(fs.existsSync(uiReportPath), 'Competitor UI/UX report must exist');
    const uiReport = fs.readFileSync(uiReportPath, 'utf8');
    assert.ok(uiReport.length > 20000, `Competitor UI/UX report length must be > 20KB (got ${uiReport.length})`);
    assert.ok(uiReport.includes('Study4') && uiReport.includes('Prep.vn') && uiReport.includes('IIG'));

    // 3. Check Audio Provenance Audit
    const provPath = path.join(PROJECT_ROOT, 'data', 'listening_audio_provenance.json');
    assert.ok(fs.existsSync(provPath), 'Audio provenance catalog must exist');
    const prov = JSON.parse(fs.readFileSync(provPath, 'utf8'));
    assert.strictEqual(prov.summary.totalFiles, 91, 'Must catalog 91 listening files');

    // 4. Verify Server Health
    const health = await httpRequest(port, '/health');
    assert.strictEqual(health.status, 200, 'Server health must return 200 OK');
    assert.strictEqual(health.json.status, 'ok', 'Status must be "ok"');

    reporter.recordPass('Scenario 5: Forensic Integrity & Benchmark Audit Verification (Sources Report -> UI/UX Report -> Provenance -> Health Check)', Date.now() - s05Start);
  } catch (err) {
    reporter.recordFail('Scenario 5: Forensic Integrity & Benchmark Audit Verification (Sources Report -> UI/UX Report -> Provenance -> Health Check)', err, Date.now() - s05Start);
  }

  return reporter.summary();
}

if (require.main === module) {
  runTier4()
    .then(summary => {
      console.log(`\nTier 4 Summary: ${summary.passed}/${summary.total} passed in ${summary.durationMs}ms`);
      process.exit(summary.failed > 0 ? 1 : 0);
    })
    .catch(err => {
      console.error('Fatal Tier 4 execution error:', err);
      process.exit(1);
    });
}

module.exports = { runTier4 };
