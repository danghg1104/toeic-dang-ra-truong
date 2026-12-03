const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { PDFParse } = require(path.join(__dirname, '..', 'node_modules', 'pdf-parse'));
const bank = require('./build-thpt-bank.js');

const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'data', 'thpt');
const DEFAULT_BATCH_DIR = 'C:/Users/Admin/.gemini/antigravity/brain/ed360126-cbd6-4e9c-92fb-38b43251e283/scratch/thpt_html_batch1';

function normalizePdfQuirks(txt) {
  let out = String(txt || '')
    // Remove pdf-parse page footer markers that split multi-line items
    .replace(/\n*--\s*\d+\s+of\s+\d+\s*--\n*/g, '\n')
    // Replace Cyrillic lookalikes used in some Vietnamese PDF exports (А/В/С)
    .replace(/\u0410(?=\s*[.)])/g, 'A')
    .replace(/\u0412(?=\s*[.)])/g, 'B')
    .replace(/\u0421(?=\s*[.)])/g, 'C')
    // Double dots (e.g. "A.. b-c-d-a-e")
    .replace(/\b([A-D])\.\.(?=\s)/g, '$1.')
    // Tab or space-separated horizontal 4-option lines without dots ("A ... B ... C ... D ...")
    .replace(/^A\s+(.+?)\s+B\s+(.+?)\s+C\s+(.+?)\s+D\s+(.+)$/gm, 'A. $1 B. $2 C. $3 D. $4')
    .replace(/\t([A-D])\s+(?=[a-zA-Z"'(\[Ø])/g, '\t$1. ');

  // Vertical 4-option blocks without dots ("Question 10 A ...\nB ...\nC ...\nD ...")
  out = out.replace(/(Question\s+(?:[1-9]|[1-3]\d|40)\s+)A\s+([^\n]+)\nB\s+([^\n]+)\nC\s+([^\n]+)\nD\s+([^\n]+)/g,
    '$1A. $2\nB. $3\nC. $4\nD. $5');
  return out;
}

function decodeHtml(s) {
  return String(s || '')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(?:p|div|li|tr)>/gi, '\n')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function extractExplanationText(rawBody) {
  const clean = bank.stripWatermarks(String(rawBody || '')).replace(/\s+/g, ' ').trim();
  const idx = clean.search(/Giải thích\s*[:\-–]?/i);
  if (idx < 0) return '';
  let expl = clean.slice(idx).replace(/^Giải thích\s*[:\-–]?\s*/i, '').trim();
  expl = expl.replace(/\b(?:izone|IZONE)\b/gi, '').replace(/\s+/g, ' ').trim();
  return expl.length >= 20 ? expl.slice(0, 720) : '';
}

function parseIzoneHtmlKeysAndExplanations(html) {
  const keys = {};
  const expls = {};
  const plain = decodeHtml(html);

  // Extract keys ONLY from dedicated compact answer-key sections, never from question explanation prose ("Question 1. A. ...")
  const ansSectionStart = plain.search(/Đáp án\s+(?:đề|chi tiết|tham khảo|chính thức)/i);
  const keySlice = ansSectionStart >= 0 ? plain.slice(ansSectionStart, ansSectionStart + 1800) : '';
  if (keySlice) {
    Object.assign(keys, bank.extractAllAnswerKeys(keySlice));
  }

  for (const row of html.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/gi)) {
    const tds = [...row[1].matchAll(/<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/gi)]
      .map(c => decodeHtml(c[1]).replace(/\s+/g, ' ').trim());
    if (tds.length < 2) continue;

    // Layout A: ["1", "A", "Question 1 ... Giải thích: ..."]
    const mNumA = tds[0].match(/^(?:Câu\s*)?([1-9]|[1-3]\d|40)$/i);
    const mAnsA = tds[1].match(/^([A-D])$/i);
    if (mNumA && mAnsA) {
      const qn = Number(mNumA[1]);
      keys[qn] = mAnsA[1].toUpperCase();
      const ex = extractExplanationText(tds.slice(2).join(' '));
      if (ex) expls[qn] = ex;
    }

    // Layout B: ["D", "Question 2: ... Giải thích: ...", "Tag"]
    const mAnsFirst = tds[0].match(/^([A-D])$/i);
    const mQSecond = tds[1].match(/(?:^|\s)(?:Question|Câu)\s+([1-9]|[1-3]\d|40)\s*[:.]/i);
    if (mAnsFirst && mQSecond) {
      const qn = Number(mQSecond[1]);
      keys[qn] = mAnsFirst[1].toUpperCase();
      const ex = extractExplanationText(tds.slice(1).join(' '));
      if (ex) expls[qn] = ex;
    }

    // Layout C: ["1-B" | "1C", "Question 1. ... Giải thích: ...", "Topic"]
    const mJoined = tds[0].match(/^([1-9]|[1-3]\d|40)\s*[-.:]*\s*([A-D])$/i);
    if (mJoined) {
      const qn = Number(mJoined[1]);
      keys[qn] = mJoined[2].toUpperCase();
      const ex = extractExplanationText(tds.slice(1).join(' '));
      if (ex) expls[qn] = ex;
    }

    // Layout D: ["Question 1. ... Giải thích: ...", "Topic"] (2-col table without answer cell)
    const mQFirst = tds[0].match(/^(?:Question|Câu)\s+([1-9]|[1-3]\d|40)\s*[:.]/i);
    if (mQFirst) {
      const qn = Number(mQFirst[1]);
      const ex = extractExplanationText(tds[0]);
      if (ex) expls[qn] = ex;
    }

    // Multi-col compact answer grid cells ONLY ("1.A" | "2.A" | ... where cell has no sentence prose)
    tds.forEach(cell => {
      if (cell.length > 20 || /Question|Giải thích/i.test(cell)) return;
      for (const km of cell.matchAll(/\b([1-9]|[1-3]\d|40)\s*[.:-]\s*([A-D])\b/g)) {
        keys[Number(km[1])] = km[2].toUpperCase();
      }
    });
  }

  return { keys, expls };
}

function computeCanonicalFp(sections) {
  const fpText = sections
    .map(s => s.passageText || '')
    .sort((a, b) => b.length - a.length)
    .slice(0, 2)
    .join(' ')
    .toLowerCase()
    .replace(/\(\d+\)/g, ' ')
    .replace(/[^a-z\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .split(' ')
    .filter(w => w.length >= 4)
    .slice(0, 24)
    .join(' ');
  return crypto.createHash('sha1').update(fpText || String(Math.random())).digest('hex').slice(0, 12);
}

function sanitizeOptionStr(opt) {
  return bank.stripWatermarks(String(opt || ''))
    .replace(/^(?:[-–—]{2,}\s*HẾT[\s\S]*|[-–—]{2,}\s*THE END[\s\S]*)$/i, '')
    .replace(/\s+(?:[-–—]{2,}\s*HẾT|[-–—]{2,}\s*THE END|Trang\s+\d+\/\d+)[\s\S]*$/i, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 340);
}

async function main() {
  const batchArg = process.argv.find(a => a.startsWith('--dir='));
  const batchDir = batchArg ? path.resolve(batchArg.slice(6)) : DEFAULT_BATCH_DIR;
  const pdfDir = path.join(batchDir, 'pdfs');

  const manifestPath = path.join(OUT_DIR, 'manifest.json');
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  // Idempotent clean: strip any prior >= 46 batch files before re-importing cleanly
  manifest.exams = (manifest.exams || []).filter(entry => {
    const seq = Number((entry.examId.match(/-(\d+)$/) || [0, 0])[1]);
    if (seq >= 46) {
      const fp = path.join(OUT_DIR, entry.file);
      if (fs.existsSync(fp)) fs.unlinkSync(fp);
      if (fs.existsSync(`${fp}.br`)) fs.unlinkSync(`${fp}.br`);
      return false;
    }
    return true;
  });
  const urlsMeta = JSON.parse(fs.readFileSync(path.join(batchDir, 'urls_50.json'), 'utf8'));
  const pdfProbe = JSON.parse(fs.readFileSync(path.join(batchDir, 'izone_pdfs_probe.json'), 'utf8'));

  const seenFps = new Set();
  const seenIds = new Set();
  const allExams = [];
  for (const entry of manifest.exams) {
    seenIds.add(entry.examId);
    const ex = JSON.parse(fs.readFileSync(path.join(OUT_DIR, entry.file), 'utf8'));
    if (ex.fingerprint) seenFps.add(ex.fingerprint);
    allExams.push(ex);
  }

  const repoGloss = bank.loadRepoB2C2Gloss();
  const existingVocab = JSON.parse(fs.readFileSync(path.join(OUT_DIR, 'vocab_killer.json'), 'utf8'));
  const existingPara = JSON.parse(fs.readFileSync(path.join(OUT_DIR, 'paraphrase_map.json'), 'utf8'));
  const existingClusters = JSON.parse(fs.readFileSync(path.join(OUT_DIR, 'word_choice_clusters.json'), 'utf8'));

  const baseClusters = (existingClusters.clusters || []).filter(c => Number((String(c.examId || '').match(/-(\d+)$/) || [0, 0])[1]) < 46);
  const killerMap = new Map((existingVocab.words || []).map(w => [w.word, w]));
  const paraSet = new Set((existingPara.pairs || []).map(p => `${p.passageTerm}|${p.questionTerm}|${p.relation}`));
  const allParas = [...(existingPara.pairs || [])];
  const clusterSet = new Set(baseClusters.map(c => c.clusterId));
  const allClusters = [...baseClusters];

  let nextSeqNum = manifest.exams.length + 1;
  const added = [];
  const skipped = [];

  for (const m of pdfProbe) {
    const pdfPath = path.join(pdfDir, `${String(m.idx).padStart(2, '0')}_${m.id}.pdf`);
    const htmlPath = path.join(batchDir, `${String(m.idx).padStart(2, '0')}_izone.edu.vn.html`);
    if (!fs.existsSync(pdfPath) || !fs.existsSync(htmlPath)) {
      skipped.push({ idx: m.idx, name: m.name, reason: 'missing_local_cache' });
      continue;
    }

    const p = new PDFParse({ data: fs.readFileSync(pdfPath) });
    const rawPdfTxt = normalizePdfQuirks(bank.stripWatermarks((await p.getText()).text || ''));
    await p.destroy();

    const htmlRaw = fs.readFileSync(htmlPath, 'utf8');
    const { keys, expls } = parseIzoneHtmlKeysAndExplanations(htmlRaw);
    const mergedKeys = { ...bank.extractAllAnswerKeys(rawPdfTxt), ...keys };
    const res = bank.parseQuestionsAndSections(rawPdfTxt, mergedKeys);
    if (!res.ok) {
      skipped.push({ idx: m.idx, name: m.name, reason: res.reason });
      continue;
    }

    const dist = [0, 0, 0, 0];
    res.parsedQuestions.forEach(q => dist[q.answerIndex]++);
    if (Math.max(...dist) >= 20 || Math.min(...dist) <= 1) {
      skipped.push({ idx: m.idx, name: m.name, reason: `skewed_dist_${dist.join('-')}` });
      continue;
    }

    const fp = computeCanonicalFp(res.sections);
    if (seenFps.has(fp)) {
      skipped.push({ idx: m.idx, name: m.name, reason: 'duplicate_passage' });
      continue;
    }
    seenFps.add(fp);

    const urlInfo = urlsMeta.find(u => u.idx === m.idx) || {};
    const year = (/2026/.test(`${urlInfo.info || ''} ${urlInfo.url || ''}`) || m.idx <= 25) ? 2026 : 2025;
    const isChuyen = /chuyên/i.test(m.name);
    const sourceType = isChuyen ? 'truong_chuyen' : 'so_gd';
    const examId = `thpt-${year}-${String(nextSeqNum).padStart(2, '0')}`;
    nextSeqNum++;

    const tagPrefix = year === 2026 ? 'Đề Khảo Sát & Thi Thử THPT 2026' : 'Đề Thi Thử THPT 2025';
    const cleanTitle = `${tagPrefix} — ${m.name}`;

    const sectionsClean = res.sections.map((sec, sIdx) => ({
      sectionId: `s${sIdx + 1}-${sec.questionType}`,
      questionType: sec.questionType,
      questionRange: sec.questionRange,
      instruction: bank.stripWatermarks(sec.instruction).replace(/\s+/g, ' ').trim(),
      passageText: bank.stripWatermarks(sec.passageText).trim(),
      questions: sec.questions.map(q => {
        const subSkill = bank.classifyQuestionSubSkill(q, sec.questionType);
        const evidenceQuote = bank.findEvidenceQuote(sec.passageText, q, q.options[q.answerIndex], sec.questionType, repoGloss._allLex);
        const ped = bank.analyzeQuestionPedagogy(q, sec, subSkill, evidenceQuote, repoGloss, examId);
        if (ped.paraphrasePairs.length) {
          ped.paraphrasePairs.forEach(pr => {
            const pk = `${pr.passageTerm}|${pr.questionTerm}|${pr.relation}`;
            if (!paraSet.has(pk) && pr.passageTerm && pr.questionTerm) {
              paraSet.add(pk);
              allParas.push(pr);
            }
          });
        }
        const cleanOpts = q.options.map(sanitizeOptionStr);
        if (subSkill === 'word_choice' || subSkill === 'closest_meaning' || subSkill === 'opposite_meaning') {
          const cid = `${examId}_q${q.num}`;
          if (!clusterSet.has(cid)) {
            clusterSet.add(cid);
            allClusters.push({
              clusterId: cid,
              examId,
              questionNum: q.num,
              subSkill,
              contextSentence: evidenceQuote || q.stem,
              options: cleanOpts.map((opt, oIdx) => ({
                word: opt,
                meaningVi: '',
                phonetic: '',
                isCorrect: oIdx === q.answerIndex
              }))
            });
          }
        }
        const htmlExpl = expls[q.num];
        const finalExpl = (htmlExpl && htmlExpl.length >= 25) ? htmlExpl : ped.explanationVi;
        return {
          num: q.num,
          stem: bank.stripWatermarks(q.stem).trim(),
          options: cleanOpts,
          answerIndex: q.answerIndex,
          subSkill,
          evidenceQuote,
          explanationVi: finalExpl,
          distractorHints: ped.distractorHints
        };
      })
    }));

    const hardWordHits = Object.keys(bank.HARD_VOCAB_GLOSS).filter(w =>
      new RegExp(`\\b${w}\\b`, 'i').test(sectionsClean.map(s => s.passageText).join(' '))
    ).length;

    const newExam = {
      examId,
      title: cleanTitle,
      year,
      sourceType,
      pool: 'mock',
      difficultyBand: (isChuyen || hardWordHits >= 5) ? 'hard' : 'medium',
      durationMinutes: 50,
      totalQuestions: 40,
      fingerprint: fp,
      sections: sectionsClean
    };

    bank.extractExamKillerVocab(newExam, killerMap, repoGloss);
    bank.writeJsonWithBrotli(path.join(OUT_DIR, 'exams', `${examId}.json`), newExam);
    manifest.exams.push({
      examId,
      title: cleanTitle,
      year,
      sourceType,
      pool: 'mock',
      difficultyBand: newExam.difficultyBand,
      durationMinutes: 50,
      totalQuestions: 40,
      sectionTypes: sectionsClean.map(s => s.questionType),
      file: `exams/${examId}.json`
    });
    allExams.push(newExam);
    added.push({ examId, title: cleanTitle, htmlExplCount: Object.keys(expls).length });
  }

  // Update metadata counts + enrichments
  manifest.generatedAt = new Date().toISOString();
  manifest.totalExams = manifest.exams.length;
  manifest.mockExamsCount = manifest.exams.filter(e => e.pool === 'mock').length;
  manifest.drillSourceExamsCount = manifest.exams.filter(e => e.pool === 'drill').length;
  manifest.totalQuestions = manifest.totalExams * 40;
  manifest.paraphrasePairsCount = allParas.length;
  manifest.wordChoiceClustersCount = allClusters.length;

  bank.writeJsonWithBrotli(path.join(OUT_DIR, 'paraphrase_map.json'), {
    totalPairs: allParas.length,
    pairs: allParas
  });
  bank.writeJsonWithBrotli(path.join(OUT_DIR, 'word_choice_clusters.json'), {
    totalClusters: allClusters.length,
    clusters: allClusters
  });

  const vocabList = Array.from(killerMap.values())
    .sort((a, b) => (b.count - a.count) || a.word.localeCompare(b.word))
    .slice(0, 500);
  manifest.killerVocabCount = vocabList.length;
  bank.writeJsonWithBrotli(path.join(OUT_DIR, 'vocab_killer.json'), {
    totalWords: vocabList.length,
    words: vocabList
  });
  bank.writeJsonWithBrotli(manifestPath, manifest);

  console.log(JSON.stringify({
    addedCount: added.length,
    added,
    skippedCount: skipped.length,
    skipped,
    newTotals: {
      totalExams: manifest.totalExams,
      mockExamsCount: manifest.mockExamsCount,
      drillSourceExamsCount: manifest.drillSourceExamsCount,
      totalQuestions: manifest.totalQuestions,
      paraphrasePairsCount: allParas.length,
      wordChoiceClustersCount: allClusters.length
    }
  }, null, 2));
}

main().catch(err => {
  console.error('[import-thpt-html-batch] FATAL:', err);
  process.exit(1);
});
