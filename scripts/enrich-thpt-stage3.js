const vm = require('vm');
const fs = require('fs');
const path = require('path');
const bank = require('./build-thpt-bank.js');

const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'data', 'thpt');

function collectLocalLexicon() {
  const ipaMap = new Map();
  const viMap = new Map();
  const put = (w, ipa, vi) => {
    const k = String(w || '').toLowerCase().trim();
    if (!k) return;
    if (ipa && /\/[^/]+\//.test(ipa) && !ipaMap.has(k)) ipaMap.set(k, ipa.trim());
    if (vi && String(vi).trim() && !viMap.has(k)) viMap.set(k, String(vi).trim());
  };

  try {
    const vk = JSON.parse(fs.readFileSync(path.join(OUT_DIR, 'vocab_killer.json'), 'utf8'));
    (vk.words || []).forEach(w => put(w.word, w.phonetic, w.meaningVi));
  } catch (e) {}

  try {
    const cache = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/dictionary_cache.json'), 'utf8'));
    Object.entries(cache || {}).forEach(([k, v]) => {
      const ip = v?.phonetic || v?.ipa || (Array.isArray(v?.phonetics) ? v.phonetics.find(x => x?.text)?.text : '');
      put(k, ip, v?.vi);
    });
  } catch (e) {}

  try {
    const sandbox = { window: { vocabDecksDatabase: {} } };
    for (const f of ['js/vocab-decks-data.js', 'js/vocab-b1-bank.js', 'js/vocab-b2-bank.js', 'js/vocab-c1-c2-bank.js']) {
      const fp = path.join(ROOT, f);
      if (fs.existsSync(fp)) vm.runInNewContext(fs.readFileSync(fp, 'utf8'), sandbox);
    }
    for (const deck of Object.values(sandbox.window.vocabDecksDatabase || {})) {
      const arr = deck.words || deck.cards || (Array.isArray(deck) ? deck : []);
      for (const w of arr) put(w.word || w.en, w.ipa || w.phonetic, w.vi || w.meaning || w.meaningVi);
    }
  } catch (e) {}

  try {
    const dd = fs.readFileSync(path.join(ROOT, 'js/dictionary-data.js'), 'utf8');
    for (const m of dd.matchAll(/["']([a-z-]+)["']\s*:\s*\{[^}]{0,350}?phonetic\s*:\s*["']([^"']+)["'][^}]{0,250}?vi\s*:\s*["']([^"']+)["']/gi)) {
      put(m[1], m[2], m[3]);
    }
    for (const m of dd.matchAll(/term\s*:\s*["']([a-z-]+)["']\s*,\s*vi\s*:\s*["']([^"']+)["']/gi)) {
      put(m[1], '', m[2]);
    }
  } catch (e) {}

  const repoGloss = bank.loadRepoB2C2Gloss();
  if (repoGloss instanceof Map) {
    repoGloss.forEach((v, k) => put(k, v?.ipa || v?.phonetic, v?.vi || v?.meaningVi));
  }
  Object.entries(bank.HARD_VOCAB_GLOSS || {}).forEach(([k, v]) => put(k, v?.ipa, v?.vi || v?.meaningVi));

  return { ipaMap, viMap };
}

async function fetchRealIpa(word) {
  const clean = String(word || '').toLowerCase().trim();
  if (!clean) return '';

  // 1. Free Dictionary API (authentic IPA)
  try {
    const ac = new AbortController();
    const timer = setTimeout(() => ac.abort(), 7000);
    const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(clean)}`, { signal: ac.signal });
    clearTimeout(timer);
    if (res.ok) {
      const arr = await res.json();
      if (Array.isArray(arr) && arr[0]) {
        const hit = arr[0].phonetic || (arr[0].phonetics || []).find(p => p && p.text && /\/[^/]+\//.test(p.text))?.text || '';
        if (hit && /\/[^/]+\//.test(hit)) return hit.trim();
      }
    }
  } catch (e) {}

  // 2. Datamuse IPA fallback (md=r&ipa=1)
  try {
    const ac = new AbortController();
    const timer = setTimeout(() => ac.abort(), 7000);
    const res = await fetch(`https://api.datamuse.com/words?sp=${encodeURIComponent(clean)}&md=r&ipa=1&max=3`, { signal: ac.signal });
    clearTimeout(timer);
    if (res.ok) {
      const arr = await res.json();
      const hit = (arr || []).find(x => (x.word || '').toLowerCase() === clean && Array.isArray(x.tags));
      const ipaTag = hit?.tags?.find(t => t.startsWith('ipa_pron:'));
      if (ipaTag) {
        const ipa = ipaTag.slice('ipa_pron:'.length).trim();
        if (ipa) return ipa.startsWith('/') ? ipa : `/${ipa}/`;
      }
    }
  } catch (e) {}

  return '';
}

function buildStrategyNotes() {
  return {
    version: 'thpt-strategy-2026-v1',
    sources: [
      'Ma trận Đề Chính Thức TN THPT 2025 (Mã 1101) — Phân tích 40 câu',
      'Phong Tỏa Ngữ Pháp Tiếng Anh — Chuyên đề Mệnh đề, Giả định, Song hành & Rút gọn'
    ],
    examMatrix1101: {
      totalQuestions: 40,
      totalMinutes: 50,
      breakdown: [
        { type: 'announcement_cloze', label: 'Đục lỗ 1 (Thông báo)', count: 6, topics: ['Đại từ quan hệ', 'Rút gọn MĐQH', 'Từ loại', 'Cụm ĐT (Phrasal)', 'Lượng từ / Cụm từ chỉ số lượng', 'Nghĩa của từ'] },
        { type: 'leaflet_cloze', label: 'Đục lỗ 2 (Tờ rơi)', count: 6, topics: ['Giới từ', 'Liên từ - từ nối', 'Trật tự từ (OSASCOMP / Cụm N)', 'Lượng từ', 'Từ vựng B2–C1', 'Thành ngữ (Idioms)'] },
        { type: 'arrangement', label: 'Sắp xếp a–e', count: 5, topics: ['2 Hội thoại (3 lượt)', '1 Lá thư (5 câu)', '2 Đoạn văn mạch logic (5 câu)'] },
        { type: 'information_filling', label: 'Đọc điền mệnh đề (5 câu)', count: 5, topics: ['2 Cấu trúc song hành / Mệnh đề phân từ', '1 Các loại mệnh đề (N/Adj/Adv)', '1 Nghĩa câu – So sánh', '1 Phối hợp & Liên kết đoạn'] },
        { type: 'reading_8_10', label: 'Đọc hiểu (8 + 10 câu)', count: 18, topics: ['2 NOT MENTIONED', '2 Đồng nghĩa / 1 Trái nghĩa', '2 Quy chiếu đại từ', '2 Paraphrase câu', '1 TRUE / NOT TRUE', '2 Định vị đoạn văn', '1 Chèn câu [I–IV]', '1 Mục đích/Chức năng', '2 Tóm tắt ý chính', '1 Suy luận (Inference)', '1 Chi tiết cụ thể'] }
      ]
    },
    byQuestionType: {
      announcement_cloze: {
        title: 'Chiến thuật Đục lỗ Thông báo (6 câu · 2.5 phút)',
        tips: [
          'Từ loại: Kiểm tra trước/sau chỗ trống (tobe + Adj, V + Adv, Tri giác/Look/Seem/Remain + Adj, Mạo từ/Sở hữu/Giới từ + N, giữa 2 động từ dùng Adv).',
          'Rút gọn MĐQH: Khi câu đã có 1 động từ chính và KHÔNG có liên từ -> chỗ trống là rút gọn: To-V (sau the first/last/only/so sánh nhất), P2 (bị động), V-ing (chủ động có tân ngữ).',
          'MĐQH: Không dùng "that" sau dấu phẩy hoặc sau giới từ; "whose + N" thay cho sở hữu bất kể người/vật.'
        ]
      },
      leaflet_cloze: {
        title: 'Chiến thuật Đục lỗ Tờ rơi (6 câu · 2.5 phút)',
        tips: [
          'Trật tự cụm N: Tìm danh từ trung tâm đứng cuối, rồi đặt Tính từ miêu tả trước danh từ phụ (VD: long plane journey, sustainable wood products).',
          'Lượng từ: other + N nhiều/không đếm được; another + N ít; others/the others đứng một mình làm đại từ; most + N vs most of + the/my + N.',
          'Liên từ & Từ nối: Phân biệt 2 nhóm — nhóm + Mệnh đề (Although/Though/While/Because) vs nhóm + Cụm N/V-ing (Despite/In spite of/Because of/Due to).'
        ]
      },
      arrangement: {
        title: 'Chiến thuật Sắp xếp a–e (5 câu · 5 phút)',
        tips: [
          'Hội thoại: Tìm câu chào/hỏi mở màn không chứa đại từ quy chiếu lơ lửng (this/that/it/they) rồi bám cặp Hỏi–Đáp.',
          'Lá thư: Mở thư (Hi/Dear + cảm ơn/lí do viết thư) -> triển khai chi tiết -> kết thư (Looking forward / Best / Let me know).',
          'Đoạn văn: Tìm câu chủ đề khái quát nhất -> bám từ nối chuyển tiếp (First/Additionally/However -> Therefore/In summary).'
        ]
      },
      information_filling: {
        title: 'Chiến thuật Điền Mệnh đề 5 câu (7 phút)',
        tips: [
          'Quy tắc vàng Phong Tỏa: Hai mệnh đề đơn KHÔNG được nối với nhau bằng dấu phẩy đơn thuần — bắt buộc dùng liên từ hoặc mệnh đề rút gọn.',
          'Nếu vế đầu khuyết chủ ngữ mở bằng V-ing / P2 / Having P2 rồi đến dấu phẩy -> chỗ trống ngay sau dấu phẩy BẮT BUỘC mở bằng đúng Chủ ngữ thực hiện hành động đó.',
          'Soát phép song hành khi gặp and/or/but: V-to-V với to-V, danh từ với danh từ, mệnh đề với mệnh đề.'
        ]
      },
      reading_8: {
        title: 'Chiến thuật Đọc hiểu 8 câu (12 phút)',
        tips: [
          'Làm theo thứ tự dễ -> khó: Quy chiếu (it/they/which) -> Từ vựng đồng/trái nghĩa -> Chi tiết/NOT MENTIONED -> Paraphrase câu -> Ý chính toàn bài.',
          'Câu NOT MENTIONED / TRUE: Khoanh 3 đáp án có từ khóa xuất hiện trực tiếp trong đoạn rồi đối chiếu ngược xem chi tiết nào bị đảo nghĩa hoặc không nhắc tới.'
        ]
      },
      reading_10: {
        title: 'Chiến thuật Đọc sâu 10 câu C1–C2 (21 phút)',
        tips: [
          'Câu chèn [I][II][III][IV]: Đọc kỹ câu liền trước & liền sau từng khe; kiểm tra đại từ quy chiếu (This/Such/These) và trạng từ nối (However/Consequently) khớp 2 chiều.',
          'Câu Paraphrase & Inference: Tuyệt đối không chọn đáp án suy diễn quá phạm vi bằng chứng bài đọc hoặc đánh tráo điều kiện tuyệt đối (always/only/all).'
        ]
      }
    }
  };
}

async function main() {
  const vkPath = path.join(OUT_DIR, 'vocab_killer.json');
  const wcPath = path.join(OUT_DIR, 'word_choice_clusters.json');
  const vk = JSON.parse(fs.readFileSync(vkPath, 'utf8'));
  const wc = JSON.parse(fs.readFileSync(wcPath, 'utf8'));

  const { ipaMap: localIpas, viMap: localVis } = collectLocalLexicon();
  const needLookup = new Set();

  for (const w of (vk.words || [])) {
    if (!w.phonetic || !w.phonetic.trim()) {
      const k = w.word.toLowerCase();
      if (localIpas.has(k)) w.phonetic = localIpas.get(k);
      else needLookup.add(k);
    }
  }
  for (const c of (wc.clusters || [])) {
    for (const o of (c.options || [])) {
      const cleanOpt = String(o.word || '').replace(/^[A-D][.)]\s*/i, '').toLowerCase().trim();
      const parts = cleanOpt.split(/\s+/).filter(Boolean);
      if (parts.length >= 1 && parts.length <= 2 && parts.every(p => /^[a-z-]{1,28}$/.test(p))) {
        if (!o.phonetic && localIpas.has(cleanOpt)) {
          o.phonetic = localIpas.get(cleanOpt);
        } else if (!o.phonetic) {
          parts.forEach(p => { if (!localIpas.has(p) && p.length >= 2) needLookup.add(p); });
        }
      }
      if (!o.meaningVi && localVis.has(cleanOpt)) {
        o.meaningVi = localVis.get(cleanOpt);
      }
    }
  }

  const lookupArr = Array.from(needLookup);
  console.log(`Need online IPA lookup for ${lookupArr.length} unique words...`);
  // Fetch in bounded parallel batches of 8
  const fetchedIpas = new Map();
  for (let i = 0; i < lookupArr.length; i += 8) {
    const slice = lookupArr.slice(i, i + 8);
    const res = await Promise.all(slice.map(async w => [w, await fetchRealIpa(w)]));
    res.forEach(([w, ipa]) => { if (ipa) fetchedIpas.set(w, ipa); });
  }

  // Stem fallback ONLY inside already-fetched/local authentic stems when exact inflected form missed online lookup
  const getTokenIpa = (word) => {
    const k = String(word || '').toLowerCase().trim();
    if (localIpas.has(k)) return localIpas.get(k);
    if (fetchedIpas.has(k)) return fetchedIpas.get(k);
    return '';
  };

  for (const w of (vk.words || [])) {
    if (!w.phonetic || !w.phonetic.trim()) {
      const ipa = getTokenIpa(w.word);
      if (ipa) w.phonetic = ipa;
    }
  }
  let wcWithIpa = 0, wcWithVi = 0, wcTotal = 0;
  for (const c of (wc.clusters || [])) {
    for (const o of (c.options || [])) {
      wcTotal++;
      if (!o.phonetic) {
        const cleanOpt = String(o.word || '').replace(/^[A-D][.)]\s*/i, '').toLowerCase().trim();
        const direct = getTokenIpa(cleanOpt);
        if (direct) {
          o.phonetic = direct;
        } else {
          const parts = cleanOpt.split(/\s+/).filter(Boolean);
          if (parts.length === 2) {
            const p1 = getTokenIpa(parts[0]).replace(/^\/|\/$/g, '');
            const p2 = getTokenIpa(parts[1]).replace(/^\/|\/$/g, '');
            if (p1 && p2) o.phonetic = `/${p1} ${p2}/`;
          }
        }
      }
      if (o.phonetic && o.phonetic.trim()) wcWithIpa++;
      if (o.meaningVi && o.meaningVi.trim()) wcWithVi++;
    }
  }

  bank.writeJsonWithBrotli(vkPath, vk);
  bank.writeJsonWithBrotli(wcPath, wc);
  bank.writeJsonWithBrotli(path.join(OUT_DIR, 'strategy_notes.json'), buildStrategyNotes());

  const finalWithIpa = (vk.words || []).filter(w => w.phonetic && w.phonetic.trim()).length;
  const stillMissing = (vk.words || []).filter(w => !w.phonetic || !w.phonetic.trim()).map(w => w.word);
  console.log(JSON.stringify({
    killerTotal: vk.words.length,
    killerWithIpa: finalWithIpa,
    stillMissingCount: stillMissing.length,
    stillMissing,
    clustersTotal: wc.clusters.length,
    clusterOptsTotal: wcTotal,
    clusterOptsWithIpa: wcWithIpa,
    clusterOptsWithVi: wcWithVi,
    strategyNotesWritten: true
  }, null, 2));
}

main().catch(err => {
  console.error('[enrich-thpt-stage3] FATAL:', err);
  process.exit(1);
});
