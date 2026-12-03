const fs = require('fs');
const path = require('path');
const http = require('http');
const crypto = require('crypto');
const { execFileSync } = require('child_process');
const { PDFParse } = require(path.join(__dirname, '..', 'node_modules', 'pdf-parse'));
const puppeteer = require(path.join(__dirname, '..', 'node_modules', 'puppeteer-core'));
const bank = require('./build-thpt-bank.js');

const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'data', 'thpt');
const ZIP_A = 'C:\\Users\\Admin\\Downloads\\ngữ pháp\\Đề bài-20261203T081914Z-1-001.zip';
const ZIP_B = 'C:\\Users\\Admin\\Downloads\\ngữ pháp\\Lời giải-20261203T100034Z-1-001.zip';
const CACHE_ROOT = path.join(process.env.TEMP || 'C:\\Temp', 'stage4_ocr_cache');
const EDGE_EXE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const PY_EXE = 'C:\\Users\\Admin\\AppData\\Local\\Programs\\Python\\Python312\\python.exe';

function extractZipsToWorkDir(workDir) {
  fs.mkdirSync(workDir, { recursive: true });
  const psScript = `
Add-Type -AssemblyName System.IO.Compression.FileSystem
$zA = [System.IO.Compression.ZipFile]::OpenRead('${ZIP_A}')
$zB = [System.IO.Compression.ZipFile]::OpenRead('${ZIP_B}')
foreach ($e in $zA.Entries) {
  if ($e.Name -match '(?:\\[GV\\]\\s*)?ĐỀ\\s*(\\d{2})\\s*-\\s*A\\.') {
    $id = $matches[1]
    $dst = Join-Path '${workDir}' ("A_" + $id + ".pdf")
    if (-not (Test-Path $dst)) { [System.IO.Compression.ZipFileExtensions]::ExtractToFile($e, $dst, $true) }
  }
}
foreach ($e in $zB.Entries) {
  if ($e.Name -match '(?:\\[GV\\]\\s*)?ĐỀ\\s*(\\d{2})\\s*-\\s*B\\.' -and $e.Name -notmatch '\\(1\\)\\.pdf$') {
    $id = $matches[1]
    $dst = Join-Path '${workDir}' ("B_" + $id + ".pdf")
    if (-not (Test-Path $dst)) { [System.IO.Compression.ZipFileExtensions]::ExtractToFile($e, $dst, $true) }
  }
}
$zA.Dispose(); $zB.Dispose()
`;
  execFileSync('powershell.exe', ['-NoProfile', '-Command', psScript], { stdio: 'inherit' });
}

function detectSolutionEndPagePy(bPagesDir) {
  const pyCode = `
import os, glob
from PIL import Image
pdir = r'''${bPagesDir}'''
files = sorted(glob.glob(os.path.join(pdir, '*.png')))
stats = []
for f in files:
    im = Image.open(f).convert('RGB')
    crop = im.crop((60, 75, 740, 200))
    orange = sum(1 for r,g,b in crop.getdata() if r > 180 and 60 < g < 160 and b < 70)
    full = im.crop((60, 60, 350, 1050))
    reds = sum(1 for r,g,b in full.getdata() if r > 165 and g < 75 and b < 95)
    stats.append((f, orange, reds))
cutoff = len(files)
for idx in range(len(stats) - 3):
    if stats[idx][1] > 600 and all(stats[idx+k][1] > 600 and stats[idx+k][2] < 40 for k in (1,2,3)):
        cutoff = idx
        break
print(cutoff)
`;
  const out = execFileSync(PY_EXE, ['-c', pyCode], { encoding: 'utf8' }).trim();
  const n = Number(out);
  return Number.isFinite(n) && n >= 8 ? n : Math.min(24, fs.readdirSync(bPagesDir).length);
}

async function dumpPdfPagesWorker(pdfPath, outDir, maxPages = 32) {
  fs.mkdirSync(outDir, { recursive: true });
  for (const f of fs.readdirSync(outDir)) {
    if (f.endsWith('.png')) fs.unlinkSync(path.join(outDir, f));
  }
  const buf = fs.readFileSync(pdfPath);
  const probe = new PDFParse({ data: buf });
  const info = await probe.getInfo();
  await probe.destroy();
  const last = Math.min(maxPages, Number(info.total) || maxPages);
  const files = [];
  for (let start = 1; start <= last; start += 4) {
    const end = Math.min(last, start + 3);
    const parser = new PDFParse({ data: buf });
    const imgs = await parser.getImage({ first: start, last: end });
    await parser.destroy();
    for (const pg of imgs.pages) {
      if (pg.images?.[0]?.data) {
        const name = `p${String(pg.pageNumber).padStart(2, '0')}.png`;
        fs.writeFileSync(path.join(outDir, name), pg.images[0].data);
        files.push(name);
      }
    }
  }
  fs.writeFileSync(path.join(outDir, '.done'), String(files.length));
}

async function dumpPdfPages(pdfPath, outDir, maxPages = 32) {
  fs.mkdirSync(outDir, { recursive: true });
  const doneFlag = path.join(outDir, '.done');
  if (fs.existsSync(doneFlag)) {
    return fs.readdirSync(outDir).filter(f => f.endsWith('.png')).sort();
  }
  // Isolate @napi-rs/canvas Skia allocations in a short-lived child process per PDF
  execFileSync(process.execPath, [__filename, '--dump-one', pdfPath, outDir, String(maxPages)], { stdio: 'inherit' });
  return fs.readdirSync(outDir).filter(f => f.endsWith('.png')).sort();
}

function cleanTesseractEn(raw) {
  return String(raw || '')
    .replace(/\r\n/g, '\n')
    .replace(/\n\s*\d{1,2}\s*\n/g, '\n')
    .replace(/\[[I1l]{3}\]/g, '[III]')
    .replace(/\[[I1l]{2}\]/g, '[II]')
    .replace(/\[[I1l][Vv]\]/g, '[IV]')
    .replace(/\[[I1l]\]/g, '[I]')
    .replace(/[_—–~|]+\s*([A-D]\s*[.)])/g, ' $1')
    .replace(/\b(?:Cc|CC)\.\s+/g, 'C. ')
    .replace(/(?<=B\.[^\n]{1,140}\s)c\.(?=\s)/g, 'C.')
    .replace(/(^|\n)\s*c\.(\s+[^\n]*(?:\n(?!(?:\s*[A-D]\.|Question\s+\d))[^\n]*){0,3}(?:\n\s*\d{1,2}\s*\n|\n)+D\.)/g, '$1C.$2')
    .replace(/\b([A-D])\.{2,}(?=\s)/g, '$1.')
    .replace(/([A-D])\.(?=[a-zA-Z\[("'])/g, '$1. ')
    .replace(/\s([B-D]),\s+(?!C\s+or\s+D)(?=[a-zA-Z\[("'])/g, ' $1. ')
    .replace(/(letter\s+A)[.,;]?\s*(B)[.,;]?\s*(C)/gi, '$1, $2, $3')
    .replace(/(Mark\s+the\s+letter\s+A,\s*B,\s*C)(?:\s+or\s+D)?/gi, '$1 or D')
    .replace(/([A-D])\.([a-f]\s*[-–])/g, '$1. $2')
    .replace(/([a-f]\.\s+)\|(?=\s)/gi, '$1I')
    .replace(/(^|\s)\|(?=\s+(?:have|had|was|am|think|believe|would|will|did|do|can|could|should|must|might|may|really|also|know|want|need|hope|just|don't|didn't|haven't|can't|feel|notice|saw|went|used|love|like|agree|heard)\b)/g, '$1I')
    .replace(/\bAl(?=\s+(?:systems?|tools?|research|ethics|development|recruitment|models?|applications?|technologies?|solutions?|generated|driven|powered|assisted|based|can|will|is|has|may|should|and|or)\b)/g, 'AI')
    .replace(/\b(in|for|of|with|on|about|ensure|advanced|modern|generative)\s+Al\b/g, '$1 AI')
    .replace(/\((\d{1,2})\)\s*(?!_{2,})(?=[A-Za-z.,;:'"?!—-])/g, '($1) ______ ')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function parseSolutionB(raw) {
  const txt = String(raw || '')
    .replace(/\r\n/g, '\n')
    .replace(/((?:^|\n)\s*Question\s+)5[ŠS](\s*[.:,;-]?\s*[A-D]\b)/gi, '$15$2')
    .replace(/((?:^|\n)\s*Question\s+\d*)[ŠS](\s*[.:,;-]?\s*[A-D]\b)/gi, '$15$2');
  const keys = {};
  const expls = {};
  const re = /(?:^|\n)\s*Question\s+([1-9]|[1-3]\d|40)\s*[.:,;-]?\s*([A-D])\b([^\n]*)/gi;
  const hits = [];
  let m;
  while ((m = re.exec(txt)) !== null) {
    hits.push({ num: Number(m[1]), ans: m[2].toUpperCase(), idx: m.index, bodyStart: m.index + m[0].length });
  }
  for (let i = 0; i < hits.length; i++) {
    const h = hits[i];
    if (!keys[h.num]) keys[h.num] = h.ans;
    const endIdx = i + 1 < hits.length ? hits[i + 1].idx : txt.length;
    let slice = txt.slice(h.bodyStart, endIdx);
    const stopIdx = slice.search(/\n\s*(?:Read\s+the\s+following|Mark\s+the\s+letter|Ti[ếê]ng\s+Anh\s*\||[^\n]*\|[^\n]*)/i);
    if (stopIdx > 0) slice = slice.slice(0, stopIdx);
    const cleaned = slice.replace(/\n\s*\d{1,2}\s*\n/g, '\n').replace(/\s+/g, ' ').trim();
    if (cleaned.length >= 15 && (!expls[h.num] || cleaned.length > expls[h.num].length)) {
      expls[h.num] = cleaned.slice(0, 750);
    }
  }

  const viBlocks = [];
  let curVi = [];
  for (const line of txt.split('\n')) {
    if (line.includes('|')) {
      const right = line.split('|').slice(1).join(' ').replace(/khai giảng/gi, 'tựu trường').trim();
      if (right && !/Ti[ếê]ng\s+Vi[ệê]t/i.test(right) && !/^Question\s+\d+\s*[–-]/i.test(right)) {
        curVi.push(right);
      }
    } else if (/^\s*(?:Read\s+the\s+following|Mark\s+the\s+letter)/i.test(line)) {
      if (curVi.length >= 4) viBlocks.push(curVi.join(' ').replace(/\s+/g, ' ').trim());
      curVi = [];
    }
  }
  if (curVi.length >= 4) viBlocks.push(curVi.join(' ').replace(/\s+/g, ' ').trim());
  for (const k of Object.keys(expls)) {
    expls[k] = expls[k].replace(/khai giảng/gi, 'tựu trường');
  }
  return { keys, expls, viBlocks };
}

function sanitizeOptionStr(opt) {
  return bank.stripWatermarks(String(opt || ''))
    .replace(/^(?:[-–—]{2,}\s*HẾT[\s\S]*|[-–—]{2,}\s*THE END[\s\S]*)$/i, '')
    .replace(/\s+(?:[-–—]{2,}\s*HẾT|[-–—]{2,}\s*THE END|Trang\s+\d+\/\d+)[\s\S]*$/i, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 340);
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

async function runOcrPass(examIds, workDir, cacheDir, pagesRoot) {
  const pendingA = examIds.filter(id => {
    const cf = path.join(cacheDir, `de${id}.json`);
    if (!fs.existsSync(cf)) return true;
    const d = JSON.parse(fs.readFileSync(cf, 'utf8'));
    return !d.rawA;
  });
  const pendingB = examIds.filter(id => {
    const cf = path.join(cacheDir, `de${id}.json`);
    if (!fs.existsSync(cf)) return true;
    const d = JSON.parse(fs.readFileSync(cf, 'utf8'));
    return !d.rawB;
  });

  if (!pendingA.length && !pendingB.length) {
    console.log('[OCR] All requested exams already cached.');
    return;
  }

  // Dump needed PDF pages up front
  const aJobs = {};
  for (const id of pendingA) {
    const aDir = path.join(pagesRoot, `A_${id}`);
    aJobs[id] = await dumpPdfPages(path.join(workDir, `A_${id}.pdf`), aDir, 12);
  }
  const bJobs = {};
  for (const id of pendingB) {
    const bDir = path.join(pagesRoot, `B_${id}`);
    const allB = await dumpPdfPages(path.join(workDir, `B_${id}.pdf`), bDir, 32);
    const cutoff = detectSolutionEndPagePy(bDir);
    bJobs[id] = allB.slice(0, cutoff);
    console.log(`[PREP] B_${id}: using ${bJobs[id].length}/${allB.length} solution pages`);
  }

  const srv = http.createServer((req, res) => {
    const u = req.url.split('?')[0];
    if (u === '/__ocr_harness.html') {
      res.setHeader('Content-Type', 'text/html');
      res.end('<!doctype html><script src="/js/tesseract.min.js"></script>');
      return;
    }
    let fp = path.join(ROOT, u.slice(1));
    if (u.startsWith('/__pages/')) fp = path.join(pagesRoot, u.slice(9));
    if (!fs.existsSync(fp)) { res.statusCode = 404; res.end(); return; }
    if (fp.endsWith('.js')) res.setHeader('Content-Type', 'application/javascript');
    else if (fp.endsWith('.wasm')) res.setHeader('Content-Type', 'application/wasm');
    else if (fp.endsWith('.png')) res.setHeader('Content-Type', 'image/png');
    res.end(fs.readFileSync(fp));
  });
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const port = srv.address().port;
  const browser = await puppeteer.launch({ executablePath: EDGE_EXE, headless: 'new' });

  try {
    const page = await browser.newPage();
    await page.goto(`http://127.0.0.1:${port}/__ocr_harness.html`);

    const runScheduler = async (langs, tasks, scale) => {
      await page.evaluate(async (lStr) => {
        window.__sched = Tesseract.createScheduler();
        const workers = await Promise.all([1, 2, 3].map(() => Tesseract.createWorker(lStr, 1, {
          workerPath: '/js/tesseract-dist/worker.min.js',
          corePath: '/js/tesseract-dist/tesseract-core.wasm.js',
          langPath: '/data/ocr_lang',
          workerBlobURL: false
        })));
        workers.forEach(w => window.__sched.addWorker(w));
      }, langs);

      for (const task of tasks) {
        const t0 = Date.now();
        const texts = await page.evaluate(async (urls, sc) => {
          async function upscale(url, s) {
            const img = new Image();
            img.src = url;
            await new Promise((ok, err) => { img.onload = ok; img.onerror = err; });
            const c = document.createElement('canvas');
            c.width = Math.round(img.width * s);
            c.height = Math.round(img.height * s);
            const ctx = c.getContext('2d');
            ctx.fillStyle = '#fff';
            ctx.fillRect(0, 0, c.width, c.height);
            ctx.imageSmoothingEnabled = true;
            ctx.imageSmoothingQuality = 'high';
            ctx.drawImage(img, 0, 0, c.width, c.height);
            return c;
          }
          return Promise.all(urls.map(async u => (await window.__sched.addJob('recognize', await upscale(u, sc))).data.text));
        }, task.urls, scale);

        const cf = path.join(cacheDir, `de${task.id}.json`);
        const cur = fs.existsSync(cf) ? JSON.parse(fs.readFileSync(cf, 'utf8')) : { id: task.id };
        cur[task.field] = texts.join('\n');
        fs.writeFileSync(cf, JSON.stringify(cur, null, 2));
        console.log(`[OCR ${task.field}] DE ${task.id}: ${task.urls.length} pages in ${Math.round((Date.now() - t0) / 1000)}s`);
      }

      await page.evaluate(async () => {
        if (window.__sched) { await window.__sched.terminate(); window.__sched = null; }
      });
    };

    if (pendingA.length) {
      await runScheduler('eng', pendingA.map(id => ({
        id,
        field: 'rawA',
        urls: aJobs[id].map(f => `/__pages/A_${id}/${f}`)
      })), 2);
    }

    if (pendingB.length) {
      await runScheduler(['eng', 'vie'], pendingB.map(id => ({
        id,
        field: 'rawB',
        urls: bJobs[id].map(f => `/__pages/B_${id}/${f}`)
      })), 1.6);
    }
  } finally {
    await browser.close();
    srv.close();
  }
}

async function main() {
  const onlyArg = process.argv.find(a => a.startsWith('--only='));
  const commitMode = process.argv.includes('--commit');
  const workDir = path.join(CACHE_ROOT, 'pdfs');
  const pagesRoot = path.join(CACHE_ROOT, 'pages');
  fs.mkdirSync(CACHE_ROOT, { recursive: true });
  extractZipsToWorkDir(workDir);

  let examIds = [];
  for (let i = 1; i <= 30; i++) {
    const id = String(i).padStart(2, '0');
    if (fs.existsSync(path.join(workDir, `A_${id}.pdf`)) && fs.existsSync(path.join(workDir, `B_${id}.pdf`))) {
      examIds.push(id);
    }
  }
  if (onlyArg) {
    const wanted = new Set(onlyArg.slice(7).split(',').map(s => s.trim().padStart(2, '0')));
    examIds = examIds.filter(id => wanted.has(id));
  }
  console.log(`Target paired exams (${examIds.length}):`, examIds.join(','));

  await runOcrPass(examIds, workDir, CACHE_ROOT, pagesRoot);

  // Parse & validate extracted exams
  const parsedExams = [];
  const failed = [];
  for (const id of examIds) {
    const cf = path.join(CACHE_ROOT, `de${id}.json`);
    const cached = JSON.parse(fs.readFileSync(cf, 'utf8'));
    const cleanA = cleanTesseractEn(cached.rawA);
    const solB = parseSolutionB(cached.rawB);
    const res = bank.parseQuestionsAndSections(cleanA, solB.keys);
    if (!res.ok) {
      failed.push({ id, reason: res.reason, bKeyCount: Object.keys(solB.keys).length });
      continue;
    }
    const dist = [0, 0, 0, 0];
    res.parsedQuestions.forEach(q => dist[q.answerIndex]++);
    if (Math.max(...dist) >= 20 || Math.min(...dist) <= 1) {
      failed.push({ id, reason: `skewed_dist_${dist.join('-')}` });
      continue;
    }
    parsedExams.push({ id, res, solB });
  }

  console.log('Parse summary -> OK:', parsedExams.length, 'Failed:', failed.length, failed);
  if (!commitMode) return;

  const manifestPath = path.join(OUT_DIR, 'manifest.json');
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  // Idempotent cleanup of prior Stage 4 B2-C2 batch (seq >= 60 & sourceLabel 'bo_nang_cao_b2c2')
  manifest.exams = (manifest.exams || []).filter(entry => {
    const exPath = path.join(OUT_DIR, entry.file);
    const seq = Number((entry.examId.match(/-(\d+)$/) || [0, 0])[1]);
    if (seq >= 60) {
      if (fs.existsSync(exPath)) fs.unlinkSync(exPath);
      if (fs.existsSync(`${exPath}.br`)) fs.unlinkSync(`${exPath}.br`);
      return false;
    }
    return true;
  });

  const seenFps = new Set();
  for (const entry of manifest.exams) {
    const ex = JSON.parse(fs.readFileSync(path.join(OUT_DIR, entry.file), 'utf8'));
    if (ex.fingerprint) seenFps.add(ex.fingerprint);
  }

  const repoGloss = bank.loadRepoB2C2Gloss();
  const existingPara = JSON.parse(fs.readFileSync(path.join(OUT_DIR, 'paraphrase_map.json'), 'utf8'));
  const existingClusters = JSON.parse(fs.readFileSync(path.join(OUT_DIR, 'word_choice_clusters.json'), 'utf8'));
  const baseParas = (existingPara.pairs || []).filter(p => Number((String(p.examId || '').match(/-(\d+)$/) || [0, 0])[1]) < 60);
  const baseClusters = (existingClusters.clusters || []).filter(c => Number((String(c.examId || '').match(/-(\d+)$/) || [0, 0])[1]) < 60);
  const paraSet = new Set(baseParas.map(p => `${p.passageTerm}|${p.questionTerm}|${p.relation}`));
  const allParas = [...baseParas];
  const clusterSet = new Set(baseClusters.map(c => c.clusterId));
  const allClusters = [...baseClusters];

  let nextSeqNum = manifest.exams.length + 1;
  const added = [];
  const skippedCommit = [];

  for (const { id, res, solB } of parsedExams) {
    const fp = computeCanonicalFp(res.sections);
    if (seenFps.has(fp)) {
      skippedCommit.push({ id, reason: 'duplicate_passage' });
      continue;
    }
    seenFps.add(fp);

    const examId = `thpt-2026-${String(nextSeqNum).padStart(2, '0')}`;
    nextSeqNum++;
    const cleanTitle = `Bộ Đề Thi Nâng Cao B2–C2 THPT 2026 — Đề Thi Thử Số ${id}`;

    // Map bilingual blocks cleanly onto passage-bearing sections in reading order
    const viBlocks = Array.isArray(solB.viBlocks) ? [...solB.viBlocks] : [];
    const expectedNonArr = res.sections.filter(s => s.questionType !== 'arrangement').length;
    let viCursor = 0;

    const sectionsClean = res.sections.map((sec, sIdx) => {
      let passageVi = '';
      if (sec.questionType !== 'arrangement') {
        if (viBlocks.length >= res.sections.length && viBlocks[sIdx]) {
          passageVi = viBlocks[sIdx];
        } else if (viBlocks.length === expectedNonArr && viBlocks[viCursor]) {
          passageVi = viBlocks[viCursor++];
        }
      }
      return {
        sectionId: `s${sIdx + 1}-${sec.questionType}`,
        questionType: sec.questionType,
        questionRange: sec.questionRange,
        instruction: bank.stripWatermarks(sec.instruction).replace(/\s+/g, ' ').trim(),
        passageText: bank.stripWatermarks(sec.passageText).trim(),
        ...(passageVi ? { passageVi } : {}),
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
          const bExpl = solB.expls[q.num];
          const finalExpl = (bExpl && bExpl.length >= 25) ? bExpl : ped.explanationVi;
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
      };
    });

    const newExam = {
      examId,
      title: cleanTitle,
      year: 2026,
      sourceType: 'bo_minh_hoa',
      pool: 'mock',
      difficultyBand: 'hard',
      durationMinutes: 50,
      totalQuestions: 40,
      fingerprint: fp,
      sections: sectionsClean
    };

    bank.writeJsonWithBrotli(path.join(OUT_DIR, 'exams', `${examId}.json`), newExam);
    manifest.exams.push({
      examId,
      title: cleanTitle,
      year: 2026,
      sourceType: 'bo_minh_hoa',
      pool: 'mock',
      difficultyBand: 'hard',
      durationMinutes: 50,
      totalQuestions: 40,
      sectionTypes: sectionsClean.map(s => s.questionType),
      file: `exams/${examId}.json`
    });
    added.push({
      examId,
      srcDe: id,
      explCount: sectionsClean.flatMap(s => s.questions).filter(q => solB.expls[q.num]).length,
      viSections: sectionsClean.filter(s => !!s.passageVi).length
    });
  }

  manifest.generatedAt = new Date().toISOString();
  manifest.totalExams = manifest.exams.length;
  manifest.mockExamsCount = manifest.exams.filter(e => e.pool === 'mock').length;
  manifest.drillSourceExamsCount = manifest.exams.filter(e => e.pool === 'drill').length;
  manifest.totalQuestions = manifest.totalExams * 40;
  manifest.paraphrasePairsCount = allParas.length;
  manifest.wordChoiceClustersCount = allClusters.length;

  bank.writeJsonWithBrotli(path.join(OUT_DIR, 'paraphrase_map.json'), { totalPairs: allParas.length, pairs: allParas });
  bank.writeJsonWithBrotli(path.join(OUT_DIR, 'word_choice_clusters.json'), { totalClusters: allClusters.length, clusters: allClusters });
  bank.writeJsonWithBrotli(manifestPath, manifest);

  console.log(JSON.stringify({
    addedCount: added.length,
    skippedCommit,
    totalExams: manifest.totalExams,
    mockExamsCount: manifest.mockExamsCount,
    totalQuestions: manifest.totalQuestions
  }, null, 2));
}

if (process.argv[2] === '--dump-one') {
  dumpPdfPagesWorker(process.argv[3], process.argv[4], Number(process.argv[5]) || 32).catch(err => {
    console.error('[dump-one] FATAL:', err);
    process.exit(1);
  });
} else {
  main().catch(err => {
    console.error('[import-thpt-stage4-b2c2] FATAL:', err);
    process.exit(1);
  });
}
