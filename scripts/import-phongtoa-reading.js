const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { PDFParse } = require(path.join(__dirname, '..', 'node_modules', 'pdf-parse'));
const bank = require('./build-thpt-bank.js');

const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'data', 'thpt');
const DEFAULT_PDF_PATH = 'C:/Users/Admin/Downloads/ngữ pháp/PHONG TỎA ĐỌC HIỂU - ĐỌC ĐIỀN - MAPSTUDY.pdf';

function stripBookNoise(txt) {
  return bank.stripWatermarks(String(txt || ''))
    .replace(/\n*--\s*\d+\s+of\s+\d+\s*--\n*/g, '\n')
    .replace(/HỌC TI\s*ẾNG ANH TH\s*ẦY NGHĨA LUY\s*ỆN THI 10, 11, 12/gi, '')
    .replace(/PHONG TO\s*Ả TỪ VỰNG\s*[–-]\s*ĐỌC HI\s*ỂU/gi, '')
    .replace(/(?:^|\n)\s*TOPIC\s+\d+\s*\n[^\n]{1,60}/gi, '')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function computeUnitFp(passageText) {
  const norm = String(passageText || '')
    .toLowerCase()
    .replace(/\(\d+\)/g, ' ')
    .replace(/[^a-z\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .split(' ')
    .filter(w => w.length >= 4)
    .slice(0, 24)
    .join(' ');
  return crypto.createHash('sha1').update(norm || String(Math.random())).digest('hex').slice(0, 12);
}

function parseDetailedSolutions(solText) {
  const keysGrid = {};
  for (const m of solText.slice(0, 700).matchAll(/\b(\d{1,2})\s*[–-]\s*([A-D])\b/g)) {
    keysGrid[Number(m[1])] = m[2].toUpperCase();
  }

  // Extract optional full passage translation ("Dịch bài đọc: ...")
  let passageVi = '';
  const dichMatch = solText.match(/Dịch bài đọc\s*:\s*([\s\S]*?)(?=(?:\n\s*(?:\d{1,2}\s*[–-]\s*[A-D]|Câu\s+Đáp án|Exercise\s+\d+|Read the following)|$))/i);
  if (dichMatch) {
    passageVi = dichMatch[1].replace(/\s+/g, ' ').trim();
  }

  const solStartTbl = solText.search(/(?:Câu\s+Đáp án\s+Lời giải chi tiết|\n\s*1\s+[A-D]\s+)/i);
  const tblBody = solStartTbl >= 0 ? solText.slice(solStartTbl) : solText;
  const itemBlocks = tblBody.split(/(?=(?:^|\n)\s*(?:[1-9]|[1-3]\d|40)\s+[A-D]\s+(?:Dạng câu hỏi|Giải thích|Thông tin|Từ bài|Theo|Từ\s|Câu))/i);

  const detailByNum = {};
  for (const blk of itemBlocks) {
    const hm = blk.match(/^\s*([1-9]|[1-3]\d|40)\s+([A-D])\s+([\s\S]*)$/i);
    if (!hm) continue;
    const qNum = Number(hm[1]);
    const colAns = hm[2].toUpperCase();
    const rest = hm[3];

    const gtIdx = rest.search(/Giải thích\s*:/i);
    const infoMatch = rest.match(/Thông tin(?:\s+ở\s+đoạn)?\s*:\s*([\s\S]*?)(?=(?:➢\s*Chọn|Dịch nghĩa\s*:|\n\s*\d+\s+[A-D]\s|$))/i);
    const dichQMatch = rest.match(/Dịch nghĩa\s*:\s*([\s\S]*?)(?=(?:➢\s*Chọn|\n\s*(?:Dạng câu hỏi|\d+\s+[A-D]\s)|$))/i);
    const chonMatch = rest.match(/➢\s*Chọn\s+([A-D])/i);

    let expl = '';
    if (gtIdx >= 0) {
      expl = rest.slice(gtIdx).replace(/➢\s*Chọn\s+[A-D]/gi, '').replace(/\s+/g, ' ').trim();
    } else if (dichQMatch) {
      expl = `Dịch nghĩa: ${dichQMatch[1].replace(/\s+/g, ' ').trim()}`;
    }

    let evQuote = '';
    if (infoMatch) {
      evQuote = infoMatch[1]
        .replace(/^["“‘\s]+|["”’\s]+$/g, '')
        .replace(/Dịch nghĩa\s*:[\s\S]*$/i, '')
        .replace(/\s+/g, ' ')
        .trim();
    }

    detailByNum[qNum] = {
      answerLetter: keysGrid[qNum] || (chonMatch ? chonMatch[1].toUpperCase() : colAns),
      expl: expl.slice(0, 720),
      evQuote: evQuote.slice(0, 320),
      dichQ: dichQMatch ? dichQMatch[1].replace(/\s+/g, ' ').trim().slice(0, 320) : ''
    };
  }

  return { keysGrid, detailByNum, passageVi };
}

function splitBlocksFromPdf(rawText) {
  const cleanRaw = stripBookNoise(rawText);
  const exStart = cleanRaw.search(/\n\s*EXERCISES\s*\n/i);
  const tailText = exStart >= 0 ? cleanRaw.slice(exStart) : cleanRaw;

  const rawSplits = tailText.split(/(?=(?:^|\n)\s*Exercise\s+\d+\b|\n\s*Read the following passage[^\n]*mark the letter A,\s*B,\s*C)/gi);
  const blocks = [];
  for (const piece of rawSplits) {
    const trimmed = piece.trim();
    if (!trimmed) continue;
    if (/^Exercise\s+\d+\s*$/i.test(trimmed)) {
      blocks.push(piece);
    } else if (blocks.length && /^Exercise\s+\d+\s*$/i.test(blocks[blocks.length - 1].trim()) && /^Read the following/i.test(trimmed)) {
      blocks[blocks.length - 1] += '\n' + piece;
    } else {
      blocks.push(piece);
    }
  }
  return blocks;
}

function parsePassageBlock(blk, unitIndex, repoGloss) {
  const solBoundary = blk.search(/\n\s*(?:\d{1,2}\s*[–-]\s*[A-D]\b|Câu\s+Đáp án\s+Lời giải chi tiết|Dịch bài đọc\s*:)/i);
  if (solBoundary < 180) return null;

  const body = blk.slice(0, solBoundary);
  const sol = blk.slice(solBoundary);
  const qMatches = [...body.matchAll(/(?:^|\n)\s*Question\s+(\d+)\s*[:.]?\s*/gi)];
  if (qMatches.length < 5 || qMatches.length > 12) return null;

  const firstQIdx = qMatches[0].index;
  let headRaw = body.slice(0, firstQIdx).trim();
  // Extract instruction if present
  let instruction = 'Read the following passage and mark the letter A, B, C, or D to indicate the best answer to each question.';
  const instrMatch = headRaw.match(/(Read the following passage[\s\S]{0,220}?(?:numbered blanks|following questions|answer sheet\.?))/i);
  if (instrMatch) {
    instruction = instrMatch[1].replace(/\s+/g, ' ').trim();
    headRaw = headRaw.slice(headRaw.indexOf(instrMatch[1]) + instrMatch[1].length).trim();
  }
  let passageText = headRaw.replace(/^Exercise\s+\d+\s*\n*/i, '').trim();
  if (passageText.length < 180) return null;

  const { keysGrid, detailByNum, passageVi } = parseDetailedSolutions(sol);
  const parsedQs = [];

  for (let i = 0; i < qMatches.length; i++) {
    const cur = qMatches[i];
    const origNum = Number(cur[1]);
    const endIdx = i < qMatches.length - 1 ? qMatches[i + 1].index : body.length;
    const rawSlice = body.slice(cur.index + cur[0].length, endIdx);
    const split = bank.splitOptionsFromBlock(rawSlice);
    if (!split || split.opts.length !== 4) return null;

    const cleanOpts = split.opts.map(o =>
      stripBookNoise(o)
        .replace(/\s+(?:TOPIC\s+\d+|Exercise\s+\d+)[\s\S]*$/i, '')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, 340)
    );
    if (cleanOpts.some(o => !o || o.length > 340)) return null;

    const det = detailByNum[origNum] || {};
    const ansLetter = keysGrid[origNum] || det.answerLetter;
    if (!ansLetter || !['A', 'B', 'C', 'D'].includes(ansLetter)) return null;

    const stem = rawSlice.slice(0, split.firstOptIndex).replace(/\s+/g, ' ').trim();
    parsedQs.push({
      origNum,
      num: i + 1,
      stem,
      options: cleanOpts,
      answerIndex: ['A', 'B', 'C', 'D'].indexOf(ansLetter),
      det
    });
  }

  // Classify passage type cleanly for THPT 2025+ stages
  const hasBlanks = /\(\d{1,2}\)\s*[_…]{2,}/.test(passageText);
  if (hasBlanks) {
    // Normalize non-1-based blank markers (e.g. (34)..(38) -> (1)..(5)) so split-screen blank jumps work cleanly
    parsedQs.forEach(q => {
      if (q.origNum !== q.num) {
        passageText = passageText.replace(new RegExp(`\\(${q.origNum}\\)(\\s*[_…]{2,})`, 'g'), `(${q.num})$1`);
      }
    });
  }

  const avgOptWords = parsedQs.reduce((s, q) => s + q.options[0].split(/\s+/).length, 0) / parsedQs.length;
  let questionType = 'reading_8';
  if (hasBlanks) {
    questionType = (parsedQs.length === 5 && avgOptWords >= 5) ? 'information_filling' : 'leaflet_cloze';
  } else if (parsedQs.length >= 9 || /\[I\]|\[II\]|\[III\]|\[IV\]/.test(passageText)) {
    questionType = 'reading_10';
  }

  const newParas = [];
  const newMicroDrills = [];

  const finalQuestions = parsedQs.map(q => {
    const subSkill = bank.classifyQuestionSubSkill({ stem: q.stem, options: q.options }, questionType);
    let evQuote = q.det.evQuote || '';
    if (!evQuote || evQuote.length < 10) {
      evQuote = bank.findEvidenceQuote(passageText, { num: q.num, stem: q.stem }, q.options[q.answerIndex], questionType, repoGloss._allLex);
    }
    if (!evQuote || evQuote.length < 10) {
      // Fallback: pick clean sentence from passage containing option keyword or longest sentence
      const sents = passageText.split(/(?<=[.!?])\s+/).filter(s => s.trim().length >= 16);
      evQuote = (sents[Math.min(q.num - 1, Math.max(0, sents.length - 1))] || passageText.slice(0, 140)).trim().slice(0, 240);
    }
    const ped = bank.analyzeQuestionPedagogy(
      { num: q.num, stem: q.stem, options: q.options, answerIndex: q.answerIndex },
      { questionType, passageText },
      subSkill,
      evQuote,
      repoGloss,
      `phongtoa_u${unitIndex}`
    );
    if (ped.paraphrasePairs.length) ped.paraphrasePairs.forEach(p => newParas.push(p));

    // Extract closest/opposite synonym paraphrase pair explicitly from Phong Toa stems
    const synMatch = q.stem.match(/(?:word|phrase)\s+[“"']([^”"']+)[”"'][\s\S]{0,60}(closest|opposite)\s+in\s+meaning/i);
    if (synMatch) {
      newParas.push({
        passageTerm: synMatch[1].trim(),
        questionTerm: q.options[q.answerIndex],
        relation: /opposite/i.test(synMatch[2]) ? 'antonym_trap' : 'synonym_paraphrase',
        examId: `phongtoa_u${unitIndex}`,
        questionNum: q.num
      });
    }

    // Extract single-sentence cloze context micro-drill when sentence has numbered blank
    if (hasBlanks) {
      const blankRx = new RegExp(`([^.!?\\n]*\\(${q.num}\\)\\s*[_…]{2,}[^.!?\\n]*[.!?]?)`);
      const bm = passageText.match(blankRx);
      if (bm && bm[1].trim().length >= 25 && bm[1].trim().length <= 260) {
        const cleanStem = bm[1].replace(/\(\d+\)\s*[_…]{2,}/, '_____').replace(/\s+/g, ' ').trim();
        newMicroDrills.push({
          drillId: `pt_md_${unitIndex}_q${q.num}`,
          stageTarget: questionType === 'information_filling' ? 5 : 6,
          subSkill,
          grammarSlug: 'word-formations-and-forms',
          stem: cleanStem,
          options: q.options,
          answerIndex: q.answerIndex,
          explanationVi: (q.det.expl && q.det.expl.length >= 20) ? q.det.expl : ped.explanationVi,
          distractorHints: ped.distractorHints
        });
      }
    }

    const explanationVi = (q.det.expl && q.det.expl.length >= 20) ? q.det.expl : ped.explanationVi;
    return {
      num: q.num,
      stem: q.stem,
      options: q.options,
      answerIndex: q.answerIndex,
      subSkill,
      evidenceQuote: evQuote,
      explanationVi,
      distractorHints: ped.distractorHints
    };
  });

  const hardWordHits = Object.keys(bank.HARD_VOCAB_GLOSS).filter(w =>
    new RegExp(`\\b${w}\\b`, 'i').test(passageText)
  ).length;
  const difficultyBand = (questionType === 'reading_10' || hardWordHits >= 4) ? 'hard' : 'medium';

  return {
    fp: computeUnitFp(passageText),
    unit: {
      unitId: `phongtoa_u${String(unitIndex).padStart(2, '0')}_${questionType}`,
      sourceExamId: 'phongtoa_reading_2025',
      sourceTitle: `Phong Tỏa Đọc Hiểu & Đọc Điền — Bài ${unitIndex}`,
      difficultyBand,
      questionType,
      instruction,
      passageText,
      ...(passageVi ? { passageVi } : {}),
      questions: finalQuestions
    },
    newParas,
    newMicroDrills
  };
}

async function main() {
  const pdfPathArg = process.argv.find(a => a.startsWith('--pdf='));
  const pdfPath = pdfPathArg ? path.resolve(pdfPathArg.slice(6)) : DEFAULT_PDF_PATH;
  const manifestPath = path.join(OUT_DIR, 'manifest.json');
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));

  // Track existing fingerprints across all 59 exams + base stage drills (strip prior phongtoa_u* for idempotency)
  const seenFps = new Set();
  for (const exEntry of manifest.exams) {
    const ex = JSON.parse(fs.readFileSync(path.join(OUT_DIR, exEntry.file), 'utf8'));
    if (ex.fingerprint) seenFps.add(ex.fingerprint);
  }

  const stageDrills = {};
  for (let st = 1; st <= 10; st++) {
    const rel = `drills/stage-${String(st).padStart(2, '0')}.json`;
    const d = JSON.parse(fs.readFileSync(path.join(OUT_DIR, rel), 'utf8'));
    d.units = (d.units || []).filter(u => !String(u.unitId || '').startsWith('phongtoa_u'));
    d.units.forEach(u => {
      seenFps.add(computeUnitFp(u.passageText));
    });
    stageDrills[st] = { rel, data: d };
  }

  const repoGloss = bank.loadRepoB2C2Gloss();
  const parser = new PDFParse({ data: fs.readFileSync(pdfPath) });
  const rawTxt = (await parser.getText()).text || '';
  await parser.destroy();

  const blocks = splitBlocksFromPdf(rawTxt);
  const extracted = [];
  const allNewParas = [];
  const allNewMicroDrills = [];
  let dupSkipped = 0;

  let seq = 1;
  for (const blk of blocks) {
    const res = parsePassageBlock(blk, seq, repoGloss);
    if (!res) continue;
    if (seenFps.has(res.fp)) {
      dupSkipped++;
      continue;
    }
    seenFps.add(res.fp);
    seq++;
    extracted.push(res.unit);
    res.newParas.forEach(p => allNewParas.push(p));
    res.newMicroDrills.forEach(md => allNewMicroDrills.push(md));
  }

  // Distribute cleanly across matching stages (primary_70) + spiral_review_30 into later stages
  const byType = {
    leaflet_cloze: extracted.filter(u => u.questionType === 'leaflet_cloze'),
    information_filling: extracted.filter(u => u.questionType === 'information_filling'),
    reading_8: extracted.filter(u => u.questionType === 'reading_8'),
    reading_10: extracted.filter(u => u.questionType === 'reading_10')
  };

  const assignTargets = [
    ...byType.leaflet_cloze.map((u, idx) => ({ stage: idx % 2 === 0 ? 2 : 6, u })),
    ...byType.information_filling.map((u, idx) => ({ stage: idx % 2 === 0 ? 5 : 4, u })),
    ...byType.reading_8.map((u, idx) => ({ stage: idx % 3 === 0 ? 9 : 7, u })),
    ...byType.reading_10.map((u, idx) => ({ stage: [8, 9, 10][idx % 3], u }))
  ];

  const addedPerStage = {};
  for (const { stage, u } of assignTargets) {
    stageDrills[stage].data.units.push({ ...u, spiralRole: 'primary_70' });
    addedPerStage[stage] = (addedPerStage[stage] || 0) + 1;
    // Also mirror select reading/cloze items into next stage spiral_review_30 pool for 70/30 variety
    if (stage < 10 && addedPerStage[stage] <= 2) {
      const nextSt = stage === 2 ? 4 : stage + 1;
      stageDrills[nextSt].data.units.push({
        ...u,
        unitId: `${u.unitId}_sp${nextSt}`,
        spiralRole: 'spiral_review_30'
      });
    }
  }

  for (let st = 1; st <= 10; st++) {
    const { rel, data } = stageDrills[st];
    data.unitCount = data.units.length;
    bank.writeJsonWithBrotli(path.join(OUT_DIR, rel), data);
    const mfDrill = manifest.drills.find(x => x.stageNum === st);
    if (mfDrill) mfDrill.unitCount = data.unitCount;
  }

  // Merge Paraphrase Map + Micro-Drills idempotently
  const existingPara = JSON.parse(fs.readFileSync(path.join(OUT_DIR, 'paraphrase_map.json'), 'utf8'));
  const baseParas = (existingPara.pairs || []).filter(p => !String(p.examId || '').startsWith('phongtoa_u'));
  const seenPara = new Set(baseParas.map(p => `${p.passageTerm}|${p.questionTerm}|${p.relation}`));
  for (const p of allNewParas) {
    const k = `${p.passageTerm}|${p.questionTerm}|${p.relation}`;
    if (!seenPara.has(k) && p.passageTerm && p.questionTerm) {
      seenPara.add(k);
      baseParas.push(p);
    }
  }
  bank.writeJsonWithBrotli(path.join(OUT_DIR, 'paraphrase_map.json'), {
    totalPairs: baseParas.length,
    pairs: baseParas
  });

  const existingMd = JSON.parse(fs.readFileSync(path.join(OUT_DIR, 'micro_drills.json'), 'utf8'));
  const baseMd = (existingMd.drills || []).filter(d => !String(d.drillId || '').startsWith('pt_md_'));
  const mergedMd = [...baseMd, ...allNewMicroDrills];
  bank.writeJsonWithBrotli(path.join(OUT_DIR, 'micro_drills.json'), {
    totalDrills: mergedMd.length,
    drills: mergedMd
  });

  manifest.generatedAt = new Date().toISOString();
  manifest.paraphrasePairsCount = baseParas.length;
  manifest.microDrillsCount = mergedMd.length;
  bank.writeJsonWithBrotli(manifestPath, manifest);

  console.log(JSON.stringify({
    extractedPassages: extracted.length,
    dupSkipped,
    totalNewQuestions: extracted.reduce((s, u) => s + u.questions.length, 0),
    withFullPassageVi: extracted.filter(u => !!u.passageVi).length,
    byType: Object.fromEntries(Object.entries(byType).map(([k, v]) => [k, v.length])),
    addedPerStage,
    paraphrasePairsCount: baseParas.length,
    microDrillsCount: mergedMd.length
  }, null, 2));
}

main().catch(err => {
  console.error('[import-phongtoa-reading] FATAL:', err);
  process.exit(1);
});
