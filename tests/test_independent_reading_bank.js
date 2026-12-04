'use strict';
const assert = require('assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const vm = require('vm');
const net = require('net');
const http = require('http');
const { spawn } = require('child_process');

const root = path.resolve(__dirname, '..');
const bankContext = { window: {}, console, Object, Array, String, Number, Math };
vm.runInNewContext(
  fs.readFileSync(path.join(root, 'js', 'reading-practice-independent.js'), 'utf8'),
  bankContext,
  { filename: 'reading-practice-independent.js', timeout: 10000 }
);
const bank = bankContext.window.ReadingPracticeDatabase;
assert.ok(bank, 'Independent Reading bank must initialize');
assert.strictEqual(bank.meta.contentType, 'original');
assert.strictEqual(bank.meta.version, '2.0.0');
assert.ok(bank.meta.rights && Array.isArray(bank.meta.externalSources) && bank.meta.externalSources.length >= 1);
assert.ok(!/[\u4e00-\u9fff\u3000-\u303f\uff00-\uffef]/.test(JSON.stringify(bank)), 'Independent bank must not contain CJK characters');
assert.ok(!/\bETS\b/i.test(JSON.stringify(bank)), 'Independent bank must not embed third-party ETS material');

const counts = {
  part5: bank.getItemsForPractice({ part: 5 }).length,
  part5WordForm: bank.getItemsForPractice({ part: 5, topic: 'word_form' }).length,
  part5TensesVoice: bank.getItemsForPractice({ part: 5, topic: 'tenses_voice' }).length,
  part5PrepConj: bank.getItemsForPractice({ part: 5, topic: 'prep_conj' }).length,
  part5Collocations: bank.getItemsForPractice({ part: 5, topic: 'collocations' }).length,
  part5Vocabulary: bank.getItemsForPractice({ part: 5, topic: 'vocabulary' }).length,
  part6: bank.getItemsForPractice({ part: 6 }).length,
  part7: bank.getItemsForPractice({ part: 7 }).length,
  part6Email: bank.getItemsForPractice({ part: 6, topic: 'email_letter' }).length,
  part6Notice: bank.getItemsForPractice({ part: 6, topic: 'notice_memo' }).length,
  part7Single: bank.getItemsForPractice({ part: 7, topic: 'single_passage' }).length,
  part7Double: bank.getItemsForPractice({ part: 7, topic: 'double_passage' }).length,
  part7Triple: bank.getItemsForPractice({ part: 7, topic: 'triple_passage' }).length,
  part7TextChain: bank.getItemsForPractice({ part: 7, topic: 'text_message_chain' }).length
};
assert.ok(counts.part5 >= 398 && counts.part6 >= 26 && counts.part7 >= 130);
assert.strictEqual(counts.part7TextChain, 4);
assert.deepStrictEqual(
  bank.getItemsForPractice({ part: 5, topic: 'collocations' }).map(q => q.id),
  bank.getItemsForPractice({ part: 5, topic: 'vocabulary' }).map(q => q.id),
  'collocations and vocabulary must return exact same items'
);
assert.strictEqual(
  Object.values(bank.subtopics_part5).reduce((sum, arr) => sum + arr.length, 0),
  counts.part5,
  'Enumerable subtopics_part5 buckets must sum to Part 5 length without double-counting aliases'
);
assert.strictEqual(bank.getItemsForPractice({ part: 6, isEts2026: true }).length, 0);
assert.strictEqual(bank.getItemsForPractice({ part: 7, isEts2026: true }).length, 0);
assert.strictEqual(bank.getItemsForPractice({ part: 'full_rc', isEts2026: true }).length, 0);
const fullRcItems = bank.getItemsForPractice({ part: 'full_rc', testNum: 7 });
const fullRcQCount = fullRcItems.reduce((s, it) => s + (Array.isArray(it.questions) ? it.questions.length : 1), 0);
assert.strictEqual(fullRcQCount, 100, 'full_rc must return exact 100 Reading questions');

const sets = [...bank.getItemsForPractice({ part: 6 }), ...bank.getItemsForPractice({ part: 7 })];
const questionGroups = [
  ...bank.getItemsForPractice({ part: 5 }).map(q => [q]),
  ...sets.map(s => s.questions || [])
];
let questionCount = 0;
for (const group of questionGroups) {
  for (const q of group) {
    questionCount++;
    assert.ok(q.id && q.q && q.explanation_vi, 'Question ID, prompt and Vietnamese explanation are required');
    assert.ok(Array.isArray(q.options) && q.options.length === 4, 'Each question must have four options');
    assert.strictEqual(new Set(q.options).size, 4, 'Options must be unique');
    assert.ok(Number.isInteger(q.ans) && q.ans >= 0 && q.ans < 4, 'Answer index must be valid');
    assert.strictEqual(q.options[q.ans].charAt(0), q.ansLetter, 'Answer letter must match answer index');
  }
}
assert.ok(questionCount >= 940);
assert.strictEqual(bank.getItemsForPractice({ part: 5 }).map(q => q.qNum).join(','), Array.from({ length: counts.part5 }, (_, i) => i + 1).join(','));

const makeStubEl = () => {
  const classes = new Set();
  return {
    innerHTML: '',
    textContent: '',
    disabled: false,
    className: '',
    style: {},
    classList: {
      add: (...names) => names.forEach(n => classes.add(n)),
      remove: (...names) => names.forEach(n => classes.delete(n)),
      toggle: (n) => (classes.has(n) ? (classes.delete(n), false) : (classes.add(n), true)),
      contains: (n) => classes.has(n)
    }
  };
};
const stubDomMap = new Map();
const workstationContext = {
  window: { addEventListener() {}, innerWidth: 1280 },
  navigator: {},
  document: {
    body: makeStubEl(),
    getElementById(id) {
      if (!stubDomMap.has(id)) stubDomMap.set(id, makeStubEl());
      return stubDomMap.get(id);
    }
  },
  console, setTimeout, clearTimeout, Promise, Math, Date, JSON, Array, Object, String, Number, RegExp
};
vm.runInNewContext(
  fs.readFileSync(path.join(root, 'js', 'toeic-reading-workstation.js'), 'utf8'),
  workstationContext,
  { filename: 'toeic-reading-workstation.js', timeout: 10000 }
);
const workstation = workstationContext.window.ToeicReadingWorkstation;
workstationContext.window.ReadingPracticeDatabase = bank;
assert.ok(workstation, 'Reading workstation must initialize');
for (const set of bank.getItemsForPractice({ part: 6 })) {
  const result = workstation.getSafePart6Passage(set);
  assert.strictEqual(result.isEts2026Source, false);
  assert.strictEqual(result.isAvailable, true);
  assert.ok(result.text.includes('____['), 'Part 6 blank markers must be retained');
}
for (const set of bank.getItemsForPractice({ part: 7 })) {
  const result = workstation.getSafePart7Passage(set);
  assert.strictEqual(result.isTranslatedSource, false);
  assert.strictEqual(result.isAvailable, true);
  assert.ok(result.html.length > 100, 'Part 7 passage must be present');
}

const workstationChecks = (async () => {
  for (const [part, expected] of [[5, counts.part5], [6, counts.part6], [7, counts.part7]]) {
    workstation.part = part;
    workstation.currentTopic = '';
    workstation.isEts2026 = false;
    workstation.testNumber = 1;
    workstation.items = [];
    await workstation.loadItems();
    assert.strictEqual(workstation.items.length, expected, 'Workstation must load the independent Part ' + part + ' bank');
  }

  await workstation.open({ part: 5 });
  assert.strictEqual(workstation.part, 5);
  assert.strictEqual(workstation.items.length, counts.part5);

  const subtopicTransitions = [
    ['collocations', 5, counts.part5Collocations],
    ['email_letter', 6, counts.part6Email],
    ['notice_memo', 6, counts.part6Notice],
    ['single_passage', 7, counts.part7Single],
    ['double_passage', 7, counts.part7Double],
    ['triple_passage', 7, counts.part7Triple],
    ['text_message_chain', 7, counts.part7TextChain],
    ['word_form', 5, counts.part5WordForm],
    ['tenses_voice', 5, counts.part5TensesVoice],
    ['prep_conj', 5, counts.part5PrepConj],
    ['vocabulary', 5, counts.part5Vocabulary]
  ];
  for (const [topic, expectedPart, expectedCount] of subtopicTransitions) {
    await workstation.selectTestOrTopic('subtopic', topic);
    assert.strictEqual(workstation.part, expectedPart, 'selectTestOrTopic("subtopic", "' + topic + '") must resolve part ' + expectedPart);
    assert.strictEqual(workstation.currentTopic, topic);
    assert.strictEqual(workstation.items.length, expectedCount, 'selectTestOrTopic("subtopic", "' + topic + '") must filter to ' + expectedCount + ' items');
  }

  let legacyArchiveTouched = false;
  workstationContext.window.Ets2026Database = {
    hasTest() { legacyArchiveTouched = true; throw new Error('Private legacy archive must not be touched'); },
    loadTest() { legacyArchiveTouched = true; throw new Error('Private legacy archive must not be touched'); }
  };
  workstation.part = 6;
  workstation.isEts2026 = true;
  workstation.items = [];
  await workstation.loadItems();
  assert.strictEqual(workstation.items.length, 0, 'Rights-gated ETS selector must not return archive questions');
  assert.strictEqual(legacyArchiveTouched, false, 'Workstation must not access the private legacy archive');

  workstation.dom = {
    passageContainer: { innerHTML: '' },
    questionsContainer: { innerHTML: '' },
    navRangeLabel: { textContent: '' },
    prevBtn: { disabled: false },
    nextBtn: { disabled: false }
  };
  workstation.render();
  assert.ok(workstation.dom.passageContainer.innerHTML.includes('Chưa có dữ liệu cho phần này'));
  assert.ok(workstation.dom.questionsContainer.innerHTML.includes('Chưa có dữ liệu cho phần này'));
})();

const workstationSource = fs.readFileSync(path.join(root, 'js', 'toeic-reading-workstation.js'), 'utf8');
assert.ok(workstationSource.includes('/js/reading-practice-independent.js?v='));
assert.ok(!workstationSource.includes("script.src = '/js/reading-practice-database.js"), 'Legacy third-party database must not be loaded');
assert.ok(workstationSource.includes('if (this.isEts2026)') && workstationSource.includes('Third-party exam archives remain private'));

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
  await workstationChecks;
  const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'toeic-reading-publication-'));
  const port = await getPort();
  const child = spawn(process.execPath, [path.join(root, 'server.js')], {
    cwd: root,
    env: { ...process.env, PORT: String(port), DATA_DIR: dataDir, HTTPS_PORT: '0' },
    stdio: ['ignore', 'pipe', 'pipe']
  });
  let logs = '';
  child.stdout.on('data', chunk => logs += chunk.toString());
  child.stderr.on('data', chunk => logs += chunk.toString());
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
    assert.ok(ready, 'Test server must start');

    const independent = await request(port, '/js/reading-practice-independent.js');
    assert.strictEqual(independent.status, 200, 'Independent Reading bank must be publicly served');
    assert.ok(independent.body.includes('reading-independent-v1'));

    const legacy = await request(port, '/js/reading-practice-database.js');
    assert.notStrictEqual(legacy.status, 200, 'Legacy third-party bank must remain private');
    const etsBundle = await request(port, '/js/ets2026-data.js');
    assert.notStrictEqual(etsBundle.status, 200, 'ETS archive bundle must remain private');
    const archiveApi = await request(port, '/api/ets2026/list');
    assert.strictEqual(archiveApi.status, 403, 'ETS archive API must remain rights-gated');

    console.log(JSON.stringify({
      result: 'PASS',
      counts: { ...counts, totalQuestions: questionCount },
      allQuestionSchemasValid: true,
      allPassagesRenderSafely: true,
      workstationLoadFlowPass: true,
      privateArchiveFallbackBlocked: true,
      independentBankPublic: independent.status,
      legacyBankPrivate: legacy.status,
      etsBundlePrivate: etsBundle.status,
      etsArchiveApiBlocked: archiveApi.status
    }, null, 2));
  } finally {
    child.kill();
    await delay(100);
    fs.rmSync(dataDir, { recursive: true, force: true });
  }
})().catch(error => {
  console.error(error.stack || error);
  process.exitCode = 1;
});
