(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  if (root && typeof root === 'object') {
    root.HskExamStudio = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const RADAR_AXES = [
    { key: 'listen', label: 'Nghe & Thanh' },
    { key: 'hanzi', label: 'Chữ Hán' },
    { key: 'vocab', label: 'Từ vựng' },
    { key: 'grammar', label: 'Ngữ pháp' },
    { key: 'read', label: 'Đọc & Dịch' }
  ];

  const examState = {
    data: null,
    dialogues: null,
    dialoguesByLevel: {},
    dialogueLevel: 1,
    dictTrie: null,
    placementAnswers: {},
    placementResult: null,
    subMode: 'reading', // 'reading' | 'dialogue' | 'ordering' | 'mock'
    activeDialogueIdx: 0,
    dialogueShowPinyin: true,
    dialogueAnswers: {},
    dialogueLookupToken: null,
    activePassageIdx: 0,
    readingAnswers: {},
    readingSubmitted: false,
    readingShowPinyin: false,
    highlightedSid: '',
    readingLookupToken: null,
    activeDrillIdx: 0,
    builtTokensByDrill: {},
    drillCheckedByDrill: {},
    mockLevel: 'hsk1',
    mockSet: 1,
    mockBank: null,
    mockRunning: false,
    mockSecondsLeft: 480,
    mockTimer: null,
    mockQuestions: [],
    mockAnswers: {},
    mockPlaysLeft: {},
    mockMeta: { label: 'HSK 1', maxScore: 200, passScore: 120 },
    mockSubmitted: false,
    hskkLevel: 'basic', // 'basic' | 'inter'
    hskkMode: 'repeat', // 'repeat' | 'topic'
    hskkRepeatIdx: 0,
    hskkTopicIdx: 0,
    writingIdx: 0,
    writingTexts: {},
    writingResults: {},
    writingShowSample: false,
    hskkListening: false,
    hskkTimer: null,
    hskkSecondsLeft: 10,
    hskkSpokenText: '',
    hskkStatus: '',
    hskkAudioUrl: ''
  };

  const HSKK_BANK = {
    basic: {
      label: 'HSKK Sơ cấp (kèm HSK 3)',
      repeats: [
        { zh: '我是越南人，我在学汉语。', py: 'Wǒ shì Yuènán rén, wǒ zài xué Hànyǔ.', vi: 'Tôi là người Việt Nam, tôi đang học tiếng Trung.' },
        { zh: '请问，去火车站怎么走？', py: 'Qǐngwèn, qù huǒchēzhàn zěnme zǒu?', vi: 'Xin hỏi, đi ga tàu hỏa đi như thế nào?' },
        { zh: '今天天气很好，我们去公园吧。', py: 'Jīntiān tiānqì hěn hǎo, wǒmen qù gōngyuán ba.', vi: 'Hôm nay thời tiết rất đẹp, chúng ta đi công viên nhé.' },
        { zh: '我每天早上七点起床吃早饭。', py: 'Wǒ měitiān zǎoshang qī diǎn qǐchuáng chī zǎofàn.', vi: 'Mỗi sáng tôi dậy lúc 7 giờ ăn sáng.' },
        { zh: '谢谢你的帮助，祝你工作顺利！', py: 'Xièxie nǐ de bāngzhù, zhù nǐ gōngzuò shùnlì!', vi: 'Cảm ơn sự giúp đỡ của bạn, chúc bạn công việc thuận lợi!' }
      ],
      topics: [
        {
          prompt: '请介绍一下你自己和你的家人。(Hãy giới thiệu bản thân và gia đình bạn.)',
          outline: [
            { zh: '我叫…，我是越南人，今年…岁。', vi: 'Tên, quốc tịch, tuổi' },
            { zh: '我家有四口人：爸爸、妈妈、哥哥和我。', vi: 'Số người trong gia đình' },
            { zh: '我爸爸是医生，我妈妈是老师，我是学生。', vi: 'Nghề nghiệp từng người' }
          ]
        },
        {
          prompt: '周末你常做什么？(Cuối tuần bạn thường làm gì?)',
          outline: [
            { zh: '周末我常常在家休息、看书。', vi: 'Nghỉ ngơi, đọc sách ở nhà' },
            { zh: '有时候我和朋友一起去喝茶、看电影。', vi: 'Đi uống trà, xem phim cùng bạn' },
            { zh: '晚上我还用手机复习汉语。', vi: 'Buổi tối ôn tập tiếng Trung' }
          ]
        }
      ]
    },
    inter: {
      label: 'HSKK Trung cấp (kèm HSK 4)',
      repeats: [
        { zh: '只要坚持每天练习，你的汉语水平就会提高。', py: 'Zhǐyào jiānchí měitiān liànxí, nǐ de Hànyǔ shuǐpíng jiù huì tígāo.', vi: 'Chỉ cần kiên trì luyện tập mỗi ngày, trình độ tiếng Trung của bạn sẽ nâng cao.' },
        { zh: '虽然工作很忙，但是我每天都会抽出半小时看书。', py: 'Suīrán gōngzuò hěn máng, dànshì wǒ měitiān dōu huì chōuchū bàn xiǎoshí kànshū.', vi: 'Tuy công việc rất bận nhưng mỗi ngày tôi đều dành nửa tiếng đọc sách.' },
        { zh: '与人交流时，认真倾听别人的意见非常重要。', py: 'Yǔ rén jiāoliú shí, rènzhēn qīngtīng biérén de yìjiàn fēicháng zhòngyào.', vi: 'Khi giao tiếp với người khác, chăm chú lắng nghe ý kiến của họ rất quan trọng.' },
        { zh: '无论遇到什么困难，我们都应该保持积极的心态。', py: 'Wúlùn yùdào shénme kùnnan, wǒmen dōu yīnggāi bǎochí jījí de xīntài.', vi: 'Dù gặp khó khăn gì, chúng ta đều nên giữ tâm thế tích cực.' }
      ],
      topics: [
        {
          prompt: '谈谈你学习汉语的方法和体会。(Hãy nói về phương pháp và cảm nhận khi học tiếng Trung.)',
          outline: [
            { zh: '我学汉语已经一年多了，刚开始觉得声调最难。', vi: 'Thời gian học & khó khăn ban đầu' },
            { zh: '后来我每天坚持听录音、跟读，并且多用中文造句。', vi: 'Phương pháp luyện nghe, nói nhại, đặt câu' },
            { zh: '现在我不仅能看懂短文，还能和中国朋友交流。', vi: 'Kết quả đạt được hiện tại' }
          ]
        },
        {
          prompt: '介绍一次令你难忘的旅行。(Kể về một chuyến du lịch đáng nhớ của bạn.)',
          outline: [
            { zh: '去年夏天，我和家人一起去了海边城市旅游。', vi: 'Thời gian, địa điểm, người đi cùng' },
            { zh: '那里的风景非常漂亮，海鲜也特别新鲜好吃。', vi: 'Cảnh đẹp & ẩm thực' },
            { zh: '那次旅行让我放松了心情，留下了美好的回忆。', vi: 'Cảm xúc & kỷ niệm đọng lại' }
          ]
        }
      ]
    }
  };

  function escapeHtml(str) {
    return String(str || '').replace(/[&<>"']/g, ch => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[ch]));
  }

  function scopedHskKey() {
    try {
      if (typeof window !== 'undefined' && window.AuthSyncManager && typeof window.AuthSyncManager._scopedKey === 'function') {
        return window.AuthSyncManager._scopedKey('hsk_telemetry_v1');
      }
    } catch (_) {}
    return 'hsk_telemetry_v1';
  }

  function loadTelemetry() {
    try {
      const raw = localStorage.getItem(scopedHskKey());
      return raw ? JSON.parse(raw) : {};
    } catch (_) {
      return {};
    }
  }

  function saveHskExamProgress(patch, xpGain = 0) {
    try {
      const key = scopedHskKey();
      const cur = loadTelemetry();
      const next = {
        ...cur,
        ...patch,
        mockScores: { ...(cur.mockScores || {}), ...(patch.mockScores || {}) }
      };
      localStorage.setItem(key, JSON.stringify(next));
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('hsk-telemetry-updated', { detail: next }));
        if (window.AuthSyncManager && typeof window.AuthSyncManager.saveUserData === 'function') {
          const xpPatch = xpGain > 0 && window.state ? { stats: { xp: Number(window.state.xp || 0) + xpGain } } : {};
          window.AuthSyncManager.saveUserData(xpPatch);
        }
      }
      return next;
    } catch (_) {
      return patch;
    }
  }

  // =========================================================================
  // PURE PLACEMENT SCORING & 5-AXIS HSK RADAR SVG ENGINE
  // =========================================================================

  function computePlacementResult(questions, answersMap) {
    const totals = {};
    const hits = {};
    RADAR_AXES.forEach(ax => { totals[ax.key] = 0; hits[ax.key] = 0; });

    let weightedHit = 0;
    let weightedMax = 0;
    let rawCorrect = 0;

    (questions || []).forEach(q => {
      const sk = totals[q.skill] !== undefined ? q.skill : 'vocab';
      const w = Math.max(1, Number(q.lv) || 1);
      totals[sk] += 1;
      weightedMax += w;
      if (Number(answersMap[q.id]) === Number(q.answer)) {
        hits[sk] += 1;
        weightedHit += w;
        rawCorrect += 1;
      }
    });

    const radar = {};
    RADAR_AXES.forEach(ax => {
      radar[ax.key] = totals[ax.key] > 0 ? Number((hits[ax.key] / totals[ax.key]).toFixed(2)) : 0;
    });

    const pct = questions.length > 0 ? Math.round((rawCorrect / questions.length) * 100) : 0;
    const weightedPct = weightedMax > 0 ? weightedHit / weightedMax : 0;

    let recommendedLevel = 0;
    if (weightedPct >= 0.86 && rawCorrect >= 13) recommendedLevel = 7; // HSK 7-9
    else if (weightedPct >= 0.72) recommendedLevel = 6;
    else if (weightedPct >= 0.58) recommendedLevel = 5;
    else if (weightedPct >= 0.44) recommendedLevel = 4;
    else if (weightedPct >= 0.30) recommendedLevel = 3;
    else if (weightedPct >= 0.16) recommendedLevel = 2;
    else if (rawCorrect >= 2) recommendedLevel = 1;

    const weakest = RADAR_AXES
      .map(ax => ({ ...ax, val: radar[ax.key] }))
      .sort((a, b) => a.val - b.val)[0];

    return {
      rawCorrect,
      total: questions.length,
      pct,
      recommendedLevel,
      radar,
      weakest
    };
  }

  function buildHskRadarSvg(radarMap) {
    const cx = 185;
    const cy = 148;
    const r = 80;
    const rings = [0.25, 0.5, 0.75, 1.0];
    const pts = RADAR_AXES.map((ax, i) => {
      const angle = -Math.PI / 2 + i * ((2 * Math.PI) / 5);
      const val = Math.max(0.08, Math.min(1.0, Number((radarMap && radarMap[ax.key]) || 0)));
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const anchor = cos > 0.35 ? 'start' : (cos < -0.35 ? 'end' : 'middle');
      const pad = anchor === 'middle' ? 20 : 14;
      return {
        ax,
        angle,
        val,
        anchor,
        x: cx + r * val * cos,
        y: cy + r * val * sin,
        lx: cx + (r + pad) * cos,
        ly: cy + (r + 22) * sin,
        ox: cx + r * cos,
        oy: cy + r * sin
      };
    });

    const ringPolys = rings.map(scale => {
      const coords = pts.map(p => `${(cx + r * scale * Math.cos(p.angle)).toFixed(1)},${(cy + r * scale * Math.sin(p.angle)).toFixed(1)}`).join(' ');
      return `<polygon points="${coords}" fill="none" stroke="rgba(148,163,184,0.35)" stroke-width="1"></polygon>`;
    }).join('');

    const spokes = pts.map(p => `<line x1="${cx}" y1="${cy}" x2="${p.ox.toFixed(1)}" y2="${p.oy.toFixed(1)}" stroke="rgba(148,163,184,0.35)" stroke-width="1"></line>`).join('');
    const dataPoly = pts.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
    const dots = pts.map(p => {
      const weak = Number((radarMap && radarMap[p.ax.key]) || 0) < 0.5;
      return `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${weak ? 5.5 : 4.5}" fill="${weak ? '#EA580C' : '#E11D48'}" stroke="#FFFFFF" stroke-width="1.5"></circle>`;
    }).join('');
    const labels = pts.map(p => {
      const pct = Math.round(Number((radarMap && radarMap[p.ax.key]) || 0) * 100);
      return `<text x="${p.lx.toFixed(1)}" y="${p.ly.toFixed(1)}" text-anchor="${p.anchor}" dominant-baseline="middle" font-size="10.5" font-weight="800" fill="currentColor">${escapeHtml(p.ax.label)} (${pct}%)</text>`;
    }).join('');

    return `
      <svg id="hskSkillRadarSvg" viewBox="0 0 370 296" class="w-full max-w-[360px] mx-auto text-slate-700 dark:text-slate-200" aria-label="Biểu đồ Radar 5 kỹ năng HSK">
        ${ringPolys}
        ${spokes}
        <polygon points="${dataPoly}" fill="rgba(225, 29, 72, 0.20)" stroke="#E11D48" stroke-width="2.2"></polygon>
        ${dots}
        ${labels}
      </svg>
    `;
  }

  function deterministicShuffle(tokens, seedStr) {
    const arr = tokens.slice();
    let seed = 0;
    for (let i = 0; i < seedStr.length; i++) seed = (seed * 31 + seedStr.charCodeAt(i)) >>> 0;
    for (let i = arr.length - 1; i > 0; i--) {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      const j = seed % (i + 1);
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    if (arr.join('') === tokens.join('') && arr.length > 1) {
      const last = arr.pop();
      arr.unshift(last);
    }
    return arr;
  }

  function gradeSentenceDrill(builtTokens, expectedAnswer) {
    const normalize = s => String(s || '').replace(/\s+/g, '').trim();
    const userStr = normalize(Array.isArray(builtTokens) ? builtTokens.join('') : builtTokens);
    const ansStr = normalize(expectedAnswer);
    return {
      ok: userStr.length > 0 && userStr === ansStr,
      userStr,
      ansStr
    };
  }

  // =========================================================================
  // DATA LOADERS & SEGMENTED RENDERING
  // =========================================================================

  async function ensureExamsData() {
    if (!examState.data) {
      const res = await fetch('/data/hsk/exams_hsk.json');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      examState.data = await res.json();
    }
    if (!examState.dictTrie) {
      if (typeof window !== 'undefined' && !window.HskSegmenter && window.DocumentToolkit && typeof window.DocumentToolkit.loadScript === 'function') {
        await window.DocumentToolkit.loadScript('/js/hsk-segmenter.js?v=20261206_hsk_h4');
      }
      if (typeof window !== 'undefined' && window.HskSegmenter) {
        const dRes = await fetch('/data/hsk/dict_zh_vi.json');
        if (dRes.ok) examState.dictTrie = window.HskSegmenter.createFromDictionary(await dRes.json());
      }
    }
    return examState.data;
  }

  function renderSegmentedReadingSentence(text) {
    if (!examState.dictTrie) return escapeHtml(text);
    const tokens = examState.dictTrie.segment(text);
    const out = [];
    for (let i = 0; i < tokens.length; i++) {
      const tok = tokens[i];
      if (!tok.isHanzi) { out.push(escapeHtml(tok.text)); continue; }
      const payload = escapeHtml(JSON.stringify({ text: tok.text, p: tok.p, hv: tok.hv, vi: tok.vi }));
      const inner = examState.readingShowPinyin && tok.p
        ? `<ruby>${escapeHtml(tok.text)}<rt class="text-[10px] font-bold text-[#A62B21] select-none">${escapeHtml(tok.p)}</rt></ruby>`
        : escapeHtml(tok.text);
      const btn = `<button type="button" data-read-tok='${payload}' class="inline px-0.5 rounded hover:bg-amber-200/80 dark:hover:bg-amber-700/60 border-b border-dotted border-amber-500/60 cursor-pointer transition">${inner}</button>`;
      const next = tokens[i + 1];
      if (next && !next.isHanzi && /^[。！？，,!?.；;：:、]/.test(next.text)) {
        out.push(`<span class="whitespace-nowrap">${btn}${escapeHtml(next.text)}</span>`);
        i++;
      } else {
        out.push(btn);
      }
    }
    return out.join('');
  }

  // =========================================================================
  // VIEW A: PLACEMENT TEST & 5-AXIS SKILL RADAR
  // =========================================================================

  async function renderPlacementTab(body, ctx) {
    const data = await ensureExamsData();
    const questions = data.placementTest || [];
    const tel = loadTelemetry();
    const savedResult = examState.placementResult || (tel.skillRadar ? {
      rawCorrect: (tel.mockScores && tel.mockScores.placement && tel.mockScores.placement.correct) || 0,
      total: questions.length,
      pct: (tel.mockScores && tel.mockScores.placement && tel.mockScores.placement.pct) || 0,
      recommendedLevel: Number(tel.placementLevel || 0),
      radar: tel.skillRadar,
      weakest: RADAR_AXES.map(ax => ({ ...ax, val: tel.skillRadar[ax.key] || 0 })).sort((a, b) => a.val - b.val)[0]
    } : null);

    const answeredCount = questions.filter(q => examState.placementAnswers[q.id] !== undefined).length;

    body.innerHTML = `
      <div class="hsk-split-2col">
        <div class="space-y-4 min-w-0">
          <div class="hsk-paper-card p-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 class="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">Bài kiểm tra Định bậc HSK 1 → 9 (15 câu)</h2>
              <p class="text-sm text-slate-500 dark:text-slate-400 mt-0.5">Đo 5 trục năng lực: Nghe thanh điệu · Chữ Hán · Từ vựng · Ngữ pháp · Đọc dịch</p>
            </div>
            <span class="px-3 py-1.5 rounded-full bg-rose-50 dark:bg-rose-950 text-rose-700 dark:text-amber-300 text-sm font-black">Đã chọn ${answeredCount}/${questions.length}</span>
          </div>

          <div class="space-y-3 overflow-y-auto pr-1" style="max-height:calc(100dvh - 280px)">
            ${questions.map((q, idx) => {
              const picked = examState.placementAnswers[q.id];
              const isSubmitted = !!examState.placementResult;
              return `
                <article class="hsk-paper-card p-4 space-y-3">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <span class="text-base font-extrabold text-slate-900 dark:text-white">Câu ${idx + 1}. ${escapeHtml(q.prompt)}</span>
                    <span class="hsk-room-badge-pill shrink-0">HSK ${q.lv >= 7 ? '7–9' : q.lv}</span>
                  </div>
                  ${q.pinyinAudio ? `<button type="button" data-pl-py="${escapeHtml(q.pinyinAudio)}" class="hsk-btn-son px-4 py-2 rounded-xl text-sm font-bold cursor-pointer">🔊 Nghe âm tiết mẫu</button>` : ''}
                  ${q.wordAudio ? `<button type="button" data-pl-word="${escapeHtml(q.wordAudio)}" class="hsk-btn-son px-4 py-2 rounded-xl text-sm font-bold cursor-pointer">🔊 Nghe phát âm bản xứ</button>` : ''}
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    ${q.options.map((opt, oi) => {
                      let cls = 'hsk-sub-card';
                      if (isSubmitted) {
                        if (oi === q.answer) cls = 'bg-emerald-600 text-white border-emerald-600';
                        else if (Number(picked) === oi) cls = 'hsk-btn-son border-transparent';
                      } else if (Number(picked) === oi) {
                        cls = 'hsk-char-tile-sel';
                      }
                      return `<button type="button" data-pl-qid="${escapeHtml(q.id)}" data-pl-opt="${oi}" class="text-left px-4 py-3 rounded-xl border text-sm sm:text-base font-bold cursor-pointer ${cls}">${String.fromCharCode(65 + oi)}. ${escapeHtml(opt)}</button>`;
                    }).join('')}
                  </div>
                  ${isSubmitted ? `<div class="text-sm font-semibold text-emerald-700 dark:text-emerald-300 bg-emerald-50/70 dark:bg-emerald-950/40 px-3 py-2 rounded-lg">${escapeHtml(q.explain)}</div>` : ''}
                </article>`;
            }).join('')}
          </div>

          <div class="flex flex-wrap items-center gap-2.5">
            <button type="button" id="hskSubmitPlacementBtn" class="hsk-btn-son flex-1 py-3 px-5 rounded-xl text-sm sm:text-base font-extrabold cursor-pointer shadow-xs">🎯 Chấm Định Bậc &amp; Vẽ Radar 5 Kỹ Năng</button>
            <button type="button" id="hskResetPlacementBtn" class="hsk-btn-paper py-3 px-5 rounded-xl text-sm font-bold cursor-pointer">↺ Làm lại</button>
          </div>
        </div>

        <!-- RIGHT: 5-AXIS SKILL RADAR & PLACEMENT VERDICT -->
        <div class="hsk-sticky-right hsk-paper-card p-4 sm:p-5 space-y-4 min-w-0">
          <div class="text-center space-y-1">
            <span class="text-[11px] font-black uppercase tracking-wider text-rose-700 dark:text-amber-300">Biểu đồ năng lực Tiếng Trung</span>
            <h3 class="text-base font-extrabold text-slate-900 dark:text-white">
              ${savedResult ? `Trình độ đề xuất: HSK ${savedResult.recommendedLevel >= 7 ? '7–9' : savedResult.recommendedLevel} (${savedResult.rawCorrect}/${savedResult.total} câu · ${savedResult.pct}%)` : 'Chưa chấm bài — hoàn thành 15 câu để vẽ Radar'}
            </h3>
          </div>

          ${buildHskRadarSvg(savedResult ? savedResult.radar : { listen: 0.2, hanzi: 0.2, vocab: 0.2, grammar: 0.2, read: 0.2 })}

          ${savedResult ? `
            <div class="rounded-xl p-3 bg-amber-50/90 dark:bg-slate-800 border border-amber-200 dark:border-slate-700 text-xs space-y-1.5">
              <div><strong>Điểm yếu cần ưu tiên:</strong> <span class="text-rose-700 dark:text-amber-300 font-extrabold">${escapeHtml(savedResult.weakest.label)} (${Math.round(savedResult.weakest.val * 100)}%)</span></div>
              <div><strong>Lộ trình khuyến nghị:</strong> ${savedResult.recommendedLevel === 0 ? 'Bắt đầu ngay tại HSK 0 Pinyin & Tập Viết Nét cơ bản.' : `Vào học thẳng kho Từ vựng & Ngữ pháp HSK ${savedResult.recommendedLevel >= 7 ? '7–9' : savedResult.recommendedLevel}.`}</div>
            </div>
            <div class="flex flex-wrap gap-2">
              <button type="button" id="hskJumpPlacementTargetBtn" class="flex-1 py-2 px-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-extrabold cursor-pointer">
                👉 Học ngay ${savedResult.recommendedLevel === 0 ? 'HSK 0 Pinyin' : 'HSK ' + (savedResult.recommendedLevel >= 7 ? '7–9' : savedResult.recommendedLevel)}
              </button>
              <button type="button" id="hskGoReadingFromPlacementBtn" class="py-2 px-3 rounded-xl bg-slate-900 dark:bg-slate-700 text-white text-xs font-bold cursor-pointer">📰 Luyện đọc chia đôi →</button>
            </div>
          ` : `
            <p class="text-xs text-slate-500 dark:text-slate-400 text-center">Mẹo: Chọn xong các câu ở cột trái rồi bấm <strong>Chấm Định Bậc</strong> để lưu hạng và mở khóa biểu đồ Radar đồng bộ lên tài khoản.</p>
          `}
        </div>
      </div>
    `;

    body.querySelectorAll('[data-pl-py]').forEach(btn => {
      btn.addEventListener('click', () => ctx.playPinyinFile(btn.getAttribute('data-pl-py')));
    });
    body.querySelectorAll('[data-pl-word]').forEach(btn => {
      btn.addEventListener('click', () => ctx.playCharAudio({ audio: btn.getAttribute('data-pl-word') }));
    });
    body.querySelectorAll('[data-pl-qid]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (examState.placementResult) return;
        examState.placementAnswers[btn.getAttribute('data-pl-qid')] = Number(btn.getAttribute('data-pl-opt'));
        renderPlacementTab(body, ctx);
      });
    });

    const subBtn = document.getElementById('hskSubmitPlacementBtn');
    if (subBtn) subBtn.addEventListener('click', () => {
      const result = computePlacementResult(questions, examState.placementAnswers);
      examState.placementResult = result;
      saveHskExamProgress({
        placementLevel: result.recommendedLevel,
        skillRadar: result.radar,
        mockScores: { placement: { correct: result.rawCorrect, total: result.total, pct: result.pct, at: Date.now() } }
      }, 25);
      renderPlacementTab(body, ctx);
    });

    const resetBtn = document.getElementById('hskResetPlacementBtn');
    if (resetBtn) resetBtn.addEventListener('click', () => {
      examState.placementAnswers = {};
      examState.placementResult = null;
      renderPlacementTab(body, ctx);
    });

    const jumpBtn = document.getElementById('hskJumpPlacementTargetBtn');
    if (jumpBtn && savedResult) jumpBtn.addEventListener('click', () => {
      ctx.switchToTab(savedResult.recommendedLevel === 0 ? 'pinyin' : 'vocab', savedResult.recommendedLevel || 1);
    });
    const readBtn = document.getElementById('hskGoReadingFromPlacementBtn');
    if (readBtn) readBtn.addEventListener('click', () => ctx.switchToTab('exam'));
  }

  // =========================================================================
  // VIEW B: SPLIT-SCREEN READING + SENTENCE ORDERING & TRANSLATION
  // =========================================================================

  async function ensureDialoguesData(lv) {
    const n = Math.min(6, Math.max(1, Number(lv || examState.dialogueLevel) || 1));
    if (!examState.dialoguesByLevel[n]) {
      try {
        const res = await fetch(`/data/hsk/dialogues_h${n}.json`);
        examState.dialoguesByLevel[n] = res.ok ? await res.json() : [];
      } catch (_) {
        examState.dialoguesByLevel[n] = [];
      }
    }
    examState.dialogues = examState.dialoguesByLevel[n];
    if (!examState.dictTrie) {
      await ensureExamsData();
    }
    return examState.dialogues;
  }

  async function ensureMockBank() {
    if (examState.mockBank) return examState.mockBank;
    try {
      const [r14, r56, rs2] = await Promise.all([
        fetch('/data/hsk/mock_exams_h1_4.json'),
        fetch('/data/hsk/mock_exams_h5_6.json').catch(() => null),
        fetch('/data/hsk/mock_exams_set2.json').catch(() => null)
      ]);
      const b14 = r14 && r14.ok ? await r14.json() : {};
      const b56 = r56 && r56.ok ? await r56.json() : {};
      const bs2 = rs2 && rs2.ok ? await rs2.json() : {};
      examState.mockBank = Object.assign({}, b14, b56, bs2);
    } catch (_) {
      examState.mockBank = {};
    }
    return examState.mockBank;
  }

  async function renderExamTab(body, ctx) {
    const [data, dialogues, mockBank] = await Promise.all([ensureExamsData(), ensureDialoguesData(examState.dialogueLevel), ensureMockBank()]);
    const passages = data.splitPassages || [];
    const drills = data.sentenceDrills || [];
    const safePassageIdx = Math.max(0, Math.min(passages.length - 1, Number(examState.activePassageIdx) || 0));
    const safeDrillIdx = Math.max(0, Math.min(drills.length - 1, Number(examState.activeDrillIdx) || 0));
    const safeDlgIdx = dialogues.length ? Math.max(0, Math.min(dialogues.length - 1, Number(examState.activeDialogueIdx) || 0)) : 0;
    examState.activePassageIdx = safePassageIdx;
    examState.activeDrillIdx = safeDrillIdx;
    examState.activeDialogueIdx = safeDlgIdx;
    const curPassage = passages[safePassageIdx] || passages[0];
    const curDialogue = dialogues[safeDlgIdx] || null;
    const isGuided = !!(ctx && ctx.roadmapStep);
    const hideChrome = !!(ctx && ctx.hideChrome);
    const cleanTopic = !!(ctx && ctx.cleanTopicMode);
    const parseLvNum = p => {
      const m = String((p && p.level) || '').match(/\d+/);
      return m ? Number(m[0]) : 99;
    };
    const sortedPassages = passages.map((p, origIdx) => ({ p, origIdx, lv: parseLvNum(p) }))
      .sort((a, b) => a.lv - b.lv || a.origIdx - b.origIdx);
    const curSortedPos = Math.max(0, sortedPassages.findIndex(item => item.origIdx === safePassageIdx));
    const readingPickerHtml = `
      <div class="hsk-inline-picker">
        <button type="button" id="hskPassagePrevBtn" class="hsk-btn-paper px-2.5 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer disabled:opacity-40" ${curSortedPos <= 0 ? 'disabled' : ''}>← Trước</button>
        <select id="hskPassageSelect" class="hsk-inline-select" aria-label="Chọn bài đọc HSK">
          ${sortedPassages.map((item, dispIdx) => `<option value="${item.origIdx}" ${item.origIdx === safePassageIdx ? 'selected' : ''}>B${dispIdx + 1} · ${escapeHtml((item.p.level || '').split(' · ')[0])} — ${escapeHtml(item.p.title || '')}</option>`).join('')}
        </select>
        <button type="button" id="hskPassageNextBtn" class="hsk-btn-paper px-2.5 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer disabled:opacity-40" ${curSortedPos >= sortedPassages.length - 1 ? 'disabled' : ''}>Sau →</button>
      </div>
    `;
    const dialoguePickerHtml = dialogues.length ? `
      <div class="hsk-inline-picker">
        <div class="inline-flex flex-wrap items-center gap-1 pr-2 mr-1 border-r border-amber-900/20">
          ${[1, 2, 3, 4, 5, 6].map(lv => `
            <button type="button" data-dlg-level="${lv}" class="px-2.5 py-1 rounded-lg text-xs font-extrabold border cursor-pointer ${Number(examState.dialogueLevel) === lv ? 'hsk-tab-active' : 'hsk-sub-card'}">HSK ${lv}</button>
          `).join('')}
        </div>
        <button type="button" id="hskDlgPrevBtn" class="hsk-btn-paper px-2.5 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer disabled:opacity-40" ${safeDlgIdx <= 0 ? 'disabled' : ''}>←</button>
        <select id="hskDialogueSelect" class="hsk-inline-select" aria-label="Chọn chủ đề hội thoại HSK">
          ${dialogues.map((d, idx) => `<option value="${idx}" ${idx === safeDlgIdx ? 'selected' : ''}>CĐ ${idx + 1} — ${escapeHtml(d.title || d.topic || '')}</option>`).join('')}
        </select>
        <button type="button" id="hskDlgNextBtn" class="hsk-btn-paper px-2.5 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer disabled:opacity-40" ${safeDlgIdx >= dialogues.length - 1 ? 'disabled' : ''}>→</button>
      </div>
    ` : '';

    const bodyWrapCls = (cleanTopic && (examState.subMode === 'ordering' || (examState.subMode === 'mock' && !examState.mockQuestions.length)))
      ? 'hsk-center-stage'
      : 'space-y-4 w-full';
    body.innerHTML = `
      <div class="${bodyWrapCls}">
        ${isGuided ? `
          <div id="hskExamGuidedInfoBar" class="hsk-paper-card px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
            <span class="hsk-stage-pill px-2.5 py-1 rounded-lg text-xs font-extrabold">🔒 Lộ trình · ${
              examState.subMode === 'reading' ? `Đọc hiểu (${escapeHtml((curPassage && curPassage.level) || 'HSK')})` :
              examState.subMode === 'dialogue' ? `Hội thoại A/B (HSK ${examState.dialogueLevel})` :
              examState.subMode === 'ordering' ? 'Sắp xếp câu & Dịch Việt–Trung' :
              examState.subMode === 'writing' ? 'Luyện Viết HSK' :
              examState.subMode === 'hskk' ? 'Luyện Nói HSKK' : 'Thi Thử HSK'
            }</span>
            <span class="text-xs font-bold text-slate-600 dark:text-slate-300 truncate">${escapeHtml(
              examState.subMode === 'reading' ? ((curPassage && curPassage.title) || '') :
              examState.subMode === 'dialogue' ? ((curDialogue && curDialogue.title) || '') : ''
            )}</span>
          </div>
        ` : hideChrome ? (
          cleanTopic ? ''
          : examState.subMode === 'reading' ? `<div class="hsk-paper-card px-3.5 py-2.5">${readingPickerHtml}</div>`
          : examState.subMode === 'dialogue' ? `<div class="hsk-paper-card px-3.5 py-2.5">${dialoguePickerHtml}</div>`
          : ''
        ) : `
        <div class="hsk-paper-card flex flex-wrap items-center justify-between gap-2 p-3">
          <div class="hsk-tabs-wrap inline-flex flex-wrap p-1 rounded-xl gap-1">
            <button type="button" data-exam-sub="reading" class="px-3 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer ${examState.subMode === 'reading' ? 'hsk-tab-active shadow-2xs' : 'hsk-tab-idle'}">📰 Đọc hiểu chia đôi màn hình (HSK 1–9)</button>
            <button type="button" data-exam-sub="dialogue" class="px-3 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer ${examState.subMode === 'dialogue' ? 'hsk-tab-active shadow-2xs' : 'hsk-tab-idle'}">💬 Hội thoại A/B (HSK 1–6)</button>
            <button type="button" data-exam-sub="ordering" class="px-3 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer ${examState.subMode === 'ordering' ? 'hsk-tab-active shadow-2xs' : 'hsk-tab-idle'}">🧩 Sắp xếp câu &amp; Dịch Việt–Trung</button>
            <button type="button" data-exam-sub="writing" class="px-3 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer ${examState.subMode === 'writing' ? 'hsk-tab-active shadow-2xs' : 'hsk-tab-idle'}">✍️ Luyện Viết (HSK 3–6)</button>
            <button type="button" data-exam-sub="mock" class="px-3 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer ${examState.subMode === 'mock' ? 'hsk-tab-active shadow-2xs' : 'hsk-tab-idle'}">⏱️ Thi Thử HSK (Bấm giờ)</button>
            <button type="button" data-exam-sub="hskk" class="px-3 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer ${examState.subMode === 'hskk' ? 'hsk-tab-active shadow-2xs' : 'hsk-tab-idle'}">🎤 Luyện Nói HSKK</button>
          </div>
          ${examState.subMode === 'reading' ? readingPickerHtml : examState.subMode === 'dialogue' ? dialoguePickerHtml : ''}
        </div>
        `}

        ${examState.subMode === 'reading'
          ? renderReadingSplitMarkup(curPassage)
          : (examState.subMode === 'dialogue'
            ? renderDialogueMarkup(curDialogue)
            : (examState.subMode === 'mock'
              ? renderMockExamMarkup(data, mockBank, cleanTopic)
              : (examState.subMode === 'hskk' ? renderHskkMarkup() : (examState.subMode === 'writing' ? renderWritingMarkup() : renderSentenceDrillsMarkup(drills, cleanTopic)))))}
      </div>
    `;

    body.querySelectorAll('[data-exam-sub]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (examState.mockTimer && btn.getAttribute('data-exam-sub') !== 'mock') {
          clearInterval(examState.mockTimer);
          examState.mockTimer = null;
          examState.mockRunning = false;
        }
        examState.subMode = btn.getAttribute('data-exam-sub');
        renderExamTab(body, ctx);
      });
    });

    const passSel = document.getElementById('hskPassageSelect');
    if (passSel) passSel.addEventListener('change', () => {
      examState.activePassageIdx = Number(passSel.value) || 0;
      examState.readingSubmitted = false;
      examState.highlightedSid = '';
      examState.readingLookupToken = null;
      renderExamTab(body, ctx);
    });
    const passPrev = document.getElementById('hskPassagePrevBtn');
    if (passPrev) passPrev.addEventListener('click', () => {
      if (curSortedPos <= 0) return;
      examState.activePassageIdx = sortedPassages[curSortedPos - 1].origIdx;
      examState.readingSubmitted = false;
      examState.highlightedSid = '';
      examState.readingLookupToken = null;
      renderExamTab(body, ctx);
    });
    const passNext = document.getElementById('hskPassageNextBtn');
    if (passNext) passNext.addEventListener('click', () => {
      if (curSortedPos >= sortedPassages.length - 1) return;
      examState.activePassageIdx = sortedPassages[curSortedPos + 1].origIdx;
      examState.readingSubmitted = false;
      examState.highlightedSid = '';
      examState.readingLookupToken = null;
      renderExamTab(body, ctx);
    });
    const dlgSel = document.getElementById('hskDialogueSelect');
    if (dlgSel) dlgSel.addEventListener('change', () => {
      examState.activeDialogueIdx = Number(dlgSel.value) || 0;
      examState.dialogueLookupToken = null;
      renderExamTab(body, ctx);
    });
    const dlgPrev = document.getElementById('hskDlgPrevBtn');
    if (dlgPrev) dlgPrev.addEventListener('click', () => {
      if (safeDlgIdx <= 0) return;
      examState.activeDialogueIdx = safeDlgIdx - 1;
      examState.dialogueLookupToken = null;
      renderExamTab(body, ctx);
    });
    const dlgNext = document.getElementById('hskDlgNextBtn');
    if (dlgNext) dlgNext.addEventListener('click', () => {
      if (safeDlgIdx >= dialogues.length - 1) return;
      examState.activeDialogueIdx = safeDlgIdx + 1;
      examState.dialogueLookupToken = null;
      renderExamTab(body, ctx);
    });

    if (examState.subMode === 'reading') {
      bindReadingEvents(body, curPassage, ctx);
    } else if (examState.subMode === 'dialogue') {
      bindDialogueEvents(body, curDialogue, ctx);
    } else if (examState.subMode === 'mock') {
      bindMockEvents(body, data, mockBank, ctx);
    } else if (examState.subMode === 'hskk') {
      bindHskkEvents(body, ctx);
    } else if (examState.subMode === 'writing') {
      bindWritingEvents(body, ctx);
    } else {
      bindOrderingEvents(body, drills, ctx);
    }
  }

  function renderDialogueMarkup(dlg) {
    if (!dlg) return '<div class="hsk-paper-card p-6 text-center text-xs text-slate-500">Chưa có dữ liệu hội thoại.</div>';
    const dAns = examState.dialogueAnswers[dlg.id] || {};
    const correctN = (dlg.questions || []).reduce((acc, q) => acc + (Number(dAns[q.id]) === Number(q.answer) ? 1 : 0), 0);
    const totalQ = (dlg.questions || []).length;
    const sealsHtml = Array.from({ length: totalQ }, (_, i) => {
      const earned = i < correctN;
      return `<span class="hsk-seal-stamp ${earned ? 'is-earned' : ''}" aria-hidden="true">${earned ? '✓' : '印'}</span>`;
    }).join('');
    const prevShow = examState.readingShowPinyin;
    examState.readingShowPinyin = examState.dialogueShowPinyin;
    const linesHtml = (dlg.lines || []).map((ln, idx) => {
      const isB = ln.speaker === 'B';
      return `
        <div class="hsk-sub-card p-4 flex items-start gap-3.5 ${isB ? 'bg-[#F5FBF8] dark:bg-slate-800/80 border-[#B8DDD0]' : ''}">
          <span class="w-9 h-9 rounded-full grid place-items-center text-sm font-black shrink-0" style="background:${isB ? '#D7EFE6' : '#EFE0C8'};color:${isB ? '#2F6F5E' : '#A62B21'}">${escapeHtml(ln.speaker)}</span>
          <div class="flex-1 min-w-0">
            <div class="hsk-dialogue-zh">${renderSegmentedReadingSentence(ln.zh)}</div>
            <div class="text-sm font-semibold text-slate-500 dark:text-slate-300 mt-1">${escapeHtml(ln.vi)}</div>
          </div>
          <button type="button" data-play-dlg-line="${idx}" class="hsk-btn-paper px-3 py-2 rounded-xl text-sm font-bold cursor-pointer shrink-0" title="Nghe câu này">🔊</button>
        </div>
      `;
    }).join('');
    examState.readingShowPinyin = prevShow;

    return `
      <div id="hskDialogueStage" class="hsk-pinyin-2col">
        <!-- LEFT: ONLY DIALOGUE A/B -->
        <section class="hsk-paper-card p-4 sm:p-5 space-y-3 min-w-0">
          <div class="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-amber-900/10">
            <div>
              <span class="hsk-kicker">💬 HỘI THOẠI TÌNH HUỐNG · ${escapeHtml(dlg.topic)}</span>
              <div class="text-xs font-bold text-slate-600 dark:text-slate-300 mt-0.5">🎯 ${escapeHtml(dlg.goal)}</div>
            </div>
            <div class="flex items-center gap-1.5 shrink-0">
              <button type="button" id="hskDialoguePinyinBtn" class="px-2.5 py-1.5 rounded-lg text-[11px] font-extrabold cursor-pointer ${examState.dialogueShowPinyin ? 'hsk-btn-son' : 'hsk-btn-paper'}">${examState.dialogueShowPinyin ? '🔤 Ẩn Pinyin' : '🔤 Hiện Pinyin'}</button>
              <button type="button" id="hskDialoguePlayAllBtn" class="hsk-btn-bronze px-2.5 py-1.5 rounded-lg text-[11px] font-extrabold cursor-pointer">🔊 Nghe cả hội thoại</button>
            </div>
          </div>
          <div class="space-y-2.5">${linesHtml}</div>
          ${examState.dialogueLookupToken ? `
            <div id="hskDlgLookupCard" class="hsk-sub-card p-3 flex flex-wrap items-center justify-between gap-2" style="background:#FFF8EC;border-color:#D4B483">
              <div>
                <span class="text-lg font-black mr-2" style="color:#A62B21">${escapeHtml(examState.dialogueLookupToken.text)}</span>
                <span class="text-xs font-extrabold">${escapeHtml(examState.dialogueLookupToken.p || '—')} · HV: ${escapeHtml(examState.dialogueLookupToken.hv || '—')}</span>
                <div class="text-xs text-slate-600">${escapeHtml(examState.dialogueLookupToken.vi || 'Chưa có nghĩa Việt')}</div>
              </div>
              <button type="button" id="hskDlgTokCloseBtn" class="hsk-btn-paper px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer">Đóng</button>
            </div>
          ` : ''}
        </section>

        <!-- RIGHT: ONLY COMPREHENSION QUIZ -->
        <section class="hsk-paper-card p-4 sm:p-5 space-y-3 min-w-0 hsk-pinyin-sticky">
          <div class="flex items-center justify-between gap-2">
            <div>
              <h2 class="text-sm font-extrabold" style="color:#A62B21">🎯 Kiểm tra Hiểu Hội Thoại</h2>
              <p class="text-[11.5px] font-semibold text-slate-600 dark:text-slate-300">Trả lời ${totalQ} câu dựa vào đoạn đối đáp bên trái:</p>
            </div>
            <div class="flex items-center gap-1 shrink-0">${sealsHtml}</div>
          </div>
          <div class="space-y-3.5">
            ${(dlg.questions || []).map((q, qi) => {
              const picked = dAns[q.id];
              return `
                <article class="hsk-sub-card p-4 space-y-2.5">
                  <div class="text-sm sm:text-base font-extrabold leading-snug">${qi + 1}. ${escapeHtml(q.prompt)}</div>
                  <div class="space-y-2">
                    ${(q.options || []).map((opt, oi) => {
                      let cls = 'hsk-sub-card';
                      if (picked !== undefined) {
                        if (oi === q.answer) cls = 'bg-emerald-600 text-white border-emerald-600';
                        else if (Number(picked) === oi) cls = 'hsk-btn-son border-transparent';
                      }
                      return `<button type="button" data-dlg-qid="${escapeHtml(q.id)}" data-dlg-opt="${oi}" class="w-full text-left px-4 py-3 rounded-xl border text-sm sm:text-base font-bold cursor-pointer transition ${cls}">${String.fromCharCode(65 + oi)}. ${escapeHtml(opt)}</button>`;
                    }).join('')}
                  </div>
                  ${picked !== undefined ? `<div class="text-sm font-bold text-emerald-700 dark:text-emerald-300 leading-relaxed">${escapeHtml(q.explain || '')}</div>` : ''}
                </article>
              `;
            }).join('')}
          </div>
        </section>
      </div>
    `;
  }

  function bindDialogueEvents(body, dlg, ctx) {
    body.querySelectorAll('[data-dlg-level]').forEach(btn => {
      btn.addEventListener('click', () => {
        examState.dialogueLevel = Math.min(6, Math.max(1, Number(btn.getAttribute('data-dlg-level')) || 1));
        examState.dialogueLookupToken = null;
        renderExamTab(body, ctx);
      });
    });
    body.querySelectorAll('[data-pick-dlg]').forEach(btn => {
      btn.addEventListener('click', () => {
        examState.activeDialogueIdx = Number(btn.getAttribute('data-pick-dlg')) || 0;
        examState.dialogueLookupToken = null;
        renderExamTab(body, ctx);
      });
    });
    const pyBtn = document.getElementById('hskDialoguePinyinBtn');
    if (pyBtn) pyBtn.addEventListener('click', () => {
      examState.dialogueShowPinyin = !examState.dialogueShowPinyin;
      renderExamTab(body, ctx);
    });
    const playAll = document.getElementById('hskDialoguePlayAllBtn');
    if (playAll && dlg) playAll.addEventListener('click', () => {
      const fullZh = (dlg.lines || []).map(l => l.zh).join(' ');
      const fullPy = (dlg.lines || []).map(l => l.py).join(' ');
      ctx.playCharAudio({ s: fullZh, p: fullPy, audioUrl: dlg.audioUrl || '', lv: examState.dialogueLevel });
    });
    body.querySelectorAll('[data-play-dlg-line]').forEach(btn => {
      btn.addEventListener('click', () => {
        const ln = dlg && dlg.lines ? dlg.lines[Number(btn.getAttribute('data-play-dlg-line'))] : null;
        if (ln) ctx.playCharAudio({ s: ln.zh, p: ln.py, audioUrl: ln.audioUrl || '', lv: examState.dialogueLevel });
      });
    });
    body.querySelectorAll('[data-read-tok]').forEach(btn => {
      btn.addEventListener('click', () => {
        try {
          examState.dialogueLookupToken = JSON.parse(btn.getAttribute('data-read-tok'));
          ctx.playCharAudio({ s: examState.dialogueLookupToken.text || '', p: examState.dialogueLookupToken.p || '' });
          renderExamTab(body, ctx);
        } catch (_) {}
      });
    });
    const tokClose = document.getElementById('hskDlgTokCloseBtn');
    if (tokClose) tokClose.addEventListener('click', () => {
      examState.dialogueLookupToken = null;
      renderExamTab(body, ctx);
    });
    body.querySelectorAll('[data-dlg-qid]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (!dlg) return;
        const qid = btn.getAttribute('data-dlg-qid');
        if (!examState.dialogueAnswers[dlg.id]) examState.dialogueAnswers[dlg.id] = {};
        if (examState.dialogueAnswers[dlg.id][qid] !== undefined) return;
        examState.dialogueAnswers[dlg.id][qid] = Number(btn.getAttribute('data-dlg-opt'));
        const qs = dlg.questions || [];
        const ansMap = examState.dialogueAnswers[dlg.id];
        if (qs.length > 0 && qs.every(q => ansMap[q.id] !== undefined)) {
          const correctN = qs.reduce((acc, q) => acc + (Number(ansMap[q.id]) === Number(q.answer) ? 1 : 0), 0);
          saveHskExamProgress({
            mockScores: {
              [dlg.id]: {
                correct: correctN,
                total: qs.length,
                passed: (correctN / qs.length) >= 0.70,
                at: Date.now()
              }
            }
          }, correctN * 6);
        }
        renderExamTab(body, ctx);
      });
    });
  }

  function renderReadingSplitMarkup(passage) {
    const pAnswers = examState.readingAnswers[passage.id] || {};
    const score = passage.questions.reduce((acc, q) => acc + (Number(pAnswers[q.id]) === Number(q.answer) ? 1 : 0), 0);

    return `
      <div class="hsk-split-2col">
        <!-- LEFT PANE: SEGMENTED PASSAGE + EVIDENCE HIGHLIGHT -->
        <div class="hsk-paper-card p-4 sm:p-5 space-y-3 min-w-0">
          <div class="border-b border-slate-100 dark:border-slate-800 pb-2.5 flex flex-wrap items-start justify-between gap-2">
            <div>
              <span class="inline-block px-2 py-0.5 rounded bg-rose-50 dark:bg-rose-950 text-rose-700 dark:text-amber-300 text-[10.5px] font-black">${escapeHtml(passage.level)}</span>
              <h3 class="text-base font-extrabold text-slate-900 dark:text-white mt-1">${escapeHtml(passage.title)}</h3>
              <p class="text-[11px] text-slate-500 dark:text-slate-400">${escapeHtml(passage.subtitle)}</p>
            </div>
            <div class="flex flex-wrap items-center gap-1.5 shrink-0">
              <button type="button" id="hskReadingPinyinBtn" class="px-2.5 py-1.5 rounded-lg text-[11px] font-extrabold cursor-pointer ${examState.readingShowPinyin ? 'hsk-btn-son' : 'hsk-btn-paper'}">${examState.readingShowPinyin ? '🔤 Ẩn Pinyin' : '🔤 Hiện Pinyin'}</button>
              <button type="button" id="hskPlayPassageBtn" class="hsk-btn-bronze px-2.5 py-1.5 rounded-lg text-[11px] font-extrabold cursor-pointer">🔊 Nghe cả đoạn</button>
            </div>
          </div>

          ${examState.readingLookupToken ? `
            <div id="hskReadLookupCard" class="rounded-xl p-3 bg-amber-50 dark:bg-slate-800 border border-amber-300 dark:border-amber-700 flex flex-wrap items-center justify-between gap-2">
              <div>
                <span class="text-lg font-black mr-2">${escapeHtml(examState.readingLookupToken.text)}</span>
                <span class="text-xs font-extrabold text-amber-800 dark:text-amber-300">${escapeHtml(examState.readingLookupToken.p || '—')} · HV: ${escapeHtml(examState.readingLookupToken.hv || '—')}</span>
                <div class="text-xs text-slate-700 dark:text-slate-200">${escapeHtml(examState.readingLookupToken.vi || 'Chưa có nghĩa Việt')}</div>
              </div>
              <div class="flex items-center gap-1.5">
                <button type="button" id="hskReadTokWriteBtn" class="px-2.5 py-1 rounded-lg bg-amber-600 text-white text-[11px] font-extrabold cursor-pointer">✍️ Viết nét</button>
                <button type="button" id="hskReadTokCloseBtn" class="px-2 py-1 rounded-lg bg-white dark:bg-slate-700 text-[11px] font-bold cursor-pointer">Đóng</button>
              </div>
            </div>
          ` : ''}

          <div id="hskReadingPassageText" class="hsk-reading-zh space-y-3">
            ${passage.sentences.map((s, idx) => {
              const isHighlighted = examState.highlightedSid === s.sid;
              return `
                <p id="hskSent_${escapeHtml(s.sid)}" class="rounded-xl px-3 py-2 transition ${isHighlighted
                  ? 'bg-amber-200/80 dark:bg-amber-600/40 ring-2 ring-amber-500 font-semibold'
                  : 'hover:bg-amber-50/60 dark:hover:bg-slate-800/50'}">
                  <span class="inline-block text-xs font-black text-amber-700 dark:text-amber-300 mr-2 align-middle">[${idx + 1}]</span><button type="button" data-play-sent="${idx}" class="inline-block text-sm mr-2 opacity-80 hover:opacity-100 cursor-pointer align-middle" title="Nghe câu ${idx + 1}">🔊</button>${renderSegmentedReadingSentence(s.zh)}
                </p>`;
            }).join('')}
          </div>
        </div>

        <!-- RIGHT PANE: QUESTIONS & EVIDENCE BUTTONS -->
        <div class="space-y-3.5 min-w-0">
          ${passage.questions.map((q, qi) => {
            const picked = pAnswers[q.id];
            return `
              <article class="hsk-paper-card p-5 space-y-3">
                <div class="flex items-start justify-between gap-2.5">
                  <h4 class="text-sm sm:text-base font-extrabold leading-snug">Câu ${qi + 1}. ${escapeHtml(q.prompt)}</h4>
                  <button type="button" data-ev-sid="${escapeHtml(q.evidenceSid)}" class="shrink-0 hsk-btn-paper px-3 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer">🔍 Dẫn chứng</button>
                </div>
                <div class="space-y-2">
                  ${q.options.map((opt, oi) => {
                    let cls = 'hsk-sub-card';
                    if (examState.readingSubmitted) {
                      if (oi === q.answer) cls = 'bg-emerald-600 text-white border-emerald-600';
                      else if (Number(picked) === oi) cls = 'hsk-btn-son border-transparent';
                    } else if (Number(picked) === oi) {
                      cls = 'hsk-char-tile-sel';
                    }
                    return `<button type="button" data-rd-qid="${escapeHtml(q.id)}" data-rd-opt="${oi}" class="w-full text-left px-4 py-3 rounded-xl border text-sm sm:text-base font-bold cursor-pointer transition ${cls}">${String.fromCharCode(65 + oi)}. ${escapeHtml(opt)}</button>`;
                  }).join('')}
                </div>
                ${examState.readingSubmitted ? `<div class="text-sm font-semibold text-emerald-700 dark:text-emerald-300 bg-emerald-50/70 dark:bg-emerald-950/40 px-3 py-2 rounded-lg leading-relaxed">${escapeHtml(q.explain)}</div>` : ''}
              </article>`;
          }).join('')}

          <div class="hsk-paper-card flex flex-wrap items-center justify-between gap-3 p-4">
            <div id="hskReadingResultStat" class="text-sm font-extrabold">
              ${examState.readingSubmitted ? `Kết quả bài đọc: <span class="text-emerald-600">${score}/${passage.questions.length} câu đúng</span>` : 'Chọn đáp án rồi bấm Chấm bài đọc'}
            </div>
            <div class="flex items-center gap-2">
              <button type="button" id="hskSubmitReadingBtn" class="hsk-btn-son px-5 py-2.5 rounded-xl text-sm font-extrabold cursor-pointer">✓ Chấm bài đọc</button>
              <button type="button" id="hskResetReadingBtn" class="hsk-btn-paper px-4 py-2.5 rounded-xl text-sm font-bold cursor-pointer">↺ Làm lại</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function bindReadingEvents(body, passage, ctx) {
    body.querySelectorAll('[data-pick-pass]').forEach(btn => {
      btn.addEventListener('click', () => {
        examState.activePassageIdx = Number(btn.getAttribute('data-pick-pass')) || 0;
        examState.readingSubmitted = false;
        examState.highlightedSid = '';
        examState.readingLookupToken = null;
        renderExamTab(body, ctx);
      });
    });

    const pyToggleBtn = document.getElementById('hskReadingPinyinBtn');
    if (pyToggleBtn) pyToggleBtn.addEventListener('click', () => {
      examState.readingShowPinyin = !examState.readingShowPinyin;
      renderExamTab(body, ctx);
    });
    const playPassageBtn = document.getElementById('hskPlayPassageBtn');
    if (playPassageBtn) playPassageBtn.addEventListener('click', () => {
      const fullZh = passage.sentences.map(s => s.zh).join('。');
      const fullPy = examState.dictTrie ? examState.dictTrie.segment(fullZh).filter(t => t.isHanzi && t.p).map(t => t.p).join(' ') : '';
      ctx.playCharAudio({ s: fullZh, p: fullPy, audioUrl: passage.audioUrl || '', lv: passage.lvNum || 3 });
    });
    body.querySelectorAll('[data-play-sent]').forEach(btn => {
      btn.addEventListener('click', () => {
        const s = passage.sentences[Number(btn.getAttribute('data-play-sent'))];
        if (!s) return;
        const pStr = examState.dictTrie ? examState.dictTrie.segment(s.zh).filter(t => t.isHanzi && t.p).map(t => t.p).join(' ') : '';
        ctx.playCharAudio({ s: s.zh, p: pStr, audioUrl: s.audioUrl || '', lv: passage.lvNum || 3 });
      });
    });

    body.querySelectorAll('[data-read-tok]').forEach(btn => {
      btn.addEventListener('click', () => {
        try {
          examState.readingLookupToken = JSON.parse(btn.getAttribute('data-read-tok'));
          ctx.playCharAudio({ s: examState.readingLookupToken.text || '', p: examState.readingLookupToken.p || '' });
          renderExamTab(body, ctx);
        } catch (_) {}
      });
    });

    const tokC = document.getElementById('hskReadTokCloseBtn');
    if (tokC) tokC.addEventListener('click', () => { examState.readingLookupToken = null; renderExamTab(body, ctx); });
    const tokW = document.getElementById('hskReadTokWriteBtn');
    if (tokW && examState.readingLookupToken) tokW.addEventListener('click', () => {
      const ch = Array.from(examState.readingLookupToken.text).find(c => /[\u4e00-\u9fff]/.test(c));
      if (ch) ctx.openCharStroke(ch, passage.lvNum || 1);
    });

    body.querySelectorAll('[data-ev-sid]').forEach(btn => {
      btn.addEventListener('click', () => {
        examState.highlightedSid = btn.getAttribute('data-ev-sid');
        renderExamTab(body, ctx);
        const sentEl = document.getElementById(`hskSent_${examState.highlightedSid}`);
        if (sentEl && typeof sentEl.scrollIntoView === 'function') {
          sentEl.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        }
      });
    });

    body.querySelectorAll('[data-rd-qid]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (examState.readingSubmitted) return;
        if (!examState.readingAnswers[passage.id]) examState.readingAnswers[passage.id] = {};
        examState.readingAnswers[passage.id][btn.getAttribute('data-rd-qid')] = Number(btn.getAttribute('data-rd-opt'));
        renderExamTab(body, ctx);
      });
    });

    const subR = document.getElementById('hskSubmitReadingBtn');
    if (subR) subR.addEventListener('click', () => {
      examState.readingSubmitted = true;
      const pAns = examState.readingAnswers[passage.id] || {};
      const sc = passage.questions.reduce((acc, q) => acc + (Number(pAns[q.id]) === Number(q.answer) ? 1 : 0), 0);
      saveHskExamProgress({
        mockScores: { [passage.id]: { correct: sc, total: passage.questions.length, passed: passage.questions.length > 0 && (sc / passage.questions.length) >= 0.67, at: Date.now() } }
      }, sc * 8);
      renderExamTab(body, ctx);
    });

    const rstR = document.getElementById('hskResetReadingBtn');
    if (rstR) rstR.addEventListener('click', () => {
      examState.readingAnswers[passage.id] = {};
      examState.readingSubmitted = false;
      examState.highlightedSid = '';
      renderExamTab(body, ctx);
    });
  }

  function buildMockQuestions(data, mockBank, levelKey, setIdx) {
    const pickedKey = Number(setIdx) === 2 && mockBank && mockBank[`${levelKey}_s2`] ? `${levelKey}_s2` : levelKey;
    const lvMatch = levelKey === '7_9' ? 7 : Number(String(levelKey).replace(/\D/g, '')) || 1;
    if (mockBank && mockBank[pickedKey] && Array.isArray(mockBank[pickedKey].questions)) {
      const entry = mockBank[pickedKey];
      const baseQs = entry.questions.map(q => ({ ...q }));
      // Supplement with matching reading passages from expanded 30-passage bank so each set is 14-16 questions
      const matchingPassages = (data && data.splitPassages || []).filter(p => {
        const plv = Number(p.lvNum) || 1;
        return lvMatch >= 7 ? plv >= 7 : Math.abs(plv - lvMatch) <= 1;
      });
      const orderedPassages = Number(setIdx) === 2 ? matchingPassages.slice().reverse() : matchingPassages;
      for (const p of orderedPassages) {
        if (baseQs.length >= 16) break;
        const ctxText = (p.sentences || []).map(s => s.zh).join('');
        for (const q of (p.questions || [])) {
          if (baseQs.length >= 16) break;
          baseQs.push({
            id: `${pickedKey}_${p.id}_${q.id}`,
            sec: 'reading',
            title: `Đọc mở rộng · ${p.title}`,
            context: ctxText,
            prompt: q.prompt,
            options: q.options,
            answer: q.answer,
            explain: q.explain
          });
        }
      }
      return {
        meta: { label: entry.label, maxScore: entry.maxScore, passScore: entry.passScore, durationSec: Math.max(entry.durationSec || 480, baseQs.length * 60) },
        questions: baseQs
      };
    }
    const passages = (data.splitPassages || []).filter(p => levelKey === '5_6' ? ((p.lvNum || 1) >= 5 && (p.lvNum || 1) <= 6) : (p.lvNum || 1) >= 7);
    const pool = passages.length ? passages : (data.splitPassages || []);
    const out = [];
    for (const p of pool) {
      const ctxText = (p.sentences || []).map(s => s.zh).join('');
      for (const q of (p.questions || [])) {
        out.push({ id: `${p.id}_${q.id}`, sec: 'reading', title: p.title, context: ctxText, prompt: q.prompt, options: q.options, answer: q.answer, explain: q.explain });
        if (out.length >= 12) return { meta: { label: levelKey === '5_6' ? 'HSK 5–6' : 'HSK 7–9', maxScore: 300, passScore: 180, durationSec: 720 }, questions: out };
      }
    }
    return { meta: { label: 'HSK', maxScore: 300, passScore: 180, durationSec: 480 }, questions: out };
  }

  function computeMockScaledScore(qs, answers, meta) {
    const secs = ['listening', 'reading', 'writing'].filter(s => qs.some(q => q.sec === s));
    const secScores = {};
    let total = 0;
    const perSecMax = secs.length ? Math.round(meta.maxScore / secs.length) : meta.maxScore;
    secs.forEach(s => {
      const sub = qs.filter(q => q.sec === s);
      const okN = sub.filter(q => Number(answers[q.id]) === Number(q.answer)).length;
      const sc = sub.length ? Math.round((okN / sub.length) * perSecMax) : 0;
      secScores[s] = { ok: okN, total: sub.length, score: sc, max: perSecMax };
      total += sc;
    });
    return { total, max: meta.maxScore, passScore: meta.passScore, passed: total >= meta.passScore, secScores };
  }

  function renderMockExamMarkup(data, mockBank, cleanTopic = false) {
    const mins = String(Math.floor(examState.mockSecondsLeft / 60)).padStart(2, '0');
    const secs = String(examState.mockSecondsLeft % 60).padStart(2, '0');
    const qs = examState.mockQuestions || [];
    const meta = examState.mockMeta || { label: 'HSK 1', maxScore: 200, passScore: 120 };
    const scaled = computeMockScaledScore(qs, examState.mockAnswers, meta);

    return `
      <div id="hskMockExamWrap" class="hsk-paper-card p-6 sm:p-8 space-y-5 w-full ${qs.length ? 'max-w-5xl' : 'max-w-3xl'} mx-auto">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 class="text-lg sm:text-xl font-extrabold" style="color:#A62B21">⏱️ Thi Thử HSK Chuẩn Phòng Thi (Nghe · Đọc)</h2>
            <p class="text-sm text-slate-600 dark:text-slate-300 mt-0.5">Phần Nghe giới hạn tối đa 2 lượt phát; chấm điểm quy đổi thang chuẩn (${meta.maxScore} điểm · Đậu ≥ ${meta.passScore}).</p>
          </div>
          <div class="flex items-center gap-2.5">
            <span id="hskMockTimerBadge" class="hsk-sub-card px-4 py-2 text-base font-black tabular-nums" style="color:#A62B21">⏱ ${mins}:${secs}</span>
            ${!examState.mockRunning && !examState.mockSubmitted ? `
              <button type="button" id="hskMockStartBtn" class="hsk-btn-son px-5 py-2.5 rounded-xl text-sm font-extrabold cursor-pointer">▶ Bắt đầu Thi Thử</button>
            ` : ''}
          </div>
        </div>

        ${cleanTopic ? '' : `
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex flex-wrap gap-1.5">
            ${[['hsk1', 'HSK 1 (200đ)'], ['hsk2', 'HSK 2 (200đ)'], ['hsk3', 'HSK 3 (300đ)'], ['hsk4', 'HSK 4 (300đ)'], ['hsk5', 'HSK 5 (300đ)'], ['hsk6', 'HSK 6 (300đ)'], ['7_9', 'HSK 7–9 (300đ)']].map(([k, lb]) => `
              <button type="button" data-mock-lv="${k}" class="px-3 py-1 rounded-lg text-xs font-extrabold cursor-pointer ${examState.mockLevel === k ? 'hsk-char-tile-sel' : 'hsk-sub-card'}">${lb}</button>
            `).join('')}
          </div>
          <div class="inline-flex items-center gap-1">
            ${[1, 2].map(sNum => `
              <button type="button" data-mock-set="${sNum}" class="px-2.5 py-1 rounded-lg text-xs font-extrabold cursor-pointer ${Number(examState.mockSet) === sNum ? 'hsk-tab-active' : 'hsk-sub-card'}">Đề ${sNum}</button>
            `).join('')}
          </div>
        </div>
        `}

        ${qs.length ? `
          <div class="space-y-3">
            ${qs.map((q, qi) => {
              const playsLeft = examState.mockPlaysLeft[q.id] !== undefined ? examState.mockPlaysLeft[q.id] : 2;
              return `
              <article class="hsk-sub-card p-3.5 space-y-2">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <span class="text-[11px] font-bold text-amber-800 dark:text-amber-300">${escapeHtml(q.title)}</span>
                  ${q.sec === 'listening' ? `
                    <button type="button" data-mock-play="${escapeHtml(q.id)}" ${playsLeft <= 0 && !examState.mockSubmitted ? 'disabled' : ''} class="px-2.5 py-1 rounded-lg text-[11px] font-extrabold cursor-pointer ${playsLeft > 0 || examState.mockSubmitted ? 'hsk-btn-son' : 'hsk-btn-paper opacity-45'}">
                      🔊 Nghe câu ${qi + 1} (${examState.mockSubmitted ? 'Mở khóa' : `còn ${playsLeft}/2 lượt`})
                    </button>
                  ` : ''}
                </div>
                ${q.context ? `<div class="hsk-reading-zh text-slate-800 dark:text-slate-100">${escapeHtml(q.context)}</div>` : ''}
                ${q.sec === 'listening' && examState.mockSubmitted && q.audioText ? `<div class="text-sm font-bold text-slate-600 dark:text-slate-300 bg-amber-50/70 dark:bg-slate-800 px-3 py-2 rounded-lg">📝 Script: ${escapeHtml(q.audioText)}</div>` : ''}
                <div class="text-base font-extrabold text-slate-900 dark:text-white pt-1">Câu ${qi + 1}. ${escapeHtml(q.prompt)}</div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  ${q.options.map((opt, oi) => {
                    const picked = examState.mockAnswers[q.id];
                    let cls = 'hsk-sub-card';
                    if (examState.mockSubmitted) {
                      if (oi === q.answer) cls = 'bg-emerald-600 text-white border-emerald-600';
                      else if (Number(picked) === oi) cls = 'hsk-btn-son border-transparent';
                    } else if (Number(picked) === oi) {
                      cls = 'hsk-char-tile-sel';
                    }
                    return `<button type="button" data-mock-qid="${escapeHtml(q.id)}" data-mock-opt="${oi}" class="px-4 py-3 rounded-xl border text-left text-sm sm:text-base font-bold cursor-pointer ${cls}">${String.fromCharCode(65 + oi)}. ${escapeHtml(opt)}</button>`;
                  }).join('')}
                </div>
                ${examState.mockSubmitted && q.explain ? `<div class="text-sm font-semibold text-emerald-700 dark:text-emerald-300">${escapeHtml(q.explain)}</div>` : ''}
              </article>`;
            }).join('')}
          </div>
          <div class="flex flex-wrap items-center justify-between gap-2 pt-2">
            <div id="hskMockResultStat" class="text-xs font-extrabold space-y-1">
              ${examState.mockSubmitted ? `
                <div>Kết quả ${escapeHtml(meta.label)}: <span class="${scaled.passed ? 'text-emerald-700' : 'text-rose-700'}">${scaled.total}/${scaled.max} điểm · ${scaled.passed ? '🎉 ĐẠT CHUẨN HSK!' : '⚠️ CHƯA ĐẠT (cần ≥ ' + scaled.passScore + ')'}</span></div>
                <div class="text-[11px] text-slate-500">
                  ${Object.entries(scaled.secScores).map(([k, v]) => `${k === 'listening' ? 'Nghe' : k === 'reading' ? 'Đọc' : 'Viết'}: ${v.score}/${v.max} (${v.ok}/${v.total} câu)`).join(' · ')}
                </div>
              ` : `Đã chọn ${Object.keys(examState.mockAnswers).length}/${qs.length} câu`}
            </div>
            <div class="flex items-center gap-2">
              ${!examState.mockSubmitted ? `<button type="button" id="hskMockSubmitBtn" class="hsk-btn-son px-4 py-2 rounded-xl text-xs font-extrabold cursor-pointer">✓ Nộp bài Thi Thử</button>` : `<button type="button" id="hskMockRetryBtn" class="hsk-btn-paper px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer">↺ Thi lại đề này</button>`}
            </div>
          </div>
        ` : `<div class="hsk-sub-card p-10 text-center text-base font-semibold text-slate-600 dark:text-slate-300">${cleanTopic ? 'Bấm <strong>▶ Bắt đầu Thi Thử</strong> ở góc phải để làm đề Nghe – Đọc tính giờ.' : 'Chọn cấp HSK ở trên và bấm <strong>▶ Bắt đầu Thi Thử</strong> để làm đề Nghe – Đọc tính giờ.'}</div>`}
      </div>
    `;
  }

  function bindMockEvents(body, data, mockBank, ctx) {
    body.querySelectorAll('[data-mock-lv]').forEach(btn => {
      btn.addEventListener('click', () => {
        clearInterval(examState.mockTimer);
        examState.mockTimer = null;
        examState.mockRunning = false;
        examState.mockLevel = btn.getAttribute('data-mock-lv');
        const info = buildMockQuestions(data, mockBank, examState.mockLevel, examState.mockSet);
        examState.mockMeta = info.meta;
        examState.mockQuestions = [];
        examState.mockAnswers = {};
        examState.mockPlaysLeft = {};
        examState.mockSubmitted = false;
        examState.mockSecondsLeft = info.meta.durationSec || 480;
        renderExamTab(body, ctx);
      });
    });
    body.querySelectorAll('[data-mock-set]').forEach(btn => {
      btn.addEventListener('click', () => {
        clearInterval(examState.mockTimer);
        examState.mockTimer = null;
        examState.mockRunning = false;
        examState.mockSet = Number(btn.getAttribute('data-mock-set')) || 1;
        const info = buildMockQuestions(data, mockBank, examState.mockLevel, examState.mockSet);
        examState.mockMeta = info.meta;
        examState.mockQuestions = [];
        examState.mockAnswers = {};
        examState.mockPlaysLeft = {};
        examState.mockSubmitted = false;
        examState.mockSecondsLeft = info.meta.durationSec || 480;
        renderExamTab(body, ctx);
      });
    });
    const startMock = () => {
      clearInterval(examState.mockTimer);
      const built = buildMockQuestions(data, mockBank, examState.mockLevel, examState.mockSet);
      examState.mockMeta = built.meta;
      examState.mockQuestions = built.questions;
      examState.mockAnswers = {};
      examState.mockPlaysLeft = {};
      examState.mockSubmitted = false;
      examState.mockSecondsLeft = built.meta.durationSec || 480;
      examState.mockRunning = true;
      examState.mockTimer = setInterval(() => {
        if (!examState.mockRunning) return;
        examState.mockSecondsLeft = Math.max(0, examState.mockSecondsLeft - 1);
        const badge = document.getElementById('hskMockTimerBadge');
        if (badge) {
          const m = String(Math.floor(examState.mockSecondsLeft / 60)).padStart(2, '0');
          const s = String(examState.mockSecondsLeft % 60).padStart(2, '0');
          badge.textContent = `⏱ ${m}:${s}`;
        }
        if (examState.mockSecondsLeft === 0) {
          clearInterval(examState.mockTimer);
          examState.mockTimer = null;
          examState.mockRunning = false;
          examState.mockSubmitted = true;
          renderExamTab(body, ctx);
        }
      }, 1000);
      renderExamTab(body, ctx);
    };
    const startBtn = document.getElementById('hskMockStartBtn');
    if (startBtn) startBtn.addEventListener('click', startMock);
    const retryBtn = document.getElementById('hskMockRetryBtn');
    if (retryBtn) retryBtn.addEventListener('click', startMock);
    body.querySelectorAll('[data-mock-play]').forEach(btn => {
      btn.addEventListener('click', () => {
        const qid = btn.getAttribute('data-mock-play');
        const q = (examState.mockQuestions || []).find(x => x.id === qid);
        if (!q) return;
        const left = examState.mockPlaysLeft[qid] !== undefined ? examState.mockPlaysLeft[qid] : 2;
        if (left <= 0 && !examState.mockSubmitted) return;
        if (!examState.mockSubmitted) examState.mockPlaysLeft[qid] = left - 1;
        ctx.playCharAudio({ s: q.audioText || '', p: q.audioPy || '', audioUrl: q.audioUrl || '', lv: examState.mockLevel === '7_9' ? 7 : (parseInt(String(examState.mockLevel || '').replace(/\D/g, ''), 10) || 3) });
        renderExamTab(body, ctx);
      });
    });
    body.querySelectorAll('[data-mock-qid]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (examState.mockSubmitted) return;
        examState.mockAnswers[btn.getAttribute('data-mock-qid')] = Number(btn.getAttribute('data-mock-opt'));
        renderExamTab(body, ctx);
      });
    });
    const subBtn = document.getElementById('hskMockSubmitBtn');
    if (subBtn) subBtn.addEventListener('click', () => {
      clearInterval(examState.mockTimer);
      examState.mockTimer = null;
      examState.mockRunning = false;
      examState.mockSubmitted = true;
      const qs = examState.mockQuestions || [];
      const sc = qs.reduce((acc, q) => acc + (Number(examState.mockAnswers[q.id]) === Number(q.answer) ? 1 : 0), 0);
      const scaled = computeMockScaledScore(qs, examState.mockAnswers, examState.mockMeta || { label: 'HSK', maxScore: 200, passScore: 120 });
      const setKey = `mock_${examState.mockLevel}_s${Number(examState.mockSet) || 1}`;
      saveHskExamProgress({
        mockScores: {
          [setKey]: { correct: sc, total: qs.length, score: scaled.total, max: scaled.max, passed: scaled.passed, at: Date.now() },
          [`mock_${examState.mockLevel}`]: { correct: sc, total: qs.length, score: scaled.total, max: scaled.max, passed: scaled.passed, set: Number(examState.mockSet) || 1, at: Date.now() }
        }
      }, sc * 10);
      renderExamTab(body, ctx);
    });
  }

  function scoreHskkChars(targetZh, spokenZh) {
    const cleanTarget = Array.from(String(targetZh || '').replace(/[^\u4e00-\u9fff]/g, ''));
    const cleanSpoken = new Set(Array.from(String(spokenZh || '').replace(/[^\u4e00-\u9fff]/g, '')));
    if (!cleanTarget.length) return { pct: 0, html: escapeHtml(targetZh) };
    let matched = 0;
    const html = Array.from(String(targetZh || '')).map(ch => {
      if (!/[\u4e00-\u9fff]/.test(ch)) return escapeHtml(ch);
      const ok = cleanSpoken.has(ch);
      if (ok) matched += 1;
      return `<span style="color:${ok ? '#2F6F5E' : '#D97706'};border-bottom:2px ${ok ? 'solid #2F6F5E' : 'dashed #D97706'};padding:0 1px">${escapeHtml(ch)}</span>`;
    }).join('');
    return { pct: Math.round((matched / cleanTarget.length) * 100), html };
  }

  function renderHskkMarkup() {
    const bank = HSKK_BANK[examState.hskkLevel] || HSKK_BANK.basic;
    const rIdx = Math.max(0, Math.min(bank.repeats.length - 1, examState.hskkRepeatIdx || 0));
    const tIdx = Math.max(0, Math.min(bank.topics.length - 1, examState.hskkTopicIdx || 0));
    const curR = bank.repeats[rIdx];
    const curT = bank.topics[tIdx];
    const scored = examState.hskkSpokenText ? scoreHskkChars(curR.zh, examState.hskkSpokenText) : null;

    return `
      <div id="hskHskkStage" class="hsk-paper-card p-5 space-y-4 max-w-4xl mx-auto">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 class="text-sm font-extrabold" style="color:#A62B21">🎤 Phòng Luyện Nói HSKK (Tách riêng)</h2>
            <p class="text-xs text-slate-600 dark:text-slate-300">Luyện 2 dạng thi nói chuẩn kèm HSK 3–4 tại Việt Nam.</p>
          </div>
          <div class="flex items-center gap-1.5">
            ${[['basic', 'HSKK Sơ cấp'], ['inter', 'HSKK Trung cấp']].map(([k, lb]) => `
              <button type="button" data-hskk-lv="${k}" class="px-3 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer ${examState.hskkLevel === k ? 'hsk-char-tile-sel' : 'hsk-sub-card'}">${lb}</button>
            `).join('')}
          </div>
        </div>

        <div class="flex flex-wrap gap-2">
          <button type="button" data-hskk-mode="repeat" class="px-3.5 py-1.5 rounded-xl text-xs font-extrabold cursor-pointer ${examState.hskkMode === 'repeat' ? 'hsk-btn-son' : 'hsk-btn-paper'}">🔁 Dạng 1 · Nghe &amp; Nhắc lại câu</button>
          <button type="button" data-hskk-mode="topic" class="px-3.5 py-1.5 rounded-xl text-xs font-extrabold cursor-pointer ${examState.hskkMode === 'topic' ? 'hsk-btn-son' : 'hsk-btn-paper'}">🗣️ Dạng 2 · Nói theo chủ đề (90s)</button>
        </div>

        ${examState.hskkMode === 'repeat' ? `
          <section class="hsk-sub-card p-5 space-y-4 text-center">
            <div class="flex items-center justify-between text-xs font-bold text-slate-500">
              <span>${escapeHtml(bank.label)} · Câu ${rIdx + 1}/${bank.repeats.length}</span>
              <span id="hskkTimerLabel" class="font-black" style="color:#A62B21">⏱ ${examState.hskkSecondsLeft}s</span>
            </div>
            <div class="py-2 space-y-1.5">
              <div class="text-2xl font-black leading-relaxed">${scored ? scored.html : escapeHtml(curR.zh)}</div>
              <div class="text-sm font-bold" style="color:#A62B21">${escapeHtml(curR.py)}</div>
              <div class="text-xs text-slate-500">${escapeHtml(curR.vi)}</div>
            </div>
            <div class="flex flex-wrap justify-center gap-2">
              <button type="button" id="hskkPlayRepeatBtn" class="hsk-btn-paper px-4 py-2 rounded-xl text-xs font-extrabold cursor-pointer">🔊 Nghe câu mẫu</button>
              <button type="button" id="hskkSpeakRepeatBtn" class="hsk-btn-son px-4 py-2 rounded-xl text-xs font-extrabold cursor-pointer">${examState.hskkListening ? '⏹ Dừng...' : '🎙️ Bắt đầu nhắc lại (10s)'}</button>
              ${examState.hskkAudioUrl ? `<button type="button" id="hskkReplaySelfBtn" class="hsk-btn-bronze px-3.5 py-2 rounded-xl text-xs font-extrabold cursor-pointer">🔊 Nghe lại giọng bạn</button>` : ''}
              <button type="button" id="hskkNextRepeatBtn" class="hsk-btn-paper px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer">Câu tiếp →</button>
            </div>
            ${scored ? `
              <div class="text-xs font-extrabold" style="color:${scored.pct >= 70 ? '#2F6F5E' : '#D97706'}">
                Độ khớp chữ Hán: ${scored.pct}% · Nhận diện được: “${escapeHtml(examState.hskkSpokenText)}”
              </div>
            ` : (examState.hskkStatus ? `<div class="text-xs font-bold text-emerald-700">${escapeHtml(examState.hskkStatus)}</div>` : '')}
          </section>
        ` : `
          <section class="hsk-sub-card p-5 space-y-3.5">
            <div class="flex items-center justify-between gap-2">
              <span class="hsk-kicker">🗣️ CHỦ ĐỀ NÓI ${tIdx + 1}/${bank.topics.length}</span>
              <span id="hskkTimerLabel" class="hsk-sub-card px-3 py-1 text-sm font-black tabular-nums" style="color:#A62B21">⏱ ${examState.hskkSecondsLeft}s</span>
            </div>
            <div class="text-sm font-black text-slate-900 dark:text-amber-100">${escapeHtml(curT.prompt)}</div>
            <div class="space-y-2">
              <div class="text-xs font-extrabold text-slate-600">Khung sườn 3 ý gợi ý (bấm để nghe mẫu):</div>
              ${curT.outline.map((item, oi) => `
                <button type="button" data-hskk-outline="${oi}" class="w-full hsk-sub-card px-3 py-2 text-left flex items-center justify-between gap-2 cursor-pointer hover:border-[#A62B21]">
                  <div>
                    <div class="text-xs font-black">${oi + 1}. ${escapeHtml(item.zh)}</div>
                    <div class="text-[11px] text-slate-500">${escapeHtml(item.vi)}</div>
                  </div>
                  <span class="text-xs font-extrabold shrink-0" style="color:#A62B21">🔊</span>
                </button>
              `).join('')}
            </div>
            <div class="flex flex-wrap items-center gap-2 pt-1">
              <button type="button" id="hskkStartTopicBtn" class="hsk-btn-son px-4 py-2 rounded-xl text-xs font-extrabold cursor-pointer">${examState.hskkListening ? '⏹ Dừng bấm giờ' : '🎙️ Bắt đầu nói (90s)'}</button>
              ${examState.hskkAudioUrl ? `<button type="button" id="hskkReplaySelfBtn" class="hsk-btn-bronze px-3.5 py-2 rounded-xl text-xs font-extrabold cursor-pointer">🔊 Nghe lại bài nói</button>` : ''}
              <button type="button" id="hskkNextTopicBtn" class="hsk-btn-paper px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer">Chủ đề tiếp →</button>
            </div>
            ${examState.hskkStatus ? `<div class="text-xs font-bold text-emerald-700">${escapeHtml(examState.hskkStatus)}</div>` : ''}
          </section>
        `}
      </div>
    `;
  }

  function bindHskkEvents(body, ctx) {
    const bank = HSKK_BANK[examState.hskkLevel] || HSKK_BANK.basic;
    const stopAll = () => {
      clearInterval(examState.hskkTimer);
      examState.hskkTimer = null;
      examState.hskkListening = false;
    };
    body.querySelectorAll('[data-hskk-lv]').forEach(btn => {
      btn.addEventListener('click', () => {
        stopAll();
        examState.hskkLevel = btn.getAttribute('data-hskk-lv');
        examState.hskkRepeatIdx = 0;
        examState.hskkTopicIdx = 0;
        examState.hskkSpokenText = '';
        examState.hskkStatus = '';
        renderExamTab(body, ctx);
      });
    });
    body.querySelectorAll('[data-hskk-mode]').forEach(btn => {
      btn.addEventListener('click', () => {
        stopAll();
        examState.hskkMode = btn.getAttribute('data-hskk-mode');
        examState.hskkSecondsLeft = examState.hskkMode === 'topic' ? 90 : 10;
        examState.hskkSpokenText = '';
        examState.hskkStatus = '';
        renderExamTab(body, ctx);
      });
    });
    const playRep = document.getElementById('hskkPlayRepeatBtn');
    if (playRep) playRep.addEventListener('click', () => {
      const curR = bank.repeats[examState.hskkRepeatIdx || 0];
      if (curR) ctx.playCharAudio({ s: curR.zh, p: curR.py, lv: examState.hskkLevel === 'inter' ? 4 : 3 });
    });
    const nextRep = document.getElementById('hskkNextRepeatBtn');
    if (nextRep) nextRep.addEventListener('click', () => {
      stopAll();
      examState.hskkRepeatIdx = ((examState.hskkRepeatIdx || 0) + 1) % bank.repeats.length;
      examState.hskkSecondsLeft = 10;
      examState.hskkSpokenText = '';
      examState.hskkStatus = '';
      renderExamTab(body, ctx);
    });
    const nextTop = document.getElementById('hskkNextTopicBtn');
    if (nextTop) nextTop.addEventListener('click', () => {
      stopAll();
      examState.hskkTopicIdx = ((examState.hskkTopicIdx || 0) + 1) % bank.topics.length;
      examState.hskkSecondsLeft = 90;
      examState.hskkStatus = '';
      renderExamTab(body, ctx);
    });
    body.querySelectorAll('[data-hskk-outline]').forEach(btn => {
      btn.addEventListener('click', () => {
        const curT = bank.topics[examState.hskkTopicIdx || 0];
        const it = curT && curT.outline ? curT.outline[Number(btn.getAttribute('data-hskk-outline'))] : null;
        if (it) ctx.playCharAudio({ s: it.zh, p: '', lv: examState.hskkLevel === 'inter' ? 4 : 3 });
      });
    });
    const replayBtn = document.getElementById('hskkReplaySelfBtn');
    if (replayBtn) replayBtn.addEventListener('click', () => {
      if (examState.hskkAudioUrl) { try { new Audio(examState.hskkAudioUrl).play().catch(() => {}); } catch (_) {} }
    });

    const startSpeaking = (durationSec, useSpeechRec) => {
      if (examState.hskkListening) {
        stopAll();
        examState.hskkStatus = 'Đã dừng ghi/chấm.';
        renderExamTab(body, ctx);
        return;
      }
      examState.hskkListening = true;
      examState.hskkSecondsLeft = durationSec;
      examState.hskkSpokenText = '';
      examState.hskkStatus = '🔴 Đang lắng nghe... Hãy nói to rõ!';
      renderExamTab(body, ctx);

      const SR = typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition);
      let srObj = null;
      if (useSpeechRec && SR) {
        try {
          srObj = new SR();
          srObj.lang = 'zh-CN';
          srObj.interimResults = false;
          srObj.onresult = ev => {
            const txt = ev.results?.[0]?.[0]?.transcript || '';
            examState.hskkSpokenText = txt;
            stopAll();
            renderExamTab(body, ctx);
          };
          srObj.onerror = () => {};
          srObj.start();
        } catch (_) {}
      }

      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia && typeof MediaRecorder !== 'undefined') {
        navigator.mediaDevices.getUserMedia({ audio: true }).then(stream => {
          const chunks = [];
          const rec = new MediaRecorder(stream);
          rec.ondataavailable = e => { if (e.data && e.data.size > 0) chunks.push(e.data); };
          rec.onstop = () => {
            stream.getTracks().forEach(t => t.stop());
            if (chunks.length) {
              if (examState.hskkAudioUrl) { try { URL.revokeObjectURL(examState.hskkAudioUrl); } catch (_) {} }
              examState.hskkAudioUrl = URL.createObjectURL(new Blob(chunks, { type: rec.mimeType || 'audio/webm' }));
              examState.hskkStatus = '✅ Đã thu xong bài nói!';
              renderExamTab(body, ctx);
            }
          };
          rec.start();
          setTimeout(() => { if (rec.state !== 'inactive') rec.stop(); }, Math.min(durationSec, 15) * 1000);
        }).catch(() => {
          if (!srObj) examState.hskkStatus = '⚠️ Chưa được cấp quyền Micro trên trình duyệt.';
        });
      }

      examState.hskkTimer = setInterval(() => {
        if (!examState.hskkListening) return;
        examState.hskkSecondsLeft = Math.max(0, examState.hskkSecondsLeft - 1);
        const lbl = document.getElementById('hskkTimerLabel');
        if (lbl) lbl.textContent = `⏱ ${examState.hskkSecondsLeft}s`;
        if (examState.hskkSecondsLeft === 0) {
          stopAll();
          if (srObj) { try { srObj.stop(); } catch (_) {} }
          renderExamTab(body, ctx);
        }
      }, 1000);
    };

    const spkBtn = document.getElementById('hskkSpeakRepeatBtn');
    if (spkBtn) spkBtn.addEventListener('click', () => startSpeaking(10, true));
    const topBtn = document.getElementById('hskkStartTopicBtn');
    if (topBtn) topBtn.addEventListener('click', () => startSpeaking(90, false));
  }

  function renderSentenceDrillsMarkup(drills, cleanTopic = false) {
    const drill = drills[examState.activeDrillIdx] || drills[0];
    const shuffled = deterministicShuffle(drill.tokens, drill.id);
    const builtIdxs = examState.builtTokensByDrill[drill.id] || [];
    const usedSet = new Set(builtIdxs);
    const builtTokens = builtIdxs.map(i => shuffled[i]);
    const checked = examState.drillCheckedByDrill[drill.id] || null;
    const lvText = drill.lv >= 7 ? 'HSK 7–9' : `HSK ${drill.lv}`;

    return `
      <div class="w-full max-w-4xl mx-auto hsk-paper-card p-6 sm:p-9 space-y-6">
        ${cleanTopic ? `
          <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-amber-900/15 dark:border-amber-700/25">
            <span class="hsk-room-badge-pill">${lvText} · Sắp xếp trật tự câu</span>
            <span class="text-sm font-bold text-slate-600 dark:text-slate-300">Chạm từng thẻ theo đúng trật tự chuẩn</span>
          </div>
        ` : `
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="hsk-room-badge-pill">${lvText} · Ghép câu</span>
            <span class="text-sm font-bold text-slate-500">Chạm các thẻ theo đúng trật tự</span>
          </div>
        `}

        <div class="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white leading-snug">${escapeHtml(drill.viPrompt)}</div>

        <div id="hskDrillDropZone" class="min-h-[96px] rounded-2xl p-4 sm:p-5 bg-amber-50/70 dark:bg-slate-800/80 border-2 border-dashed border-amber-400/80 dark:border-amber-700/60 flex flex-wrap gap-2.5 items-center">
          ${builtTokens.length
            ? builtIdxs.map((origIdx, pos) => `<button type="button" data-unpick-pos="${pos}" class="hsk-drill-tile hsk-btn-son cursor-pointer shadow-xs">${escapeHtml(shuffled[origIdx])}</button>`).join('')
            : '<span class="text-base font-semibold text-slate-400">Bấm các thẻ từ bên dưới theo đúng trật tự câu...</span>'}
        </div>

        <div id="hskDrillTokenBank" class="flex flex-wrap gap-3">
          ${shuffled.map((tok, idx) => `
            <button type="button" data-pick-tok="${idx}" ${usedSet.has(idx) ? 'disabled' : ''} class="hsk-drill-tile border cursor-pointer transition ${usedSet.has(idx)
              ? 'opacity-30 bg-slate-100 border-slate-200 dark:bg-slate-800'
              : 'hsk-sub-card hover:border-[#6F181C]'}">${escapeHtml(tok)}</button>
          `).join('')}
        </div>

        <div class="flex flex-wrap items-center gap-3 pt-1">
          <button type="button" id="hskCheckDrillBtn" class="hsk-btn-son px-6 py-3 rounded-xl text-sm sm:text-base font-extrabold cursor-pointer">✓ Kiểm tra đáp án</button>
          <button type="button" id="hskClearDrillBtn" class="hsk-btn-paper px-5 py-3 rounded-xl text-sm sm:text-base font-bold cursor-pointer">↺ Xếp lại</button>
          ${checked ? `<button type="button" id="hskPlayDrillAnsBtn" class="hsk-btn-bronze px-5 py-3 rounded-xl text-sm sm:text-base font-extrabold cursor-pointer">🔊 Nghe câu chuẩn</button>` : ''}
        </div>

        ${checked ? `
          <div id="hskDrillFeedback" class="rounded-2xl p-4 sm:p-5 text-sm sm:text-base font-bold border ${checked.ok
            ? 'bg-emerald-50 text-emerald-900 border-emerald-300 dark:bg-emerald-950/50 dark:text-emerald-200 dark:border-emerald-700'
            : 'bg-rose-50 text-rose-900 border-rose-300 dark:bg-rose-950/50 dark:text-rose-200 dark:border-rose-700'} space-y-1.5">
            <div>${checked.ok ? `✅ Chính xác tuyệt đối! ${escapeHtml(checked.ansStr)}` : `❌ Chưa đúng thứ tự. Đáp án chuẩn: ${escapeHtml(checked.ansStr)}`}</div>
            <div class="font-semibold opacity-90 text-sm">${escapeHtml(drill.explain)}</div>
          </div>
        ` : ''}
      </div>
    `;
  }

  function bindOrderingEvents(body, drills, ctx) {
    const drill = drills[examState.activeDrillIdx] || drills[0];
    const shuffled = deterministicShuffle(drill.tokens, drill.id);

    body.querySelectorAll('[data-pick-drill]').forEach(btn => {
      btn.addEventListener('click', () => {
        examState.activeDrillIdx = Number(btn.getAttribute('data-pick-drill')) || 0;
        renderExamTab(body, ctx);
      });
    });

    body.querySelectorAll('[data-pick-tok]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-pick-tok'));
        const cur = examState.builtTokensByDrill[drill.id] || [];
        if (!cur.includes(idx)) {
          examState.builtTokensByDrill[drill.id] = [...cur, idx];
          delete examState.drillCheckedByDrill[drill.id];
          renderExamTab(body, ctx);
        }
      });
    });

    body.querySelectorAll('[data-unpick-pos]').forEach(btn => {
      btn.addEventListener('click', () => {
        const pos = Number(btn.getAttribute('data-unpick-pos'));
        const cur = (examState.builtTokensByDrill[drill.id] || []).slice();
        cur.splice(pos, 1);
        examState.builtTokensByDrill[drill.id] = cur;
        delete examState.drillCheckedByDrill[drill.id];
        renderExamTab(body, ctx);
      });
    });

    const chkBtn = document.getElementById('hskCheckDrillBtn');
    if (chkBtn) chkBtn.addEventListener('click', () => {
      const builtIdxs = examState.builtTokensByDrill[drill.id] || [];
      const res = gradeSentenceDrill(builtIdxs.map(i => shuffled[i]), drill.answer);
      examState.drillCheckedByDrill[drill.id] = res;
      if (res.ok) saveHskExamProgress({ mockScores: { [drill.id]: { ok: true, at: Date.now() } } }, 15);
      renderExamTab(body, ctx);
    });

    const clrBtn = document.getElementById('hskClearDrillBtn');
    if (clrBtn) clrBtn.addEventListener('click', () => {
      examState.builtTokensByDrill[drill.id] = [];
      delete examState.drillCheckedByDrill[drill.id];
      renderExamTab(body, ctx);
    });

    const playAns = document.getElementById('hskPlayDrillAnsBtn');
    if (playAns && ctx && typeof ctx.playCharAudio === 'function') {
      playAns.addEventListener('click', () => ctx.playCharAudio({ s: drill.answer, p: '', lv: drill.lv || 1 }));
    }
  }

  const HSK_WRITING_PROMPTS = [
    { id: 'wr3_1', lv: 3, title: 'Đặt câu cuối tuần cùng bạn (HSK 3)', minChars: 18, requiredWords: ['周末', '一起', '图书馆'], prompt: 'Viết 1–2 câu kể về dự định cuối tuần này đi thư viện cùng bạn, bắt buộc dùng: 周末, 一起, 图书馆.', sampleZh: '这个周末我和朋友一起去图书馆复习汉语。', samplePy: 'Zhège zhōumò wǒ hé péngyou yìqǐ qù túshūguǎn fùxí Hànyǔ.', sampleVi: 'Cuối tuần này tôi cùng bạn đến thư viện ôn tiếng Hán.' },
    { id: 'wr3_2', lv: 3, title: 'Dùng câu chữ 把 (HSK 3)', minChars: 15, requiredWords: ['把', '放在', '桌子'], prompt: 'Viết 1–2 câu dùng cấu trúc chữ 把 kể việc đặt sách/điện thoại lên bàn (dùng: 把, 放在, 桌子).', sampleZh: '我回家以后先把书包和手机放在桌子上。', samplePy: 'Wǒ huí jiā yǐhòu xiān bǎ shūbāo hé shǒujī fàng zài zhuōzi shàng.', sampleVi: 'Sau khi về nhà tôi đặt cặp sách và điện thoại lên bàn trước.' },
    { id: 'wr4_1', lv: 4, title: 'Thói quen giữ sức khỏe (HSK 4)', minChars: 35, requiredWords: ['不仅', '而且', '坚持'], prompt: 'Viết đoạn văn ngắn (~40 chữ) nói về lợi ích của việc tập thể dục đều đặn, dùng: 不仅, 而且, 坚持.', sampleZh: '每天坚持跑步不仅能增强体质，而且可以缓解工作压力，让我白天学习更有精神。', samplePy: 'Měitiān jiānchí pǎobù bùjǐn néng zēngqiáng tǐzhì, érqiě kěyǐ huǎnjiě gōngzuò yālì, ràng wǒ báitiān xuéxí gèng yǒu jīngshén.', sampleVi: 'Mỗi ngày kiên trì chạy bộ không chỉ tăng cường thể chất mà còn giảm áp lực công việc, giúp ban ngày học tập tỉnh táo hơn.' },
    { id: 'wr4_2', lv: 4, title: 'Phương pháp học ngoại ngữ (HSK 4)', minChars: 35, requiredWords: ['无论', '只要', '进步'], prompt: 'Viết đoạn văn ngắn (~40 chữ) chia sẻ kinh nghiệm học tiếng Trung, dùng: 无论, 只要, 进步.', sampleZh: '学习汉语无论遇到什么困难都别放弃，只要每天多听多说，几个月后一定会看到明显进步。', samplePy: 'Xuéxí Hànyǔ wúlùn yùdào shénme kùnnan dōu bié fàngqì, zhǐyào měitiān duō tīng duō shuō, jǐ gè yuè hòu yídìng huì kàndào míngxiǎn jìnbù.', sampleVi: 'Học tiếng Hán bất kể gặp khó khăn gì cũng đừng bỏ cuộc, chỉ cần mỗi ngày nghe nói nhiều hơn thì vài tháng sau chắc chắn thấy tiến bộ rõ rệt.' },
    { id: 'wr5_1', lv: 5, title: 'Đoạn văn nối từ HSK 5 (80 chữ)', minChars: 55, requiredWords: ['阅读', '效率', '养成', '习惯'], prompt: 'Viết đoạn văn ngắn (~60–80 chữ) bàn về thói quen đọc sách nâng cao hiệu quả tư duy, dùng đủ 4 từ: 阅读, 效率, 养成, 习惯.', sampleZh: '在碎片化信息时代，坚持深度阅读显得尤为重要。养成每天睡前读书半小时的习惯，不仅能拓宽知识面，还能帮助我们提升专注力与思考效率，避免盲目焦虑。', samplePy: 'Zài suìpiànhuà xìnxī shídài, jiānchí shēndù yuèdú xiǎnde yóuwéi zhòngyào. Yǎngchéng měitiān shuìqián dúshū bàn xiǎoshí de xíguàn, bùjǐn néng tuòkuān zhīshimiàn, hái néng bāngzhù wǒmen tíshēng zhuānzhùlì yǔ sīkǎo xiàolǜ, bìmiǎn mángmù jiāolǜ.', sampleVi: 'Trong thời đại thông tin phân mảnh, kiên trì đọc sâu càng trở nên quan trọng. Hình thành thói quen đọc sách nửa tiếng trước khi ngủ không chỉ mở rộng kiến thức mà còn nâng cao sự tập trung và hiệu suất tư duy.' },
    { id: 'wr6_1', lv: 6, title: 'Nghị luận ngắn & Thành ngữ (HSK 6)', minChars: 75, requiredWords: ['守正创新', '传承', '兼顾'], prompt: 'Viết đoạn nghị luận ngắn (~80–100 chữ) về bảo tồn văn hóa truyền thống trong thời đại số, dùng: 守正创新, 传承, 兼顾.', sampleZh: '面对数字化浪潮，传统文化的保护不能停留在被动展览，而应坚持守正创新。在保留核心技艺与历史脉络的同时，兼顾现代审美与传播形式，方能让古老智慧真正融入当代生活，实现可持续的传承。', samplePy: 'Miànduì shùzìhuà làngcháo, chuántǒng wénhuà de bǎohù bù néng tíngliú zài bèidòng zhǎnlǎn, ér yīng jiānchí shǒuzhèng chuàngxīn. Zài bǎoliú héxīn jìyì yǔ lìshǐ màiluò de tóngshí, jiāngù xiàndài shěnměi yǔ chuánbō xíngshì, fāng néng ràng gǔlǎo zhìhuì zhēnzhèng róngrù dāngdài shēnghuó, shíxiàn kěchíxù de chuánchéng.', sampleVi: 'Trước làn sóng số hóa, bảo vệ văn hóa truyền thống không thể dừng ở trưng bày thụ động mà cần giữ gốc đổi mới, vừa giữ kỹ nghệ cốt lõi vừa kết hợp thẩm mỹ hiện đại để truyền thừa bền vững.' }
  ];

  function evaluateHskWriting(text, pr) {
    const raw = String(text || '').trim();
    const hanziCount = (raw.match(/[\u4e00-\u9fff]/g) || []).length;
    const kwResults = (pr.requiredWords || []).map(w => ({ word: w, hit: raw.includes(w) }));
    const hitCount = kwResults.filter(k => k.hit).length;
    const hasPunct = /[。！？]$/.test(raw);
    const lenRatio = pr.minChars ? Math.min(1, hanziCount / pr.minChars) : 1;
    const kwRatio = kwResults.length ? (hitCount / kwResults.length) : 1;
    const score = Math.round(lenRatio * 45 + kwRatio * 45 + (hasPunct ? 10 : 0));
    return { hanziCount, kwResults, hitCount, hasPunct, score };
  }

  function renderWritingMarkup() {
    const idx = Math.max(0, Math.min(HSK_WRITING_PROMPTS.length - 1, Number(examState.writingIdx) || 0));
    const pr = HSK_WRITING_PROMPTS[idx];
    const val = examState.writingTexts[pr.id] || '';
    const liveCount = (val.match(/[\u4e00-\u9fff]/g) || []).length;
    const res = examState.writingResults[pr.id] || null;
    return `
      <div id="hskWritingWrap" class="hsk-paper-card p-5 space-y-4 max-w-3xl mx-auto">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 class="text-sm font-extrabold" style="color:#A62B21">✍️ Luyện Viết Tự Luận &amp; Chấm Tiêu Chí (HSK 3–6)</h2>
            <p class="text-xs text-slate-600 dark:text-slate-300">Kiểm tra tự động số chữ Hán, từ khóa/cấu trúc bắt buộc và dấu câu kết thúc.</p>
          </div>
          <div class="flex flex-wrap gap-1">
            ${HSK_WRITING_PROMPTS.map((item, i) => `
              <button type="button" data-wr-pick="${i}" class="px-2.5 py-1 rounded-lg text-[11px] font-extrabold border cursor-pointer ${i === idx ? 'hsk-char-tile-sel' : 'hsk-sub-card'}">Đề ${i + 1} · H${item.lv}</button>
            `).join('')}
          </div>
        </div>
        <div class="hsk-sub-card p-3.5 space-y-2">
          <div class="text-xs font-extrabold text-amber-800 dark:text-amber-300">${escapeHtml(pr.title)}</div>
          <div class="text-sm font-bold text-slate-900 dark:text-slate-100">${escapeHtml(pr.prompt)}</div>
          <div class="flex flex-wrap items-center gap-1.5 text-[11px] font-bold">
            <span class="px-2 py-0.5 rounded bg-amber-100 text-amber-900">Tối thiểu ${pr.minChars} chữ Hán</span>
            ${pr.requiredWords.map(w => `<span class="px-2 py-0.5 rounded border border-amber-900/20 bg-white">${escapeHtml(w)}</span>`).join('')}
          </div>
        </div>
        <div class="space-y-1.5">
          <textarea id="hskWritingTextarea" rows="4" placeholder="Nhập câu/đoạn văn tiếng Trung của bạn tại đây..." class="w-full hsk-sub-card p-3 text-sm font-bold outline-none">${escapeHtml(val)}</textarea>
          <div class="flex items-center justify-between text-[11px] font-bold text-slate-500">
            <span>Số chữ Hán hiện tại: <strong id="hskWritingCharCount">${liveCount}</strong> / ${pr.minChars} chữ</span>
            <span>Nhớ kết thúc bằng dấu câu chuẩn (。 ！ ？)</span>
          </div>
        </div>
        <div class="flex flex-wrap gap-2">
          <button type="button" id="hskWritingCheckBtn" class="hsk-btn-son px-4 py-2 rounded-xl text-xs font-extrabold cursor-pointer">✓ Chấm tiêu chí</button>
          <button type="button" id="hskWritingSampleBtn" class="hsk-btn-paper px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer">${examState.writingShowSample ? '🙈 Ẩn bài mẫu' : '👁 Xem bài mẫu'}</button>
          <button type="button" id="hskWritingPlayBtn" class="hsk-btn-bronze px-3.5 py-2 rounded-xl text-xs font-extrabold cursor-pointer">🔊 Nghe bài mẫu</button>
        </div>
        ${res ? `
          <div id="hskWritingResultBox" class="hsk-sub-card p-3.5 space-y-2 text-xs font-bold">
            <div class="flex items-center justify-between">
              <span style="color:#A62B21">Điểm tiêu chí: <strong>${res.score}/100</strong></span>
              <span>${res.hanziCount >= pr.minChars ? '✅ Đủ độ dài' : `⚠️ Thiếu ${pr.minChars - res.hanziCount} chữ`} · ${res.hasPunct ? '✅ Đủ dấu câu' : '⚠️ Thiếu dấu câu cuối (。！？)'}</span>
            </div>
            <div class="flex flex-wrap gap-1.5">
              ${res.kwResults.map(k => `<span class="px-2 py-0.5 rounded ${k.hit ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}">${k.hit ? '✓' : '✗'} ${escapeHtml(k.word)}</span>`).join('')}
            </div>
          </div>
        ` : ''}
        ${examState.writingShowSample ? `
          <div class="rounded-xl p-3.5 space-y-1" style="background:#FFF8EC;border:1px solid #DFC49B;">
            <div class="text-[11px] font-black" style="color:#A62B21">📖 BÀI MẪU THAM KHẢO</div>
            <div class="text-sm font-black text-slate-900">${escapeHtml(pr.sampleZh)}</div>
            <div class="text-xs font-bold" style="color:#A62B21">${escapeHtml(pr.samplePy)}</div>
            <div class="text-xs text-slate-600">${escapeHtml(pr.sampleVi)}</div>
          </div>
        ` : ''}
      </div>
    `;
  }

  function bindWritingEvents(body, ctx) {
    const idx = Math.max(0, Math.min(HSK_WRITING_PROMPTS.length - 1, Number(examState.writingIdx) || 0));
    const pr = HSK_WRITING_PROMPTS[idx];
    body.querySelectorAll('[data-wr-pick]').forEach(btn => {
      btn.addEventListener('click', () => {
        examState.writingIdx = Number(btn.getAttribute('data-wr-pick')) || 0;
        examState.writingShowSample = false;
        renderExamTab(body, ctx);
      });
    });
    const ta = document.getElementById('hskWritingTextarea');
    const cntEl = document.getElementById('hskWritingCharCount');
    if (ta) ta.addEventListener('input', () => {
      examState.writingTexts[pr.id] = ta.value;
      if (cntEl) cntEl.textContent = String((ta.value.match(/[\u4e00-\u9fff]/g) || []).length);
    });
    const chk = document.getElementById('hskWritingCheckBtn');
    if (chk) chk.addEventListener('click', () => {
      const txt = ta ? ta.value : (examState.writingTexts[pr.id] || '');
      examState.writingTexts[pr.id] = txt;
      const res = evaluateHskWriting(txt, pr);
      examState.writingResults[pr.id] = res;
      if (res.score >= 70) saveHskExamProgress({ mockScores: { [pr.id]: { score: res.score, at: Date.now() } } }, 15);
      renderExamTab(body, ctx);
    });
    const smp = document.getElementById('hskWritingSampleBtn');
    if (smp) smp.addEventListener('click', () => { examState.writingShowSample = !examState.writingShowSample; renderExamTab(body, ctx); });
    const ply = document.getElementById('hskWritingPlayBtn');
    if (ply) ply.addEventListener('click', () => ctx.playCharAudio({ s: pr.sampleZh, p: pr.samplePy, lv: pr.lv || 4 }));
  }

  async function render(tab, body, ctx) {
    if (tab === 'placement') return renderPlacementTab(body, ctx);
    if (tab === 'exam') {
      if (ctx && (ctx.subMode === 'reading' || ctx.subMode === 'ordering' || ctx.subMode === 'dialogue' || ctx.subMode === 'mock' || ctx.subMode === 'hskk' || ctx.subMode === 'writing')) {
        examState.subMode = ctx.subMode;
      }
      if (ctx && ctx.subMode === 'dialogue' && Number(ctx.level) >= 1 && Number(ctx.level) <= 6) {
        examState.dialogueLevel = Number(ctx.level);
      }
      if (ctx && Number.isInteger(ctx.dialogueIdx) && ctx.dialogueIdx >= 0) {
        examState.activeDialogueIdx = ctx.dialogueIdx;
        examState.dialogueLookupToken = null;
      }
      if (ctx && Number.isInteger(ctx.passageIdx) && ctx.passageIdx >= 0) {
        examState.activePassageIdx = ctx.passageIdx;
        examState.highlightedSid = '';
        examState.readingSubmitted = false;
      }
      if (ctx && Number.isInteger(ctx.drillIdx) && ctx.drillIdx >= 0) {
        examState.activeDrillIdx = ctx.drillIdx;
      }
      if (ctx && ctx.subMode === 'mock' && ctx.mockLevel) {
        const changedMock = examState.mockLevel !== ctx.mockLevel || Number(examState.mockSet) !== (Number(ctx.mockSet) || 1);
        examState.mockLevel = ctx.mockLevel;
        examState.mockSet = Number(ctx.mockSet) || 1;
        if (changedMock) {
          if (examState.mockTimer) { clearInterval(examState.mockTimer); examState.mockTimer = null; }
          examState.mockRunning = false;
          examState.mockQuestions = [];
          examState.mockAnswers = {};
          examState.mockPlaysLeft = {};
          examState.mockSubmitted = false;
          examState.mockSecondsLeft = 480;
        }
      }
      return renderExamTab(body, ctx);
    }
  }

  return {
    render,
    computePlacementResult,
    buildHskRadarSvg,
    gradeSentenceDrill,
    deterministicShuffle
  };
});
