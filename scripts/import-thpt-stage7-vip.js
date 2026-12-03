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
const ZIP_VIP = 'C:\\Users\\Admin\\Downloads\\ngữ pháp\\Lời giải-20261203T095910Z-1-001.zip';
const CACHE_ROOT = path.join(process.env.TEMP || 'C:\\Temp', 'stage7_vip_cache');
const EDGE_EXE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const PY_EXE = 'C:\\Users\\Admin\\AppData\\Local\\Programs\\Python\\Python312\\python.exe';

function extractVipZips(workDir) {
  fs.mkdirSync(workDir, { recursive: true });
  const psScript = `
Add-Type -AssemblyName System.IO.Compression.FileSystem
$z = [System.IO.Compression.ZipFile]::OpenRead('${ZIP_VIP}')
foreach ($e in $z.Entries) {
  if ($e.Name -match 'ĐỀ VIP (\\d+)') {
    $num = $matches[1].PadLeft(2, '0')
    $dst = Join-Path '${workDir}' ("VIP_" + $num + ".pdf")
    if (-not (Test-Path $dst)) { [System.IO.Compression.ZipFileExtensions]::ExtractToFile($e, $dst, $true) }
  }
}
$z.Dispose()
`;
  execFileSync('powershell.exe', ['-NoProfile', '-Command', psScript], { stdio: 'inherit' });
}

async function dumpVipPdfWorker(pdfPath, outDir) {
  fs.mkdirSync(outDir, { recursive: true });
  for (const f of fs.readdirSync(outDir)) {
    if (f.endsWith('.png')) fs.unlinkSync(path.join(outDir, f));
  }
  const buf = fs.readFileSync(pdfPath);
  const probe = new PDFParse({ data: buf });
  const info = await probe.getInfo();
  await probe.destroy();
  const total = Number(info.total) || 70;
  const files = [];
  for (let start = 1; start <= total; start += 4) {
    const end = Math.min(total, start + 3);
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

async function dumpVipPdf(pdfPath, outDir) {
  fs.mkdirSync(outDir, { recursive: true });
  const doneFlag = path.join(outDir, '.done');
  if (fs.existsSync(doneFlag)) {
    return fs.readdirSync(outDir).filter(f => f.endsWith('.png')).sort();
  }
  execFileSync(process.execPath, [__filename, '--dump-one', pdfPath, outDir], { stdio: 'inherit' });
  return fs.readdirSync(outDir).filter(f => f.endsWith('.png')).sort();
}

function classifyVipPagesPy(pagesDir) {
  const pyCode = `
import os, glob, json, numpy as np
from PIL import Image
pdir = r'''${pagesDir}'''
files = sorted(glob.glob(os.path.join(pdir, '*.png')))
sol_start = None
vocab_start = len(files)
exam_files = []
sol_files = []
for idx, f in enumerate(files):
    arr = np.asarray(Image.open(f).convert('RGB'))
    r, g, b = arr[:,:,0], arr[:,:,1], arr[:,:,2]
    yellow = int(np.sum((r>200) & (g>200) & (b<80)))
    cyan = int(np.sum((r<90) & (g>200) & (b>200)))
    top = arr[40:170, 40:760]
    red_hdr = int(np.sum((top[:,:,0]>175) & (top[:,:,1]<50) & (top[:,:,2]<50)))
    if sol_start is None and idx >= 6 and (yellow > 500 or red_hdr >= 3000):
        sol_start = idx
    if sol_start is None:
        exam_files.append(os.path.basename(f))
    else:
        if yellow == 0 and cyan == 0 and red_hdr > 12000:
            vocab_start = idx
            break
        dark = int(np.sum((r<140) & (g<140) & (b<140)))
        if yellow > 200 or cyan > 150 or (dark > 1000 and idx < len(files) - 2):
            sol_files.append(os.path.basename(f))
print(json.dumps({'examFiles': exam_files, 'solFiles': sol_files, 'total': len(files), 'solStart': sol_start, 'vocabStart': vocab_start}))
`;
  return JSON.parse(execFileSync(PY_EXE, ['-c', pyCode], { encoding: 'utf8' }).trim());
}

function cleanTesseractEn(raw) {
  return String(raw || '')
    .replace(/\r\n/g, '\n')
    .replace(/\n\s*\d{1,2}\s*\n/g, '\n')
    .replace(/\[[I1l]{3}\]/g, '[III]')
    .replace(/\[(?:[I1l]{2}|IT)\]/g, '[II]')
    .replace(/\[[I1l][Vv]\]/g, '[IV]')
    .replace(/\[[I1l]\]/g, '[I]')
    .replace(/(\bA\.\s+[^\n]+\s+B\.\s+[^\n]+\s+)D\.(\s+[^\n]+\s*\n+\s*D\.)/g, '$1C.$2')
    .replace(/[_—–~|]+\s*([A-D]\s*[.):])/g, ' $1')
    .replace(/\b(?:Cc|CC)\s*[.:]\s*/g, 'C. ')
    .replace(/(?<=B[.:][^\n]{1,140}\s)c\.(?=\s)/g, 'C.')
    .replace(/(^|\n)\s*c\.(\s+[^\n]*(?:\n(?!(?:\s*[A-D]\.|Question\s+\d))[^\n]*){0,3}(?:\n\s*\d{1,2}\s*\n|\n)+D\.)/g, '$1C.$2')
    .replace(/(Question\s+\d{1,2})\s*:\s*([A-D])\s*[.:]/gi, '$1. $2.')
    .replace(/\b([A-D])\s*:\s*(?=[a-zA-Z\[("'])/g, '$1. ')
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
    .replace(/https?:\/\/[^\s]+/gi, '')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function isSubseq(sub, full) {
  let i = 0;
  for (const ch of full) if (i < sub.length && ch === sub[i]) i++;
  return i === sub.length;
}

function parseVipSolutions(rawSol) {
  const txt = String(rawSol || '')
    .replace(/\r\n/g, '\n')
    .replace(/((?:^|\n)\s*)[€©]\s*([.:])/g, '$1C$2');
  const keys = {};
  const expls = {};
  const arrSeq = {};

  const candHits = [];
  const lineRe = /(?:^|\n)\s*Question\s+([^\n]+)/gi;
  let m;
  while ((m = lineRe.exec(txt)) !== null) {
    const rest = m[1].trim();
    const numM = rest.match(/^([1-9]|[1-3]\d|40)(?=\s*[:.]|\s*$)/);
    if (numM) {
      candHits.push({ num: Number(numM[1]), idx: m.index });
    } else if (/^(?:[§$&SsBZGgqT|lI]\s*[:.]|[A-D]\s*[.:]|An\s+B\.)/i.test(rest)) {
      candHits.push({ num: null, idx: m.index });
    }
  }

  // Keep only hits that contain solution content (excludes duplicate Q1..Q5 preambles before Giải Thích)
  const rawHits = candHits.filter((h, i) => {
    const end = i + 1 < candHits.length ? candHits[i + 1].idx : txt.length;
    return /(?:Giải\s*Th|Đ[ÚÙỦŨỤƯỨỪỬỮỰ]NG|DUNG|\bSAI\b)/i.test(txt.slice(h.idx, end));
  });

  // Repair OCR-corrupted numbers (e.g. §->5, $->8, 3->8) along strict monotonic 1..40 sequence
  const resolved = [];
  for (let i = 0; i < rawHits.length; i++) {
    let n = rawHits[i].num;
    let prev = null;
    for (let j = i - 1; j >= 0; j--) {
      if (resolved[j] != null) { prev = resolved[j]; break; }
    }
    let next = null;
    for (let j = i + 1; j < rawHits.length; j++) {
      if (rawHits[j].num != null && (prev == null || (rawHits[j].num > prev && rawHits[j].num - prev <= (j - i) + 2))) {
        next = rawHits[j].num;
        break;
      }
    }
    if (n === null || (prev != null && n <= prev) || (next != null && n >= next && prev != null && next - prev >= 2)) {
      if (prev != null && next != null && next > prev && next - prev <= 4) n = prev + 1;
      else if (prev != null && prev < 40 && next === null) n = prev + 1;
      else if (prev === null && next === 2) n = 1;
    }
    resolved.push(n);
  }

  const qHits = [];
  for (let i = 0; i < rawHits.length; i++) {
    if (resolved[i] >= 1 && resolved[i] <= 40) qHits.push({ num: resolved[i], idx: rawHits[i].idx });
  }

  const DUNG_MARK = /[–—~-]\s*(?:Đ[ÚÙỦŨỤƯỨỪỬỮỰ]|D[UÚÙỦŨỤƯỨỪỬỮỰ])NG(?=\s*[–—~-]|\s|$)/i;
  const SAI_MARK = /[–—~-]\s*SAI[T]?(?=\s*[–—~-]|\s|$)/i;

  for (let i = 0; i < qHits.length; i++) {
    const qn = qHits[i].num;
    const end = i + 1 < qHits.length ? qHits[i + 1].idx : txt.length;
    let block = txt.slice(qHits[i].idx, end);
    const trimEnd = block.search(/\n\s*(?:Tạm\s+dịch|Read\s+the\s+following|Mark\s+the\s+letter)/i);
    if (trimEnd > 0) block = block.slice(0, trimEnd);

    const cleanBlock = block
      .replace(/(?:^|\n)\s*Question\s+(?:[^\n]{1,6}:)?\s*([A-D])\s*[.:]\s*/i, '\n$1. ')
      .replace(/(?:^|\n)\s*Question\s+An\s+(?=B\s*[.:])/i, '\nA. ');

    const chunks = cleanBlock.split(/(?=(?:^|\n)\s*[A-D]\s*[.:]\s+)/).filter(c => /^\s*[A-D]\s*[.:]/i.test(c));
    const saiLetters = new Set();
    for (const ch of chunks) {
      const lm = ch.match(/^\s*([A-D])\s*[.:]\s*([\s\S]*)$/i);
      if (!lm) continue;
      const letter = lm[1].toUpperCase();
      const head = lm[2].slice(0, 420);
      if (DUNG_MARK.test(head) && !SAI_MARK.test(head.split(DUNG_MARK)[0])) {
        keys[qn] = letter;
        expls[qn] = lm[2].replace(/\s+/g, ' ').trim().slice(0, 750);
        break;
      }
      if (SAI_MARK.test(head)) saiLetters.add(letter);
    }

    if (!keys[qn] && saiLetters.size === 3) {
      const rem = ['A', 'B', 'C', 'D'].find(l => !saiLetters.has(l));
      if (rem) {
        keys[qn] = rem;
        const hitCh = chunks.find(c => new RegExp(`^\\s*${rem}\\s*[.:]`, 'i').test(c));
        if (hitCh) expls[qn] = hitCh.replace(/^\s*[A-D]\s*[.:]\s*/i, '').replace(/\s+/g, ' ').trim().slice(0, 750);
      }
    }

    if (!keys[qn]) {
      const gtIdx = block.search(/Giải\s*Th[iíìỉĩị]ch/i);
      const zone = gtIdx >= 0 ? block.slice(gtIdx) : block;
      const seq = [...zone.matchAll(/(?:^|\n)\s*([a-fđ])\s*[.:]\s+/gi)]
        .map(x => (x[1].toLowerCase() === 'đ' ? 'd' : x[1].toLowerCase()))
        .join('');
      if (seq.length >= 3) {
        let resolvedSeq = seq;
        const preGt = gtIdx > 0 ? block.slice(0, gtIdx) : '';
        const optMatches = [...preGt.matchAll(/\b([A-D])\s*[.:]\s*([a-f](?:[ \t]*[-–][ \t]*[a-f]){2,4})/g)];
        if (optMatches.length >= 3) {
          const opts = optMatches.map(x => ({ l: x[1].toUpperCase(), s: x[2].toLowerCase().replace(/[^a-f]/g, '') }));
          const exact = opts.filter(o => o.s === seq);
          const sub = exact.length === 1 ? exact : opts.filter(o => isSubseq(seq, o.s));
          if (sub.length === 1) resolvedSeq = sub[0].s;
        }
        arrSeq[qn] = resolvedSeq;
        expls[qn] = zone.replace(/\s+/g, ' ').trim().slice(0, 750);
      }
    }
  }
  return { keys, expls, arrSeq };
}

function sanitizeOptionStr(opt) {
  return bank.stripWatermarks(String(opt || ''))
    .replace(/^(?:[-–—]{2,}\s*HẾT[\s\S]*|[-–—]{2,}\s*THE END[\s\S]*)$/i, '')
    .replace(/\s+(?:[-–—]{2,}\s*HẾT|[-–—]{2,}\s*THE END|Trang\s+\d+\/\d+|https?:\/\/\S+)[\s\S]*$/i, '')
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

async function runVipOcr(vipIds, workDir, cacheDir, pagesRoot) {
  const pending = vipIds.filter(id => {
    const cf = path.join(cacheDir, `vip${id}.json`);
    if (!fs.existsSync(cf)) return true;
    const d = JSON.parse(fs.readFileSync(cf, 'utf8'));
    return !d.rawExam || !d.rawSol;
  });
  if (!pending.length) {
    console.log('[VIP OCR] All requested VIP exams already cached.');
    return;
  }

  const jobs = {};
  for (const id of pending) {
    const pDir = path.join(pagesRoot, `VIP_${id}`);
    await dumpVipPdf(path.join(workDir, `VIP_${id}.pdf`), pDir);
    const meta = classifyVipPagesPy(pDir);
    jobs[id] = meta;
    console.log(`[PREP] VIP_${id}: examPages=${meta.examFiles.length}, solPages=${meta.solFiles.length}, total=${meta.total}`);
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
  const browser = await puppeteer.launch({ executablePath: EDGE_EXE, headless: 'new', protocolTimeout: 300000 });

  try {
    const page = await browser.newPage();
    await page.goto(`http://127.0.0.1:${port}/__ocr_harness.html`);

    const runScheduler = async (langs, taskList, scale) => {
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

      for (const task of taskList) {
        const cf = path.join(cacheDir, `vip${task.id}.json`);
        const cur = fs.existsSync(cf) ? JSON.parse(fs.readFileSync(cf, 'utf8')) : { id: task.id };
        if (cur[task.field]) continue;
        const t0 = Date.now();
        const texts = [];
        for (let ci = 0; ci < task.urls.length; ci += 6) {
          const chunkUrls = task.urls.slice(ci, ci + 6);
          const part = await page.evaluate(async (urls, sc) => {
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
          }, chunkUrls, scale);
          texts.push(...part);
        }
        cur[task.field] = texts.join('\n');
        fs.writeFileSync(cf, JSON.stringify(cur, null, 2));
        console.log(`[OCR ${task.field}] VIP ${task.id}: ${task.urls.length} pages in ${Math.round((Date.now() - t0) / 1000)}s`);
      }

      await page.evaluate(async () => {
        if (window.__sched) { await window.__sched.terminate(); window.__sched = null; }
      });
    };

    await runScheduler('eng', pending.map(id => ({
      id,
      field: 'rawExam',
      urls: jobs[id].examFiles.map(f => `/__pages/VIP_${id}/${f}`)
    })), 2);

    await runScheduler(['eng', 'vie'], pending.map(id => ({
      id,
      field: 'rawSol',
      urls: jobs[id].solFiles.map(f => `/__pages/VIP_${id}/${f}`)
    })), 1.5);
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
  extractVipZips(workDir);

  let vipIds = Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, '0'))
    .filter(id => fs.existsSync(path.join(workDir, `VIP_${id}.pdf`)));
  if (onlyArg) {
    const wanted = new Set(onlyArg.slice(7).split(',').map(s => s.trim().padStart(2, '0')));
    vipIds = vipIds.filter(id => wanted.has(id));
  }
  console.log(`Target VIP exams (${vipIds.length}):`, vipIds.join(','));

  await runVipOcr(vipIds, workDir, CACHE_ROOT, pagesRoot);

  const parsedExams = [];
  const failed = [];
  for (const id of vipIds) {
    const cached = JSON.parse(fs.readFileSync(path.join(CACHE_ROOT, `vip${id}.json`), 'utf8'));
    const cleanA = cleanTesseractEn(cached.rawExam);
    const sol = parseVipSolutions(cached.rawSol);
    const res = bank.parseQuestionsAndSections(cleanA, { ...sol.keys, _arrSeq: sol.arrSeq });
    if (!res.ok) {
      failed.push({ id, reason: res.reason, keyCount: Object.keys(sol.keys).length });
      continue;
    }
    const dist = [0, 0, 0, 0];
    res.parsedQuestions.forEach(q => dist[q.answerIndex]++);
    if (Math.max(...dist) >= 20 || Math.min(...dist) <= 1) {
      failed.push({ id, reason: `skewed_dist_${dist.join('-')}` });
      continue;
    }
    parsedExams.push({ id, res, sol });
  }

  console.log('VIP Parse summary -> OK:', parsedExams.length, 'Failed:', failed.length, failed);
  if (!commitMode) return;

  const manifestPath = path.join(OUT_DIR, 'manifest.json');
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  manifest.exams = (manifest.exams || []).filter(entry => {
    if (/Mục Tiêu 9\+ 2026 — Đề VIP/i.test(entry.title || '')) {
      const exPath = path.join(OUT_DIR, entry.file);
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
  const vipIdsInClusters = new Set(manifest.exams.map(e => e.examId));
  const baseParas = (existingPara.pairs || []).filter(p => vipIdsInClusters.has(p.examId) || !/^thpt-2026-\d+$/.test(p.examId || ''));
  const baseClusters = (existingClusters.clusters || []).filter(c => vipIdsInClusters.has(c.examId));
  const paraSet = new Set(baseParas.map(p => `${p.passageTerm}|${p.questionTerm}|${p.relation}`));
  const allParas = [...baseParas];
  const clusterSet = new Set(baseClusters.map(c => c.clusterId));
  const allClusters = [...baseClusters];

  let maxSeq = manifest.exams.reduce((mx, e) => Math.max(mx, Number((e.examId.match(/-(\d+)$/) || [0, 0])[1])), 0);
  const added = [];
  const skippedCommit = [];

  for (const { id, res, sol } of parsedExams) {
    const fp = computeCanonicalFp(res.sections);
    if (seenFps.has(fp)) {
      skippedCommit.push({ id, reason: 'duplicate_passage' });
      continue;
    }
    seenFps.add(fp);

    maxSeq++;
    const examId = `thpt-2026-${String(maxSeq).padStart(2, '0')}`;
    const cleanTitle = `Mục Tiêu 9+ 2026 — Đề VIP Số ${id}`;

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
        const bExpl = sol.expls[q.num];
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
    }));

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
    added.push({ examId, srcVip: id, explCount: sectionsClean.flatMap(s => s.questions).filter(q => sol.expls[q.num]).length });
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
    added,
    skippedCommit,
    totalExams: manifest.totalExams,
    mockExamsCount: manifest.mockExamsCount,
    totalQuestions: manifest.totalQuestions
  }, null, 2));
}

if (process.argv[2] === '--dump-one') {
  dumpVipPdfWorker(process.argv[3], process.argv[4]).catch(err => {
    console.error('[dump-one] FATAL:', err);
    process.exit(1);
  });
} else {
  main().catch(err => {
    console.error('[import-thpt-stage7-vip] FATAL:', err);
    process.exit(1);
  });
}
