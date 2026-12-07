/**
 * =========================================================================
 * AUTH SYNC MANAGER - MULTI-ACCOUNT NAMESPACE ISOLATION & REALTIME SYNC
 * =========================================================================
 * - Đảm bảo mỗi tài khoản đăng nhập có 1 không gian dữ liệu độc lập tuyệt đối.
 * - Key LocalStorage: cungdang_data_${uid} (cungdang_data_guest cho khách).
 * - Tự động đồng bộ 2 chiều (Optimistic UI + Debounced Server Push + Realtime SSE).
 * - Tự động flush dữ liệu khi người dùng chuyển tab hoặc đóng trình duyệt.
 * - Theo dõi thời gian học thực tế (Active Study Tracker) tự động nhảy số phút.
 * =========================================================================
 */

(function (window) {
    'use strict';

    const AuthSyncManager = {
        debounceTimer: null,
        activeStudyTimer: null,
        lastActivityTimestamp: Date.now(),
        isSyncing: false,
        evtSource: null,
        tabId: (() => {
            try {
                let id = sessionStorage.getItem('asm_tab_id');
                if (!id) { id = 'tab_' + Math.random().toString(36).slice(2, 10); sessionStorage.setItem('asm_tab_id', id); }
                return id;
            } catch (e) { return 'tab_' + Math.random().toString(36).slice(2, 10); }
        })(),

        // ---------------------------------------------------------------------
        // 1. NAMESPACE & STORAGE KEYS
        // ---------------------------------------------------------------------
        getUid() {
            const acc = window.currentUserAccount;
            if (acc && acc.id && !acc.isGuest && !/^guest-\d+$/i.test(acc.id) && !/^acc-guest-\d+$/i.test(acc.id)) {
                return (window.ScopedStorage && typeof window.ScopedStorage.sanitizeUid === 'function')
                    ? window.ScopedStorage.sanitizeUid(acc.id)
                    : String(acc.id).replace(/[^a-zA-Z0-9_-]/g, '_');
            }
            return 'guest';
        },

        getStorageKey() {
            return `cungdang_data_${this.getUid()}`;
        },

        _scopedKey(baseKey) {
            const uid = this.getUid();
            if (window.ScopedStorage && typeof window.ScopedStorage.getKey === 'function') {
                return window.ScopedStorage.getKey(baseKey, uid);
            }
            const scoped = `${baseKey}_${uid}`;
            try {
                if (localStorage.getItem(scoped) === null) {
                    const legacy = localStorage.getItem(baseKey);
                    if (legacy !== null) {
                        localStorage.setItem(scoped, legacy);
                        localStorage.removeItem(baseKey);
                    }
                }
            } catch (e) {}
            return scoped;
        },

        getTodayDateStr() {
            // Chuẩn hóa ngày theo múi giờ Việt Nam (Asia/Ho_Chi_Minh) tránh lật ngày lúc 17h
            return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Ho_Chi_Minh' }).format(new Date());
        },

        // ---------------------------------------------------------------------
        // 2. KHỞI TẠO STATE & DATA SCHEMA CHUẨN
        // ---------------------------------------------------------------------
        getDefaultDataSchema(account = null) {
            const today = this.getTodayDateStr();
            const acc = account || window.currentUserAccount || {};
            return {
                uid: acc.id || 'guest',
                profile: {
                    id: acc.id || 'guest',
                    name: acc.name || 'Học viên',
                    email: acc.email || '',
                    avatar: acc.avatar || '',
                    joinedDate: acc.createdAt || new Date().toISOString()
                },
                goals: {
                    targetScore: acc.targetScore || '600',
                    examDate: acc.examDate || '',
                    thptTargetScore: acc.thptTargetScore || '8.5',
                    thptExamDate: acc.thptExamDate || ''
                },
                stats: {
                    xp: acc.xp || 0,
                    streak: acc.streak || 0,
                    vocabLearned: acc.vocabLearned || 0,
                    grammarDone: acc.grammarDone || 0,
                    grammarTotalAnswers: acc.grammarTotalAnswers || 0,
                    grammarCorrectAnswers: acc.grammarCorrectAnswers || 0,
                    listenDone: acc.listenDone || 0,
                    readDone: acc.readDone || 0,
                    readTotalAnswers: acc.readTotalAnswers || 0,
                    readCorrectAnswers: acc.readCorrectAnswers || 0,
                    dictationDone: acc.dictationDone || 0,
                    studyMinutes: acc.studyMinutes || 0,
                    correctAnswers: acc.correctAnswers || 0,
                    totalAnswers: acc.totalAnswers || 0,
                    listenTotalAnswers: acc.listenTotalAnswers || 0,
                    listenCorrectAnswers: acc.listenCorrectAnswers || 0,
                    activityDates: []
                },
                dailyMissions: {
                    date: today,
                    tasks: {
                        grammar: { current: 0, target: 20, xp: 10 },
                        vocabReview: { current: 0, target: 10, xp: 10 },
                        vocabNew: { current: 0, target: 10, xp: 10 },
                        listening: { current: 0, target: 10, xp: 10 },
                        reading: { current: 0, target: 10, xp: 10 }
                    }
                },
                skillAccuracy: {
                    grammar: { correct: acc.grammarDone || 0, total: acc.grammarDone || 0, maxTarget: 1500 },
                    vocab: { correct: 0, total: 0, maxTarget: 4514 },
                    listening: { correct: acc.listenDone || 0, total: acc.listenDone || 0, maxTarget: 2100 },
                    reading: { correct: 0, total: 0, maxTarget: 2100 }
                },
                learningData: {
                    learnedVocabItems: [],
                    savedVocabItems: [],
                    takeNotesList: [],
                    savedGrammarNotes: [],
                    savedWords: []
                },
                lastUpdated: Date.now()
            };
        },

        // Đọc dữ liệu local theo namespace của tài khoản hiện tại
        loadLocalData() {
            try {
                const key = this.getStorageKey();
                const raw = localStorage.getItem(key);
                if (raw) {
                    return JSON.parse(raw);
                }
            } catch (e) {
                console.warn('[AuthSyncManager] Lỗi đọc local data:', e);
            }
            return null;
        },

        // Lưu dữ liệu vào local namespace của tài khoản hiện tại
        saveLocalData(data) {
            try {
                const key = this.getStorageKey();
                localStorage.setItem(key, JSON.stringify(data));
            } catch (e) {
                console.warn('[AuthSyncManager] Lỗi ghi local data:', e);
            }
        },

        // ---------------------------------------------------------------------
        // 3. RESET TOÀN BỘ STATE TRÊN GIAO DIỆN (CHỐNG RÒ RỈ DỮ LIỆU KHI ĐỔI ACC)
        // ---------------------------------------------------------------------
        resetMemoryState() {
            if (window.state) {
                window.state.xp = 0;
                window.state.streak = 0;
                window.state.vocabLearned = 0;
                window.state.grammarDone = 0;
                window.state.grammarTotalAnswers = 0;
                window.state.grammarCorrectAnswers = 0;
                window.state.listenDone = 0;
                window.state.readDone = 0;
                window.state.readTotalAnswers = 0;
                window.state.readCorrectAnswers = 0;
                window.state.dictationDone = 0;
                window.state.studyMinutes = 0;
                window.state.correctAnswers = 0;
                window.state.totalAnswers = 0;
                window.state.listenTotalAnswers = 0;
                window.state.listenCorrectAnswers = 0;
                window.state.vocabTotalAnswers = 0;
                window.state.vocabCorrectAnswers = 0;
            }
            if (Array.isArray(window.learnedVocabItems)) window.learnedVocabItems.length = 0;
            if (Array.isArray(window.savedVocabItems)) window.savedVocabItems.length = 0;
            if (Array.isArray(window.savedGrammarNotes)) window.savedGrammarNotes.length = 0;
            if (Array.isArray(window.takeNotesList)) window.takeNotesList.length = 0;

            if (window.VocabularyEngine && typeof window.VocabularyEngine.reloadForActiveUser === 'function') {
                window.VocabularyEngine.reloadForActiveUser();
            }
            if (window.GrammarEngine && typeof window.GrammarEngine.reloadForActiveUser === 'function') {
                window.GrammarEngine.reloadForActiveUser();
            }
            if (window.VietScholarFolio && typeof window.VietScholarFolio.refresh === 'function') {
                window.VietScholarFolio.refresh();
            }
            if (window.SpeakingWritingWorkstation && typeof window.SpeakingWritingWorkstation.reloadForActiveUser === 'function') {
                window.SpeakingWritingWorkstation.reloadForActiveUser();
            }
            if (window.DailyDictationWorkstation && typeof window.DailyDictationWorkstation.reloadForActiveUser === 'function') {
                window.DailyDictationWorkstation.reloadForActiveUser();
            }
            if (typeof window.updateDashboardMetrics === 'function') {
                window.updateDashboardMetrics();
            }
            if (window.DailyTaskManager && typeof window.DailyTaskManager.render === 'function') {
                window.DailyTaskManager.render();
            }
        },

        _mergeHskTelemetry(curH = {}, incH = {}) {
            const safeCur = (curH && typeof curH === 'object') ? curH : {};
            const safeInc = (incH && typeof incH === 'object') ? incH : {};
            const mergeArr = (a, b) => Array.from(new Set([...(Array.isArray(a) ? a : []), ...(Array.isArray(b) ? b : [])]));
            const curS = (safeCur.masteredStrokes && typeof safeCur.masteredStrokes === 'object') ? safeCur.masteredStrokes : {};
            const incS = (safeInc.masteredStrokes && typeof safeInc.masteredStrokes === 'object') ? safeInc.masteredStrokes : {};
            const masteredStrokes = { ...curS };
            Object.keys(incS).forEach(ch => {
                const a = masteredStrokes[ch];
                const b = incS[ch];
                masteredStrokes[ch] = !a ? b : {
                    score: Math.max(Number(a.score || 0), Number(b.score || 0)),
                    at: Math.max(Number(a.at || 0), Number(b.at || 0))
                };
            });
            const curD = (safeCur.srsDeck && typeof safeCur.srsDeck === 'object') ? safeCur.srsDeck : {};
            const incD = (safeInc.srsDeck && typeof safeInc.srsDeck === 'object') ? safeInc.srsDeck : {};
            const srsDeck = { ...curD };
            Object.keys(incD).forEach(id => {
                const a = srsDeck[id];
                const b = incD[id];
                if (!a) { srsDeck[id] = b; return; }
                srsDeck[id] = Number(b.lastReview || 0) >= Number(a.lastReview || 0) ? { ...a, ...b } : { ...b, ...a };
            });
            return {
                activeLevel: Number(safeInc.activeLevel || safeCur.activeLevel || 1),
                placementLevel: Math.max(Number(safeCur.placementLevel || 0), Number(safeInc.placementLevel || 0)),
                learnedWords: mergeArr(safeCur.learnedWords, safeInc.learnedWords),
                completedGrammar: mergeArr(safeCur.completedGrammar, safeInc.completedGrammar),
                masteredStrokes,
                srsDeck,
                skillRadar: (safeInc.skillRadar && typeof safeInc.skillRadar === 'object') ? safeInc.skillRadar : (safeCur.skillRadar || null),
                mockScores: { ...(safeCur.mockScores || {}), ...(safeInc.mockScores || {}) }
            };
        },

        _mergeThptTelemetry(curT = {}, incT = {}) {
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
        },

        // ---------------------------------------------------------------------
        // 4. ÁP DỤNG DỮ LIỆU ĐÃ TẢI VÀO GLOBAL STATE & GIAO DIỆN
        // ---------------------------------------------------------------------
        applyDataToState(data) {
            if (!data) return;
            const s = data.stats || {};
            if (window.state) {
                window.state.xp = s.xp || 0;
                window.state.streak = s.streak || 0;
                window.state.vocabLearned = s.vocabLearned || 0;
                window.state.grammarDone = s.grammarDone || 0;
                window.state.grammarTotalAnswers = s.grammarTotalAnswers || 0;
                window.state.grammarCorrectAnswers = s.grammarCorrectAnswers || 0;
                window.state.listenDone = s.listenDone || 0;
                window.state.readDone = s.readDone || 0;
                window.state.readTotalAnswers = s.readTotalAnswers || 0;
                window.state.readCorrectAnswers = s.readCorrectAnswers || 0;
                window.state.dictationDone = s.dictationDone || 0;
                window.state.studyMinutes = s.studyMinutes || 0;
                window.state.correctAnswers = s.correctAnswers || 0;
                window.state.totalAnswers = s.totalAnswers || 0;
                window.state.listenTotalAnswers = s.listenTotalAnswers || 0;
                window.state.listenCorrectAnswers = s.listenCorrectAnswers || 0;
                window.state.vocabTotalAnswers = s.vocabTotalAnswers || 0;
                window.state.vocabCorrectAnswers = s.vocabCorrectAnswers || 0;
            }

            if (data.goals && window.currentUserAccount) {
                if (data.goals.targetScore) window.currentUserAccount.targetScore = data.goals.targetScore;
                if (data.goals.examDate) window.currentUserAccount.examDate = data.goals.examDate;
                if (data.goals.thptTargetScore) window.currentUserAccount.thptTargetScore = data.goals.thptTargetScore;
                if (data.goals.thptExamDate) window.currentUserAccount.thptExamDate = data.goals.thptExamDate;
            }

            const ld = data.learningData || {};
            window.learnedVocabItems = Array.isArray(ld.learnedVocabItems) ? [...ld.learnedVocabItems] : [];
            window.savedVocabItems = Array.isArray(ld.savedVocabItems) ? [...ld.savedVocabItems] : [];
            window.savedGrammarNotes = Array.isArray(ld.savedGrammarNotes) ? [...ld.savedGrammarNotes] : [];

            if (ld.cefrTelemetry && typeof ld.cefrTelemetry === 'object') {
                const mergeArr = (k, inc, isFullKey = false) => {
                    if (!Array.isArray(inc) || !inc.length) return;
                    try {
                        const sk = isFullKey ? k : this._scopedKey(k);
                        const cur = JSON.parse(localStorage.getItem(sk) || '[]');
                        const merged = Array.from(new Set([...(Array.isArray(cur) ? cur : []), ...inc]));
                        localStorage.setItem(sk, JSON.stringify(merged));
                    } catch (e) {}
                };
                mergeArr('cefr_completed_steps_v1', ld.cefrTelemetry.completedSteps);
                mergeArr(`roadmap_cefr_checks_${this.getUid()}`, ld.cefrTelemetry.passedChecks, true);
                mergeArr('vocab_mastered_words_v1', ld.cefrTelemetry.vocabMastered);
                mergeArr('vocab_recall_words_v1', ld.cefrTelemetry.vocabRecall);
                try {
                    const gmInc = ld.cefrTelemetry.grammarMastered;
                    if (gmInc && typeof gmInc === 'object') {
                        const gmKey = this._scopedKey('grammar_mastered_topics_v1');
                        const gmCur = JSON.parse(localStorage.getItem(gmKey) || '{}') || {};
                        Object.keys(gmInc).forEach(slug => {
                            const best = Math.max(Number(gmCur[slug]?.bestPct || 0), Number(gmInc[slug]?.bestPct || 0));
                            gmCur[slug] = { ...(gmInc[slug] || {}), ...(gmCur[slug] || {}), bestPct: best, passed: best >= 75 };
                        });
                        localStorage.setItem(gmKey, JSON.stringify(gmCur));
                    }
                } catch (e) {}
                try {
                    const gpInc = ld.cefrTelemetry.grammarProgress;
                    if (gpInc && typeof gpInc === 'object') {
                        const uid = this.getUid();
                        Object.keys(gpInc).forEach(slug => {
                            const incItem = gpInc[slug];
                            if (!slug || !incItem || typeof incItem !== 'object') return;
                            const pKey = `grammar_progress_${uid}_${slug}`;
                            let cur = {};
                            try { cur = JSON.parse(localStorage.getItem(pKey) || '{}') || {}; } catch (e) {}
                            const mergedMap = { ...(incItem.questionStatusMap || {}), ...(cur.questionStatusMap || {}) };
                            const mergedFlags = Array.from(new Set([...(cur.flaggedQuestions || []), ...(incItem.flaggedQuestions || [])]));
                            const merged = {
                                ...incItem,
                                ...cur,
                                questionStatusMap: mergedMap,
                                flaggedQuestions: mergedFlags,
                                currentQuestionIndex: Math.max(Number(cur.currentQuestionIndex || 0), Number(incItem.currentQuestionIndex || 0))
                            };
                            localStorage.setItem(pKey, JSON.stringify(merged));
                        });
                    }
                    const gbInc = ld.cefrTelemetry.grammarBookmarks;
                    if (gbInc && typeof gbInc === 'object') {
                        const gbKey = this._scopedKey('grammar_saved_bookmarks');
                        let cur = { topics: [], questions: [], formulas: [] };
                        try { cur = JSON.parse(localStorage.getItem(gbKey) || '{}') || cur; } catch (e) {}
                        const mergedBm = {
                            topics: Array.from(new Set([...(cur.topics || []), ...(gbInc.topics || [])])),
                            questions: Array.from(new Set([...(cur.questions || []), ...(gbInc.questions || [])])),
                            formulas: Array.from(new Set([...(cur.formulas || []), ...(gbInc.formulas || [])]))
                        };
                        localStorage.setItem(gbKey, JSON.stringify(mergedBm));
                    }
                } catch (e) {}
                const mergeMapArr = (k, inc) => {
                    if (!inc || typeof inc !== 'object') return;
                    try {
                        const sk = this._scopedKey(k);
                        const cur = JSON.parse(localStorage.getItem(sk) || '{}') || {};
                        Object.keys(inc).forEach(lv => {
                            cur[lv] = Array.from(new Set([...(Array.isArray(cur[lv]) ? cur[lv] : []), ...(Array.isArray(inc[lv]) ? inc[lv] : [])]));
                        });
                        localStorage.setItem(sk, JSON.stringify(cur));
                    } catch (e) {}
                };
                mergeMapArr('cefr_audio_done_v1', ld.cefrTelemetry.audioDone);
                mergeMapArr('dictation_done_by_level_v1', ld.cefrTelemetry.dictationDone);
                mergeMapArr('cefr_writing_done_v1', ld.cefrTelemetry.writingDone);
                mergeMapArr('cefr_speaking_done_v1', ld.cefrTelemetry.speakingDone);
                if (ld.cefrTelemetry.swwHistory && typeof ld.cefrTelemetry.swwHistory === 'object') {
                    try {
                        const hk = this._scopedKey('cefr_sww_history_v1');
                        const cur = JSON.parse(localStorage.getItem(hk) || '{}') || {};
                        const inc = ld.cefrTelemetry.swwHistory;
                        const maxMap = (a = {}, b = {}) => {
                            const out = { ...a };
                            Object.keys(b || {}).forEach(k => {
                                out[k] = Math.max(Number(out[k] || 0), Number(b[k] || 0));
                            });
                            return out;
                        };
                        const dedupe = (a = [], b = [], keyFn, limit) => {
                            const m = new Map();
                            [...(Array.isArray(a) ? a : []), ...(Array.isArray(b) ? b : [])].forEach(it => {
                                if (it && it.id) m.set(keyFn(it), it);
                            });
                            return Array.from(m.values()).sort((x, y) => Number(y.ts || 0) - Number(x.ts || 0)).slice(0, limit);
                        };
                        const mergedHist = {
                            bestWriting: maxMap(cur.bestWriting, inc.bestWriting),
                            bestSpeaking: maxMap(cur.bestSpeaking, inc.bestSpeaking),
                            mistakeCounts: maxMap(cur.mistakeCounts, inc.mistakeCounts),
                            recent: dedupe(cur.recent, inc.recent, it => `${it.ts || 0}_${it.id}_${it.kind || 'w'}`, 30),
                            ieltsAttempts: dedupe(cur.ieltsAttempts, inc.ieltsAttempts, it => `${it.ts || 0}_${it.id}`, 50)
                        };
                        localStorage.setItem(hk, JSON.stringify(mergedHist));
                    } catch (e) {}
                }
            }

            if (ld.hskTelemetry && typeof ld.hskTelemetry === 'object') {
                try {
                    const hskKey = this._scopedKey('hsk_telemetry_v1');
                    const localH = JSON.parse(localStorage.getItem(hskKey) || '{}');
                    const strokeLegacy = JSON.parse(localStorage.getItem('hsk_stroke_mastered_v1') || '{}');
                    localH.masteredStrokes = { ...strokeLegacy, ...(localH.masteredStrokes || {}) };
                    const mergedH = this._mergeHskTelemetry(localH, ld.hskTelemetry);
                    localStorage.setItem(hskKey, JSON.stringify(mergedH));
                    if (mergedH.masteredStrokes) {
                        localStorage.setItem('hsk_stroke_mastered_v1', JSON.stringify(mergedH.masteredStrokes));
                    }
                } catch (e) {}
            }

            if (ld.thptTelemetry && typeof ld.thptTelemetry === 'object') {
                try {
                    const stepsKey = this._scopedKey('thpt_completed_steps_v1');
                    const checksKey = `roadmap_thpt_checks_${this.getUid()}`;
                    const wrongKey = this._scopedKey('thpt_wrong_questions_v1');
                    const clearedKey = this._scopedKey('thpt_cleared_wrong_ids_v1');
                    const scoresKey = this._scopedKey('thpt_mock_scores_v1');
                    const fsrsKey = this._scopedKey('thpt_fsrs_deck');
                    const localT = {
                        completedSteps: JSON.parse(localStorage.getItem(stepsKey) || '[]'),
                        passedChecks: JSON.parse(localStorage.getItem(checksKey) || '[]'),
                        targetScore: window.currentUserAccount?.thptTargetScore || '8.5',
                        examDate: window.currentUserAccount?.thptExamDate || '',
                        wrongQuestions: JSON.parse(localStorage.getItem(wrongKey) || '[]'),
                        clearedWrongIds: JSON.parse(localStorage.getItem(clearedKey) || '[]'),
                        mockScores: JSON.parse(localStorage.getItem(scoresKey) || '{}'),
                        fsrsDeck: JSON.parse(localStorage.getItem(fsrsKey) || '{}')
                    };
                    const mergedT = this._mergeThptTelemetry(localT, ld.thptTelemetry);
                    localStorage.setItem(stepsKey, JSON.stringify(mergedT.completedSteps));
                    localStorage.setItem(checksKey, JSON.stringify(mergedT.passedChecks));
                    localStorage.setItem(wrongKey, JSON.stringify(mergedT.wrongQuestions));
                    localStorage.setItem(clearedKey, JSON.stringify(mergedT.clearedWrongIds));
                    localStorage.setItem(scoresKey, JSON.stringify(mergedT.mockScores));
                    localStorage.setItem(fsrsKey, JSON.stringify(mergedT.fsrsDeck));
                    if (window.currentUserAccount) {
                        if (mergedT.targetScore) window.currentUserAccount.thptTargetScore = mergedT.targetScore;
                        if (mergedT.examDate) window.currentUserAccount.thptExamDate = mergedT.examDate;
                    }
                } catch (e) {}
            }

            if (Array.isArray(ld.takeNotesList) && ld.takeNotesList.length > 0) {
                window.takeNotesList = [...ld.takeNotesList];
                window.activeNoteId = ld.takeNotesList[0].id;
            } else {
                const name = window.currentUserAccount?.name || 'bạn';
                window.takeNotesList = [{
                    id: 'note-1',
                    title: `📝 Ghi chú Part 5 & Bẫy TOEIC 2026`,
                    category: 'Part 5 Bẫy',
                    paper: 'paper-lined',
                    updatedAt: 'Vừa xong',
                    updatedAtMs: Date.now(),
                    content: '<p><strong>[Mẹo Part 5]:</strong> Cẩn thận bẫy từ loại đuôi <em>-ive</em> (initiative, representative) là danh từ!</p>'
                }];
                window.activeNoteId = 'note-1';
            }

            // Đồng bộ DailyTaskManager
            if (data.dailyMissions && window.DailyTaskManager) {
                const todayStr = this.getTodayDateStr();
                if (data.dailyMissions.date === todayStr) {
                    window.DailyTaskManager.saveTasks(data.dailyMissions);
                }
            }

            // Cập nhật toàn bộ giao diện & nạp lại các module theo đúng uid mới
            if (window.VocabularyEngine && typeof window.VocabularyEngine.reloadForActiveUser === 'function') {
                window.VocabularyEngine.reloadForActiveUser();
            }
            if (window.GrammarEngine && typeof window.GrammarEngine.reloadForActiveUser === 'function') {
                window.GrammarEngine.reloadForActiveUser();
            }
            if (window.VietScholarFolio && typeof window.VietScholarFolio.refresh === 'function') {
                window.VietScholarFolio.refresh();
            }
            if (window.SpeakingWritingWorkstation && typeof window.SpeakingWritingWorkstation.reloadForActiveUser === 'function') {
                window.SpeakingWritingWorkstation.reloadForActiveUser();
            }
            if (window.DailyDictationWorkstation && typeof window.DailyDictationWorkstation.reloadForActiveUser === 'function') {
                window.DailyDictationWorkstation.reloadForActiveUser();
            }
            if (typeof window.persistTakeNotes === 'function') window.persistTakeNotes();
            const _isViewOpen = (id) => {
                if (typeof document === 'undefined' || typeof document.getElementById !== 'function') return true;
                const el = document.getElementById('view-' + id);
                return !!(el && !el.classList.contains('hidden'));
            };
            if (_isViewOpen('take-note')) {
                if (typeof window.renderTakeNoteSidebarList === 'function') window.renderTakeNoteSidebarList();
                if (typeof window.loadActiveTakeNoteIntoEditor === 'function') window.loadActiveTakeNoteIntoEditor();
            }
            if (_isViewOpen('tu-vung')) {
                if (typeof window.renderLearnedVocabList === 'function') window.renderLearnedVocabList();
                if (typeof window.renderSavedVocabList === 'function') window.renderSavedVocabList();
                if (typeof window.renderAllVocabGroups === 'function') window.renderAllVocabGroups();
            }
            if (_isViewOpen('ngu-phap') && typeof window.renderAllGrammarGroups === 'function') window.renderAllGrammarGroups();
            if (_isViewOpen('lo-trinh') && window.PersonalizedRoadmapEngine) window.PersonalizedRoadmapEngine.renderRoadmapView();
            if (typeof window.updateDashboardMetrics === 'function') window.updateDashboardMetrics();
            if (window.DailyTaskManager && typeof window.DailyTaskManager.render === 'function') {
                window.DailyTaskManager.render();
            }
            if (window.FloatingTakeNote) {
                window.FloatingTakeNote.syncWithGlobalNotes();
                window.FloatingTakeNote.updateSelectorDropdown();
                window.FloatingTakeNote.loadActiveNote();
            }
        },

        // ---------------------------------------------------------------------
        // 5. CHUYỂN ĐỔI TÀI KHOẢN HOẶC ĐĂNG NHẬP (LẬP TỨC NẠP NAMESPACE MỚI)
        // ---------------------------------------------------------------------
        _migrateGuestDataToUid(targetUid) {
            if (!targetUid || targetUid === 'guest') return;
            try {
                // 1. Chuyển dữ liệu bài học từng chuyên đề grammar_progress_guest_<slug> -> <targetUid>
                const guestPrefix = 'grammar_progress_guest_';
                const guestProgKeys = [];
                for (let i = 0; i < localStorage.length; i++) {
                    const k = localStorage.key(i);
                    if (k && k.startsWith(guestPrefix)) guestProgKeys.push(k);
                }
                guestProgKeys.forEach(gk => {
                    const slug = gk.slice(guestPrefix.length);
                    const uk = `grammar_progress_${targetUid}_${slug}`;
                    try {
                        const gObj = JSON.parse(localStorage.getItem(gk) || '{}') || {};
                        const uObj = JSON.parse(localStorage.getItem(uk) || '{}') || {};
                        const merged = {
                            ...gObj,
                            ...uObj,
                            questionStatusMap: { ...(gObj.questionStatusMap || {}), ...(uObj.questionStatusMap || {}) },
                            flaggedQuestions: Array.from(new Set([...(uObj.flaggedQuestions || []), ...(gObj.flaggedQuestions || [])])),
                            currentQuestionIndex: Math.max(Number(uObj.currentQuestionIndex || 0), Number(gObj.currentQuestionIndex || 0))
                        };
                        localStorage.setItem(uk, JSON.stringify(merged));
                        localStorage.removeItem(gk);
                    } catch (e) {}
                });

                // 2. Chuyển grammar_mastered_topics_v1_guest -> grammar_mastered_topics_v1_<targetUid>
                const gMasterKey = 'grammar_mastered_topics_v1_guest';
                const gMasterRaw = localStorage.getItem(gMasterKey);
                if (gMasterRaw) {
                    const uMasterKey = `grammar_mastered_topics_v1_${targetUid}`;
                    const gMaster = JSON.parse(gMasterRaw || '{}') || {};
                    const uMaster = JSON.parse(localStorage.getItem(uMasterKey) || '{}') || {};
                    Object.keys(gMaster).forEach(slug => {
                        const best = Math.max(Number(uMaster[slug]?.bestPct || 0), Number(gMaster[slug]?.bestPct || 0));
                        uMaster[slug] = { ...(gMaster[slug] || {}), ...(uMaster[slug] || {}), bestPct: best, passed: best >= 75 };
                    });
                    localStorage.setItem(uMasterKey, JSON.stringify(uMaster));
                    localStorage.removeItem(gMasterKey);
                }

                // 3. Chuyển grammar_saved_bookmarks_guest -> grammar_saved_bookmarks_<targetUid>
                const gBmKey = 'grammar_saved_bookmarks_guest';
                const gBmRaw = localStorage.getItem(gBmKey);
                if (gBmRaw) {
                    const uBmKey = `grammar_saved_bookmarks_${targetUid}`;
                    const gBm = JSON.parse(gBmRaw || '{}') || {};
                    const uBm = JSON.parse(localStorage.getItem(uBmKey) || '{}') || {};
                    localStorage.setItem(uBmKey, JSON.stringify({
                        topics: Array.from(new Set([...(uBm.topics || []), ...(gBm.topics || [])])),
                        questions: Array.from(new Set([...(uBm.questions || []), ...(gBm.questions || [])])),
                        formulas: Array.from(new Set([...(uBm.formulas || []), ...(gBm.formulas || [])]))
                    }));
                    localStorage.removeItem(gBmKey);
                }

                // 4. Chuyển stats & savedGrammarNotes từ cungdang_data_guest sang cungdang_data_<targetUid>
                const gDataRaw = localStorage.getItem('cungdang_data_guest');
                if (gDataRaw) {
                    const gData = JSON.parse(gDataRaw);
                    const uKey = `cungdang_data_${targetUid}`;
                    let uData = null;
                    try { uData = JSON.parse(localStorage.getItem(uKey) || 'null'); } catch (e) {}
                    if (!uData) uData = this.getDefaultDataSchema(window.currentUserAccount);
                    const gs = gData?.stats || {};
                    const us = uData.stats || {};
                    Object.keys(gs).forEach(k => {
                        if (typeof gs[k] === 'number') us[k] = Math.max(us[k] || 0, gs[k]);
                    });
                    uData.stats = us;
                    const uNotes = Array.isArray(uData.learningData?.savedGrammarNotes) ? uData.learningData.savedGrammarNotes : [];
                    const gNotes = Array.isArray(gData.learningData?.savedGrammarNotes) ? gData.learningData.savedGrammarNotes : [];
                    const seenNotes = new Set(uNotes.map(n => n && n.q));
                    gNotes.forEach(n => { if (n && !seenNotes.has(n.q)) { seenNotes.add(n.q); uNotes.push(n); } });
                    uData.learningData = uData.learningData || {};
                    uData.learningData.savedGrammarNotes = uNotes;
                    localStorage.setItem(uKey, JSON.stringify(uData));
                    localStorage.removeItem('cungdang_data_guest');
                }
            } catch (e) {
                console.warn('[AuthSyncManager] Guest migration warning:', e);
            }
        },

        async onAccountChange(newAccount) {
            console.log(`[AuthSyncManager] Chuyển sang tài khoản: ${newAccount?.name} (${newAccount?.id})`);
            const prevUid = this._lastActiveUid || 'guest';

            // 1. Ngắt kết nối stream cũ
            this.disconnectStream();

            // 2. Đặt account mới trước khi reload memory state của các module
            window.currentUserAccount = newAccount;
            const nextUid = this.getUid();
            this._lastActiveUid = nextUid;
            try {
                if (newAccount && newAccount.id) {
                    localStorage.setItem('cung_dang_session_user', JSON.stringify(newAccount));
                }
            } catch (e) {}

            // Nếu vừa chuyển từ Guest sang tài khoản đăng nhập thật -> gộp tiến độ Guest 1 lần
            if (prevUid === 'guest' && nextUid !== 'guest') {
                this._migrateGuestDataToUid(nextUid);
            }

            // 3. Reset & nạp lại memory state theo uid mới để tránh rò rỉ dữ liệu
            this.resetMemoryState();

            // 4. Nạp dữ liệu local của tài khoản này ngay lập tức (0ms)
            let localData = this.loadLocalData();
            if (!localData) {
                localData = this.getDefaultDataSchema(newAccount);
                this.saveLocalData(localData);
            }
            this.applyDataToState(localData);

            // 5. Tải bản mới nhất từ Server/Cloud và hợp nhất
            await this.fetchAndMergeServerData();

            // 6. Kết nối stream Realtime cho account mới
            this.connectStream();
        },

        // ---------------------------------------------------------------------
        // 6. ĐĂNG XUẤT (RESET SẠCH SẼ VỀ GUEST)
        // ---------------------------------------------------------------------
        onLogout() {
            console.log('[AuthSyncManager] Đăng xuất tài khoản, chuyển về Guest.');
            this.flushSync();
            this.disconnectStream();
            window.currentUserAccount = null;
            this._lastActiveUid = 'guest';
            try { localStorage.removeItem('cung_dang_session_user'); } catch (e) {}
            this.resetMemoryState();

            let guestData = this.loadLocalData();
            if (!guestData) {
                guestData = this.getDefaultDataSchema({ id: 'guest', name: 'Khách' });
                this.saveLocalData(guestData);
            }
            this.applyDataToState(guestData);
        },

        // ---------------------------------------------------------------------
        // 7. THU THẬP FULL SNAPSHOT DỮ LIỆU ĐỂ LƯU
        // ---------------------------------------------------------------------
        collectCurrentSnapshot() {
            const today = this.getTodayDateStr();
            const acc = window.currentUserAccount || {};
            const s = window.state || {};
            const dailyData = window.DailyTaskManager ? window.DailyTaskManager.loadTasks() : null;

            return {
                uid: this.getUid(),
                profile: {
                    id: acc.id || 'guest',
                    name: acc.name || 'Học viên',
                    email: acc.email || '',
                    avatar: acc.avatar || '',
                    joinedDate: acc.createdAt || new Date().toISOString()
                },
                goals: {
                    targetScore: acc.targetScore || '600',
                    examDate: acc.examDate || '',
                    thptTargetScore: acc.thptTargetScore || '8.5',
                    thptExamDate: acc.thptExamDate || ''
                },
                stats: {
                    xp: s.xp || 0,
                    streak: s.streak || 0,
                    vocabLearned: s.vocabLearned || 0,
                    grammarDone: s.grammarDone || 0,
                    grammarTotalAnswers: s.grammarTotalAnswers || 0,
                    grammarCorrectAnswers: s.grammarCorrectAnswers || 0,
                    listenDone: s.listenDone || 0,
                    readDone: s.readDone || 0,
                    readTotalAnswers: s.readTotalAnswers || 0,
                    readCorrectAnswers: s.readCorrectAnswers || 0,
                    dictationDone: s.dictationDone || 0,
                    studyMinutes: s.studyMinutes || 0,
                    correctAnswers: s.correctAnswers || 0,
                    totalAnswers: s.totalAnswers || 0,
                    listenTotalAnswers: s.listenTotalAnswers || 0,
                    listenCorrectAnswers: s.listenCorrectAnswers || 0,
                    vocabTotalAnswers: s.vocabTotalAnswers || 0,
                    vocabCorrectAnswers: s.vocabCorrectAnswers || 0
                },
                dailyMissions: dailyData || {
                    date: today,
                    tasks: {
                        grammar: { current: s.grammarDone || 0, target: 20, xp: 10 },
                        vocabReview: { current: 0, target: 10, xp: 10 },
                        vocabNew: { current: s.vocabLearned || 0, target: 10, xp: 10 },
                        listening: { current: s.listenDone || 0, target: 10, xp: 10 },
                        reading: { current: s.readDone || 0, target: 10, xp: 10 }
                    }
                },
                skillAccuracy: {
                    grammar: { correct: s.grammarDone || 0, total: Math.max(1, s.grammarDone || 0), maxTarget: 1500 },
                    vocab: { correct: s.vocabLearned || 0, total: s.vocabLearned || 0, maxTarget: 4514 },
                    listening: { correct: s.listenDone || 0, total: Math.max(1, s.listenDone || 0), maxTarget: 2100 },
                    reading: { correct: s.readDone || 0, total: Math.max(1, s.readDone || 0), maxTarget: 2100 }
                },
                learningData: {
                    learnedVocabItems: Array.isArray(window.learnedVocabItems) ? window.learnedVocabItems : [],
                    savedVocabItems: Array.isArray(window.savedVocabItems) ? window.savedVocabItems : [],
                    takeNotesList: Array.isArray(window.takeNotesList) ? window.takeNotesList : [],
                    savedGrammarNotes: Array.isArray(window.savedGrammarNotes) ? window.savedGrammarNotes : [],
                    savedWords: Array.isArray(window.state?.savedWords) ? window.state.savedWords : [],
                    cefrTelemetry: {
                        completedSteps: (() => { try { return JSON.parse(localStorage.getItem(this._scopedKey('cefr_completed_steps_v1')) || '[]'); } catch (e) { return []; } })(),
                        passedChecks: (() => { try { return JSON.parse(localStorage.getItem(`roadmap_cefr_checks_${this.getUid()}`) || '[]'); } catch (e) { return []; } })(),
                        vocabMastered: (() => { try { return JSON.parse(localStorage.getItem(this._scopedKey('vocab_mastered_words_v1')) || '[]'); } catch (e) { return []; } })(),
                        vocabRecall: (() => { try { return JSON.parse(localStorage.getItem(this._scopedKey('vocab_recall_words_v1')) || '[]'); } catch (e) { return []; } })(),
                        grammarMastered: (() => { try { return JSON.parse(localStorage.getItem(this._scopedKey('grammar_mastered_topics_v1')) || '{}'); } catch (e) { return {}; } })(),
                        grammarProgress: (() => {
                            const out = {};
                            try {
                                const prefix = `grammar_progress_${this.getUid()}_`;
                                for (let i = 0; i < localStorage.length; i++) {
                                    const k = localStorage.key(i);
                                    if (k && k.startsWith(prefix)) {
                                        const slug = k.slice(prefix.length);
                                        out[slug] = JSON.parse(localStorage.getItem(k) || '{}');
                                    }
                                }
                            } catch (e) {}
                            return out;
                        })(),
                        grammarBookmarks: (() => { try { return JSON.parse(localStorage.getItem(this._scopedKey('grammar_saved_bookmarks')) || '{}'); } catch (e) { return {}; } })(),
                        audioDone: (() => { try { return JSON.parse(localStorage.getItem(this._scopedKey('cefr_audio_done_v1')) || '{}'); } catch (e) { return {}; } })(),
                        dictationDone: (() => { try { return JSON.parse(localStorage.getItem(this._scopedKey('dictation_done_by_level_v1')) || '{}'); } catch (e) { return {}; } })(),
                        writingDone: (() => { try { return JSON.parse(localStorage.getItem(this._scopedKey('cefr_writing_done_v1')) || '{}'); } catch (e) { return {}; } })(),
                        speakingDone: (() => { try { return JSON.parse(localStorage.getItem(this._scopedKey('cefr_speaking_done_v1')) || '{}'); } catch (e) { return {}; } })(),
                        swwHistory: (() => { try { return JSON.parse(localStorage.getItem(this._scopedKey('cefr_sww_history_v1')) || '{}'); } catch (e) { return {}; } })()
                    },
                    thptTelemetry: {
                        completedSteps: (() => { try { return JSON.parse(localStorage.getItem(this._scopedKey('thpt_completed_steps_v1')) || '[]'); } catch (e) { return []; } })(),
                        passedChecks: (() => { try { return JSON.parse(localStorage.getItem(`roadmap_thpt_checks_${this.getUid()}`) || '[]'); } catch (e) { return []; } })(),
                        targetScore: acc.thptTargetScore || '8.5',
                        examDate: acc.thptExamDate || '',
                        wrongQuestions: (() => { try { return JSON.parse(localStorage.getItem(this._scopedKey('thpt_wrong_questions_v1')) || '[]'); } catch (e) { return []; } })(),
                        clearedWrongIds: (() => { try { return JSON.parse(localStorage.getItem(this._scopedKey('thpt_cleared_wrong_ids_v1')) || '[]'); } catch (e) { return []; } })(),
                        mockScores: (() => { try { return JSON.parse(localStorage.getItem(this._scopedKey('thpt_mock_scores_v1')) || '{}'); } catch (e) { return {}; } })(),
                        fsrsDeck: (() => { try { return JSON.parse(localStorage.getItem(this._scopedKey('thpt_fsrs_deck')) || '{}'); } catch (e) { return {}; } })()
                    },
                    hskTelemetry: (() => {
                        try {
                            const h = JSON.parse(localStorage.getItem(this._scopedKey('hsk_telemetry_v1')) || '{}');
                            const legacyS = JSON.parse(localStorage.getItem('hsk_stroke_mastered_v1') || '{}');
                            h.masteredStrokes = { ...legacyS, ...(h.masteredStrokes || {}) };
                            return h;
                        } catch (e) { return {}; }
                    })()
                },
                lastUpdated: Date.now()
            };
        },

        // ---------------------------------------------------------------------
        // 8. ACTION TRIGGERED SYNC (OPTIMISTIC LOCAL + DEBOUNCED CLOUD PUSH)
        // ---------------------------------------------------------------------
        saveUserData(partialData = {}) {
            // 1. Áp dụng ngay vào State nếu có
            if (partialData.goals && window.currentUserAccount) {
                if (partialData.goals.targetScore) window.currentUserAccount.targetScore = partialData.goals.targetScore;
                if (partialData.goals.examDate) window.currentUserAccount.examDate = partialData.goals.examDate;
            }
            if (partialData.stats && window.state) {
                Object.assign(window.state, partialData.stats);
            }

            // 2. Lưu tức thời vào LocalStorage theo namespace riêng
            const snapshot = this.collectCurrentSnapshot();
            this.saveLocalData(snapshot);

            // 3. Cập nhật Dashboard
            if (typeof window.updateDashboardMetrics === 'function') {
                window.updateDashboardMetrics();
            }

            // 4. Lên lịch đẩy lên Server (Debounce 1.5s)
            this.scheduleSync();
        },

        scheduleSync() {
            clearTimeout(this.debounceTimer);
            this.debounceTimer = setTimeout(() => {
                this.pushSyncToServer();
            }, 1500);
        },

        flushSync() {
            clearTimeout(this.debounceTimer);
            this.pushSyncToServer();
        },

        async pushSyncToServer() {
            if (this.isSyncing) return;
            const uid = this.getUid();
            if (uid === 'guest') return; // Không đẩy guest lên server nếu chưa đăng nhập

            this.isSyncing = true;
            try {
                const snapshot = this.collectCurrentSnapshot();
                const payload = {
                    deviceId: this.tabId,
                    userId: uid,
                    state: snapshot.stats,
                    learnedVocabItems: snapshot.learningData.learnedVocabItems,
                    savedVocabItems: snapshot.learningData.savedVocabItems,
                    takeNotesList: snapshot.learningData.takeNotesList,
                    savedGrammarNotes: snapshot.learningData.savedGrammarNotes,
                    savedWords: snapshot.learningData.savedWords,
                    cefrTelemetry: snapshot.learningData.cefrTelemetry,
                    thptTelemetry: snapshot.learningData.thptTelemetry,
                    hskTelemetry: snapshot.learningData.hskTelemetry,
                    dailyTasks: snapshot.dailyMissions,
                    goals: snapshot.goals,
                    timestamp: Date.now()
                };

                const res = await fetch('/api/study-sync', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    credentials: 'include',
                    body: JSON.stringify(payload)
                });
                if (res.ok) {
                    const json = await res.json();
                    if (json && json.data) {
                        // Cập nhật streakInfo nếu server trả về
                        if (json.data.streakInfo && typeof window.renderStreakWeekDays === 'function') {
                            window.renderStreakWeekDays(json.data.streakInfo);
                        }
                    }
                }
            } catch (err) {
                console.warn('[AuthSyncManager] Offline mode: Dữ liệu đã lưu an toàn tại máy.');
            } finally {
                this.isSyncing = false;
            }
        },

        // ---------------------------------------------------------------------
        // 9. TẢI VÀ HỢP NHẤT DỮ LIỆU TỪ SERVER (PULL & MERGE)
        // ---------------------------------------------------------------------
        async fetchAndMergeServerData() {
            const uid = this.getUid();
            if (uid === 'guest') return;

            try {
                const res = await fetch(`/api/study-sync?userId=${encodeURIComponent(uid)}`, { credentials: 'include' });
                if (!res.ok) return;
                const json = await res.json();
                if (json && json.success && json.data) {
                    const cloudData = json.data;
                    const localData = this.loadLocalData() || this.getDefaultDataSchema();

                    // Hợp nhất dữ liệu: Lấy giá trị lớn nhất cho stats
                    const mergedStats = {
                        ...localData.stats,
                        xp: Math.max(localData.stats?.xp || 0, cloudData.state?.xp || 0),
                        streak: Math.max(localData.stats?.streak || 0, cloudData.state?.streak || 0),
                        vocabLearned: Math.max(localData.stats?.vocabLearned || 0, cloudData.state?.vocabLearned || 0),
                        grammarDone: Math.max(localData.stats?.grammarDone || 0, cloudData.state?.grammarDone || 0),
                        grammarTotalAnswers: Math.max(localData.stats?.grammarTotalAnswers || 0, cloudData.state?.grammarTotalAnswers || 0),
                        grammarCorrectAnswers: Math.max(localData.stats?.grammarCorrectAnswers || 0, cloudData.state?.grammarCorrectAnswers || 0),
                        listenDone: Math.max(localData.stats?.listenDone || 0, cloudData.state?.listenDone || 0),
                        readDone: Math.max(localData.stats?.readDone || 0, cloudData.state?.readDone || 0),
                        readTotalAnswers: Math.max(localData.stats?.readTotalAnswers || 0, cloudData.state?.readTotalAnswers || 0),
                        readCorrectAnswers: Math.max(localData.stats?.readCorrectAnswers || 0, cloudData.state?.readCorrectAnswers || 0),
                        dictationDone: Math.max(localData.stats?.dictationDone || 0, cloudData.state?.dictationDone || 0),
                        studyMinutes: Math.max(localData.stats?.studyMinutes || 0, cloudData.state?.studyMinutes || 0),
                        correctAnswers: Math.max(localData.stats?.correctAnswers || 0, cloudData.state?.correctAnswers || 0),
                        totalAnswers: Math.max(localData.stats?.totalAnswers || 0, cloudData.state?.totalAnswers || 0),
                        listenTotalAnswers: Math.max(localData.stats?.listenTotalAnswers || 0, cloudData.state?.listenTotalAnswers || 0),
                        listenCorrectAnswers: Math.max(localData.stats?.listenCorrectAnswers || 0, cloudData.state?.listenCorrectAnswers || 0),
                        vocabTotalAnswers: Math.max(localData.stats?.vocabTotalAnswers || 0, cloudData.state?.vocabTotalAnswers || 0),
                        vocabCorrectAnswers: Math.max(localData.stats?.vocabCorrectAnswers || 0, cloudData.state?.vocabCorrectAnswers || 0)
                    };

                    // Hợp nhất takeNotesList
                    const notesMap = new Map();
                    (cloudData.takeNotesList || []).forEach(n => notesMap.set(n.id, n));
                    (localData.learningData?.takeNotesList || []).forEach(n => {
                        if (!notesMap.has(n.id) || (n.updatedAtMs || 0) >= (notesMap.get(n.id).updatedAtMs || 0)) {
                            notesMap.set(n.id, n);
                        }
                    });

                    // Hợp nhất learnedVocabItems & savedGrammarNotes
                    const vocabMap = new Map();
                    (cloudData.learnedVocabItems || []).forEach(w => vocabMap.set((w.word || '').toLowerCase(), w));
                    (localData.learningData?.learnedVocabItems || []).forEach(w => vocabMap.set((w.word || '').toLowerCase(), w));

                    const grammarNotesMap = new Map();
                    [...(cloudData.savedGrammarNotes || []), ...(localData.learningData?.savedGrammarNotes || [])].forEach(n => {
                        const k = n && (n.q || n.id);
                        if (k && !n.isDeleted) grammarNotesMap.set(k, n);
                    });

                    const savedVocabMap = new Map();
                    [...(cloudData.savedVocabItems || []), ...(localData.learningData?.savedVocabItems || [])].forEach(w => {
                        const k = w && (w.word || '').toLowerCase();
                        if (k && !w.isDeleted) savedVocabMap.set(k, w);
                    });

                    const localGb = localData.learningData?.cefrTelemetry?.grammarBookmarks || {};
                    const cloudGb = cloudData.cefrTelemetry?.grammarBookmarks || {};
                    const mergeGbArr = (a, b) => Array.from(new Set([...(Array.isArray(a) ? a : []), ...(Array.isArray(b) ? b : [])]));
                    const mergedThpt = this._mergeThptTelemetry(
                        localData.learningData?.thptTelemetry || {},
                        cloudData.thptTelemetry || {}
                    );
                    const mergedHsk = this._mergeHskTelemetry(
                        localData.learningData?.hskTelemetry || {},
                        cloudData.hskTelemetry || {}
                    );

                    const finalData = {
                        ...localData,
                        goals: {
                            targetScore: cloudData.targetScore || localData.goals?.targetScore || '600',
                            examDate: cloudData.examDate || localData.goals?.examDate || '',
                            thptTargetScore: mergedThpt.targetScore || localData.goals?.thptTargetScore || '8.5',
                            thptExamDate: mergedThpt.examDate || localData.goals?.thptExamDate || ''
                        },
                        stats: mergedStats,
                        learningData: {
                            ...localData.learningData,
                            cefrTelemetry: {
                                ...(localData.learningData?.cefrTelemetry || {}),
                                ...(cloudData.cefrTelemetry || {}),
                                grammarMastered: {
                                    ...(localData.learningData?.cefrTelemetry?.grammarMastered || {}),
                                    ...(cloudData.cefrTelemetry?.grammarMastered || {})
                                },
                                grammarProgress: {
                                    ...(localData.learningData?.cefrTelemetry?.grammarProgress || {}),
                                    ...(cloudData.cefrTelemetry?.grammarProgress || {})
                                },
                                grammarBookmarks: {
                                    topics: mergeGbArr(localGb.topics, cloudGb.topics),
                                    questions: mergeGbArr(localGb.questions, cloudGb.questions),
                                    formulas: mergeGbArr(localGb.formulas, cloudGb.formulas)
                                }
                            },
                            thptTelemetry: mergedThpt,
                            hskTelemetry: mergedHsk,
                            takeNotesList: Array.from(notesMap.values()),
                            learnedVocabItems: Array.from(vocabMap.values()),
                            savedVocabItems: Array.from(savedVocabMap.values()),
                            savedGrammarNotes: Array.from(grammarNotesMap.values())
                        },
                        lastUpdated: Date.now()
                    };

                    this.saveLocalData(finalData);
                    this.applyDataToState(finalData);
                }
            } catch (err) {
                console.warn('[AuthSyncManager] Lỗi pull server data:', err);
            }
        },

        // ---------------------------------------------------------------------
        // 10. REALTIME SSE STREAM (CROSS-DEVICE SYNC TỰ ĐỘNG THEO UID)
        // ---------------------------------------------------------------------
        connectStream() {
            const uid = this.getUid();
            if (uid === 'guest') return;
            this.disconnectStream();

            try {
                this.evtSource = new EventSource('/api/study-sync/stream');
                this.evtSource.onmessage = (e) => {
                    if (!e.data) return;
                    try {
                        const payload = JSON.parse(e.data);
                        if (payload.type === 'SYNC_UPDATE' && payload.userId === uid && payload.data) {
                            if (payload.senderDeviceId && (payload.senderDeviceId === this.tabId || payload.senderDeviceId === window.StudySync?.deviceId)) {
                                return;
                            }
                            console.log('🔄 [AuthSyncManager] Nhận cập nhật Realtime từ thiết bị khác.');
                            this.applyDataToState({
                                stats: payload.data.state,
                                goals: { targetScore: payload.data.targetScore, examDate: payload.data.examDate },
                                learningData: {
                                    cefrTelemetry: payload.data.cefrTelemetry,
                                    thptTelemetry: payload.data.thptTelemetry,
                                    takeNotesList: payload.data.takeNotesList,
                                    learnedVocabItems: payload.data.learnedVocabItems,
                                    savedVocabItems: payload.data.savedVocabItems,
                                    savedGrammarNotes: payload.data.savedGrammarNotes
                                }
                            });
                        }
                    } catch (err) {}
                };
            } catch (err) {
                console.warn('[AuthSyncManager] Không thể kết nối EventSource:', err);
            }
        },

        disconnectStream() {
            if (this.evtSource) {
                try { this.evtSource.close(); } catch (e) {}
                this.evtSource = null;
            }
        },

        // ---------------------------------------------------------------------
        // 11. ACTIVE STUDY TIME TRACKER (TỰ ĐỘNG TĂNG SỐ PHÚT HỌC KHI USER TƯƠNG TÁC)
        // ---------------------------------------------------------------------
        initActiveStudyTracker() {
            const markActivity = () => {
                this.lastActivityTimestamp = Date.now();
            };

            window.addEventListener('mousemove', markActivity, { passive: true });
            window.addEventListener('keydown', markActivity, { passive: true });
            window.addEventListener('click', markActivity, { passive: true });
            window.addEventListener('touchstart', markActivity, { passive: true });
            window.addEventListener('scroll', markActivity, { passive: true });

            // Cứ mỗi 60 giây, nếu người dùng có hoạt động trong vòng 2 phút qua -> Tăng 1 phút học
            clearInterval(this.activeStudyTimer);
            this.activeStudyTimer = setInterval(() => {
                const now = Date.now();
                if (now - this.lastActivityTimestamp < 120000 && !document.hidden) {
                    if (window.state) {
                        window.state.studyMinutes = (window.state.studyMinutes || 0) + 1;
                        if (typeof window.updateDashboardMetrics === 'function') {
                            window.updateDashboardMetrics();
                        }
                        this.saveUserData({ stats: { studyMinutes: window.state.studyMinutes } });
                    }
                }
            }, 60000);
        },

        // ---------------------------------------------------------------------
        // 12. KHỞI TẠO HỆ THỐNG
        // ---------------------------------------------------------------------
        init() {
            // Lắng nghe đóng tab hoặc ẩn trình duyệt để ép đẩy dữ liệu
            window.addEventListener('visibilitychange', () => {
                if (document.hidden) {
                    this.flushSync();
                }
            });
            window.addEventListener('beforeunload', () => {
                this.flushSync();
            });

            this._lastActiveUid = this.getUid();
            this.initActiveStudyTracker();
            console.log('🛡️ AuthSyncManager initialized successfully with Namespace Isolation.');
        }
    };

    window.AuthSyncManager = AuthSyncManager;

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => AuthSyncManager.init());
    } else {
        AuthSyncManager.init();
    }
})(typeof window !== 'undefined' ? window : this);
