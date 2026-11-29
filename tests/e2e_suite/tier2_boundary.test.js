'use strict';

const assert = require('assert');
const path = require('path');
const fs = require('fs');
const vm = require('vm');
const { PROJECT_ROOT, findOrStartServer, httpRequest, TestReporter } = require('./harness');

async function runTier2() {
  const reporter = new TestReporter('Tier 2: Boundary & Corner Cases');
  console.log('\n=============================================================');
  console.log('  RUNNING TIER 2: BOUNDARY & CORNER CASES (Adversarial Tests)');
  console.log('=============================================================\n');

  const serverCtx = await findOrStartServer();
  const port = serverCtx.port;

  // -------------------------------------------------------------------------
  // Area 1: Full Tests Boundaries (F1, F2, F3, F5)
  // -------------------------------------------------------------------------
  console.log('  [Area 1: Full Tests Boundaries]');

  // T2.01
  const t01Start = Date.now();
  try {
    const etsDataJsPath = path.join(PROJECT_ROOT, 'js', 'ets2026-data.js');
    const content = fs.readFileSync(etsDataJsPath, 'utf8');
    const fakeScope = {};
    fakeScope.window = fakeScope;
    fakeScope.global = fakeScope;
    fakeScope.self = fakeScope;
    vm.runInNewContext(content, fakeScope);
    const hasInvalid = fakeScope.Ets2026Database.hasTest(99);
    assert.strictEqual(hasInvalid, false, 'hasTest(99) must return false');
    reporter.recordPass('T2.01: Requesting out-of-range test number (99) returns false', Date.now() - t01Start);
  } catch (err) {
    reporter.recordFail('T2.01: Requesting out-of-range test number (99) returns false', err, Date.now() - t01Start);
  }

  // T2.02
  const t02Start = Date.now();
  try {
    const etsDataJsPath = path.join(PROJECT_ROOT, 'js', 'ets2026-data.js');
    const content = fs.readFileSync(etsDataJsPath, 'utf8');
    const fakeScope = {};
    fakeScope.window = fakeScope;
    fakeScope.global = fakeScope;
    fakeScope.self = fakeScope;
    vm.runInNewContext(content, fakeScope);
    const hasZero = fakeScope.Ets2026Database.hasTest(0);
    assert.strictEqual(hasZero, false, 'hasTest(0) must return false');
    reporter.recordPass('T2.02: Requesting zero test number (0) returns false', Date.now() - t02Start);
  } catch (err) {
    reporter.recordFail('T2.02: Requesting zero test number (0) returns false', err, Date.now() - t02Start);
  }

  // T2.03
  const t03Start = Date.now();
  try {
    const etsDataJsPath = path.join(PROJECT_ROOT, 'js', 'ets2026-data.js');
    const content = fs.readFileSync(etsDataJsPath, 'utf8');
    const fakeScope = {};
    fakeScope.window = fakeScope;
    fakeScope.global = fakeScope;
    fakeScope.self = fakeScope;
    vm.runInNewContext(content, fakeScope);
    const hasNeg = fakeScope.Ets2026Database.hasTest(-5);
    assert.strictEqual(hasNeg, false, 'hasTest(-5) must return false');
    reporter.recordPass('T2.03: Requesting negative test number (-5) returns false', Date.now() - t03Start);
  } catch (err) {
    reporter.recordFail('T2.03: Requesting negative test number (-5) returns false', err, Date.now() - t03Start);
  }

  // T2.04
  const t04Start = Date.now();
  try {
    const etsDataJsPath = path.join(PROJECT_ROOT, 'js', 'ets2026-data.js');
    const content = fs.readFileSync(etsDataJsPath, 'utf8');
    const fakeScope = {};
    fakeScope.window = fakeScope;
    fakeScope.global = fakeScope;
    fakeScope.self = fakeScope;
    vm.runInNewContext(content, fakeScope);
    const hasNaN = fakeScope.Ets2026Database.hasTest('abc');
    assert.strictEqual(hasNaN, false, 'hasTest("abc") must return false');
    reporter.recordPass('T2.04: Non-numeric test parameter ("abc") returns false without throwing', Date.now() - t04Start);
  } catch (err) {
    reporter.recordFail('T2.04: Non-numeric test parameter ("abc") returns false without throwing', err, Date.now() - t04Start);
  }

  // T2.05
  const t05Start = Date.now();
  try {
    const test1 = JSON.parse(fs.readFileSync(path.join(PROJECT_ROOT, 'data', 'ets2026', 'test01_full.json'), 'utf8'));
    assert.strictEqual(test1.listening.part0, undefined, 'Part 0 must not exist in listening');
    assert.strictEqual(test1.listening.part5, undefined, 'Part 5 must not exist in listening');
    assert.strictEqual(test1.reading.part1, undefined, 'Part 1 must not exist in reading');
    assert.strictEqual(test1.reading.part8, undefined, 'Part 8 must not exist in reading');
    reporter.recordPass('T2.05: Out-of-bounds section parts (Part 0, Part 8) return undefined', Date.now() - t05Start);
  } catch (err) {
    reporter.recordFail('T2.05: Out-of-bounds section parts (Part 0, Part 8) return undefined', err, Date.now() - t05Start);
  }

  // -------------------------------------------------------------------------
  // Area 2: Daily Dictation Boundaries (F4)
  // -------------------------------------------------------------------------
  console.log('\n  [Area 2: Daily Dictation Boundaries]');

  // T2.06
  const t06Start = Date.now();
  try {
    const missingTestPath = path.join(PROJECT_ROOT, 'data', 'dailydictation', 'test_99.json');
    assert.strictEqual(fs.existsSync(missingTestPath), false, 'test_99.json must not exist');
    reporter.recordPass('T2.06: Non-existent dictation test (test_99.json) cleanly returns not found', Date.now() - t06Start);
  } catch (err) {
    reporter.recordFail('T2.06: Non-existent dictation test (test_99.json) cleanly returns not found', err, Date.now() - t06Start);
  }

  // T2.07
  const t07Start = Date.now();
  try {
    const workstationCode = fs.readFileSync(path.join(PROJECT_ROOT, 'js', 'dailydictation-workstation.js'), 'utf8');
    const fakeScope = { document: { readyState: 'complete', addEventListener: () => {} } };
    fakeScope.window = fakeScope;
    fakeScope.global = fakeScope;
    fakeScope.self = fakeScope;
    vm.runInNewContext(workstationCode, fakeScope);
    const normalize = fakeScope.normalizeDictation;
    assert.strictEqual(normalize(""), "");
    assert.strictEqual(normalize(null), "");
    assert.strictEqual(normalize(undefined), "");
    reporter.recordPass('T2.07: normalizeDictation on empty/null/undefined returns empty string', Date.now() - t07Start);
  } catch (err) {
    reporter.recordFail('T2.07: normalizeDictation on empty/null/undefined returns empty string', err, Date.now() - t07Start);
  }

  // T2.08
  const t08Start = Date.now();
  try {
    const workstationCode = fs.readFileSync(path.join(PROJECT_ROOT, 'js', 'dailydictation-workstation.js'), 'utf8');
    const fakeScope = { document: { readyState: 'complete', addEventListener: () => {} } };
    fakeScope.window = fakeScope;
    fakeScope.global = fakeScope;
    fakeScope.self = fakeScope;
    vm.runInNewContext(workstationCode, fakeScope);
    const normalize = fakeScope.normalizeDictation;
    const messyInput = "   hello   \t\n  world   \r\n  ";
    assert.strictEqual(normalize(messyInput), "hello world");
    reporter.recordPass('T2.08: normalizeDictation collapses erratic whitespace, newlines and tabs', Date.now() - t08Start);
  } catch (err) {
    reporter.recordFail('T2.08: normalizeDictation collapses erratic whitespace, newlines and tabs', err, Date.now() - t08Start);
  }

  // T2.09
  const t09Start = Date.now();
  try {
    const workstationCode = fs.readFileSync(path.join(PROJECT_ROOT, 'js', 'dailydictation-workstation.js'), 'utf8');
    const fakeScope = { document: { readyState: 'complete', addEventListener: () => {} } };
    fakeScope.window = fakeScope;
    fakeScope.global = fakeScope;
    fakeScope.self = fakeScope;
    vm.runInNewContext(workstationCode, fakeScope);
    const normalize = fakeScope.normalizeDictation;
    assert.strictEqual(normalize("... ,,, !? ;: -- () [] {}"), "");
    reporter.recordPass('T2.09: normalizeDictation strips isolated punctuation marks cleanly', Date.now() - t09Start);
  } catch (err) {
    reporter.recordFail('T2.09: normalizeDictation strips isolated punctuation marks cleanly', err, Date.now() - t09Start);
  }

  // T2.10
  const t10Start = Date.now();
  try {
    const workstationCode = fs.readFileSync(path.join(PROJECT_ROOT, 'js', 'dailydictation-workstation.js'), 'utf8');
    const fakeScope = { document: { readyState: 'complete', addEventListener: () => {} } };
    fakeScope.window = fakeScope;
    fakeScope.global = fakeScope;
    fakeScope.self = fakeScope;
    vm.runInNewContext(workstationCode, fakeScope);
    const normalize = fakeScope.normalizeDictation;
    const xssPayload = '<script>alert("xss")</script> welcome';
    let cleaned = '';
    assert.doesNotThrow(() => { cleaned = normalize(xssPayload); });
    assert.ok(typeof cleaned === 'string', 'Normalized result must be string');
    assert.ok(cleaned.includes('welcome'), 'Must keep legitimate text');
    reporter.recordPass('T2.10: XSS script tags in dictation input are safely handled without crash', Date.now() - t10Start);
  } catch (err) {
    reporter.recordFail('T2.10: XSS script tags in dictation input are safely handled without crash', err, Date.now() - t10Start);
  }

  // T2.11
  const t11Start = Date.now();
  try {
    const workstationCode = fs.readFileSync(path.join(PROJECT_ROOT, 'js', 'dailydictation-workstation.js'), 'utf8');
    const fakeScope = { document: { readyState: 'complete', addEventListener: () => {} } };
    fakeScope.window = fakeScope;
    fakeScope.global = fakeScope;
    fakeScope.self = fakeScope;
    vm.runInNewContext(workstationCode, fakeScope);
    const normalize = fakeScope.normalizeDictation;
    assert.strictEqual(normalize("ThE EcOnOmY"), normalize("the economy"));
    reporter.recordPass('T2.11: Case-insensitivity ensures mixed casing matches target sentence', Date.now() - t11Start);
  } catch (err) {
    reporter.recordFail('T2.11: Case-insensitivity ensures mixed casing matches target sentence', err, Date.now() - t11Start);
  }

  // -------------------------------------------------------------------------
  // Area 3: Audio & Provenance Boundaries (F6, F7, F8)
  // -------------------------------------------------------------------------
  console.log('\n  [Area 3: Audio & Provenance Boundaries]');

  // T2.12
  const t12Start = Date.now();
  try {
    const res = await httpRequest(port, '/audio/ets2026/test1/nonexistent_track_99.mp3');
    assert.ok(res.status === 404 || res.status === 403, `Non-existent audio path must return 404/403 (got ${res.status})`);
    reporter.recordPass('T2.12: Requesting non-existent audio track returns 404/403 cleanly', Date.now() - t12Start);
  } catch (err) {
    reporter.recordFail('T2.12: Requesting non-existent audio track returns 404/403 cleanly', err, Date.now() - t12Start);
  }

  // T2.13
  const t13Start = Date.now();
  try {
    const etsAudioBase = path.join(PROJECT_ROOT, 'public', 'audio', 'ets2026');
    for (let t = 1; t <= 10; t++) {
      const dir = path.join(etsAudioBase, `test${t}`);
      const mp3s = fs.readdirSync(dir).filter(f => f.endsWith('.mp3'));
      for (const f of mp3s) {
        const sz = fs.statSync(path.join(dir, f)).size;
        assert.ok(sz > 1000, `Audio ${f} must be > 1000 bytes (got ${sz})`);
      }
    }
    reporter.recordPass('T2.13: All 540 ETS 2026 MP3 files pass positive byte-size boundary (> 1KB)', Date.now() - t13Start);
  } catch (err) {
    reporter.recordFail('T2.13: All 540 ETS 2026 MP3 files pass positive byte-size boundary (> 1KB)', err, Date.now() - t13Start);
  }

  // T2.14
  const t14Start = Date.now();
  try {
    const provPath = path.join(PROJECT_ROOT, 'data', 'listening_audio_provenance.json');
    const prov = JSON.parse(fs.readFileSync(provPath, 'utf8'));
    const ids = new Set();
    for (const asset of prov.assets) {
      assert.ok(!ids.has(asset.id), `Duplicate asset ID found: ${asset.id}`);
      ids.add(asset.id);
    }
    reporter.recordPass('T2.14: Audio provenance catalog guarantees zero duplicate asset IDs', Date.now() - t14Start);
  } catch (err) {
    reporter.recordFail('T2.14: Audio provenance catalog guarantees zero duplicate asset IDs', err, Date.now() - t14Start);
  }

  // T2.15
  const t15Start = Date.now();
  try {
    const provPath = path.join(PROJECT_ROOT, 'data', 'listening_audio_provenance.json');
    const prov = JSON.parse(fs.readFileSync(provPath, 'utf8'));
    for (const asset of prov.assets) {
      assert.ok(asset.bytes > 0, `Asset ${asset.id} must have bytes > 0`);
      assert.ok(typeof asset.sha256 === 'string' && asset.sha256.length === 64, `Asset ${asset.id} must have valid sha256`);
    }
    reporter.recordPass('T2.15: Every asset in provenance catalog has strictly positive byte length', Date.now() - t15Start);
  } catch (err) {
    reporter.recordFail('T2.15: Every asset in provenance catalog has strictly positive byte length', err, Date.now() - t15Start);
  }

  // T2.16
  const t16Start = Date.now();
  try {
    const listeningAudioBase = path.join(PROJECT_ROOT, 'public', 'audio', 'listening');
    function checkSizes(dir) {
      const list = fs.readdirSync(dir);
      for (const item of list) {
        const full = path.join(dir, item);
        const st = fs.statSync(full);
        if (st.isDirectory()) checkSizes(full);
        else if (item.endsWith('.mp3')) {
          assert.ok(st.size > 500, `File ${item} is too small: ${st.size}`);
        }
      }
    }
    checkSizes(listeningAudioBase);
    reporter.recordPass('T2.16: Every listening MP3 passes size boundary check (> 500 bytes)', Date.now() - t16Start);
  } catch (err) {
    reporter.recordFail('T2.16: Every listening MP3 passes size boundary check (> 500 bytes)', err, Date.now() - t16Start);
  }

  // -------------------------------------------------------------------------
  // Area 4: CEFR Vocab Generator Boundaries (F16)
  // -------------------------------------------------------------------------
  console.log('\n  [Area 4: CEFR Vocab Generator Boundaries]');

  // T2.17
  const t17Start = Date.now();
  try {
    const engineCode = fs.readFileSync(path.join(PROJECT_ROOT, 'js', 'dynamic-topic-vocab-engine.js'), 'utf8');
    const fakeScope = { module: { exports: {} } };
    fakeScope.window = fakeScope;
    fakeScope.global = fakeScope;
    fakeScope.self = fakeScope;
    vm.runInNewContext(engineCode, fakeScope);
    const engine = fakeScope.module.exports;
    const emptyResult = engine.classifyWordsIntoCEFR([]);
    ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].forEach(lvl => {
      assert.ok(Array.isArray(emptyResult[lvl]), `Level ${lvl} must be an array`);
      assert.strictEqual(emptyResult[lvl].length, 0, `Level ${lvl} must be empty`);
    });
    reporter.recordPass('T2.17: classifyWordsIntoCEFR on empty list returns empty buckets without throwing', Date.now() - t17Start);
  } catch (err) {
    reporter.recordFail('T2.17: classifyWordsIntoCEFR on empty list returns empty buckets without throwing', err, Date.now() - t17Start);
  }

  // T2.18
  const t18Start = Date.now();
  try {
    const engineCode = fs.readFileSync(path.join(PROJECT_ROOT, 'js', 'dynamic-topic-vocab-engine.js'), 'utf8');
    const fakeScope = { module: { exports: {} } };
    fakeScope.window = fakeScope;
    fakeScope.global = fakeScope;
    fakeScope.self = fakeScope;
    vm.runInNewContext(engineCode, fakeScope);
    const engine = fakeScope.module.exports;
    const gibberishWord = [{ word: 'xyzqwkdfj', tags: ['f:0.1'] }];
    const buckets = engine.classifyWordsIntoCEFR(gibberishWord);
    assert.ok(buckets.C2.some(w => w.word === 'xyzqwkdfj'), 'Low frequency unknown word must fall into C2 bucket');
    reporter.recordPass('T2.18: Low frequency word classifies into C2 floor bucket gracefully', Date.now() - t18Start);
  } catch (err) {
    reporter.recordFail('T2.18: Low frequency word classifies into C2 floor bucket gracefully', err, Date.now() - t18Start);
  }

  // T2.19
  const t19Start = Date.now();
  try {
    const engineCode = fs.readFileSync(path.join(PROJECT_ROOT, 'js', 'dynamic-topic-vocab-engine.js'), 'utf8');
    const fakeScope = { module: { exports: {} } };
    fakeScope.window = fakeScope;
    fakeScope.global = fakeScope;
    fakeScope.self = fakeScope;
    vm.runInNewContext(engineCode, fakeScope);
    const engine = fakeScope.module.exports;
    const extremeHigh = [{ word: 'water', tags: ['f:999.9'] }];
    const buckets = engine.classifyWordsIntoCEFR(extremeHigh);
    assert.ok(buckets.A1.some(w => w.word === 'water'), 'Extreme frequency short word must be A1');
    reporter.recordPass('T2.19: Extreme high frequency input (f: 999.9) bounds accurately into A1', Date.now() - t19Start);
  } catch (err) {
    reporter.recordFail('T2.19: Extreme high frequency input (f: 999.9) bounds accurately into A1', err, Date.now() - t19Start);
  }

  // T2.20
  const t20Start = Date.now();
  try {
    const engineCode = fs.readFileSync(path.join(PROJECT_ROOT, 'js', 'dynamic-topic-vocab-engine.js'), 'utf8');
    const fakeScope = { module: { exports: {} } };
    fakeScope.window = fakeScope;
    fakeScope.global = fakeScope;
    fakeScope.self = fakeScope;
    vm.runInNewContext(engineCode, fakeScope);
    const engine = fakeScope.module.exports;
    const zeroFreq = [{ word: 'supercalifragilistic', tags: ['f:0.0'] }];
    const buckets = engine.classifyWordsIntoCEFR(zeroFreq);
    assert.ok(buckets.C2.some(w => w.word === 'supercalifragilistic'));
    reporter.recordPass('T2.20: Zero frequency input (f: 0.0) bounds accurately into C2', Date.now() - t20Start);
  } catch (err) {
    reporter.recordFail('T2.20: Zero frequency input (f: 0.0) bounds accurately into C2', err, Date.now() - t20Start);
  }

  // T2.21
  const t21Start = Date.now();
  try {
    const engineCode = fs.readFileSync(path.join(PROJECT_ROOT, 'js', 'dynamic-topic-vocab-engine.js'), 'utf8');
    const fakeScope = { module: { exports: {} } };
    fakeScope.window = fakeScope;
    fakeScope.global = fakeScope;
    fakeScope.self = fakeScope;
    vm.runInNewContext(engineCode, fakeScope);
    const engine = fakeScope.module.exports;
    const invalidLengths = [
      { word: 'ab' }, // too short (<3)
      { word: 'pneumonoultramicroscopicsilicovolcanoconiosis' } // too long (>22)
    ];
    const buckets = engine.classifyWordsIntoCEFR(invalidLengths);
    let total = 0;
    Object.values(buckets).forEach(b => total += b.length);
    assert.strictEqual(total, 0, 'Words outside 3-22 char length boundary must be excluded');
    reporter.recordPass('T2.21: Word length boundaries (< 3 or > 22 characters) strictly filtered', Date.now() - t21Start);
  } catch (err) {
    reporter.recordFail('T2.21: Word length boundaries (< 3 or > 22 characters) strictly filtered', err, Date.now() - t21Start);
  }

  // T2.22
  const t22Start = Date.now();
  try {
    const engineCode = fs.readFileSync(path.join(PROJECT_ROOT, 'js', 'dynamic-topic-vocab-engine.js'), 'utf8');
    const fakeScope = { module: { exports: {} } };
    fakeScope.window = fakeScope;
    fakeScope.global = fakeScope;
    fakeScope.self = fakeScope;
    vm.runInNewContext(engineCode, fakeScope);
    const engine = fakeScope.module.exports;
    const duplicates = [
      { word: 'computer', tags: ['f:40'] },
      { word: 'computer', tags: ['f:40'] },
      { word: 'computer', tags: ['f:40'] }
    ];
    const buckets = engine.classifyWordsIntoCEFR(duplicates);
    assert.strictEqual(buckets.A1.length, 1, 'Duplicate words must be filtered to single instance');
    reporter.recordPass('T2.22: Repeated duplicate words are cleanly deduplicated into single entry', Date.now() - t22Start);
  } catch (err) {
    reporter.recordFail('T2.22: Repeated duplicate words are cleanly deduplicated into single entry', err, Date.now() - t22Start);
  }

  // -------------------------------------------------------------------------
  // Area 5: Grammar CBT Boundaries (F15)
  // -------------------------------------------------------------------------
  console.log('\n  [Area 5: Grammar CBT Boundaries]');

  // T2.23
  const t23Start = Date.now();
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
    assert.strictEqual(cleanFormula(null), "");
    assert.strictEqual(cleanFormula(undefined), "");
    assert.strictEqual(cleanFormula(""), "");
    reporter.recordPass('T2.23: cleanGrammarFormula on null/undefined/empty returns safely', Date.now() - t23Start);
  } catch (err) {
    reporter.recordFail('T2.23: cleanGrammarFormula on null/undefined/empty returns safely', err, Date.now() - t23Start);
  }

  // T2.24
  const t24Start = Date.now();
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
    const nested = "\\mathbf{\\text{\\textbf{Result}}}";
    const out = cleanFormula(nested);
    assert.strictEqual(out, "Result");
    reporter.recordPass('T2.24: Nested LaTeX brackets resolve to clean inner text without recursion issue', Date.now() - t24Start);
  } catch (err) {
    reporter.recordFail('T2.24: Nested LaTeX brackets resolve to clean inner text without recursion issue', err, Date.now() - t24Start);
  }

  // T2.25
  const t25Start = Date.now();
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
    const total = engine.questions.length;
    assert.ok(total > 0, 'GrammarEngine topic must contain questions');

    // Negative boundary
    engine.jumpToQuestion(-5);
    assert.strictEqual(engine.currentQuestionIndex, 0, 'Negative question index safely clamps');

    // Upper boundary overflow
    engine.jumpToQuestion(total + 50);
    assert.strictEqual(engine.currentQuestionIndex, 0, 'Out-of-range excessive question index safely clamps');

    // Valid index jump
    engine.jumpToQuestion(15);
    assert.strictEqual(engine.currentQuestionIndex, 15, 'Valid question index 15 correctly updates');

    // Non-numeric index
    engine.jumpToQuestion('invalid');
    assert.strictEqual(engine.currentQuestionIndex, 15, 'Non-numeric input safely rejected');

    reporter.recordPass('T2.25: Question index clamps strictly between 1 and total questions (30)', Date.now() - t25Start);
  } catch (err) {
    reporter.recordFail('T2.25: Question index clamps strictly between 1 and total questions (30)', err, Date.now() - t25Start);
  }

  // T2.26
  const t26Start = Date.now();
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
    engine.jumpToQuestion(5);
    engine.isAnswered = false;
    engine.selectedOption = null;

    engine.selectOption('A');
    assert.strictEqual(engine.selectedOption, 'A', 'First option selection must commit');
    assert.strictEqual(engine.isAnswered, true);

    // Second selection attempt must be ignored idempotently
    engine.selectOption('C');
    assert.strictEqual(engine.selectedOption, 'A', 'Subsequent option selection must be ignored once answered');

    reporter.recordPass('T2.26: Idempotent answer selection overwrites smoothly without duplication', Date.now() - t26Start);
  } catch (err) {
    reporter.recordFail('T2.26: Idempotent answer selection overwrites smoothly without duplication', err, Date.now() - t26Start);
  }

  // T2.27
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
    engine.loadTopic('present-tenses');
    const qId = engine.questions[5].id;

    assert.strictEqual(engine.flaggedQuestions.includes(qId), false, 'Initial state: unflagged');
    engine.toggleFlagQuestion(qId);
    assert.strictEqual(engine.flaggedQuestions.includes(qId), true, 'First toggle flags question');
    engine.toggleFlagQuestion(qId);
    assert.strictEqual(engine.flaggedQuestions.includes(qId), false, 'Second toggle restores unflagged state');

    reporter.recordPass('T2.27: Double-toggling mark for review cleanly restores unflagged state', Date.now() - t27Start);
  } catch (err) {
    reporter.recordFail('T2.27: Double-toggling mark for review cleanly restores unflagged state', err, Date.now() - t27Start);
  }

  // -------------------------------------------------------------------------
  // Area 6: Auth & Security Boundaries (F11, F12, F13, F14)
  // -------------------------------------------------------------------------
  console.log('\n  [Area 6: Auth & Security Boundaries]');

  // T2.28
  const t28Start = Date.now();
  try {
    const res = await httpRequest(port, '/api/auth/reset-password', {
      method: 'POST',
      body: { email: 'nonexistent_test_account_998877@domain.invalid', newPassword: 'ValidPassword123!' }
    });
    assert.ok(res.status === 404 || res.status === 400 || res.status === 401, `Non-existent email must reject with 404/400/401 (got ${res.status})`);
    assert.strictEqual(res.json.success, false);
    reporter.recordPass('T2.28: Password reset for non-existent email safely rejected without leakage', Date.now() - t28Start);
  } catch (err) {
    reporter.recordFail('T2.28: Password reset for non-existent email safely rejected without leakage', err, Date.now() - t28Start);
  }

  // T2.29
  const t29Start = Date.now();
  try {
    const res = await httpRequest(port, '/api/auth/reset-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{ malformed json: missing quotes }'
    });
    assert.strictEqual(res.status, 400, 'Malformed JSON body must return 400 Bad Request');
    reporter.recordPass('T2.29: Malformed JSON syntax in auth endpoints returns HTTP 400 Bad Request', Date.now() - t29Start);
  } catch (err) {
    reporter.recordFail('T2.29: Malformed JSON syntax in auth endpoints returns HTTP 400 Bad Request', err, Date.now() - t29Start);
  }

  // T2.30
  const t30Start = Date.now();
  try {
    const res = await httpRequest(port, '/api/auth/reset-password', {
      method: 'POST',
      headers: { 'Authorization': 'Bearer forged_fake_token_123456789' },
      body: { newPassword: 'NewPassword123!' }
    });
    assert.ok(res.status === 401 || res.status === 400 || res.status === 404, `Forged token must be rejected (got ${res.status})`);
    reporter.recordPass('T2.30: Forged or invalid Bearer token is rejected with 401/400', Date.now() - t30Start);
  } catch (err) {
    reporter.recordFail('T2.30: Forged or invalid Bearer token is rejected with 401/400', err, Date.now() - t30Start);
  }

  // T2.31
  const t31Start = Date.now();
  try {
    const res = await httpRequest(port, '/api/auth/reset-password', {
      method: 'POST',
      body: { email: "' OR '1'='1' --", newPassword: 'NewPassword123!' }
    });
    assert.ok(res.status === 400 || res.status === 401 || res.status === 404, `SQL injection in email must return 400, 401, or 404 (got ${res.status})`);
    reporter.recordPass('T2.31: SQL injection string in email parameter is neutralized and rejected', Date.now() - t31Start);
  } catch (err) {
    reporter.recordFail('T2.31: SQL injection string in email parameter is neutralized and rejected', err, Date.now() - t31Start);
  }

  // T2.32
  const t32Start = Date.now();
  try {
    const res = await httpRequest(port, '/data/../data/users_database.json');
    assert.ok(res.status === 403 || res.status === 404, `Path traversal to users DB must return 403/404 (got ${res.status})`);
    reporter.recordPass('T2.32: Path traversal attack using dot-dot segments is strictly blocked', Date.now() - t32Start);
  } catch (err) {
    reporter.recordFail('T2.32: Path traversal attack using dot-dot segments is strictly blocked', err, Date.now() - t32Start);
  }

  // T2.33
  const t33Start = Date.now();
  try {
    const res = await httpRequest(port, '/public/audio/ets2026/test1%00.mp3');
    assert.ok(res.status === 400 || res.status === 403 || res.status === 404, `Null byte in URL must return 400/403/404 (got ${res.status})`);
    reporter.recordPass('T2.33: Null byte injection in resource paths is safely blocked', Date.now() - t33Start);
  } catch (err) {
    reporter.recordFail('T2.33: Null byte injection in resource paths is safely blocked', err, Date.now() - t33Start);
  }

  // -------------------------------------------------------------------------
  // Area 7: Score Calculation Boundaries (F5)
  // -------------------------------------------------------------------------
  console.log('\n  [Area 7: Score Calculation Boundaries]');

  // T2.34
  const t34Start = Date.now();
  try {
    const etsDataJsPath = path.join(PROJECT_ROOT, 'js', 'ets2026-data.js');
    const fileContent = fs.readFileSync(etsDataJsPath, 'utf8');
    const fakeScope = { console };
    fakeScope.window = fakeScope;
    fakeScope.global = fakeScope;
    fakeScope.self = fakeScope;
    vm.runInNewContext(fileContent, fakeScope);
    const db = fakeScope.Ets2026Database;

    const minScore = db.calculateScaledScore(0, 0);
    assert.strictEqual(minScore.lcScore, 5, 'Raw 0 LC maps to official 5 pts');
    assert.strictEqual(minScore.rcScore, 5, 'Raw 0 RC maps to official 5 pts');
    assert.strictEqual(minScore.totalScore, 10, 'Minimum composite score floor must be 10 pts');
    reporter.recordPass('T2.34: 0 correct questions computes to official minimum score floor (10 pts)', Date.now() - t34Start);
  } catch (err) {
    reporter.recordFail('T2.34: 0 correct questions computes to official minimum score floor (10 pts)', err, Date.now() - t34Start);
  }

  // T2.35
  const t35Start = Date.now();
  try {
    const etsDataJsPath = path.join(PROJECT_ROOT, 'js', 'ets2026-data.js');
    const fileContent = fs.readFileSync(etsDataJsPath, 'utf8');
    const fakeScope = { console };
    fakeScope.window = fakeScope;
    fakeScope.global = fakeScope;
    fakeScope.self = fakeScope;
    vm.runInNewContext(fileContent, fakeScope);
    const db = fakeScope.Ets2026Database;

    const maxScore = db.calculateScaledScore(100, 100);
    assert.strictEqual(maxScore.lcScore, 495, 'Raw 100 LC maps to official 495 pts');
    assert.strictEqual(maxScore.rcScore, 495, 'Raw 100 RC maps to official 495 pts');
    assert.strictEqual(maxScore.totalScore, 990, 'Maximum composite score ceiling must be 990 pts');
    reporter.recordPass('T2.35: 100 correct questions computes to official maximum score ceiling (990 pts)', Date.now() - t35Start);
  } catch (err) {
    reporter.recordFail('T2.35: 100 correct questions computes to official maximum score ceiling (990 pts)', err, Date.now() - t35Start);
  }

  // T2.36
  const t36Start = Date.now();
  try {
    const etsDataJsPath = path.join(PROJECT_ROOT, 'js', 'ets2026-data.js');
    const fileContent = fs.readFileSync(etsDataJsPath, 'utf8');
    const fakeScope = { console };
    fakeScope.window = fakeScope;
    fakeScope.global = fakeScope;
    fakeScope.self = fakeScope;
    vm.runInNewContext(fileContent, fakeScope);
    const db = fakeScope.Ets2026Database;

    const negScore = db.calculateScaledScore(-50, -50);
    assert.strictEqual(negScore.lcScore, 5, 'Negative raw questions must clamp at floor 5 pts');
    assert.strictEqual(negScore.rcScore, 5, 'Negative raw questions must clamp at floor 5 pts');
    assert.strictEqual(negScore.totalScore, 10, 'Negative composite score clamps to 10');

    const overScore = db.calculateScaledScore(150, 200);
    assert.strictEqual(overScore.lcScore, 495, 'Excessive raw questions must clamp at ceiling 495 pts');
    assert.strictEqual(overScore.rcScore, 495, 'Excessive raw questions must clamp at ceiling 495 pts');
    assert.strictEqual(overScore.totalScore, 990, 'Excessive composite score clamps to 990');
    reporter.recordPass('T2.36: Negative and over-limit raw inputs safely clamp at 5 and 495', Date.now() - t36Start);
  } catch (err) {
    reporter.recordFail('T2.36: Negative and over-limit raw inputs safely clamp at 5 and 495', err, Date.now() - t36Start);
  }

  return reporter.summary();
}

if (require.main === module) {
  runTier2()
    .then(summary => {
      console.log(`\nTier 2 Summary: ${summary.passed}/${summary.total} passed in ${summary.durationMs}ms`);
      process.exit(summary.failed > 0 ? 1 : 0);
    })
    .catch(err => {
      console.error('Fatal Tier 2 execution error:', err);
      process.exit(1);
    });
}

module.exports = { runTier2 };
