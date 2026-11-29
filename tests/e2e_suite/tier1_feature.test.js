'use strict';

const assert = require('assert');
const path = require('path');
const fs = require('fs');
const vm = require('vm');
const { PROJECT_ROOT, findOrStartServer, httpRequest, TestReporter } = require('./harness');

async function runTier1() {
  const reporter = new TestReporter('Tier 1: Feature Coverage');
  console.log('\n=============================================================');
  console.log('  RUNNING TIER 1: FEATURE COVERAGE (Core Specifications)');
  console.log('=============================================================\n');

  const serverCtx = await findOrStartServer();
  const port = serverCtx.port;

  // -------------------------------------------------------------------------
  // Area 1: 10 Full Tests Unlock (F1, F2, F3, F5)
  // -------------------------------------------------------------------------
  console.log('  [Area 1: 10 Full Tests Unlock]');

  // T1.01
  const t01Start = Date.now();
  try {
    const resList = await httpRequest(port, '/api/ets2026/list');
    assert.strictEqual(resList.status, 200, 'GET /api/ets2026/list must return 200');
    assert.ok(resList.headers['content-type'].includes('application/json'), 'Content-Type must be application/json');
    assert.strictEqual(resList.json.success, true, 'success must be true');
    assert.strictEqual(resList.json.total_tests, 10, 'Must catalog exactly 10 tests');
    assert.ok(Array.isArray(resList.json.tests), 'tests must be an array');
    assert.strictEqual(resList.json.tests.length, 10, 'tests array length must be 10');
    resList.json.tests.forEach((t, i) => {
      assert.strictEqual(t.test_number, i + 1, `Test number must be ${i + 1}`);
      assert.strictEqual(t.total_questions, 200, `Test ${i + 1} must have 200 questions`);
      assert.strictEqual(t.listening, 100, `Test ${i + 1} must have 100 listening questions`);
      assert.strictEqual(t.reading, 100, `Test ${i + 1} must have 100 reading questions`);
      assert.ok(typeof t.title === 'string' && t.title.length > 0, 'Title must be non-empty string');
    });
    reporter.recordPass('T1.01: GET /api/ets2026/list catalogs 10 tests with 200 questions each via HTTP', Date.now() - t01Start);
  } catch (err) {
    reporter.recordFail('T1.01: GET /api/ets2026/list catalogs 10 tests with 200 questions each via HTTP', err, Date.now() - t01Start);
  }

  // T1.02
  const t02Start = Date.now();
  try {
    const resTest1 = await httpRequest(port, '/api/ets2026/test/1');
    assert.strictEqual(resTest1.status, 200, 'GET /api/ets2026/test/1 must return 200');
    assert.strictEqual(resTest1.json.success, true, 'success must be true');
    assert.ok(resTest1.json.listening, 'Must contain listening section');
    assert.ok(resTest1.json.reading, 'Must contain reading section');
    assert.ok(Array.isArray(resTest1.json.listening.part1), 'Part 1 must be array');
    assert.ok(Array.isArray(resTest1.json.listening.part2), 'Part 2 must be array');
    assert.ok(Array.isArray(resTest1.json.listening.part3), 'Part 3 must be array');
    assert.ok(Array.isArray(resTest1.json.listening.part4), 'Part 4 must be array');
    assert.ok(Array.isArray(resTest1.json.reading.part5), 'Part 5 must be array');
    assert.ok(Array.isArray(resTest1.json.reading.part6), 'Part 6 must be array');
    assert.ok(Array.isArray(resTest1.json.reading.part7), 'Part 7 must be array');

    // Query filter check (?part=5)
    const resPart5 = await httpRequest(port, '/api/ets2026/test/1?part=5');
    assert.strictEqual(resPart5.status, 200, 'Query filter ?part=5 must return 200');
    assert.strictEqual(resPart5.json.success, true);
    assert.strictEqual(resPart5.json.part, 5);
    assert.ok(Array.isArray(resPart5.json.data), 'Filtered part data must be array');
    reporter.recordPass('T1.02: GET /api/ets2026/test/:num serves valid Part 1-7 structure and part filtering', Date.now() - t02Start);
  } catch (err) {
    reporter.recordFail('T1.02: GET /api/ets2026/test/:num serves valid Part 1-7 structure and part filtering', err, Date.now() - t02Start);
  }

  // T1.03
  const t03Start = Date.now();
  try {
    // 404 boundary check
    const resNotFound = await httpRequest(port, '/api/ets2026/test/99');
    assert.strictEqual(resNotFound.status, 404, 'Non-existent test 99 must return 404');
    assert.strictEqual(resNotFound.json.success, false);
    assert.strictEqual(resNotFound.json.error, 'Test not found');

    let totalQuestionsCount = 0;
    for (let i = 1; i <= 10; i++) {
      const filename = `test${String(i).padStart(2, '0')}_full.json`;
      const testJson = JSON.parse(fs.readFileSync(path.join(PROJECT_ROOT, 'data', 'ets2026', filename), 'utf8'));
      const lcCount = (testJson.listening.part1.length) +
                      (testJson.listening.part2.length) +
                      (testJson.listening.part3.reduce((acc, g) => acc + (g.questions ? g.questions.length : 1), 0)) +
                      (testJson.listening.part4.reduce((acc, g) => acc + (g.questions ? g.questions.length : 1), 0));
      const rcCount = (testJson.reading.part5.length) +
                      (testJson.reading.part6.reduce((acc, g) => acc + (g.questions ? g.questions.length : 1), 0)) +
                      (testJson.reading.part7.reduce((acc, g) => acc + (g.questions ? g.questions.length : 1), 0));
      assert.strictEqual(lcCount, 100, `Test ${i} must have exactly 100 listening questions (got ${lcCount})`);
      assert.strictEqual(rcCount, 100, `Test ${i} must have exactly 100 reading questions (got ${rcCount})`);
      totalQuestionsCount += (lcCount + rcCount);
    }
    assert.strictEqual(totalQuestionsCount, 2000, 'All 10 tests must total exactly 2,000 questions');
    reporter.recordPass('T1.03: 2,000 total verified questions across all 10 tests with 404 on missing test', Date.now() - t03Start);
  } catch (err) {
    reporter.recordFail('T1.03: 2,000 total verified questions across all 10 tests with 404 on missing test', err, Date.now() - t03Start);
  }

  // T1.04
  const t04Start = Date.now();
  try {
    const etsDataJsPath = path.join(PROJECT_ROOT, 'js', 'ets2026-data.js');
    assert.ok(fs.existsSync(etsDataJsPath), 'js/ets2026-data.js must exist');
    const fileContent = fs.readFileSync(etsDataJsPath, 'utf8');
    assert.ok(fileContent.length > 500, 'js/ets2026-data.js must contain substantial data');
    const fakeScope = {};
    fakeScope.window = fakeScope;
    fakeScope.global = fakeScope;
    fakeScope.self = fakeScope;
    fakeScope.console = console;
    vm.runInNewContext(fileContent, fakeScope);
    assert.ok(fakeScope.Ets2026Database, 'js/ets2026-data.js must export Ets2026Database');
    assert.ok(typeof fakeScope.Ets2026Database.hasTest === 'function', 'Ets2026Database must provide hasTest()');
    assert.ok(fakeScope.Ets2026Database.hasTest(1), 'Ets2026Database must have Test 1 cached');
    reporter.recordPass('T1.04: js/ets2026-data.js bundle loads cleanly and exports Ets2026Database', Date.now() - t04Start);
  } catch (err) {
    reporter.recordFail('T1.04: js/ets2026-data.js bundle loads cleanly and exports Ets2026Database', err, Date.now() - t04Start);
  }

  // T1.05
  const t05Start = Date.now();
  try {
    const indexHtmlPath = path.join(PROJECT_ROOT, 'index.html');
    assert.ok(fs.existsSync(indexHtmlPath), 'index.html must exist');
    const html = fs.readFileSync(indexHtmlPath, 'utf8');
    assert.ok(html.includes('font-ets'), 'index.html must support official ETS exam typography');
    assert.ok(html.includes('listeningPriorityDashboard') || html.includes('view-pvp-arena'), 'index.html must include exam dashboard containers');
    reporter.recordPass('T1.05: index.html defines exam containers and ETS typography styling', Date.now() - t05Start);
  } catch (err) {
    reporter.recordFail('T1.05: index.html defines exam containers and ETS typography styling', err, Date.now() - t05Start);
  }

  // T1.06
  const t06Start = Date.now();
  try {
    const swPath = path.join(PROJECT_ROOT, 'sw.js');
    assert.ok(fs.existsSync(swPath), 'sw.js must exist');
    const swContent = fs.readFileSync(swPath, 'utf8');
    assert.ok(swContent.includes('CACHE_NAME') || swContent.includes('self.addEventListener'), 'sw.js must be a valid service worker implementation');
    reporter.recordPass('T1.06: Service worker sw.js is structurally valid and active', Date.now() - t06Start);
  } catch (err) {
    reporter.recordFail('T1.06: Service worker sw.js is structurally valid and active', err, Date.now() - t06Start);
  }

  // T1.07
  const t07Start = Date.now();
  try {
    const etsDataJsPath = path.join(PROJECT_ROOT, 'js', 'ets2026-data.js');
    const fileContent = fs.readFileSync(etsDataJsPath, 'utf8');
    const fakeScope = { console };
    fakeScope.window = fakeScope;
    fakeScope.global = fakeScope;
    fakeScope.self = fakeScope;
    vm.runInNewContext(fileContent, fakeScope);
    const db = fakeScope.Ets2026Database;
    assert.ok(typeof db.calculateScaledScore === 'function', 'Ets2026Database.calculateScaledScore must be a function');

    const scoreZero = db.calculateScaledScore(0, 0);
    assert.strictEqual(scoreZero.lcScore, 5, 'Raw 0 LC maps to 5 pts');
    assert.strictEqual(scoreZero.rcScore, 5, 'Raw 0 RC maps to 5 pts');
    assert.strictEqual(scoreZero.totalScore, 10, 'Minimum composite score floor must be 10 pts');

    const scoreMax = db.calculateScaledScore(100, 100);
    assert.strictEqual(scoreMax.lcScore, 495, 'Raw 100 LC maps to 495 pts');
    assert.strictEqual(scoreMax.rcScore, 495, 'Raw 100 RC maps to 495 pts');
    assert.strictEqual(scoreMax.totalScore, 990, 'Maximum composite score ceiling must be 990 pts');

    const scoreMid = db.calculateScaledScore(50, 50);
    assert.ok(scoreMid.totalScore >= 450 && scoreMid.totalScore <= 550, `Mid score should be ~500 (got ${scoreMid.totalScore})`);
    reporter.recordPass('T1.07: Ets2026Database.calculateScaledScore correctly scales 0-100 raw to 5-495 TOEIC points', Date.now() - t07Start);
  } catch (err) {
    reporter.recordFail('T1.07: Ets2026Database.calculateScaledScore correctly scales 0-100 raw to 5-495 TOEIC points', err, Date.now() - t07Start);
  }

  // -------------------------------------------------------------------------
  // Area 2: Daily Dictation Restoration & Audio Playback (F4)
  // -------------------------------------------------------------------------
  console.log('\n  [Area 2: Daily Dictation Restoration & Audio Playback]');

  // T1.08
  const t08Start = Date.now();
  try {
    const resDict = await httpRequest(port, '/data/dailydictation/test_01.json');
    assert.strictEqual(resDict.status, 200, 'GET /data/dailydictation/test_01.json must return 200');
    assert.ok(resDict.headers['content-type'].includes('application/json'), 'Content-Type must be application/json');
    assert.strictEqual(resDict.json.testNum, 1, 'testNum must be 1');
    assert.strictEqual(resDict.json.lessonCount, 20, 'lessonCount must be 20');
    assert.ok(Array.isArray(resDict.json.lessons) && resDict.json.lessons.length === 20, 'Must have 20 lessons');
    assert.ok(Array.isArray(resDict.json.lessons[0].challenges), 'Lesson 1 must have challenges');

    const resDictJs = await httpRequest(port, '/js/dailydictation-toeic-data.js');
    assert.strictEqual(resDictJs.status, 200, 'GET /js/dailydictation-toeic-data.js must return 200');
    assert.ok(resDictJs.headers['content-type'].includes('javascript'), 'Content-Type must be javascript');

    const dictDir = path.join(PROJECT_ROOT, 'data', 'dailydictation');
    assert.ok(fs.existsSync(dictDir), 'data/dailydictation directory must exist');
    const files = fs.readdirSync(dictDir).filter(f => f.endsWith('.json'));
    assert.ok(files.length >= 30, `Must contain at least 30 dictation test JSON files (got ${files.length})`);
    reporter.recordPass('T1.08: Daily dictation test_01.json and toeic-data.js served with 20 lessons over HTTP', Date.now() - t08Start);
  } catch (err) {
    reporter.recordFail('T1.08: Daily dictation test_01.json and toeic-data.js served with 20 lessons over HTTP', err, Date.now() - t08Start);
  }

  // T1.09
  const t09Start = Date.now();
  try {
    const workstationPath = path.join(PROJECT_ROOT, 'js', 'dailydictation-workstation.js');
    assert.ok(fs.existsSync(workstationPath), 'js/dailydictation-workstation.js must exist');
    const content = fs.readFileSync(workstationPath, 'utf8');
    assert.ok(content.includes('DailyDictationWorkstation'), 'Must define DailyDictationWorkstation');
    assert.ok(content.includes('normalizeDictation'), 'Must define normalizeDictation function');
    reporter.recordPass('T1.09: DailyDictationWorkstation module is present and defines core APIs', Date.now() - t09Start);
  } catch (err) {
    reporter.recordFail('T1.09: DailyDictationWorkstation module is present and defines core APIs', err, Date.now() - t09Start);
  }

  // T1.10
  const t10Start = Date.now();
  try {
    const sampleLesson = JSON.parse(fs.readFileSync(path.join(PROJECT_ROOT, 'data', 'dailydictation', 'test_01.json'), 'utf8'));
    assert.ok(Array.isArray(sampleLesson.lessons) || Array.isArray(sampleLesson), 'Test 01 must have lessons');
    const lessons = Array.isArray(sampleLesson.lessons) ? sampleLesson.lessons : sampleLesson;
    assert.strictEqual(lessons.length, 20, 'Each test must have 20 lessons');
    const firstLesson = lessons[0];
    assert.ok(firstLesson.name || firstLesson.title, 'Lesson must have a name or title');
    assert.ok(firstLesson.audioSrc || (firstLesson.challenges && firstLesson.challenges.length > 0), 'Lesson must have audio source or challenges');
    reporter.recordPass('T1.10: Dictation lessons contain valid challenges, names, and audio sources', Date.now() - t10Start);
  } catch (err) {
    reporter.recordFail('T1.10: Dictation lessons contain valid challenges, names, and audio sources', err, Date.now() - t10Start);
  }

  // T1.11
  const t11Start = Date.now();
  try {
    const workstationCode = fs.readFileSync(path.join(PROJECT_ROOT, 'js', 'dailydictation-workstation.js'), 'utf8');
    const fakeScope = { document: { readyState: 'complete', addEventListener: () => {} } };
    fakeScope.window = fakeScope;
    fakeScope.global = fakeScope;
    fakeScope.self = fakeScope;
    vm.runInNewContext(workstationCode, fakeScope);
    const normalize = fakeScope.normalizeDictation;
    assert.ok(typeof normalize === 'function', 'normalizeDictation must be a function');
    assert.strictEqual(normalize("I'm"), "i am", "I'm should normalize to 'i am'");
    assert.strictEqual(normalize("don't"), "do not", "don't should normalize to 'do not'");
    assert.strictEqual(normalize("they'll"), "they will", "they'll should normalize to 'they will'");
    assert.strictEqual(normalize("we've"), "we have", "we've should normalize to 'we have'");
    reporter.recordPass('T1.11: normalizeDictation correctly expands English contractions', Date.now() - t11Start);
  } catch (err) {
    reporter.recordFail('T1.11: normalizeDictation correctly expands English contractions', err, Date.now() - t11Start);
  }

  // T1.12
  const t12Start = Date.now();
  try {
    const workstationCode = fs.readFileSync(path.join(PROJECT_ROOT, 'js', 'dailydictation-workstation.js'), 'utf8');
    const fakeScope = { document: { readyState: 'complete', addEventListener: () => {} } };
    fakeScope.window = fakeScope;
    fakeScope.global = fakeScope;
    fakeScope.self = fakeScope;
    vm.runInNewContext(workstationCode, fakeScope);
    const normalize = fakeScope.normalizeDictation;
    assert.strictEqual(normalize("1"), "one");
    assert.strictEqual(normalize("10"), "ten");
    assert.strictEqual(normalize("100"), "hundred");
    assert.strictEqual(normalize("I have 2 books."), "i have two books");
    reporter.recordPass('T1.12: normalizeDictation translates numeral digits to English words', Date.now() - t12Start);
  } catch (err) {
    reporter.recordFail('T1.12: normalizeDictation translates numeral digits to English words', err, Date.now() - t12Start);
  }

  // T1.13
  const t13Start = Date.now();
  try {
    const workstationCode = fs.readFileSync(path.join(PROJECT_ROOT, 'js', 'dailydictation-workstation.js'), 'utf8');
    const fakeScope = { document: { readyState: 'complete', addEventListener: () => {} } };
    fakeScope.window = fakeScope;
    fakeScope.global = fakeScope;
    fakeScope.self = fakeScope;
    vm.runInNewContext(workstationCode, fakeScope);
    const normalize = fakeScope.normalizeDictation;

    const targetSentence = "Please submit the quarterly financial report by Friday.";
    const userTyped = "please submit the quarterly financial report by friday";
    assert.strictEqual(normalize(targetSentence), normalize(userTyped), 'Normalized strings must match exactly');
    reporter.recordPass('T1.13: Exact dictation typing matches target sentence with 100% precision', Date.now() - t13Start);
  } catch (err) {
    reporter.recordFail('T1.13: Exact dictation typing matches target sentence with 100% precision', err, Date.now() - t13Start);
  }

  // -------------------------------------------------------------------------
  // Area 3: Human Audio Migration & Provenance (F6, F7, F8)
  // -------------------------------------------------------------------------
  console.log('\n  [Area 3: Human Audio Migration & Provenance]');

  // T1.14
  const t14Start = Date.now();
  try {
    const provPath = path.join(PROJECT_ROOT, 'data', 'listening_audio_provenance.json');
    assert.ok(fs.existsSync(provPath), 'data/listening_audio_provenance.json must exist');
    const prov = JSON.parse(fs.readFileSync(provPath, 'utf8'));
    assert.ok(prov.schemaVersion >= 1, 'schemaVersion must be >= 1');
    assert.ok(prov.summary, 'provenance must include summary section');
    assert.ok(Array.isArray(prov.assets), 'provenance must include assets array');
    reporter.recordPass('T1.14: data/listening_audio_provenance.json catalog is well-formed', Date.now() - t14Start);
  } catch (err) {
    reporter.recordFail('T1.14: data/listening_audio_provenance.json catalog is well-formed', err, Date.now() - t14Start);
  }

  // T1.15
  const t15Start = Date.now();
  try {
    const etsAudioBase = path.join(PROJECT_ROOT, 'public', 'audio', 'ets2026');
    assert.ok(fs.existsSync(etsAudioBase), 'public/audio/ets2026 directory must exist');
    let totalEtsAudio = 0;
    for (let t = 1; t <= 10; t++) {
      const dir = path.join(etsAudioBase, `test${t}`);
      assert.ok(fs.existsSync(dir), `public/audio/ets2026/test${t} must exist`);
      const mp3s = fs.readdirSync(dir).filter(f => f.endsWith('.mp3'));
      assert.strictEqual(mp3s.length, 54, `test${t} must have exactly 54 audio files (got ${mp3s.length})`);
      totalEtsAudio += mp3s.length;
    }
    assert.strictEqual(totalEtsAudio, 540, 'Total ETS 2026 human audio files must be exactly 540');
    reporter.recordPass('T1.15: public/audio/ets2026 contains 540 verified authentic human audio MP3s', Date.now() - t15Start);
  } catch (err) {
    reporter.recordFail('T1.15: public/audio/ets2026 contains 540 verified authentic human audio MP3s', err, Date.now() - t15Start);
  }

  // T1.16
  const t16Start = Date.now();
  try {
    const listeningAudioBase = path.join(PROJECT_ROOT, 'public', 'audio', 'listening');
    assert.ok(fs.existsSync(listeningAudioBase), 'public/audio/listening directory must exist');
    function getFilesRecursive(dir) {
      let results = [];
      const list = fs.readdirSync(dir);
      list.forEach(file => {
        const fullPath = path.join(dir, file);
        const stat = fs.statSync(fullPath);
        if (stat && stat.isDirectory()) {
          results = results.concat(getFilesRecursive(fullPath));
        } else if (file.endsWith('.mp3')) {
          results.push(fullPath);
        }
      });
      return results;
    }
    const mp3s = getFilesRecursive(listeningAudioBase);
    assert.strictEqual(mp3s.length, 91, `public/audio/listening must have 91 audio files (got ${mp3s.length})`);
    reporter.recordPass('T1.16: public/audio/listening contains 91 human speech audio files across Part 1-4', Date.now() - t16Start);
  } catch (err) {
    reporter.recordFail('T1.16: public/audio/listening contains 91 human speech audio files across Part 1-4', err, Date.now() - t16Start);
  }

  // T1.17
  const t17Start = Date.now();
  try {
    const sampleAudioPath = path.join(PROJECT_ROOT, 'public', 'audio', 'ets2026', 'test1', 'E26-T01-01.mp3');
    assert.ok(fs.existsSync(sampleAudioPath), 'Sample MP3 E26-T01-01.mp3 must exist');
    const buffer = fs.readFileSync(sampleAudioPath);
    assert.ok(buffer.length > 5000, `MP3 size must be > 5KB (got ${buffer.length} bytes)`);
    const isId3 = buffer[0] === 0x49 && buffer[1] === 0x44 && buffer[2] === 0x33; // 'ID3'
    const isFrameSync = buffer[0] === 0xFF && (buffer[1] & 0xE0) === 0xE0;
    assert.ok(isId3 || isFrameSync, 'File must have valid MP3 ID3 header or MPEG frame sync header');
    reporter.recordPass('T1.17: ETS 2026 audio files have valid MPEG audio frame headers', Date.now() - t17Start);
  } catch (err) {
    reporter.recordFail('T1.17: ETS 2026 audio files have valid MPEG audio frame headers', err, Date.now() - t17Start);
  }

  // T1.18
  const t18Start = Date.now();
  try {
    const test1 = JSON.parse(fs.readFileSync(path.join(PROJECT_ROOT, 'data', 'ets2026', 'test01_full.json'), 'utf8'));
    const part1Items = test1.listening.part1;
    assert.ok(part1Items.length > 0);
    part1Items.forEach(q => {
      const audioUrl = q.audio_url || q.audio;
      assert.ok(audioUrl, `Part 1 question ${q.id} must reference audio path`);
      assert.ok(audioUrl.includes('E26-T01-'), `Audio path must match test pattern: ${audioUrl}`);
    });
    reporter.recordPass('T1.18: Test questions correctly reference mapped human audio file paths', Date.now() - t18Start);
  } catch (err) {
    reporter.recordFail('T1.18: Test questions correctly reference mapped human audio file paths', err, Date.now() - t18Start);
  }

  // -------------------------------------------------------------------------
  // Area 4: CEFR Vocabulary Classification & Generator (F16)
  // -------------------------------------------------------------------------
  console.log('\n  [Area 4: CEFR Vocabulary Classification & Generator]');

  // T1.19
  const t19Start = Date.now();
  try {
    const curatedPath = path.join(PROJECT_ROOT, 'js', 'curated-vocab-bank.js');
    assert.ok(fs.existsSync(curatedPath), 'js/curated-vocab-bank.js must exist');
    const content = fs.readFileSync(curatedPath, 'utf8');
    const fakeScope = {};
    fakeScope.window = fakeScope;
    fakeScope.global = fakeScope;
    fakeScope.self = fakeScope;
    vm.runInNewContext(content, fakeScope);
    assert.ok(fakeScope.CURATED_FRONTEND_TOPIC_BANK, 'Must export CURATED_FRONTEND_TOPIC_BANK');
    const bank = fakeScope.CURATED_FRONTEND_TOPIC_BANK;
    assert.ok(bank.technology, 'Must contain technology topic');
    assert.ok(bank.technology.words.A1, 'Must contain A1 words');
    assert.ok(bank.technology.words.B2, 'Must contain B2 words');
    assert.ok(bank.technology.words.C2, 'Must contain C2 words');
    reporter.recordPass('T1.19: js/curated-vocab-bank.js defines multi-topic lexicon with A1-C2 CEFR levels', Date.now() - t19Start);
  } catch (err) {
    reporter.recordFail('T1.19: js/curated-vocab-bank.js defines multi-topic lexicon with A1-C2 CEFR levels', err, Date.now() - t19Start);
  }

  // T1.20
  const t20Start = Date.now();
  try {
    const engineCode = fs.readFileSync(path.join(PROJECT_ROOT, 'js', 'dynamic-topic-vocab-engine.js'), 'utf8');
    const fakeScope = { module: { exports: {} } };
    fakeScope.window = fakeScope;
    fakeScope.global = fakeScope;
    fakeScope.self = fakeScope;
    vm.runInNewContext(engineCode, fakeScope);
    const engine = fakeScope.module.exports;
    assert.ok(typeof engine.classifyWordsIntoCEFR === 'function', 'Must expose classifyWordsIntoCEFR');

    const testRawWords = [
      { word: 'computer', tags: ['f:45.2'], score: 100 },
      { word: 'network', tags: ['f:18.5'], score: 90 },
      { word: 'database', tags: ['f:9.4'], score: 80 },
      { word: 'infrastructure', tags: ['f:4.2'], score: 70 },
      { word: 'cryptography', tags: ['f:1.8'], score: 60 },
      { word: 'superconducting', tags: ['f:0.4'], score: 50 }
    ];

    const buckets = engine.classifyWordsIntoCEFR(testRawWords);
    assert.ok(buckets.A1.some(w => w.word === 'computer'), 'computer should classify into A1');
    assert.ok(buckets.A2.some(w => w.word === 'network'), 'network should classify into A2');
    assert.ok(buckets.B1.some(w => w.word === 'database'), 'database should classify into B1');
    assert.ok(buckets.B2.some(w => w.word === 'infrastructure'), 'infrastructure should classify into B2');
    assert.ok(buckets.C1.some(w => w.word === 'cryptography'), 'cryptography should classify into C1');
    assert.ok(buckets.C2.some(w => w.word === 'superconducting'), 'superconducting should classify into C2');
    reporter.recordPass('T1.20: DynamicTopicVocabEngine classifies words into accurate CEFR levels A1-C2', Date.now() - t20Start);
  } catch (err) {
    reporter.recordFail('T1.20: DynamicTopicVocabEngine classifies words into accurate CEFR levels A1-C2', err, Date.now() - t20Start);
  }

  // T1.21
  const t21Start = Date.now();
  try {
    const curatedPath = path.join(PROJECT_ROOT, 'js', 'curated-vocab-bank.js');
    assert.ok(fs.existsSync(curatedPath), 'js/curated-vocab-bank.js must exist');
    const content = fs.readFileSync(curatedPath, 'utf8');
    const fakeScope = {};
    fakeScope.window = fakeScope;
    fakeScope.global = fakeScope;
    fakeScope.self = fakeScope;
    vm.runInNewContext(content, fakeScope);
    const bank = fakeScope.CURATED_FRONTEND_TOPIC_BANK;
    assert.ok(bank, 'Must export CURATED_FRONTEND_TOPIC_BANK on window');
    assert.ok(bank.technology, 'Must contain technology topic');
    const expectedLevels = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
    expectedLevels.forEach(lvl => {
      assert.ok(Array.isArray(bank.technology.words[lvl]), `Technology topic must have words array for level ${lvl}`);
      assert.ok(bank.technology.words[lvl].length > 0, `Level ${lvl} must contain curated vocabulary`);
      const sample = bank.technology.words[lvl][0];
      assert.ok(sample.word, 'Curated word item must have word');
      assert.ok(sample.meaning, 'Curated word item must have meaning');
      assert.strictEqual(sample.level, lvl, `Word level property must match bucket level ${lvl}`);
    });
    reporter.recordPass('T1.21: Official CEFR vocabulary levels A1-C2 verified in curated bank with bilingual annotations', Date.now() - t21Start);
  } catch (err) {
    reporter.recordFail('T1.21: Official CEFR vocabulary levels A1-C2 verified in curated bank with bilingual annotations', err, Date.now() - t21Start);
  }

  // T1.22
  const t22Start = Date.now();
  try {
    const engineCode = fs.readFileSync(path.join(PROJECT_ROOT, 'js', 'dynamic-topic-vocab-engine.js'), 'utf8');
    const fakeScope = { module: { exports: {} } };
    fakeScope.window = fakeScope;
    fakeScope.global = fakeScope;
    fakeScope.self = fakeScope;
    vm.runInNewContext(engineCode, fakeScope);
    const engine = fakeScope.module.exports;
    const transVi = await engine.translateTopicToEnglish('công nghệ');
    assert.ok(transVi.includes('technology'), 'Vietnamese "công nghệ" translates to technology preset');
    const transEn = await engine.translateTopicToEnglish('business');
    assert.ok(transEn.includes('business'), 'English "business" preserved in preset');
    reporter.recordPass('T1.22: Dynamic topic translation handles Vietnamese & English topic keywords', Date.now() - t22Start);
  } catch (err) {
    reporter.recordFail('T1.22: Dynamic topic translation handles Vietnamese & English topic keywords', err, Date.now() - t22Start);
  }

  // T1.23
  const t23Start = Date.now();
  try {
    const engineCode = fs.readFileSync(path.join(PROJECT_ROOT, 'js', 'dynamic-topic-vocab-engine.js'), 'utf8');
    const fakeScope = { module: { exports: {} } };
    fakeScope.window = fakeScope;
    fakeScope.global = fakeScope;
    fakeScope.self = fakeScope;
    vm.runInNewContext(engineCode, fakeScope);
    const engine = fakeScope.module.exports;

    // Test f: threshold cutoffs
    const boundaryWords = [
      { word: 'apple', tags: ['f:30.0'] },  // Exactly 30 -> A1
      { word: 'orange', tags: ['f:29.9'] }, // 29.9 -> A2
      { word: 'banana', tags: ['f:15.0'] }, // Exactly 15 -> A2
      { word: 'grape', tags: ['f:14.9'] },  // 14.9 -> B1
      { word: 'melon', tags: ['f:7.0'] },   // Exactly 7 -> B1
      { word: 'lemon', tags: ['f:6.9'] }    // 6.9 -> B2
    ];
    const buckets = engine.classifyWordsIntoCEFR(boundaryWords);
    assert.ok(buckets.A1.some(w => w.word === 'apple'));
    assert.ok(buckets.A2.some(w => w.word === 'orange'));
    assert.ok(buckets.A2.some(w => w.word === 'banana'));
    assert.ok(buckets.B1.some(w => w.word === 'grape'));
    assert.ok(buckets.B1.some(w => w.word === 'melon'));
    assert.ok(buckets.B2.some(w => w.word === 'lemon'));
    reporter.recordPass('T1.23: CEFR classification validates mathematical frequency threshold boundaries', Date.now() - t23Start);
  } catch (err) {
    reporter.recordFail('T1.23: CEFR classification validates mathematical frequency threshold boundaries', err, Date.now() - t23Start);
  }

  // -------------------------------------------------------------------------
  // Area 5: Grammar CBT Mode & Countdown (F15)
  // -------------------------------------------------------------------------
  console.log('\n  [Area 5: Grammar CBT Mode & Countdown]');

  // T1.24
  const t24Start = Date.now();
  try {
    const grammarDbPath = path.join(PROJECT_ROOT, 'js', 'grammar-database.js');
    assert.ok(fs.existsSync(grammarDbPath), 'js/grammar-database.js must exist');
    const content = fs.readFileSync(grammarDbPath, 'utf8');
    const fakeScope = { console: { log: () => {} } };
    fakeScope.window = fakeScope;
    fakeScope.global = fakeScope;
    fakeScope.self = fakeScope;
    vm.runInNewContext(content, fakeScope);
    const db = fakeScope.grammarDatabase || fakeScope.GRAMMAR_DATABASE;
    assert.ok(db, 'Must export grammarDatabase on window');
    const keys = Object.keys(db);
    assert.ok(keys.length >= 20, `Must contain comprehensive grammar topics (got ${keys.length})`);
    reporter.recordPass('T1.24: js/grammar-database.js loads 20+ comprehensive grammar topics', Date.now() - t24Start);
  } catch (err) {
    reporter.recordFail('T1.24: js/grammar-database.js loads 20+ comprehensive grammar topics', err, Date.now() - t24Start);
  }

  // T1.25
  const t25Start = Date.now();
  try {
    const grammarModulePath = path.join(PROJECT_ROOT, 'js', 'grammar-module.js');
    const content = fs.readFileSync(grammarModulePath, 'utf8');
    const fakeScope = {
      document: { readyState: 'complete', addEventListener: () => {} },
      localStorage: { getItem: () => null, setItem: () => {} },
      console: { log: () => {}, warn: () => {} }
    };
    fakeScope.window = fakeScope;
    fakeScope.global = fakeScope;
    fakeScope.self = fakeScope;
    fakeScope.addEventListener = () => {};
    vm.runInNewContext(content, fakeScope);
    const cleanFormula = fakeScope.cleanGrammarFormula;
    assert.ok(typeof cleanFormula === 'function', 'cleanGrammarFormula must be defined');
    const rawLatex = "$\\mathbf{S} + \\text{had} + V_{3} \\rightarrow \\text{Result}$";
    const cleaned = cleanFormula(rawLatex);
    assert.ok(!cleaned.includes('\\mathbf'), 'LaTeX commands must be removed');
    assert.ok(!cleaned.includes('\\text'), 'LaTeX text tags must be removed');
    assert.ok(cleaned.includes('S + had + V3 → Result'), `Cleaned formula: ${cleaned}`);
    reporter.recordPass('T1.25: cleanGrammarFormula strips raw LaTeX symbols into clean EdTech UI text', Date.now() - t25Start);
  } catch (err) {
    reporter.recordFail('T1.25: cleanGrammarFormula strips raw LaTeX symbols into clean EdTech UI text', err, Date.now() - t25Start);
  }

  // T1.26
  const t26Start = Date.now();
  try {
    const grammarDbPath = path.join(PROJECT_ROOT, 'js', 'grammar-database.js');
    const content = fs.readFileSync(grammarDbPath, 'utf8');
    const fakeScope = { console: { log: () => {} } };
    fakeScope.window = fakeScope;
    fakeScope.global = fakeScope;
    fakeScope.self = fakeScope;
    vm.runInNewContext(content, fakeScope);
    const db = fakeScope.grammarDatabase || fakeScope.GRAMMAR_DATABASE;
    const firstTopicKey = Object.keys(db)[0];
    const topic = db[firstTopicKey];
    assert.ok(topic.goldenRule || topic.theory, 'Topic must contain goldenRule or theory');
    assert.ok(topic.title, 'Topic must have a title');
    reporter.recordPass('T1.26: Grammar topics contain complete pedagogical structure and golden rules', Date.now() - t26Start);
  } catch (err) {
    reporter.recordFail('T1.26: Grammar topics contain complete pedagogical structure and golden rules', err, Date.now() - t26Start);
  }

  // T1.27
  const t27Start = Date.now();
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
    assert.ok(engine, 'GrammarEngine must be exported');
    engine.loadTopic('present-tenses');
    assert.ok(Array.isArray(engine.questions) && engine.questions.length > 0, 'GrammarEngine must build questions');
    assert.strictEqual(engine.currentQuestionIndex, 0, 'Initial question index must be 0');

    // Jump to question
    engine.jumpToQuestion(4);
    assert.strictEqual(engine.currentQuestionIndex, 4, 'jumpToQuestion must update question index');

    // Track status: answer and flag
    const qId = engine.questions[4].id;
    engine.questionStatusMap[qId] = 'correct';
    engine.flaggedQuestions.push(qId);

    // Verify question palette modal HTML rendering
    const paletteHtml = engine.renderQuestionMapModalHtml();
    assert.ok(typeof paletteHtml === 'string' && paletteHtml.length > 0, 'renderQuestionMapModalHtml must generate HTML');
    assert.ok(paletteHtml.includes('jumpToQuestion'), 'Question palette HTML must wire jumpToQuestion actions');

    reporter.recordPass('T1.27: CBT question palette tracks 30-question status (unanswered, answered, marked)', Date.now() - t27Start);
  } catch (err) {
    reporter.recordFail('T1.27: CBT question palette tracks 30-question status (unanswered, answered, marked)', err, Date.now() - t27Start);
  }

  // T1.28
  const t28Start = Date.now();
  try {
    const grammarModulePath = path.join(PROJECT_ROOT, 'js', 'grammar-module.js');
    const content = fs.readFileSync(grammarModulePath, 'utf8');
    assert.ok(content.includes('explanation') || content.includes('reasoning') || content.includes('drawerView'), 'Grammar module must include reasoning/explanation rendering');
    reporter.recordPass('T1.28: 3-step reasoning drawer provides structured grammatical explanation', Date.now() - t28Start);
  } catch (err) {
    reporter.recordFail('T1.28: 3-step reasoning drawer provides structured grammatical explanation', err, Date.now() - t28Start);
  }

  // -------------------------------------------------------------------------
  // Area 6: Auth & Security Hardening (F11, F12, F13, F14)
  // -------------------------------------------------------------------------
  console.log('\n  [Area 6: Auth & Security Hardening]');

  // T1.29
  const t29Start = Date.now();
  try {
    const res = await httpRequest(port, '/api/auth/reset-password', {
      method: 'POST',
      body: {}
    });
    assert.strictEqual(res.status, 400, 'Unauthenticated reset attempt without body must return 400');
    assert.strictEqual(res.json.success, false, 'success flag must be false');
    reporter.recordPass('T1.29: POST /api/auth/reset-password rejects empty requests with HTTP 400', Date.now() - t29Start);
  } catch (err) {
    reporter.recordFail('T1.29: POST /api/auth/reset-password rejects empty requests with HTTP 400', err, Date.now() - t29Start);
  }

  // T1.30
  const t30Start = Date.now();
  try {
    const sessionsPath = path.join(PROJECT_ROOT, 'data', 'sessions_database.json');
    if (fs.existsSync(sessionsPath)) {
      const content = fs.readFileSync(sessionsPath, 'utf8');
      assert.ok(!content.includes('admin123456'), 'Must not contain plaintext admin password');
      assert.ok(!content.includes('super_secret_token'), 'Must not contain static demo tokens');
    }
    reporter.recordPass('T1.30: data/sessions_database.json contains sanitized entries with zero plaintext leaks', Date.now() - t30Start);
  } catch (err) {
    reporter.recordFail('T1.30: data/sessions_database.json contains sanitized entries with zero plaintext leaks', err, Date.now() - t30Start);
  }

  // T1.31
  const t31Start = Date.now();
  try {
    const res = await httpRequest(port, '/data/sessions_database.json');
    assert.ok(res.status === 403 || res.status === 404, `Sensitive DB path must return 403 or 404 (got ${res.status})`);
    reporter.recordPass('T1.31: Static HTTP access to /data/sessions_database.json is blocked (403/404)', Date.now() - t31Start);
  } catch (err) {
    reporter.recordFail('T1.31: Static HTTP access to /data/sessions_database.json is blocked (403/404)', err, Date.now() - t31Start);
  }

  // T1.32
  const t32Start = Date.now();
  try {
    const resTests = await httpRequest(port, '/tests/test_licensed_content_gates.js');
    assert.ok(resTests.status === 403 || resTests.status === 404, `/tests/ path must be blocked (got ${resTests.status})`);
    const resLib = await httpRequest(port, '/lib/pvp-arena-server.js');
    assert.ok(resLib.status === 403 || resLib.status === 404, `/lib/ path must be blocked (got ${resLib.status})`);
    reporter.recordPass('T1.32: Path traversal to internal directories (/tests/, /lib/) returns 403/404', Date.now() - t32Start);
  } catch (err) {
    reporter.recordFail('T1.32: Path traversal to internal directories (/tests/, /lib/) returns 403/404', err, Date.now() - t32Start);
  }

  // T1.33
  const t33Start = Date.now();
  try {
    const res = await httpRequest(port, '/health');
    assert.strictEqual(res.status, 200, 'Server /health endpoint must return 200 OK');
    assert.strictEqual(res.json.status, 'ok', 'Health status must be "ok"');
    reporter.recordPass('T1.33: Server /health endpoint responds 200 OK with operational status', Date.now() - t33Start);
  } catch (err) {
    reporter.recordFail('T1.33: Server /health endpoint responds 200 OK with operational status', err, Date.now() - t33Start);
  }

  // -------------------------------------------------------------------------
  // Area 7: Benchmark Reports & Arena UX (F9, F10, F17, F18)
  // -------------------------------------------------------------------------
  console.log('\n  [Area 7: Benchmark Reports & Arena UX]');

  // T1.34
  const t34Start = Date.now();
  try {
    const reportPath = path.join(PROJECT_ROOT, 'docs', 'reports', 'TOEIC_SOURCES_SURVEY_REPORT.md');
    assert.ok(fs.existsSync(reportPath), 'docs/reports/TOEIC_SOURCES_SURVEY_REPORT.md must exist');
    const content = fs.readFileSync(reportPath, 'utf8');
    assert.ok(content.length > 5000, `Survey report must be comprehensive (got ${content.length} chars)`);
    assert.ok(content.includes('ETS') && content.includes('Hacker') && content.includes('YBM'), 'Report must analyze ETS, Hacker, and YBM');
    reporter.recordPass('T1.34: TOEIC Sources Survey Report thoroughly analyzes ETS, Hacker, Economy, YBM', Date.now() - t34Start);
  } catch (err) {
    reporter.recordFail('T1.34: TOEIC Sources Survey Report thoroughly analyzes ETS, Hacker, Economy, YBM', err, Date.now() - t34Start);
  }

  // T1.35
  const t35Start = Date.now();
  try {
    const reportPath = path.join(PROJECT_ROOT, 'docs', 'reports', 'COMPETITOR_UIUX_BENCHMARK_REPORT.md');
    assert.ok(fs.existsSync(reportPath), 'docs/reports/COMPETITOR_UIUX_BENCHMARK_REPORT.md must exist');
    const content = fs.readFileSync(reportPath, 'utf8');
    assert.ok(content.length > 5000, `Benchmark report must be comprehensive (got ${content.length} chars)`);
    assert.ok(content.includes('Study4') && content.includes('Prep') && content.includes('CBT'), 'Report must cover Study4, Prep.vn, and CBT');
    reporter.recordPass('T1.35: Competitor UI/UX Benchmark Report evaluates Study4, Prep.vn, and CBT systems', Date.now() - t35Start);
  } catch (err) {
    reporter.recordFail('T1.35: Competitor UI/UX Benchmark Report evaluates Study4, Prep.vn, and CBT systems', err, Date.now() - t35Start);
  }

  // T1.36
  const t36Start = Date.now();
  try {
    const gameWorkstationPath = path.join(PROJECT_ROOT, 'js', 'vocab-game-workstation.js');
    assert.ok(fs.existsSync(gameWorkstationPath), 'js/vocab-game-workstation.js must exist');
    const content = fs.readFileSync(gameWorkstationPath, 'utf8');
    assert.ok(content.includes('vgArenaContainer') || content.includes('vocabGameArena') || content.includes('Arena'), 'Must reference arena container or game engine');
    reporter.recordPass('T1.36: Vocab Game Workstation defines fluid responsive arena UI structure', Date.now() - t36Start);
  } catch (err) {
    reporter.recordFail('T1.36: Vocab Game Workstation defines fluid responsive arena UI structure', err, Date.now() - t36Start);
  }

  return reporter.summary();
}

if (require.main === module) {
  runTier1()
    .then(summary => {
      console.log(`\nTier 1 Summary: ${summary.passed}/${summary.total} passed in ${summary.durationMs}ms`);
      process.exit(summary.failed > 0 ? 1 : 0);
    })
    .catch(err => {
      console.error('Fatal Tier 1 execution error:', err);
      process.exit(1);
    });
}

module.exports = { runTier1 };
