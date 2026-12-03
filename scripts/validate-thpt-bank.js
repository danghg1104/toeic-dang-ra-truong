const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('assert');

const ROOT = path.resolve(__dirname, '..');
const THPT_DIR = path.join(ROOT, 'data', 'thpt');
const BRAND_LEAK_RX = /(?:thuvienhoclieu|tailieudieuky|izone\.edu|dolenglish|DOL English|Linearthinking|Inbox DOL|khai giảng|tuyensinh247|thuvienphapluat|studocu|scribd)/i;
const OPTION_GLUE_RX = /(?:[—–-]{2,}\s*THE END|[-–—]{3,}\s*HẾT\b|(?:\s|[.])HẾT(?=\s|$|[•*-])|Thí sinh không được sử dụng tài liệu|Mạch ý hợp lí|Thứ tự chuẩn của|ĐÁP ÁN THAM KHẢO|ĐÁP ÁN CHÍNH THỨC|=>\s*Đáp án|Read\s+(?:of\s+)?the\s+(?:following|article|instructions|announcement|leaflet|passage)\b|Mark\s+the\s+letter\s+A,\s*B,\s*C)/;
const VALID_Q_TYPES = new Set([
  'leaflet_cloze',
  'announcement_cloze',
  'arrangement',
  'information_filling',
  'reading_8',
  'reading_10'
]);

function readJsonAndVerifyBr(filePath) {
  assert(fs.existsSync(filePath), `Missing THPT file: ${filePath}`);
  assert(fs.existsSync(`${filePath}.br`), `Missing Brotli sidecar: ${filePath}.br`);
  const raw = fs.readFileSync(filePath, 'utf8');
  assert(!BRAND_LEAK_RX.test(raw), `Third-party watermark leak detected in ${path.relative(ROOT, filePath)}`);
  return JSON.parse(raw);
}

function validateQuestion(q, contextLabel, questionType) {
  assert(Number.isInteger(q.num) && q.num >= 1 && q.num <= 40, `${contextLabel}: invalid question num ${q.num}`);
  assert(typeof q.stem === 'string', `${contextLabel} Q${q.num}: stem must be string`);
  if (questionType === 'arrangement') {
    assert(q.stem.trim().length >= 25, `${contextLabel} Q${q.num}: arrangement stem too short (${q.stem.length})`);
  }
  assert(Array.isArray(q.options) && q.options.length === 4, `${contextLabel} Q${q.num}: must have 4 options`);
  q.options.forEach((opt, idx) => {
    assert(typeof opt === 'string' && opt.trim().length > 0, `${contextLabel} Q${q.num} opt[${idx}] empty`);
    assert(opt.length <= 360, `${contextLabel} Q${q.num} opt[${idx}] suspiciously long (${opt.length} chars)`);
    assert(!OPTION_GLUE_RX.test(opt), `${contextLabel} Q${q.num} opt[${idx}] leaked trailing section/key text`);
  });
  assert(
    Number.isInteger(q.answerIndex) && q.answerIndex >= 0 && q.answerIndex <= 3,
    `${contextLabel} Q${q.num}: invalid answerIndex ${q.answerIndex}`
  );
  assert(
    typeof q.explanationVi === 'string' && q.explanationVi.trim().length >= 20,
    `${contextLabel} Q${q.num}: explanationVi missing/too short`
  );
  assert(
    !/3 phương án còn lại bị sai lệch chi tiết, đảo cực hoặc suy diễn vượt quá thông tin|bảo đảm mạch chuyển tự nhiên từ câu mở đầu/.test(q.explanationVi),
    `${contextLabel} Q${q.num}: old Stage 1 template explanation detected`
  );
  assert(
    Array.isArray(q.distractorHints) && q.distractorHints.length >= 2,
    `${contextLabel} Q${q.num}: missing distractorHints analysis`
  );
  if (questionType && questionType !== 'arrangement') {
    assert(
      typeof q.evidenceQuote === 'string' && q.evidenceQuote.trim().length >= 10,
      `${contextLabel} Q${q.num} (${questionType}): missing evidenceQuote`
    );
  }
}

function validateThptBank() {
  const manifest = readJsonAndVerifyBr(path.join(THPT_DIR, 'manifest.json'));
  assert(Array.isArray(manifest.exams) && manifest.exams.length >= 40, `Expected >= 40 clean THPT exams, got ${manifest.exams?.length}`);
  assert.strictEqual(manifest.totalExams, manifest.exams.length, 'manifest.totalExams mismatch');
  assert.strictEqual(manifest.totalQuestions, manifest.totalExams * 40, 'manifest.totalQuestions mismatch');
  assert.strictEqual(
    manifest.mockExamsCount + manifest.drillSourceExamsCount,
    manifest.totalExams,
    'manifest mock/drill pool counts must sum to totalExams'
  );
  assert(manifest.mockExamsCount >= 24, `Expected >= 24 untouched mock exams, got ${manifest.mockExamsCount}`);
  assert(Array.isArray(manifest.drills) && manifest.drills.length === 10, 'Expected 10 THPT stage drill files');

  const seenExamIds = new Set();
  const seenFingerprints = new Set();
  let reading8Count = 0;
  let easyExamCount = 0;
  let officialCount = 0;

  for (const entry of manifest.exams) {
    assert(entry.examId && !seenExamIds.has(entry.examId), `Duplicate or missing examId: ${entry.examId}`);
    seenExamIds.add(entry.examId);
    const exam = readJsonAndVerifyBr(path.join(THPT_DIR, entry.file));
    assert.strictEqual(exam.examId, entry.examId, `Exam ID mismatch in ${entry.file}`);
    assert.strictEqual(exam.totalQuestions, 40, `${entry.examId}: totalQuestions must be 40`);
    assert(exam.fingerprint && !seenFingerprints.has(exam.fingerprint), `${entry.examId}: duplicate passage fingerprint ${exam.fingerprint}`);
    seenFingerprints.add(exam.fingerprint);
    assert(Array.isArray(exam.sections) && exam.sections.length >= 3, `${entry.examId}: expected >= 3 sections`);
    if (exam.difficultyBand === 'easy') easyExamCount++;
    if (exam.sourceType === 'bo_chinh_thuc') officialCount++;

    const qNums = [];
    for (const sec of exam.sections) {
      assert(VALID_Q_TYPES.has(sec.questionType), `${entry.examId}: invalid questionType ${sec.questionType}`);
      if (sec.questionType === 'reading_8') reading8Count++;
      assert(typeof sec.instruction === 'string' && sec.instruction.trim().length >= 10, `${entry.examId}: empty section instruction`);
      assert(Array.isArray(sec.questions) && sec.questions.length > 0, `${entry.examId}: section has no questions`);
      if (sec.questionType !== 'arrangement') {
        assert(typeof sec.passageText === 'string' && sec.passageText.trim().length >= 120, `${entry.examId} ${sec.sectionId}: passage too short`);
      }
      for (const q of sec.questions) {
        validateQuestion(q, entry.examId, sec.questionType);
        qNums.push(q.num);
      }
    }
    assert.strictEqual(qNums.length, 40, `${entry.examId}: expected 40 questions total, got ${qNums.length}`);
    const dist = [0, 0, 0, 0];
    exam.sections.forEach(s => s.questions.forEach(q => dist[q.answerIndex]++));
    assert(
      Math.max(...dist) < 20 && Math.min(...dist) >= 2,
      `${entry.examId}: suspicious skewed answer distribution [${dist.join(', ')}]`
    );
    for (let i = 0; i < 40; i++) {
      assert.strictEqual(qNums[i], i + 1, `${entry.examId}: question sequence broken at index ${i} (${qNums[i]})`);
    }
  }

  assert(reading8Count >= 35, `Expected >= 35 reading_8 sections across bank, got ${reading8Count}`);
  assert(easyExamCount >= 5, `Expected >= 5 easy foundation exams, got ${easyExamCount}`);
  assert(officialCount >= 1 && officialCount <= 2, `Expected 1-2 official MOET exams, got ${officialCount}`);

  for (let st = 1; st <= 10; st++) {
    const rel = `drills/stage-${String(st).padStart(2, '0')}.json`;
    const drill = readJsonAndVerifyBr(path.join(THPT_DIR, rel));
    assert.strictEqual(drill.stageNum, st, `${rel}: stageNum mismatch`);
    assert(Array.isArray(drill.units) && drill.units.length >= 5, `${rel}: expected >= 5 drill units, got ${drill.units?.length}`);
    if (st >= 2) {
      const spCount = drill.units.filter(u => u.spiralRole === 'spiral_review_30').length;
      assert(spCount >= 2, `${rel}: expected >= 2 spiral_review_30 units in Stage ${st}, got ${spCount}`);
    }
    if (st === 7) {
      const r8Units = drill.units.filter(u => u.questionType === 'reading_8').length;
      assert(r8Units >= 4, `${rel}: expected >= 4 reading_8 units in Stage 7, got ${r8Units}`);
    }
    for (const unit of drill.units) {
      assert(VALID_Q_TYPES.has(unit.questionType), `${rel}: invalid unit questionType ${unit.questionType}`);
      assert(Array.isArray(unit.questions) && unit.questions.length > 0, `${rel}: unit ${unit.unitId} has no questions`);
      unit.questions.forEach(q => validateQuestion(q, `${rel}:${unit.unitId}`, unit.questionType));
    }
  }

  const vocab = readJsonAndVerifyBr(path.join(THPT_DIR, 'vocab_killer.json'));
  assert(Array.isArray(vocab.words) && vocab.words.length >= 250, `Expected >= 250 verified killer vocab entries, got ${vocab.words?.length}`);
  assert.strictEqual(vocab.totalWords, vocab.words.length, 'vocab_killer.json totalWords mismatch');
  const seenWords = new Set();
  let phoneticCount = 0;
  for (const w of vocab.words) {
    assert(typeof w.word === 'string' && w.word.length >= 4 && !seenWords.has(w.word), `Duplicate/invalid killer word: ${w.word}`);
    seenWords.add(w.word);
    assert(
      typeof w.meaningVi === 'string' && w.meaningVi.trim().length >= 3 && !/Từ khóa trọng điểm đề thi THPT/.test(w.meaningVi),
      `Placeholder or missing Vietnamese meaning for killer word: ${w.word}`
    );
    if (w.phonetic && w.phonetic.trim().length >= 2) phoneticCount++;
    assert(Array.isArray(w.examRefs) && w.examRefs.length >= 1, `Missing examRefs for killer word: ${w.word}`);
  }
  assert(phoneticCount >= 120, `Expected >= 120 killer vocab entries with real IPA phonetic, got ${phoneticCount}`);

  const paraMap = readJsonAndVerifyBr(path.join(THPT_DIR, 'paraphrase_map.json'));
  assert(Array.isArray(paraMap.pairs) && paraMap.pairs.length >= 140, `Expected >= 140 paraphrase pairs, got ${paraMap.pairs?.length}`);
  assert.strictEqual(paraMap.totalPairs, paraMap.pairs.length, 'paraphrase_map totalPairs mismatch');

  const clusters = readJsonAndVerifyBr(path.join(THPT_DIR, 'word_choice_clusters.json'));
  assert(Array.isArray(clusters.clusters) && clusters.clusters.length >= 20, `Expected >= 20 word-choice clusters, got ${clusters.clusters?.length}`);
  assert.strictEqual(clusters.totalClusters, clusters.clusters.length, 'word_choice_clusters totalClusters mismatch');

  // Stage 3 checks: 1-line THPT Micro-Drills + Expanded SGK Grades 10-12 (Global Success)
  const microDrills = readJsonAndVerifyBr(path.join(THPT_DIR, 'micro_drills.json'));
  assert(Array.isArray(microDrills.drills) && microDrills.drills.length >= 400, `Expected >= 400 micro-drills, got ${microDrills.drills?.length}`);
  assert.strictEqual(microDrills.totalDrills, microDrills.drills.length, 'micro_drills totalDrills mismatch');
  const stageDrillCounts = {};
  for (const md of microDrills.drills) {
    assert(typeof md.stem === 'string' && md.stem.includes('_____'), `${md.drillId}: micro-drill stem missing blank marker`);
    assert(Array.isArray(md.options) && md.options.length === 4, `${md.drillId}: must have 4 options`);
    assert(Number.isInteger(md.answerIndex) && md.answerIndex >= 0 && md.answerIndex <= 3, `${md.drillId}: invalid answerIndex`);
    assert(Array.isArray(md.distractorHints) && md.distractorHints.length >= 2, `${md.drillId}: missing distractorHints`);
    stageDrillCounts[md.stageTarget] = (stageDrillCounts[md.stageTarget] || 0) + 1;
  }
  assert((stageDrillCounts[1] || 0) >= 40, `Expected >= 40 Stage 1 micro-drills, got ${stageDrillCounts[1]}`);
  assert((stageDrillCounts[2] || 0) >= 40, `Expected >= 40 Stage 2 micro-drills, got ${stageDrillCounts[2]}`);
  assert((stageDrillCounts[3] || 0) >= 25, `Expected >= 25 Stage 3 micro-drills, got ${stageDrillCounts[3]}`);

  const tbPath = path.join(ROOT, 'js', 'textbook-curriculum-database.js');
  const tbSandbox = { window: {}, console: { log() {} } };
  vm.runInNewContext(fs.readFileSync(tbPath, 'utf8'), tbSandbox);
  const tbData = tbSandbox.window.TEXTBOOK_CURRICULUM_DATA || {};
  let sgkThptWords = 0;
  for (const gKey of ['sgk_lop_10_global_success', 'sgk_lop_11_global_success', 'sgk_lop_12_global_success']) {
    const book = tbData[gKey];
    assert(book && Array.isArray(book.units) && book.units.length === 10, `${gKey}: expected 10 units`);
    assert(Array.isArray(book.words) && book.words.length >= 95, `${gKey}: expected >= 95 words, got ${book?.words?.length}`);
    sgkThptWords += book.words.length;
  }

  return {
    totalExams: manifest.totalExams,
    mockExamsCount: manifest.mockExamsCount,
    drillSourceExamsCount: manifest.drillSourceExamsCount,
    totalQuestions: manifest.totalQuestions,
    reading8Count,
    easyExamCount,
    officialCount,
    killerVocabCount: vocab.totalWords,
    killerVocabWithIpa: phoneticCount,
    paraphrasePairsCount: paraMap.totalPairs,
    wordChoiceClustersCount: clusters.totalClusters,
    microDrillsCount: microDrills.totalDrills,
    sgkThptWords
  };
}

if (require.main === module) {
  const summary = validateThptBank();
  console.log('[validate-thpt-bank] PASS:', JSON.stringify(summary));
}

module.exports = { validateThptBank };
