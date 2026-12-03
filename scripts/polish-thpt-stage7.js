const fs = require('fs');
const path = require('path');
const bank = require('./build-thpt-bank.js');

const ROOT = path.resolve(__dirname, '..');
const THPT_DIR = path.join(ROOT, 'data', 'thpt');
const EXAMS_DIR = path.join(THPT_DIR, 'exams');
const CACHE_PATH = path.join(process.env.TEMP || 'C:\\Temp', 'stage7_vip_cache', 'polish_cache.json');
const BRAND_LEAK_RX = /(?:thuvienhoclieu|tailieudieuky|izone\.edu|dolenglish|DOL English|Linearthinking|Inbox DOL|khai giảng|tuyensinh247|thuvienphapluat|studocu|scribd)/i;

const MODELS = [
  'google/gemma-4-26b-a4b-it:free',
  'nvidia/nemotron-3.5-lightning:free',
  'nvidia/nemotron-3-ultra-550b-a55b:free',
  'google/gemma-4-31b-it:free'
];

function getOpenRouterKey() {
  const envRaw = fs.existsSync(path.join(ROOT, '.env')) ? fs.readFileSync(path.join(ROOT, '.env'), 'utf8') : '';
  const m = envRaw.match(/OPENROUTER_API_KEY\s*=\s*["']?([^\s"']+)/);
  if (!m) throw new Error('Missing OPENROUTER_API_KEY in .env');
  return m[1];
}

function loadCache() {
  try {
    if (fs.existsSync(CACHE_PATH)) return JSON.parse(fs.readFileSync(CACHE_PATH, 'utf8'));
  } catch (e) {}
  return { meanings: {}, expls: {}, passages: {} };
}

function saveCache(cache) {
  fs.mkdirSync(path.dirname(CACHE_PATH), { recursive: true });
  fs.writeFileSync(CACHE_PATH, JSON.stringify(cache, null, 2));
}

function extractJsonObject(raw) {
  const cleaned = String(raw || '').trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
  const s = cleaned.indexOf('{');
  const e = cleaned.lastIndexOf('}');
  if (s < 0 || e <= s) throw new Error('No JSON object in OpenRouter output');
  return JSON.parse(cleaned.slice(s, e + 1));
}

async function callOpenRouterJson(apiKey, systemPrompt, userPayload) {
  let lastErr;
  for (let attempt = 0; attempt < 8; attempt++) {
    const model = MODELS[attempt % MODELS.length];
    try {
      const ac = new AbortController();
      const timer = setTimeout(() => ac.abort(), 140000);
      const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        signal: ac.signal,
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'http://localhost',
          'X-Title': 'NobleFranklin-Stage7-Polish'
        },
        body: JSON.stringify({
          model,
          temperature: 0.1,
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: JSON.stringify(userPayload) }
          ]
        })
      });
      clearTimeout(timer);
      const data = await res.json();
      if (!res.ok) {
        lastErr = new Error(`HTTP ${res.status} (${model}): ${JSON.stringify(data).slice(0, 200)}`);
        await new Promise(r => setTimeout(r, res.status === 429 ? 12000 : 3500));
        continue;
      }
      const content = data?.choices?.[0]?.message?.content;
      return extractJsonObject(content);
    } catch (e) {
      lastErr = e;
      await new Promise(r => setTimeout(r, 4000));
    }
  }
  throw lastErr || new Error('OpenRouter failed');
}

function preCleanViOcr(text) {
  return String(text || '')
    .replace(/\u00a0/g, ' ')
    .replace(/—\s*ĐỨNG\s*—/g, '— ĐÚNG —')
    .replace(/(?<![\wÀ-ỹ])ĐỨNG(?![\wÀ-ỹ])/g, 'ĐÚNG')
    .replace(/\bDap\s+[aáàảãạ]n\b/gi, m => (m[0] === 'D' ? 'Đáp án' : 'đáp án'))
    .replace(/\bGiải\s+Th[iíìỉĩị]ch\b/gi, 'Giải thích')
    .replace(/\bT[aạ]m\s+d[iị]ch\b/gi, 'Tạm dịch')
    .replace(/(?<![\wÀ-ỹ])([đĐ])é(?![\wÀ-ỹ])/g, '$1ể')
    .replace(/\b([đĐ])ề(?=\s+(?:chỉ|diễn|nói|nhấn|giải|minh|tạo|làm|mô|bổ|thể|giúp|hoàn|tránh|phân|nêu|xem|chứng|đáp|bảo|tăng|giảm|gắn)\b)/g, '$1ể')
    .replace(/\bding\b/g, 'dùng')
    .replace(/\bnhieu\b/g, 'nhiều')
    .replace(/\b[Nn]hững\s+nhieu\b/g, 'nhiều')
    .replace(/\bcau trúc\b/gi, m => (m[0] === 'C' ? 'Cấu trúc' : 'cấu trúc'))
    .replace(/\bphu hợp\b/gi, 'phù hợp')
    .replace(/\bngữ phap\b/gi, 'ngữ pháp')
    .replace(/\bmục dich\b/gi, 'mục đích')
    .replace(/\bđông từ\b/gi, 'động từ')
    .replace(/\bmao từ\b/gi, 'mạo từ')
    .replace(/\btrang từ\b/gi, 'trạng từ')
    .replace(/\b([cC])hủ\s+(?:thé|từ)\b/g, (_, c) => `${c}hủ thể`)
    .replace(/\b(không|có) thé\b/gi, '$1 thể')
    .replace(/\bthé (hiện|bị|chủ)\b/g, 'thể $1')
    .replace(/\bthay thé\b/gi, 'thay thế')
    .replace(/\bthé giới\b/gi, 'thế giới')
    .replace(/\bva\b(?=\s+[a-zA-ZÀ-ỹ“"])/g, 'và')
    .replace(/\bcua\b(?=\s+[a-zA-ZÀ-ỹ“"])/g, 'của')
    .replace(/\b([Cc]âu|[Đđ]oạn|[Ll]ựa chọn|[Pp]hương án|[Cc]ụm(?: từ)?|[Cc]ấu trúc|[Vv]ị trí|[Tt]rong ngữ cảnh)\s+nay\b/g, '$1 này')
    .replace(/\bDoan\b(?=\s+(?:văn|\d+|I+|trên|dưới|này|cuối))/g, 'Đoạn')
    .replace(/\bDay là\b/g, 'Đây là')
    .replace(/\bday là\b/g, 'đây là')
    .replace(/\bthúc đây\b/g, 'thúc đẩy')
    .replace(/\banh hưởng\b/g, 'ảnh hưởng')
    .replace(/\bkhăng định\b/g, 'khẳng định')
    .replace(/\btông kết\b/g, 'tổng kết')
    .replace(/\bnhân mạnh\b/g, 'nhấn mạnh')
    .replace(/\b(khả|chức|kỹ|tính)\s+nang\b/g, '$1 năng')
    .replace(/\bcân\s+(phải|thiết|lưu|chú|hiểu|làm|xét|chọn|tìm|chỉ|nhớ|có|được|dùng|nắm|tránh|thay)\b/g, 'cần $1')
    .replace(/\bvi\s+(cấu trúc|cụm|vậy|thế|sao|nó|chúng|đây|đoạn|lẽ|tính|sự|hành|những|nhiều|câu|ở|người|từ)\b/g, 'vì $1')
    .replace(/\b(tích|tiêu)\s+cực\b/g, '$1 cực')
    .replace(/\btrẻ hon\b/g, 'trẻ hơn')
    .replace(/\b(sinh|triết|khoa|tâm lý)\s+hoc\b/g, '$1 học')
    .replace(/\blan\s+at\b/g, 'lấn át')
    .replace(/\btôn\s+tại\b/g, 'tồn tại')
    .replace(/\btinh\s+thân\b/g, 'tinh thần')
    .replace(/\btinh\s+huống\b/g, 'tình huống')
    .replace(/\bsin\s+mạo\b/g, 'sẵn mạo')
    .replace(/\bdau\s+câu\b/g, 'đầu câu')
    .replace(/\bbat\s+đầu\b/g, 'bắt đầu')
    .replace(/\bmất\s+điêm\b/g, 'mất điểm')
    .replace(/\btiêu\s+chuân\b/g, 'tiêu chuẩn')
    .replace(/\bchính\s+xac\b/g, 'chính xác')
    .replace(/\bkhoảng\s+trồng\b/g, 'khoảng trống')
    .replace(/\bchỗ\s+trồng\b/g, 'chỗ trống')
    .replace(/\s+/g, ' ')
    .trim();
}

const GLITCH_RX = /(?:ĐỨNG|\bDap\s+[aáàảãạ]n\b|\bGiải\s+Thich\b|\bTam\s+dich\b|\bdé\b|\bding\b|\bva\b|\bcua\b|\b(?:[Cc]âu|[Đđ]oạn|[Pp]hương án|[Cc]ụm)\s+nay\b|\bthé\s+(?:hiện|bị|chủ|giới)\b|\bchủ\s+thé\b|\bcau\s+trúc\b|\bbat\s+đầu\b|\bngữ\s+phap\b|\bphu\s+hợp\b|\bnhieu\b|\btinh\s+thân\b|\bmục\s+dich\b|\bđông\s+từ\b|\bmao\s+từ\b|\btrẻ\s+hon\b|\bthê\s+giới\b|\bsinh\s+hoc\b|\bdién\b|\bnhân\s+manh\b|\bcó\s+thé\b|\bkhông\s+thé\b|\bphai\s+(?:chọn|dùng|có|là)\b|\bđat\b|\blam\b|\btránh\s+nhâm\b|\bmang\s+tính\s+gây\b|\btrong\s+khi\s+đo\b|\bkhiến\s+câu\s+trở\b)/;

async function enrichClusterMeanings(apiKey, cache) {
  const wcPath = path.join(THPT_DIR, 'word_choice_clusters.json');
  const wc = JSON.parse(fs.readFileSync(wcPath, 'utf8'));
  const pendingMap = new Map();
  for (const c of wc.clusters) {
    for (const o of c.options) {
      const clean = String(o.word || '').replace(/^[A-D][.)]\s*/i, '').trim();
      const key = clean.toLowerCase();
      if ((!o.meaningVi || !o.meaningVi.trim()) && !cache.meanings[key] && !pendingMap.has(key)) {
        pendingMap.set(key, { key, word: clean, ctx: String(c.contextSentence || '').slice(0, 110) });
      }
    }
  }
  const todo = [...pendingMap.values()];
  console.log(`[Clusters] Missing meanings to fetch: ${todo.length} (cached: ${Object.keys(cache.meanings).length})`);

  const BATCH = 260;
  for (let i = 0; i < todo.length; i += BATCH) {
    const slice = todo.slice(i, i + BATCH);
    const payload = {};
    slice.forEach((item, idx) => { payload[item.key] = item.ctx ? `${item.word} || ${item.ctx}` : item.word; });
    const out = await callOpenRouterJson(
      apiKey,
      'You are an English-Vietnamese dictionary editor for Vietnamese high school THPT students. Return ONLY a JSON object mapping EVERY exact lowercase input key to its natural, concise Vietnamese meaning (2-10 words, lowercase unless proper noun; translate full sentence/clause concisely if input is a clause). Never skip keys.',
      payload
    );
    let filled = 0;
    for (const item of slice) {
      const val = out[item.key] || out[item.word];
      if (typeof val === 'string' && val.trim().length >= 2 && !BRAND_LEAK_RX.test(val)) {
        cache.meanings[item.key] = val.trim().slice(0, 140);
        filled++;
      }
    }
    saveCache(cache);
    console.log(`[Clusters batch ${Math.floor(i / BATCH) + 1}] Filled ${filled}/${slice.length}`);
    await new Promise(r => setTimeout(r, 1500));
  }

  let withVi = 0, total = 0;
  for (const c of wc.clusters) {
    for (const o of c.options) {
      total++;
      const key = String(o.word || '').replace(/^[A-D][.)]\s*/i, '').toLowerCase().trim();
      if ((!o.meaningVi || !o.meaningVi.trim()) && cache.meanings[key]) {
        o.meaningVi = cache.meanings[key];
      }
      if (o.meaningVi && o.meaningVi.trim()) withVi++;
    }
  }
  bank.writeJsonWithBrotli(wcPath, wc);
  console.log(`[Clusters] Final meaningVi coverage: ${withVi}/${total}`);
}

async function polishExamTexts(apiKey, cache) {
  const dirtyExplItems = [];
  const dirtyPassItems = [];
  const examFiles = [];

  for (let i = 60; i <= 94; i++) {
    const examId = `thpt-2026-${i}`;
    const fp = path.join(EXAMS_DIR, `${examId}.json`);
    if (!fs.existsSync(fp)) continue;
    const ex = JSON.parse(fs.readFileSync(fp, 'utf8'));
    examFiles.push({ examId, fp, ex });

    ex.sections.forEach((sec, sIdx) => {
      if (sec.passageVi) {
        const pre = preCleanViOcr(sec.passageVi);
        const k = `${examId}_s${sIdx}`;
        if (!cache.passages[k] && GLITCH_RX.test(pre)) {
          dirtyPassItems.push({ k, text: pre });
        }
      }
      sec.questions.forEach(q => {
        const pre = preCleanViOcr(q.explanationVi || '');
        const k = `${examId}_q${q.num}`;
        if (!cache.expls[k] && GLITCH_RX.test(pre)) {
          dirtyExplItems.push({ k, text: pre });
        }
      });
    });
  }

  console.log(`[Texts] Pending OCR polish -> explanations: ${dirtyExplItems.length}, passages: ${dirtyPassItems.length}`);

  const EXP_BATCH = 40;
  const expBatches = [];
  for (let i = 0; i < dirtyExplItems.length; i += EXP_BATCH) expBatches.push(dirtyExplItems.slice(i, i + EXP_BATCH));
  for (let b = 0; b < expBatches.length; b++) {
    const slice = expBatches[b];
    const payload = {};
    slice.forEach(x => { payload[x.k] = x.text; });
    try {
      const out = await callOpenRouterJson(
        apiKey,
        'You are a strict Vietnamese proofreader fixing Tesseract OCR Vietnamese diacritic and spelling typos in English exam explanations. Preserve all English words, quotes, grammar terms, option letters (A/B/C/D), and full explanation meaning verbatim. ONLY fix corrupted Vietnamese tone/vowel marks (e.g. "thé"->"thế", "dé"->"để", "va"->"và", "ding"->"dùng", "ĐỨNG"->"ĐÚNG", "Dap án"->"Đáp án", "cau trúc"->"cấu trúc"). Return ONLY JSON mapping each exact key to corrected text.',
        payload
      );
      let ok = 0;
      for (const x of slice) {
        const v = typeof out[x.k] === 'string' ? out[x.k].trim() : '';
        if (v.length >= Math.max(20, x.text.length * 0.65) && v.length <= x.text.length * 1.45 && !BRAND_LEAK_RX.test(v)) {
          cache.expls[x.k] = preCleanViOcr(v);
          ok++;
        }
      }
      saveCache(cache);
      console.log(`[Expl batch ${b + 1}/${expBatches.length}] Polished ${ok}/${slice.length}`);
    } catch (e) {
      console.warn(`[Expl batch ${b + 1}/${expBatches.length}] Fallback deterministic clean (${e.message})`);
    }
    await new Promise(r => setTimeout(r, 2500));
  }

  const PASS_BATCH = 12;
  const passBatches = [];
  for (let i = 0; i < dirtyPassItems.length; i += PASS_BATCH) passBatches.push(dirtyPassItems.slice(i, i + PASS_BATCH));
  for (let b = 0; b < passBatches.length; b++) {
    const slice = passBatches[b];
    const payload = {};
    slice.forEach(x => { payload[x.k] = x.text; });
    try {
      const out = await callOpenRouterJson(
        apiKey,
        'You are a strict Vietnamese proofreader fixing Tesseract OCR diacritic and spelling typos in translated Vietnamese reading passages. Do NOT summarize or omit sentences; preserve blank numbers like (1), (2) and all English terms verbatim. Return ONLY JSON mapping each exact key to the full corrected Vietnamese text.',
        payload
      );
      let ok = 0;
      for (const x of slice) {
        const v = typeof out[x.k] === 'string' ? out[x.k].trim() : '';
        if (v.length >= x.text.length * 0.72 && v.length <= x.text.length * 1.35 && !BRAND_LEAK_RX.test(v)) {
          cache.passages[x.k] = preCleanViOcr(v);
          ok++;
        }
      }
      saveCache(cache);
      console.log(`[Passages batch ${b + 1}/${passBatches.length}] Polished ${ok}/${slice.length}`);
    } catch (e) {
      console.warn(`[Passages batch ${b + 1}/${passBatches.length}] Fallback deterministic clean (${e.message})`);
    }
    await new Promise(r => setTimeout(r, 2500));
  }

  let updatedExams = 0;
  for (const { examId, fp, ex } of examFiles) {
    const origSnap = JSON.stringify(ex.sections.map(s => ({
      t: s.passageText,
      q: s.questions.map(q => [q.num, q.stem, q.options, q.answerIndex, q.subSkill])
    })));
    let changed = false;
    ex.sections.forEach((sec, sIdx) => {
      if (sec.passageVi) {
        const k = `${examId}_s${sIdx}`;
        const nextP = cache.passages[k] || preCleanViOcr(sec.passageVi);
        if (nextP !== sec.passageVi && nextP.length >= 60 && !BRAND_LEAK_RX.test(nextP)) {
          sec.passageVi = nextP;
          changed = true;
        }
      }
      sec.questions.forEach(q => {
        const k = `${examId}_q${q.num}`;
        const nextE = cache.expls[k] || preCleanViOcr(q.explanationVi || '');
        if (nextE !== q.explanationVi && nextE.length >= 25 && !BRAND_LEAK_RX.test(nextE)) {
          q.explanationVi = nextE;
          changed = true;
        }
      });
    });
    const newSnap = JSON.stringify(ex.sections.map(s => ({
      t: s.passageText,
      q: s.questions.map(q => [q.num, q.stem, q.options, q.answerIndex, q.subSkill])
    })));
    if (origSnap !== newSnap) throw new Error(`Invariant violation on ${examId}`);
    if (changed) {
      bank.writeJsonWithBrotli(fp, ex);
      updatedExams++;
    }
  }
  console.log(`[Texts] Updated exams written with Brotli: ${updatedExams}/${examFiles.length}`);
}

async function main() {
  const apiKey = getOpenRouterKey();
  const cache = loadCache();
  const doClusters = process.argv.includes('--clusters') || !process.argv.includes('--texts');
  const doTexts = process.argv.includes('--texts') || !process.argv.includes('--clusters');

  if (doClusters) await enrichClusterMeanings(apiKey, cache);
  if (doTexts) await polishExamTexts(apiKey, cache);
}

main().catch(err => {
  console.error('[polish-thpt-stage7] FATAL:', err);
  process.exit(1);
});
