(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  if (root && typeof root === 'object') {
    root.HskVocabGrammarStudio = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const PAGE_SIZE = 24;
  const DEFAULT_TELEMETRY = () => ({
    activeLevel: 1,
    placementLevel: 0,
    learnedWords: [],
    completedGrammar: [],
    masteredStrokes: {},
    srsDeck: {},
    mockScores: {}
  });

  const localState = {
    vocabLevel: 1,
    vocabFilter: 'all', // 'all' | 'unlearned' | '2025' | 'audio'
    vocabQuery: '',
    vocabPage: 1,
    graphChar: '',
    grammarLevel: 0, // 0 = all
    grammarQuery: '',
    grammarLookupToken: null,
    grammarFocusIdx: 0,
    grammarShowAll: false,
    grammarListOpen: false,
    grammarFocusKey: '',
    grammarBilingual: true,
    grammarBilingualManual: false,
    grammarQuizStepId: '',
    grammarQuizRound: 0,
    grammarQuizIdx: 0,
    grammarQuizMode: 'blank',
    grammarQuizCache: {},
    grammarQuizQs: [],
    lowerItemsByLevel: {},
    vocabQuizRound: 0,
    srsRevealed: false,
    srsShowPinyin: true,
    vocabByTier: {},
    hsk1Examples: null,
    examplesByLevel: {},
    grammarList: null,
    trieInstance: null,
    fsrs: null,
    vocabQuizStepId: '',
    vocabQuizQs: [],
    vocabFlashIdx: 0,
    vocabFlipped: false,
    vocabPhase: 'flash',
    vocabSpeechRate: 1.0,
    vocabListenKey: '',
    vocabListenOpts: [],
    vocabListenPicked: '',
    vocabTypeInput: '',
    vocabTypeResult: null,
    vocabBuildIdx: 0,
    vocabBuildPicked: [],
    vocabBuildChecked: null,
    vocabShadowUrl: '',
    vocabShadowStatus: '',
    vocabShadowResult: null,
    vocabRecording: false,
    vocabRecorder: null,
    vocabRecordTimer: null,
    gramShadowNo: 0,
    gramShadowUrl: '',
    gramShadowStatus: '',
    gramShadowResult: null,
    gramRecording: false,
    gramRecorder: null,
    gramRecordTimer: null
  };

  function normalizePinyinInput(str) {
    return String(str || '')
      .toLowerCase()
      .replace(/[ǖǘǚǜü]/g, 'u')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z]/g, '');
  }

  function toNumberedPinyin(str) {
    const toneDigits = {
      'ā': 'a1', 'á': 'a2', 'ǎ': 'a3', 'à': 'a4',
      'ē': 'e1', 'é': 'e2', 'ě': 'e3', 'è': 'e4',
      'ī': 'i1', 'í': 'i2', 'ǐ': 'i3', 'ì': 'i4',
      'ō': 'o1', 'ó': 'o2', 'ǒ': 'o3', 'ò': 'o4',
      'ū': 'u1', 'ú': 'u2', 'ǔ': 'u3', 'ù': 'u4',
      'ǖ': 'u1', 'ǘ': 'u2', 'ǚ': 'u3', 'ǜ': 'u4', 'ü': 'u'
    };
    return String(str || '').trim().toLowerCase().split(/[\s'’]+/).filter(Boolean).map(tok => {
      let tone = '';
      let out = '';
      for (const ch of tok) {
        if (toneDigits[ch]) {
          const d = toneDigits[ch];
          out += d[0];
          if (d[1]) tone = d[1];
        } else if (/[a-z]/.test(ch)) {
          out += ch;
        } else if (/[1-5]/.test(ch)) {
          tone = ch;
        }
      }
      return out + (tone === '5' ? '' : tone);
    }).join('');
  }

  function isPinyinInputMatch(userStr, targetStr) {
    const u = String(userStr || '').trim();
    if (!u) return false;
    const hasTone = /[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ1-5]/i.test(u);
    if (hasTone) {
      return toNumberedPinyin(u) === toNumberedPinyin(targetStr);
    }
    return normalizePinyinInput(u) === normalizePinyinInput(targetStr);
  }

  function buildVocabListenOptions(curW, baseItems, allItems) {
    const pool = [...baseItems, ...allItems].filter(x => x && x.s && x.s !== curW.s);
    const seen = new Set([curW.s]);
    const opts = [curW];
    for (const cand of pool) {
      if (seen.has(cand.s)) continue;
      seen.add(cand.s);
      opts.push(cand);
      if (opts.length >= 4) break;
    }
    for (let i = opts.length - 1; i > 0; i--) {
      const j = (curW.s.charCodeAt(0) + i * 3) % (i + 1);
      [opts[i], opts[j]] = [opts[j], opts[i]];
    }
    return opts;
  }

  let _missSeqToken = 0;

  function bindMissCharAudio(body, ctx, seg) {
    if (!body || !ctx || typeof ctx.playCharAudio !== 'function') return;
    body.querySelectorAll('[data-play-miss-char]').forEach(btn => {
      btn.addEventListener('click', ev => {
        ev.stopPropagation();
        _missSeqToken += 1;
        const ch = btn.getAttribute('data-play-miss-char') || '';
        const g = glossWord(ch, seg);
        ctx.playCharAudio({ s: ch, p: g.p || '' }, { rate: localState.vocabSpeechRate || 1.0 });
      });
    });
    body.querySelectorAll('[data-play-miss-seq]').forEach(btn => {
      btn.addEventListener('click', async ev => {
        ev.stopPropagation();
        const chars = (btn.getAttribute('data-play-miss-seq') || '').split(',').filter(Boolean);
        const myToken = ++_missSeqToken;
        for (const ch of chars) {
          if (_missSeqToken !== myToken) break;
          const g = glossWord(ch, seg);
          await new Promise(resolve => ctx.playCharAudio({ s: ch, p: g.p || '' }, { rate: localState.vocabSpeechRate || 1.0, onDone: resolve }));
          if (_missSeqToken !== myToken) break;
          await new Promise(r => setTimeout(r, 150));
        }
      });
    });
  }

  async function ensureHskSpeechScorer() {
    if (typeof window === 'undefined') return null;
    if (window.HskSpeechScorer && typeof window.HskSpeechScorer.scoreAudioBlob === 'function') return window.HskSpeechScorer;
    const loader = (typeof LazyAssetLoader !== 'undefined') ? LazyAssetLoader : window.LazyAssetLoader;
    if (loader && typeof loader.ensureHskStrokeStudio === 'function') {
      try { await loader.ensureHskStrokeStudio(); } catch (_) {}
    } else if (typeof document !== 'undefined' && !window.HskStrokeStudio) {
      await new Promise(resolve => {
        const s = document.createElement('script');
        s.src = '/js/hsk-stroke-studio.js?v=20261230_vogue_v4';
        s.onload = () => resolve();
        s.onerror = () => resolve();
        document.head.appendChild(s);
      });
    }
    return window.HskSpeechScorer || null;
  }

  async function toggleShadowSession(prefix, onUpdate, targetWord, maxMs = 2000) {
    const recKey = prefix + 'Recording';
    const startKey = prefix + 'Starting';
    const rdrKey = prefix + 'Recorder';
    const tmrKey = prefix + 'RecordTimer';
    const urlKey = prefix + 'ShadowUrl';
    const stKey = prefix + 'ShadowStatus';
    const resKey = prefix + 'ShadowResult';

    if (localState[recKey] && localState[rdrKey]) {
      try { localState[rdrKey].stop(); } catch (_) {}
      return;
    }
    if (localState[startKey]) return;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === 'undefined') {
      localState[stKey] = 'Trình duyệt không hỗ trợ ghi âm.';
      localState[resKey] = null;
      onUpdate();
      return;
    }
    localState[startKey] = true;
    const preScorer = (typeof window !== 'undefined') ? window.HskSpeechScorer : null;
    if (preScorer && typeof preScorer.stopExclusivePlayback === 'function') {
      preScorer.stopExclusivePlayback();
    } else if (typeof window !== 'undefined' && window.speechSynthesis) {
      try { window.speechSynthesis.cancel(); } catch (_) {}
    }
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
        } catch (_) { sr = null; }
      }
      localState[rdrKey] = rec;
      localState[recKey] = true;
      localState[startKey] = false;
      localState[resKey] = null;
      localState[stKey] = `🔴 Đang thu ${Math.round(maxMs / 100) / 10} giây... Hãy đọc to mẫu câu!`;
      onUpdate();
      rec.ondataavailable = ev => { if (ev.data && ev.data.size > 0) chunks.push(ev.data); };
      rec.onstop = async () => {
        stream.getTracks().forEach(t => t.stop());
        clearTimeout(localState[tmrKey]);
        localState[recKey] = false;
        localState[rdrKey] = null;
        if (chunks.length) {
          if (localState[urlKey]) { try { URL.revokeObjectURL(localState[urlKey]); } catch (_) {} }
          const blob = new Blob(chunks, { type: rec.mimeType || 'audio/webm' });
          localState[urlKey] = URL.createObjectURL(blob);
          const scorer = await ensureHskSpeechScorer();
          const finalRec = (scorer && typeof scorer.stopSpeechRecAndWait === 'function')
            ? await scorer.stopSpeechRecAndWait(sr, () => recognizedText, 450)
            : (() => { if (sr) { try { sr.stop(); } catch (_) {} } return recognizedText; })();
          if (scorer && typeof scorer.scoreAudioBlob === 'function') {
            localState[stKey] = '⏳ Đang chấm điểm phát âm...';
            onUpdate();
            const scored = await scorer.scoreAudioBlob(blob, {
              targetPinyin: (targetWord && targetWord.p) || '',
              targetZh: (targetWord && targetWord.s) || '',
              recognized: finalRec,
              onAsrProgress: (pct) => {
                localState[stKey] = `⏳ Đang tải AI nghe chuẩn Whisper (${pct}%)...`;
                onUpdate();
              }
            });
            localState[resKey] = scored;
            localState[stKey] = `✅ Đã thu xong · Điểm phát âm: ${scored.score}/100 (${scored.label})`;
          } else {
            localState[stKey] = '✅ Đã thu xong — đang phát lại giọng bạn!';
          }
          onUpdate();
          if (scorer && typeof scorer.playExclusiveUrl === 'function') {
            scorer.playExclusiveUrl(localState[urlKey]);
          } else {
            try { new Audio(localState[urlKey]).play().catch(() => {}); } catch (_) {}
          }
        } else {
          if (sr) { try { sr.stop(); } catch (_) {} }
          localState[stKey] = 'Không thu được âm thanh.';
          onUpdate();
        }
      };
      rec.start();
      localState[tmrKey] = setTimeout(() => { if (rec.state !== 'inactive') rec.stop(); }, maxMs);
    } catch (_) {
      localState[startKey] = false;
      localState[recKey] = false;
      localState[stKey] = '⚠️ Chưa được cấp quyền Micro trên trình duyệt.';
      localState[resKey] = null;
      onUpdate();
    }
  }

  function toggleVocabShadow(onUpdate, targetWord) {
    return toggleShadowSession('vocab', onUpdate, targetWord, 2000);
  }

  function resetShadowState(prefix, revoke = true) {
    const recKey = prefix + 'Recording';
    const startKey = prefix + 'Starting';
    const rdrKey = prefix + 'Recorder';
    const tmrKey = prefix + 'RecordTimer';
    const urlKey = prefix + 'ShadowUrl';
    const stKey = prefix + 'ShadowStatus';
    const resKey = prefix + 'ShadowResult';
    clearTimeout(localState[tmrKey]);
    localState[startKey] = false;
    if (localState[recKey] && localState[rdrKey] && localState[rdrKey].state !== 'inactive') {
      try { localState[rdrKey].stop(); } catch (_) {}
    }
    localState[recKey] = false;
    localState[rdrKey] = null;
    if (revoke && localState[urlKey]) {
      try { URL.revokeObjectURL(localState[urlKey]); } catch (_) {}
      localState[urlKey] = '';
    }
    localState[stKey] = '';
    localState[resKey] = null;
  }

  if (typeof window !== 'undefined') {
    window.addEventListener('hsk-studio-closed', () => {
      resetShadowState('vocab', true);
      resetShadowState('gram', true);
      localState.grammarListOpen = false;
      localState.grammarQuizIdx = 0;
      _missSeqToken += 1;
    });
  }

  function buildVocabSliceQuiz(pool, roundOffset = 0) {
    const clean = (pool || []).filter(w => w && w.s && (w.vi || w.en));
    if (clean.length < 4) return [];
    const qs = [];
    const pickCount = Math.min(4, clean.length);
    const step = Math.max(1, Math.floor(clean.length / pickCount));
    for (let i = 0; i < pickCount; i++) {
      const targetIdx = (i * step + roundOffset * 2) % clean.length;
      const target = clean[targetIdx];
      const meaning = s => String(s.vi || s.en || '').split(';')[0].trim();
      const targetM = meaning(target);
      const distractors = [];
      const seenM = new Set([targetM]);
      for (let off = 0; off < clean.length && distractors.length < 3; off++) {
        const cand = clean[(targetIdx + 1 + i * 2 + off) % clean.length];
        const m = meaning(cand);
        if (cand.s !== target.s && m && !seenM.has(m)) {
          seenM.add(m);
          distractors.push(cand);
        }
      }
      if (distractors.length < 3) continue;
      const opts = [targetM, ...distractors.map(meaning)].sort((a, b) => a.localeCompare(b));
      qs.push({ s: target.s, p: target.p || '', ans: targetM, opts, picked: null });
    }
    return qs;
  }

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
    const base = DEFAULT_TELEMETRY();
    try {
      const raw = localStorage.getItem(scopedHskKey());
      const parsed = raw ? JSON.parse(raw) : {};
      const legacyStrokes = JSON.parse(localStorage.getItem('hsk_stroke_mastered_v1') || '{}');
      return {
        ...base,
        ...parsed,
        learnedWords: Array.isArray(parsed.learnedWords) ? parsed.learnedWords : [],
        completedGrammar: Array.isArray(parsed.completedGrammar) ? parsed.completedGrammar : [],
        masteredStrokes: { ...legacyStrokes, ...(parsed.masteredStrokes || {}) },
        srsDeck: (parsed.srsDeck && typeof parsed.srsDeck === 'object') ? parsed.srsDeck : {}
      };
    } catch (_) {
      return base;
    }
  }

  function saveTelemetry(next, xpGain = 0) {
    try {
      localStorage.setItem(scopedHskKey(), JSON.stringify(next));
      if (next.masteredStrokes) {
        localStorage.setItem('hsk_stroke_mastered_v1', JSON.stringify(next.masteredStrokes));
      }
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('hsk-telemetry-updated', { detail: next }));
        if (window.AuthSyncManager && typeof window.AuthSyncManager.saveUserData === 'function') {
          const patch = xpGain > 0 && window.state
            ? { stats: { xp: Number(window.state.xp || 0) + xpGain } }
            : {};
          window.AuthSyncManager.saveUserData(patch);
        }
      }
    } catch (_) {}
  }

  function getFsrsEngine() {
    if (localState.fsrs) return localState.fsrs;
    if (typeof window !== 'undefined' && typeof window.FSRS5Engine === 'function') {
      localState.fsrs = new window.FSRS5Engine();
      return localState.fsrs;
    }
    return null;
  }

  /**
   * Schedule next SRS review using FSRS5Engine when available, falling back to 1-3-7 intervals.
   */
  function scheduleHskCard(existingCard, wordObj, grade) {
    const now = Date.now();
    const g = Math.min(4, Math.max(1, Number(grade) || 3));
    const eng = getFsrsEngine();
    if (eng && typeof eng.reviewCard === 'function' && typeof eng.initCard === 'function') {
      const seed = existingCard && existingCard.stability
        ? existingCard
        : eng.initCard(wordObj.id || wordObj.s, g);
      const next = existingCard && existingCard.stability
        ? eng.reviewCard(seed, g)
        : seed;
      const intervalDays = Math.max(1, Number(next.interval || next.scheduledDays || (g === 1 ? 1 : g === 2 ? 2 : g === 3 ? 4 : 7)));
      return {
        cardId: wordObj.id || wordObj.s,
        s: wordObj.s,
        t: wordObj.t || '',
        p: wordObj.p || '',
        hv: wordObj.hv || '',
        vi: wordObj.vi || wordObj.en || '',
        lv: wordObj.lv || 1,
        audio: wordObj.audio || '',
        difficulty: Number(next.difficulty || 5),
        stability: Number(next.stability || intervalDays),
        reps: Number(next.reps || (existingCard ? (existingCard.reps || 0) + 1 : 1)),
        lapses: Number(next.lapses || 0),
        interval: intervalDays,
        lastReview: now,
        nextReview: g === 1 ? (now + 10 * 60 * 1000) : (now + intervalDays * 86400 * 1000)
      };
    }

    const fallbackDays = g === 1 ? 1 : (g === 2 ? 3 : (g === 3 ? 5 : 7));
    return {
      cardId: wordObj.id || wordObj.s,
      s: wordObj.s,
      t: wordObj.t || '',
      p: wordObj.p || '',
      hv: wordObj.hv || '',
      vi: wordObj.vi || wordObj.en || '',
      lv: wordObj.lv || 1,
      audio: wordObj.audio || '',
      difficulty: 5,
      stability: fallbackDays,
      reps: existingCard ? (existingCard.reps || 0) + 1 : 1,
      lapses: g === 1 ? ((existingCard && existingCard.lapses) || 0) + 1 : ((existingCard && existingCard.lapses) || 0),
      interval: fallbackDays,
      lastReview: now,
      nextReview: g === 1 ? (now + 10 * 60 * 1000) : (now + fallbackDays * 86400 * 1000)
    };
  }

  async function fetchJson(url) {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  }

  async function ensureVocabTier(lv) {
    const tierKey = Number(lv) >= 7 ? 'h7_9' : `h${Math.max(1, Number(lv) || 1)}`;
    if (!localState.vocabByTier[tierKey]) {
      localState.vocabByTier[tierKey] = await fetchJson(`/data/hsk/vocab_${tierKey}.json`);
    }
    return localState.vocabByTier[tierKey];
  }

  async function ensureExamplesForLevel(lv) {
    const n = Math.max(1, Number(lv) || 1);
    const cacheKey = n >= 7 ? '7_9' : String(n);
    if (localState.examplesByLevel[cacheKey]) return localState.examplesByLevel[cacheKey];
    try {
      localState.examplesByLevel[cacheKey] = await fetchJson(`/data/hsk/hsk${cacheKey}_examples.json`);
      if (n === 1) localState.hsk1Examples = localState.examplesByLevel['1'];
    } catch (_) {
      localState.examplesByLevel[cacheKey] = {};
    }
    return localState.examplesByLevel[cacheKey];
  }

  async function ensureHsk1Examples() {
    return ensureExamplesForLevel(1);
  }

  function buildAllowedHanziSet(items, step, learnedWords, lowerItems) {
    const set = new Set();
    const addWord = w => {
      const str = typeof w === 'string' ? w : (w && w.s);
      if (!str) return;
      Array.from(str).forEach(ch => { if (/[\u4e00-\u9fff]/.test(ch)) set.add(ch); });
    };
    (lowerItems || []).forEach(addWord);
    if (step && Array.isArray(step.slice) && Array.isArray(items)) {
      items.slice(0, step.slice[1]).forEach(addWord);
    } else if (step && Array.isArray(step.customItems)) {
      step.customItems.forEach(addWord);
    } else if (Array.isArray(items)) {
      items.forEach(addWord);
    }
    (learnedWords || []).forEach(addWord);
    return set;
  }

  function countUnknownHanzi(zh, allowedChars) {
    if (!allowedChars || !allowedChars.size) return 0;
    let unknown = 0;
    const seen = new Set();
    for (const ch of Array.from(String(zh || ''))) {
      if (/[\u4e00-\u9fff]/.test(ch) && !allowedChars.has(ch) && !seen.has(ch)) {
        seen.add(ch);
        unknown++;
      }
    }
    return unknown;
  }

  function buildLessonSentenceDrills(baseItems, exMap, flowPlan, allowedChars) {
    const pool = [];
    const seenZh = new Set();
    const knownWords = new Set([...(baseItems || []).map(w => w.s), ...Object.keys(exMap || {})]);
    const splitTiles = zh => {
      const clean = String(zh || '').replace(/[。！？，,!?.、；;：:]/g, '');
      const chars = Array.from(clean);
      const out = [];
      let i = 0;
      while (i < chars.length) {
        let hit = '';
        for (let len = Math.min(4, chars.length - i); len >= 2; len--) {
          const sub = chars.slice(i, i + len).join('');
          if (knownWords.has(sub)) { hit = sub; break; }
        }
        if (hit) { out.push(hit); i += hit.length; }
        else { out.push(chars[i]); i += 1; }
      }
      return out;
    };
    const pushItem = (ex, isAnchor, matchedWords) => {
      if (!ex || !ex.zh || seenZh.has(ex.zh)) return;
      if (allowedChars && countUnknownHanzi(ex.zh, allowedChars) > 0) return;
      seenZh.add(ex.zh);
      const tiles = splitTiles(ex.zh);
      if (tiles.length < 2) return;
      const shuffled = tiles.map((t, idx) => ({ t, idx }));
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = (ex.zh.charCodeAt(0) + i * 5) % (i + 1);
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      pool.push({
        zh: ex.zh,
        clean: tiles.join(''),
        py: ex.py,
        vi: ex.vi,
        tiles,
        shuffled,
        isAnchor: !!isAnchor,
        matchedWords: Array.isArray(matchedWords) ? matchedWords : []
      });
    };
    if (flowPlan && Array.isArray(flowPlan.anchorSentences)) {
      flowPlan.anchorSentences.forEach(anch => pushItem(anch, true, anch.words));
    }
    (baseItems || []).forEach(w => pushItem(exMap[w.s], false, [w.s]));
    return pool.slice(0, 6);
  }

  function highlightSentenceWords(zh, words) {
    let out = escapeHtml(zh || '');
    const sorted = Array.from(new Set((words || []).filter(Boolean))).sort((a, b) => b.length - a.length);
    sorted.forEach(w => {
      const escW = escapeHtml(w);
      if (!escW) return;
      out = out.split(escW).join(`<mark style="background:#FEE2E2;color:#991B1B;padding:0 3px;border-radius:4px;font-weight:900">${escW}</mark>`);
    });
    return out;
  }

  function organizeLessonBySentenceFlow(rawItems, exMap, allowedChars) {
    const list = Array.isArray(rawItems) ? rawItems.slice() : [];
    if (list.length <= 1) return { orderedItems: list, anchorSentences: [], flowWords: new Set() };
    const candidates = [];
    const seenZh = new Set();
    const pushCandidate = ex => {
      if (!ex || !ex.zh || seenZh.has(ex.zh)) return;
      seenZh.add(ex.zh);
      const hits = [];
      list.forEach(w => {
        if (!w || !w.s) return;
        const pos = ex.zh.indexOf(w.s);
        if (pos >= 0) hits.push({ word: w, pos });
      });
      if (hits.length > 0) {
        hits.sort((a, b) => a.pos - b.pos || b.word.s.length - a.word.s.length);
        const unknownCount = countUnknownHanzi(ex.zh, allowedChars);
        candidates.push({ ex, hits, unknownCount });
      }
    };
    list.forEach(w => { if (w && w.s && exMap && exMap[w.s]) pushCandidate(exMap[w.s]); });
    Object.values(exMap || {}).forEach(pushCandidate);
    candidates.sort((a, b) => (a.unknownCount - b.unknownCount) || (b.hits.length - a.hits.length) || (a.ex.zh.length - b.ex.zh.length));

    const anchorSentences = [];
    const covered = new Set();
    const ordered = [];
    const pickedKeys = new Set();

    for (const c of candidates) {
      if (anchorSentences.length >= 2) break;
      const newHits = c.hits.filter(h => !covered.has(h.word.s));
      if (anchorSentences.length === 0 || (newHits.length > 0 && (c.hits.length >= 2 || newHits.length >= 2))) {
        anchorSentences.push({
          zh: c.ex.zh,
          py: c.ex.py || '',
          vi: c.ex.vi || '',
          words: c.hits.map(h => h.word.s),
          unknownCount: c.unknownCount
        });
        c.hits.forEach(h => {
          covered.add(h.word.s);
          if (!pickedKeys.has(h.word.s)) {
            pickedKeys.add(h.word.s);
            ordered.push(h.word);
          }
        });
      }
    }

    const posRank = posStr => {
      const p = String(posStr || '').toLowerCase();
      if (p.includes('pron')) return 1;
      if (p.includes('time') || p.includes('num')) return 2;
      if (p.includes('adv') || p.includes('prep') || p.includes('conj')) return 3;
      if (p.includes('v')) return 4;
      if (p.includes('adj') || p.includes('a')) return 5;
      if (p.includes('n') || p.includes('meas')) return 6;
      return 7;
    };
    const rest = list
      .filter(w => !pickedKeys.has(w.s))
      .map((w, idx) => ({ w, idx, rank: posRank(w.pos) }))
      .sort((a, b) => a.rank - b.rank || a.idx - b.idx)
      .map(x => x.w);

    return {
      orderedItems: ordered.concat(rest),
      anchorSentences,
      flowWords: covered
    };
  }

  async function ensureGrammarAndSegmenter() {
    if (!localState.grammarList) {
      localState.grammarList = await fetchJson('/data/hsk/grammar_h1_9.json');
    }
    if (!localState.trieInstance) {
      if (typeof window !== 'undefined' && !window.HskSegmenter && window.DocumentToolkit && typeof window.DocumentToolkit.loadScript === 'function') {
        await window.DocumentToolkit.loadScript('/js/hsk-segmenter.js?v=20261206_hsk_h3');
      }
      if (typeof window !== 'undefined' && window.HskSegmenter) {
        const dictMap = await fetchJson('/data/hsk/dict_zh_vi.json');
        localState.trieInstance = window.HskSegmenter.createFromDictionary(dictMap);
      }
    }
    return { grammar: localState.grammarList, seg: localState.trieInstance };
  }

  function findRelatedWords(targetChar) {
    const matches = [];
    Object.keys(localState.vocabByTier).forEach(k => {
      const list = localState.vocabByTier[k] || [];
      for (let i = 0; i < list.length && matches.length < 24; i++) {
        if (list[i].s && list[i].s.includes(targetChar)) {
          matches.push(list[i]);
        }
      }
    });
    return matches;
  }

  // =========================================================================
  // TAB: VOCABULARY & CHARACTER WORD-GRAPH
  // =========================================================================

  async function renderVocabTab(body, ctx) {
    const [items, exMap] = await Promise.all([ensureVocabTier(localState.vocabLevel), ensureExamplesForLevel(localState.vocabLevel)]);
    const tel = loadTelemetry();
    const learnedSet = new Set(tel.learnedWords || []);
    const q = localState.vocabQuery.trim().toLowerCase();
    const step = ctx && ctx.roadmapStep && (Array.isArray(ctx.roadmapStep.customItems) || Array.isArray(ctx.roadmapStep.slice)) ? ctx.roadmapStep : null;
    const topicFilter = !step && ctx && ctx.topicFilter && Array.isArray(ctx.topicFilter.slice) ? ctx.topicFilter : null;
    const cleanTopic = Boolean(ctx && ctx.cleanTopicMode);
    const rawSliceItems = !q && step
      ? (Array.isArray(step.customItems) ? step.customItems : items.slice(step.slice[0], step.slice[1]))
      : (topicFilter ? items.slice(topicFilter.slice[0], topicFilter.slice[1]) : items);
    let lowerItems = [];
    const curLvNum = Number(localState.vocabLevel) || 1;
    if (!q && step && curLvNum > 1) {
      if (!localState.lowerItemsByLevel[curLvNum]) {
        const maxLower = Math.min(6, curLvNum - 1);
        const lowerLists = await Promise.all(
          Array.from({ length: maxLower }, (_, idx) => ensureVocabTier(idx + 1).catch(() => []))
        );
        localState.lowerItemsByLevel[curLvNum] = lowerLists.flat();
      }
      lowerItems = localState.lowerItemsByLevel[curLvNum];
    }
    const allowedChars = !q && step ? buildAllowedHanziSet(items, step, tel.learnedWords, lowerItems) : null;
    const flowPlan = !q && step
      ? organizeLessonBySentenceFlow(rawSliceItems, exMap, allowedChars)
      : { orderedItems: rawSliceItems, anchorSentences: [], flowWords: new Set() };
    const baseItems = flowPlan.orderedItems;

    if (step) {
      if (localState.vocabQuizStepId !== step.id) {
        localState.vocabQuizStepId = step.id;
        localState.vocabQuizRound = 0;
        localState.vocabQuizQs = buildVocabSliceQuiz(baseItems, 0);
        localState.vocabFlashIdx = 0;
        localState.vocabFlipped = false;
        localState.vocabPhase = 'flash';
        localState.vocabListenKey = '';
        localState.vocabListenPicked = '';
        localState.vocabTypeInput = '';
        localState.vocabTypeResult = null;
        localState.vocabBuildIdx = 0;
        localState.vocabBuildPicked = [];
        localState.vocabBuildChecked = null;
        resetShadowState('vocab', true);
      }
    } else {
      localState.vocabQuizStepId = '';
      localState.vocabQuizQs = [];
    }

    if (step && !q && baseItems.length) {
      const safeIdx = Math.max(0, Math.min(baseItems.length - 1, localState.vocabFlashIdx || 0));
      localState.vocabFlashIdx = safeIdx;
      const curW = baseItems[safeIdx];
      const exSent = exMap && exMap[curW.s] ? exMap[curW.s] : null;
      const buildDrills = buildLessonSentenceDrills(baseItems, exMap, flowPlan, allowedChars);
      const safeBuildIdx = buildDrills.length ? Math.max(0, Math.min(buildDrills.length - 1, localState.vocabBuildIdx || 0)) : 0;
      const curDrill = buildDrills[safeBuildIdx] || null;
      const curChars = Array.from(curW.s).filter(ch => /[\u4e00-\u9fff]/.test(ch));
      const isCurLearned = learnedSet.has(curW.s);
      const learnedInSlice = baseItems.filter(w => learnedSet.has(w.s)).length;
      if (localState.vocabListenKey !== curW.s) {
        localState.vocabListenKey = curW.s;
        localState.vocabListenOpts = buildVocabListenOptions(curW, baseItems, items);
        localState.vocabListenPicked = '';
        localState.vocabTypeInput = '';
        localState.vocabTypeResult = null;
        localState.vocabBuildIdx = 0;
        localState.vocabBuildPicked = [];
        localState.vocabBuildChecked = null;
        resetShadowState('vocab', true);
      }

      const modeBarHtml = `
        <div id="hskVocabModeBar" class="hsk-paper-card px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 mb-3">
          <div class="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Chế độ luyện từ vựng">
            ${[
              ['flash', '🃏 Lật thẻ 3D'],
              ['build', '🧩 Ghép câu'],
              ['listen', '🎧 Nghe chọn chữ'],
              ['type', '⌨️ Gõ Pinyin'],
              ['quiz', `🎯 Quiz (${localState.vocabQuizQs.length})`]
            ].map(([ph, lb]) => `
              <button type="button" data-vocab-phase="${ph}" class="px-2.5 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer transition ${localState.vocabPhase === ph ? 'hsk-btn-son' : 'hsk-btn-paper'}">${lb}</button>
            `).join('')}
          </div>
          <button type="button" id="hskVocabRateBtn" class="hsk-btn-paper px-2.5 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer" title="Đổi tốc độ đọc">${localState.vocabSpeechRate < 1 ? '🐢 Chậm 0.75x' : '🐇 Chuẩn 1.0x'}</button>
        </div>
      `;

      if (localState.vocabPhase === 'quiz' && localState.vocabQuizQs.length) {
        body.innerHTML = `
          <div class="max-w-4xl mx-auto">
          ${modeBarHtml}
          <div id="hskVocabMiniQuiz" class="hsk-paper-card p-5 space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="hsk-stage-pill px-3 py-1 rounded-full text-xs font-extrabold">🎯 Kiểm tra Nhanh (${localState.vocabQuizQs.filter(qq => qq.picked === qq.ans).length}/${localState.vocabQuizQs.length} đúng)</span>
              <div class="flex items-center gap-2">
                <button type="button" id="hskVocabRedoQuizBtn" class="hsk-btn-son px-3 py-1.5 rounded-xl text-xs font-extrabold cursor-pointer">🔄 Đổi câu Quiz</button>
                <button type="button" id="hskBackFlashBtn" class="hsk-btn-paper px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer">← Xem lại ${baseItems.length} thẻ từ</button>
              </div>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
              ${localState.vocabQuizQs.map((qq, qi) => `
                <div class="hsk-sub-card p-3.5 space-y-2">
                  <div class="text-xs font-extrabold">${qi + 1}. <span class="text-lg">${escapeHtml(qq.s)}</span> <span style="color:#A62B21">(${escapeHtml(qq.p)})</span></div>
                  <div class="grid grid-cols-2 gap-1.5">
                    ${qq.opts.map(opt => {
                      let cls = 'hsk-sub-card';
                      if (qq.picked) {
                        if (opt === qq.ans) cls = 'bg-emerald-600 text-white border-emerald-600';
                        else if (opt === qq.picked) cls = 'hsk-btn-son border-transparent';
                      }
                      return `<button type="button" data-vquiz-i="${qi}" data-vquiz-opt="${escapeHtml(opt)}" class="px-2.5 py-1.5 rounded-lg border text-[11.5px] font-bold text-left truncate cursor-pointer ${cls}">${escapeHtml(opt)}</button>`;
                    }).join('')}
                  </div>
                  ${qq.picked ? `
                    <div class="flex items-center justify-between gap-2 pt-1 text-[11px] font-bold ${qq.picked === qq.ans ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-700 dark:text-rose-300'}">
                      <span>${qq.picked === qq.ans ? `✓ Chuẩn xác: ${escapeHtml(qq.ans)}` : `✗ Đáp án đúng: ${escapeHtml(qq.ans)}`}</span>
                      <button type="button" data-play-word="${escapeHtml(qq.s)}" class="px-2 py-0.5 rounded bg-amber-100 dark:bg-slate-800 text-amber-900 dark:text-amber-300 cursor-pointer shrink-0">🔊 Nghe lại</button>
                    </div>
                  ` : ''}
                </div>
              `).join('')}
            </div>
          </div>
          </div>
        `;
      } else {
        const mainStageHtml = localState.vocabPhase === 'listen' ? `
          <section id="hskVocabListenStage" class="hsk-flash-card space-y-4 text-center" style="min-height:360px;">
            <div class="flex items-center justify-between text-[11.5px] font-extrabold" style="color:#B47B2B">
              <span>🎧 NGHE ÂM CHỌN ĐÚNG CHỮ HÁN</span>
              <span>${safeIdx + 1} / ${baseItems.length}</span>
            </div>
            <div class="py-2 space-y-2">
              <p class="text-xs font-bold text-slate-600 dark:text-slate-300">Bấm nghe phát âm rồi chọn chữ Hán tương ứng bên dưới:</p>
              <button type="button" data-play-word="${escapeHtml(curW.s)}" class="hsk-btn-son px-5 py-2.5 rounded-xl text-sm font-extrabold cursor-pointer">🔊 Nghe từ này (${localState.vocabSpeechRate < 1 ? '0.75x' : '1.0x'})</button>
              <div class="text-xs font-semibold text-slate-500 dark:text-slate-400">Gợi ý nghĩa: <strong>${escapeHtml(String(curW.vi || curW.en || '').split(';')[0])}</strong></div>
            </div>
            <div class="grid grid-cols-2 gap-2.5 max-w-md mx-auto">
              ${localState.vocabListenOpts.map(opt => {
                const picked = localState.vocabListenPicked === opt.s;
                const isAns = opt.s === curW.s;
                let cls = 'hsk-sub-card';
                if (localState.vocabListenPicked) {
                  if (isAns) cls = 'bg-emerald-600 text-white border-emerald-600';
                  else if (picked) cls = 'hsk-btn-son border-transparent';
                }
                return `
                  <button type="button" data-vlisten-opt="${escapeHtml(opt.s)}" class="p-4 rounded-xl border text-center cursor-pointer transition ${cls}">
                    <span class="block text-3xl font-black leading-tight">${escapeHtml(opt.s)}</span>
                    ${localState.vocabListenPicked ? `<span class="block text-[11px] font-bold mt-1 opacity-90">${escapeHtml(opt.p)}</span>` : ''}
                  </button>
                `;
              }).join('')}
            </div>
            ${localState.vocabListenPicked ? `
              <div class="text-xs font-extrabold ${localState.vocabListenPicked === curW.s ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-300'}">
                ${localState.vocabListenPicked === curW.s ? `✅ Chính xác! ${escapeHtml(curW.s)} (${escapeHtml(curW.p)})` : `❌ Chưa đúng — Đáp án là ${escapeHtml(curW.s)} (${escapeHtml(curW.p)})`}
              </div>
            ` : ''}
          </section>
        ` : localState.vocabPhase === 'build' ? `
          <section id="hskVocabBuildStage" class="hsk-flash-card space-y-4 text-center" style="min-height:360px;">
            <div class="flex items-center justify-between text-[11.5px] font-extrabold" style="color:#B47B2B">
              <span>🧩 GHÉP CÁC TỪ ĐÃ HỌC THÀNH CÂU HOÀN CHỈNH</span>
              <span>${buildDrills.length ? `${safeBuildIdx + 1} / ${buildDrills.length}` : '0/0'}</span>
            </div>
            ${curDrill ? `
              ${curDrill.isAnchor ? `
                <div class="inline-flex flex-wrap items-center justify-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-black" style="background:#FEE2E2;color:#991B1B;border:1px solid #FCA5A5">
                  <span>🧭 CÂU CHỐT MẠCH BÀI</span>
                  ${curDrill.matchedWords.length ? `<span class="opacity-85">· Dùng từ: ${escapeHtml(curDrill.matchedWords.join(' + '))}</span>` : ''}
                </div>
              ` : ''}
              <div class="space-y-2 py-1">
                <div class="text-xs font-bold text-slate-500">Ghép thành câu tiếng Trung cho nghĩa sau:</div>
                <div class="text-base font-black text-slate-900 dark:text-amber-100">“${escapeHtml(curDrill.vi)}”</div>
              </div>
              <div id="hskVBuildAnswerRow" class="hsk-sub-card min-h-[52px] p-2.5 flex flex-wrap items-center justify-center gap-1.5">
                ${localState.vocabBuildPicked.length ? localState.vocabBuildPicked.map((pIdx, pos) => {
                  const tile = curDrill.shuffled.find(x => x.idx === pIdx);
                  return `<button type="button" data-vbuild-rm="${pos}" class="hsk-btn-son px-3 py-1.5 rounded-lg text-sm font-black cursor-pointer">${escapeHtml(tile ? tile.t : '')}</button>`;
                }).join('') : `<span class="text-xs text-slate-400 font-semibold">Bấm các mảnh từ bên dưới để ghép câu...</span>`}
              </div>
              <div class="flex flex-wrap justify-center gap-2 py-1">
                ${curDrill.shuffled.map(item => {
                  const used = localState.vocabBuildPicked.includes(item.idx);
                  return `<button type="button" data-vbuild-add="${item.idx}" ${used ? 'disabled' : ''} class="px-3.5 py-2 rounded-xl border text-sm font-black cursor-pointer transition ${used ? 'opacity-30 hsk-sub-card' : 'hsk-sub-card hover:border-[#A62B21]'}">${escapeHtml(item.t)}</button>`;
                }).join('')}
              </div>
              <div class="flex flex-wrap justify-center gap-2 pt-1">
                <button type="button" id="hskVBuildCheckBtn" class="hsk-btn-son px-4 py-2 rounded-xl text-xs font-extrabold cursor-pointer">✓ Kiểm tra câu</button>
                <button type="button" id="hskVBuildResetBtn" class="hsk-btn-paper px-3 py-2 rounded-xl text-xs font-bold cursor-pointer">↺ Xếp lại</button>
                <button type="button" id="hskVBuildPlayBtn" class="hsk-btn-bronze px-3 py-2 rounded-xl text-xs font-extrabold cursor-pointer">🔊 Nghe câu mẫu</button>
                ${buildDrills.length > 1 ? `<button type="button" id="hskVBuildNextBtn" class="hsk-btn-paper px-3 py-2 rounded-xl text-xs font-bold cursor-pointer">Câu tiếp →</button>` : ''}
                ${localState.vocabQuizQs.length ? `<button type="button" id="hskBuildToQuizBtn" class="hsk-btn-done px-3.5 py-2 rounded-xl text-xs font-extrabold cursor-pointer">🎯 Làm Quiz (${localState.vocabQuizQs.length} câu) →</button>` : ''}
              </div>
              ${localState.vocabBuildChecked ? `
                <div class="text-xs font-extrabold ${localState.vocabBuildChecked === 'ok' ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-300'}">
                  ${localState.vocabBuildChecked === 'ok'
                    ? `✅ Hoàn hảo! ${highlightSentenceWords(curDrill.zh, curDrill.matchedWords)} (${escapeHtml(curDrill.py)})`
                    : `❌ Chưa khớp — Đáp án chuẩn: ${highlightSentenceWords(curDrill.zh, curDrill.matchedWords)} (${escapeHtml(curDrill.py)})`}
                </div>
              ` : ''}
            ` : `<div class="py-8 space-y-3">
                <div class="text-xs font-bold text-slate-600 dark:text-slate-300 max-w-md mx-auto">Các từ bài này là từ nền tảng ban đầu (chưa có đủ từ nối/danh từ đã học để ghép thành câu 100% không dính từ lạ).</div>
                ${localState.vocabQuizQs.length ? `<button type="button" id="hskBuildToQuizBtn" class="hsk-btn-son px-4 py-2 rounded-xl text-xs font-extrabold cursor-pointer">🎯 Làm Quiz chốt bài (${localState.vocabQuizQs.length} câu) →</button>` : ''}
              </div>`}
          </section>
        ` : localState.vocabPhase === 'type' ? `
          <section id="hskVocabTypeStage" class="hsk-flash-card space-y-4 text-center" style="min-height:360px;">
            <div class="flex items-center justify-between text-[11.5px] font-extrabold" style="color:#B47B2B">
              <span>⌨️ GÕ PINYIN NHỚ CHỮ (ACTIVE RECALL)</span>
              <span>${safeIdx + 1} / ${baseItems.length}</span>
            </div>
            <div class="py-2 space-y-1.5">
              <div class="font-black" style="font-size:64px;line-height:1.05">${escapeHtml(curW.s)}</div>
              <div class="text-sm font-bold text-slate-600 dark:text-slate-300">${escapeHtml(String(curW.vi || curW.en || '').split(';')[0])}</div>
            </div>
            <div class="max-w-sm mx-auto flex items-center gap-2">
              <input type="text" id="hskVocabTypeInput" value="${escapeHtml(localState.vocabTypeInput)}" placeholder="Gõ Pinyin (VD: nihao hoặc nǐ hǎo)..." class="flex-1 hsk-sub-card px-3.5 py-2.5 text-sm font-bold outline-none" />
              <button type="button" id="hskVocabTypeCheckBtn" class="hsk-btn-son px-4 py-2.5 rounded-xl text-xs font-extrabold cursor-pointer shrink-0">Kiểm tra</button>
            </div>
            ${localState.vocabTypeResult ? `
              <div class="text-xs font-extrabold ${localState.vocabTypeResult === 'ok' ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-300'}">
                ${localState.vocabTypeResult === 'ok' ? `✅ Chuẩn xác! Pinyin: ${escapeHtml(curW.p)}` : `❌ Chưa khớp — Đáp án đúng: ${escapeHtml(curW.p)}`}
              </div>
              <div>
                <button type="button" data-play-word="${escapeHtml(curW.s)}" class="hsk-btn-paper px-3.5 py-1.5 rounded-xl text-xs font-extrabold cursor-pointer">🔊 Nghe lại từ này</button>
              </div>
            ` : ''}
          </section>
        ` : `
              <div class="hsk-flip-scene">
                <div id="hskFlashFlipCard" class="hsk-flip-inner ${localState.vocabFlipped ? 'is-flipped' : ''}" role="button" tabindex="0" aria-label="Bấm để lật thẻ Flashcard">
                  <!-- MẶT TRƯỚC: CHỮ HÁN LỚN + HOA SEN -->
                  <section class="hsk-flash-card hsk-flip-face text-center flex flex-col justify-between" style="min-height:360px;">
                    <svg class="hsk-corner-orn" style="top:10px;left:10px" viewBox="0 0 28 28"><path d="M2 26V2h24M7 22V7h15M7 14h6v-4" fill="none" stroke="#B47B2B" stroke-width="1.8" stroke-linecap="square"/></svg>
                    <svg class="hsk-corner-orn" style="top:10px;right:10px;transform:scaleX(-1)" viewBox="0 0 28 28"><path d="M2 26V2h24M7 22V7h15M7 14h6v-4" fill="none" stroke="#B47B2B" stroke-width="1.8" stroke-linecap="square"/></svg>
                    <svg class="hsk-corner-orn" style="bottom:10px;left:10px;transform:scaleY(-1)" viewBox="0 0 28 28"><path d="M2 26V2h24M7 22V7h15M7 14h6v-4" fill="none" stroke="#B47B2B" stroke-width="1.8" stroke-linecap="square"/></svg>
                    <svg class="hsk-corner-orn" style="bottom:10px;right:10px;transform:scale(-1,-1)" viewBox="0 0 28 28"><path d="M2 26V2h24M7 22V7h15M7 14h6v-4" fill="none" stroke="#B47B2B" stroke-width="1.8" stroke-linecap="square"/></svg>

                    <div>
                      <div class="flex items-center justify-between px-4 text-[11.5px] font-extrabold" style="color:#B47B2B">
                        <span>🪷 CHỦ ĐỀ: ${escapeHtml((curW.topic || 'TỪ VỰNG CỐT LÕI').toUpperCase())}</span>
                        <span>${safeIdx + 1} / ${baseItems.length}</span>
                      </div>
                      <div class="flex justify-center gap-1.5 my-3.5">
                        ${baseItems.map((bw, bi) => `<span class="hsk-dot ${bi === safeIdx ? 'is-cur' : learnedSet.has(bw.s) ? 'is-done' : ''}"></span>`).join('')}
                      </div>
                    </div>

                    <div class="relative py-4" style="display:flex;align-items:center;justify-content:center;min-height:140px;">
                      <svg class="pointer-events-none" style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:176px;height:176px;opacity:0.12" viewBox="0 0 120 120">
                        <circle cx="60" cy="60" r="54" fill="none" stroke="#B47B2B" stroke-width="1.5" stroke-dasharray="4 3"/>
                        <circle cx="60" cy="60" r="42" fill="none" stroke="#A62B21" stroke-width="1.2"/>
                        <g fill="none" stroke="#B47B2B" stroke-width="1.3">
                          <path d="M60 14 Q70 34 60 54 Q50 34 60 14Z"/><path d="M60 106 Q70 86 60 66 Q50 86 60 106Z"/>
                          <path d="M14 60 Q34 50 54 60 Q34 70 14 60Z"/><path d="M106 60 Q86 50 66 60 Q86 70 106 60Z"/>
                        </g>
                      </svg>
                      <div class="relative font-black" style="font-size:84px;line-height:1.05">${escapeHtml(curW.s)}</div>
                    </div>

                    <div class="space-y-2.5 pb-1">
                      <div class="flex justify-center flex-wrap gap-2">
                        <button type="button" data-play-word="${escapeHtml(curW.s)}" class="hsk-btn-son px-5 py-2.5 rounded-xl text-sm font-extrabold cursor-pointer">🔊 Nghe phát âm</button>
                      </div>
                      <div class="text-sm font-bold" style="color:#766254">🔄 Bấm vào thẻ để lật xem Pinyin &amp; Nghĩa</div>
                    </div>
                  </section>

                  <!-- MẶT SAU: PINYIN + HÁN VIỆT + NGHĨA + HÀNH ĐỘNG -->
                  <section class="hsk-flash-card hsk-flip-face hsk-flip-back text-center flex flex-col justify-between" style="min-height:360px;">
                    <svg class="hsk-corner-orn" style="top:10px;left:10px" viewBox="0 0 28 28"><path d="M2 26V2h24M7 22V7h15M7 14h6v-4" fill="none" stroke="#B47B2B" stroke-width="1.8" stroke-linecap="square"/></svg>
                    <svg class="hsk-corner-orn" style="top:10px;right:10px;transform:scaleX(-1)" viewBox="0 0 28 28"><path d="M2 26V2h24M7 22V7h15M7 14h6v-4" fill="none" stroke="#B47B2B" stroke-width="1.8" stroke-linecap="square"/></svg>
                    <svg class="hsk-corner-orn" style="bottom:10px;left:10px;transform:scaleY(-1)" viewBox="0 0 28 28"><path d="M2 26V2h24M7 22V7h15M7 14h6v-4" fill="none" stroke="#B47B2B" stroke-width="1.8" stroke-linecap="square"/></svg>
                    <svg class="hsk-corner-orn" style="bottom:10px;right:10px;transform:scale(-1,-1)" viewBox="0 0 28 28"><path d="M2 26V2h24M7 22V7h15M7 14h6v-4" fill="none" stroke="#B47B2B" stroke-width="1.8" stroke-linecap="square"/></svg>

                    <div class="flex items-center justify-between px-4 text-[11.5px] font-extrabold" style="color:#B47B2B">
                      <span>🪷 MẶT SAU · GIẢI NGHĨA</span>
                      <span>${safeIdx + 1} / ${baseItems.length}</span>
                    </div>

                    <div class="py-3 space-y-2">
                      <div class="font-black" style="font-size:48px;line-height:1.1">${escapeHtml(curW.s)}</div>
                      <div class="text-2xl font-extrabold" style="color:#A62B21">${escapeHtml(curW.p)}</div>
                      ${curW.hv ? `<span class="inline-block px-3 py-1 rounded-full text-xs font-extrabold" style="background:#EFE0C8;border:1px solid #DFC49B;color:#2C221E">Hán Việt: ${escapeHtml(curW.hv.toUpperCase())}</span>` : ''}
                      <div class="text-base sm:text-lg font-bold pt-2 leading-snug max-w-lg mx-auto">${escapeHtml(curW.vi || curW.en || '')}</div>
                      ${exSent ? `
                        <div id="hskFlashExampleBox" class="mt-2.5 mx-auto max-w-md rounded-xl p-2.5 text-left" style="background:#FFF8EC;border:1px solid #DFC49B;">
                          <div class="flex items-center justify-between gap-2">
                            <span class="text-[10.5px] font-black" style="color:#B47B2B">💬 VÍ DỤ THỰC TẾ</span>
                            <button type="button" id="hskPlayExampleBtn" class="hsk-btn-son px-2 py-0.5 rounded-lg text-[10.5px] font-extrabold cursor-pointer">🔊 Nghe câu</button>
                          </div>
                          <div class="text-sm font-black mt-1 text-slate-900">${escapeHtml(exSent.zh)}</div>
                          <div class="text-[11px] font-bold" style="color:#A62B21">${escapeHtml(exSent.py)}</div>
                          <div class="text-[11px] text-slate-600">${escapeHtml(exSent.vi)}</div>
                        </div>
                      ` : ''}
                    </div>

                    <div class="space-y-3 pb-1">
                      <div class="flex justify-center flex-wrap gap-2.5">
                        <button type="button" data-play-word="${escapeHtml(curW.s)}" class="hsk-btn-son px-4 py-2 rounded-xl text-xs font-extrabold cursor-pointer">🔊 Nghe phát âm</button>
                        ${curChars.length ? `<button type="button" data-write-word="${escapeHtml(curChars.join(''))}" class="hsk-btn-paper px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer">✍️ Tập viết ${escapeHtml(curW.s)}</button>` : ''}
                        <button type="button" data-learn-word="${escapeHtml(curW.s)}" class="px-3.5 py-2 rounded-xl text-xs font-extrabold cursor-pointer ${isCurLearned ? 'hsk-btn-done' : 'hsk-btn-paper'}">${isCurLearned ? '✓ Đã thuộc · SRS' : '+ Lưu Sổ SRS'}</button>
                      </div>
                      <div class="text-[11px] font-bold" style="color:#766254">🔄 Bấm vào thẻ để lật lại mặt trước</div>
                    </div>
                  </section>
                </div>
              </div>
        `;
        body.innerHTML = `
          ${modeBarHtml}
          <div class="hsk-flash-wrap">
            <div class="space-y-3">
              ${mainStageHtml}

              <!-- THANH CHUYỂN THẺ NẰM RIÊNG ĐỂ KHÔNG BỊ LẬT NGƯỢC -->
              <div class="hsk-paper-card px-5 py-3 flex items-center justify-between gap-2">
                <button type="button" id="hskFlashPrevBtn" ${safeIdx <= 0 ? 'disabled' : ''} class="hsk-btn-paper px-3.5 py-2 rounded-xl text-xs font-bold disabled:opacity-40 cursor-pointer">← Từ trước</button>
                <button type="button" id="hskFlipBtn" class="hsk-btn-paper px-3.5 py-2 rounded-xl text-xs font-extrabold cursor-pointer">🔄 Lật thẻ</button>
                ${safeIdx < baseItems.length - 1
                  ? `<button type="button" id="hskFlashNextBtn" class="hsk-btn-done px-4 py-2 rounded-xl text-xs font-extrabold cursor-pointer">Từ tiếp theo →</button>`
                  : (buildDrills.length && localState.vocabPhase === 'flash'
                    ? `<button type="button" id="hskGoBuildBtn" class="hsk-btn-son px-4 py-2 rounded-xl text-xs font-extrabold cursor-pointer">🧩 Ghép câu chốt bài →</button>`
                    : `<button type="button" id="hskGoQuizBtn" class="hsk-btn-son px-4 py-2 rounded-xl text-xs font-extrabold cursor-pointer">Bắt đầu Quiz (${localState.vocabQuizQs.length} câu) →</button>`)}
              </div>
            </div>

            <aside class="hsk-paper-card p-4 space-y-3">
              <div class="relative rounded-xl overflow-hidden border border-amber-900/15" style="height:76px;">
                <img src="/assets/vn-art/sen-lua.jpg" alt="Sen lụa" class="w-full h-full object-cover" />
                <div class="absolute inset-0 flex items-center px-3.5" style="background:linear-gradient(90deg, rgba(254,247,237,0.93) 42%, rgba(254,247,237,0.28))">
                  <div>
                    <div class="text-xs font-black" style="color:#A62B21">DANH SÁCH ${baseItems.length} TỪ THEO MẠCH CÂU</div>
                    <div class="text-[11px] text-slate-600 font-semibold">${learnedInSlice}/${baseItems.length} đã lưu · ${escapeHtml(curW.topic || 'Chủ đề')}</div>
                  </div>
                </div>
              </div>
              ${flowPlan.anchorSentences.length && flowPlan.anchorSentences[0].unknownCount === 0 ? `
                <div id="hskLessonFlowGoal" class="rounded-xl p-2.5 space-y-1" style="background:#FFF8EC;border:1px solid #DFC49B;">
                  <div class="flex items-center justify-between gap-2">
                    <span class="text-[10.5px] font-black" style="color:#A62B21">🧭 MẠCH CÂU BÀI NÀY (100% từ đã học)</span>
                    <button type="button" id="hskFlowPlayBtn" class="hsk-btn-son px-2 py-0.5 rounded-lg text-[10.5px] font-extrabold cursor-pointer">🔊 Nghe câu</button>
                  </div>
                  <div class="text-sm font-black text-slate-900 leading-snug">${highlightSentenceWords(flowPlan.anchorSentences[0].zh, flowPlan.anchorSentences[0].words)}</div>
                  ${flowPlan.anchorSentences[0].py ? `<div class="text-[11px] font-bold" style="color:#A62B21">${escapeHtml(flowPlan.anchorSentences[0].py)}</div>` : ''}
                  ${flowPlan.anchorSentences[0].vi ? `<div class="text-[11px] text-slate-600">${escapeHtml(flowPlan.anchorSentences[0].vi)}</div>` : ''}
                </div>
              ` : `
                <div id="hskLessonFlowGoal" class="rounded-xl p-2.5 text-[11px] font-semibold text-slate-700" style="background:#FFF8EC;border:1px solid #DFC49B;">
                  🧭 Các từ được xếp theo trật tự câu <strong>Chủ ngữ → Động từ → Tân ngữ</strong> (chỉ ghép câu khi đủ từ đã học).
                </div>
              `}
              <div class="space-y-1.5">
                ${baseItems.map((bw, bi) => `
                  <button type="button" data-pick-flash="${bi}" class="hsk-word-row w-full ${bi === safeIdx ? 'is-cur' : ''}">
                    <span class="truncate"><span class="hsk-num-seal">${bi + 1}</span> <strong>${escapeHtml(bw.s)}</strong> <span class="text-[11px] opacity-80">(${escapeHtml(bw.p)})</span>${flowPlan.flowWords.has(bw.s) ? ' <span title="Xuất hiện trong câu mạch bài" style="color:#A62B21;font-weight:900">•</span>' : ''}</span>
                    <span class="text-[11px] truncate max-w-[130px] opacity-85">${escapeHtml(String(bw.vi || '').split(';')[0])}</span>
                  </button>
                `).join('')}
              </div>
              <div class="flex items-center justify-between gap-2 pt-2 border-t border-dashed border-amber-900/15">
                <span class="text-[11px] text-slate-600 dark:text-slate-300 font-semibold">🪷 Xem hết các thẻ rồi làm Quiz nhé!</span>
                <button type="button" id="hskGoQuizQuickBtn" class="hsk-btn-paper px-2.5 py-1 rounded-lg text-[11px] font-extrabold cursor-pointer shrink-0">Làm Quiz →</button>
              </div>
            </aside>
          </div>
        `;
      }

      const flipCard = document.getElementById('hskFlashFlipCard');
      const toggleFlip = () => {
        localState.vocabFlipped = !localState.vocabFlipped;
        if (flipCard) flipCard.classList.toggle('is-flipped', localState.vocabFlipped);
      };
      if (flipCard) {
        flipCard.addEventListener('click', ev => {
          if (ev.target && ev.target.closest('button')) return;
          toggleFlip();
        });
        flipCard.addEventListener('keydown', ev => {
          if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); toggleFlip(); }
        });
      }
      const flipBtn = document.getElementById('hskFlipBtn');
      if (flipBtn) flipBtn.addEventListener('click', toggleFlip);

      const prevF = document.getElementById('hskFlashPrevBtn');
      if (prevF) prevF.addEventListener('click', () => { if (localState.vocabFlashIdx > 0) { localState.vocabFlashIdx--; localState.vocabFlipped = false; renderVocabTab(body, ctx); } });
      const nextF = document.getElementById('hskFlashNextBtn');
      if (nextF) nextF.addEventListener('click', () => { if (localState.vocabFlashIdx < baseItems.length - 1) { localState.vocabFlashIdx++; localState.vocabFlipped = false; renderVocabTab(body, ctx); } });
      const goB = document.getElementById('hskGoBuildBtn');
      if (goB) goB.addEventListener('click', () => {
        localState.vocabPhase = 'build';
        localState.vocabBuildIdx = 0;
        localState.vocabBuildPicked = [];
        localState.vocabBuildChecked = null;
        renderVocabTab(body, ctx);
      });
      const bToQ = document.getElementById('hskBuildToQuizBtn');
      if (bToQ) bToQ.addEventListener('click', () => { localState.vocabPhase = 'quiz'; renderVocabTab(body, ctx); });
      const goQ = document.getElementById('hskGoQuizBtn');
      if (goQ) goQ.addEventListener('click', () => { localState.vocabPhase = 'quiz'; renderVocabTab(body, ctx); });
      const goQQ = document.getElementById('hskGoQuizQuickBtn');
      if (goQQ) goQQ.addEventListener('click', () => { localState.vocabPhase = 'quiz'; renderVocabTab(body, ctx); });
      const backF = document.getElementById('hskBackFlashBtn');
      if (backF) backF.addEventListener('click', () => { localState.vocabPhase = 'flash'; localState.vocabFlipped = false; renderVocabTab(body, ctx); });
      body.querySelectorAll('[data-pick-flash]').forEach(btn => {
        btn.addEventListener('click', () => {
          localState.vocabFlashIdx = Number(btn.getAttribute('data-pick-flash')) || 0;
          localState.vocabFlipped = false;
          renderVocabTab(body, ctx);
        });
      });
      body.querySelectorAll('[data-vquiz-i]').forEach(btn => {
        btn.addEventListener('click', () => {
          const qi = Number(btn.getAttribute('data-vquiz-i'));
          const qItem = localState.vocabQuizQs[qi];
          if (!qItem || qItem.picked) return;
          qItem.picked = btn.getAttribute('data-vquiz-opt');
          renderVocabTab(body, ctx);
        });
      });
      body.querySelectorAll('[data-vocab-phase]').forEach(btn => {
        btn.addEventListener('click', () => {
          localState.vocabPhase = btn.getAttribute('data-vocab-phase') || 'flash';
          localState.vocabFlipped = false;
          renderVocabTab(body, ctx);
        });
      });
      const rateBtn = document.getElementById('hskVocabRateBtn');
      if (rateBtn) rateBtn.addEventListener('click', () => {
        localState.vocabSpeechRate = localState.vocabSpeechRate < 1 ? 1.0 : 0.75;
        renderVocabTab(body, ctx);
      });
      bindMissCharAudio(body, ctx, localState.trieInstance);
      body.querySelectorAll('[data-vlisten-opt]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (localState.vocabListenPicked) return;
          localState.vocabListenPicked = btn.getAttribute('data-vlisten-opt') || '';
          renderVocabTab(body, ctx);
        });
      });
      const redoQuizBtn = document.getElementById('hskVocabRedoQuizBtn');
      if (redoQuizBtn) redoQuizBtn.addEventListener('click', () => {
        localState.vocabQuizRound += 1;
        localState.vocabQuizQs = buildVocabSliceQuiz(baseItems, localState.vocabQuizRound);
        renderVocabTab(body, ctx);
      });
      const typeCheck = () => {
        const inp = document.getElementById('hskVocabTypeInput');
        if (!inp) return;
        localState.vocabTypeInput = inp.value;
        const ok = isPinyinInputMatch(inp.value, curW.p);
        localState.vocabTypeResult = ok ? 'ok' : 'bad';
        renderVocabTab(body, ctx);
      };
      const typeBtn = document.getElementById('hskVocabTypeCheckBtn');
      if (typeBtn) typeBtn.addEventListener('click', typeCheck);
      const typeInp = document.getElementById('hskVocabTypeInput');
      if (typeInp) typeInp.addEventListener('keydown', ev => { if (ev.key === 'Enter') { ev.preventDefault(); typeCheck(); } });

      const playExBtn = document.getElementById('hskPlayExampleBtn');
      if (playExBtn && exSent) playExBtn.addEventListener('click', ev => {
        ev.stopPropagation();
        ctx.playCharAudio({ s: exSent.zh, p: exSent.py }, { rate: localState.vocabSpeechRate });
      });
      const flowPlayBtn = document.getElementById('hskFlowPlayBtn');
      if (flowPlayBtn && flowPlan.anchorSentences.length) flowPlayBtn.addEventListener('click', ev => {
        ev.stopPropagation();
        const anch = flowPlan.anchorSentences[0];
        ctx.playCharAudio({ s: anch.zh, p: anch.py }, { rate: localState.vocabSpeechRate });
      });
      body.querySelectorAll('[data-vbuild-add]').forEach(btn => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.getAttribute('data-vbuild-add'));
          if (!localState.vocabBuildPicked.includes(idx)) {
            localState.vocabBuildPicked.push(idx);
            localState.vocabBuildChecked = null;
            renderVocabTab(body, ctx);
          }
        });
      });
      body.querySelectorAll('[data-vbuild-rm]').forEach(btn => {
        btn.addEventListener('click', () => {
          const pos = Number(btn.getAttribute('data-vbuild-rm'));
          localState.vocabBuildPicked.splice(pos, 1);
          localState.vocabBuildChecked = null;
          renderVocabTab(body, ctx);
        });
      });
      const vbReset = document.getElementById('hskVBuildResetBtn');
      if (vbReset) vbReset.addEventListener('click', () => {
        localState.vocabBuildPicked = [];
        localState.vocabBuildChecked = null;
        renderVocabTab(body, ctx);
      });
      const vbPlay = document.getElementById('hskVBuildPlayBtn');
      if (vbPlay && curDrill) vbPlay.addEventListener('click', () => {
        ctx.playCharAudio({ s: curDrill.zh, p: curDrill.py }, { rate: localState.vocabSpeechRate });
      });
      const vbCheck = document.getElementById('hskVBuildCheckBtn');
      if (vbCheck && curDrill) vbCheck.addEventListener('click', () => {
        const built = localState.vocabBuildPicked.map(pIdx => curDrill.shuffled.find(x => x.idx === pIdx)?.t || '').join('');
        localState.vocabBuildChecked = built === curDrill.clean ? 'ok' : 'bad';
        if (localState.vocabBuildChecked === 'ok') ctx.playCharAudio({ s: curDrill.zh, p: curDrill.py }, { rate: localState.vocabSpeechRate });
        renderVocabTab(body, ctx);
      });
      const vbNext = document.getElementById('hskVBuildNextBtn');
      if (vbNext && curDrill) vbNext.addEventListener('click', () => {
        localState.vocabBuildIdx = (safeBuildIdx + 1) % buildDrills.length;
        localState.vocabBuildPicked = [];
        localState.vocabBuildChecked = null;
        renderVocabTab(body, ctx);
      });

      body.querySelectorAll('[data-play-word]').forEach(btn => {
        btn.addEventListener('click', ev => {
          ev.stopPropagation();
          const key = btn.getAttribute('data-play-word');
          const w = baseItems.find(x => x.s === key) || items.find(x => x.s === key);
          if (w) ctx.playCharAudio(w, { rate: localState.vocabSpeechRate });
        });
      });
      body.querySelectorAll('[data-write-word]').forEach(btn => {
        btn.addEventListener('click', ev => {
          ev.stopPropagation();
          const chars = Array.from(btn.getAttribute('data-write-word') || '').filter(c => /[\u4e00-\u9fff]/.test(c));
          if (chars.length) ctx.openCharStroke(chars[0], localState.vocabLevel, chars);
        });
      });
      body.querySelectorAll('[data-write-ch]').forEach(btn => {
        btn.addEventListener('click', ev => {
          ev.stopPropagation();
          ctx.openCharStroke(btn.getAttribute('data-write-ch'), localState.vocabLevel);
        });
      });
      body.querySelectorAll('[data-learn-word]').forEach(btn => {
        btn.addEventListener('click', () => {
          const wordKey = btn.getAttribute('data-learn-word');
          const wordObj = items.find(x => x.s === wordKey);
          if (!wordObj) return;
          const cur = loadTelemetry();
          const set = new Set(cur.learnedWords || []);
          let xpGain = 0;
          if (!set.has(wordKey)) { set.add(wordKey); xpGain = 10; }
          cur.learnedWords = Array.from(set);
          cur.activeLevel = localState.vocabLevel;
          if (!cur.srsDeck[wordKey]) {
            const newCard = scheduleHskCard(null, wordObj, 1);
            newCard.nextReview = Date.now() - 1000;
            cur.srsDeck[wordKey] = newCard;
          }
          saveTelemetry(cur, xpGain);
          renderVocabTab(body, ctx);
        });
      });
      return;
    }

    const filtered = baseItems.filter(w => {
      if (localState.vocabFilter === 'unlearned' && learnedSet.has(w.s)) return false;
      if (localState.vocabFilter === '2025' && !w.lv25) return false;
      if (localState.vocabFilter === 'audio' && !w.audio) return false;
      if (!q) return true;
      return (w.s || '').includes(q)
        || (w.t || '').includes(q)
        || (w.p || '').toLowerCase().includes(q)
        || (w.hv || '').toLowerCase().includes(q)
        || (w.vi || '').toLowerCase().includes(q)
        || (w.en || '').toLowerCase().includes(q);
    });

    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    if (localState.vocabPage > totalPages) localState.vocabPage = 1;
    const slice = filtered.slice((localState.vocabPage - 1) * PAGE_SIZE, localState.vocabPage * PAGE_SIZE);
    const relatedList = localState.graphChar ? findRelatedWords(localState.graphChar) : [];

    body.innerHTML = `
      <div class="space-y-3.5">
        <div class="hsk-paper-card p-3.5 space-y-2.5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            ${ctx && ctx.roadmapStep ? `
              <span class="hsk-stage-pill px-2.5 py-1 rounded-lg text-xs font-extrabold">🔒 Cấp độ Lộ trình: ${localState.vocabLevel === 7 ? 'HSK 7–9' : 'HSK ' + localState.vocabLevel}</span>
            ` : topicFilter ? `
              <span class="hsk-stage-pill px-2.5 py-1 rounded-lg text-xs font-extrabold">${localState.vocabLevel === 7 ? 'HSK 7–9' : 'HSK ' + localState.vocabLevel} · ${escapeHtml(topicFilter.name || 'Chủ đề')}</span>
            ` : `
            <div class="flex flex-wrap gap-1.5">
              ${[1, 2, 3, 4, 5, 6, 7].map(lv => `
                <button type="button" data-hsk-vlv="${lv}" class="px-2.5 py-1 rounded-lg text-xs font-extrabold border cursor-pointer ${localState.vocabLevel === lv
                  ? 'hsk-char-tile-sel'
                  : 'hsk-sub-card'}">${lv === 7 ? 'HSK 7–9' : 'HSK ' + lv}</button>
              `).join('')}
            </div>
            `}
            <div class="text-xs font-bold text-emerald-700 dark:text-emerald-400">
              ${topicFilter
                ? `Đã thuộc trong chủ đề: <span id="hskVocabLearnedStat">${rawSliceItems.filter(w => learnedSet.has(w.s)).length}</span> / ${rawSliceItems.length} từ`
                : `Đã thuộc: <span id="hskVocabLearnedStat">${learnedSet.size}</span> / 11.092 từ · SRS: ${Object.keys(tel.srsDeck).length} thẻ`}
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-2">
            <input type="search" id="hskVocabSearchInput" value="${escapeHtml(localState.vocabQuery)}" placeholder="Tìm từ (学习), Pinyin (xuexi), Hán-Việt (học tập), nghĩa..."
              class="flex-1 min-w-[210px] px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold outline-none focus:border-amber-500">
            <div class="inline-flex p-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-[11px] font-bold">
              ${[['all', 'Tất cả'], ['unlearned', 'Chưa thuộc'], ['2025', 'Chuẩn 2025'], ['audio', 'Có Audio']].map(([k, lbl]) => `
                <button type="button" data-hsk-vfilt="${k}" class="px-2.5 py-1 rounded-lg cursor-pointer ${localState.vocabFilter === k
                  ? 'bg-white dark:bg-slate-700 text-rose-700 dark:text-amber-300 shadow-2xs'
                  : 'text-slate-500'}">${lbl}</button>
              `).join('')}
            </div>
          </div>
        </div>

        ${localState.graphChar ? `
          <div class="bg-amber-50/95 dark:bg-slate-800 rounded-2xl p-3.5 border border-amber-300/80 dark:border-amber-700/50 space-y-2">
            <div class="flex items-center justify-between gap-2">
              <div class="text-xs font-extrabold text-amber-950 dark:text-amber-200">
                🕸️ Mạng liên kết rễ chữ "<span class="text-base font-black">${escapeHtml(localState.graphChar)}</span>" (${relatedList.length} từ đang mở)
              </div>
              <div class="flex items-center gap-2">
                <button type="button" data-write-ch="${escapeHtml(localState.graphChar)}" class="px-2.5 py-1 rounded-lg bg-amber-600 text-white text-[11px] font-bold cursor-pointer">✍️ Viết nét "${escapeHtml(localState.graphChar)}"</button>
                <button type="button" id="hskCloseGraphBtn" class="px-2 py-1 rounded-lg bg-white/80 dark:bg-slate-700 text-[11px] font-bold cursor-pointer">Đóng</button>
              </div>
            </div>
            <div class="flex flex-wrap gap-1.5">
              ${relatedList.map(rw => `
                <span class="px-2.5 py-1 rounded-xl bg-white dark:bg-slate-900 border border-amber-200 dark:border-slate-700 text-[11.5px]">
                  <strong>${escapeHtml(rw.s)}</strong> <span class="text-slate-500">(${escapeHtml(rw.p)})</span> · ${escapeHtml((rw.vi || rw.en || '').split(';')[0])}
                </span>
              `).join('')}
            </div>
          </div>
        ` : ''}

        ${step && localState.vocabQuizQs.length ? `
          <div id="hskVocabMiniQuiz" class="hsk-paper-card p-3.5 space-y-2.5">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="text-xs font-extrabold" style="color:#A62B21">🎯 Trắc nghiệm Nhanh (${localState.vocabQuizQs.filter(qq => qq.picked === qq.ans).length}/${localState.vocabQuizQs.length} đúng)</div>
              <span class="text-[11px] font-semibold text-slate-500">Học các thẻ bên dưới rồi thử trí nhớ ngay tại đây</span>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              ${localState.vocabQuizQs.map((qq, qi) => `
                <div class="p-2.5 rounded-xl bg-white/95 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-1.5">
                  <div class="text-xs font-extrabold text-slate-900 dark:text-white">${qi + 1}. <span class="text-base">${escapeHtml(qq.s)}</span> <span class="text-amber-700 dark:text-amber-300">(${escapeHtml(qq.p)})</span></div>
                  <div class="grid grid-cols-2 gap-1">
                    ${qq.opts.map(opt => {
                      let cls = 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700';
                      if (qq.picked) {
                        if (opt === qq.ans) cls = 'bg-emerald-600 text-white border-emerald-600';
                        else if (opt === qq.picked) cls = 'bg-rose-600 text-white border-rose-600';
                      }
                      return `<button type="button" data-vquiz-i="${qi}" data-vquiz-opt="${escapeHtml(opt)}" class="px-2 py-1 rounded-lg border text-[11px] font-bold text-left truncate cursor-pointer ${cls}">${escapeHtml(opt)}</button>`;
                    }).join('')}
                  </div>
                  ${qq.picked ? `
                    <div class="flex items-center justify-between gap-2 pt-1 text-[11px] font-bold ${qq.picked === qq.ans ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-700 dark:text-rose-300'}">
                      <span>${qq.picked === qq.ans ? `✓ Chuẩn xác: ${escapeHtml(qq.ans)}` : `✗ Đáp án đúng: ${escapeHtml(qq.ans)}`}</span>
                      <button type="button" data-play-word="${escapeHtml(qq.s)}" class="px-2 py-0.5 rounded bg-amber-100 dark:bg-slate-800 text-amber-900 dark:text-amber-300 cursor-pointer shrink-0">🔊 Nghe lại</button>
                    </div>
                  ` : ''}
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5" id="hskVocabCardsGrid">
          ${slice.length ? slice.map(w => {
            const isLearned = learnedSet.has(w.s);
            const inSrs = !!(tel.srsDeck && tel.srsDeck[w.s]);
            const chars = Array.from(w.s).filter(ch => /[\u4e00-\u9fff]/.test(ch));
            return `
              <article class="hsk-sub-card p-4 sm:p-5 ${isLearned ? 'ring-1 ring-emerald-500/60' : ''} flex flex-col justify-between gap-3 h-full">
                <div class="space-y-1.5">
                  <div class="flex items-start justify-between gap-2">
                    <div>
                      <span class="text-3xl font-black text-slate-900 dark:text-white leading-tight">${escapeHtml(w.s)}</span>
                      ${w.t ? `<span class="text-base font-bold text-slate-400 ml-1">(${escapeHtml(w.t)})</span>` : ''}
                    </div>
                    <div class="flex items-center gap-1 shrink-0">
                      <span class="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-[11px] font-extrabold">HSK ${w.lv >= 7 ? '7–9' : w.lv}</span>
                      ${w.lv25 ? `<span class="px-2 py-0.5 rounded-full bg-rose-50 dark:bg-rose-950 text-rose-700 dark:text-rose-300 text-[11px] font-extrabold">2025</span>` : ''}
                    </div>
                  </div>
                  <div class="text-sm font-extrabold text-amber-800 dark:text-amber-300">
                    ${escapeHtml(w.p)}${w.hv ? ` · <span class="text-rose-700 dark:text-rose-300 uppercase">HV: ${escapeHtml(w.hv)}</span>` : ''}${w.pos ? ` · <span class="text-slate-400 font-semibold">${escapeHtml(w.pos)}</span>` : ''}
                  </div>
                  <p class="text-sm text-slate-700 dark:text-slate-200 leading-relaxed font-medium">${escapeHtml(w.vi || w.en || 'Đang cập nhật nghĩa')}</p>
                </div>

                <div class="flex flex-wrap items-center gap-2 pt-2.5 border-t border-slate-100 dark:border-slate-800 mt-auto">
                  <button type="button" data-play-word="${escapeHtml(w.s)}" class="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-xs sm:text-sm font-bold cursor-pointer" title="${w.audio ? 'Nghe giọng bản xứ thật' : 'Nghe âm tiết Pinyin'}">🔊 ${w.audio ? 'Nghe' : 'Âm'}</button>
                  ${!cleanTopic && chars[0] ? `<button type="button" data-write-ch="${escapeHtml(chars[0])}" class="px-2.5 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 text-xs font-bold cursor-pointer">✍️ Viết ${escapeHtml(chars[0])}</button>` : ''}
                  ${!cleanTopic && chars[0] ? `<button type="button" data-graph-ch="${escapeHtml(chars[0])}" class="px-2.5 py-2 rounded-xl bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 text-xs font-bold cursor-pointer" title="Xem từ ghép chung rễ chữ">🕸️</button>` : ''}
                  <button type="button" data-learn-word="${escapeHtml(w.s)}" class="ml-auto px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold cursor-pointer ${isLearned ? 'hsk-btn-done' : 'hsk-btn-son'}">${isLearned ? (inSrs ? '✓ Đã thuộc · SRS' : '✓ Đã thuộc') : '+ Học & SRS'}</button>
                </div>
              </article>`;
          }).join('') : '<div class="col-span-full py-10 text-center text-sm text-slate-400 font-bold">Không có từ nào khớp bộ lọc.</div>'}
        </div>

        <div class="flex items-center justify-between text-xs font-bold text-slate-600 dark:text-slate-300 pt-1">
          <span>Hiển thị ${slice.length} / ${filtered.length} từ</span>
          <div class="flex items-center gap-2">
            <button type="button" id="hskVocabPrevBtn" ${localState.vocabPage <= 1 ? 'disabled' : ''} class="px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 disabled:opacity-40 cursor-pointer">← Trước</button>
            <span>Trang ${localState.vocabPage} / ${totalPages}</span>
            <button type="button" id="hskVocabNextBtn" ${localState.vocabPage >= totalPages ? 'disabled' : ''} class="px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 disabled:opacity-40 cursor-pointer">Sau →</button>
          </div>
        </div>
      </div>
    `;

    body.querySelectorAll('[data-hsk-vlv]').forEach(btn => {
      btn.addEventListener('click', () => {
        localState.vocabLevel = Number(btn.getAttribute('data-hsk-vlv')) || 1;
        localState.vocabPage = 1;
        renderVocabTab(body, ctx);
      });
    });
    body.querySelectorAll('[data-hsk-vfilt]').forEach(btn => {
      btn.addEventListener('click', () => {
        localState.vocabFilter = btn.getAttribute('data-hsk-vfilt');
        localState.vocabPage = 1;
        renderVocabTab(body, ctx);
      });
    });
    const searchEl = document.getElementById('hskVocabSearchInput');
    if (searchEl) searchEl.addEventListener('input', () => {
      localState.vocabQuery = searchEl.value;
      localState.vocabPage = 1;
      renderVocabTab(body, ctx);
    });
    const prevBtn = document.getElementById('hskVocabPrevBtn');
    if (prevBtn) prevBtn.addEventListener('click', () => { if (localState.vocabPage > 1) { localState.vocabPage--; renderVocabTab(body, ctx); } });
    const nextBtn = document.getElementById('hskVocabNextBtn');
    if (nextBtn) nextBtn.addEventListener('click', () => { if (localState.vocabPage < totalPages) { localState.vocabPage++; renderVocabTab(body, ctx); } });

    const closeGraphBtn = document.getElementById('hskCloseGraphBtn');
    if (closeGraphBtn) closeGraphBtn.addEventListener('click', () => { localState.graphChar = ''; renderVocabTab(body, ctx); });

    body.querySelectorAll('[data-vquiz-i]').forEach(btn => {
      btn.addEventListener('click', () => {
        const qi = Number(btn.getAttribute('data-vquiz-i'));
        const qItem = localState.vocabQuizQs[qi];
        if (!qItem || qItem.picked) return;
        qItem.picked = btn.getAttribute('data-vquiz-opt');
        renderVocabTab(body, ctx);
      });
    });

    body.querySelectorAll('[data-play-word]').forEach(btn => {
      btn.addEventListener('click', () => {
        const w = items.find(x => x.s === btn.getAttribute('data-play-word'));
        if (w) ctx.playCharAudio(w);
      });
    });
    body.querySelectorAll('[data-write-ch]').forEach(btn => {
      btn.addEventListener('click', () => ctx.openCharStroke(btn.getAttribute('data-write-ch'), localState.vocabLevel));
    });
    body.querySelectorAll('[data-graph-ch]').forEach(btn => {
      btn.addEventListener('click', () => {
        localState.graphChar = btn.getAttribute('data-graph-ch');
        renderVocabTab(body, ctx);
      });
    });
    body.querySelectorAll('[data-learn-word]').forEach(btn => {
      btn.addEventListener('click', () => {
        const wordKey = btn.getAttribute('data-learn-word');
        const wordObj = items.find(x => x.s === wordKey);
        if (!wordObj) return;
        const cur = loadTelemetry();
        const set = new Set(cur.learnedWords || []);
        let xpGain = 0;
        if (!set.has(wordKey)) {
          set.add(wordKey);
          xpGain = 10;
        }
        cur.learnedWords = Array.from(set);
        cur.activeLevel = localState.vocabLevel;
        if (!cur.srsDeck[wordKey]) {
          const newCard = scheduleHskCard(null, wordObj, 1);
          newCard.nextReview = Date.now() - 1000;
          cur.srsDeck[wordKey] = newCard;
        }
        saveTelemetry(cur, xpGain);
        renderVocabTab(body, ctx);
      });
    });
  }

  // =========================================================================
  // TAB: GRAMMAR + CLICKABLE TRIE SEGMENTATION
  // =========================================================================

  function getGrammarTipByGroup(group) {
    const g = String(group || '');
    if (g.includes('Từ loại')) return '💡 Chú ý vị trí từ loại trong cụm danh từ / cụm động từ tiếng Trung (thường đặt định ngữ trước danh từ).';
    if (g.includes('Thành phần') || g.includes('Cấu trúc')) return '💡 Giữ khung trật tự Chủ ngữ – Trạng ngữ (Thời gian/Địa điểm) – Động từ – Tân ngữ.';
    if (g.includes('Câu phức') || g.includes('Liên từ')) return '💡 Nhớ đi theo cặp từ hô ứng (ví dụ 虽然…但是…, 因为…所以…) để không thiếu vế sau.';
    return '💡 Bấm thẳng vào từng chữ Hán bên trên để tách từ, nghe Pinyin và tra Hán-Việt.';
  }

  function glossWord(zh, seg) {
    if (!seg || !zh) return { p: '', vi: '' };
    const toks = seg.segment(String(zh)).filter(t => t.isHanzi);
    if (!toks.length) return { p: '', vi: '' };
    const p = toks.map(t => t.p).filter(Boolean).join(' ');
    const trimVi = v => (v.length > 18 ? v.slice(0, 16).trim() + '…' : v);
    const vi = toks.map(t => trimVi(String(t.vi || '').split(/[;,(]/)[0].trim())).filter(Boolean).slice(0, 2).join(' · ');
    return { p, vi };
  }

  function renderSegmentedContent(text, seg, bilingual = false) {
    if (!seg) return escapeHtml(text);
    const tokens = seg.segment(text);
    return tokens.map(tok => {
      if (!tok.isHanzi) return escapeHtml(tok.text);
      const payload = escapeHtml(JSON.stringify({ text: tok.text, p: tok.p, hv: tok.hv, vi: tok.vi, lv: tok.lv }));
      const shortVi = bilingual && tok.vi ? String(tok.vi).split(/[;,(]/)[0].trim() : '';
      const hint = bilingual && (tok.p || shortVi)
        ? ` <span class="text-[10px] font-semibold opacity-75">${escapeHtml(tok.p || '')}${shortVi ? ' · ' + escapeHtml(shortVi) : ''}</span>`
        : '';
      return `<button type="button" data-seg-tok='${payload}' class="inline-block px-1.5 py-0.5 mx-0.5 rounded-md bg-amber-50/90 hover:bg-rose-100 dark:bg-slate-800 dark:hover:bg-rose-950/60 border border-amber-200/70 dark:border-slate-700 font-bold text-slate-900 dark:text-amber-100 cursor-pointer transition">${escapeHtml(tok.text)}${hint}</button>`;
    }).join('');
  }

  function renderRubyExample(text, seg, focusWord, bilingual = true) {
    if (!seg) return `<span class="text-2xl font-extrabold text-slate-900 dark:text-white">${escapeHtml(text)}</span>`;
    const tokens = seg.segment(text);
    const out = [];
    for (let i = 0; i < tokens.length; i++) {
      const tok = tokens[i];
      if (!tok.isHanzi) {
        out.push(`<span class="text-xl font-bold text-slate-500 dark:text-slate-400 align-bottom mx-0.5">${escapeHtml(tok.text)}</span>`);
        continue;
      }
      const payload = escapeHtml(JSON.stringify({ text: tok.text, p: tok.p, hv: tok.hv, vi: tok.vi, lv: tok.lv }));
      const isKey = focusWord && tok.text && (tok.text === focusWord || tok.text.includes(focusWord) || focusWord.includes(tok.text));
      const keyCls = isKey
        ? 'bg-[#A62B21]/10 border-b-2 border-[#A62B21] text-[#A62B21] dark:text-rose-300'
        : 'hover:bg-amber-100/70 dark:hover:bg-slate-800 text-slate-900 dark:text-white';
      const shortVi = bilingual && tok.vi ? String(tok.vi).split(/[;,(]/)[0].trim() : '';
      const btn = `<button type="button" data-seg-tok='${payload}' class="inline-flex flex-col items-center px-2 py-1 mx-0.5 rounded-xl cursor-pointer transition ${keyCls}"><span class="inline-flex flex-col items-center leading-tight">${bilingual ? `<span class="text-[11.5px] font-bold tracking-tight ${isKey ? 'text-[#A62B21] dark:text-rose-300' : 'text-amber-800/90 dark:text-amber-300'} select-none mb-0.5">${escapeHtml(tok.p || '')}</span>` : ''}<span class="text-2xl sm:text-[28px] font-extrabold tracking-wide leading-tight">${escapeHtml(tok.text)}</span>${shortVi ? `<span class="text-[11px] font-semibold text-slate-500 dark:text-slate-400 max-w-[96px] truncate select-none mt-0.5">${escapeHtml(shortVi)}</span>` : ''}</span></button>`;
      const next = tokens[i + 1];
      if (next && !next.isHanzi && /^[。！？，,!?.；;：:、]/.test(next.text)) {
        out.push(`<span class="inline-flex items-end whitespace-nowrap">${btn}<span class="text-2xl font-bold text-slate-500 dark:text-slate-400 pb-3 -ml-1 mr-0.5">${escapeHtml(next.text)}</span></span>`);
        i++;
      } else {
        out.push(btn);
      }
    }
    return out.join('');
  }

  function renderFormulaParts(pattern, seg, bilingual = true) {
    return escapeHtml(pattern || '').replace(/([\u4e00-\u9fff]+)/g, (_, hz) => {
      const g = bilingual ? glossWord(hz, seg) : { p: '', vi: '' };
      const shortVi = g.vi && g.vi.length <= 12 ? g.vi : '';
      const note = g.p ? ` <span class="font-semibold text-[10.5px] opacity-80">${escapeHtml(g.p)}${shortVi ? ' · ' + escapeHtml(shortVi) : ''}</span>` : '';
      return `<span class="inline-block px-1.5 py-0.5 mx-0.5 rounded-md font-black" style="background:rgba(166,43,33,0.12);color:#A62B21">${hz}${note}</span>`;
    });
  }

  function renderInlineBilingualPrompt(prompt, seg, bilingual) {
    if (!bilingual || !seg || !prompt) return escapeHtml(prompt || '');
    return seg.segment(String(prompt)).map(t => {
      if (!t.isHanzi) return escapeHtml(t.text);
      return t.p ? `${escapeHtml(t.text)}<span class="text-[10px] font-semibold text-amber-800/80 dark:text-amber-300 ml-0.5">(${escapeHtml(t.p)})</span>` : escapeHtml(t.text);
    }).join(' ');
  }

  function buildGrammarQuizQuestions(slice, grammar, seg, mode, round) {
    const useTiles = mode === 'tiles' || mode === 'audio';
    const candidates = useTiles
      ? slice.filter(g => g.example && g.example.zh)
      : slice.filter(g => (g.example && g.example.blankZh && g.example.blankAns) || (g.content && (g.category || g.details)));
    if (!candidates.length) return [];

    const count = Math.min(6, candidates.length);
    const offset = (round * 3) % candidates.length;
    const pickedItems = Array.from({ length: count }, (_, i) => candidates[(offset + i) % candidates.length]);

    return pickedItems.map((g, idx) => {
      const ex = g.example || {};
      if (useTiles) {
        const rawZh = String(ex.zh || '').replace(/[。？！.?!，,]+$/g, '').trim();
        let tokens = seg
          ? seg.segment(rawZh).filter(t => (t.isHanzi || /\d/.test(t.text)) && t.text).map(t => t.text.trim()).filter(Boolean)
          : Array.from(rawZh).filter(c => /[\u4e00-\u9fff0-9]/.test(c));
        if (tokens.length < 2) tokens = Array.from(rawZh).filter(c => !/\s/.test(c));
        const tiles = tokens.slice();
        for (let i = tiles.length - 1; i > 0; i--) {
          const j = ((idx + 1 + round) * 5 + i) % (i + 1);
          [tiles[i], tiles[j]] = [tiles[j], tiles[i]];
        }
        if (tiles.length >= 2 && tiles.join('') === tokens.join('')) {
          [tiles[0], tiles[tiles.length - 1]] = [tiles[tiles.length - 1], tiles[0]];
        }
        return {
          no: g.no,
          group: g.group,
          mode,
          viHint: ex.vi || '',
          fullZh: ex.zh || rawZh,
          fullPy: ex.py || '',
          targetJoined: tokens.join(''),
          tiles,
          pickedIndices: [],
          checked: null
        };
      }

      if (ex.blankZh && ex.blankAns) {
        const ans = ex.blankAns;
        const distractors = Array.isArray(ex.distractors) ? ex.distractors.filter(d => d && d !== ans).slice(0, 3) : [];
        const opts = [ans, ...distractors];
        for (let i = opts.length - 1; i > 0; i--) {
          const j = ((idx + round) * 3 + i) % (i + 1);
          [opts[i], opts[j]] = [opts[j], opts[i]];
        }
        return {
          no: g.no,
          group: g.group,
          mode: 'blank',
          prompt: ex.blankZh,
          viHint: ex.vi || '',
          fullZh: ex.zh || '',
          fullPy: ex.py || '',
          ans,
          opts,
          picked: null
        };
      }

      const ans = g.details ? `${g.category} (${g.details})` : g.category;
      const pool = grammar.filter(x => x.no !== g.no && x.category).slice(idx * 5, idx * 5 + 30);
      const distractors = [];
      for (const item of pool) {
        const label = item.details ? `${item.category} (${item.details})` : item.category;
        if (label && label !== ans && !distractors.includes(label)) distractors.push(label);
        if (distractors.length >= 3) break;
      }
      const opts = [ans, ...distractors];
      for (let i = opts.length - 1; i > 0; i--) {
        const j = ((idx + round) * 3 + i) % (i + 1);
        [opts[i], opts[j]] = [opts[j], opts[i]];
      }
      return { no: g.no, group: g.group, mode: 'cat', prompt: g.content, viHint: '', fullZh: '', fullPy: '', ans, opts, picked: null };
    });
  }

  async function renderGrammarTab(body, ctx) {
    const { grammar, seg } = await ensureGrammarAndSegmenter();
    const tel = loadTelemetry();
    const doneSet = new Set(tel.completedGrammar || []);
    const q = localState.grammarQuery.trim().toLowerCase();

    const gramTopic = ctx && ctx.topicFilter && ctx.topicFilter.group ? ctx.topicFilter : null;
    const filtered = grammar.filter(g => {
      if (gramTopic) {
        if (Number(g.lv) !== Number(gramTopic.lv)) return false;
        if ((g.group || 'Khác') !== gramTopic.group) return false;
      } else if (localState.grammarLevel > 0 && g.lv !== localState.grammarLevel) {
        return false;
      }
      if (!q) return true;
      return (g.category || '').toLowerCase().includes(q)
        || (g.details || '').toLowerCase().includes(q)
        || (g.content || '').toLowerCase().includes(q);
    });
    const gramStep = ctx && ctx.roadmapStep && Array.isArray(ctx.roadmapStep.slice) ? ctx.roadmapStep : null;
    const slice = !q && gramStep ? filtered.slice(gramStep.slice[0], gramStep.slice[1]) : filtered.slice(0, 60);

    const focusKey = `${gramStep ? gramStep.id : (gramTopic ? `t_${gramTopic.lv}_${gramTopic.group}` : 'free')}|${localState.grammarLevel}|${q}`;
    if (localState.grammarFocusKey !== focusKey) {
      localState.grammarFocusKey = focusKey;
      localState.grammarFocusIdx = 0;
      localState.grammarLookupToken = null;
      localState.grammarQuizIdx = 0;
      if (!q && gramTopic) localState.grammarListOpen = false;
      if (!localState.grammarBilingualManual) {
        let savedBil = null;
        try { savedBil = localStorage.getItem('hsk_grammar_bilingual_v1'); } catch (_) {}
        if (savedBil === '1' || savedBil === '0') {
          localState.grammarBilingual = savedBil === '1';
          localState.grammarBilingualManual = true;
        } else {
          localState.grammarBilingual = localState.grammarLevel === 0 || localState.grammarLevel <= 2;
        }
      }
    }
    const bilingual = !!localState.grammarBilingual;
    if (localState.grammarFocusIdx >= slice.length) localState.grammarFocusIdx = Math.max(0, slice.length - 1);
    if (localState.grammarFocusIdx < 0) localState.grammarFocusIdx = 0;

    const showAll = localState.grammarShowAll || slice.length <= 1;
    const visibleItems = showAll ? slice : [slice[localState.grammarFocusIdx]];

    const quizScopeKey = gramStep ? gramStep.id : (gramTopic ? `gtopic_${gramTopic.lv}_${gramTopic.group}` : '');
    if (quizScopeKey) {
      const quizCacheKey = `${quizScopeKey}|${localState.grammarQuizMode}|${localState.grammarQuizRound}`;
      if (localState.grammarQuizStepId !== quizCacheKey) {
        localState.grammarQuizStepId = quizCacheKey;
        localState.grammarQuizIdx = 0;
        if (!localState.grammarQuizCache[quizCacheKey]) {
          localState.grammarQuizCache[quizCacheKey] = buildGrammarQuizQuestions(slice, grammar, seg, localState.grammarQuizMode, localState.grammarQuizRound);
        }
        localState.grammarQuizQs = localState.grammarQuizCache[quizCacheKey];
      }
    } else {
      localState.grammarQuizStepId = '';
      localState.grammarQuizQs = [];
    }

    const quizTotalCount = localState.grammarQuizQs.length;
    if (localState.grammarQuizIdx >= quizTotalCount) localState.grammarQuizIdx = Math.max(0, quizTotalCount - 1);
    const curQIdx = Math.max(0, localState.grammarQuizIdx || 0);
    const curQ = quizTotalCount ? localState.grammarQuizQs[curQIdx] : null;
    const quizCorrectCount = localState.grammarQuizQs.filter(qq => (qq.mode === 'tiles' || qq.mode === 'audio') ? qq.checked === 'ok' : (qq.picked === qq.ans)).length;
    const quizAnsweredCount = localState.grammarQuizQs.filter(qq => (qq.mode === 'tiles' || qq.mode === 'audio') ? !!qq.checked : !!qq.picked).length;
    const quizPct = quizTotalCount ? Math.round((quizCorrectCount / quizTotalCount) * 100) : 0;
    const gramDoneInScope = filtered.filter(x => doneSet.has(x.no)).length;
    const gramPctScope = filtered.length ? Math.round((gramDoneInScope / filtered.length) * 100) : 0;
    const isScopedRoom = Boolean(gramStep || gramTopic);
    const hasGramQuiz = Boolean(quizScopeKey && quizTotalCount > 0);
    const curPointNum = Math.min(slice.length, localState.grammarFocusIdx + 1);

    const renderFocusedQuizCard = (qq, qi) => {
      if (!qq) return '';
      if (qq.mode === 'tiles' || qq.mode === 'audio') {
        const pickedSet = new Set(qq.pickedIndices || []);
        return `
          <div class="hsk-sub-card p-5 space-y-4">
            <div class="flex items-start justify-between gap-3">
              <div class="text-base font-extrabold text-slate-900 dark:text-white leading-snug">
                ${qq.mode === 'audio' ? 'Nghe và xếp đúng trật tự câu:' : escapeHtml(qq.viHint || 'Xếp thành câu tiếng Trung hoàn chỉnh:')}
              </div>
              ${qq.fullZh ? `<button type="button" data-play-gram-zh="${escapeHtml(qq.fullZh)}" data-play-gram-py="${escapeHtml(qq.fullPy || '')}" class="hsk-btn-son px-3 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer shrink-0">🔊 Nghe</button>` : ''}
            </div>
            <div class="min-h-[58px] p-3 rounded-xl border-2 border-dashed border-amber-900/25 dark:border-slate-600 bg-[#FFFDF9] dark:bg-slate-900/60 flex flex-wrap gap-2 items-center">
              ${(qq.pickedIndices || []).length ? (qq.pickedIndices || []).map((ti, pos) => `
                <button type="button" data-gtile-rm="${qi}-${pos}" ${qq.checked ? 'disabled' : ''} class="px-3.5 py-2 rounded-xl text-base font-extrabold border border-amber-700/30 bg-amber-100/90 dark:bg-amber-900/40 text-slate-900 dark:text-amber-100 cursor-pointer disabled:cursor-default">${escapeHtml(qq.tiles[ti])}</button>
              `).join('') : `<span class="text-sm text-slate-400 font-medium">Chạm các từ bên dưới để ghép câu...</span>`}
            </div>
            <div class="flex flex-wrap gap-2">
              ${qq.tiles.map((tok, ti) => {
                const used = pickedSet.has(ti);
                const tg = (bilingual && qq.mode === 'tiles') ? glossWord(tok, seg) : { p: '', vi: '' };
                return `<button type="button" data-gtile-add="${qi}-${ti}" ${used || qq.checked ? 'disabled' : ''} class="px-3.5 py-2 rounded-xl border text-base font-extrabold transition cursor-pointer ${used ? 'opacity-25 cursor-not-allowed bg-slate-100 dark:bg-slate-800' : 'hsk-paper-card hover:border-[#A62B21]'}"><span>${escapeHtml(tok)}</span>${tg.p ? `<span class="block text-[11px] font-semibold opacity-75 leading-tight">${escapeHtml(tg.p)}</span>` : ''}</button>`;
              }).join('')}
            </div>
            ${(qq.pickedIndices || []).length && !qq.checked ? `
              <div class="flex items-center gap-2 pt-1">
                <button type="button" data-gtile-check="${qi}" class="hsk-btn-son px-4 py-2 rounded-xl text-sm font-extrabold cursor-pointer">✓ Kiểm tra đáp án</button>
                <button type="button" data-gtile-clear="${qi}" class="hsk-btn-paper px-3.5 py-2 rounded-xl text-sm font-bold cursor-pointer">Xếp lại</button>
              </div>
            ` : ''}
            ${qq.checked ? `
              <div class="rounded-xl px-4 py-3 text-sm font-bold ${qq.checked === 'ok' ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300' : 'bg-rose-50 text-rose-800 dark:bg-rose-950/40 dark:text-rose-300'}">
                <div>${qq.checked === 'ok' ? `✓ Chính xác: ${escapeHtml(qq.fullZh)}` : `✗ Đáp án chuẩn: ${escapeHtml(qq.fullZh)}`}</div>
                ${qq.mode === 'audio' && qq.viHint ? `<div class="mt-1 font-semibold opacity-90">→ ${escapeHtml(qq.viHint)}</div>` : ''}
              </div>
            ` : ''}
          </div>`;
      }

      return `
        <div class="hsk-sub-card p-5 space-y-4">
          <div class="space-y-1.5">
            <div class="text-base sm:text-[17px] font-extrabold text-slate-900 dark:text-white leading-relaxed">
              <span style="color:#A62B21">${renderInlineBilingualPrompt(qq.prompt || '', seg, bilingual)}</span>
            </div>
            ${qq.viHint ? `<div class="text-sm font-medium text-slate-600 dark:text-slate-300">Gợi ý nghĩa: ${escapeHtml(qq.viHint)}</div>` : ''}
          </div>
          <div class="${qq.mode === 'blank' ? 'grid grid-cols-1 sm:grid-cols-2 gap-2.5' : 'space-y-2'}">
            ${qq.opts.map(opt => {
              let cls = 'hsk-sub-card hover:border-[#A62B21]';
              if (qq.picked) {
                if (opt === qq.ans) cls = 'bg-emerald-600 text-white border-emerald-600';
                else if (opt === qq.picked) cls = 'hsk-btn-son border-transparent';
              }
              const og = (bilingual && qq.mode === 'blank') ? glossWord(opt, seg) : { p: '', vi: '' };
              return `<button type="button" data-gquiz-i="${qi}" data-gquiz-opt="${escapeHtml(opt)}" class="w-full px-4 py-3 rounded-xl border text-sm sm:text-[15px] font-extrabold ${qq.mode === 'blank' ? 'text-center' : 'text-left'} cursor-pointer transition ${cls}"><span class="block">${escapeHtml(opt)}</span>${(og.p || og.vi) ? `<span class="block text-xs font-semibold opacity-80 mt-0.5">${escapeHtml(og.p)}${og.vi ? ' · ' + escapeHtml(og.vi) : ''}</span>` : ''}</button>`;
            }).join('')}
          </div>
          ${qq.picked ? `
            <div class="rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-sm font-bold ${qq.picked === qq.ans ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300' : 'bg-rose-50 text-rose-800 dark:bg-rose-950/40 dark:text-rose-300'}">
              <span>${qq.picked === qq.ans ? `✓ Chuẩn xác${qq.fullZh ? `: ${escapeHtml(qq.fullZh)}` : ` (${escapeHtml(qq.group)})`}` : `✗ Đáp án đúng: ${escapeHtml(qq.ans)}${qq.fullZh ? ` (${escapeHtml(qq.fullZh)})` : ''}`}</span>
              ${qq.fullZh ? `<button type="button" data-play-gram-zh="${escapeHtml(qq.fullZh)}" data-play-gram-py="${escapeHtml(qq.fullPy || '')}" class="hsk-btn-paper px-3 py-1 rounded-lg text-xs font-extrabold cursor-pointer">🔊 Nghe câu</button>` : ''}
            </div>
          ` : ''}
        </div>`;
    };

    body.innerHTML = `
      <div class="space-y-4 w-full max-w-[1360px] mx-auto">
        <!-- SINGLE CLEAN COMPACT STUDIO TOOLBAR -->
        <div class="hsk-paper-card px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div class="flex flex-wrap items-center gap-3 min-w-0">
            ${!isScopedRoom ? `
              <div class="flex flex-wrap gap-1.5">
                ${[0, 1, 2, 3, 4, 5, 6, 7].map(lv => `
                  <button type="button" data-hsk-glv="${lv}" class="px-2.5 py-1 rounded-lg text-xs font-extrabold border cursor-pointer ${localState.grammarLevel === lv ? 'hsk-char-tile-sel' : 'hsk-sub-card'}">${lv === 0 ? 'Tất cả (573)' : (lv === 7 ? 'HSK 7–9' : 'HSK ' + lv)}</button>
                `).join('')}
              </div>
            ` : `
              <div class="flex items-center gap-2.5">
                <span class="text-sm font-extrabold text-slate-900 dark:text-white whitespace-nowrap">Điểm ${curPointNum} / ${slice.length}</span>
                <div class="w-24 sm:w-36 h-2 rounded-full overflow-hidden" style="background:rgba(166,43,33,0.12)">
                  <div class="h-full rounded-full transition-all duration-300" style="width:${gramPctScope}%;background:linear-gradient(90deg,#A62B21,#C8923A)"></div>
                </div>
                <span class="text-xs font-bold text-emerald-700 dark:text-emerald-400 whitespace-nowrap">${gramDoneInScope}/${filtered.length} đã nắm</span>
              </div>
            `}
          </div>
          <div class="flex flex-wrap items-center gap-2 shrink-0">
            ${slice.length > 1 ? `
              <button type="button" id="hskGramListToggleBtn" class="px-3 py-1.5 rounded-xl text-xs font-extrabold border cursor-pointer transition ${localState.grammarListOpen ? 'hsk-btn-son border-transparent' : 'hsk-btn-paper'}">
                📋 ${localState.grammarListOpen ? 'Đóng danh sách' : `Mục lục (${slice.length})`}
              </button>
            ` : ''}
            <button type="button" id="hskGrammarRateBtn" class="hsk-btn-paper px-3 py-1.5 rounded-xl text-xs font-extrabold cursor-pointer" title="Đổi tốc độ đọc">${localState.vocabSpeechRate < 1 ? '🐢 0.75x' : '🐇 1.0x'}</button>
            <button type="button" id="hskGrammarBilingualToggle" class="px-3 py-1.5 rounded-xl text-xs font-extrabold border cursor-pointer transition ${bilingual ? 'text-white border-[#A62B21]' : 'hsk-sub-card'}" ${bilingual ? 'style="background:#A62B21"' : ''}>${bilingual ? '👁️ Việt–Trung' : '🀄 Chỉ Hán'}</button>
          </div>
        </div>

        <!-- COLLAPSIBLE LESSON DIRECTORY & SEARCH (NO CLIPPED SCROLLBOX BY DEFAULT!) -->
        ${(localState.grammarListOpen || !isScopedRoom) ? `
          <div id="hskGrammarFocusBar" class="hsk-paper-card p-4 space-y-3">
            <div class="flex flex-wrap items-center gap-2.5">
              <input type="search" id="hskGrammarSearchInput" value="${escapeHtml(localState.grammarQuery)}" placeholder="Tìm nhanh trong chủ đề (vd: 我们, 什么, 因为...)"
                class="flex-1 min-w-[200px] px-3.5 py-2 rounded-xl border border-amber-900/15 dark:border-slate-700 bg-[#FFFDF9] dark:bg-slate-800 text-sm font-medium outline-none focus:border-[#A62B21]">
              ${slice.length > 1 ? `<button type="button" id="hskGrammarViewToggle" class="hsk-btn-paper px-3.5 py-2 rounded-xl text-xs font-extrabold cursor-pointer shrink-0">${showAll ? '🎯 Xem từng thẻ' : `📄 Xem tất cả (${slice.length})`}</button>` : ''}
            </div>
            ${slice.length > 1 ? `
              <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2">
                ${slice.map((item, idx) => {
                  const isActive = !showAll && idx === localState.grammarFocusIdx;
                  const isDone = doneSet.has(item.no);
                  const chipText = (item.example && item.example.blankAns) ? item.example.blankAns : (item.details || item.category || `#${idx + 1}`).slice(0, 14);
                  const chipVi = bilingual ? glossWord(chipText, seg).vi : '';
                  return `<button type="button" data-gram-focus-idx="${idx}" class="px-3 py-2 rounded-xl text-xs font-extrabold border text-left cursor-pointer transition truncate ${isActive ? 'text-white border-[#A62B21]' : 'hsk-sub-card hover:border-amber-600/50'}" ${isActive ? 'style="background:#A62B21"' : ''}>${isDone ? '✓ ' : `${idx + 1}. `}${escapeHtml(chipText)}${chipVi ? ` <span class="font-semibold opacity-80">· ${escapeHtml(chipVi)}</span>` : ''}</button>`;
                }).join('')}
              </div>
            ` : ''}
          </div>
        ` : ''}

        ${localState.grammarLookupToken ? `
          <div id="hskGrammarTokenCard" class="hsk-paper-card p-4 flex flex-wrap items-center justify-between gap-3" style="background:#FFF8EC;border-color:#D4B483">
            <div>
              <span class="text-2xl font-black mr-2.5" style="color:#A62B21">${escapeHtml(localState.grammarLookupToken.text)}</span>
              <span class="text-sm font-extrabold text-amber-800 dark:text-amber-300">${escapeHtml(localState.grammarLookupToken.p || '—')} · HV: ${escapeHtml(localState.grammarLookupToken.hv || '—')}</span>
              <div class="text-sm text-slate-700 dark:text-slate-200 mt-0.5">${escapeHtml(localState.grammarLookupToken.vi || 'Chưa có nghĩa Việt')}</div>
            </div>
            <div class="flex items-center gap-2">
              <button type="button" id="hskTokWriteBtn" class="hsk-btn-bronze px-3.5 py-2 rounded-xl text-xs font-extrabold cursor-pointer">✍️ Viết nét</button>
              <button type="button" id="hskTokCloseBtn" class="hsk-btn-paper px-3 py-2 rounded-xl text-xs font-bold cursor-pointer">Đóng</button>
            </div>
          </div>
        ` : ''}

        <!-- CLEAN 2-COLUMN STUDY LAYOUT: STEP 1 (LEFT) -> STEP 2 (RIGHT) -->
        <div class="${hasGramQuiz ? 'hsk-pinyin-2col' : (gramTopic ? 'max-w-4xl mx-auto' : 'hsk-pinyin-2col')}">
          <!-- LEFT: BƯỚC 1 · HỌC LÝ THUYẾT & VÍ DỤ -->
          <div class="space-y-4 min-w-0">
            ${visibleItems.map((g, vIdx) => {
              const done = doneSet.has(g.no);
              const ex = g.example || {};
              const exZh = ex.zh || '';
              const exPy = ex.py || '';
              const exVi = ex.vi || '';
              const titleText = g.details ? `${g.category} · ${g.details}` : g.category;
              const curIdx = showAll ? vIdx : localState.grammarFocusIdx;
              return `
                <article class="hsk-paper-card p-6 sm:p-7 ${done ? 'ring-1 ring-emerald-500/60' : ''} space-y-6">
                  <div class="flex flex-wrap items-start justify-between gap-3">
                    <div class="space-y-1.5 min-w-0 flex-1">
                      <div class="flex flex-wrap items-center gap-2">
                        <span class="px-2.5 py-0.5 rounded-full text-[11px] font-black tracking-wide uppercase" style="background:rgba(166,43,33,0.1);color:#A62B21">Bước 1 · Lý thuyết</span>
                        <span class="px-2 py-0.5 rounded-md text-[11px] font-black" style="background:#A62B21;color:#FEF7ED">HSK ${g.lv >= 7 ? '7–9' : g.lv}</span>
                      </div>
                      <h3 class="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white leading-snug" style="font-family:'Lora',Georgia,serif">${escapeHtml(titleText)}</h3>
                    </div>
                    <button type="button" data-done-gram="${g.no}" class="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold cursor-pointer shrink-0 ${done ? 'hsk-btn-done' : 'hsk-btn-paper'}">${done ? '✓ Đã nắm' : '印 Đánh dấu xong'}</button>
                  </div>

                  ${g.pattern ? `
                    <div class="px-4 py-3.5 rounded-2xl border-l-4 text-sm sm:text-[15.5px] font-extrabold text-slate-800 dark:text-amber-100 leading-relaxed" style="background:rgba(166,43,33,0.05);border-left-color:#A62B21">
                      <div class="text-[11px] uppercase tracking-wider font-black mb-1" style="color:#A62B21">Công thức cấu trúc</div>
                      <div>${renderFormulaParts(g.pattern, seg, bilingual)}</div>
                    </div>
                  ` : ''}

                  ${exZh ? `
                    <div class="rounded-2xl p-5 space-y-3" style="background:#FFFDF9;border:1px solid #E5D3B8">
                      <div class="flex items-center justify-between gap-2">
                        <span class="text-[11px] font-black uppercase tracking-wider" style="color:#B47B2B">Ví dụ mẫu (chạm từng từ để tra)</span>
                        <button type="button" data-play-gram-zh="${escapeHtml(exZh)}" data-play-gram-py="${escapeHtml(exPy)}" class="hsk-btn-son px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold cursor-pointer shrink-0">🔊 Nghe ví dụ</button>
                      </div>
                      <div class="flex flex-wrap items-end gap-y-2 py-1">${renderRubyExample(exZh, seg, ex.blankAns || '', bilingual)}</div>
                      ${exVi ? `<div class="text-sm sm:text-base font-semibold text-slate-700 dark:text-slate-200 pt-2 border-t border-amber-900/10">→ ${escapeHtml(exVi)}</div>` : ''}
                    </div>
                  ` : ''}

                  ${g.content ? `
                    <div class="space-y-2 pt-1">
                      <div class="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">Từ khóa thường gặp</div>
                      <div class="flex flex-wrap items-center gap-1.5 text-sm">${renderSegmentedContent(g.content, seg, bilingual)}</div>
                    </div>
                  ` : ''}

                  ${(!g.pattern && !exZh) ? `<div class="text-sm font-semibold text-slate-600 dark:text-slate-300 leading-relaxed">${getGrammarTipByGroup(g.group)}</div>` : ''}

                  ${(!showAll && slice.length > 1) ? `
                    <div class="pt-4 border-t border-amber-900/10 dark:border-slate-700/60 flex items-center justify-between gap-2">
                      <button type="button" id="hskGrammarPrevBtn" ${curIdx <= 0 ? 'disabled' : ''} class="hsk-btn-paper px-4 py-2.5 rounded-xl text-sm font-extrabold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed">← Điểm trước</button>
                      <span class="text-sm font-extrabold text-slate-600 dark:text-slate-300">${curIdx + 1} / ${slice.length}</span>
                      <button type="button" id="hskGrammarNextBtn" ${curIdx >= slice.length - 1 ? 'disabled' : ''} class="hsk-btn-son px-5 py-2.5 rounded-xl text-sm font-extrabold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed">Điểm sau →</button>
                    </div>
                  ` : ''}
                </article>`;
            }).join('')}
          </div>

          ${gramTopic && !hasGramQuiz ? '' : `
          <!-- RIGHT: BƯỚC 2 · LUYỆN TẬP TẬP TRUNG TỪNG CÂU -->
          <aside class="space-y-4 min-w-0 hsk-pinyin-sticky">
            ${hasGramQuiz ? `
              <section id="hskGrammarMiniQuiz" class="hsk-paper-card p-5 sm:p-6 space-y-4">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span class="px-2.5 py-0.5 rounded-full text-[11px] font-black tracking-wide uppercase" style="background:rgba(166,43,33,0.1);color:#A62B21">Bước 2 · Thực hành</span>
                    <h2 class="text-lg font-extrabold mt-1" style="font-family:'Lora',Georgia,serif;color:#2C221E">Luyện nhanh đạt ≥ 67%</h2>
                  </div>
                  <div class="text-right shrink-0">
                    <div class="text-lg font-black ${quizPct >= 67 && quizAnsweredCount === quizTotalCount ? 'text-emerald-600' : ''}" style="${quizPct >= 67 && quizAnsweredCount === quizTotalCount ? '' : 'color:#A62B21'}">${quizCorrectCount}/${quizTotalCount}</div>
                    <div class="text-[11px] font-bold text-slate-500">${quizAnsweredCount}/${quizTotalCount} đã trả lời</div>
                  </div>
                </div>

                <div class="grid grid-cols-3 gap-2">
                  ${[
                    { id: 'blank', label: '📝 Điền từ' },
                    { id: 'tiles', label: '🧩 Ghép câu' },
                    { id: 'audio', label: '🎧 Nghe ghép' }
                  ].map(m => `
                    <button type="button" data-gquiz-mode="${m.id}" class="px-2.5 py-2 rounded-xl text-xs font-extrabold border cursor-pointer transition ${localState.grammarQuizMode === m.id ? 'text-white border-[#A62B21]' : 'hsk-sub-card hover:border-amber-600/40'}" ${localState.grammarQuizMode === m.id ? 'style="background:#A62B21"' : ''}>${m.label}</button>
                  `).join('')}
                </div>

                <!-- STEPPER DOTS 1..6 -->
                <div class="flex items-center gap-1.5" role="tablist" aria-label="Chọn câu luyện tập">
                  ${localState.grammarQuizQs.map((qq, qi) => {
                    const isAns = (qq.mode === 'tiles' || qq.mode === 'audio') ? !!qq.checked : !!qq.picked;
                    const isOk = (qq.mode === 'tiles' || qq.mode === 'audio') ? qq.checked === 'ok' : (qq.picked === qq.ans);
                    const isCur = qi === curQIdx;
                    let cls = 'hsk-sub-card text-slate-600';
                    if (isAns) cls = isOk ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-rose-600 text-white border-rose-600';
                    else if (isCur) cls = 'text-white border-[#A62B21]';
                    return `<button type="button" data-gquiz-jump="${qi}" class="flex-1 h-9 rounded-xl border text-xs font-black cursor-pointer transition ${cls}" style="${!isAns && isCur ? 'background:#A62B21;' : ''}${isCur ? 'box-shadow:0 0 0 2px rgba(166,43,33,0.28);' : ''}">${isAns ? (isOk ? '✓' : '✗') : (qi + 1)}</button>`;
                  }).join('')}
                </div>

                ${renderFocusedQuizCard(curQ, curQIdx)}

                <div class="flex items-center justify-between gap-2 pt-1">
                  <button type="button" id="hskGramQPrevBtn" ${curQIdx <= 0 ? 'disabled' : ''} class="hsk-btn-paper px-3.5 py-2 rounded-xl text-xs font-extrabold cursor-pointer disabled:opacity-40">← Câu trước</button>
                  ${curQIdx < quizTotalCount - 1
                    ? `<button type="button" id="hskGramQNextBtn" class="hsk-btn-son px-4 py-2 rounded-xl text-xs font-extrabold cursor-pointer">Câu tiếp (${curQIdx + 2}/${quizTotalCount}) →</button>`
                    : `<button type="button" id="hskGramNewRoundBtn" class="hsk-btn-bronze px-4 py-2 rounded-xl text-xs font-extrabold cursor-pointer">🔄 Đổi bộ khác (Lượt ${localState.grammarQuizRound + 1})</button>`}
                </div>

                ${quizTotalCount > 0 && quizAnsweredCount === quizTotalCount ? `
                  <div id="hskGramPassStamp" class="rounded-xl px-4 py-2.5 text-center text-sm font-black ${quizPct >= 67 ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300' : 'bg-amber-50 text-amber-900 border border-amber-200 dark:bg-amber-950/40 dark:text-amber-300'}">
                    ${quizPct >= 67 ? `通 Đạt chuẩn ${quizCorrectCount}/${quizTotalCount} (${quizPct}%) · Đã lưu tiến độ!` : `Chưa đạt (${quizCorrectCount}/${quizTotalCount} · ${quizPct}%). Thử đổi bộ mới nhé!`}
                  </div>
                ` : ''}
              </section>
            ` : `
              <section class="hsk-paper-card p-5 space-y-2.5">
                <h2 class="hsk-kicker">🪷 Phương pháp học Ngữ pháp HSK</h2>
                <p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">1) Bấm <strong>🔊 Nghe ví dụ</strong> bên trái để quen nhịp câu.</p>
                <p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">2) Chạm bất kỳ chữ Hán nào để tra Pinyin, Hán-Việt và nghĩa tức thì.</p>
                <p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">3) Bấm <strong>Đánh dấu xong</strong> sau khi hiểu công thức.</p>
              </section>
            `}
          </aside>
          `}
        </div>
      </div>
    `;

    const gRateBtn = document.getElementById('hskGrammarRateBtn');
    if (gRateBtn) gRateBtn.addEventListener('click', () => {
      localState.vocabSpeechRate = localState.vocabSpeechRate < 1 ? 1.0 : 0.75;
      renderGrammarTab(body, ctx);
    });
    const gBilToggle = document.getElementById('hskGrammarBilingualToggle');
    if (gBilToggle) gBilToggle.addEventListener('click', () => {
      localState.grammarBilingualManual = true;
      localState.grammarBilingual = !localState.grammarBilingual;
      try { localStorage.setItem('hsk_grammar_bilingual_v1', localState.grammarBilingual ? '1' : '0'); } catch (_) {}
      renderGrammarTab(body, ctx);
    });
    const gListToggle = document.getElementById('hskGramListToggleBtn');
    if (gListToggle) gListToggle.addEventListener('click', () => {
      localState.grammarListOpen = !localState.grammarListOpen;
      renderGrammarTab(body, ctx);
    });
    body.querySelectorAll('[data-gram-focus-idx]').forEach(btn => {
      btn.addEventListener('click', () => {
        localState.grammarFocusIdx = Number(btn.getAttribute('data-gram-focus-idx')) || 0;
        localState.grammarShowAll = false;
        localState.grammarListOpen = false;
        localState.grammarLookupToken = null;
        renderGrammarTab(body, ctx);
      });
    });
    body.querySelectorAll('[data-gquiz-jump]').forEach(btn => {
      btn.addEventListener('click', () => {
        localState.grammarQuizIdx = Number(btn.getAttribute('data-gquiz-jump')) || 0;
        renderGrammarTab(body, ctx);
      });
    });
    const gQPrev = document.getElementById('hskGramQPrevBtn');
    if (gQPrev) gQPrev.addEventListener('click', () => {
      localState.grammarQuizIdx = Math.max(0, (localState.grammarQuizIdx || 0) - 1);
      renderGrammarTab(body, ctx);
    });
    const gQNext = document.getElementById('hskGramQNextBtn');
    if (gQNext) gQNext.addEventListener('click', () => {
      localState.grammarQuizIdx = Math.min(Math.max(0, localState.grammarQuizQs.length - 1), (localState.grammarQuizIdx || 0) + 1);
      renderGrammarTab(body, ctx);
    });
    const gViewToggle = document.getElementById('hskGrammarViewToggle');
    if (gViewToggle) gViewToggle.addEventListener('click', () => {
      localState.grammarShowAll = !localState.grammarShowAll;
      renderGrammarTab(body, ctx);
    });
    const gPrev = document.getElementById('hskGrammarPrevBtn');
    if (gPrev) gPrev.addEventListener('click', () => {
      localState.grammarFocusIdx = Math.max(0, localState.grammarFocusIdx - 1);
      localState.grammarLookupToken = null;
      renderGrammarTab(body, ctx);
    });
    const gNext = document.getElementById('hskGrammarNextBtn');
    if (gNext) gNext.addEventListener('click', () => {
      localState.grammarFocusIdx = Math.min(Math.max(0, slice.length - 1), localState.grammarFocusIdx + 1);
      localState.grammarLookupToken = null;
      renderGrammarTab(body, ctx);
    });
    body.querySelectorAll('[data-hsk-glv]').forEach(btn => {
      btn.addEventListener('click', () => {
        localState.grammarLevel = Number(btn.getAttribute('data-hsk-glv')) || 0;
        renderGrammarTab(body, ctx);
      });
    });
    const gSearch = document.getElementById('hskGrammarSearchInput');
    if (gSearch) gSearch.addEventListener('input', () => {
      const sel = gSearch.selectionStart;
      localState.grammarQuery = gSearch.value;
      renderGrammarTab(body, ctx).then(() => {
        const nextInp = document.getElementById('hskGrammarSearchInput');
        if (nextInp) {
          nextInp.focus();
          if (typeof sel === 'number') { try { nextInp.setSelectionRange(sel, sel); } catch (_) {} }
        }
      });
    });
    const persistGrammarQuizScore = () => {
      if (!quizScopeKey || !localState.grammarQuizQs.length) return;
      const allAnswered = localState.grammarQuizQs.every(qq => (qq.mode === 'tiles' || qq.mode === 'audio') ? !!qq.checked : !!qq.picked);
      if (!allAnswered) return;
      const okN = localState.grammarQuizQs.filter(qq => (qq.mode === 'tiles' || qq.mode === 'audio') ? qq.checked === 'ok' : (qq.picked === qq.ans)).length;
      const totalN = localState.grammarQuizQs.length;
      const cur = loadTelemetry();
      const prev = cur.mockScores && cur.mockScores[quizScopeKey];
      const passed = (okN / totalN) >= 0.67;
      cur.mockScores = { ...(cur.mockScores || {}), [quizScopeKey]: { correct: okN, total: totalN, passed, at: Date.now() } };
      saveTelemetry(cur, (!prev || !prev.passed) && passed ? okN * 5 : 0);
    };
    body.querySelectorAll('[data-gquiz-i]').forEach(btn => {
      btn.addEventListener('click', () => {
        const qi = Number(btn.getAttribute('data-gquiz-i'));
        const qItem = localState.grammarQuizQs[qi];
        if (!qItem || qItem.picked) return;
        qItem.picked = btn.getAttribute('data-gquiz-opt');
        persistGrammarQuizScore();
        renderGrammarTab(body, ctx);
      });
    });
    body.querySelectorAll('[data-gquiz-mode]').forEach(btn => {
      btn.addEventListener('click', () => {
        localState.grammarQuizMode = btn.getAttribute('data-gquiz-mode') || 'blank';
        localState.grammarQuizRound = 0;
        renderGrammarTab(body, ctx);
      });
    });
    const gNewRoundBtn = document.getElementById('hskGramNewRoundBtn');
    if (gNewRoundBtn) gNewRoundBtn.addEventListener('click', () => {
      localState.grammarQuizRound += 1;
      renderGrammarTab(body, ctx);
    });
    body.querySelectorAll('[data-gtile-add]').forEach(btn => {
      btn.addEventListener('click', () => {
        const [qi, ti] = (btn.getAttribute('data-gtile-add') || '').split('-').map(Number);
        const qItem = localState.grammarQuizQs[qi];
        if (!qItem || qItem.checked || qItem.pickedIndices.includes(ti)) return;
        qItem.pickedIndices.push(ti);
        renderGrammarTab(body, ctx);
      });
    });
    body.querySelectorAll('[data-gtile-rm]').forEach(btn => {
      btn.addEventListener('click', () => {
        const [qi, pos] = (btn.getAttribute('data-gtile-rm') || '').split('-').map(Number);
        const qItem = localState.grammarQuizQs[qi];
        if (!qItem || qItem.checked) return;
        qItem.pickedIndices.splice(pos, 1);
        renderGrammarTab(body, ctx);
      });
    });
    body.querySelectorAll('[data-gtile-clear]').forEach(btn => {
      btn.addEventListener('click', () => {
        const qi = Number(btn.getAttribute('data-gtile-clear'));
        const qItem = localState.grammarQuizQs[qi];
        if (!qItem || qItem.checked) return;
        qItem.pickedIndices = [];
        renderGrammarTab(body, ctx);
      });
    });
    body.querySelectorAll('[data-gtile-check]').forEach(btn => {
      btn.addEventListener('click', () => {
        const qi = Number(btn.getAttribute('data-gtile-check'));
        const qItem = localState.grammarQuizQs[qi];
        if (!qItem || qItem.checked) return;
        const built = qItem.pickedIndices.map(ti => qItem.tiles[ti]).join('');
        qItem.checked = built === qItem.targetJoined ? 'ok' : 'bad';
        persistGrammarQuizScore();
        renderGrammarTab(body, ctx);
      });
    });
    body.querySelectorAll('[data-play-gram-py]').forEach(btn => {
      btn.addEventListener('click', () => {
        ctx.playCharAudio({
          s: btn.getAttribute('data-play-gram-zh') || '',
          p: btn.getAttribute('data-play-gram-py') || ''
        }, { rate: localState.vocabSpeechRate || 1.0 });
      });
    });
    bindMissCharAudio(body, ctx, seg);
    body.querySelectorAll('[data-seg-tok]').forEach(btn => {
      btn.addEventListener('click', () => {
        try {
          localState.grammarLookupToken = JSON.parse(btn.getAttribute('data-seg-tok'));
          ctx.playCharAudio({ p: localState.grammarLookupToken.p || '' });
          renderGrammarTab(body, ctx);
        } catch (_) {}
      });
    });
    body.querySelectorAll('[data-done-gram]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = Number(btn.getAttribute('data-done-gram'));
        const cur = loadTelemetry();
        const set = new Set(cur.completedGrammar || []);
        let xpGain = 0;
        if (set.has(id)) set.delete(id);
        else { set.add(id); xpGain = 15; }
        cur.completedGrammar = Array.from(set);
        saveTelemetry(cur, xpGain);
        renderGrammarTab(body, ctx);
      });
    });

    const tokW = document.getElementById('hskTokWriteBtn');
    if (tokW && localState.grammarLookupToken) {
      tokW.addEventListener('click', () => {
        const ch = Array.from(localState.grammarLookupToken.text).find(c => /[\u4e00-\u9fff]/.test(c));
        if (ch) ctx.openCharStroke(ch, localState.grammarLevel || 1);
      });
    }
    const tokC = document.getElementById('hskTokCloseBtn');
    if (tokC) tokC.addEventListener('click', () => { localState.grammarLookupToken = null; renderGrammarTab(body, ctx); });
  }

  // =========================================================================
  // TAB: FSRS V5 SPACED REPETITION REVIEW
  // =========================================================================

  async function seedStarterDeck(lv) {
    const list = await ensureVocabTier(lv);
    const cur = loadTelemetry();
    const learned = new Set(cur.learnedWords || []);
    let added = 0;
    for (let i = 0; i < list.length && added < 10; i++) {
      const w = list[i];
      if (!cur.srsDeck[w.s]) {
        const card = scheduleHskCard(null, w, 1);
        card.nextReview = Date.now() - 1000; // Ready to review immediately
        cur.srsDeck[w.s] = card;
        learned.add(w.s);
        added += 1;
      }
    }
    cur.learnedWords = Array.from(learned);
    saveTelemetry(cur, 0);
  }

  async function renderSrsTab(body, ctx) {
    const tel = loadTelemetry();
    const deckValues = Object.values(tel.srsDeck || {});
    const now = Date.now();
    const dueCards = deckValues
      .filter(c => !c.nextReview || Number(c.nextReview) <= now)
      .sort((a, b) => Number(a.nextReview || 0) - Number(b.nextReview || 0));
    const currentCard = dueCards[0] || null;
    const masteredCount = deckValues.filter(c => (c.interval || 0) >= 3 && (c.reps || 0) >= 2).length;

    body.innerHTML = `
      <div class="max-w-2xl mx-auto space-y-4">
        <div class="grid grid-cols-3 gap-2.5 text-center">
          <div class="hsk-paper-card p-3">
            <div class="text-[11px] font-bold text-slate-500">Cần ôn ngay</div>
            <div id="hskSrsDueCount" class="text-2xl font-black" style="color:#A62B21">${dueCards.length}</div>
          </div>
          <div class="hsk-paper-card p-3">
            <div class="text-[11px] font-bold text-slate-500">Tổng thẻ sổ SRS</div>
            <div id="hskSrsTotalCount" class="text-2xl font-black">${deckValues.length}</div>
          </div>
          <div class="hsk-paper-card p-3">
            <div class="text-[11px] font-bold text-slate-500">Nhớ vững (≥3 ngày)</div>
            <div class="text-2xl font-black text-emerald-600">${masteredCount}</div>
          </div>
        </div>

        ${currentCard ? `
          <div class="hsk-paper-card p-6 border-2 text-center space-y-4">
            <div class="flex items-center justify-between text-xs font-bold text-slate-500">
              <span>HSK ${currentCard.lv >= 7 ? '7–9' : currentCard.lv}</span>
              <label class="inline-flex items-center gap-1.5 cursor-pointer">
                <input type="checkbox" id="hskSrsShowPyChk" ${localState.srsShowPinyin ? 'checked' : ''} class="accent-rose-600">
                <span>Hiện Pinyin gợi ý</span>
              </label>
            </div>

            <div class="py-4 space-y-2">
              <div id="hskSrsCardChar" class="text-5xl font-black text-slate-900 dark:text-white">${escapeHtml(currentCard.s)}</div>
              ${localState.srsShowPinyin ? `<div class="text-base font-extrabold text-amber-700 dark:text-amber-300">${escapeHtml(currentCard.p)}</div>` : ''}
              <div class="flex justify-center gap-2 pt-2">
                <button type="button" id="hskSrsAudioBtn" class="hsk-btn-son px-3.5 py-1.5 rounded-full text-xs font-extrabold cursor-pointer">🔊 Nghe phát âm</button>
                <button type="button" id="hskSrsWriteBtn" class="px-3.5 py-1.5 rounded-full bg-amber-100 text-amber-900 dark:bg-slate-800 dark:text-amber-300 text-xs font-extrabold cursor-pointer">✍️ Viết nét</button>
              </div>
            </div>

            ${localState.srsRevealed ? `
              <div class="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-4">
                <div>
                  <div class="text-xs font-extrabold text-rose-700 dark:text-amber-300 uppercase">Hán Việt: ${escapeHtml(currentCard.hv || '—')}</div>
                  <div class="text-sm font-bold text-slate-800 dark:text-slate-100 mt-1">${escapeHtml(currentCard.vi)}</div>
                </div>
                <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  <button type="button" data-srs-grade="1" class="py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold cursor-pointer">Quên (10p)</button>
                  <button type="button" data-srs-grade="2" class="py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-extrabold cursor-pointer">Khó</button>
                  <button type="button" data-srs-grade="3" class="py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold cursor-pointer">Nhớ tốt</button>
                  <button type="button" data-srs-grade="4" class="py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-extrabold cursor-pointer">Quá dễ</button>
                </div>
              </div>
            ` : `
              <button type="button" id="hskSrsRevealBtn" class="w-full py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 dark:bg-amber-500 dark:text-slate-950 text-white font-extrabold text-sm cursor-pointer">Lật xem nghĩa &amp; Hán Việt</button>
            `}
          </div>
        ` : `
          <div class="rounded-3xl p-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center space-y-3">
            <div class="text-3xl">🎉</div>
            <h3 class="text-base font-extrabold">${deckValues.length ? 'Tuyệt vời! Bạn đã ôn hết thẻ HSK đến hạn hôm nay.' : 'Sổ SRS HSK đang trống — nạp ngay 10 từ đầu tiên nhé!'}</h3>
            <p class="text-xs text-slate-500 dark:text-slate-400">Thuật toán FSRS v5 tự tính ngày ôn lại dựa trên độ nhớ của từng từ.</p>
            <button type="button" id="hskSrsSeedBtn" class="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold cursor-pointer shadow-xs">+ Nạp nhanh 10 từ HSK ${localState.vocabLevel} vào Sổ SRS</button>
          </div>
        `}
      </div>
    `;

    const showPy = document.getElementById('hskSrsShowPyChk');
    if (showPy) showPy.addEventListener('change', () => { localState.srsShowPinyin = showPy.checked; renderSrsTab(body, ctx); });
    const revBtn = document.getElementById('hskSrsRevealBtn');
    if (revBtn) revBtn.addEventListener('click', () => { localState.srsRevealed = true; renderSrsTab(body, ctx); });
    const seedBtn = document.getElementById('hskSrsSeedBtn');
    if (seedBtn) seedBtn.addEventListener('click', async () => {
      await seedStarterDeck(localState.vocabLevel);
      localState.srsRevealed = false;
      renderSrsTab(body, ctx);
    });
    if (currentCard) {
      const aBtn = document.getElementById('hskSrsAudioBtn');
      if (aBtn) aBtn.addEventListener('click', () => ctx.playCharAudio(currentCard));
      const wBtn = document.getElementById('hskSrsWriteBtn');
      if (wBtn) wBtn.addEventListener('click', () => {
        const ch = Array.from(currentCard.s).find(c => /[\u4e00-\u9fff]/.test(c));
        if (ch) ctx.openCharStroke(ch, currentCard.lv || 1);
      });
      body.querySelectorAll('[data-srs-grade]').forEach(btn => {
        btn.addEventListener('click', () => {
          const grade = Number(btn.getAttribute('data-srs-grade')) || 3;
          const cur = loadTelemetry();
          cur.srsDeck[currentCard.s] = scheduleHskCard(cur.srsDeck[currentCard.s], currentCard, grade);
          saveTelemetry(cur, grade >= 2 ? 12 : 4);
          localState.srsRevealed = false;
          renderSrsTab(body, ctx);
        });
      });
    }
  }

  async function render(tab, body, ctx) {
    if (ctx && Number(ctx.level) >= 1 && Number(ctx.level) <= 7) {
      const lv = Number(ctx.level);
      localState.vocabLevel = lv;
      localState.grammarLevel = lv;
      localState.vocabPage = 1;
    }
    if (tab === 'vocab') return renderVocabTab(body, ctx);
    if (tab === 'grammar') return renderGrammarTab(body, ctx);
    if (tab === 'srs') return renderSrsTab(body, ctx);
  }

  return {
    render,
    loadTelemetry,
    saveTelemetry,
    scheduleHskCard,
    seedStarterDeck
  };
});
