(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  if (root && typeof root === 'object') {
    root.HskStrokeStudio = api;
    root.HskSpeechScorer = api.HskSpeechScorer;
    root.openHskStudio = opts => api.open(opts);
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const STROKE_STORAGE_KEY = 'hsk_stroke_mastered_v1';
  const RESAMPLE_N = 20;

  // =========================================================================
  // PURE GEOMETRY & VECTOR STROKE GRADING (Testable in Node & 60fps in DOM)
  // =========================================================================

  function fontMedianToSvg(medianPts) {
    if (!Array.isArray(medianPts)) return [];
    return medianPts.map(pt => [Number(pt[0]) || 0, 900 - (Number(pt[1]) || 0)]);
  }

  function dist(a, b) {
    const dx = a[0] - b[0];
    const dy = a[1] - b[1];
    return Math.hypot(dx, dy);
  }

  function polylineLength(pts) {
    let total = 0;
    for (let i = 1; i < pts.length; i++) total += dist(pts[i - 1], pts[i]);
    return total;
  }

  function resamplePolyline(pts, n = RESAMPLE_N) {
    if (!Array.isArray(pts) || pts.length === 0) return [];
    if (pts.length === 1) return Array.from({ length: n }, () => pts[0].slice());

    const totalLen = polylineLength(pts);
    if (totalLen < 1e-3) return Array.from({ length: n }, () => pts[0].slice());

    const out = [pts[0].slice()];
    const step = totalLen / (n - 1);
    let accum = 0;
    let prev = pts[0];

    for (let i = 1; i < pts.length; i++) {
      let cur = pts[i];
      let seg = dist(prev, cur);
      while (accum + seg >= step && out.length < n) {
        const remain = step - accum;
        const t = seg > 0 ? remain / seg : 0;
        const nx = prev[0] + (cur[0] - prev[0]) * t;
        const ny = prev[1] + (cur[1] - prev[1]) * t;
        const interp = [nx, ny];
        out.push(interp);
        prev = interp;
        seg = dist(prev, cur);
        accum = 0;
      }
      accum += seg;
      prev = cur;
    }

    while (out.length < n) out.push(pts[pts.length - 1].slice());
    return out;
  }

  function cosineSimilarity(v1, v2) {
    const m1 = Math.hypot(v1[0], v1[1]);
    const m2 = Math.hypot(v2[0], v2[1]);
    if (m1 < 1e-3 || m2 < 1e-3) return 1;
    return (v1[0] * v2[0] + v1[1] * v2[1]) / (m1 * m2);
  }

  function meanPairwiseDist(a, b) {
    const n = Math.min(a.length, b.length);
    if (n === 0) return Infinity;
    let sum = 0;
    for (let i = 0; i < n; i++) sum += dist(a[i], b[i]);
    return sum / n;
  }

  function gradeStroke(userPts, rawFontMedian, opts = {}) {
    if (!Array.isArray(userPts) || userPts.length < 2) {
      return { ok: false, reason: 'short', message: 'Kéo dài nét hơn một chút nhé.' };
    }
    const targetPts = fontMedianToSvg(rawFontMedian);
    if (targetPts.length < 2) {
      return { ok: false, reason: 'invalid', message: 'Thiếu dữ liệu nét mẫu.' };
    }

    const targetLen = polylineLength(targetPts);
    const userLen = polylineLength(userPts);
    const minStrokeLen = Math.max(16, targetLen * 0.30);
    if (userLen < minStrokeLen) {
      return { ok: false, reason: 'short', message: 'Nét hơi ngắn — hãy viết hết nét nhé.' };
    }

    const isDot = targetLen < 140;
    const coarse = !!opts.coarse;
    const endTol = (coarse ? 265 : 225) + (isDot ? 35 : 0);
    const maxAvgDist = (coarse ? 215 : 185) + (isDot ? 30 : 0);

    const uSample = resamplePolyline(userPts, RESAMPLE_N);
    const tSample = resamplePolyline(targetPts, RESAMPLE_N);

    const startDist = dist(uSample[0], tSample[0]);
    const endDist = dist(uSample[RESAMPLE_N - 1], tSample[RESAMPLE_N - 1]);

    const tVec = [tSample[RESAMPLE_N - 1][0] - tSample[0][0], tSample[RESAMPLE_N - 1][1] - tSample[0][1]];
    const uVec = [uSample[RESAMPLE_N - 1][0] - uSample[0][0], uSample[RESAMPLE_N - 1][1] - uSample[0][1]];
    const tNetDist = Math.hypot(tVec[0], tVec[1]);

    const avgFwd = meanPairwiseDist(uSample, tSample);
    const avgRev = meanPairwiseDist(uSample.slice().reverse(), tSample);

    if (tNetDist > 65 && cosineSimilarity(uVec, tVec) < 0.20) {
      return { ok: false, reason: 'direction', message: 'Ngược chiều bút thuận — chú ý điểm bắt đầu!' };
    }
    if (targetLen > 90 && avgFwd > avgRev * 0.94) {
      return { ok: false, reason: 'direction', message: 'Ngược chiều nét chuẩn rồi!' };
    }
    if (startDist > endTol || endDist > endTol) {
      return { ok: false, reason: 'position', message: 'Đặt bút hoặc kết thúc lệch khung, thử lại nhé.' };
    }
    if (avgFwd > maxAvgDist) {
      return { ok: false, reason: 'shape', message: 'Dáng nét chưa khớp mẫu — bám sát nét mờ hơn.' };
    }
    const lenRatio = userLen / Math.max(1, targetLen);
    if (lenRatio < 0.42 || lenRatio > 2.25) {
      return { ok: false, reason: 'length', message: 'Độ dài nét chưa cân đối với mẫu.' };
    }

    const score = Math.max(60, Math.min(100, Math.round(100 - (avgFwd / maxAvgDist) * 32)));
    return { ok: true, score };
  }

  function escapeHtml(str) {
    return String(str || '').replace(/[&<>"']/g, ch => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[ch]));
  }

  const RADICAL_MEANINGS = {
    '一': 'Nét ngang / Số một', '人': 'Người', '亻': 'Người (đứng)', '口': 'Miệng', '女': 'Phụ nữ',
    '子': 'Con cái', '山': 'Núi', '川': 'Sông', '工': 'Công việc', '土': 'Đất',
    '大': 'To lớn', '小': 'Nhỏ bé', '门': 'Cửa', '心': 'Tim / Tâm', '忄': 'Tâm lý / Tình cảm',
    '手': 'Bàn tay', '扌': 'Động tác tay', '日': 'Mặt trời / Ngày', '月': 'Mặt trăng / Tháng',
    '木': 'Cây gỗ', '水': 'Nước', '氵': 'Nước (3 chấm)', '火': 'Lửa', '灬': 'Lửa (4 chấm)',
    '言': 'Lời nói', '讠': 'Ngôn ngữ', '金': 'Vàng / Kim loại', '钅': 'Kim loại',
    '糸': 'Sợi tơ', '纟': 'Sợi / Vải', '艹': 'Cỏ cây', '竹': 'Tre trúc',
    '辶': 'Bước đi / Di chuyển', '食': 'Ăn uống', '饣': 'Thức ăn', '足': 'Chân / Đi lại',
    '目': 'Mắt', '耳': 'Tai', '马': 'Ngựa', '牛': 'Trâu bò', '羊': 'Dê / Cừu',
    '雨': 'Mưa', '风': 'Gió', '车': 'Xe cộ', '贝': 'Tiền bạc / Báu vật'
  };

  function formatDecomp(dec) {
    if (!dec || dec === '？') return 'Chữ đơn';
    const labels = {
      '\u2FF0': 'Trái→Phải: ', '\u2FF1': 'Trên→Dưới: ', '\u2FF2': 'Trái-Giữa-Phải: ',
      '\u2FF3': 'Trên-Giữa-Dưới: ', '\u2FF4': 'Khung kín: ', '\u2FF5': 'Bao trên: ',
      '\u2FF6': 'Bao dưới: ', '\u2FF7': 'Bao trái: ', '\u2FF8': 'Góc trên-trái: ',
      '\u2FF9': 'Góc trên-phải: ', '\u2FFA': 'Góc dưới-trái: ', '\u2FFB': 'Chồng nét: '
    };
  let s = String(dec);
    const first = s[0];
    const outer = labels[first] || '';
    const rest = (outer ? s.slice(1) : s).replace(/[\u2FF0-\u2FFB]/g, ' ').replace(/\s+/g, ' ').trim();
    return (outer + rest).replace(/？/g, '?').trim() || 'Chữ đơn';
  }

  function buildSvgPathFromPts(pts) {
    if (!pts || !pts.length) return '';
    return pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ');
  }

  function hskTelemetryKey() {
    try {
      if (typeof window !== 'undefined' && window.AuthSyncManager && typeof window.AuthSyncManager._scopedKey === 'function') {
        return window.AuthSyncManager._scopedKey('hsk_telemetry_v1');
      }
    } catch (_) {}
    return 'hsk_telemetry_v1';
  }

  function loadMasteredMap() {
    try {
      if (typeof localStorage === 'undefined') return {};
      const rawTel = localStorage.getItem(hskTelemetryKey());
      const telStrokes = rawTel ? (JSON.parse(rawTel).masteredStrokes || {}) : {};
      const legacyRaw = localStorage.getItem(STROKE_STORAGE_KEY);
      const legacy = legacyRaw ? JSON.parse(legacyRaw) : {};
      return { ...legacy, ...telStrokes };
    } catch (_) {
      return {};
    }
  }

  function saveMasteredChar(ch, score) {
    try {
      if (typeof localStorage === 'undefined') return;
      const map = loadMasteredMap();
      const isNew = !map[ch];
      map[ch] = { score: Math.max(Number(score) || 90, (map[ch] && map[ch].score) || 0), at: Date.now() };
      localStorage.setItem(STROKE_STORAGE_KEY, JSON.stringify(map));

      const tKey = hskTelemetryKey();
      const tel = JSON.parse(localStorage.getItem(tKey) || '{}');
      tel.masteredStrokes = { ...(tel.masteredStrokes || {}), [ch]: map[ch] };
      localStorage.setItem(tKey, JSON.stringify(tel));

      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('hsk-telemetry-updated', { detail: tel }));
        if (window.AuthSyncManager && typeof window.AuthSyncManager.saveUserData === 'function') {
          const xpPatch = isNew && window.state ? { stats: { xp: Number(window.state.xp || 0) + 15 } } : {};
          window.AuthSyncManager.saveUserData(xpPatch);
        }
      }
    } catch (_) {}
  }

  // =========================================================================
  // STUDIO CONTROLLER (Lazy fetches data/hsk/*.json + Native <dialog>)
  // =========================================================================

  const state = {
    activeTab: 'strokes',
    mode: 'guide', // 'guide' | 'quiz' | 'blind'
    highlightRadical: true,
    animSpeed: 1.0,
    charLevel: 1,
    charQuery: '',
    currentChar: '爱',
    completedStrokes: 0,
    strokeMistakes: 0,
    currentStrokeWrongStreak: 0,
    embeddedTarget: null,
    embeddedHideChrome: false,
    embeddedCleanTopic: false,
    embeddedStrokeSlice: null,
    embeddedTopicFilter: null,
    embeddedMockLevel: '',
    embeddedMockSet: 1,
    embeddedOnOpenStroke: null,
    isRoomMode: false,
    roomTitle: '',
    roomSubtitle: '',
    roomBadge: '',
    roomOnClose: null,
    isAnimating: false,
    isDrawing: false,
    activePointerId: null,
    userPts: [],
    pinyinInitial: 'all',
    pinyinQuery: '',
    activeSyllable: 'ma',
    activeGuideKey: '',
    blendInitial: 'b',
    blendFinal: 'a',
    blendTone: '1',
    shadowUrl: '',
    shadowStatus: '',
    shadowResult: null,
    isRecording: false,
    mediaRecorder: null,
    recordTimer: null,
    quizTarget: null,
    quizScore: 0,
    quizStreak: 0,
    activeRoadmapStep: null,
    pyShowAllGrid: false,
    cache: {
      pinyin: null,
      chars: null,
      studioMap: null,
      studioMapPromise: null,
      strokesByTier: {}
    },
    audioEl: null,
    audioSeqId: 0,
    animTimer: null
  };

  async function fetchJsonCached(url) {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status} (${url})`);
    return res.json();
  }

  async function ensurePinyinData() {
    if (!state.cache.pinyin) {
      state.cache.pinyin = await fetchJsonCached('/data/hsk/hsk0_pinyin.json');
    }
    return state.cache.pinyin;
  }

  async function ensureCharsData() {
    if (!state.cache.chars) {
      state.cache.chars = await fetchJsonCached('/data/hsk/chars_hsk1_9.json');
    }
    return state.cache.chars;
  }

  async function ensureStrokeTier(lv) {
    const tierKey = Number(lv) >= 7 ? 'h7_9' : `h${Math.max(1, Number(lv) || 1)}`;
    if (!state.cache.strokesByTier[tierKey]) {
      state.cache.strokesByTier[tierKey] = await fetchJsonCached(`/data/hsk/strokes_${tierKey}.json`);
    }
    return state.cache.strokesByTier[tierKey];
  }

  function ensureStudioAudioMap() {
    if (state.cache.studioMap) return Promise.resolve(state.cache.studioMap);
    if (state.cache.studioMapPromise) return state.cache.studioMapPromise;
    state.cache.studioMapPromise = fetchJsonCached('/data/hsk/studio_audio_map.json')
      .then(map => {
        state.cache.studioMap = map && typeof map === 'object' ? map : {};
        return state.cache.studioMap;
      })
      .catch(() => {
        state.cache.studioMap = {};
        return state.cache.studioMap;
      });
    return state.cache.studioMapPromise;
  }

  function getPinyinUrl(fileOrBase) {
    const fn = String(fileOrBase || '').endsWith('.mp3') ? fileOrBase : `${fileOrBase}.mp3`;
    const qs = (/5\.mp3$/i.test(fn) || fn === 'ao4.mp3' || fn === 'lian4.mp3') ? '?v=f1' : '';
    return `/api/hsk/audio/pinyin/${encodeURIComponent(fn)}${qs}`;
  }

  function playAudioUrl(url, rate = 1.0, onDone = null, onError = null) {
    try {
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        try { window.speechSynthesis.cancel(); } catch (_) {}
      }
      if (!state.audioEl && typeof Audio === 'function') {
        state.audioEl = new Audio();
      }
      if (!state.audioEl) {
        if (typeof onError === 'function') onError();
        else if (typeof onDone === 'function') onDone();
        return;
      }
      if (typeof window !== 'undefined' && typeof window.pauseAllOtherAudio === 'function') {
        window.pauseAllOtherAudio(state.audioEl);
      }
      let settled = false;
      const doneOk = () => {
        if (settled) return;
        settled = true;
        if (typeof onDone === 'function') onDone();
      };
      const doneErr = () => {
        if (settled) return;
        settled = true;
        if (typeof onError === 'function') onError();
        else if (typeof onDone === 'function') onDone();
      };
      state.audioEl.onended = null;
      state.audioEl.onerror = null;
      state.audioEl.pause();
      state.audioEl.muted = false;
      state.audioEl.volume = 1.0;
      state.audioEl.src = url;
      state.audioEl.playbackRate = rate;
      state.audioEl.currentTime = 0;
      state.audioEl.onended = doneOk;
      state.audioEl.onerror = doneErr;
      const p = state.audioEl.play();
      if (p && typeof p.catch === 'function') p.catch(() => doneErr());
    } catch (_) {
      if (typeof onError === 'function') onError();
      else if (typeof onDone === 'function') onDone();
    }
  }

  function playPinyinFile(fileOrBase, rate = 1.0) {
    state.audioSeqId += 1;
    playAudioUrl(getPinyinUrl(fileOrBase), rate);
  }

  function detectAllSyllableFiles(rawPy, syllMap) {
    if (!rawPy || !syllMap) return [];
    const primary = String(rawPy).trim().toLowerCase().split(/[,·|/;]+/)[0] || '';
    const tokens = primary.split(/[\s'’\u2018\u2019-]+/).filter(Boolean);
    const toneFromChar = ch => {
      if (/[āēīōūǖ]/.test(ch)) return '1';
      if (/[áéíóúǘń]/.test(ch)) return '2';
      if (/[ǎěǐǒǔǚň]/.test(ch)) return '3';
      if (/[àèìòùǜǹ]/.test(ch)) return '4';
      return '0';
    };
    const toAsciiChar = ch => ch.replace(/[ǖǘǚǜü]/g, 'v').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z]/g, '');
    const pickFile = (base, tone) => {
      const files = syllMap[base];
      if (!files || !files.length) return '';
      const t = tone === '0' ? (files.includes(`${base}5.mp3`) ? '5' : '1') : tone;
      const target = `${base}${t}.mp3`;
      return files.includes(target) ? target : files[0];
    };

    const out = [];
    for (const tok of tokens) {
      const numM = tok.replace(/u:/g, 'v').replace(/[ǖǘǚǜü]/g, 'v').match(/^([a-z]{1,8})([1-5])$/);
      if (numM && syllMap[numM[1]]) {
        out.push(pickFile(numM[1], numM[2]));
        continue;
      }
      const chars = [];
      const tones = [];
      for (const ch of Array.from(tok)) {
        const asc = toAsciiChar(ch);
        if (!asc) continue;
        chars.push(asc);
        tones.push(toneFromChar(ch));
      }
      const ascii = chars.join('');
      let pos = 0;
      while (pos < ascii.length) {
        let matchedLen = 0;
        for (let len = Math.min(6, ascii.length - pos); len >= 1; len--) {
          const sub = ascii.slice(pos, pos + len);
          if (!syllMap[sub]) continue;
          const rest = ascii.slice(pos + len);
          if (!rest || Object.keys(syllMap).some(k => rest.startsWith(k))) {
            matchedLen = len;
            break;
          }
          if (!matchedLen) matchedLen = len;
        }
        if (!matchedLen) break;
        const sub = ascii.slice(pos, pos + matchedLen);
        const sylTone = tones.slice(pos, pos + matchedLen).find(t => t !== '0') || '0';
        const f = pickFile(sub, sylTone);
        if (f) out.push(f);
        pos += matchedLen;
      }
    }
    return out;
  }

  function playPinyinSequence(files, rate = 1.0, onAllDone = null) {
    if (!Array.isArray(files) || !files.length) {
      if (typeof onAllDone === 'function') onAllDone();
      return;
    }
    const mySeq = ++state.audioSeqId;
    let idx = 0;
    const step = () => {
      if (state.audioSeqId !== mySeq) return;
      if (idx >= files.length) {
        if (typeof onAllDone === 'function') onAllDone();
        return;
      }
      const url = getPinyinUrl(files[idx++]);
      playAudioUrl(url, rate, () => {
        if (state.audioSeqId !== mySeq) return;
        if (idx < files.length) step();
        else if (typeof onAllDone === 'function') onAllDone();
      });
    };
    step();
  }

  function resolveZhVoice() {
    if (typeof window === 'undefined' || !window.speechSynthesis) return Promise.resolve(null);
    const findV = () => {
      const vs = window.speechSynthesis.getVoices() || [];
      return vs.find(v => /^zh[-_]?CN/i.test(v.lang)) || vs.find(v => /^zh/i.test(v.lang)) || null;
    };
    const immediate = findV();
    if (immediate) return Promise.resolve(immediate);
    return new Promise(resolve => {
      let settled = false;
      const done = () => {
        if (settled) return;
        settled = true;
        resolve(findV());
      };
      const t = setTimeout(done, 150);
      try {
        window.speechSynthesis.addEventListener('voiceschanged', () => { clearTimeout(t); done(); }, { once: true });
      } catch (_) {
        clearTimeout(t);
        done();
      }
    });
  }

  async function playCharAudio(charObj, opts = {}) {
    if (!charObj) return;
    const rate = Number(opts.rate) || 1.0;
    const onDone = typeof opts.onDone === 'function' ? opts.onDone : null;
    const playPinyinFallback = async () => {
      try {
        const pyData = await ensurePinyinData();
        const files = detectAllSyllableFiles(charObj.p, pyData && pyData.syllables);
        if (files.length) {
          playPinyinSequence(files, rate, onDone);
          return;
        }
      } catch (_) {}
      if (onDone) onDone();
    };
    const playWebSpeechFallback = async () => {
      const hanziCount = charObj.s ? Array.from(charObj.s).filter(c => /[\u4e00-\u9fff]/.test(c)).length : 0;
      if (hanziCount >= 1 && typeof window !== 'undefined' && window.speechSynthesis && typeof SpeechSynthesisUtterance === 'function') {
        try {
          const zhVoice = await resolveZhVoice();
          if (zhVoice || hanziCount >= 2) {
            state.audioSeqId += 1;
            const mySeq = state.audioSeqId;
            window.speechSynthesis.cancel();
            const u = new SpeechSynthesisUtterance(charObj.s);
            if (zhVoice) {
              u.voice = zhVoice;
              u.lang = zhVoice.lang || 'zh-CN';
            } else {
              u.lang = 'zh-CN';
            }
            u.rate = rate;
            u.onend = () => { if (onDone && state.audioSeqId === mySeq) onDone(); };
            u.onerror = () => { playPinyinFallback(); };
            window.speechSynthesis.speak(u);
            return;
          }
        } catch (_) {}
      }
      await playPinyinFallback();
    };

    if (charObj.audioUrl) {
      state.audioSeqId += 1;
      playAudioUrl(charObj.audioUrl, rate, onDone, playWebSpeechFallback);
      return;
    }

    if (charObj.audio) {
      state.audioSeqId += 1;
      const safePath = charObj.audio.split('/').map(encodeURIComponent).join('/');
      playAudioUrl(`/api/hsk/audio/word/${safePath}`, rate, onDone, playWebSpeechFallback);
      return;
    }

    const rawText = String(charObj.s || '').trim();
    const hanziCount = rawText ? Array.from(rawText).filter(c => /[\u4e00-\u9fff]/.test(c)).length : 0;
    if (hanziCount >= 1) {
      const studioMap = state.cache.studioMap || await ensureStudioAudioMap();
      const staticMappedUrl = studioMap && studioMap[rawText];
      if (staticMappedUrl) {
        state.audioSeqId += 1;
        playAudioUrl(staticMappedUrl, rate, onDone, () => {
          const lvParam = charObj.lv ? `&lv=${encodeURIComponent(String(charObj.lv))}` : '';
          playAudioUrl(`/api/hsk/audio/tts?text=${encodeURIComponent(rawText)}${lvParam}`, rate, onDone, playWebSpeechFallback);
        });
        return;
      }
      if (typeof fetch === 'function') {
        state.audioSeqId += 1;
        const lvParam = charObj.lv ? `&lv=${encodeURIComponent(String(charObj.lv))}` : '';
        playAudioUrl(`/api/hsk/audio/tts?text=${encodeURIComponent(rawText)}${lvParam}`, rate, onDone, playWebSpeechFallback);
        return;
      }
    }

    await playWebSpeechFallback();
  }

  function getActiveBodyEl() {
    return state.embeddedTarget || document.getElementById('hskStudioBody');
  }

  function ensureHskStyles() {
    if (document.getElementById('hskStudioStyles')) return;
      const style = document.createElement('style');
      style.id = 'hskStudioStyles';
      style.textContent = `
        #hskStudioDialog {
          position: fixed;
          inset: 0;
          width: 100vw;
          max-width: 100vw;
          height: 100dvh;
          max-height: 100dvh;
          border: 0;
          border-radius: 0;
          padding: 0;
          margin: 0;
          background-color: #F8EBDB;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 120 120'%3E%3Cg fill='none' stroke='%238C6D46' stroke-width='1' stroke-opacity='0.10'%3E%3Ccircle cx='60' cy='60' r='34'/%3E%3Ccircle cx='60' cy='60' r='22' stroke-dasharray='3 3'/%3E%3Ccircle cx='60' cy='60' r='10'/%3E%3Cpath d='M60 18v12M60 90v12M18 60h12M90 60h12M30 30l9 9M81 81l9 9M90 30l-9 9M39 81l-9 9'/%3E%3Ccircle cx='0' cy='0' r='18'/%3E%3Ccircle cx='120' cy='0' r='18'/%3E%3Ccircle cx='0' cy='120' r='18'/%3E%3Ccircle cx='120' cy='120' r='18'/%3E%3C/g%3E%3C/svg%3E");
          color: #2C221E;
          overflow: hidden;
          box-sizing: border-box;
        }
        html.dark #hskStudioDialog {
          background-color: #1A1614;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96' viewBox='0 0 96 96'%3E%3Cg fill='none' stroke='%23D6B37C' stroke-width='0.9' stroke-opacity='0.045'%3E%3Ccircle cx='48' cy='48' r='22'/%3E%3Ccircle cx='48' cy='48' r='12'/%3E%3Cpath d='M48 16v10M48 70v10M16 48h10M70 48h10'/%3E%3C/g%3E%3C/svg%3E");
          color: #F5ECE1;
        }
        #hskStudioDialog[open] {
          display: flex;
          flex-direction: column;
        }
        #hskStudioDialog.hsk-room-mode #hskStudioHeader {
          min-height: 64px;
          padding: 10px 24px;
          flex-wrap: nowrap;
        }
        #hskStudioBackBtn, #hskStudioCloseBtn {
          outline: none;
        }
        #hskStudioBackBtn:focus-visible, #hskStudioCloseBtn:focus-visible {
          box-shadow: 0 0 0 2px #A62B21;
        }
        .hsk-back-lbl {
          display: inline;
        }
        #hskStudioDialog.hsk-room-mode #hskStudioTitle {
          font-family: 'Lora', Georgia, serif;
          font-size: 19px !important;
          font-weight: 700 !important;
        }
        #hskStudioDialog.hsk-room-mode #hskStudioSubtitle {
          font-size: 13px !important;
        }
        #hskStudioDialog.hsk-room-mode #hskStudioBody {
          display: flex;
          flex-direction: column;
          padding: 24px 28px 40px;
          font-size: 15px;
        }
        .hsk-room-badge-pill {
          display: inline-flex;
          align-items: center;
          padding: 5px 12px;
          border-radius: 999px;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 0.03em;
          background: rgba(111, 24, 28, 0.09);
          color: #6F181C;
          white-space: nowrap;
        }
        html.dark .hsk-room-badge-pill {
          background: rgba(242, 207, 160, 0.14);
          color: #F2CFA0;
        }
        .hsk-center-stage {
          flex: 1 1 auto;
          width: 100%;
          max-width: 960px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 12px 0;
        }
        .hsk-reading-zh {
          font-size: 22px;
          line-height: 2.15;
          font-weight: 600;
        }
        .hsk-dialogue-zh {
          font-size: 21px;
          line-height: 1.95;
          font-weight: 700;
        }
        .hsk-drill-tile {
          font-size: 21px !important;
          font-weight: 800 !important;
          padding: 12px 20px !important;
          min-height: 52px;
          border-radius: 14px !important;
        }
        .hsk-room-mode .hsk-split-2col,
        .hsk-room-mode .hsk-pinyin-2col {
          width: 100%;
          max-width: 1400px;
          margin: 0 auto;
          gap: 24px;
        }
        .hsk-room-mode .hsk-grid-box {
          width: min(440px, 76vw);
          height: min(440px, 76vw);
        }
        .hsk-room-mode .hsk-char-grid {
          grid-template-columns: repeat(auto-fill, minmax(88px, 1fr));
          gap: 10px;
          max-height: calc(100dvh - 280px);
        }
        .hsk-room-mode .hsk-char-tile {
          padding: 12px 6px !important;
        }
        .hsk-room-mode .hsk-char-tile span:first-child {
          font-size: 26px !important;
        }
        .hsk-room-mode .hsk-char-tile span:nth-child(2) {
          font-size: 12px !important;
          margin-top: 4px !important;
        }
        @media (max-width: 640px) {
          #hskStudioDialog.hsk-room-mode #hskStudioHeader { padding: 10px 12px; gap: 8px; }
          #hskStudioDialog.hsk-room-mode #hskStudioTitle { font-size: 15px !important; }
          #hskStudioDialog.hsk-room-mode #hskStudioSubtitle { font-size: 11.5px !important; }
          #hskStudioDialog.hsk-room-mode #hskRoomBadgePill { display: none !important; }
          .hsk-back-lbl { display: none; }
          #hskStudioBackBtn { padding: 8px 11px !important; }
          #hskStudioDialog.hsk-room-mode #hskStudioBody { padding: 14px 14px 32px; }
          .hsk-reading-zh { font-size: 19px; line-height: 2.0; }
          .hsk-dialogue-zh { font-size: 18px; }
          .hsk-drill-tile { font-size: 18px !important; padding: 10px 14px !important; min-height: 46px; }
          .hsk-room-mode .hsk-grid-box { width: min(340px, 86vw); height: min(340px, 86vw); }
        }
        #hskStudioHeader {
          background: rgba(254, 247, 237, 0.96) !important;
          color: #2C221E !important;
          border-bottom: 1px solid #E5D3B8;
        }
        html.dark #hskStudioHeader {
          background: rgba(31, 26, 23, 0.96) !important;
          color: #F5ECE1 !important;
          border-bottom-color: #3D322A;
        }
        .hsk-dongson-strip {
          height: 6px;
          width: 100%;
          flex-shrink: 0;
          background-color: #EFE0C8;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='28' height='6' viewBox='0 0 28 6'%3E%3Cpath d='M0 3h6V1h8v4h8V3h6' fill='none' stroke='%23B47B2B' stroke-width='1.35' stroke-opacity='0.8'/%3E%3C/svg%3E");
          background-repeat: repeat-x;
        }
        html.dark .hsk-dongson-strip {
          background-color: #2A221D;
        }
        #hskStudioTitle {
          color: #2C221E !important;
        }
        html.dark #hskStudioTitle {
          color: #F5ECE1 !important;
        }
        #hskStudioSubtitle {
          color: #766254 !important;
        }
        html.dark #hskStudioSubtitle {
          color: #B8A89A !important;
        }
        #hskStudioBody > * {
          max-width: 1220px;
          margin-left: auto;
          margin-right: auto;
          width: 100%;
        }
        dialog:modal {
          overscroll-behavior: contain;
        }
        dialog::backdrop {
          overflow: hidden;
          overscroll-behavior: contain;
          background: rgba(44, 34, 30, 0.72);
        }
        .hsk-grid-box {
          position: relative;
          width: min(420px, 84vw);
          aspect-ratio: 1 / 1;
          border-radius: 18px;
          border: 2px solid #B47B2B;
          background: #FFFDF9;
          box-shadow: inset 0 0 0 1px rgba(180, 123, 43, 0.16), 0 10px 28px rgba(74, 52, 28, 0.08);
          touch-action: none;
          user-select: none;
          -webkit-user-select: none;
          overflow: hidden;
        }
        html.dark .hsk-grid-box {
          background: #241E1A;
          border-color: #D6A154;
        }
        .hsk-seal-badge {
          background: #A62B21;
          color: #FEF7ED;
          box-shadow: inset 0 0 0 1px rgba(254, 247, 237, 0.35);
        }
        .hsk-btn-paper {
          background: #FFFDF9;
          border: 1px solid #E5D3B8;
          color: #2C221E;
        }
        .hsk-btn-paper:hover {
          background: #FDF2E3;
        }
        html.dark .hsk-btn-paper {
          background: #2A221D;
          border-color: #3D322A;
          color: #F5ECE1;
        }
        .hsk-btn-done {
          background: #2F6F5E;
          color: #FFFFFF;
        }
        .hsk-btn-done:hover {
          background: #255A4C;
        }
        .hsk-guided-bar {
          background: rgba(254, 247, 237, 0.96);
          border-bottom: 1px solid #E5D3B8;
        }
        html.dark .hsk-guided-bar {
          background: #241E1A;
          border-bottom-color: #3D322A;
        }
        .hsk-stage-pill {
          background: #EFE0C8;
          color: #A62B21;
        }
        html.dark .hsk-stage-pill {
          background: #3A2F28;
          color: #E5B87B;
        }
        .hsk-tabs-wrap {
          background: #FDF2E3;
          border: 1px solid #E5D3B8;
        }
        html.dark .hsk-tabs-wrap {
          background: #2A221D;
          border-color: #3D322A;
        }
        .hsk-tab-active {
          background: #A62B21;
          color: #FEF7ED;
        }
        .hsk-tab-idle {
          color: #766254;
        }
        .hsk-tab-idle:hover {
          color: #2C221E;
          background: rgba(239, 224, 200, 0.6);
        }
        html.dark .hsk-tab-idle {
          color: #B8A89A;
        }
        html.dark .hsk-tab-idle:hover {
          color: #F5ECE1;
          background: #3A2F28;
        }
        .hsk-paper-card {
          background: #FEF7ED;
          border: 1px solid #E5D3B8;
          border-radius: 16px;
          box-shadow: 0 6px 18px rgba(74, 52, 28, 0.05);
        }
        html.dark .hsk-paper-card {
          background: #241E1A;
          border-color: #3D322A;
        }
        .hsk-sub-card {
          background: #FFFDF9;
          border: 1px solid #E5D3B8;
          border-radius: 12px;
        }
        .hsk-sub-card:hover {
          border-color: #B47B2B;
        }
        html.dark .hsk-sub-card {
          background: #1D1815;
          border-color: #3D322A;
        }
        .hsk-btn-son {
          background: #A62B21;
          color: #FEF7ED;
        }
        .hsk-btn-son:hover {
          background: #8C2119;
        }
        .hsk-btn-bronze {
          background: #B47B2B;
          color: #FFFDF9;
        }
        .hsk-btn-bronze:hover {
          background: #9A6620;
        }
        .hsk-kicker {
          color: #B47B2B;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.04em;
          text-transform: uppercase;
        }
        html.dark .hsk-kicker {
          color: #D6A154;
        }
        html.dark :is(#hskStudioDialog, .hsk-room-shell) [style*="color:#A62B21"],
        html.dark :is(#hskStudioDialog, .hsk-room-shell) [style*="color: #A62B21"] {
          color: #F08A7E !important;
        }
        html.dark :is(#hskStudioDialog, .hsk-room-shell) .text-slate-600,
        html.dark :is(#hskStudioDialog, .hsk-room-shell) .text-slate-500 {
          color: #C9B9A8 !important;
        }
        html.dark :is(#hskStudioDialog, .hsk-room-shell) .text-slate-700 {
          color: #E6DACB !important;
        }
        html.dark :is(#hskStudioDialog, .hsk-room-shell) .text-slate-900 {
          color: #FBF4E8 !important;
        }
        .hsk-pinyin-stack {
          max-width: 820px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .hsk-pinyin-2col {
          max-width: 1220px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          gap: 16px;
          align-items: start;
        }
        @media (min-width: 960px) {
          .hsk-pinyin-2col { grid-template-columns: minmax(0, 1.32fr) minmax(0, 0.95fr); }
          .hsk-pinyin-sticky { position: sticky; top: 4px; }
        }
        .hsk-seal-stamp {
          width: 26px;
          height: 26px;
          border-radius: 7px;
          display: inline-grid;
          place-items: center;
          font-size: 12px;
          font-weight: 900;
          border: 1.5px dashed #D4B483;
          color: #9A7B56;
          background: #FFFDF9;
        }
        .hsk-seal-stamp.is-earned {
          border-style: solid;
          border-color: #2F6F5E;
          background: #2F6F5E;
          color: #FFFFFF;
        }
        html.dark .hsk-seal-stamp {
          background: #1D1815;
          border-color: #524235;
          color: #A69382;
        }
        html.dark .hsk-seal-stamp.is-earned {
          background: #2F6F5E;
          border-color: #2F6F5E;
          color: #FFFFFF;
        }
        @keyframes hskToneDraw {
          0% { stroke-dashoffset: 100; filter: drop-shadow(0 0 0 rgba(166, 43, 33, 0)); }
          65% { stroke-dashoffset: 0; filter: drop-shadow(0 0 4px rgba(166, 43, 33, 0.55)); }
          100% { stroke-dashoffset: 0; filter: drop-shadow(0 0 0 rgba(166, 43, 33, 0)); }
        }
        @keyframes hskAudioRipple {
          0% { box-shadow: 0 0 0 0 rgba(166, 43, 33, 0.48); }
          100% { box-shadow: 0 0 0 10px rgba(166, 43, 33, 0); }
        }
        .hsk-tone-path {
          stroke-dasharray: 100;
          stroke-dashoffset: 0;
        }
        .is-playing .hsk-tone-path {
          animation: hskToneDraw 0.65s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .hsk-audio-btn.is-playing {
          animation: hskAudioRipple 0.7s ease-out;
        }
        .hsk-mouth-box {
          width: 100%;
          max-width: 240px;
          height: auto;
          max-height: 140px;
          border-radius: 12px;
          border: 1px solid #E5D3B8;
          background: #FFFDF9;
        }
        html.dark .hsk-mouth-box {
          background: #1D1815;
          border-color: #3D322A;
        }
        .hsk-char-tile-sel {
          background: #A62B21;
          color: #FEF7ED;
          border-color: #A62B21;
        }
        .hsk-flash-wrap {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          gap: 20px;
          align-items: start;
        }
        @media (min-width: 860px) {
          .hsk-flash-wrap { grid-template-columns: minmax(0, 1.58fr) minmax(0, 0.92fr); }
        }
        .hsk-flash-card {
          position: relative;
          background: #FEF7ED;
          border: 1.5px solid #D4B483;
          border-radius: 18px;
          padding: 26px 28px;
          box-shadow: inset 0 0 0 4px rgba(254, 247, 237, 0.9), inset 0 0 0 5px rgba(180, 123, 43, 0.22), 0 10px 28px rgba(74, 52, 28, 0.08);
          overflow: hidden;
        }
        html.dark .hsk-flash-card {
          background: #241E1A;
          border-color: #6B5335;
          box-shadow: inset 0 0 0 4px rgba(36, 30, 26, 0.9), inset 0 0 0 5px rgba(214, 161, 84, 0.18);
        }
        .hsk-corner-orn {
          position: absolute;
          width: 26px;
          height: 26px;
          pointer-events: none;
          opacity: 0.72;
        }
        .hsk-num-seal {
          display: inline-grid;
          place-items: center;
          width: 22px;
          height: 22px;
          border-radius: 6px;
          background: #EFE0C8;
          color: #A62B21;
          font-size: 11px;
          font-weight: 900;
          flex-shrink: 0;
        }
        .hsk-word-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          padding: 8px 11px;
          border-radius: 11px;
          border: 1px solid #E5D3B8;
          background: #FFFDF9;
          text-align: left;
          cursor: pointer;
        }
        html.dark .hsk-word-row {
          background: #1D1815;
          border-color: #3D322A;
        }
        .hsk-word-row.is-cur {
          background: #A62B21;
          border-color: #A62B21;
          color: #FEF7ED;
        }
        .hsk-word-row.is-cur .hsk-num-seal {
          background: rgba(254, 247, 237, 0.22);
          color: #FEF7ED;
        }
        .hsk-dot {
          width: 24px;
          height: 5px;
          border-radius: 99px;
          background: #E7D8C3;
        }
        .hsk-dot.is-done { background: #2F6F5E; }
        .hsk-dot.is-cur { background: #A62B21; width: 36px; }
        .hsk-flip-scene {
          perspective: 1200px;
        }
        .hsk-flip-inner {
          display: grid;
          transform-style: preserve-3d;
          transition: transform 0.52s cubic-bezier(0.22, 1, 0.36, 1);
          cursor: pointer;
        }
        .hsk-flip-inner.is-flipped {
          transform: rotateY(180deg);
        }
        .hsk-flip-face {
          grid-area: 1 / 1;
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
        }
        .hsk-flip-back {
          transform: rotateY(180deg);
        }
        .hsk-flip-inner:not(.is-flipped) .hsk-flip-back {
          pointer-events: none;
        }
        .hsk-flip-inner.is-flipped .hsk-flip-front {
          pointer-events: none;
        }
        #hskStrokeSvg {
          width: 100%;
          height: 100%;
          display: block;
          cursor: crosshair;
          touch-action: none;
        }
        .hsk-split-2col, .hsk-pinyin-split {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          gap: 18px;
          align-items: start;
        }
        @media (min-width: 960px) {
          .hsk-split-2col { grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr); }
          .hsk-pinyin-split { grid-template-columns: minmax(0, 1fr) minmax(0, 1.25fr); }
          .hsk-sticky-right { position: sticky; top: 4px; }
        }
        .hsk-tones-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          gap: 10px;
        }
        @media (min-width: 720px) {
          .hsk-tones-grid { grid-template-columns: repeat(5, minmax(0, 1fr)); }
        }
        .hsk-quiz-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 8px;
        }
        .hsk-char-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(78px, 1fr));
          gap: 8px;
          max-height: 430px;
          overflow-y: auto;
          padding-right: 4px;
        }
        .hsk-syll-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(62px, 1fr));
          gap: 6px;
          max-height: 310px;
          overflow-y: auto;
          padding-right: 4px;
        }
        @keyframes hskPulseStroke {
          0%, 100% { opacity: 0.25; }
          50% { opacity: 0.95; }
        }
        .hsk-hint-pulse {
          animation: hskPulseStroke 1s ease-in-out infinite;
        }
      `;
      document.head.appendChild(style);
  }

  function ensureDialogElement() {
    let dlg = document.getElementById('hskStudioDialog');
    if (dlg) return dlg;

    ensureHskStyles();

    dlg = document.createElement('dialog');
    dlg.id = 'hskStudioDialog';
    dlg.className = 'workstation-fullscreen-modal';
    dlg.setAttribute('closedby', 'any');
    dlg.setAttribute('aria-labelledby', 'hskStudioTitle');
    dlg.innerHTML = `
      <header id="hskStudioHeader" class="px-3 sm:px-6 py-2.5 shrink-0 z-20 flex flex-wrap items-center justify-between gap-2.5">
        <div class="flex items-center gap-2.5 sm:gap-3 min-w-0">
          <button type="button" id="hskStudioBackBtn" class="hsk-btn-paper px-3.5 py-2 rounded-full text-sm font-extrabold inline-flex items-center gap-1.5 transition cursor-pointer shrink-0">
            <i class="fa-solid fa-arrow-left text-xs" aria-hidden="true"></i>
            <span class="hsk-back-lbl" id="hskStudioBackLabel">Quay lại</span>
          </button>
          <span class="hsk-seal-badge w-10 h-10 rounded-xl font-black text-lg flex items-center justify-center shrink-0" aria-hidden="true">汉</span>
          <div class="min-w-0">
            <h1 id="hskStudioTitle" class="text-sm sm:text-base font-extrabold tracking-wide truncate">Phòng Học Tiếng Trung HSK</h1>
            <p id="hskStudioSubtitle" class="text-xs truncate">Chọn đúng bài học theo từng chuyên đề</p>
          </div>
        </div>
        <div class="flex items-center gap-2.5 shrink-0">
          <span id="hskRoomBadgePill" class="hsk-room-badge-pill hidden"></span>
          <div id="hskStudioTabsWrap" class="hsk-tabs-wrap flex flex-wrap p-1 rounded-xl gap-0.5" role="tablist" aria-label="Phân hệ HSK">
            <button type="button" id="hskTabBtnStrokes" data-hsk-tab="strokes" class="px-2.5 py-1.5 rounded-lg text-xs font-extrabold transition cursor-pointer">✍️ Viết Nét</button>
            <button type="button" id="hskTabBtnPinyin" data-hsk-tab="pinyin" class="px-2.5 py-1.5 rounded-lg text-xs font-extrabold transition cursor-pointer">🔊 Pinyin HSK 0</button>
            <button type="button" id="hskTabBtnVocab" data-hsk-tab="vocab" class="px-2.5 py-1.5 rounded-lg text-xs font-extrabold transition cursor-pointer">📚 Từ Vựng</button>
            <button type="button" id="hskTabBtnGrammar" data-hsk-tab="grammar" class="px-2.5 py-1.5 rounded-lg text-xs font-extrabold transition cursor-pointer">📖 Ngữ Pháp</button>
            <button type="button" id="hskTabBtnSrs" data-hsk-tab="srs" class="px-2.5 py-1.5 rounded-lg text-xs font-extrabold transition cursor-pointer">🧠 Sổ SRS</button>
            <button type="button" id="hskTabBtnPlacement" data-hsk-tab="placement" class="px-2.5 py-1.5 rounded-lg text-xs font-extrabold transition cursor-pointer">🎯 Định Bậc &amp; Radar</button>
            <button type="button" id="hskTabBtnExam" data-hsk-tab="exam" class="px-2.5 py-1.5 rounded-lg text-xs font-extrabold transition cursor-pointer">📰 Đọc Chia Đôi &amp; Đề</button>
          </div>
          <button type="button" id="hskStudioCloseBtn" aria-label="Đóng Phòng học HSK" class="hsk-btn-paper w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold cursor-pointer transition">✕</button>
        </div>
      </header>
      <div class="hsk-dongson-strip" aria-hidden="true"></div>
      <div id="hskGuidedLessonSlot" class="shrink-0"></div>
      <div id="hskStudioBody" class="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4"></div>
    `;
    document.body.appendChild(dlg);

    dlg.querySelector('#hskStudioCloseBtn').addEventListener('click', () => dlg.close());
    dlg.querySelector('#hskStudioBackBtn').addEventListener('click', () => dlg.close());
    dlg.querySelectorAll('[data-hsk-tab]').forEach(btn => {
      btn.addEventListener('click', () => switchTab(btn.getAttribute('data-hsk-tab')));
    });
    dlg.addEventListener('close', () => {
      stopStrokeAnimation();
      stopShadowRecorder(true);
      const cb = state.roomOnClose;
      state.isRoomMode = false;
      state.roomOnClose = null;
      dlg.classList.remove('hsk-room-mode');
      try { window.dispatchEvent(new CustomEvent('hsk-studio-closed')); } catch (_) {}
      document.body.classList.remove('in-workstation-mode');
      dlg.returnValue = '';
      if (typeof cb === 'function') { try { cb(); } catch (_) {} }
    });

    return dlg;
  }

  function updateTabHeaderStyles() {
    if (state.embeddedTarget) return;
    const dlg = document.getElementById('hskStudioDialog');
    const step = state.activeRoadmapStep;
    const tabsWrap = document.getElementById('hskStudioTabsWrap');
    const titleEl = document.getElementById('hskStudioTitle');
    const subEl = document.getElementById('hskStudioSubtitle');
    const backLbl = document.getElementById('hskStudioBackLabel');
    const badgePill = document.getElementById('hskRoomBadgePill');
    const hideTabs = Boolean(step || state.isRoomMode);
    if (dlg) dlg.classList.toggle('hsk-room-mode', Boolean(state.isRoomMode || step));
    if (tabsWrap) tabsWrap.style.display = hideTabs ? 'none' : 'flex';
    if (backLbl) backLbl.textContent = state.isRoomMode ? 'Danh sách chủ đề' : 'Quay lại';
    if (badgePill) {
      if (state.isRoomMode && state.roomBadge) {
        badgePill.textContent = state.roomBadge;
        badgePill.classList.remove('hidden');
      } else {
        badgePill.classList.add('hidden');
      }
    }
    if (titleEl) {
      titleEl.textContent = state.isRoomMode && state.roomTitle
        ? state.roomTitle
        : (step
          ? `Phòng Học Lộ Trình · Chặng ${step.stageNum || 1} (${step.lvLabel || 'HSK'})`
          : 'Phòng Học Tiếng Trung HSK 0 → HSK 9');
    }
    if (subEl) {
      subEl.textContent = state.isRoomMode && state.roomSubtitle
        ? state.roomSubtitle
        : (step
          ? (step.title || 'Đang học bài lộ trình')
          : '3.000 chữ Hán viết nét SVG · 413 Pinyin bản xứ · 11.092 từ & 573 ngữ pháp');
    }
    const activeCls = 'hsk-tab-active shadow-xs';
    const idleCls = 'hsk-tab-idle';
    [
      ['hskTabBtnStrokes', 'strokes'],
      ['hskTabBtnPinyin', 'pinyin'],
      ['hskTabBtnVocab', 'vocab'],
      ['hskTabBtnGrammar', 'grammar'],
      ['hskTabBtnSrs', 'srs'],
      ['hskTabBtnPlacement', 'placement'],
      ['hskTabBtnExam', 'exam']
    ].forEach(([id, key]) => {
      const btn = document.getElementById(id);
      if (btn) btn.className = `px-2.5 py-1.5 rounded-lg text-xs font-extrabold transition cursor-pointer ${state.activeTab === key ? activeCls : idleCls}`;
    });
  }

  function stopStrokeAnimation() {
    state.isAnimating = false;
    if (state.animTimer) {
      clearTimeout(state.animTimer);
      state.animTimer = null;
    }
  }

  function getActiveCharMeta() {
    const chars = state.cache.chars || [];
    return chars.find(c => c.c === state.currentChar) || chars[0] || null;
  }

  function getActiveStrokeData() {
    const meta = getActiveCharMeta();
    if (!meta) return null;
    const tierKey = meta.lv >= 7 ? 'h7_9' : `h${meta.lv}`;
    const bundle = state.cache.strokesByTier[tierKey] || {};
    return bundle[meta.c] || null;
  }

  function getSvgPoint(svgEl, clientX, clientY) {
    const rect = svgEl.getBoundingClientRect();
    const x = ((clientX - rect.left) / Math.max(1, rect.width)) * 1024;
    const y = ((clientY - rect.top) / Math.max(1, rect.height)) * 1024;
    return [x, y];
  }

  function renderWritingSvg() {
    const svg = document.getElementById('hskStrokeSvg');
    const strokeData = getActiveStrokeData();
    if (!svg || !strokeData) return;

    const strokes = strokeData.strokes || [];
    const medians = strokeData.medians || [];
    const radSet = new Set(strokeData.radStrokes || []);
    const isDark = document.documentElement.classList.contains('dark');
    const inkColor = isDark ? '#F8FAFC' : '#0F172A';
    const guideColor = isDark ? '#475569' : '#CBD5E1';
    const radGuideColor = isDark ? 'rgba(245, 158, 11, 0.42)' : 'rgba(217, 119, 6, 0.36)';

    const showAllGuide = state.mode === 'guide';
    const showHintOnErr = state.mode === 'quiz' && state.currentStrokeWrongStreak >= 2;
    const showHintAlways = state.mode === 'guide';

    const guideLayer = strokes.map((d, idx) => {
      if (!showAllGuide && idx >= state.completedStrokes) return '';
      if (idx < state.completedStrokes) return '';
      const fill = (state.highlightRadical && radSet.has(idx)) ? radGuideColor : guideColor;
      return `<path d="${d}" fill="${fill}"></path>`;
    }).join('');

    const doneLayer = strokes.slice(0, state.completedStrokes).map((d, idx) => {
      const fill = (state.highlightRadical && radSet.has(idx)) ? '#D97706' : inkColor;
      return `<path d="${d}" fill="${fill}"></path>`;
    }).join('');

    let hintLayer = '';
    if ((showHintAlways || showHintOnErr) && state.completedStrokes < strokes.length) {
      const nextMed = medians[state.completedStrokes];
      const nextPath = strokes[state.completedStrokes];
      hintLayer += `<path class="hsk-hint-pulse" d="${nextPath}" fill="rgba(225, 29, 72, 0.24)"></path>`;
      if (nextMed && nextMed.length > 0) {
        const startSvg = [nextMed[0][0], 900 - nextMed[0][1]];
        hintLayer += `<circle cx="${startSvg[0]}" cy="${startSvg[1]}" r="26" fill="#E11D48" opacity="0.88"></circle>`;
      }
    }

    svg.innerHTML = `
      <g stroke="${isDark ? '#334155' : '#E5DDD0'}" stroke-width="4" stroke-dasharray="16,14" fill="none">
        <line x1="512" y1="0" x2="512" y2="1024"></line>
        <line x1="0" y1="512" x2="1024" y2="512"></line>
        <line x1="0" y1="0" x2="1024" y2="1024" opacity="0.55"></line>
        <line x1="1024" y1="0" x2="0" y2="1024" opacity="0.55"></line>
      </g>
      <g transform="scale(1, -1) translate(0, -900)">
        ${guideLayer}
        ${doneLayer}
      </g>
      <g id="hskStrokeHintLayer">
        ${(showHintAlways || showHintOnErr) && state.completedStrokes < strokes.length
          ? `<g transform="scale(1, -1) translate(0, -900)"><path class="hsk-hint-pulse" d="${strokes[state.completedStrokes]}" fill="rgba(225, 29, 72, 0.34)"></path></g>` +
            (medians[state.completedStrokes]
              ? `<circle cx="${medians[state.completedStrokes][0][0]}" cy="${900 - medians[state.completedStrokes][0][1]}" r="34" fill="#E11D48" stroke="#FFFFFF" stroke-width="6"></circle><text x="${medians[state.completedStrokes][0][0]}" y="${900 - medians[state.completedStrokes][0][1]}" text-anchor="middle" dominant-baseline="central" font-size="34" font-weight="900" fill="#FFFFFF">${state.completedStrokes + 1}</text>`
              : '')
          : ''}
      </g>
      <path id="hskLiveUserStroke" d="" fill="none" stroke="#E11D48" stroke-width="34" stroke-linecap="round" stroke-linejoin="round" opacity="0.82"></path>
    `;
  }

  function updateStrokeStatusBanner(text, tone) {
    const el = document.getElementById('hskStrokeFeedback');
    if (!el) return;
    const toneMap = {
      ok: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800',
      err: 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800',
      info: 'bg-amber-50/90 text-amber-900 border-amber-200 dark:bg-slate-800 dark:text-amber-200 dark:border-slate-700'
    };
    el.className = `text-xs font-bold px-3 py-2 rounded-xl border ${toneMap[tone] || toneMap.info}`;
    el.textContent = text;
  }

  function bindStrokePointerEvents() {
    const svg = document.getElementById('hskStrokeSvg');
    if (!svg || svg.dataset.boundPointer === '1') return;
    svg.dataset.boundPointer = '1';

    svg.addEventListener('pointerdown', ev => {
      if (ev.button > 0 && ev.pointerType === 'mouse') return;
      stopStrokeAnimation();
      const strokeData = getActiveStrokeData();
      if (!strokeData || state.completedStrokes >= strokeData.strokes.length) return;
      ev.preventDefault();
      try { svg.setPointerCapture(ev.pointerId); } catch (_) {}
      state.isDrawing = true;
      state.activePointerId = ev.pointerId;
      state.userPts = [getSvgPoint(svg, ev.clientX, ev.clientY)];
      const livePath = document.getElementById('hskLiveUserStroke');
      if (livePath) livePath.setAttribute('d', buildSvgPathFromPts(state.userPts));
    });

    svg.addEventListener('pointermove', ev => {
      if (!state.isDrawing || ev.pointerId !== state.activePointerId) return;
      ev.preventDefault();
      const pt = getSvgPoint(svg, ev.clientX, ev.clientY);
      const last = state.userPts[state.userPts.length - 1];
      if (!last || dist(last, pt) >= 6) {
        state.userPts.push(pt);
        const livePath = document.getElementById('hskLiveUserStroke');
        if (livePath) livePath.setAttribute('d', buildSvgPathFromPts(state.userPts));
      }
    });

    const finishStroke = ev => {
      if (!state.isDrawing || ev.pointerId !== state.activePointerId) return;
      state.isDrawing = false;
      state.activePointerId = null;
      const livePath = document.getElementById('hskLiveUserStroke');
      if (livePath) livePath.setAttribute('d', '');

      const strokeData = getActiveStrokeData();
      if (!strokeData) return;
      const idx = state.completedStrokes;
      if (idx >= strokeData.medians.length) return;

      const res = gradeStroke(state.userPts, strokeData.medians[idx], {
        coarse: ev.pointerType === 'touch'
      });

      if (res.ok) {
        state.completedStrokes += 1;
        state.currentStrokeWrongStreak = 0;
        renderWritingSvg();
        const total = strokeData.strokes.length;
        if (state.completedStrokes >= total) {
          const score = Math.max(60, 100 - state.strokeMistakes * 8);
          saveMasteredChar(state.currentChar, score);
          updateStrokeStatusBanner(`Xuất sắc! Hoàn thành chữ "${state.currentChar}" (${total}/${total} nét · ${score} điểm).`, 'ok');
          const meta = getActiveCharMeta();
          if (meta) playCharAudio(meta);
          renderCharGrid();
        } else {
          updateStrokeStatusBanner(`Đúng nét ${state.completedStrokes}/${total}! Viết tiếp nét ${state.completedStrokes + 1}.`, 'ok');
        }
      } else {
        state.strokeMistakes += 1;
        state.currentStrokeWrongStreak += 1;
        const accEl = document.getElementById('hskStrokeAccuracyBadge');
        if (accEl) accEl.textContent = `${state.mode === 'blind' ? 'Mù nét' : 'Chuẩn'}: ${Math.max(60, 100 - state.strokeMistakes * 8)}%`;
        renderWritingSvg();
        updateStrokeStatusBanner(`${res.message} (Nét ${idx + 1}/${strokeData.strokes.length})`, 'err');
      }
    };

    svg.addEventListener('pointerup', finishStroke);
    svg.addEventListener('pointercancel', finishStroke);
  }

  function animateCharacterStrokes() {
    const strokeData = getActiveStrokeData();
    if (!strokeData || !strokeData.strokes.length) return;
    stopStrokeAnimation();
    state.isAnimating = true;
    state.completedStrokes = 0;
    renderWritingSvg();
    updateStrokeStatusBanner(`Đang mô phỏng thứ tự ${strokeData.strokes.length} nét chuẩn...`, 'info');

    const stepMs = Math.round(520 / state.animSpeed);
    const tick = () => {
      if (!state.isAnimating) return;
      if (state.completedStrokes < strokeData.strokes.length) {
        state.completedStrokes += 1;
        renderWritingSvg();
        state.animTimer = setTimeout(tick, stepMs);
      } else {
        state.isAnimating = false;
        updateStrokeStatusBanner(`Đã xem xong ${strokeData.strokes.length} nét — bấm "Viết lại" để tự luyện ngay!`, 'info');
      }
    };
    state.animTimer = setTimeout(tick, 220);
  }

  async function selectChar(ch, autoSwitchTab = false, wordChars = null) {
    stopStrokeAnimation();
    state.currentChar = ch;
    state.completedStrokes = 0;
    state.strokeMistakes = 0;
    state.currentStrokeWrongStreak = 0;
    if (Array.isArray(wordChars) && wordChars.length) {
      state.returnFromStrokeTab = state.activeTab !== 'strokes' ? state.activeTab : (state.returnFromStrokeTab || 'vocab');
      state.practiceWordChars = wordChars;
    } else if (autoSwitchTab) {
      state.returnFromStrokeTab = state.activeTab !== 'strokes' ? state.activeTab : (state.returnFromStrokeTab || 'vocab');
      state.practiceWordChars = ch ? [ch] : null;
    }
    if (autoSwitchTab && state.embeddedTarget && state.embeddedOnOpenStroke && state.activeTab !== 'strokes') {
      ensureCharsData().then(() => {
        const meta = getActiveCharMeta();
        state.embeddedOnOpenStroke(ch, meta ? meta.lv : state.charLevel, wordChars);
      }).catch(() => state.embeddedOnOpenStroke(ch, state.charLevel, wordChars));
      return;
    }
    if (autoSwitchTab) state.activeTab = 'strokes';

    try {
      await ensureCharsData();
      const meta = getActiveCharMeta();
      const lvNeed = meta ? meta.lv : state.charLevel;
      if (meta && meta.lv) state.charLevel = meta.lv;
      await ensureStrokeTier(lvNeed);
      if (autoSwitchTab) {
        renderGuidedLessonSlot();
        await renderStrokesView();
      } else {
        await renderStrokesView();
      }
    } catch (err) {
      updateStrokeStatusBanner(`Không tải được dữ liệu nét: ${err.message}`, 'err');
    }
  }

  function renderGuidedLessonSlot() {
    if (state.embeddedTarget) return;
    const slot = document.getElementById('hskGuidedLessonSlot');
    if (!slot) return;
    const step = state.activeRoadmapStep;
    if (!step) {
      slot.innerHTML = '';
      return;
    }
    const needQ = step.pyGuide && step.pyGuide.targetQuiz ? Number(step.pyGuide.targetQuiz) : 0;
    const pyReady = needQ > 0 && state.quizScore >= needQ;
    slot.innerHTML = `
      <div id="hskGuidedLessonBar" class="hsk-guided-bar px-3.5 sm:px-6 py-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div class="min-w-0 w-full sm:w-auto sm:flex-1 flex flex-wrap items-center gap-1.5 sm:gap-2">
          <span class="hsk-stage-pill px-2 py-0.5 rounded-full text-[10.5px] font-black shrink-0">Chặng ${escapeHtml(String(step.stageNum || 1))} · ${escapeHtml(step.lvLabel || 'HSK')}</span>
          <span class="text-xs font-extrabold truncate min-w-0">${escapeHtml(step.title || '')}</span>
          ${needQ > 0 ? `<span class="text-[11px] font-bold text-emerald-700 dark:text-emerald-400">· Quiz: ${Math.min(state.quizScore, needQ)}/${needQ}</span>` : ''}
        </div>
        <div class="flex flex-wrap items-center gap-2 shrink-0">
          <button type="button" id="hskGuidedExitModeBtn" class="hsk-btn-paper px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer">Xem tự do</button>
          <button type="button" id="hskGuidedCompleteNextBtn" class="hsk-btn-done px-3 py-1 rounded-lg ${pyReady ? 'ring-2 ring-amber-500/50' : ''} text-xs font-extrabold cursor-pointer shadow-xs">✓ Hoàn thành &amp; Sang bài tiếp →</button>
        </div>
      </div>
    `;
    const exitBtn = document.getElementById('hskGuidedExitModeBtn');
    if (exitBtn) exitBtn.addEventListener('click', () => {
      state.activeRoadmapStep = null;
      state.pyShowAllGrid = false;
      renderGuidedLessonSlot();
      renderActiveTab();
    });
    const nextBtn = document.getElementById('hskGuidedCompleteNextBtn');
    if (nextBtn) nextBtn.addEventListener('click', () => {
      if (typeof window !== 'undefined' && window.PersonalizedRoadmapEngine && typeof window.PersonalizedRoadmapEngine.completeHskStepAndAdvance === 'function') {
        window.PersonalizedRoadmapEngine.completeHskStepAndAdvance(step.id, true);
      }
    });
  }

  function renderCharGrid() {
    const grid = document.getElementById('hskCharGrid');
    if (!grid || !state.cache.chars) return;
    const mastered = loadMasteredMap();
    const q = state.charQuery.trim().toLowerCase();
    const wordOnly = Array.isArray(state.practiceWordChars) && state.practiceWordChars.length && !q && !state.pyShowAllGrid;
    const step = state.activeRoadmapStep && state.activeRoadmapStep.action === 'strokes' ? state.activeRoadmapStep : null;
    const lvPool = state.cache.chars.filter(item => item.lv === state.charLevel);
    const basePool = wordOnly
      ? state.practiceWordChars.map(ch => state.cache.chars.find(item => item.c === ch)).filter(Boolean)
      : (!q && Array.isArray(state.embeddedStrokeSlice) && state.embeddedTarget
        ? lvPool.slice(state.embeddedStrokeSlice[0], state.embeddedStrokeSlice[1])
        : (!q && step && Array.isArray(step.slice) && !state.pyShowAllGrid
          ? lvPool.slice(step.slice[0], step.slice[1])
          : (!q ? lvPool : state.cache.chars)));

    const list = basePool.filter(item => {
      if (!q) return true;
      return item.c.includes(q)
        || (item.p || '').toLowerCase().includes(q)
        || (item.hv || '').toLowerCase().includes(q)
        || (item.en || '').toLowerCase().includes(q);
    }).slice(0, 60);

    grid.innerHTML = list.length
      ? list.map(item => {
        const isSel = item.c === state.currentChar;
        const isDone = !!mastered[item.c];
        return `
          <button type="button" data-pick-char="${escapeHtml(item.c)}"
            class="relative px-2 py-2 rounded-xl border text-center transition cursor-pointer ${isSel
              ? 'hsk-char-tile-sel shadow-xs'
              : 'hsk-sub-card'}">
            <span class="block text-xl font-black leading-none">${escapeHtml(item.c)}</span>
            <span class="block text-[10px] mt-1 font-semibold truncate ${isSel ? 'opacity-90' : 'text-slate-500 dark:text-slate-400'}">${escapeHtml(item.hv || item.p || '')}</span>
            ${isDone ? `<span class="absolute top-1 right-1 text-[9px] font-black ${isSel ? 'text-amber-200' : 'text-emerald-600'}" title="Đã hoàn thành viết nét">✓</span>` : ''}
          </button>`;
      }).join('')
      : '<div class="col-span-full py-6 text-center text-xs text-slate-400 font-semibold">Không thấy chữ phù hợp.</div>';

    grid.querySelectorAll('[data-pick-char]').forEach(btn => {
      btn.addEventListener('click', () => selectChar(btn.getAttribute('data-pick-char')));
    });
  }

  async function renderStrokesView() {
    updateTabHeaderStyles();
    const body = getActiveBodyEl();
    if (!body) return;

    await ensureCharsData();
    const meta = getActiveCharMeta();
    if (meta) await ensureStrokeTier(meta.lv);

    const strokeData = getActiveStrokeData();
    const totalStrokes = strokeData ? strokeData.strokes.length : (meta ? meta.sc : 0);
    const hideHeaderText = state.mode === 'blind' && state.completedStrokes < totalStrokes;

    const accPct = Math.max(60, 100 - state.strokeMistakes * 8);
    const radMeaning = meta && meta.rad ? (RADICAL_MEANINGS[meta.rad] || '') : '';

    body.innerHTML = `
      <div class="hsk-split-2col">
        <!-- LEFT: INTERACTIVE WRITING PAD -->
        <div class="hsk-paper-card flex flex-col items-center space-y-3 p-4 min-w-0">
          ${Array.isArray(state.practiceWordChars) && state.practiceWordChars.length ? `
            <div class="w-full flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-amber-900/15">
              <div class="flex flex-wrap items-center gap-1.5">
                <span class="text-[11px] font-extrabold text-amber-900 dark:text-amber-300">✍️ Đang viết từ:</span>
                ${state.practiceWordChars.map(wc => `
                  <button type="button" data-pick-word-char="${escapeHtml(wc)}" class="px-2.5 py-1 rounded-lg border text-sm font-black cursor-pointer ${wc === state.currentChar ? 'hsk-char-tile-sel' : 'hsk-sub-card'}">${escapeHtml(wc)}</button>
                `).join('')}
              </div>
              <button type="button" id="hskBackFromStrokeBtn" class="hsk-btn-paper px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer">← Quay lại bài học</button>
            </div>
          ` : ''}
          <div class="w-full flex flex-wrap items-center justify-between gap-2">
            <div class="hsk-tabs-wrap inline-flex p-1 rounded-xl text-[11.5px] font-extrabold">
              <button type="button" data-hsk-mode="guide" class="px-2.5 py-1 rounded-lg cursor-pointer ${state.mode === 'guide' ? 'hsk-tab-active shadow-2xs' : 'hsk-tab-idle'}">Học mới (Nét mờ)</button>
              <button type="button" data-hsk-mode="quiz" class="px-2.5 py-1 rounded-lg cursor-pointer ${state.mode === 'quiz' ? 'hsk-tab-active shadow-2xs' : 'hsk-tab-idle'}">Chấm nét</button>
              <button type="button" data-hsk-mode="blind" class="px-2.5 py-1 rounded-lg cursor-pointer ${state.mode === 'blind' ? 'hsk-tab-active shadow-2xs' : 'hsk-tab-idle'}">Mù nét SRS</button>
            </div>
            <label class="inline-flex items-center gap-1.5 text-[11px] font-bold text-slate-600 dark:text-slate-300 cursor-pointer">
              <input type="checkbox" id="hskToggleRadical" ${state.highlightRadical ? 'checked' : ''} class="accent-amber-600">
              <span>Tô màu bộ thủ</span>
            </label>
          </div>

          <div class="hsk-sub-card w-full flex items-center justify-between gap-3 px-3.5 py-2.5">
            <div class="flex items-center gap-3 min-w-0">
              <span class="text-3xl font-black ${hideHeaderText ? 'blur-sm select-none' : ''}">${escapeHtml(meta ? meta.c : state.currentChar)}</span>
              <div class="min-w-0">
                <div class="text-xs font-extrabold truncate">
                  ${escapeHtml(meta ? meta.p : '')} · <span class="hsk-kicker">Hán Việt: ${escapeHtml(meta && meta.hv ? meta.hv : '—')}</span>
                </div>
                <div class="text-[11px] text-slate-600 dark:text-slate-300 truncate">
                  HSK ${meta ? (meta.lv >= 7 ? '7–9' : meta.lv) : 1} · ${totalStrokes} nét · Bộ ${escapeHtml(meta ? meta.rad : '')}${radMeaning ? ` (${escapeHtml(radMeaning)})` : ''} · ${escapeHtml(formatDecomp(meta ? meta.dec : ''))}
                </div>
              </div>
            </div>
            <div class="flex items-center gap-2 shrink-0">
              <span id="hskStrokeAccuracyBadge" class="hsk-sub-card px-2 py-1 text-[11px] font-black text-emerald-700 dark:text-emerald-400" title="Độ chuẩn nét hiện tại">${state.mode === 'blind' ? 'Mù nét' : 'Chuẩn'}: ${accPct}%</span>
              <button type="button" id="hskPlayCharAudioBtn" class="hsk-btn-son w-9 h-9 rounded-full flex items-center justify-center shrink-0 cursor-pointer shadow-xs" title="Nghe phát âm chữ này">🔊</button>
            </div>
          </div>

          <div class="hsk-grid-box">
            <svg id="hskStrokeSvg" viewBox="0 0 1024 1024" aria-label="Khung tập viết chữ Hán từng nét"></svg>
          </div>

          <div class="w-full flex flex-wrap items-center justify-center gap-2.5">
            <button type="button" id="hskAnimateStrokeBtn" class="hsk-btn-bronze px-3.5 py-2 rounded-xl text-sm font-extrabold cursor-pointer">▶ Xem mẫu bút thuận</button>
            <button type="button" id="hskResetPadBtn" class="hsk-btn-paper px-3.5 py-2 rounded-xl text-sm font-bold cursor-pointer">↺&nbsp;&nbsp;Viết lại</button>
            <button type="button" id="hskStepHintBtn" class="hsk-btn-paper px-3.5 py-2 rounded-xl text-sm font-bold cursor-pointer">💡 Gợi ý nét kế</button>
          </div>

          <div id="hskStrokeFeedback" class="w-full text-xs font-bold px-3 py-2 rounded-xl border bg-amber-50/90 text-amber-900 border-amber-200 dark:bg-slate-800 dark:text-amber-200 dark:border-slate-700">
            Đặt bút viết nét 1/${totalStrokes} (ưu tiên kéo đúng chiều chuẩn: từ trái → phải, trên → dưới).
          </div>

          ${meta && !state.embeddedCleanTopic && (meta.en || meta.hint || meta.rad || (meta.ex && meta.ex.length)) ? `
            <div id="hskRadicalBreakdownCard" class="w-full hsk-sub-card p-3 space-y-2 text-[11.5px] text-slate-700 dark:text-slate-200">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <span class="hsk-kicker">🪷 Chiết tự &amp; Bộ thủ</span>
                <span class="px-2 py-0.5 rounded-md text-[10.5px] font-extrabold" style="background:#EFE0C8;color:#A62B21">Bộ ${escapeHtml(meta.rad || '—')}${radMeaning ? ` · ${escapeHtml(radMeaning)}` : ''} · ${escapeHtml(formatDecomp(meta.dec))}</span>
              </div>
              ${meta.en ? `<div><strong>Nghĩa gốc:</strong> ${escapeHtml(meta.en)}</div>` : ''}
              ${meta.hint ? `<div><strong>Mẹo nhớ chữ:</strong> ${escapeHtml(meta.hint)}</div>` : ''}
              ${meta.ex && meta.ex.length ? `
                <div class="flex flex-wrap items-center gap-1.5 pt-1">
                  <strong class="mr-1">Từ ghép (bấm nghe):</strong>
                  ${meta.ex.map(ew => `<button type="button" data-play-ex-word="${escapeHtml(ew)}" class="hsk-sub-card px-2 py-0.5 text-xs font-extrabold cursor-pointer hover:border-[#A62B21]">🔊 ${escapeHtml(ew)}</button>`).join('')}
                </div>
              ` : ''}
            </div>
          ` : (meta && state.embeddedCleanTopic ? `
            <div class="w-full flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl border border-amber-900/15 dark:border-amber-700/30 text-[11.5px]">
              <span class="font-extrabold" style="color:#A62B21">Bộ ${escapeHtml(meta.rad || '—')}${radMeaning ? ` · ${escapeHtml(radMeaning)}` : ''}</span>
              <span class="font-semibold text-slate-600 dark:text-slate-300">${escapeHtml(formatDecomp(meta.dec))}</span>
            </div>
          ` : '')}
        </div>

        <!-- RIGHT: 3,000 HSK CHARACTERS PICKER (OR FOCUSED WORD CHARS) -->
        ${(() => {
          const isWordPractice = Array.isArray(state.practiceWordChars) && state.practiceWordChars.length && !state.pyShowAllGrid;
          return `
        <div class="hsk-paper-card p-4 space-y-3 min-w-0">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h2 class="hsk-kicker">${isWordPractice ? `Tập viết theo từ (${state.practiceWordChars.length} chữ)` : (Array.isArray(state.embeddedStrokeSlice) ? `Bộ chữ ${state.charLevel === 7 ? 'HSK 7–9' : 'HSK ' + state.charLevel} (${state.embeddedStrokeSlice[0] + 1}–${state.embeddedStrokeSlice[1]})` : 'Kho 3.000 chữ Hán HSK 1 → 9')}</h2>
            <span class="text-[11px] font-bold text-emerald-700 dark:text-emerald-400">Đã viết xong: ${Object.keys(loadMasteredMap()).length} chữ</span>
          </div>
          ${state.embeddedCleanTopic ? '' : `
          <div class="relative rounded-xl overflow-hidden border border-amber-900/15 dark:border-slate-700" style="height:74px;">
            <img src="/assets/vn-art/truc-thu-phap.jpg" alt="Bảng Tập Bút" class="w-full h-full object-cover opacity-85" />
            <div class="absolute inset-0 flex items-center px-3.5" style="background:linear-gradient(90deg, rgba(254,247,237,0.92), rgba(254,247,237,0.35))">
              <div>
                <div class="text-xs font-extrabold text-slate-900">${isWordPractice ? `Đang luyện viết: ${escapeHtml(state.practiceWordChars.join(''))}` : 'Bảng Tập Bút · Đúng thứ tự nét'}</div>
                <div class="text-[11px] text-slate-600">${isWordPractice ? 'Hoàn thành nét viết xong bấm Quay lại bài học' : 'Chọn từng chữ bên dưới để rèn bút thuận chuẩn'}</div>
              </div>
            </div>
          </div>
          `}

          ${(state.activeRoadmapStep && !state.pyShowAllGrid) || (state.embeddedCleanTopic && Array.isArray(state.embeddedStrokeSlice)) ? '' : `
          <div class="flex flex-wrap gap-1.5" id="hskCharLevelTabs">
            ${[1, 2, 3, 4, 5, 6, 7].map(lv => `
              <button type="button" data-pick-lv="${lv}" class="px-2.5 py-1 rounded-lg text-xs font-extrabold border cursor-pointer ${state.charLevel === lv
                ? 'hsk-char-tile-sel'
                : 'hsk-sub-card text-slate-600 dark:text-slate-300'}">${lv === 7 ? 'HSK 7–9' : 'HSK ' + lv}</button>
            `).join('')}
          </div>
          `}

          ${isWordPractice ? '' : `
          <input type="search" id="hskCharSearchInput" value="${escapeHtml(state.charQuery)}" placeholder="Tìm theo chữ Hán (爱), Pinyin (ai), hoặc Hán Việt (ái)..."
            class="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold outline-none focus:border-amber-500">
          `}

          <div id="hskCharGrid" class="hsk-char-grid"></div>
        </div>`;
        })()}
      </div>
    `;

    renderWritingSvg();
    bindStrokePointerEvents();
    renderCharGrid();

    body.querySelectorAll('[data-hsk-mode]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.mode = btn.getAttribute('data-hsk-mode');
        state.completedStrokes = 0;
        state.currentStrokeWrongStreak = 0;
        renderStrokesView();
      });
    });
    const radChk = document.getElementById('hskToggleRadical');
    if (radChk) radChk.addEventListener('change', () => { state.highlightRadical = radChk.checked; renderWritingSvg(); });
    body.querySelectorAll('[data-pick-word-char]').forEach(btn => {
      btn.addEventListener('click', () => selectChar(btn.getAttribute('data-pick-word-char'), false, state.practiceWordChars));
    });
    const backFromStrokeBtn = document.getElementById('hskBackFromStrokeBtn');
    if (backFromStrokeBtn) backFromStrokeBtn.addEventListener('click', () => {
      const ret = state.returnFromStrokeTab || 'vocab';
      state.practiceWordChars = null;
      state.returnFromStrokeTab = null;
      switchTab(ret);
    });
    const btnPlay = document.getElementById('hskPlayCharAudioBtn');
    if (btnPlay) btnPlay.addEventListener('click', () => playCharAudio(meta));
    body.querySelectorAll('[data-play-ex-word]').forEach(btn => {
      btn.addEventListener('click', () => {
        const ew = btn.getAttribute('data-play-ex-word') || '';
        if (ew === (meta && meta.c)) return playCharAudio(meta);
        playCharAudio({ s: ew, p: (meta && meta.p) || '' });
      });
    });
    const btnAnim = document.getElementById('hskAnimateStrokeBtn');
    if (btnAnim) btnAnim.addEventListener('click', animateCharacterStrokes);
    const btnReset = document.getElementById('hskResetPadBtn');
    if (btnReset) btnReset.addEventListener('click', () => {
      stopStrokeAnimation();
      state.completedStrokes = 0;
      state.strokeMistakes = 0;
      state.currentStrokeWrongStreak = 0;
      renderStrokesView();
    });
    const btnHint = document.getElementById('hskStepHintBtn');
    if (btnHint) btnHint.addEventListener('click', () => {
      state.currentStrokeWrongStreak = 2;
      renderWritingSvg();
      updateStrokeStatusBanner(`Chấm đỏ là điểm đặt bút của nét ${state.completedStrokes + 1}.`, 'info');
    });

    body.querySelectorAll('[data-pick-lv]').forEach(btn => {
      btn.addEventListener('click', async () => {
        state.charLevel = Number(btn.getAttribute('data-pick-lv')) || 1;
        state.charQuery = '';
        await ensureStrokeTier(state.charLevel);
        const firstInLv = (state.cache.chars || []).find(c => c.lv === state.charLevel);
        if (firstInLv) {
          state.currentChar = firstInLv.c;
          state.completedStrokes = 0;
        }
        renderStrokesView();
      });
    });

    const searchEl = document.getElementById('hskCharSearchInput');
    if (searchEl) searchEl.addEventListener('input', () => {
      state.charQuery = searchEl.value;
      renderCharGrid();
    });
  }

  // =========================================================================
  // TAB 2: HSK 0 · PINYIN & TONES STUDIO
  // =========================================================================

  function formatPinyinWithTone(code) {
    const clean = String(code || '').replace(/\.mp3$/i, '').trim();
    const m = clean.match(/^([a-z:]+?)([1-5])$/i);
    if (!m) return { accented: clean, toneNum: 0, toneName: '', raw: clean };
    const base = m[1].replace(/v/g, 'ü').replace(/u:/g, 'ü');
    const toneNum = Number(m[2]);
    const TONE_NAMES = {
      1: 'Thanh 1 · Ngang cao',
      2: 'Thanh 2 · Đi lên',
      3: 'Thanh 3 · Xuống rồi lên',
      4: 'Thanh 4 · Rơi mạnh',
      5: 'Thanh nhẹ · Ngắn'
    };
    const TONE_MAP = {
      a: ['ā', 'á', 'ǎ', 'à', 'a'],
      o: ['ō', 'ó', 'ǒ', 'ò', 'o'],
      e: ['ē', 'é', 'ě', 'è', 'e'],
      i: ['ī', 'í', 'ǐ', 'ì', 'i'],
      u: ['ū', 'ú', 'ǔ', 'ù', 'u'],
      ü: ['ǖ', 'ǘ', 'ǚ', 'ǜ', 'ü']
    };
    let accented = base;
    if (toneNum >= 1 && toneNum <= 5) {
      let idx = -1;
      if (base.includes('a')) idx = base.indexOf('a');
      else if (base.includes('o')) idx = base.indexOf('o');
      else if (base.includes('e')) idx = base.indexOf('e');
      else if (base.includes('iu')) idx = base.indexOf('u');
      else if (base.includes('ui')) idx = base.indexOf('i');
      else {
        for (let k = base.length - 1; k >= 0; k--) {
          if (TONE_MAP[base[k]]) { idx = k; break; }
        }
      }
      if (idx >= 0 && TONE_MAP[base[idx]]) {
        accented = base.slice(0, idx) + TONE_MAP[base[idx]][toneNum - 1] + base.slice(idx + 1);
      }
    }
    return { accented, toneNum, toneName: TONE_NAMES[toneNum] || '', raw: clean };
  }

  function renderToneContourSvg(toneId) {
    const id = Number(toneId);
    const meta = {
      1: { syl: 'mā', d: 'M 10 9 L 82 9', dot: [10, 9], arrow: 'M 75 5 L 83 9 L 75 13' },
      2: { syl: 'má', d: 'M 10 25 L 82 9', dot: [10, 25], arrow: 'M 73 7 L 83 9 L 76 16' },
      3: { syl: 'mǎ', d: 'M 10 31 Q 36 45 82 14', dot: [10, 31], arrow: 'M 73 14 L 83 13 L 78 21' },
      4: { syl: 'mà', d: 'M 10 9 L 82 40', dot: [10, 9], arrow: 'M 73 39 L 83 41 L 78 32' },
      5: { syl: 'ma', d: '', dot: [46, 24], arrow: '' }
    }[id] || { syl: 'ma', d: 'M 10 24 L 82 24', dot: [10, 24], arrow: '' };
    const svg = `
      <svg viewBox="0 0 92 48" class="w-24 h-12 shrink-0 rounded-lg bg-white/95 dark:bg-slate-900 border border-amber-200/80 dark:border-slate-700 p-1" aria-hidden="true">
        <g stroke="#CBD5E1" stroke-width="1" stroke-dasharray="3,2">
          <line x1="6" y1="9" x2="86" y2="9"/><line x1="6" y1="24" x2="86" y2="24"/><line x1="6" y1="40" x2="86" y2="40"/>
        </g>
        ${meta.d ? `<path d="${meta.d}" pathLength="100" fill="none" stroke="#E11D48" stroke-width="4.2" stroke-linecap="round" class="hsk-tone-path"/>` : ''}
        ${meta.arrow ? `<path d="${meta.arrow}" fill="none" stroke="#E11D48" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>` : ''}
        <circle cx="${meta.dot[0]}" cy="${meta.dot[1]}" r="${id === 5 ? 6 : 4.2}" fill="#E11D48"/>
      </svg>
    `;
    return { syl: meta.syl, svg };
  }

  function filterPinyinBasesByGuide(py, pyGuide) {
    const all = Object.keys(py.syllables || {});
    if (!pyGuide) return all;
    if (Array.isArray(pyGuide.pool) && pyGuide.pool.length) {
      return pyGuide.pool.filter(b => py.syllables[b]);
    }
    if (Array.isArray(pyGuide.initials) && pyGuide.initials.length) {
      return all.filter(b => pyGuide.initials.some(ini => {
        if (!b.startsWith(ini)) return false;
        if ((ini === 'z' || ini === 'c' || ini === 's') && b.startsWith(ini + 'h')) return false;
        return true;
      }));
    }
    if (Array.isArray(pyGuide.finals) && pyGuide.finals.length) {
      return all.filter(b => pyGuide.finals.some(fin => b.endsWith(fin)));
    }
    return all;
  }

  const PINYIN_ARTICULATION = {
    b: { group: 'bilabial', air: 'none', badge: 'Khép môi · Không bật hơi' },
    p: { group: 'bilabial', air: 'burst', badge: 'Khép môi · Bật hơi mạnh' },
    m: { group: 'bilabial', air: 'nasal', badge: 'Khép môi · Đẩy qua mũi' },
    f: { group: 'labiodental', air: 'soft', badge: 'Răng trên chạm môi dưới' },
    d: { group: 'alveolar', air: 'none', badge: 'Đầu lưỡi chạm lợi · Không bật' },
    t: { group: 'alveolar', air: 'burst', badge: 'Đầu lưỡi chạm lợi · Bật hơi mạnh' },
    n: { group: 'alveolar', air: 'nasal', badge: 'Đầu lưỡi chạm lợi · Âm mũi' },
    l: { group: 'alveolar', air: 'soft', badge: 'Đầu lưỡi chạm lợi · Hơi 2 bên' },
    g: { group: 'velar', air: 'none', badge: 'Cuống lưỡi · Không bật hơi' },
    k: { group: 'velar', air: 'burst', badge: 'Cuống lưỡi · Bật hơi mạnh' },
    h: { group: 'velar', air: 'soft', badge: 'Cuống lưỡi · Xát nhẹ họng' },
    j: { group: 'palatal', air: 'none', badge: 'Mặt lưỡi phẳng · Không bật' },
    q: { group: 'palatal', air: 'burst', badge: 'Mặt lưỡi phẳng · Bật gió xì' },
    x: { group: 'palatal', air: 'soft', badge: 'Mặt lưỡi phẳng · Xì gió nhẹ' },
    zh: { group: 'retroflex', air: 'none', badge: 'Cuộn đầu lưỡi · Không bật' },
    ch: { group: 'retroflex', air: 'burst', badge: 'Cuộn đầu lưỡi · Bật hơi mạnh' },
    sh: { group: 'retroflex', air: 'soft', badge: 'Cuộn đầu lưỡi · Xì gió tròn môi' },
    r: { group: 'retroflex', air: 'soft', badge: 'Cuộn đầu lưỡi · Rung nhẹ' },
    z: { group: 'dental', air: 'none', badge: 'Lưỡi thẳng sau răng · Không bật' },
    c: { group: 'dental', air: 'burst', badge: 'Lưỡi thẳng sau răng · Bật xì mạnh' },
    s: { group: 'dental', air: 'soft', badge: 'Lưỡi thẳng sau răng · Xì nhẹ' },
    ai: { group: 'diphthong', air: 'soft', badge: 'Mở rộng a → lướt sang i' },
    ei: { group: 'diphthong', air: 'soft', badge: 'Khép nhẹ ê → lướt sang i' },
    ao: { group: 'diphthong', air: 'soft', badge: 'Mở tròn a → lướt sang o/u' },
    ou: { group: 'diphthong', air: 'soft', badge: 'Tròn môi ô → khép sang u' },
    an: { group: 'nasal_front', air: 'nasal', badge: 'Kết thúc -n: lưỡi chạm lợi' },
    en: { group: 'nasal_front', air: 'nasal', badge: 'Kết thúc -n: gọn đầu lưỡi' },
    in: { group: 'nasal_front', air: 'nasal', badge: 'Kết thúc -n: chạm lợi trên' },
    un: { group: 'nasal_front', air: 'nasal', badge: 'Tròn môi u → kết -n' },
    ang: { group: 'nasal_back', air: 'nasal', badge: 'Kết thúc -ng: mở vang cuống họng' },
    eng: { group: 'nasal_back', air: 'nasal', badge: 'Kết thúc -ng: vang mũi sâu' },
    ing: { group: 'nasal_back', air: 'nasal', badge: 'Kết thúc -ng: vang mũi nhẹ' },
    ong: { group: 'nasal_back', air: 'nasal', badge: 'Tròn môi → vang mũi cuống họng' }
  };

  function renderMouthDiagramSvg(key) {
    const meta = PINYIN_ARTICULATION[key] || { group: 'alveolar', air: 'soft', badge: 'Khẩu hình chuẩn' };
    const tonguePaths = {
      bilabial: 'M 42 104 Q 95 96 146 95 Q 166 95 170 86 Q 152 106 112 108 L 42 108 Z',
      labiodental: 'M 42 104 Q 96 95 148 94 Q 168 94 172 88 Q 152 106 112 108 L 42 108 Z',
      alveolar: 'M 42 104 Q 94 90 132 76 Q 158 58 172 48 Q 166 78 134 98 L 42 108 Z',
      velar: 'M 42 104 Q 72 56 106 54 Q 134 62 166 92 Q 146 104 102 106 L 42 108 Z',
      palatal: 'M 42 104 Q 82 70 122 52 Q 154 54 170 78 Q 148 98 106 104 L 42 108 Z',
      retroflex: 'M 42 104 Q 92 84 126 62 Q 146 42 134 56 Q 152 78 134 98 L 42 108 Z',
      dental: 'M 42 104 Q 98 88 142 82 Q 168 78 180 72 Q 166 92 132 102 L 42 108 Z',
      diphthong: 'M 42 104 Q 96 86 138 88 Q 166 90 174 84 Q 150 104 106 107 L 42 108 Z',
      nasal_front: 'M 42 104 Q 94 90 132 76 Q 158 58 172 48 Q 166 78 134 98 L 42 108 Z',
      nasal_back: 'M 42 104 Q 72 56 106 54 Q 134 62 166 92 Q 146 104 102 106 L 42 108 Z'
    };
    const contactDots = {
      bilabial: [194, 72],
      labiodental: [188, 72],
      alveolar: [171, 47],
      velar: [104, 52],
      palatal: [126, 50],
      retroflex: [137, 45],
      dental: [180, 68],
      diphthong: [164, 82],
      nasal_front: [171, 47],
      nasal_back: [104, 52]
    };
    const dot = contactDots[meta.group] || [164, 72];
    const airSvg = meta.air === 'burst'
      ? `
        <g stroke="#A62B21" stroke-width="2.4" stroke-linecap="round" fill="none">
          <path d="M 198 62 L 228 54 M 221 50 L 229 54 L 223 60"/>
          <path d="M 200 72 L 233 72 M 226 67 L 234 72 L 226 77"/>
          <path d="M 198 82 L 228 90 M 223 84 L 229 90 L 221 94"/>
        </g>
        <text x="202" y="108" font-size="9" font-weight="800" fill="#A62B21">BẬT HƠI</text>
      `
      : meta.air === 'nasal'
        ? `
          <g stroke="#2F6F5E" stroke-width="2.2" stroke-linecap="round" fill="none" stroke-dasharray="3,2">
            <path d="M 76 58 Q 112 24 188 30"/>
            <path d="M 182 25 L 190 30 L 182 35" stroke-dasharray="none"/>
          </g>
          <text x="148" y="21" font-size="8.5" font-weight="800" fill="#2F6F5E">QUA MŨI</text>
        `
        : meta.air === 'soft'
          ? `
            <g stroke="#B47B2B" stroke-width="2" stroke-linecap="round" fill="none">
              <path d="M 198 72 L 226 72"/>
              <path d="M 220 68 L 227 72 L 220 76"/>
            </g>
          `
          : `<text x="196" y="75" font-size="8.5" font-weight="700" fill="#766254">Nhẹ</text>`;

    return `
      <div class="flex flex-col items-center gap-1 shrink-0">
        <svg viewBox="0 0 240 120" class="hsk-mouth-box" role="img" aria-label="Khẩu hình ${escapeHtml(key)}: ${escapeHtml(meta.badge)}">
          <!-- Nasal & oral palate outline -->
          <path d="M 46 28 Q 118 18 182 36 L 192 52 Q 198 62 190 66 L 184 66 L 182 54 Q 146 38 96 42 Q 66 48 54 74" fill="none" stroke="#8C735B" stroke-width="2" stroke-linecap="round"/>
          <!-- Upper & lower front teeth -->
          <rect x="178" y="53" width="6" height="12" rx="2" fill="#FFFDF9" stroke="#8C735B" stroke-width="1.3"/>
          <rect x="178" y="79" width="6" height="11" rx="2" fill="#FFFDF9" stroke="#8C735B" stroke-width="1.3"/>
          <!-- Lips -->
          <path d="M 188 56 Q 198 63 190 70" fill="none" stroke="#A62B21" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M 188 88 Q 198 81 190 74" fill="none" stroke="#A62B21" stroke-width="2.4" stroke-linecap="round"/>
          <!-- Tongue -->
          <path d="${tonguePaths[meta.group] || tonguePaths.alveolar}" fill="#E6A196" fill-opacity="0.72" stroke="#A62B21" stroke-width="1.8" stroke-linejoin="round"/>
          <!-- Contact point highlight -->
          <circle cx="${dot[0]}" cy="${dot[1]}" r="5.5" fill="#A62B21" fill-opacity="0.22"/>
          <circle cx="${dot[0]}" cy="${dot[1]}" r="2.8" fill="#A62B21"/>
          ${airSvg}
        </svg>
        <span class="text-[10.5px] font-bold text-slate-600 dark:text-slate-300 text-center leading-tight">${escapeHtml(meta.badge)}</span>
      </div>
    `;
  }

  function renderPaperTestCard(keys) {
    const pairs = [
      ['b', 'p'], ['d', 't'], ['g', 'k'], ['j', 'q'], ['zh', 'ch'], ['z', 'c']
    ];
    const hit = pairs.find(([a, b]) => keys.includes(a) && keys.includes(b));
    if (!hit) return '';
    return `
      <div class="hsk-sub-card p-2.5 flex flex-wrap items-center justify-between gap-2.5">
        <div class="min-w-0 flex-1">
          <div class="text-[11px] font-extrabold" style="color:#A62B21">📄 Mẹo thử tờ giấy trước miệng</div>
          <p class="text-[11px] text-slate-600 dark:text-slate-300 leading-snug mt-0.5">Đặt tờ giấy mỏng cách miệng 3cm: đọc <strong>${escapeHtml(hit[0])}</strong> giấy đứng yên; đọc <strong>${escapeHtml(hit[1])}</strong> giấy phải bay mạnh!</p>
        </div>
        <svg viewBox="0 0 132 46" class="w-32 h-11 shrink-0" aria-hidden="true">
          <rect x="2" y="4" width="58" height="38" rx="7" fill="#FFFDF9" stroke="#E5D3B8"/>
          <text x="8" y="21" font-size="11" font-weight="900" fill="#766254">${escapeHtml(hit[0])}</text>
          <line x1="42" y1="10" x2="42" y2="36" stroke="#2F6F5E" stroke-width="2.5" stroke-linecap="round"/>
          <rect x="70" y="4" width="60" height="38" rx="7" fill="#FEF2F2" stroke="#F3C4BE"/>
          <text x="76" y="21" font-size="11" font-weight="900" fill="#A62B21">${escapeHtml(hit[1])}</text>
          <path d="M 92 22 L 106 22 M 102 19 L 107 22 L 102 25" stroke="#A62B21" stroke-width="1.8" fill="none" stroke-linecap="round"/>
          <path d="M 112 10 Q 123 22 125 36" stroke="#A62B21" stroke-width="2.5" fill="none" stroke-linecap="round"/>
        </svg>
      </div>
    `;
  }

  const PINYIN_REAL_WORDS = {
    b: [{ hz: '爸爸', py: 'baba', vi: 'bố' }, { hz: '杯子', py: 'beizi', vi: 'cốc, ly' }],
    p: [{ hz: '朋友', py: 'pengyou', vi: 'bạn bè' }, { hz: '苹果', py: 'pingguo', vi: 'quả táo' }],
    m: [{ hz: '妈妈', py: 'mama', vi: 'mẹ' }, { hz: '米饭', py: 'mifan', vi: 'cơm' }],
    f: [{ hz: '飞机', py: 'feiji', vi: 'máy bay' }, { hz: '房间', py: 'fangjian', vi: 'căn phòng' }],
    d: [{ hz: '大学', py: 'daxue', vi: 'đại học' }, { hz: '电脑', py: 'diannao', vi: 'máy tính' }],
    t: [{ hz: '天气', py: 'tianqi', vi: 'thời tiết' }, { hz: '同学', py: 'tongxue', vi: 'bạn học' }],
    n: [{ hz: '你好', py: 'nihao', vi: 'xin chào' }, { hz: '牛奶', py: 'niunai', vi: 'sữa bò' }],
    l: [{ hz: '老师', py: 'laoshi', vi: 'thầy/cô giáo' }, { hz: '快乐', py: 'kuaile', vi: 'vui vẻ' }],
    g: [{ hz: '高兴', py: 'gaoxing', vi: 'vui mừng' }, { hz: '工作', py: 'gongzuo', vi: 'công việc' }],
    k: [{ hz: '开心', py: 'kaixin', vi: 'vui vẻ' }, { hz: '咖啡', py: 'kafei', vi: 'cà phê' }],
    h: [{ hz: '喝茶', py: 'hecha', vi: 'uống trà' }, { hz: '好看', py: 'haokan', vi: 'đẹp, hay' }],
    j: [{ hz: '今天', py: 'jintian', vi: 'hôm nay' }, { hz: '机场', py: 'jichang', vi: 'sân bay' }],
    q: [{ hz: '请问', py: 'qingwen', vi: 'xin hỏi' }, { hz: '水果', py: 'shuiguo', vi: 'trái cây' }],
    x: [{ hz: '谢谢', py: 'xiexie', vi: 'cảm ơn' }, { hz: '学习', py: 'xuexi', vi: 'học tập' }],
    zh: [{ hz: '中国', py: 'zhongguo', vi: 'Trung Quốc' }, { hz: '知道', py: 'zhidao', vi: 'biết' }],
    ch: [{ hz: '吃饭', py: 'chifan', vi: 'ăn cơm' }, { hz: '出租', py: 'chuzu', vi: 'cho thuê' }],
    sh: [{ hz: '时间', py: 'shijian', vi: 'thời gian' }, { hz: '说话', py: 'shuohua', vi: 'nói chuyện' }],
    r: [{ hz: '认识', py: 'renshi', vi: 'quen biết' }, { hz: '热茶', py: 'recha', vi: 'trà nóng' }],
    z: [{ hz: '早上', py: 'zaoshang', vi: 'buổi sáng' }, { hz: '再见', py: 'zaijian', vi: 'tạm biệt' }],
    c: [{ hz: '菜市场', py: 'caishichang', vi: 'chợ' }, { hz: '参加', py: 'canjia', vi: 'tham gia' }],
    s: [{ hz: '星期三', py: 'xingqisan', vi: 'thứ Tư' }, { hz: '散步', py: 'sanbu', vi: 'đi dạo' }],
    ai: [{ hz: '白色', py: 'baise', vi: 'màu trắng' }, { hz: '买菜', py: 'maicai', vi: 'mua đồ ăn' }],
    ei: [{ hz: '杯子', py: 'beizi', vi: 'cái cốc' }, { hz: '北边', py: 'beibian', vi: 'phía Bắc' }],
    ao: [{ hz: '早安', py: 'zaoan', vi: 'chào buổi sáng' }, { hz: '面包', py: 'mianbao', vi: 'bánh mì' }],
    ou: [{ hz: '都有', py: 'douyou', vi: 'đều có' }, { hz: '门口', py: 'menkou', vi: 'cửa ra vào' }],
    an: [{ hz: '上班', py: 'shangban', vi: 'đi làm' }, { hz: '看书', py: 'kanshu', vi: 'đọc sách' }],
    en: [{ hz: '认真', py: 'renzhen', vi: 'nghiêm túc' }, { hz: '开门', py: 'kaimen', vi: 'mở cửa' }],
    in: [{ hz: '音乐', py: 'yinyue', vi: 'âm nhạc' }, { hz: '信心', py: 'xinxin', vi: 'niềm tin' }],
    un: [{ hz: '春天', py: 'chuntian', vi: 'mùa xuân' }, { hz: '准备', py: 'zhunbei', vi: 'chuẩn bị' }],
    ang: [{ hz: '帮忙', py: 'bangmang', vi: 'giúp đỡ' }, { hz: '地方', py: 'difang', vi: 'nơi chốn' }],
    eng: [{ hz: '朋友', py: 'pengyou', vi: 'bạn bè' }, { hz: '冷风', py: 'lengfeng', vi: 'gió lạnh' }],
    ing: [{ hz: '明天', py: 'mingtian', vi: 'ngày mai' }, { hz: '听写', py: 'tingxie', vi: 'nghe viết' }],
    ong: [{ hz: '工作', py: 'gongzuo', vi: 'công việc' }, { hz: '懂了', py: 'dongle', vi: 'hiểu rồi' }]
  };

  const PINYIN_BLENDER_HANZI = {
    ba1: ['八', 'số 8'], ba4: ['爸', 'bố'], pa1: ['趴', 'nằm sấp'], pa4: ['怕', 'sợ'],
    ma1: ['妈', 'mẹ'], ma3: ['马', 'con ngựa'], fa1: ['发', 'phát ra'], fa3: ['法', 'pháp'],
    da4: ['大', 'to, lớn'], ta1: ['他', 'anh ấy'], na4: ['那', 'kia, đó'], la1: ['拉', 'kéo'],
    ga1: ['嘎', 'tiếng vịt'], ka3: ['卡', 'thẻ'], ha1: ['哈', 'cười ha'], ha3: ['哈', 'thở hà'],
    ji1: ['鸡', 'con gà'], qi1: ['七', 'số 7'], xi1: ['西', 'phương Tây'],
    zhi1: ['知', 'biết'], chi1: ['吃', 'ăn'], shi1: ['师', 'thầy'], ri4: ['日', 'ngày, mặt trời'],
    zi4: ['字', 'chữ'], ci4: ['次', 'lần'], si4: ['四', 'số 4'],
    bai2: ['白', 'màu trắng'], bei1: ['杯', 'cái cốc'], bao1: ['包', 'cái túi'], dou1: ['都', 'đều'],
    ban1: ['班', 'lớp, ca'], bang1: ['帮', 'giúp'], ben3: ['本', 'quyển'], beng1: ['崩', 'sụp'],
    bin1: ['宾', 'khách'], bing1: ['冰', 'băng, đá'], dong3: ['懂', 'hiểu'],
    hao3: ['好', 'tốt'], mai3: ['买', 'mua'], mai4: ['卖', 'bán'], kan4: ['看', 'nhìn, đọc']
  };

  function getLessonAbPairs(keys, pyGuide) {
    if (!pyGuide || !Array.isArray(keys)) return [];
    const map = {
      b: [['ba1', 'pa1'], ['bo1', 'po1']],
      d: [['da1', 'ta1'], ['di1', 'ti1']],
      g: [['ga1', 'ka1'], ['ge1', 'ke1']],
      j: [['ji1', 'qi1'], ['jia1', 'qia1']],
      zh: [['zhi1', 'chi1'], ['zhao1', 'chao1']],
      z: [['zi1', 'ci1'], ['zao3', 'cao3']],
      an: [['ban1', 'bang1'], ['fen1', 'feng1']],
      ang: [['bang1', 'ban1'], ['ding1', 'dong1']],
      ai: [['bai2', 'bei1'], ['bao1', 'pou1']]
    };
    const hit = keys.find(k => map[k]);
    return hit ? map[hit] : [];
  }

  const HskSpeechScorer = (() => {
    const TONE_MAP = {
      'ā': 1, 'ē': 1, 'ī': 1, 'ō': 1, 'ū': 1, 'ǖ': 1,
      'á': 2, 'é': 2, 'í': 2, 'ó': 2, 'ú': 2, 'ǘ': 2,
      'ǎ': 3, 'ě': 3, 'ǐ': 3, 'ǒ': 3, 'ǔ': 3, 'ǚ': 3,
      'à': 4, 'è': 4, 'ì': 4, 'ò': 4, 'ù': 4, 'ǜ': 4
    };
    const TONE_NAMES = {
      1: 'Thanh 1 (ngang cao)',
      2: 'Thanh 2 (đi lên)',
      3: 'Thanh 3 (xuống rồi lên)',
      4: 'Thanh 4 (rơi dứt khoát)',
      5: 'Thanh nhẹ / tự nhiên'
    };

    function extractSyllableTones(py) {
      const words = String(py || '').trim().toLowerCase().split(/\s+/).filter(Boolean);
      const tones = [];
      for (const w of words) {
        let t = 0;
        for (const ch of w) {
          if (TONE_MAP[ch]) { t = TONE_MAP[ch]; break; }
        }
        if (!t) {
          const m = w.match(/([1-5])/);
          t = m ? Number(m[1]) : 0;
        }
        if (t) tones.push(t);
      }
      return tones;
    }

    function extractToneFromPinyin(py) {
      const s = String(py || '').trim().toLowerCase();
      const tones = extractSyllableTones(s);
      if (!tones.length) return 1;
      // Basic Mandarin Tone Sandhi: 3 + 3 -> 2 + 3; yī/bù + 4 -> 2 + 4
      if (tones.length >= 2) {
        if (tones[0] === 3 && tones[1] === 3) return 2;
        if (/^(yī|bù|yi1|bu4)\b/.test(s) && tones[1] === 4) return 2;
      }
      return tones[0];
    }

    function detectPitchAutocorr(buf, sampleRate) {
      const n = buf.length;
      if (!n || !sampleRate) return { f0: 0, rms: 0 };
      let sumSq = 0;
      for (let i = 0; i < n; i++) sumSq += buf[i] * buf[i];
      const rms = Math.sqrt(sumSq / n);
      if (rms < 0.01) return { f0: 0, rms };

      const minLag = Math.max(20, Math.floor(sampleRate / 420));
      const maxLag = Math.min(Math.floor(n / 2), Math.floor(sampleRate / 75));
      if (maxLag <= minLag) return { f0: 0, rms };
      const corrs = new Float32Array(maxLag + 1);
      let bestLag = -1;
      let bestCorr = 0;
      for (let lag = minLag; lag <= maxLag; lag++) {
        let num = 0;
        let denA = 0;
        let denB = 0;
        for (let i = 0; i < n - lag; i++) {
          num += buf[i] * buf[i + lag];
          denA += buf[i] * buf[i];
          denB += buf[i + lag] * buf[i + lag];
        }
        const denom = Math.sqrt(denA * denB);
        const corr = denom > 0 ? num / denom : 0;
        corrs[lag] = corr;
        if (corr > bestCorr) {
          bestCorr = corr;
          bestLag = lag;
        }
      }
      if (bestCorr < 0.35 || bestLag <= 0) return { f0: 0, rms };
      // Octave-error guard: prefer earliest local peak >= 85% of global max correlation
      const thresh = bestCorr * 0.85;
      for (let lag = minLag + 1; lag < bestLag - 1; lag++) {
        if (corrs[lag] >= thresh && corrs[lag] >= corrs[lag - 1] && corrs[lag] >= corrs[lag + 1]) {
          bestLag = lag;
          break;
        }
      }
      return { f0: sampleRate / bestLag, rms };
    }

    function compareSpeechToTarget(targetZh, recognizedText) {
      const targetChars = Array.from(String(targetZh || '')).filter(c => /[\u3400-\u4dbf\u4e00-\u9fff]/.test(c));
      const cleanRec = String(recognizedText || '').trim();
      if (!cleanRec) {
        return {
          hasTranscript: false,
          isMismatch: false,
          orderMismatch: false,
          matchRatio: null,
          matchedCount: 0,
          totalCount: targetChars.length,
          chars: targetChars.map(ch => ({ ch, status: 'unverified' }))
        };
      }
      const fillerSet = new Set(['嗯', '啊', '哦', '呃', '呢', '吧', '呀', '吗']);
      const recRaw = Array.from(cleanRec).filter(c => /[\u3400-\u4dbf\u4e00-\u9fff]/.test(c));
      const recChars = recRaw.filter(c => !fillerSet.has(c) || targetChars.includes(c));
      if (targetChars.length > 0 && recChars.length === 0) {
        return {
          hasTranscript: true,
          isMismatch: true,
          orderMismatch: false,
          matchRatio: 0,
          matchedCount: 0,
          totalCount: targetChars.length,
          chars: targetChars.map(ch => ({ ch, status: 'miss' }))
        };
      }
      // Order-aware greedy forward alignment (detects swapped word order like 你爱我 vs 我爱你)
      let cursor = 0;
      let inOrderMatches = 0;
      const chars = targetChars.map(ch => {
        for (let j = cursor; j < recChars.length; j++) {
          if (recChars[j] === ch) {
            cursor = j + 1;
            inOrderMatches++;
            return { ch, status: 'ok' };
          }
        }
        return { ch, status: 'miss' };
      });
      const matchRatio = targetChars.length ? inOrderMatches / targetChars.length : 1;
      const isMismatch = targetChars.length > 0 ? matchRatio < 0.5 : !/[\u3400-\u4dbf\u4e00-\u9fff]/.test(cleanRec);
      return {
        hasTranscript: true,
        isMismatch,
        orderMismatch: targetChars.length >= 2 && inOrderMatches < targetChars.length && recChars.length >= targetChars.length,
        matchRatio,
        matchedCount: inOrderMatches,
        totalCount: targetChars.length,
        chars
      };
    }

    function stopSpeechRecAndWait(sr, getTranscript, timeoutMs = 450) {
      if (!sr) return Promise.resolve(typeof getTranscript === 'function' ? getTranscript() : '');
      return new Promise(resolve => {
        let settled = false;
        const done = () => {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          resolve(typeof getTranscript === 'function' ? getTranscript() : '');
        };
        const timer = setTimeout(done, timeoutMs);
        try {
          const prevEnd = sr.onend;
          sr.onend = (...args) => {
            if (typeof prevEnd === 'function') { try { prevEnd.apply(sr, args); } catch (_) {} }
            setTimeout(done, 40);
          };
          sr.stop();
        } catch (_) {
          done();
        }
      });
    }

    function scorePitchContour(pitchesHz, rmsList, targetTone = 1, recognizedText = '', targetZh = '') {
      const maxRms = Math.max(0, ...(rmsList || [0]));
      const cleanRec = String(recognizedText || '').trim();
      const comparison = compareSpeechToTarget(targetZh, cleanRec);

      if (maxRms < 0.015 && !cleanRec) {
        return {
          score: 0,
          tone: targetTone,
          label: 'Chưa nghe rõ giọng',
          tip: 'Micro chưa bắt được tiếng nói rõ. Hãy đọc to và gần micro hơn nhé!',
          contour: [],
          recognized: cleanRec,
          comparison,
          isVerified: false,
          isMismatch: false
        };
      }

      const voiced = (pitchesHz || []).filter(p => p > 50 && p < 500);
      let contour = [];
      let semis = [];
      let minS = 0;
      let maxS = 0;
      if (voiced.length >= 3) {
        const sorted = voiced.slice().sort((a, b) => a - b);
        const median = sorted[Math.floor(sorted.length / 2)] || 150;
        semis = voiced.map(f => 12 * Math.log2(f / median));
        minS = Math.min(...semis);
        maxS = Math.max(...semis);
        const span = Math.max(1, maxS - minS);
        contour = semis.map(v => Number(((v - minS) / span).toFixed(2)));
      }

      if (comparison.isMismatch) {
        const ratio = comparison.matchRatio || 0;
        const mismatchScore = ratio === 0 ? 0 : Math.min(25, Math.round(ratio * 45));
        return {
          score: mismatchScore,
          tone: targetTone,
          label: mismatchScore === 0 ? 'Sai hoàn toàn' : 'Sai nội dung',
          tip: targetZh
            ? `Máy nghe được “${cleanRec}” — chưa khớp “${targetZh}”. Hãy đọc đúng tiếng Trung trên thẻ!`
            : `Máy nghe được “${cleanRec}” — không phải âm tiếng Trung.`,
          contour,
          recognized: cleanRec,
          comparison,
          isVerified: true,
          isMismatch: true
        };
      }

      if (voiced.length < 3) {
        if (comparison.hasTranscript) {
          const r = comparison.matchRatio === null ? 1 : comparison.matchRatio;
          const sc = r >= 0.9 ? 78 : Math.round(r * 75);
          return {
            score: sc,
            tone: targetTone,
            label: sc >= 78 ? 'Khá chuẩn' : sc >= 50 ? 'Cần chỉnh thêm' : 'Chưa đạt',
            tip: r >= 0.9
              ? `Nhận diện khớp “${cleanRec}” nhưng chưa bắt rõ đường thanh điệu.`
              : `Khớp ${comparison.matchedCount}/${comparison.totalCount} chữ — bấm vào chữ đỏ để nghe lại và đọc rõ hơn.`,
            contour: [],
            recognized: cleanRec,
            comparison,
            isVerified: true,
            isMismatch: false
          };
        }
        const shortScore = Math.min(25, Math.max(0, Math.round(maxRms * 100)));
        return {
          score: shortScore,
          tone: targetTone,
          label: 'Chưa đạt',
          tip: 'Âm quá ngắn hoặc chưa bắt được thanh điệu; hãy đọc rõ và kéo dài âm nguyên âm thêm chút.',
          contour: [],
          recognized: cleanRec,
          comparison,
          isVerified: comparison.hasTranscript,
          isMismatch: false
        };
      }

      const third = Math.max(1, Math.floor(semis.length / 3));
      const avg = arr => arr.reduce((s, x) => s + x, 0) / Math.max(1, arr.length);
      const firstAvg = avg(semis.slice(0, third));
      const midAvg = avg(semis.slice(third, third * 2));
      const lastAvg = avg(semis.slice(-third));
      const slope = lastAvg - firstAvg;
      const range = maxS - minS;

      let toneScore = 40;
      let tip = '';
      if (targetTone === 1) {
        toneScore = range <= 2.4 && Math.abs(slope) <= 1.5 ? 92 - Math.round(Math.abs(slope) * 5) : Math.max(20, 52 - Math.round((range + Math.abs(slope)) * 4));
        tip = toneScore >= 78 ? 'Thanh 1 giữ cao độ ngang đều rất tốt!' : 'Thanh 1 cần giữ cao độ ngang và ổn định, tránh bị tụt giọng cuối âm.';
      } else if (targetTone === 2) {
        toneScore = slope >= 1.8 ? Math.min(96, 80 + Math.round(slope * 4)) : Math.max(20, 48 + Math.round(slope * 8));
        tip = toneScore >= 78 ? 'Thanh 2 lên giọng rõ và tự nhiên!' : 'Thanh 2 cần kéo cao độ đi lên dứt khoát từ thấp lên cao như dấu hỏi/sắc.';
      } else if (targetTone === 3) {
        const dips = midAvg < firstAvg - 0.7 || midAvg < -0.9;
        const rises = lastAvg > midAvg + 0.5;
        toneScore = dips && rises ? 92 : dips ? 66 : Math.max(20, 44 - Math.round(Math.max(0, midAvg - firstAvg) * 6));
        tip = toneScore >= 78 ? 'Thanh 3 hạ giọng trầm đúng dáng!' : 'Thanh 3 cần hạ giọng trầm xuống ở giữa âm rồi hơi nhấc nhẹ lên ở cuối.';
      } else if (targetTone === 4) {
        toneScore = slope <= -2.0 ? Math.min(96, 80 + Math.round(Math.abs(slope) * 4)) : Math.max(20, 48 - Math.round(Math.max(0, slope) * 8));
        tip = toneScore >= 78 ? 'Thanh 4 rơi nhanh và dứt khoát rất chuẩn!' : 'Thanh 4 cần đọc mạnh, cao rồi rơi nhanh xuống thấp thật dứt khoát.';
      } else {
        toneScore = range <= 2.5 ? 82 : 48;
        tip = 'Âm thanh nhẹ nhàng, rõ ràng.';
      }

      let finalScore = toneScore;
      const targetLen = comparison.totalCount;
      if (targetLen >= 4 && voiced.length < Math.min(8, targetLen * 2)) {
        finalScore = Math.min(finalScore, 38);
        tip = 'Đoạn thu hơi ngắn so với cả câu — hãy đọc đầy đủ các chữ.';
      }

      if (comparison.hasTranscript) {
        const ratio = comparison.matchRatio === null ? 1 : comparison.matchRatio;
        if (ratio >= 0.99) {
          finalScore = Math.min(99, Math.round(55 + finalScore * 0.45));
        } else {
          finalScore = Math.min(82, Math.round(ratio * 78 + finalScore * 0.2));
          tip = `Khớp ${comparison.matchedCount}/${targetLen} chữ — bấm vào chữ đỏ để nghe lại phát âm chuẩn.`;
        }
      } else if (targetLen >= 2) {
        finalScore = Math.min(finalScore, 45);
        tip += ' (Chưa xác thực được mặt chữ trên trình duyệt.)';
      }

      const score = Math.max(0, Math.min(99, finalScore));
      const label = score >= 90 ? 'Xuất sắc!' : score >= 78 ? 'Khá chuẩn' : score >= 50 ? 'Cần chỉnh thêm' : 'Chưa đạt';

      return {
        score,
        tone: targetTone,
        label,
        tip,
        contour,
        recognized: cleanRec,
        comparison,
        isVerified: comparison.hasTranscript,
        isMismatch: false
      };
    }

    function renderScoreBoxHtml(res, boxId = 'hskShadowScoreBox') {
      if (!res) return '';
      const esc = s => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
      const col = res.score >= 78 ? '#047857' : res.score >= 50 ? '#B45309' : '#B91C1C';
      const cmp = res.comparison;
      const missChars = (cmp && Array.isArray(cmp.chars)) ? cmp.chars.filter(c => c.status === 'miss').map(c => c.ch) : [];
      const charsHtml = cmp && Array.isArray(cmp.chars) && cmp.chars.length > 0 ? `
        <div class="flex flex-wrap items-center gap-1 pt-0.5">
          ${cmp.chars.map(c => {
            if (c.status === 'miss') {
              return `<button type="button" data-play-miss-char="${esc(c.ch)}" class="px-1.5 py-0.5 rounded border text-[11px] font-extrabold bg-rose-100 hover:bg-rose-200 text-rose-800 border-rose-400 cursor-pointer transition" title="Nghe lại chữ ${esc(c.ch)}">${esc(c.ch)} ✗ 🔊</button>`;
            }
            const cls = c.status === 'ok'
              ? 'bg-emerald-100 text-emerald-800 border-emerald-400'
              : 'bg-white/80 text-slate-700 border-amber-900/20';
            const icon = c.status === 'ok' ? '✓' : '';
            return `<span class="px-1.5 py-0.5 rounded border text-[11px] font-extrabold ${cls}">${esc(c.ch)}${icon ? ' ' + icon : ''}</span>`;
          }).join('')}
          ${missChars.length >= 2 ? `<button type="button" data-play-miss-seq="${esc(missChars.join(','))}" class="ml-1 px-2 py-0.5 rounded border border-rose-300 bg-white hover:bg-rose-50 text-rose-700 text-[10.5px] font-extrabold cursor-pointer transition">🔊 Nghe ${missChars.length} chữ sai</button>` : ''}
        </div>
      ` : '';
      return `
        <div id="${esc(boxId)}" class="mt-1.5 p-2.5 rounded-xl border border-amber-900/15 bg-amber-50/80 dark:bg-slate-800/80 flex flex-wrap items-center justify-between gap-2 text-left">
          <div class="min-w-0 flex-1 space-y-1">
            <div class="text-xs font-extrabold" style="color:${col}">
              🎯 Điểm: ${res.score}/100 · ${esc(res.label)}
            </div>
            ${res.recognized ? `<div class="text-[11px] font-bold text-slate-600 dark:text-slate-300">🗣️ Máy nghe được${res.asrEngine ? ` (${esc(res.asrEngine)})` : ''}: “${esc(res.recognized)}”</div>` : ''}
            ${charsHtml}
            <div class="text-[11px] text-slate-700 dark:text-slate-300 leading-snug">${esc(res.tip)}</div>
          </div>
          ${renderPitchSvg(res.contour, res.tone)}
        </div>
      `;
    }

    function renderPitchSvg(contour, targetTone = 1) {
      const w = 132;
      const h = 36;
      const guidePaths = {
        1: 'M8,10 L124,10',
        2: 'M8,28 Q64,22 124,8',
        3: 'M8,18 Q64,34 124,12',
        4: 'M8,8 Q66,18 124,30',
        5: 'M8,20 L124,20'
      };
      const gPath = guidePaths[targetTone] || guidePaths[1];
      let userPath = '';
      if (Array.isArray(contour) && contour.length >= 2) {
        const pts = contour.map((v, i) => {
          const x = (8 + (i / (contour.length - 1)) * 116).toFixed(1);
          const y = (30 - Math.max(0, Math.min(1, v)) * 22).toFixed(1);
          return `${i === 0 ? 'M' : 'L'}${x},${y}`;
        });
        userPath = pts.join(' ');
      }
      return `
        <svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" class="shrink-0 rounded-lg border border-amber-900/15 bg-white/80" aria-label="Đường thanh điệu giọng nói">
          <path d="${gPath}" fill="none" stroke="#CBD5E1" stroke-width="2" stroke-dasharray="4 3" stroke-linecap="round"/>
          ${userPath ? `<path d="${userPath}" fill="none" stroke="#A62B21" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>` : ''}
        </svg>
      `;
    }

    let _activeReplayAudio = null;
    let _sharedAudioCtx = null;

    function getSharedAudioCtx() {
      const AudioCtx = (typeof window !== 'undefined') && (window.AudioContext || window.webkitAudioContext);
      if (!AudioCtx) return null;
      if (!_sharedAudioCtx || _sharedAudioCtx.state === 'closed') {
        _sharedAudioCtx = new AudioCtx();
      }
      if (_sharedAudioCtx.state === 'suspended' && typeof _sharedAudioCtx.resume === 'function') {
        try { _sharedAudioCtx.resume().catch(() => {}); } catch (_) {}
      }
      return _sharedAudioCtx;
    }

    function stopExclusivePlayback() {
      if (_activeReplayAudio) {
        try { _activeReplayAudio.pause(); _activeReplayAudio.currentTime = 0; } catch (_) {}
        _activeReplayAudio = null;
      }
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        try { window.speechSynthesis.cancel(); } catch (_) {}
      }
      if (typeof stopAudio === 'function') {
        try { stopAudio(); } catch (_) {}
      }
    }

    function playExclusiveUrl(url) {
      if (!url) return;
      stopExclusivePlayback();
      try {
        const au = new Audio(url);
        _activeReplayAudio = au;
        au.onended = () => { if (_activeReplayAudio === au) _activeReplayAudio = null; };
        au.play().catch(() => {});
      } catch (_) {}
    }

    async function ensureAsrClient() {
      if (typeof window === 'undefined') return null;
      if (window.HskAsrClient && typeof window.HskAsrClient.transcribeBlob === 'function') return window.HskAsrClient;
      if (typeof document === 'undefined') return null;
      await new Promise(resolve => {
        const s = document.createElement('script');
        s.src = '/js/hsk-asr-client.js?v=20261207_v3';
        s.onload = () => resolve();
        s.onerror = () => resolve();
        document.head.appendChild(s);
      });
      return window.HskAsrClient || null;
    }

    async function scoreAudioBlob(blob, opts = {}) {
      const targetTone = extractToneFromPinyin(opts.targetPinyin || '');
      let rec = String(opts.recognized || '').trim();
      let asrEngine = rec ? 'Trình duyệt' : '';
      let asrError = '';
      let decodeError = false;
      let pitches = [];
      let rmsList = [];
      let decodedBuf = null;

      try {
        const ctx = getSharedAudioCtx();
        if (ctx && blob && blob.arrayBuffer) {
          const arr = await blob.arrayBuffer();
          decodedBuf = await ctx.decodeAudioData(arr);
          const chan = decodedBuf.getChannelData(0);
          const sr = decodedBuf.sampleRate || 44100;
          const winSize = Math.min(chan.length, Math.max(512, Math.floor(sr * 0.045)));
          const step = Math.max(256, Math.floor(sr * 0.025)); // dense 25ms scan
          if (chan.length > 0 && winSize > 0) {
            for (let off = 0; off + winSize <= chan.length && pitches.length < 180; off += step) {
              const slice = chan.subarray(off, off + winSize);
              const { f0, rms } = detectPitchAutocorr(slice, sr);
              pitches.push(f0);
              rmsList.push(rms);
            }
            if (!rmsList.length) {
              const { f0, rms } = detectPitchAutocorr(chan, sr);
              pitches.push(f0);
              rmsList.push(rms);
            }
          }
        }
      } catch (_) {
        decodeError = true;
      }

      if (!rmsList.length) {
        rmsList = [blob && blob.size > 1200 ? 0.04 : 0.01];
      }

      const maxRms = Math.max(0, ...rmsList);
      if (!rec && maxRms >= 0.012 && opts.useWhisper !== false && typeof window !== 'undefined') {
        try {
          const asr = await ensureAsrClient();
          if (asr && typeof asr.transcribeBlob === 'function') {
            const res = await Promise.race([
              asr.transcribeBlob(blob, {
                audioBuffer: decodedBuf,
                language: opts.language || 'chinese',
                onProgress: opts.onAsrProgress
              }),
              new Promise((_, rej) => setTimeout(() => rej(new Error('Whisper timeout')), opts.asrTimeoutMs || 45000))
            ]);
            if (res && res.text) {
              rec = String(res.text).trim();
              asrEngine = 'Whisper AI';
            }
          }
        } catch (err) {
          asrError = (err && err.message) ? err.message : 'Lỗi kết nối Whisper AI';
        }
      }

      const scored = scorePitchContour(pitches, rmsList, targetTone, rec, opts.targetZh || '');
      if (asrEngine) scored.asrEngine = asrEngine;
      if (decodeError) scored.tip += ' (Trình duyệt không giải mã được waveform audio.)';
      if (asrError && !rec) scored.tip += ` (${asrError})`;
      return scored;
    }

    return {
      extractToneFromPinyin,
      detectPitchAutocorr,
      compareSpeechToTarget,
      stopSpeechRecAndWait,
      stopExclusivePlayback,
      playExclusiveUrl,
      scorePitchContour,
      renderPitchSvg,
      renderScoreBoxHtml,
      scoreAudioBlob
    };
  })();

  if (typeof root !== 'undefined') {
    root.HskSpeechScorer = HskSpeechScorer;
  }

  let _isStartingPinyinRec = false;
  let _activePinyinSr = null;

  function stopShadowRecorder(revokeUrl = false) {
    clearTimeout(state.recordTimer);
    state.recordTimer = null;
    _isStartingPinyinRec = false;
    if (_activePinyinSr) {
      try { _activePinyinSr.stop(); } catch (_) {}
      _activePinyinSr = null;
    }
    if (state.mediaRecorder && state.mediaRecorder.state !== 'inactive') {
      try { state.mediaRecorder.stop(); } catch (_) {}
    }
    state.mediaRecorder = null;
    state.isRecording = false;
    HskSpeechScorer.stopExclusivePlayback();
    if (revokeUrl && state.shadowUrl) {
      try { URL.revokeObjectURL(state.shadowUrl); } catch (_) {}
      state.shadowUrl = '';
      state.shadowStatus = '';
      state.shadowResult = null;
    }
  }

  async function toggleShadowRecord() {
    if (state.isRecording) {
      stopShadowRecorder(false);
      renderPinyinView();
      return;
    }
    if (_isStartingPinyinRec) return;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === 'undefined') {
      state.shadowStatus = 'Trình duyệt không hỗ trợ ghi âm MediaRecorder.';
      state.shadowResult = null;
      renderPinyinView();
      return;
    }
    _isStartingPinyinRec = true;
    HskSpeechScorer.stopExclusivePlayback();
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const chunks = [];
      const rec = new MediaRecorder(stream);
      let recognizedText = '';
      let sr = null;
      const SR = (typeof window !== 'undefined') && (window.SpeechRecognition || window.webkitSpeechRecognition);
      if (SR) {
        try {
          sr = new SR();
          sr.lang = 'zh-CN';
          sr.interimResults = true;
          sr.maxAlternatives = 1;
          sr.onresult = ev => {
            if (!ev || !ev.results) return;
            let full = '';
            for (let i = 0; i < ev.results.length; i++) {
              const t = ev.results[i] && ev.results[i][0] && ev.results[i][0].transcript;
              if (t) full += t;
            }
            if (full.trim()) recognizedText = full.trim();
          };
          sr.start();
          _activePinyinSr = sr;
        } catch (_) { sr = null; }
      }
      state.mediaRecorder = rec;
      state.isRecording = true;
      _isStartingPinyinRec = false;
      state.shadowResult = null;
      state.shadowStatus = '🔴 Đang thu 2 giây... Hãy đọc to âm vừa nghe!';
      renderPinyinView();

      rec.ondataavailable = ev => { if (ev.data && ev.data.size > 0) chunks.push(ev.data); };
      rec.onstop = async () => {
        stream.getTracks().forEach(t => t.stop());
        const finalRec = await HskSpeechScorer.stopSpeechRecAndWait(sr, () => recognizedText, 450);
        if (_activePinyinSr === sr) _activePinyinSr = null;
        state.isRecording = false;
        state.mediaRecorder = null;
        clearTimeout(state.recordTimer);
        if (chunks.length) {
          if (state.shadowUrl) { try { URL.revokeObjectURL(state.shadowUrl); } catch (_) {} }
          const blob = new Blob(chunks, { type: rec.mimeType || 'audio/webm' });
          state.shadowUrl = URL.createObjectURL(blob);
          const guide = PINYIN_SOUND_GUIDES[state.activeGuideKey] || { ex: state.activeSyllable || 'ma1' };
          state.shadowStatus = '⏳ Đang chấm điểm phát âm...';
          renderPinyinView();
          const scored = await HskSpeechScorer.scoreAudioBlob(blob, {
            targetPinyin: guide.ex || state.activeSyllable,
            recognized: finalRec,
            onAsrProgress: (pct) => {
              state.shadowStatus = `⏳ Đang tải AI nghe chuẩn Whisper (${pct}%)...`;
              renderPinyinView();
            }
          });
          state.shadowResult = scored;
          state.shadowStatus = `✅ Đã thu xong · Điểm phát âm: ${scored.score}/100 (${scored.label})`;
          renderPinyinView();
          HskSpeechScorer.playExclusiveUrl(state.shadowUrl);
        } else {
          state.shadowStatus = 'Không thu được âm thanh, thử lại nhé.';
          renderPinyinView();
        }
      };
      rec.start();
      state.recordTimer = setTimeout(() => {
        if (rec.state !== 'inactive') rec.stop();
      }, 2000);
    } catch (_) {
      _isStartingPinyinRec = false;
      state.isRecording = false;
      state.shadowStatus = '⚠️ Chưa được cấp quyền Micro trên trình duyệt.';
      state.shadowResult = null;
      renderPinyinView();
    }
  }

  const PINYIN_SOUND_GUIDES = {
    b: { sample: 'ba1.mp3', ex: 'bā', tip: 'Môi khép bật nhẹ như "p" tiếng Việt (KHÔNG bật hơi).' },
    p: { sample: 'pa1.mp3', ex: 'pā', tip: 'Mím môi bật HƠI MẠNH như thổi tắt nến trước miệng.' },
    m: { sample: 'ma1.mp3', ex: 'mā', tip: 'Giống hệt chữ "m" tiếng Việt, đẩy âm qua mũi.' },
    f: { sample: 'fa1.mp3', ex: 'fā', tip: 'Răng trên chạm nhẹ môi dưới giống "ph" tiếng Việt.' },
    d: { sample: 'da1.mp3', ex: 'dā', tip: 'Đầu lưỡi chạm lợi trên như "t" nhẹ (KHÔNG bật hơi).' },
    t: { sample: 'ta1.mp3', ex: 'tā', tip: 'Đặt lưỡi như "t" nhưng BẬT HƠI MẠNH giống "th" bật gió.' },
    n: { sample: 'na1.mp3', ex: 'nā', tip: 'Giống "n" tiếng Việt, luồng hơi đi qua mũi.' },
    l: { sample: 'la1.mp3', ex: 'lā', tip: 'Giống "l" tiếng Việt, hơi thoát hai bên mép lưỡi.' },
    g: { sample: 'ga1.mp3', ex: 'gā', tip: 'Cuống lưỡi chạm vòm mềm giống "c/k" (KHÔNG bật hơi).' },
    k: { sample: 'ka1.mp3', ex: 'kā', tip: 'Đọc từ cuống họng như "kh" nhưng BẬT HƠI MẠNH.' },
    h: { sample: 'ha1.mp3', ex: 'hā', tip: 'Xát nhẹ cuống họng giữa "h" và "kh" tiếng Việt.' },
    j: { sample: 'ji1.mp3', ex: 'jī', tip: 'Mặt lưỡi áp ngạc cứng giống "ch" dẹt miệng, không bật hơi.' },
    q: { sample: 'qi1.mp3', ex: 'qī', tip: 'Đặt lưỡi như j nhưng BẬT GIÓ XÌ MẠNH qua kẽ răng.' },
    x: { sample: 'xi1.mp3', ex: 'xī', tip: 'Cười mỉm xì gió nhẹ giống "x" nhẹ (không cong lưỡi).' },
    zh: { sample: 'zhi1.mp3', ex: 'zhī', tip: 'UỐN ĐẦU LƯỠI lên ngạc cứng giống "tr" miền Bắc (không bật hơi).' },
    ch: { sample: 'chi1.mp3', ex: 'chī', tip: 'Uốn lưỡi như zh nhưng BẬT HƠI MẠNH ra ngoài.' },
    sh: { sample: 'shi1.mp3', ex: 'shī', tip: 'Uốn lưỡi xì gió tròn môi giống "s" nặng tiếng Việt.' },
    r: { sample: 'ri4.mp3', ex: 'rì', tip: 'Uốn lưỡi phát âm gần giống "r" nhưng không rung lưỡi mạnh.' },
    z: { sample: 'zi1.mp3', ex: 'zī', tip: 'Đầu lưỡi thẳng chạm sau răng cửa, giống "ch/d" dứt gọn.' },
    c: { sample: 'ci1.mp3', ex: 'cī', tip: 'Đầu lưỡi thẳng giống "x" nhưng BẬT GIÓ MẠNH "ts".' },
    s: { sample: 'si1.mp3', ex: 'sī', tip: 'Đầu lưỡi thẳng chạm sau răng, xì nhẹ giống "x" tiếng Việt.' },
    ai: { sample: 'bai1.mp3', ex: 'bāi', tip: 'Miệng mở rộng "a" rồi lướt nhanh sang "i" (giống "ai").' },
    ei: { sample: 'bei1.mp3', ex: 'bēi', tip: 'Bắt đầu từ "ê" khép nhẹ sang "i" (giống "ây").' },
    ao: { sample: 'bao1.mp3', ex: 'bāo', tip: 'Miệng mở tròn từ "a" lướt nhanh sang "o/u" (giống "ao").' },
    ou: { sample: 'dou1.mp3', ex: 'dōu', tip: 'Khép dần môi từ "ô" sang "u" (giống "âu").' },
    an: { sample: 'ban1.mp3', ex: 'bān', tip: 'Âm "a" kết thúc bằng đầu lưỡi chạm lợi trên (-n).' },
    en: { sample: 'ben1.mp3', ex: 'bēn', tip: 'Đọc giống "ân" gọn lưỡi chạm lợi trên.' },
    in: { sample: 'bin1.mp3', ex: 'bīn', tip: 'Đọc gần giống "in" tiếng Việt.' },
    un: { sample: 'dun1.mp3', ex: 'dūn', tip: 'Tròn môi từ "u" chuyển nhanh sang "ân" (-uên).' },
    ang: { sample: 'bang1.mp3', ex: 'bāng', tip: 'Mở rộng cuống họng vang mũi cuối (-ng) giống "ang".' },
    eng: { sample: 'beng1.mp3', ex: 'bēng', tip: 'Đọc gần giống "âng" mở sâu cuống họng.' },
    ing: { sample: 'bing1.mp3', ex: 'bīng', tip: 'Đọc giống "inh" nhưng mở vang mũi nhẹ.' },
    ong: { sample: 'dong1.mp3', ex: 'dōng', tip: 'Tròn môi giống "ung/ông" vang từ cuống họng.' }
  };

  function renderQuizExplainBox(quizTarget) {
    if (!quizTarget || !quizTarget.chosen) return '';
    const pickedInfo = formatPinyinWithTone(quizTarget.chosen);
    const ansInfo = formatPinyinWithTone(quizTarget.answer);
    const ok = quizTarget.chosen === quizTarget.answer;
    return `
      <div id="hskQuizExplainBox" class="p-3 rounded-xl border text-xs font-bold ${ok ? 'bg-emerald-50 border-emerald-300 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200' : 'bg-rose-50 border-rose-300 text-rose-900 dark:bg-rose-950/50 dark:text-rose-200'}">
        ${ok
          ? `✅ Chính xác! Máy vừa đọc <strong>${escapeHtml(ansInfo.accented)}</strong> (${escapeHtml(ansInfo.toneName)}). Bấm <strong>Câu tiếp theo →</strong> để làm tiếp.`
          : `❌ Chưa đúng! Bạn chọn <strong>${escapeHtml(pickedInfo.accented)}</strong> (${escapeHtml(pickedInfo.toneName)}), nhưng máy đọc là <strong>${escapeHtml(ansInfo.accented)}</strong> (${escapeHtml(ansInfo.toneName)}). Hãy bấm <strong>🔊 Nghe câu hỏi</strong> để phân biệt lại nhé!`}
      </div>
    `;
  }

  function createToneQuizQuestion(pinyinData, pyGuide = null) {
    const sylls = pinyinData.syllables || {};
    if (pyGuide && pyGuide.kind === 'initials' && Array.isArray(pyGuide.initials) && pyGuide.initials.length >= 3) {
      const candidateEndings = ['a', 'o', 'e', 'i', 'u', 'an', 'en', 'ao'];
      for (const end of candidateEndings) {
        const files = pyGuide.initials.map(ini => {
          const b = `${ini}${end}`;
          return (sylls[b] || []).find(f => f.endsWith('1.mp3')) || (sylls[b] || [])[0] || '';
        }).filter(Boolean);
        if (files.length >= 3) {
          const opts = files.slice(0, 4);
          const answer = opts[Math.floor(Math.random() * opts.length)];
          return { base: end, mode: 'initial', options: opts, answer, chosen: null };
        }
      }
    }
    if (pyGuide && pyGuide.kind === 'finals' && Array.isArray(pyGuide.finals) && pyGuide.finals.length >= 3) {
      const prefixes = ['b', 'd', 'm', 'l', 'g', 't'];
      for (const pfx of prefixes) {
        const files = pyGuide.finals.map(fin => {
          const b = `${pfx}${fin}`;
          return (sylls[b] || []).find(f => f.endsWith('1.mp3')) || (sylls[b] || [])[0] || '';
        }).filter(Boolean);
        if (files.length >= 3) {
          const opts = files.slice(0, 4);
          const answer = opts[Math.floor(Math.random() * opts.length)];
          return { base: pfx, mode: 'final', options: opts, answer, chosen: null };
        }
      }
    }
    if (pyGuide && pyGuide.kind === 'traps' && Array.isArray(pyGuide.trapIndexes) && Array.isArray(pinyinData.confusionPairs)) {
      const poolPairs = pyGuide.trapIndexes
        .map(idx => pinyinData.confusionPairs[idx])
        .filter(Boolean)
        .flatMap(grp => grp.pairs || []);
      if (poolPairs.length >= 2) {
        const start = Math.floor(Math.random() * poolPairs.length);
        const p1 = poolPairs[start];
        const p2 = poolPairs[(start + 1) % poolPairs.length];
        const opts = Array.from(new Set([...p1, ...p2])).slice(0, 4).map(t => `${t}.mp3`);
        if (opts.length >= 2) {
          const answer = opts[Math.floor(Math.random() * opts.length)];
          return { base: 'bẫy phát âm', mode: 'trap', options: opts, answer, chosen: null };
        }
      }
    }
    const guidedPool = pyGuide ? filterPinyinBasesByGuide(pinyinData, pyGuide).filter(k => (sylls[k] || []).length >= 4) : [];
    const defaultPool = ['ma', 'ba', 'yi', 'shi', 'zhi', 'hao', 'mai', 'shui', 'qi', 'xi', 'da', 'ge'].filter(k => (sylls[k] || []).length >= 4);
    const pool = guidedPool.length ? guidedPool : defaultPool;
    const base = pool[Math.floor(Math.random() * pool.length)] || 'ma';
    const opts = (sylls[base] || ['ma1.mp3', 'ma2.mp3', 'ma3.mp3', 'ma4.mp3']).slice(0, 4);
    const answer = opts[Math.floor(Math.random() * opts.length)];
    return { base, mode: 'tone', options: opts, answer, chosen: null };
  }

  async function renderPinyinView() {
    updateTabHeaderStyles();
    renderGuidedLessonSlot();
    const body = getActiveBodyEl();
    if (!body) return;
    const py = await ensurePinyinData();
    const step = state.activeRoadmapStep && state.activeRoadmapStep.action === 'pinyin' && !state.pyShowAllGrid ? state.activeRoadmapStep : null;
    const pyGuide = step ? step.pyGuide : null;
    if (!state.quizTarget) state.quizTarget = createToneQuizQuestion(py, pyGuide);

    const toneFiles = py.syllables[state.activeSyllable] || [`${state.activeSyllable}1.mp3`];
    const q = state.pinyinQuery.trim().toLowerCase();
    const allBases = (pyGuide ? filterPinyinBasesByGuide(py, pyGuide) : Object.keys(py.syllables || {})).filter(b => {
      if (!pyGuide && state.pinyinInitial !== 'all') {
        if (!b.startsWith(state.pinyinInitial)) return false;
      }
      if (q) return b.includes(q);
      return true;
    });

    if (pyGuide) {
      if (!allBases.includes(state.activeSyllable) && allBases[0]) state.activeSyllable = allBases[0];
      const activeToneFiles = py.syllables[state.activeSyllable] || [`${state.activeSyllable}1.mp3`];
      const needQ = pyGuide.targetQuiz || 3;
      const trapList = Array.isArray(pyGuide.trapIndexes) ? pyGuide.trapIndexes.map(i => py.confusionPairs[i]).filter(Boolean) : [];
      const guideKeys = Array.isArray(pyGuide.initials) ? pyGuide.initials : (Array.isArray(pyGuide.finals) ? pyGuide.finals : []);
      if (guideKeys.length && !guideKeys.includes(state.activeGuideKey)) {
        state.activeGuideKey = guideKeys[0];
        if (pyGuide.kind === 'initials') state.blendInitial = guideKeys[0];
        if (pyGuide.kind === 'finals') state.blendFinal = guideKeys[0];
      }
      const abPairs = getLessonAbPairs(guideKeys, pyGuide);
      const blendIniList = pyGuide.kind === 'initials' && guideKeys.length ? guideKeys : ['b', 'p', 'm', 'f', 'd', 't', 'n', 'l', 'g', 'k', 'h', 'j', 'q', 'x', 'zh', 'ch', 'sh', 'z', 'c', 's'];
      const blendFinList = pyGuide.kind === 'finals' && guideKeys.length ? guideKeys : ['a', 'o', 'e', 'i', 'u', 'ai', 'ei', 'ao', 'ou', 'an', 'en', 'ang', 'eng', 'ing', 'ong'];
      if (!blendIniList.includes(state.blendInitial)) state.blendInitial = blendIniList[0];
      if (!blendFinList.includes(state.blendFinal)) state.blendFinal = blendFinList[0];
      const blendBase = `${state.blendInitial}${state.blendFinal}`;
      const blendFile = `${blendBase}${state.blendTone}.mp3`;
      const blendValid = Boolean(py.syllables[blendBase] && py.syllables[blendBase].includes(blendFile));
      const blendInfo = formatPinyinWithTone(`${blendBase}${state.blendTone}`);
      const blendHanzi = PINYIN_BLENDER_HANZI[`${blendBase}${state.blendTone}`] || null;
      const sealStampsHtml = Array.from({ length: needQ }, (_, i) => {
        const earned = i < state.quizScore;
        return `<span class="hsk-seal-stamp ${earned ? 'is-earned' : ''}" aria-hidden="true">${earned ? '✓' : '印'}</span>`;
      }).join('');

      const toneHanziMap = { 1: '妈', 2: '麻', 3: '马', 4: '骂', 5: '吗' };
      const toneSubMap = {
        1: 'Cao ngang đều (55)',
        2: 'Lên dứt khoát (35)',
        3: 'Dấu caron ˇ · trầm lên (214)',
        4: 'Rơi nhanh mạnh (51)',
        5: 'Không dấu · nhẹ ngắn'
      };
      const toneExampleMap = { 1: 'mẹ', 2: 'cây gai', 3: 'con ngựa', 4: 'mắng', 5: 'không? / nhỉ?' };
      const maContrastHtml = `
        <div class="hsk-sub-card p-3.5 mt-1 space-y-2" style="background:linear-gradient(135deg,#FFF9F0 0%,#FEF1E2 100%);border-color:#DFC49B">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="text-xs sm:text-sm font-extrabold" style="color:#8C221B">🔍 Mẹo phân biệt nhanh: <span style="font-family:monospace">mā</span> · <span style="font-family:monospace">mǎ</span> · <span style="font-family:monospace">ma</span></span>
            <button type="button" id="hskPlayAllTonesBtn" class="hsk-btn-son px-3 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer">▶ Nghe nối tiếp 5 thanh</button>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
            <div class="rounded-lg bg-white/80 dark:bg-slate-900/60 px-3 py-2 border border-amber-200/70">
              <strong style="color:#A62B21">mā (妈 · mẹ)</strong>: Thanh ngang trên đầu <code>ā</code> — giữ cao và đều như ngân nốt Sol.
            </div>
            <div class="rounded-lg bg-white/80 dark:bg-slate-900/60 px-3 py-2 border border-amber-200/70">
              <strong style="color:#A62B21">mǎ (马 · ngựa)</strong>: Dấu <strong>caron ˇ</strong> nhọn đáy — <strong>KHÔNG phải dấu ngã “mã” tiếng Việt</strong>; đọc hạ trầm xuống rồi cong lên nhẹ.
            </div>
            <div class="rounded-lg bg-white/80 dark:bg-slate-900/60 px-3 py-2 border border-amber-200/70">
              <strong style="color:#A62B21">ma (吗 · trợ từ hỏi)</strong>: <strong>Không dấu</strong> — bật cực nhẹ và ngắn ở cuối câu (VD: <em>Nǐ hǎo ma?</em>).
            </div>
          </div>
        </div>
      `;

      body.innerHTML = `
        <div class="hsk-pinyin-2col">
          <!-- LEFT: SOUND STAGE & ARTICULATION SVG -->
          <section class="hsk-paper-card p-4 sm:p-5 space-y-3.5 min-w-0">
            ${pyGuide.kind === 'tones' ? `
              <div class="flex flex-wrap items-center justify-between gap-2">
                <h2 class="hsk-kicker">Bước 1 · Bấm từng thẻ để nghe 5 Thanh điệu</h2>
                <span class="font-extrabold text-sm" style="color:#A62B21;text-transform:none;letter-spacing:0.04em">mā · má · mǎ · mà · ma</span>
              </div>
              <div class="hsk-tones-grid">
                ${py.tones.map(t => {
                  const tc = renderToneContourSvg(t.id);
                  return `
                    <button type="button" data-play-py="ma${t.id}.mp3" class="hsk-sub-card hsk-audio-btn p-3 text-center transition cursor-pointer flex flex-col items-center justify-between gap-1.5 h-full">
                      <div class="text-xs font-black px-2 py-0.5 rounded-full" style="background:rgba(166,43,33,0.08);color:#A62B21">${toneHanziMap[t.id] || ''} · ${escapeHtml(toneExampleMap[t.id] || '')}</div>
                      <span class="text-3xl font-black leading-none" style="color:#A62B21">${escapeHtml(tc.syl)}</span>
                      <span class="text-xs font-extrabold">${escapeHtml(t.name.replace(/\s*\(.*\)/, ''))}</span>
                      <span class="text-[11px] text-slate-600 dark:text-slate-300 leading-snug">${escapeHtml(toneSubMap[t.id] || t.desc)}</span>
                      ${tc.svg}
                    </button>
                  `;
                }).join('')}
              </div>
              ${maContrastHtml}
            ` : pyGuide.kind === 'traps' ? `
              <div class="flex flex-wrap items-center justify-between gap-2">
                <h2 class="hsk-kicker">Bước 1 · Nghe đối chiếu từng cặp Bẫy người Việt hay nhầm</h2>
                <button type="button" id="hskPyShowAllBtn" class="text-[11px] font-bold hover:underline cursor-pointer" style="color:#A62B21">🔎 Tra đủ 413 âm</button>
              </div>
              ${pyGuide.trapIndexes && pyGuide.trapIndexes.includes(0) ? `
                <div class="grid grid-cols-2 gap-2.5">
                  <div class="hsk-sub-card p-2.5 flex flex-col items-center gap-1">
                    <div class="text-[11px] font-extrabold" style="color:#A62B21">Cuộn lưỡi: zh · ch · sh</div>
                    ${renderMouthDiagramSvg('zh')}
                  </div>
                  <div class="hsk-sub-card p-2.5 flex flex-col items-center gap-1">
                    <div class="text-[11px] font-extrabold text-emerald-700 dark:text-emerald-400">Thẳng lưỡi: z · c · s</div>
                    ${renderMouthDiagramSvg('z')}
                  </div>
                </div>
              ` : renderPaperTestCard(['b', 'p'])}
              <div class="space-y-2.5">
                ${trapList.map(grp => `
                  <div class="hsk-sub-card p-3 space-y-2">
                    <div class="text-xs font-extrabold">${escapeHtml(grp.label)}</div>
                    <div class="flex flex-wrap gap-2">
                      ${grp.pairs.map(pair => `
                        <div class="hsk-sub-card inline-flex items-center gap-1 px-2 py-1">
                          ${pair.map(tok => `<button type="button" data-play-py="${escapeHtml(tok)}.mp3" class="hsk-audio-btn px-2 py-0.5 rounded text-xs font-extrabold hover:opacity-80 cursor-pointer">🔊 ${escapeHtml(formatPinyinWithTone(tok).accented)}</button>`).join('<span class="text-slate-400">/</span>')}
                        </div>
                      `).join('')}
                    </div>
                  </div>
                `).join('')}
              </div>
            ` : pyGuide.kind === 'quiz' ? `
              <div class="flex flex-wrap items-center justify-between gap-2">
                <h2 class="hsk-kicker">Bước 1 · Khởi động tai nghe trước khi Tổng duyệt</h2>
                <button type="button" id="hskPyShowAllBtn" class="text-[11px] font-bold hover:underline cursor-pointer" style="color:#A62B21">🔎 Tra đủ 413 âm</button>
              </div>
              <p class="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">Bấm nghe nhanh các âm tiêu biểu bên dưới để làm nóng tai nghe, sau đó hoàn thành <strong>${needQ} câu</strong> bên phải.</p>
              <div class="flex flex-wrap gap-1.5">
                ${allBases.slice(0, 16).map(b => {
                  const f = (py.syllables[b] || [`${b}1.mp3`])[0];
                  return `<button type="button" data-play-py="${escapeHtml(f)}" class="hsk-sub-card hsk-audio-btn px-2.5 py-1.5 text-xs font-extrabold cursor-pointer">🔊 ${escapeHtml(formatPinyinWithTone(f).accented)}</button>`;
                }).join('')}
              </div>
            ` : `
              <div class="flex flex-wrap items-center justify-between gap-2">
                <h2 class="hsk-kicker">Bước 1 · Sân khấu Âm &amp; Khẩu hình SVG</h2>
                <button type="button" id="hskPyShowAllBtn" class="text-[11px] font-bold hover:underline cursor-pointer" style="color:#A62B21">🔎 Tra đủ 413 âm</button>
              </div>
              ${guideKeys.length ? `
                <div class="grid grid-cols-3 sm:grid-cols-4 gap-2" role="tablist" aria-label="Chọn âm trong bài">
                  ${guideKeys.map(k => {
                    const g = PINYIN_SOUND_GUIDES[k] || { ex: k };
                    const isSel = k === state.activeGuideKey;
                    return `
                      <button type="button" data-pick-guide-key="${escapeHtml(k)}" class="px-2.5 py-2 rounded-xl text-center transition cursor-pointer ${isSel ? 'hsk-btn-son shadow-xs' : 'hsk-sub-card'}">
                        <span class="block text-lg font-black leading-none">${escapeHtml(k)}</span>
                        <span class="block text-[10.5px] font-bold mt-1 opacity-90">${escapeHtml(g.ex)}</span>
                      </button>
                    `;
                  }).join('')}
                </div>
              ` : ''}
              ${(() => {
                const k = state.activeGuideKey || guideKeys[0] || '';
                const g = PINYIN_SOUND_GUIDES[k];
                if (!g) return '';
                return `
                  <div class="hsk-sub-card p-3.5 flex flex-col sm:flex-row items-center justify-between gap-3.5">
                    <div class="min-w-0 flex-1 space-y-2 text-center sm:text-left">
                      <div class="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                        <span class="text-4xl font-black leading-none" style="color:#A62B21">${escapeHtml(k)}</span>
                        <button type="button" data-play-py="${escapeHtml(g.sample)}" class="hsk-btn-son hsk-audio-btn px-3.5 py-2 rounded-xl text-xs font-extrabold cursor-pointer">🔊 Nghe mẫu (${escapeHtml(g.ex)})</button>
                        <button type="button" id="hskShadowRecordBtn" class="hsk-btn-paper px-3 py-2 rounded-xl text-xs font-extrabold cursor-pointer">${state.isRecording ? '⏹ Dừng thu...' : '🎙️ Đọc thử 2s'}</button>
                        ${state.shadowUrl ? `<button type="button" id="hskShadowReplayBtn" class="hsk-btn-bronze px-3 py-2 rounded-xl text-xs font-extrabold cursor-pointer">🔊 Nghe lại giọng bạn</button>` : ''}
                      </div>
                      <p class="text-xs text-slate-700 dark:text-slate-200 leading-relaxed font-medium">${escapeHtml(g.tip)}</p>
                      ${state.shadowStatus ? `<p id="hskShadowStatus" class="text-[11px] font-bold text-emerald-700 dark:text-emerald-400">${escapeHtml(state.shadowStatus)}</p>` : ''}
                      ${state.shadowResult ? HskSpeechScorer.renderScoreBoxHtml(state.shadowResult, 'hskShadowScoreBox') : ''}
                    </div>
                    ${renderMouthDiagramSvg(k)}
                  </div>
                `;
              })()}
              ${renderPaperTestCard(guideKeys)}
              ${guideKeys.includes('j') ? `
                <div class="hsk-sub-card p-2.5 text-[11.5px] text-slate-700 dark:text-slate-200 leading-snug">
                  <strong style="color:#A62B21">💡 Mẹo âm tròn môi ü:</strong> Đặt khẩu hình nói chữ <strong>"i"</strong> nhưng chu tròn môi lại như thổi sáo để ra âm <strong>ü</strong> (khi ghép sau <strong>j, q, x</strong> viết là <em>ju, qu, xu</em> nhưng vẫn đọc vần <em>ü</em>).
                </div>
              ` : ''}
              <div class="hsk-sub-card p-3 space-y-2">
                <div class="text-xs font-bold">Nghe 4 thanh điệu của âm "<span class="text-base font-black" style="color:#A62B21">${escapeHtml(state.activeSyllable)}</span>":</div>
                <div class="flex flex-wrap gap-1.5">
                  ${activeToneFiles.map(fn => `<button type="button" data-play-py="${escapeHtml(fn)}" class="hsk-btn-son hsk-audio-btn px-3 py-1.5 rounded-xl text-xs font-extrabold cursor-pointer">🔊 ${escapeHtml(formatPinyinWithTone(fn).accented)}</button>`).join('')}
                </div>
                ${(() => {
                  const k = state.activeGuideKey || guideKeys[0] || '';
                  const realWords = PINYIN_REAL_WORDS[k] || [];
                  if (!realWords.length) return '';
                  return `
                    <div class="pt-2 border-t border-amber-900/10 dark:border-slate-700/70 space-y-1.5">
                      <div class="text-[11px] font-extrabold text-slate-600 dark:text-slate-300">Từ thật có âm <span style="color:#A62B21">${escapeHtml(k)}</span> (bấm để nghe cả từ):</div>
                      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        ${realWords.map(w => `
                          <button type="button" data-play-word-py="${escapeHtml(w.py)}" class="hsk-sub-card hsk-audio-btn px-2.5 py-2 text-left flex items-center justify-between gap-2 cursor-pointer">
                            <div class="min-w-0">
                              <span class="text-base font-black" style="color:#A62B21">${escapeHtml(w.hz)}</span>
                              <span class="text-xs font-bold ml-1.5 text-slate-700 dark:text-slate-200">${escapeHtml(w.py)}</span>
                              <span class="block text-[11px] text-slate-500 dark:text-slate-400 truncate">${escapeHtml(w.vi)}</span>
                            </div>
                            <span class="text-xs font-extrabold shrink-0" style="color:#A62B21">🔊</span>
                          </button>
                        `).join('')}
                      </div>
                    </div>
                  `;
                })()}
              </div>
              ${abPairs.length ? `
                <div class="hsk-sub-card p-3 space-y-1.5">
                  <div class="text-[11px] font-extrabold" style="color:#A62B21">⚖️ Nghe đối chiếu A/B trực tiếp</div>
                  <div class="flex flex-wrap gap-2">
                    ${abPairs.map(pair => `
                      <div class="hsk-sub-card inline-flex items-center gap-1 px-2 py-1">
                        ${pair.map(tok => `<button type="button" data-play-py="${escapeHtml(tok)}.mp3" class="hsk-audio-btn px-2 py-0.5 rounded text-xs font-extrabold cursor-pointer">🔊 ${escapeHtml(formatPinyinWithTone(tok).accented)}</button>`).join('<span class="text-slate-400 text-xs">vs</span>')}
                      </div>
                    `).join('')}
                  </div>
                </div>
              ` : ''}
              <details class="hsk-sub-card p-2.5">
                <summary class="text-xs font-bold cursor-pointer select-none">📂 Mở bảng âm ghép luyện thêm (${allBases.length} âm)</summary>
                <div id="hskPySyllableGrid" class="grid grid-cols-4 sm:grid-cols-6 gap-1.5 max-h-[210px] overflow-y-auto pt-2.5 pr-1">
                  ${allBases.map(b => `
                    <button type="button" data-pick-syll="${escapeHtml(b)}" class="py-1.5 px-1 rounded-lg border text-xs font-bold cursor-pointer ${b === state.activeSyllable
                      ? 'hsk-btn-bronze border-transparent'
                      : 'hsk-sub-card'}">${escapeHtml(b)}</button>
                  `).join('')}
                </div>
              </details>
            `}
          </section>

          <!-- RIGHT: BLENDER LAB + FOCUSED AUDIO QUIZ FOR THIS EXACT STEP -->
          <div class="space-y-3.5 min-w-0 hsk-pinyin-sticky">
            ${(pyGuide.kind === 'initials' || pyGuide.kind === 'finals') ? `
              <section class="hsk-paper-card p-4 space-y-2.5">
                <div class="flex items-center justify-between gap-2">
                  <h2 class="hsk-kicker">🧩 Ghép Vần Bật Chữ</h2>
                  <span class="text-[11px] font-bold text-slate-500 dark:text-slate-400">Thanh mẫu + Vận mẫu + Thanh</span>
                </div>
                <div class="grid grid-cols-3 gap-2">
                  <select id="hskBlendIni" aria-label="Chọn thanh mẫu" class="hsk-sub-card px-2 py-1.5 text-xs font-extrabold outline-none">
                    ${blendIniList.map(i => `<option value="${escapeHtml(i)}" ${i === state.blendInitial ? 'selected' : ''}>${escapeHtml(i)}</option>`).join('')}
                  </select>
                  <select id="hskBlendFin" aria-label="Chọn vận mẫu" class="hsk-sub-card px-2 py-1.5 text-xs font-extrabold outline-none">
                    ${blendFinList.map(f => `<option value="${escapeHtml(f)}" ${f === state.blendFinal ? 'selected' : ''}>-${escapeHtml(f)}</option>`).join('')}
                  </select>
                  <select id="hskBlendTone" aria-label="Chọn thanh điệu" class="hsk-sub-card px-2 py-1.5 text-xs font-extrabold outline-none">
                    ${['1', '2', '3', '4'].map(t => `<option value="${t}" ${t === state.blendTone ? 'selected' : ''}>Thanh ${t}</option>`).join('')}
                  </select>
                </div>
                <div class="hsk-sub-card px-3 py-2.5 flex items-center justify-between gap-2">
                  ${blendValid ? `
                    <div class="min-w-0">
                      <span class="text-lg font-black" style="color:#A62B21">${escapeHtml(blendInfo.accented)}</span>
                      ${blendHanzi ? `<span class="text-sm font-black ml-2">${escapeHtml(blendHanzi[0])}</span><span class="text-xs text-slate-500 dark:text-slate-400 ml-1">(${escapeHtml(blendHanzi[1])})</span>` : `<span class="text-[11px] text-slate-500 dark:text-slate-400 ml-2">Âm chuẩn Pinyin</span>`}
                    </div>
                    <button type="button" id="hskBlendPlayBtn" data-play-py="${escapeHtml(blendFile)}" class="hsk-btn-son hsk-audio-btn px-3 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer shrink-0">🔊 Nghe</button>
                  ` : `
                    <span class="text-xs font-bold text-slate-500 dark:text-slate-400">Tổ hợp <strong>${escapeHtml(blendBase)}</strong> không dùng trong tiếng Phổ Thông — thử vần khác!</span>
                  `}
                </div>
              </section>
            ` : ''}
            <section class="hsk-paper-card p-4 sm:p-5 space-y-3.5">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 class="text-sm font-extrabold" style="color:#A62B21">Bước 2 · Thực hành Nghe &amp; Phân biệt</h2>
                <p class="text-xs font-semibold text-slate-600 dark:text-slate-300 mt-0.5">Bấm <strong>🔊 Nghe câu hỏi</strong> rồi chọn đáp án đúng:</p>
              </div>
              <div class="flex items-center gap-1.5 shrink-0" title="Tiến độ ấn triện: ${state.quizScore}/${needQ}">
                ${sealStampsHtml}
                <span class="text-xs font-black text-emerald-700 dark:text-emerald-400 ml-1">${state.quizScore}/${needQ}</span>
              </div>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <button type="button" id="hskPlayQuizToneBtn" class="hsk-btn-son hsk-audio-btn px-4 py-2.5 rounded-xl text-xs font-extrabold cursor-pointer shadow-xs">🔊 ${state.quizTarget.mode === 'initial' ? 'Nghe âm cần phân biệt' : state.quizTarget.mode === 'final' ? 'Nghe vần cần phân biệt' : state.quizTarget.mode === 'trap' ? 'Nghe cặp bẫy cần phân biệt' : `Nghe câu hỏi (${escapeHtml(state.quizTarget.base)})`}</button>
              <button type="button" id="hskNextQuizToneBtn" class="hsk-btn-paper px-3.5 py-2.5 rounded-xl text-xs font-bold cursor-pointer">Câu tiếp theo →</button>
            </div>
            <div class="hsk-quiz-grid">
              ${state.quizTarget.options.map(opt => {
                const info = formatPinyinWithTone(opt);
                const isPicked = state.quizTarget.chosen === opt;
                const isAns = opt === state.quizTarget.answer;
                let cls = 'hsk-sub-card';
                let subCls = 'text-slate-500 dark:text-slate-400';
                if (state.quizTarget.chosen) {
                  if (isAns) { cls = 'bg-emerald-600 text-white border-emerald-600'; subCls = 'text-emerald-100'; }
                  else if (isPicked) { cls = 'hsk-btn-son border-transparent'; subCls = 'opacity-90'; }
                }
                return `
                  <button type="button" data-quiz-opt="${escapeHtml(opt)}" class="p-3 rounded-xl border text-center cursor-pointer transition ${cls}">
                    <span class="block text-xl font-black leading-tight">${escapeHtml(info.accented)}</span>
                    <span class="block text-[11px] font-bold mt-0.5 ${subCls}">${escapeHtml(info.toneName || info.raw)}</span>
                  </button>
                `;
              }).join('')}
            </div>
            ${renderQuizExplainBox(state.quizTarget)}
            ${state.quizScore >= needQ ? `<div class="p-3 rounded-xl bg-emerald-100/90 dark:bg-emerald-950/60 border border-emerald-300 text-xs font-extrabold text-emerald-900 dark:text-emerald-300">🎉 Tuyệt vời! Bạn đã đạt chỉ tiêu bài này (${state.quizScore}/${needQ}). Hãy bấm "✓ Hoàn thành &amp; Sang bài tiếp →" ở thanh phía trên!</div>` : ''}
            <div class="flex items-center gap-2 pt-2 border-t border-amber-900/10 dark:border-slate-700 text-[11.5px] text-slate-600 dark:text-slate-300 font-semibold">
              <span>🪷 Mẹo nhỏ: Nghe kỹ độ cao mở đầu và hướng đi của thanh điệu; bấm lại nút Nghe bao nhiêu lần tùy thích.</span>
            </div>
          </section>
          </div>
        </div>
      `;
    } else {

    body.innerHTML = `
      <div class="space-y-4">
        <!-- 5 TONES -->
        <section class="hsk-paper-card p-4 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h2 class="text-sm font-extrabold tracking-wide text-slate-700 dark:text-slate-200">1. Phân biệt 4 Thanh điệu + Thanh nhẹ (<span style="color:#A62B21;text-transform:none">mā · má · mǎ · mà · ma</span>)</h2>
            <button type="button" id="hskPlayAllTonesBtn" class="hsk-btn-son px-3 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer">▶ Nghe nối tiếp 5 thanh</button>
          </div>
          <div class="hsk-tones-grid">
            ${py.tones.map(t => {
              const tc = renderToneContourSvg(t.id);
              const hzMap = { 1: '妈 · mẹ', 2: '麻 · cây gai', 3: '马 · con ngựa', 4: '骂 · mắng', 5: '吗 · hỏi' };
              return `
                <button type="button" data-play-py="ma${t.id}.mp3" class="hsk-sub-card hsk-audio-btn p-3.5 rounded-xl text-center transition cursor-pointer flex flex-col items-center justify-between gap-2 h-full">
                  <span class="text-xs font-black px-2 py-0.5 rounded-full" style="background:rgba(166,43,33,0.08);color:#A62B21">${hzMap[t.id] || ''}</span>
                  <span class="block text-3xl font-black leading-none" style="color:#A62B21">${escapeHtml(tc.syl)}</span>
                  <span class="block text-xs font-extrabold text-slate-800 dark:text-slate-100">${escapeHtml(t.name.replace(/\s*\(.*\)/, ''))}</span>
                  ${tc.svg}
                  <p class="text-[11.5px] text-slate-600 dark:text-slate-300 leading-snug">🔊 ${escapeHtml(t.desc)}</p>
                </button>
              `;
            }).join('')}
          </div>
          <div class="rounded-xl px-4 py-2.5 text-xs sm:text-[13px] leading-relaxed" style="background:#FFF8EC;border:1px solid #DFC49B;color:#3A261E">
            <strong style="color:#A62B21">Lưu ý phân biệt:</strong> <strong>mā</strong> (妈 · ngang cao đều) ≠ <strong>mǎ</strong> (马 · dấu <strong>caron ˇ</strong> nhọn đáy hạ trầm rồi lên, <em>không phải dấu ngã “mã”</em>) ≠ <strong>ma</strong> (吗 · <strong>không dấu</strong>, bật khinh thanh cực nhẹ cuối câu hỏi).
          </div>
        </section>

        <div class="hsk-pinyin-split">
          <!-- CONFUSION PAIRS + MINI QUIZ -->
          <div class="space-y-4 min-w-0">
            <section class="bg-white/90 dark:bg-slate-900/75 rounded-2xl p-4 border border-amber-900/10 dark:border-slate-800 space-y-2.5">
              <h2 class="text-xs font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-300">2. Bẫy phát âm người Việt hay nhầm</h2>
              <div class="space-y-2.5">
                ${py.confusionPairs.map(grp => `
                  <div class="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200/70 dark:border-slate-700 space-y-1.5">
                    <div class="text-[11px] font-bold text-slate-700 dark:text-slate-200">${escapeHtml(grp.label)}</div>
                    <div class="flex flex-wrap gap-1.5">
                      ${grp.pairs.map(pair => `
                        <div class="inline-flex items-center gap-1 bg-white dark:bg-slate-900 px-1.5 py-0.5 rounded-lg border border-slate-200 dark:border-slate-700">
                          ${pair.map(tok => `<button type="button" data-play-py="${escapeHtml(tok)}.mp3" class="px-1.5 py-0.5 rounded text-[11px] font-bold hover:bg-rose-50 hover:text-rose-700 cursor-pointer">🔊 ${escapeHtml(formatPinyinWithTone(tok).accented)}</button>`).join('<span class="text-slate-300">/</span>')}
                        </div>
                      `).join('')}
                    </div>
                  </div>
                `).join('')}
              </div>
            </section>

            <section class="bg-gradient-to-br from-rose-50 to-amber-50 dark:from-slate-800 dark:to-slate-900 rounded-2xl p-4 border border-rose-200/80 dark:border-slate-700 space-y-3">
              <div class="flex items-center justify-between">
                <h2 class="text-xs font-extrabold uppercase tracking-wider text-rose-800 dark:text-amber-300">3. Thử tai nghe Thanh điệu</h2>
                <span class="text-xs font-black text-emerald-700 dark:text-emerald-400">Đúng: ${state.quizScore} · Chuỗi: ${state.quizStreak}🔥</span>
              </div>
              <div class="flex items-center gap-2">
                <button type="button" id="hskPlayQuizToneBtn" class="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold cursor-pointer shadow-xs">🔊 Nghe câu hỏi</button>
                <button type="button" id="hskNextQuizToneBtn" class="px-3 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold cursor-pointer">Câu khác →</button>
              </div>
              <div class="hsk-quiz-grid">
                ${state.quizTarget.options.map(opt => {
                  const info = formatPinyinWithTone(opt);
                  const isPicked = state.quizTarget.chosen === opt;
                  const isAns = opt === state.quizTarget.answer;
                  let cls = 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white';
                  let subCls = 'text-slate-500 dark:text-slate-400';
                  if (state.quizTarget.chosen) {
                    if (isAns) { cls = 'bg-emerald-600 text-white border-emerald-600'; subCls = 'text-emerald-100'; }
                    else if (isPicked) { cls = 'bg-rose-600 text-white border-rose-600'; subCls = 'text-rose-100'; }
                  }
                  return `<button type="button" data-quiz-opt="${escapeHtml(opt)}" class="p-2.5 rounded-xl border text-center cursor-pointer ${cls}"><span class="block text-base font-black">${escapeHtml(info.accented)}</span><span class="block text-[10px] font-bold ${subCls}">${escapeHtml(info.toneName || info.raw)}</span></button>`;
                }).join('')}
              </div>
              ${renderQuizExplainBox(state.quizTarget)}
            </section>
          </div>

          <!-- FULL 413 SYLLABLES EXPLORER -->
          <div class="bg-white/90 dark:bg-slate-900/75 rounded-2xl p-4 border border-amber-900/10 dark:border-slate-800 space-y-3 min-w-0">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <h2 class="text-xs font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-300">4. Bảng tra &amp; nghe đủ ${py.syllableCount} âm tiết Pinyin</h2>
              <div class="flex flex-wrap items-center gap-1.5">
                ${toneFiles.map(fn => `<button type="button" data-play-py="${escapeHtml(fn)}" class="px-2.5 py-1 rounded-lg bg-rose-600 text-white text-xs font-extrabold cursor-pointer">🔊 ${escapeHtml(formatPinyinWithTone(fn).accented)}</button>`).join('')}
              </div>
            </div>

            <div class="flex flex-wrap gap-1" id="hskPyInitialBar">
              ${['all', 'b', 'p', 'm', 'f', 'd', 't', 'n', 'l', 'g', 'k', 'h', 'j', 'q', 'x', 'zh', 'ch', 'sh', 'r', 'z', 'c', 's'].map(ini => `
                <button type="button" data-py-ini="${ini}" class="px-2 py-0.5 rounded-md text-[11px] font-bold border cursor-pointer ${state.pinyinInitial === ini
                  ? 'hsk-char-tile-sel'
                  : 'hsk-sub-card text-slate-600 dark:text-slate-300'}">${ini === 'all' ? 'Tất cả' : ini}</button>
              `).join('')}
            </div>

            <input type="search" id="hskPySearchInput" value="${escapeHtml(state.pinyinQuery)}" placeholder="Lọc nhanh vần: zhang, shuo, xiang..."
              class="w-full px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold outline-none focus:border-amber-500">

            <div id="hskPySyllableGrid" class="hsk-syll-grid">
              ${allBases.map(b => `
                <button type="button" data-pick-syll="${escapeHtml(b)}" class="py-1.5 px-1 rounded-lg border text-xs font-bold cursor-pointer ${b === state.activeSyllable
                  ? 'bg-amber-600 text-white border-amber-600'
                  : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-amber-500'}">${escapeHtml(b)}</button>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    `;
    }

    const pulsePlayBtn = btn => {
      if (!btn) return;
      btn.classList.remove('is-playing');
      void btn.offsetWidth;
      btn.classList.add('is-playing');
      clearTimeout(btn._hskPulseTimer);
      btn._hskPulseTimer = setTimeout(() => btn.classList.remove('is-playing'), 760);
    };

    const showAllBtn = document.getElementById('hskPyShowAllBtn');
    if (showAllBtn) showAllBtn.addEventListener('click', () => { state.pyShowAllGrid = true; renderPinyinView(); });

    body.querySelectorAll('[data-pick-guide-key]').forEach(btn => {
      btn.addEventListener('click', () => {
        stopShadowRecorder(true);
        const k = btn.getAttribute('data-pick-guide-key');
        state.activeGuideKey = k;
        if (pyGuide && pyGuide.kind === 'initials') state.blendInitial = k;
        if (pyGuide && pyGuide.kind === 'finals') state.blendFinal = k;
        const g = PINYIN_SOUND_GUIDES[k];
        if (g && g.sample) {
          const sampleBase = g.sample.replace(/[1-5]\.mp3$/, '');
          if (py.syllables[sampleBase]) state.activeSyllable = sampleBase;
          playPinyinFile(g.sample);
        }
        renderPinyinView();
      });
    });

    body.querySelectorAll('[data-play-word-py]').forEach(btn => {
      btn.addEventListener('click', () => {
        pulsePlayBtn(btn);
        const files = detectAllSyllableFiles(btn.getAttribute('data-play-word-py'), py.syllables);
        if (files.length) playPinyinSequence(files);
      });
    });

    const shadowRecBtn = document.getElementById('hskShadowRecordBtn');
    if (shadowRecBtn) shadowRecBtn.addEventListener('click', () => toggleShadowRecord());
    const shadowReplayBtn = document.getElementById('hskShadowReplayBtn');
    if (shadowReplayBtn) shadowReplayBtn.addEventListener('click', () => {
      if (state.shadowUrl) {
        pulsePlayBtn(shadowReplayBtn);
        HskSpeechScorer.playExclusiveUrl(state.shadowUrl);
      }
    });
    const bodyEl = getActiveBodyEl();
    if (bodyEl) {
      bodyEl.querySelectorAll('[data-play-miss-char]').forEach(btn => {
        btn.addEventListener('click', ev => {
          ev.stopPropagation();
          const ch = btn.getAttribute('data-play-miss-char') || '';
          if (ch) playCharAudio({ s: ch, p: '' });
        });
      });
      bodyEl.querySelectorAll('[data-play-miss-seq]').forEach(btn => {
        btn.addEventListener('click', async ev => {
          ev.stopPropagation();
          const chars = (btn.getAttribute('data-play-miss-seq') || '').split(',').filter(Boolean);
          const mySeq = ++state.audioSeqId;
          for (const ch of chars) {
            if (state.audioSeqId !== mySeq) break;
            await new Promise(resolve => playCharAudio({ s: ch, p: '' }, { onDone: resolve }));
            if (state.audioSeqId !== mySeq) break;
            await new Promise(r => setTimeout(r, 150));
          }
        });
      });
    }

    const blendIni = document.getElementById('hskBlendIni');
    const blendFin = document.getElementById('hskBlendFin');
    const blendTone = document.getElementById('hskBlendTone');
    const onBlendChange = () => {
      if (blendIni) state.blendInitial = blendIni.value;
      if (blendFin) state.blendFinal = blendFin.value;
      if (blendTone) state.blendTone = blendTone.value;
      const bf = `${state.blendInitial}${state.blendFinal}${state.blendTone}.mp3`;
      if (py.syllables[`${state.blendInitial}${state.blendFinal}`]?.includes(bf)) playPinyinFile(bf);
      renderPinyinView();
    };
    if (blendIni) blendIni.addEventListener('change', onBlendChange);
    if (blendFin) blendFin.addEventListener('change', onBlendChange);
    if (blendTone) blendTone.addEventListener('change', onBlendChange);

    body.querySelectorAll('[data-play-py]').forEach(btn => {
      btn.addEventListener('click', () => {
        pulsePlayBtn(btn);
        playPinyinFile(btn.getAttribute('data-play-py'));
      });
    });
    const playAllTonesBtn = document.getElementById('hskPlayAllTonesBtn');
    if (playAllTonesBtn) {
      playAllTonesBtn.addEventListener('click', async () => {
        pulsePlayBtn(playAllTonesBtn);
        const seqFiles = ['ma1.mp3', 'ma2.mp3', 'ma3.mp3', 'ma4.mp3', 'ma5.mp3'];
        for (const fn of seqFiles) {
          const cardBtn = body.querySelector(`[data-play-py="${fn}"]`);
          if (cardBtn) cardBtn.style.boxShadow = '0 0 0 2.5px #A62B21';
          await new Promise(resolve => {
            playAudioUrl(getPinyinUrl(fn), 1.0, resolve, resolve);
          });
          if (cardBtn) cardBtn.style.boxShadow = '';
          await new Promise(r => setTimeout(r, 260));
        }
      });
    }
    body.querySelectorAll('[data-py-ini]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.pinyinInitial = btn.getAttribute('data-py-ini');
        renderPinyinView();
      });
    });
    body.querySelectorAll('[data-pick-syll]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.activeSyllable = btn.getAttribute('data-pick-syll');
        const list = py.syllables[state.activeSyllable] || [];
        if (list[0]) playPinyinFile(list[0]);
        renderPinyinView();
      });
    });
    const pySearch = document.getElementById('hskPySearchInput');
    if (pySearch) pySearch.addEventListener('input', () => {
      const sel = pySearch.selectionStart;
      state.pinyinQuery = pySearch.value;
      renderPinyinView().then(() => {
        const nextInp = document.getElementById('hskPySearchInput');
        if (nextInp) {
          nextInp.focus();
          if (typeof sel === 'number') { try { nextInp.setSelectionRange(sel, sel); } catch (_) {} }
        }
      });
    });

    const playQ = document.getElementById('hskPlayQuizToneBtn');
    if (playQ) playQ.addEventListener('click', () => {
      pulsePlayBtn(playQ);
      playPinyinFile(state.quizTarget.answer);
    });
    const nextQ = document.getElementById('hskNextQuizToneBtn');
    if (nextQ) nextQ.addEventListener('click', () => {
      state.quizTarget = createToneQuizQuestion(py, pyGuide);
      playPinyinFile(state.quizTarget.answer);
      renderPinyinView();
    });
    body.querySelectorAll('[data-quiz-opt]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (state.quizTarget.chosen) return;
        const picked = btn.getAttribute('data-quiz-opt');
        state.quizTarget.chosen = picked;
        if (picked === state.quizTarget.answer) {
          state.quizScore += 1;
          state.quizStreak += 1;
        } else {
          state.quizStreak = 0;
        }
        renderGuidedLessonSlot();
        renderPinyinView();
      });
    });
  }

  async function ensureVocabGrammarModule() {
    if (typeof window !== 'undefined' && window.HskVocabGrammarStudio) return window.HskVocabGrammarStudio;
    if (typeof window !== 'undefined' && window.DocumentToolkit && typeof window.DocumentToolkit.loadScript === 'function') {
      await window.DocumentToolkit.loadScript('/js/hsk-vocab-grammar-studio.js?v=20261230_scroll_v12');
    }
    return typeof window !== 'undefined' ? window.HskVocabGrammarStudio : null;
  }

  async function ensureExamModule() {
    if (typeof window !== 'undefined' && window.HskExamStudio) return window.HskExamStudio;
    if (typeof window !== 'undefined' && window.DocumentToolkit && typeof window.DocumentToolkit.loadScript === 'function') {
      await window.DocumentToolkit.loadScript('/js/hsk-exam-studio.js?v=20261230_scroll_v12');
    }
    return typeof window !== 'undefined' ? window.HskExamStudio : null;
  }

  async function renderActiveTab() {
    updateTabHeaderStyles();
    renderGuidedLessonSlot();
    if (state.activeTab === 'pinyin') {
      stopStrokeAnimation();
      return renderPinyinView();
    }
    if (state.activeTab === 'strokes') {
      return renderStrokesView();
    }
    const body = getActiveBodyEl();
    if (!body) return;
    body.innerHTML = '<div class="p-8 text-center text-xs font-bold text-slate-400">⏳ Đang tải dữ liệu HSK...</div>';

    if (state.activeTab === 'placement' || state.activeTab === 'exam') {
      stopStrokeAnimation();
      const exMod = await ensureExamModule();
      if (!exMod) return;
      const reqExLevel = Number(state.requestedLevel || 0);
      if (reqExLevel > 0) state.requestedLevel = 0;
      return exMod.render(state.activeTab, body, {
        level: reqExLevel,
        hideChrome: state.embeddedHideChrome,
        cleanTopicMode: state.embeddedCleanTopic,
        mockLevel: state.embeddedMockLevel || state.activeRoadmapStep?.mockLevel || '',
        mockSet: state.embeddedMockSet || 1,
        roadmapStep: state.activeRoadmapStep || null,
        subMode: state.activeRoadmapStep?.subMode || state.requestedSubMode || '',
        dialogueIdx: Number.isInteger(state.requestedDialogueIdx) ? state.requestedDialogueIdx : null,
        passageIdx: Number.isInteger(state.requestedPassageIdx) ? state.requestedPassageIdx : (!state.pyShowAllGrid ? state.activeRoadmapStep?.passageIdx : null),
        drillIdx: Number.isInteger(state.requestedDrillIdx) ? state.requestedDrillIdx : (!state.pyShowAllGrid ? state.activeRoadmapStep?.drillIdx : null),
        playPinyinFile,
        playCharAudio,
        openCharStroke: (ch, lv) => {
          if (state.embeddedOnOpenStroke) {
            state.embeddedOnOpenStroke(ch, lv, null);
            return;
          }
          if (lv) state.charLevel = Math.max(1, Math.min(7, Number(lv) || 1));
          selectChar(ch, true);
        },
        switchToTab: (nextTab, lv) => {
          if (lv) state.charLevel = Math.max(1, Math.min(7, Number(lv) || 1));
          switchTab(nextTab);
        }
      });
    }

    const mod = await ensureVocabGrammarModule();
    if (!mod) return;
    const reqLevel = Number(state.requestedLevel || 0);
    if (reqLevel > 0) state.requestedLevel = 0;
    return mod.render(state.activeTab, body, {
      level: reqLevel,
      cleanTopicMode: state.embeddedCleanTopic,
      topicFilter: state.embeddedTopicFilter || null,
      roadmapStep: state.activeRoadmapStep && (state.activeRoadmapStep.action === 'vocab' || state.activeRoadmapStep.action === 'grammar') && !state.pyShowAllGrid
        ? state.activeRoadmapStep
        : null,
      playCharAudio,
      openCharStroke: (ch, lv, wordChars = null) => {
        if (state.embeddedOnOpenStroke) {
          state.embeddedOnOpenStroke(ch, lv, wordChars);
          return;
        }
        if (lv) state.charLevel = Math.max(1, Math.min(7, Number(lv) || 1));
        selectChar(ch, true, wordChars);
      }
    });
  }

  function switchTab(tab) {
    const allowed = ['strokes', 'pinyin', 'vocab', 'grammar', 'srs', 'placement', 'exam'];
    state.activeTab = allowed.includes(tab) ? tab : 'strokes';
    renderActiveTab();
  }

  async function renderInline(container, opts = {}) {
    if (!container) return;
    ensureHskStyles();
    const dlg = document.getElementById('hskStudioDialog');
    if (dlg && dlg.open) {
      try { dlg.close(); } catch (_) {}
    }
    const allowed = ['strokes', 'pinyin', 'vocab', 'grammar', 'srs', 'placement', 'exam'];
    state.embeddedTarget = container;
    state.embeddedHideChrome = opts.hideChrome !== false;
    state.embeddedCleanTopic = Boolean(opts.cleanTopicMode);
    state.embeddedStrokeSlice = Array.isArray(opts.strokeSlice) ? opts.strokeSlice : null;
    state.embeddedTopicFilter = opts.topicFilter || null;
    state.embeddedMockLevel = opts.mockLevel || '';
    state.embeddedMockSet = Number(opts.mockSet) || 1;
    state.embeddedOnOpenStroke = typeof opts.onOpenStroke === 'function' ? opts.onOpenStroke : null;
    if (opts.tab && allowed.includes(opts.tab)) state.activeTab = opts.tab;
    state.activeRoadmapStep = null;
    state.requestedSubMode = opts.subMode || '';
    state.requestedDialogueIdx = Number.isInteger(opts.dialogueIdx) ? opts.dialogueIdx : null;
    state.requestedPassageIdx = Number.isInteger(opts.passageIdx) ? opts.passageIdx : null;
    state.requestedDrillIdx = Number.isInteger(opts.drillIdx) ? opts.drillIdx : null;
    state.practiceWordChars = null;
    state.returnFromStrokeTab = null;
    state.pyShowAllGrid = false;
    state.quizScore = 0;
    state.quizTarget = null;
    if (opts.level) {
      const lv = Math.max(1, Math.min(7, Number(opts.level) || 1));
      state.charLevel = lv;
      state.requestedLevel = lv;
    } else {
      state.requestedLevel = 0;
    }
    if (opts.char) {
      state.currentChar = opts.char;
      state.completedStrokes = 0;
      state.strokeMistakes = 0;
      state.currentStrokeWrongStreak = 0;
    } else if (Array.isArray(state.embeddedStrokeSlice) && state.activeTab === 'strokes') {
      const chars = await ensureCharsData();
      const sliceChars = chars.filter(c => c.lv === state.charLevel).slice(state.embeddedStrokeSlice[0], state.embeddedStrokeSlice[1]);
      if (sliceChars[0]) {
        state.currentChar = sliceChars[0].c;
        state.completedStrokes = 0;
        state.strokeMistakes = 0;
        state.currentStrokeWrongStreak = 0;
      }
    }
    stopStrokeAnimation();
    await renderActiveTab();
  }

  async function openRoom(opts = {}) {
    state.embeddedTarget = null;
    state.embeddedHideChrome = opts.hideChrome !== false;
    state.embeddedCleanTopic = opts.cleanTopicMode !== false;
    state.embeddedStrokeSlice = Array.isArray(opts.strokeSlice) ? opts.strokeSlice : null;
    state.embeddedTopicFilter = opts.topicFilter || null;
    state.embeddedMockLevel = opts.mockLevel || '';
    state.embeddedMockSet = Number(opts.mockSet) || 1;
    state.embeddedOnOpenStroke = typeof opts.onOpenStroke === 'function' ? opts.onOpenStroke : null;
    state.isRoomMode = true;
    state.roomTitle = opts.roomTitle || opts.title || 'Phòng học HSK';
    state.roomSubtitle = opts.roomSubtitle || '';
    state.roomBadge = opts.roomBadge || '';
    state.roomOnClose = typeof opts.onClose === 'function' ? opts.onClose : null;
    state.activeRoadmapStep = null;
    state.requestedSubMode = opts.subMode || '';
    state.requestedDialogueIdx = Number.isInteger(opts.dialogueIdx) ? opts.dialogueIdx : null;
    state.requestedPassageIdx = Number.isInteger(opts.passageIdx) ? opts.passageIdx : null;
    state.requestedDrillIdx = Number.isInteger(opts.drillIdx) ? opts.drillIdx : null;
    state.practiceWordChars = null;
    state.returnFromStrokeTab = null;
    state.pyShowAllGrid = false;
    state.quizScore = 0;
    state.quizTarget = null;

    const dlg = ensureDialogElement();
    const allowed = ['strokes', 'pinyin', 'vocab', 'grammar', 'srs', 'placement', 'exam'];
    if (opts.tab && allowed.includes(opts.tab)) state.activeTab = opts.tab;
    if (opts.level) {
      const lv = Math.max(1, Math.min(7, Number(opts.level) || 1));
      state.charLevel = lv;
      state.requestedLevel = lv;
    } else {
      state.requestedLevel = 0;
    }
    if (opts.char) {
      state.currentChar = opts.char;
    } else if (Array.isArray(state.embeddedStrokeSlice) && state.activeTab === 'strokes') {
      const chars = await ensureCharsData();
      const mastered = loadMasteredMap();
      const sliceChars = chars.filter(c => c.lv === state.charLevel).slice(state.embeddedStrokeSlice[0], state.embeddedStrokeSlice[1]);
      const firstUn = sliceChars.find(c => !mastered[c.c]) || sliceChars[0];
      if (firstUn) state.currentChar = firstUn.c;
    }
    state.completedStrokes = 0;
    state.strokeMistakes = 0;
    state.currentStrokeWrongStreak = 0;
    stopStrokeAnimation();

    document.body.classList.add('in-workstation-mode');
    if (!dlg.open) dlg.showModal();
    await renderActiveTab();
  }

  async function open(opts = {}) {
    state.embeddedTarget = null;
    state.embeddedHideChrome = false;
    state.embeddedCleanTopic = false;
    state.embeddedStrokeSlice = null;
    state.embeddedTopicFilter = null;
    state.embeddedMockLevel = '';
    state.embeddedMockSet = 1;
    state.embeddedOnOpenStroke = null;
    state.isRoomMode = false;
    state.roomTitle = '';
    state.roomSubtitle = '';
    state.roomBadge = '';
    state.roomOnClose = null;
    state.requestedPassageIdx = null;
    state.requestedDrillIdx = null;
    const dlg = ensureDialogElement();
    const allowed = ['strokes', 'pinyin', 'vocab', 'grammar', 'srs', 'placement', 'exam'];
    if (opts.tab && allowed.includes(opts.tab)) state.activeTab = opts.tab;
    state.activeRoadmapStep = opts.roadmapStep || null;
    state.requestedSubMode = opts.subMode || '';
    state.requestedDialogueIdx = Number.isInteger(opts.dialogueIdx) ? opts.dialogueIdx : null;
    state.practiceWordChars = null;
    state.returnFromStrokeTab = null;
    state.pyShowAllGrid = false;
    state.quizScore = 0;
    state.quizTarget = null;
    if (opts.level) {
      const lv = Math.max(1, Math.min(7, Number(opts.level) || 1));
      state.charLevel = lv;
      state.requestedLevel = lv;
    } else {
      state.requestedLevel = 0;
    }
    if (opts.char) state.currentChar = opts.char;
    else if (state.activeRoadmapStep && state.activeRoadmapStep.action === 'strokes' && Array.isArray(state.activeRoadmapStep.slice)) {
      const chars = await ensureCharsData();
      const mastered = loadMasteredMap();
      const [sA, sB] = state.activeRoadmapStep.slice;
      const sliceChars = chars.filter(c => c.lv === state.charLevel).slice(sA, sB);
      const firstUn = sliceChars.find(c => !mastered[c.c]) || sliceChars[0];
      if (firstUn) state.currentChar = firstUn.c;
    }
    state.completedStrokes = 0;
    state.strokeMistakes = 0;
    state.currentStrokeWrongStreak = 0;

    document.body.classList.add('in-workstation-mode');
    if (!dlg.open) dlg.showModal();
    await renderActiveTab();
  }

  return {
    open,
    openRoom,
    renderInline,
    switchTab,
    selectChar,
    gradeStroke,
    fontMedianToSvg,
    resamplePolyline,
    polylineLength,
    detectAllSyllableFiles,
    HskSpeechScorer
  };
});
