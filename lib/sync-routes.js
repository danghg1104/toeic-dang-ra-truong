const fs = require('fs');

function mergeArrayRecordMap(baseMap = {}, incomingMap = {}) {
  const out = {};
  const allKeys = new Set([...Object.keys(baseMap || {}), ...Object.keys(incomingMap || {})]);
  allKeys.forEach(k => {
    const a = Array.isArray(baseMap?.[k]) ? baseMap[k] : [];
    const b = Array.isArray(incomingMap?.[k]) ? incomingMap[k] : [];
    out[k] = Array.from(new Set([...a, ...b]));
  });
  return out;
}

function mergeScoreBucket(baseObj = {}, incomingObj = {}) {
  const out = {};
  const allKeys = new Set([...Object.keys(baseObj || {}), ...Object.keys(incomingObj || {})]);
  allKeys.forEach(k => {
    out[k] = Math.max(Number(baseObj?.[k] || 0), Number(incomingObj?.[k] || 0));
  });
  return out;
}

function mergeDedupAttempts(aList = [], bList = [], keyFn, limit) {
  const map = new Map();
  [...(Array.isArray(aList) ? aList : []), ...(Array.isArray(bList) ? bList : [])].forEach(item => {
    if (!item || typeof item !== 'object' || !item.id) return;
    map.set(keyFn(item), item);
  });
  return Array.from(map.values())
    .sort((x, y) => Number(y.ts || 0) - Number(x.ts || 0))
    .slice(0, limit);
}

function mergeThptTelemetry(curT = {}, incT = {}) {
  const safeCur = (curT && typeof curT === 'object') ? curT : {};
  const safeInc = (incT && typeof incT === 'object') ? incT : {};
  const mergeArr = (a, b) => Array.from(new Set([...(Array.isArray(a) ? a : []), ...(Array.isArray(b) ? b : [])]));

  const wrongMap = new Map();
  (Array.isArray(safeCur.wrongQuestions) ? safeCur.wrongQuestions : []).forEach(w => {
    if (w && w.qId) wrongMap.set(w.qId, w);
  });
  const clearedSet = new Set([
    ...(Array.isArray(safeCur.clearedWrongIds) ? safeCur.clearedWrongIds : []),
    ...(Array.isArray(safeInc.clearedWrongIds) ? safeInc.clearedWrongIds : [])
  ]);
  clearedSet.forEach(id => wrongMap.delete(id));
  (Array.isArray(safeInc.wrongQuestions) ? safeInc.wrongQuestions : []).forEach(w => {
    if (w && w.qId) {
      clearedSet.delete(w.qId);
      wrongMap.set(w.qId, w);
    }
  });

  const curScores = (safeCur.mockScores && typeof safeCur.mockScores === 'object') ? safeCur.mockScores : {};
  const incScores = (safeInc.mockScores && typeof safeInc.mockScores === 'object') ? safeInc.mockScores : {};
  const mockScores = {};
  new Set([...Object.keys(curScores), ...Object.keys(incScores)]).forEach(examId => {
    const a = curScores[examId] || {};
    const b = incScores[examId] || {};
    const aTs = Date.parse(a.updatedAt || '') || 0;
    const bTs = Date.parse(b.updatedAt || '') || 0;
    const newer = bTs >= aTs ? b : a;
    mockScores[examId] = {
      ...a,
      ...b,
      score10: Math.max(Number(a.score10 || 0), Number(b.score10 || 0)),
      lastScore10: newer.lastScore10 ?? Math.max(Number(a.lastScore10 || 0), Number(b.lastScore10 || 0)),
      attempts: Math.max(Number(a.attempts || 0), Number(b.attempts || 0)),
      updatedAt: newer.updatedAt || b.updatedAt || a.updatedAt || ''
    };
  });

  const curDeck = (safeCur.fsrsDeck && typeof safeCur.fsrsDeck === 'object') ? safeCur.fsrsDeck : {};
  const incDeck = (safeInc.fsrsDeck && typeof safeInc.fsrsDeck === 'object') ? safeInc.fsrsDeck : {};
  const fsrsDeck = {};
  new Set([...Object.keys(curDeck), ...Object.keys(incDeck)]).forEach(cardId => {
    const a = curDeck[cardId];
    const b = incDeck[cardId];
    if (!a) { fsrsDeck[cardId] = b; return; }
    if (!b) { fsrsDeck[cardId] = a; return; }
    const aRev = Number(a.lastReview || a.nextReview || 0);
    const bRev = Number(b.lastReview || b.nextReview || 0);
    fsrsDeck[cardId] = bRev >= aRev ? { ...a, ...b } : { ...b, ...a };
  });

  return {
    completedSteps: mergeArr(safeCur.completedSteps, safeInc.completedSteps),
    passedChecks: mergeArr(safeCur.passedChecks, safeInc.passedChecks).map(Number).filter(n => n >= 1 && n <= 10),
    targetScore: String(safeInc.targetScore || safeCur.targetScore || '8.5'),
    examDate: String(safeInc.examDate || safeCur.examDate || ''),
    wrongQuestions: Array.from(wrongMap.values()).slice(-120),
    clearedWrongIds: Array.from(clearedSet).slice(-200),
    mockScores,
    fsrsDeck
  };
}

function mergeHskTelemetry(curH = {}, incH = {}) {
  const safeCur = (curH && typeof curH === 'object') ? curH : {};
  const safeInc = (incH && typeof incH === 'object') ? incH : {};
  const mergeArr = (a, b, limit) => {
    const out = Array.from(new Set([...(Array.isArray(a) ? a : []), ...(Array.isArray(b) ? b : [])]));
    return limit ? out.slice(-limit) : out;
  };

  const curStrokes = (safeCur.masteredStrokes && typeof safeCur.masteredStrokes === 'object') ? safeCur.masteredStrokes : {};
  const incStrokes = (safeInc.masteredStrokes && typeof safeInc.masteredStrokes === 'object') ? safeInc.masteredStrokes : {};
  const masteredStrokes = {};
  new Set([...Object.keys(curStrokes), ...Object.keys(incStrokes)]).forEach(ch => {
    const a = curStrokes[ch];
    const b = incStrokes[ch];
    if (!a) { masteredStrokes[ch] = b; return; }
    if (!b) { masteredStrokes[ch] = a; return; }
    masteredStrokes[ch] = {
      score: Math.max(Number(a.score || 0), Number(b.score || 0)),
      at: Math.max(Number(a.at || 0), Number(b.at || 0))
    };
  });

  const curDeck = (safeCur.srsDeck && typeof safeCur.srsDeck === 'object') ? safeCur.srsDeck : {};
  const incDeck = (safeInc.srsDeck && typeof safeInc.srsDeck === 'object') ? safeInc.srsDeck : {};
  const srsDeck = {};
  new Set([...Object.keys(curDeck), ...Object.keys(incDeck)]).forEach(id => {
    const a = curDeck[id];
    const b = incDeck[id];
    if (!a) { srsDeck[id] = b; return; }
    if (!b) { srsDeck[id] = a; return; }
    const aRev = Number(a.lastReview || a.nextReview || 0);
    const bRev = Number(b.lastReview || b.nextReview || 0);
    srsDeck[id] = bRev >= aRev ? { ...a, ...b } : { ...b, ...a };
  });

  return {
    activeLevel: Number(safeInc.activeLevel || safeCur.activeLevel || 1),
    placementLevel: Math.max(Number(safeCur.placementLevel || 0), Number(safeInc.placementLevel || 0)),
    learnedWords: mergeArr(safeCur.learnedWords, safeInc.learnedWords, 12000),
    completedGrammar: mergeArr(safeCur.completedGrammar, safeInc.completedGrammar, 800),
    masteredStrokes,
    srsDeck,
    skillRadar: (safeInc.skillRadar && typeof safeInc.skillRadar === 'object') ? safeInc.skillRadar : (safeCur.skillRadar || null),
    mockScores: {
      ...(safeCur.mockScores && typeof safeCur.mockScores === 'object' ? safeCur.mockScores : {}),
      ...(safeInc.mockScores && typeof safeInc.mockScores === 'object' ? safeInc.mockScores : {})
    }
  };
}

function createSyncService({
  syncFile,
  getCorsHeaders,
  parseJsonBody,
  getAuthenticatedUserId,
  loadUserProfile,
  saveUserProfile,
  getVietnamDateString,
  calculateUserStreak
}) {
  const sseClients = new Set();

  function broadcastSyncEvent(eventData) {
    const msg = `data: ${JSON.stringify(eventData)}\n\n`;
    for (const client of sseClients) {
      try {
        if (client.userId && eventData.userId && client.userId === eventData.userId) {
          client.write(msg);
        }
      } catch (e) {
        sseClients.delete(client);
      }
    }
  }

  // Giữ kết nối SSE luôn sống
  const keepAliveTimer = setInterval(() => {
    for (const client of sseClients) {
      try {
        client.write(': keepalive\n\n');
      } catch (e) {
        sseClients.delete(client);
      }
    }
  }, 20000);
  if (typeof keepAliveTimer.unref === 'function') keepAliveTimer.unref();

  // Đọc dữ liệu đồng bộ chung
  function loadSyncStore() {
    try {
      if (fs.existsSync(syncFile)) {
        return JSON.parse(fs.readFileSync(syncFile, 'utf8'));
      }
    } catch (err) {
      console.warn('Warning reading sync store:', err.message);
    }
    return {
      lastUpdated: Date.now(),
      state: { xp: 0, streak: 0, vocabLearned: 0, dictationDone: 0, grammarDone: 0, readDone: 0, listenDone: 0, studyMinutes: 0 },
      learnedVocabItems: [],
      savedVocabItems: [],
      takeNotesList: [],
      savedGrammarNotes: [],
      savedWords: [],
      copyingHistory: [],
      cefrTelemetry: {
        writingDone: {},
        speakingDone: {},
        swwHistory: { bestWriting: {}, bestSpeaking: {}, mistakeCounts: {}, recent: [], ieltsAttempts: [] }
      },
      thptTelemetry: {
        completedSteps: [],
        passedChecks: [],
        targetScore: '8.5',
        examDate: '',
        wrongQuestions: [],
        clearedWrongIds: [],
        mockScores: {},
        fsrsDeck: {}
      },
      hskTelemetry: {
        activeLevel: 1,
        placementLevel: 0,
        learnedWords: [],
        completedGrammar: [],
        masteredStrokes: {},
        srsDeck: {},
        mockScores: {}
      }
    };
  }

  // Lưu và hợp nhất dữ liệu đồng bộ
  function saveAndMergeSyncStore(incoming) {
    const userId = incoming.userId;
    if (!userId) return null;
    const current = loadUserProfile(userId);
    const merged = { ...current };

    merged.lastUpdated = Date.now();
    merged.lastSourceDevice = incoming.deviceName || 'Thiết bị';
    merged.lastDeviceId = incoming.deviceId || 'unknown';
    merged.lastUserId = userId;

    // Hợp nhất metrics state (lấy giá trị lớn nhất)
    if (incoming.state) {
      merged.state = {
        xp: Math.max(current.state?.xp || 0, incoming.state.xp || 0),
        vocabLearned: Math.max(current.state?.vocabLearned || 0, incoming.state.vocabLearned || 0),
        dictationDone: Math.max(current.state?.dictationDone || 0, incoming.state.dictationDone || 0),
        grammarDone: Math.max(current.state?.grammarDone || 0, incoming.state.grammarDone || 0),
        grammarTotalAnswers: Math.max(current.state?.grammarTotalAnswers || 0, incoming.state.grammarTotalAnswers || 0),
        grammarCorrectAnswers: Math.max(current.state?.grammarCorrectAnswers || 0, incoming.state.grammarCorrectAnswers || 0),
        readDone: Math.max(current.state?.readDone || 0, incoming.state.readDone || 0),
        readTotalAnswers: Math.max(current.state?.readTotalAnswers || 0, incoming.state.readTotalAnswers || 0),
        readCorrectAnswers: Math.max(current.state?.readCorrectAnswers || 0, incoming.state.readCorrectAnswers || 0),
        listenDone: Math.max(current.state?.listenDone || 0, incoming.state.listenDone || 0),
        studyMinutes: Math.max(current.state?.studyMinutes || 0, incoming.state.studyMinutes || 0),
        totalAnswers: Math.max(current.state?.totalAnswers || 0, incoming.state.totalAnswers || 0),
        correctAnswers: Math.max(current.state?.correctAnswers || 0, incoming.state.correctAnswers || 0),
        listenTotalAnswers: Math.max(current.state?.listenTotalAnswers || 0, incoming.state.listenTotalAnswers || 0),
        listenCorrectAnswers: Math.max(current.state?.listenCorrectAnswers || 0, incoming.state.listenCorrectAnswers || 0),
        vocabTotalAnswers: Math.max(current.state?.vocabTotalAnswers || 0, incoming.state.vocabTotalAnswers || 0),
        vocabCorrectAnswers: Math.max(current.state?.vocabCorrectAnswers || 0, incoming.state.vocabCorrectAnswers || 0)
      };
    }

    if (incoming.targetScore || incoming.goals?.targetScore) {
      merged.targetScore = incoming.targetScore || incoming.goals?.targetScore;
    }
    if (incoming.examDate || incoming.goals?.examDate) {
      merged.examDate = incoming.examDate || incoming.goals?.examDate;
    }

    // Tự động ghi nhận hoạt động học hôm nay theo giờ Việt Nam
    const hasHskProgress = !!(incoming.hskTelemetry && (
      (Array.isArray(incoming.hskTelemetry.learnedWords) && incoming.hskTelemetry.learnedWords.length > 0) ||
      (Array.isArray(incoming.hskTelemetry.completedGrammar) && incoming.hskTelemetry.completedGrammar.length > 0) ||
      (incoming.hskTelemetry.masteredStrokes && Object.keys(incoming.hskTelemetry.masteredStrokes).length > 0) ||
      (incoming.hskTelemetry.srsDeck && Object.keys(incoming.hskTelemetry.srsDeck).length > 0)
    ));
    const isLearningAction = !!(incoming.action || hasHskProgress || (incoming.learnedVocabItems && incoming.learnedVocabItems.length > 0) || (incoming.state && (incoming.state.vocabLearned > 0 || incoming.state.dictationDone > 0 || incoming.state.grammarDone > 0 || (incoming.state.studyMinutes && incoming.state.studyMinutes >= 2))));
    if (isLearningAction) {
      const todayVn = getVietnamDateString();
      const dates = new Set(merged.activityDates || []);
      dates.add(todayVn);
      merged.activityDates = Array.from(dates).sort();
    }
    const streakInfo = calculateUserStreak(merged.activityDates || []);
    if (!merged.state) merged.state = {};
    merged.state.streak = streakInfo.streak;
    merged.streakInfo = streakInfo;

    // Hợp nhất danh sách từ vựng đã thuộc (Learned Vocab) không trùng lặp
    if (Array.isArray(incoming.learnedVocabItems)) {
      const map = new Map();
      (current.learnedVocabItems || []).forEach(w => map.set((w.word || '').toLowerCase(), w));
      incoming.learnedVocabItems.forEach(w => {
        const key = (w.word || '').toLowerCase();
        if (!map.has(key) || !map.get(key).learnedAt) {
          map.set(key, { ...w, learnedAt: w.learnedAt || new Date().toISOString() });
        }
      });
      merged.learnedVocabItems = Array.from(map.values());
      merged.state.vocabLearned = Math.max(merged.state.vocabLearned, merged.learnedVocabItems.length);
    }

    // Hợp nhất từ vựng đã lưu (kèm xử lý tombstone xóa)
    if (Array.isArray(incoming.savedVocabItems) || Array.isArray(incoming.deletedVocabWords)) {
      const map = new Map();
      (current.savedVocabItems || []).forEach(w => map.set((w.word || '').toLowerCase(), w));
      (incoming.savedVocabItems || []).forEach(w => {
        const k = (w.word || '').toLowerCase();
        if (w.isDeleted) map.delete(k);
        else map.set(k, w);
      });
      if (Array.isArray(incoming.deletedVocabWords)) {
        incoming.deletedVocabWords.forEach(w => map.delete(String(w).toLowerCase()));
      }
      merged.savedVocabItems = Array.from(map.values());
    }

    // Hợp nhất Sổ ghi chép Take Note (Bao gồm hình ảnh base64, xử lý tombstone xóa)
    if (Array.isArray(incoming.takeNotesList) || Array.isArray(incoming.deletedNoteIds)) {
      const map = new Map();
      (current.takeNotesList || []).forEach(n => map.set(n.id, n));
      (incoming.takeNotesList || []).forEach(n => {
        if (n.isDeleted) {
          map.delete(n.id);
        } else if (!map.has(n.id) || (n.updatedAtMs || 0) >= (map.get(n.id).updatedAtMs || 0)) {
          map.set(n.id, n);
        }
      });
      if (Array.isArray(incoming.deletedNoteIds)) {
        incoming.deletedNoteIds.forEach(id => map.delete(id));
      }
      merged.takeNotesList = Array.from(map.values());
    }

    // Hợp nhất câu hỏi ngữ pháp đã lưu (kèm xử lý tombstone xóa)
    if (Array.isArray(incoming.savedGrammarNotes) || Array.isArray(incoming.deletedGrammarQuestions)) {
      const map = new Map();
      (current.savedGrammarNotes || []).forEach(n => map.set(n.q, n));
      (incoming.savedGrammarNotes || []).forEach(n => {
        if (n.isDeleted) map.delete(n.q);
        else map.set(n.q, n);
      });
      if (Array.isArray(incoming.deletedGrammarQuestions)) {
        incoming.deletedGrammarQuestions.forEach(q => map.delete(q));
      }
      merged.savedGrammarNotes = Array.from(map.values());
    }

    // Hợp nhất từ điển đã lưu (kèm xử lý tombstone xóa)
    if (Array.isArray(incoming.savedWords) || Array.isArray(incoming.deletedWordTerms)) {
      const map = new Map();
      (current.savedWords || []).forEach(w => map.set((w.en || '').toLowerCase(), w));
      (incoming.savedWords || []).forEach(w => {
        const k = (w.en || '').toLowerCase();
        if (w.isDeleted) map.delete(k);
        else map.set(k, w);
      });
      if (Array.isArray(incoming.deletedWordTerms)) {
        incoming.deletedWordTerms.forEach(t => map.delete(String(t).toLowerCase()));
      }
      merged.savedWords = Array.from(map.values());
    }

    // Hợp nhất tiến độ CEFR, Grammar Mastery/Progress/Bookmarks & Hồ sơ IELTS
    if (incoming.cefrTelemetry && typeof incoming.cefrTelemetry === 'object') {
      const curT = (current.cefrTelemetry && typeof current.cefrTelemetry === 'object') ? current.cefrTelemetry : {};
      const incT = incoming.cefrTelemetry;
      const curH = (curT.swwHistory && typeof curT.swwHistory === 'object') ? curT.swwHistory : {};
      const incH = (incT.swwHistory && typeof incT.swwHistory === 'object') ? incT.swwHistory : {};
      const mergeArr = (a, b) => Array.from(new Set([...(Array.isArray(a) ? a : []), ...(Array.isArray(b) ? b : [])]));

      const curGm = (curT.grammarMastered && typeof curT.grammarMastered === 'object') ? curT.grammarMastered : {};
      const incGm = (incT.grammarMastered && typeof incT.grammarMastered === 'object') ? incT.grammarMastered : {};
      const mergedGm = {};
      new Set([...Object.keys(curGm), ...Object.keys(incGm)]).forEach(slug => {
        const a = curGm[slug] || {};
        const b = incGm[slug] || {};
        const best = Math.max(Number(a.bestPct || 0), Number(b.bestPct || 0));
        mergedGm[slug] = { ...a, ...b, bestPct: best, passed: best >= 75 };
      });

      const curGp = (curT.grammarProgress && typeof curT.grammarProgress === 'object') ? curT.grammarProgress : {};
      const incGp = (incT.grammarProgress && typeof incT.grammarProgress === 'object') ? incT.grammarProgress : {};
      const mergedGp = {};
      new Set([...Object.keys(curGp), ...Object.keys(incGp)]).forEach(slug => {
        const a = (curGp[slug] && typeof curGp[slug] === 'object') ? curGp[slug] : {};
        const b = (incGp[slug] && typeof incGp[slug] === 'object') ? incGp[slug] : {};
        mergedGp[slug] = {
          ...a,
          ...b,
          questionStatusMap: { ...(a.questionStatusMap || {}), ...(b.questionStatusMap || {}) },
          flaggedQuestions: mergeArr(a.flaggedQuestions, b.flaggedQuestions),
          currentQuestionIndex: Math.max(Number(a.currentQuestionIndex || 0), Number(b.currentQuestionIndex || 0))
        };
      });

      const curGb = (curT.grammarBookmarks && typeof curT.grammarBookmarks === 'object') ? curT.grammarBookmarks : {};
      const incGb = (incT.grammarBookmarks && typeof incT.grammarBookmarks === 'object') ? incT.grammarBookmarks : {};

      merged.cefrTelemetry = {
        ...curT,
        completedSteps: mergeArr(curT.completedSteps, incT.completedSteps),
        passedChecks: mergeArr(curT.passedChecks, incT.passedChecks),
        vocabMastered: mergeArr(curT.vocabMastered, incT.vocabMastered),
        vocabRecall: mergeArr(curT.vocabRecall, incT.vocabRecall),
        grammarMastered: mergedGm,
        grammarProgress: mergedGp,
        grammarBookmarks: {
          topics: mergeArr(curGb.topics, incGb.topics),
          questions: mergeArr(curGb.questions, incGb.questions),
          formulas: mergeArr(curGb.formulas, incGb.formulas)
        },
        writingDone: mergeArrayRecordMap(curT.writingDone, incT.writingDone),
        speakingDone: mergeArrayRecordMap(curT.speakingDone, incT.speakingDone),
        swwHistory: {
          bestWriting: mergeScoreBucket(curH.bestWriting, incH.bestWriting),
          bestSpeaking: mergeScoreBucket(curH.bestSpeaking, incH.bestSpeaking),
          mistakeCounts: mergeScoreBucket(curH.mistakeCounts, incH.mistakeCounts),
          recent: mergeDedupAttempts(curH.recent, incH.recent, it => `${it.ts || 0}_${it.id}_${it.kind || 'w'}`, 30),
          ieltsAttempts: mergeDedupAttempts(
            curH.ieltsAttempts,
            incH.ieltsAttempts,
            it => `${it.ts || 0}_${it.id}`,
            50
          ).filter(it => Number.isFinite(Number(it.overall)))
        }
      };
    }

    // Hợp nhất toàn bộ tiến độ THPT Quốc gia (360 bước, Mock Scores, Câu sai Rematch, FSRS THPT)
    if (incoming.thptTelemetry && typeof incoming.thptTelemetry === 'object') {
      merged.thptTelemetry = mergeThptTelemetry(current.thptTelemetry, incoming.thptTelemetry);
    }

    // Hợp nhất tiến độ Tiếng Trung HSK 0-9 (Từ vựng, Chữ nét, Ngữ pháp, Sổ SRS HSK)
    if (incoming.hskTelemetry && typeof incoming.hskTelemetry === 'object') {
      merged.hskTelemetry = mergeHskTelemetry(current.hskTelemetry, incoming.hskTelemetry);
    }

    // Nếu có userId thì lưu riêng biệt vào hồ sơ cá nhân của tài khoản đó
    if (userId) {
      saveUserProfile(userId, merged);
    } else {
      fs.writeFileSync(syncFile, JSON.stringify(merged, null, 2), 'utf8');
    }

    return merged;
  }

  function handleRoutes(req, res, reqPath) {
    if (reqPath === '/api/study-sync/stream') {
      const userId = getAuthenticatedUserId(req);
      if (!userId) {
        res.writeHead(401, {
          'Content-Type': 'application/json; charset=UTF-8',
          'Cache-Control': 'no-store, no-cache, must-revalidate, private',
          ...getCorsHeaders(req)
        });
        res.end(JSON.stringify({ success: false, error: 'Chưa đăng nhập' }));
        return true;
      }

      res.writeHead(200, {
        'Content-Type': 'text/event-stream; charset=UTF-8',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
        ...getCorsHeaders(req)
      });
      res.write(`: connected\n\n`);
      res.userId = userId;
      sseClients.add(res);

      const initData = loadUserProfile(userId);
      res.write(`data: ${JSON.stringify({ type: 'INIT_STATE', data: initData, userId: userId })}\n\n`);

      req.on('close', () => {
        sseClients.delete(res);
      });
      return true;
    }

    if (reqPath === '/api/study-sync' && req.method === 'GET') {
      const userId = getAuthenticatedUserId(req);
      if (!userId) {
        res.writeHead(401, {
          'Content-Type': 'application/json; charset=UTF-8',
          'Cache-Control': 'no-store, no-cache, must-revalidate, private',
          ...getCorsHeaders(req)
        });
        res.end(JSON.stringify({ success: false, error: 'Chưa đăng nhập' }));
        return true;
      }

      const data = loadUserProfile(userId);
      res.writeHead(200, {
        'Content-Type': 'application/json; charset=UTF-8',
        'Cache-Control': 'no-store, no-cache, must-revalidate, private',
        ...getCorsHeaders(req)
      });
      res.end(JSON.stringify({ success: true, data: data }));
      return true;
    }

    if (reqPath === '/api/study-sync' && req.method === 'POST') {
      const userId = getAuthenticatedUserId(req);
      if (!userId) {
        res.writeHead(401, {
          'Content-Type': 'application/json; charset=UTF-8',
          'Cache-Control': 'no-store, no-cache, must-revalidate, private',
          ...getCorsHeaders(req)
        });
        res.end(JSON.stringify({ success: false, error: 'Chưa đăng nhập' }));
        return true;
      }

      parseJsonBody(req, res, payload => {
        payload.userId = userId;
        const merged = saveAndMergeSyncStore(payload);

        // Phát sóng sự kiện Real-time tới đúng các thiết bị của người dùng này
        broadcastSyncEvent({
          type: 'SYNC_UPDATE',
          senderDeviceId: payload.deviceId,
          senderDeviceName: payload.deviceName || 'Thiết bị khác',
          userId: userId,
          action: payload.action || 'LEARN_PROGRESS',
          lastActionWord: payload.lastActionWord || null,
          xpGained: payload.xpGained || 0,
          data: merged,
          timestamp: Date.now()
        });

        res.writeHead(200, {
          'Content-Type': 'application/json; charset=UTF-8',
          'Cache-Control': 'no-store, no-cache, must-revalidate, private',
          ...getCorsHeaders(req)
        });
        res.end(JSON.stringify({ success: true, data: merged }));
      });
      return true;
    }

    return false;
  }

  return {
    loadSyncStore,
    saveAndMergeSyncStore,
    broadcastSyncEvent,
    handleRoutes
  };
}

module.exports = {
  createSyncService
};
