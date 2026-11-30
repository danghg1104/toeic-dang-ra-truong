/**
 * =========================================================================
 * MODULE HỌC & LUYỆN TẬP NGỮ PHÁP CHUYÊN SÂU (HIGH-END EDTECH STANDARD)
 * Kiến trúc học TOEIC độc lập
 * 
 * Hỗ trợ Dynamic Routing & Dynamic Data Store cho 35+ Chuyên đề Ngữ pháp
 * - Màn hình 1: Lý thuyết Chuyên sâu & Chiến thuật (/grammar/[topic-slug])
 * - Màn hình 2: Đấu trường Luyện tập 2 Cột chuẩn thi (/grammar/[topic-slug]/practice)
 * - Quản lý State độc lập theo slug trong localStorage (grammar_progress_${slug})
 * - 404 Empty State bảo vệ khi slug không tồn tại (Không fallback âm thầm)
 * =========================================================================
 */

(function () {
    function renderFormulaChips(formula) {
        const raw = String(formula || '').trim();
        if (!raw || !raw.includes('+')) return `<span>${raw}</span>`;
        const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        return raw.split(/\s*\+\s*/).map((part, i) => {
            const p = part.trim();
            const low = p.toLowerCase();
            let role = 'o';
            if (/^(s|chủ ngữ|subject)\b/.test(low)) role = 's';
            else if (/^(v|am|is|are|was|were|be|been|have|has|had|will|would|can|could|must|should|modal|do|does|did)\b/.test(low)) role = 'v';
            else if (/^(adj|adv|tính từ|trạng từ|more|most|less)\b/.test(low)) role = 'adj';
            else if (/^(if|although|despite|in spite|prep|giới từ|which|who|that|where|when|to|by|in|on|at|for)\b/.test(low)) role = 'prep';
            return `${i > 0 ? '<span class="opacity-45 text-[10px] font-bold">+</span>' : ''}<span class="gms-chip gms-chip--sm gms-chip--${role}">${esc(p)}</span>`;
        }).join('');
    }

    /**
     * Bộ lọc làm sạch công thức ngữ pháp: Loại bỏ hoàn toàn ký hiệu LaTeX ($...$, \text{}, \mathbf{}, v.v.)
     * Hiển thị chuẩn xác công thức tiếng Anh rõ nét, thanh lịch theo đúng EdTech UI.
     */
    function cleanFormula(str) {
        if (!str || typeof str !== 'string') return str || '';
        let s = str;
        s = s.replace(/\\rightarrow/g, ' → ');
        s = s.replace(/\\leftarrow/g, ' ← ');
        s = s.replace(/V_\{?ed\}?/gi, 'V-ed');
        s = s.replace(/V_\{?bare\}?/gi, 'V (bare)');
        s = s.replace(/V_\{?inf\}?/gi, 'V (inf)');
        s = s.replace(/V_\{?3\}?/g, 'V3');
        s = s.replace(/V_\{?2\}?/g, 'V2');
        s = s.replace(/V_\{([^}]+)\}/g, 'V ($1)');
        let prev;
        do {
            prev = s;
            s = s.replace(/\\(?:text|mathbf|textbf|mathit)\{([^{}]+)\}/g, '$1');
        } while (s !== prev);
        s = s.replace(/V_\{([^}]+)\}/g, 'V ($1)');
        s = s.replace(/\\\s/g, ' ');
        s = s.replace(/\\-/g, '-');
        s = s.replace(/\\/g, '');
        s = s.replace(/(^|[^0-9$])\$([^\d$])/g, '$1$2');
        s = s.replace(/([^\d$])\$(?=[^0-9$]|$)/g, '$1');
        s = s.replace(/^\$(?!\d)/, '');
        s = s.replace(/(?<!\d)\$$/, '');
        s = s.replace(/\$(?!\d)/g, '');
        return s.replace(/\s+/g, ' ').trim();
    }
    window.cleanGrammarFormula = cleanFormula;

    const SLUG_TO_QUIZ_KEY = {
        'present-tenses': 'Các thì hiện tại',
        'past-tenses': 'Các thì quá khứ',
        'future-tenses': 'Các thì tương lai',
        'perfect-tenses': 'Các thì hoàn thành',
        'sequence-of-tenses': 'Sự phối hợp thì (Sequence of Tenses)',
        'nouns-and-noun-phrases': 'Danh từ (Nouns) & Cụm danh từ',
        'pronouns-reflexive-possessive': 'Đại từ (Pronouns: Phản thân, Sở hữu)',
        'adjectives-ing-ed': 'Tính từ (Adjectives) & Đuôi -ing/-ed',
        'adverbs-and-positions': 'Trạng từ (Adverbs) & Vị trí trạng từ',
        'articles-and-quantifiers': 'Mạo từ (A, An, The) & Lượng từ',
        'passive-voice': 'Câu bị động (Passive Voice)',
        'subject-verb-agreement': 'Sự hòa hợp Chủ ngữ & Động từ (S-V Agreement)',
        'to-infinitive-and-bare-v': 'Động từ nguyên mẫu (To-Infinitive & Bare V)',
        'gerunds-v-ing': 'Danh động từ (Gerunds V-ing)',
        'modal-verbs': 'Động từ khuyết thiếu (Modal Verbs)',
        'prepositions-time-place': 'Giới từ chỉ thời gian & nơi chốn (in, on, at, by)',
        'advanced-toeic-prepositions': 'Giới từ nâng cao TOEIC (prior to, regarding, despite)',
        'coordinating-correlative-conjunctions': 'Liên từ kết hợp & Tương quan (both...and, either...or)',
        'subordinating-conjunctions': 'Liên từ phụ thuộc (although, because, unless, once)',
        'relative-clauses': 'Mệnh đề quan hệ (Who, Whom, Which, That, Whose)',
        'reduced-relative-clauses': 'Rút gọn mệnh đề quan hệ (V-ing / V3-ed / To-V)',
        'noun-clauses': 'Mệnh đề danh ngữ (Noun Clauses: What, Whether)',
        'adverbial-clauses': 'Mệnh đề trạng ngữ (Adverbial Clauses)',
        'comparisons-equal-higher-superlative': 'So sánh bằng, So sánh hơn & So sánh nhất',
        'double-comparisons-and-multiples': 'So sánh kép (The more... the more) & Bội số',
        'conditional-sentences': 'Câu điều kiện loại 1, 2, 3 & Hỗn hợp',
        'conditional-inversion': 'Đảo ngữ câu điều kiện (Should / Were / Had)',
        'subjunctive-mood': 'Thức giả định (Subjunctive: suggest,vital, mandatory)',
        'causative-structures': 'Cấu trúc Cầu khiến (Have/Get something done)',
        'inversion-and-parallelism': 'Đảo ngữ (Inversion) & Cấu trúc Song hành (Parallelism)',
        'cleft-sentences': 'Câu chẻ nhấn mạnh (Cleft Sentences)',
        'negative-inversion': 'Đảo ngữ Phủ định (Never, Seldom, Hardly)',
        'concession-purpose-clauses': 'Mệnh đề Nhượng bộ & Mục đích nâng cao',
        'reported-speech-variants': 'Câu gián tiếp & Động từ tường thuật biến đổi',
        'linking-verbs': 'Động từ nối (Linking Verbs + Adjective)'
    };

    /**
     * Nạp danh sách câu hỏi THẬT từ topic + window.grammarQuizBank (cắt bỏ vòng lặp sinh chữ giả)
     */
    function buildTopicQuestions(topic) {
        if (!topic) return [];
        const baseQuestions = (topic.questions || []).map((q, idx) => ({
            id: q.id || (idx + 1),
            part: q.part || 5,
            instruction: q.instruction || (topic.targetTags ? topic.targetTags.join(' · ') + ' Practice' : 'CHỌN ĐÁP ÁN ĐÚNG ĐỂ HOÀN THÀNH CÂU'),
            questionText: q.questionText || q.question || '',
            translationVi: q.translationVi || q.vietnameseTranslation || '',
            options: (q.options || []).map(opt => ({
                key: opt.key,
                text: opt.text,
                inlineExplanation: opt.inlineExplanation || opt.explanation || ''
            })),
            correctAnswer: q.correctAnswer,
            explanation: q.explanation || '',
            reasoning: {
                step1_slotAnalysis: q.threeStepReasoning ? q.threeStepReasoning.step1 : (q.reasoning ? q.reasoning.step1_slotAnalysis : 'Phân tích thành phần ngữ pháp và vị trí của chỗ trống trong câu.'),
                step2_tenseAnalysis: {
                    text: q.threeStepReasoning ? q.threeStepReasoning.step2 : (q.reasoning && q.reasoning.step2_tenseAnalysis ? q.reasoning.step2_tenseAnalysis.text : 'Xác định dấu hiệu ngữ cảnh, thì và dạng thức phù hợp.'),
                    eliminatedKeys: (q.reasoning && q.reasoning.step2_tenseAnalysis && q.reasoning.step2_tenseAnalysis.eliminatedKeys) || []
                },
                step3_subjectVerbAgreement: {
                    text: q.threeStepReasoning ? q.threeStepReasoning.step3 : (q.reasoning && q.reasoning.step3_subjectVerbAgreement ? q.reasoning.step3_subjectVerbAgreement.text : 'Áp dụng quy tắc vàng và chốt phương án chính xác nhất.'),
                    eliminatedKeys: (q.reasoning && q.reasoning.step3_subjectVerbAgreement && q.reasoning.step3_subjectVerbAgreement.eliminatedKeys) || []
                },
                finalConclusion: q.explanation || 'Đáp án chính xác được xác định rõ ràng qua 3 bước suy luận.'
            },
            recapNote: q.recapNote || (topic.goldenRule ? topic.goldenRule.note : topic.description)
        }));

        const bank = (typeof window !== 'undefined' && window.grammarQuizBank) ? window.grammarQuizBank : {};
        const bankKey = SLUG_TO_QUIZ_KEY[topic.slug] || topic.title;
        const bankList = Array.isArray(bank[bankKey]) ? bank[bankKey] : [];
        const seenTexts = new Set(baseQuestions.map(q => String(q.questionText || '').trim().toLowerCase()));

        bankList.forEach((raw) => {
            const qText = String(raw.q || '').trim();
            if (!qText || seenTexts.has(qText.toLowerCase())) return;
            seenTexts.add(qText.toLowerCase());
            const numAns = (typeof raw.ans === 'number' && raw.ans >= 0 && raw.ans <= 3) ? ['A', 'B', 'C', 'D'][raw.ans] : null;
            const ansMatch = !numAns ? String(raw.ans ?? '').trim().match(/^([A-D])\b/i) : null;
            const ansKey = numAns || (ansMatch ? ansMatch[1].toUpperCase() : 'A');
            const parsedOpts = (raw.options || []).map((optStr, oi) => {
                const s = String(optStr || '').trim();
                const m = s.match(/^([A-D])\.\s*(.*)$/i);
                const key = m ? m[1].toUpperCase() : ['A', 'B', 'C', 'D'][oi];
                const text = m ? m[2].trim() : s;
                return {
                    key,
                    text,
                    inlineExplanation: key === ansKey ? (raw.explain || 'Phương án đáp ứng đúng cấu trúc ngữ pháp của câu.') : `Loại ${key}: không khớp quy tắc/ngữ cảnh (${raw.explain || 'xem phân tích chi tiết'}).`
                };
            });
            const id = baseQuestions.length + 1;
            baseQuestions.push({
                id,
                part: 5,
                instruction: `CHUYÊN ĐỀ: ${(topic.title || 'NGỮ PHÁP').toUpperCase()}`,
                questionText: qText,
                translationVi: raw.translation_vi || '',
                options: parsedOpts,
                correctAnswer: ansKey,
                explanation: raw.explain || '',
                reasoning: {
                    step1_slotAnalysis: raw.explain || `Xác định cấu trúc trọng tâm của "${topic.title}".`,
                    step2_tenseAnalysis: {
                        text: `Đối chiếu thì, dạng từ hoặc liên từ để loại trừ các đáp án nhiễu.`,
                        eliminatedKeys: ['A', 'B', 'C', 'D'].filter(k => k !== ansKey).slice(0, 2)
                    },
                    step3_subjectVerbAgreement: {
                        text: `Kiểm tra hòa hợp và ngữ nghĩa tự nhiên ➔ chốt đáp án ${ansKey}.`,
                        eliminatedKeys: ['A', 'B', 'C', 'D'].filter(k => k !== ansKey).slice(2)
                    },
                    finalConclusion: raw.explain || `Chọn đáp án ${ansKey}.`
                },
                recapNote: topic.goldenRule ? topic.goldenRule.note : topic.description
            });
        });

        return baseQuestions;
    }

    // =========================================================================
    // STATE MANAGEMENT ENGINE
    // =========================================================================
    const GrammarEngine = {
        activeSlug: null,
        topic: null,
        questions: [],
        currentQuestionIndex: 0,
        selectedOption: null,
        isAnswered: false,
        isBilingual: false,
        instantExplainEnabled: true,
        isTheoryDrawerOpen: false,
        isQuestionMapOpen: false,
        isReasoningDrawerOpen: false,
        showXRay: false,
        splitViewMode: false,
        speedDrillMode: false,
        questionStatusMap: {}, // id -> 'correct' | 'incorrect'
        flaggedQuestions: [], // IDs of flagged questions
        cbtExamMode: true,
        get examMode() { return this.cbtExamMode; },
        set examMode(val) { this.cbtExamMode = !!val; },
        cbtTimerSeconds: 30,
        cbtTimerInterval: null,
        savedBookmarks: {
            topics: [],
            questions: [],
            formulas: []
        },
        isNotFound: false,
        missingSlug: '',

        init() {
            this.loadGlobalBookmarks();
            this.setupPopstateListener();
            this.setupKeyboardListener();

            // Phân tích route hiện tại
            this.handleCurrentRoute(false);

            console.log('⚡ GrammarEngine initialized successfully with ETS CBT Examination Environment & 3-Step Reasoning.');
        },

        setupKeyboardListener() {
            window.addEventListener('keydown', (e) => {
                const vp = document.getElementById('view-grammar-practice');
                if (!vp || vp.classList.contains('hidden')) return;

                if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

                const key = (e.key || '').toUpperCase();
                if (['A', 'B', 'C', 'D'].includes(key)) {
                    this.selectOption(key);
                } else if (e.key === 'ArrowRight' || e.key === 'Enter') {
                    if (this.isAnswered) this.nextQuestion();
                } else if (e.key === 'ArrowLeft') {
                    this.prevQuestion();
                }
            });
        },

        loadGlobalBookmarks() {
            try {
                const b = localStorage.getItem('grammar_saved_bookmarks');
                if (b) {
                    const parsed = JSON.parse(b);
                    if (parsed.topics) this.savedBookmarks.topics = parsed.topics;
                    if (parsed.questions) this.savedBookmarks.questions = parsed.questions;
                    if (parsed.formulas) this.savedBookmarks.formulas = parsed.formulas;
                }
            } catch (e) {}
        },

        saveGlobalBookmarks() {
            try {
                localStorage.setItem('grammar_saved_bookmarks', JSON.stringify(this.savedBookmarks));
            } catch (e) {}
        },

        getTopicStorageKey(slug) {
            const userId = (window.currentUserAccount && window.currentUserAccount.id) ? window.currentUserAccount.id : 'guest';
            return `grammar_progress_${userId}_${slug}`;
        },

        loadTopicState(slug) {
            this.questionStatusMap = {};
            this.flaggedQuestions = [];
            this.currentQuestionIndex = 0;
            this.selectedOption = null;
            this.isAnswered = false;

            if (!slug) return;
            try {
                let raw = null;
                try { raw = sessionStorage.getItem('grammar_active_session_' + slug); } catch(e) {}
                if (!raw) raw = localStorage.getItem(this.getTopicStorageKey(slug));
                if (raw) {
                    const parsed = JSON.parse(raw);
                    if (parsed.questionStatusMap) this.questionStatusMap = parsed.questionStatusMap;
                    if (Array.isArray(parsed.flaggedQuestions)) this.flaggedQuestions = parsed.flaggedQuestions;
                    if (typeof parsed.currentQuestionIndex === 'number') this.currentQuestionIndex = parsed.currentQuestionIndex;
                    if (typeof parsed.cbtExamMode === 'boolean') this.cbtExamMode = parsed.cbtExamMode;
                }
            } catch (e) {}
        },

        saveTopicState(slug) {
            const currentSlug = slug || this.activeSlug;
            if (!currentSlug) return;
            try {
                const payload = {
                    questionStatusMap: this.questionStatusMap,
                    flaggedQuestions: this.flaggedQuestions,
                    currentQuestionIndex: this.currentQuestionIndex,
                    cbtExamMode: this.cbtExamMode,
                    lastUpdated: Date.now()
                };
                localStorage.setItem(this.getTopicStorageKey(currentSlug), JSON.stringify(payload));
                try { sessionStorage.setItem('grammar_active_session_' + currentSlug, JSON.stringify(payload)); } catch(e) {}
            } catch (e) {}
        },

        // =========================================================================
        // CBT TIMER & COUNTDOWN PROGRESS RING (30 GIÂY / CÂU)
        // =========================================================================
        startCbtTimer() {
            this.stopCbtTimer();
            this.cbtTimerSeconds = this.speedDrillMode ? 5 : 30;
            this.updateCbtTimerUI();
            if (!this.cbtExamMode && !this.examMode) return;

            const timerFn = (typeof setInterval === 'function') ? setInterval : ((typeof window !== 'undefined' && typeof window.setInterval === 'function') ? window.setInterval : null);
            if (!timerFn) return;

            this.cbtTimerInterval = timerFn(() => {
                if (this.cbtTimerSeconds > 0) {
                    this.cbtTimerSeconds--;
                    this.updateCbtTimerUI();
                    if (this.cbtTimerSeconds === 0) {
                        if (!this.isAnswered && (this.cbtExamMode || this.examMode)) {
                            if (typeof showToast === 'function') {
                                showToast('⏱️ Hết 30 giây! Hãy chọn đáp án để hoàn thành câu.');
                            }
                        }
                    }
                }
            }, 1000);
        },

        stopCbtTimer() {
            if (this.cbtTimerInterval) {
                const clearFn = (typeof clearInterval === 'function') ? clearInterval : ((typeof window !== 'undefined' && typeof window.clearInterval === 'function') ? window.clearInterval : null);
                if (clearFn) clearFn(this.cbtTimerInterval);
                this.cbtTimerInterval = null;
            }
        },

        resetCbtTimer() {
            this.startCbtTimer();
        },

        updateCbtTimerUI() {
            const ring = document.getElementById('cbtTimerRing');
            const text = document.getElementById('cbtTimerText');
            if (text) {
                text.textContent = `${this.cbtTimerSeconds}s`;
                if (this.cbtTimerSeconds <= 5) {
                    text.className = 'text-xs font-black font-mono text-rose-500 animate-pulse';
                } else if (this.cbtTimerSeconds <= 10) {
                    text.className = 'text-xs font-black font-mono text-amber-500';
                } else {
                    text.className = 'text-xs font-black font-mono text-cyan-600 dark:text-cyan-400';
                }
            }
            if (ring) {
                // Chu vi hình tròn r=18: 2 * PI * 18 ≈ 113.1
                const maxCircumference = 113.1;
                const offset = maxCircumference - (this.cbtTimerSeconds / 30) * maxCircumference;
                if (ring.style) ring.style.strokeDashoffset = offset;
                const strokeColor = (this.cbtTimerSeconds <= 5) ? '#ef4444' : (this.cbtTimerSeconds <= 10) ? '#f59e0b' : '#06b6d4';
                if (typeof ring.setAttribute === 'function') {
                    ring.setAttribute('stroke', strokeColor);
                } else if (ring.style) {
                    ring.style.stroke = strokeColor;
                }
            }
        },

        toggleCbtExamMode() {
            this.cbtExamMode = !this.cbtExamMode;
            if (this.cbtExamMode) {
                this.startCbtTimer();
                if (typeof showToast === 'function') showToast('⏱️ Đã bật Chế độ thi CBT (30s/câu)');
            } else {
                this.stopCbtTimer();
                if (typeof showToast === 'function') showToast('📖 Đã chuyển sang Luyện tập tự do');
            }
            this.saveTopicState();
            this.renderPracticeView();
        },

        toggleFlagQuestion(qid) {
            const currentQ = this.questions[this.currentQuestionIndex];
            const id = qid || (currentQ ? currentQ.id : null);
            if (!id) return;
            const idx = this.flaggedQuestions.indexOf(id);
            if (idx >= 0) {
                this.flaggedQuestions.splice(idx, 1);
                if (typeof showToast === 'function') showToast('🏳️ Đã bỏ cờ đánh dấu câu hỏi');
            } else {
                this.flaggedQuestions.push(id);
                if (typeof showToast === 'function') showToast('🚩 Đã đánh dấu câu hỏi để xem lại!');
            }
            this.saveTopicState();
            this.renderPracticeView();
        },

        jumpToQuestion(index) {
            if (typeof index !== 'number' || isNaN(index) || index < 0 || index >= this.questions.length) return;
            this.currentQuestionIndex = index;
            this.selectedOption = null;
            this.isAnswered = false;
            if (typeof this.closeQuestionMap === 'function') this.closeQuestionMap();
            this.startCbtTimer();
            this.saveTopicState();
            this.renderPracticeView();
            if (typeof window !== 'undefined' && window.scrollTo) {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        },

        toggleReasoningDrawer(open) {
            this.isReasoningDrawerOpen = (open !== undefined) ? !!open : !this.isReasoningDrawerOpen;
            const drawer = document.getElementById('cbtReasoningDrawer');
            const backdrop = document.getElementById('cbtReasoningBackdrop');
            if (drawer && backdrop) {
                if (this.isReasoningDrawerOpen) {
                    backdrop.classList.remove('hidden');
                    drawer.style.transform = 'translateX(0)';
                } else {
                    drawer.style.transform = 'translateX(100%)';
                    setTimeout(() => backdrop.classList.add('hidden'), 250);
                }
            } else {
                this.renderPracticeView();
            }
        },

        setupPopstateListener() {
            window.addEventListener('popstate', () => {
                this.handleCurrentRoute(false, true);
            });
        },

        // =========================================================================
        // ROUTE PARSING & VIEW ROUTER
        // =========================================================================
        parseRoute() {
            const path = (window.location && window.location.pathname) || '';
            const matchPractice = path.match(/^\/grammar\/([^/]+)\/practice\/?$/);
            if (matchPractice) {
                return { view: 'practice', slug: matchPractice[1] };
            }
            const matchTheory = path.match(/^\/grammar\/([^/]+)\/?$/);
            if (matchTheory) {
                return { view: 'theory', slug: matchTheory[1] };
            }
            if (path === '/grammar' || path === '/grammar/' || (window.location && window.location.hash === '#grammar')) {
                return { view: 'list' };
            }
            return null;
        },

        handleCurrentRoute(shouldScroll = true, fromPopstate = false) {
            const route = this.parseRoute();
            if (!route) {
                const vt = document.getElementById('view-grammar-theory');
                if (vt) vt.classList.add('hidden');
                const vp = document.getElementById('view-grammar-practice');
                if (vp) vp.classList.add('hidden');
                if (typeof this.stopCbtTimer === 'function') this.stopCbtTimer();
                if (fromPopstate && typeof switchTab === 'function') {
                    const h = (window.location.hash || '').replace('#', '') || 'hom-nay';
                    switchTab(h.startsWith('trap=') ? 'bay-de-thi' : h, true);
                }
                return;
            }

            if (route.view === 'practice') {
                this.loadTopic(route.slug);
                this.showPracticeView(route.slug, shouldScroll);
            } else if (route.view === 'theory') {
                this.loadTopic(route.slug);
                this.showTheoryView(route.slug, shouldScroll);
            } else if (route.view === 'list') {
                this.navigateBackToTopics(fromPopstate);
            }
        },

        loadTopic(slug) {
            if (!slug) {
                this.isNotFound = true;
                this.missingSlug = '';
                this.topic = null;
                this.questions = [];
                return false;
            }

            const cleanSlug = slug.trim().toLowerCase();
            let topicData = null;

            if (typeof window.getGrammarTopic === 'function') {
                topicData = window.getGrammarTopic(cleanSlug);
            } else if (window.grammarDatabase && window.grammarDatabase[cleanSlug]) {
                topicData = window.grammarDatabase[cleanSlug];
            }

            if (!topicData) {
                this.isNotFound = true;
                this.missingSlug = cleanSlug;
                this.topic = null;
                this.questions = [];
                this.activeSlug = cleanSlug;
                return false;
            }

            this.isNotFound = false;
            this.missingSlug = '';
            this.activeSlug = cleanSlug;
            this.topic = topicData;
            this.loadTopicState(cleanSlug);
            this.questions = buildTopicQuestions(topicData);
            return true;
        },

        navigateToTheory(slug) {
            const targetSlug = slug || 'present-tenses';
            try {
                window.history.pushState({ view: 'grammar-theory', slug: targetSlug }, '', `/grammar/${targetSlug}`);
            } catch (e) {}
            this.loadTopic(targetSlug);
            this.showTheoryView(targetSlug, true);
        },

        navigateToPractice(slug) {
            const targetSlug = slug || 'present-tenses';
            try {
                window.history.pushState({ view: 'grammar-practice', slug: targetSlug }, '', `/grammar/${targetSlug}/practice`);
            } catch (e) {}
            this.loadTopic(targetSlug);
            this.showPracticeView(targetSlug, true);
        },

        navigateBackToTopics(skipHistory = false) {
            this.hideAllGrammarViews();
            if (typeof this.stopCbtTimer === 'function') this.stopCbtTimer();
            if (typeof switchTab === 'function') {
                switchTab('ngu-phap', !!skipHistory);
            } else {
                const el = document.getElementById('view-ngu-phap');
                if (el) el.classList.remove('hidden');
            }
            this.highlightSidebar();
            if (typeof renderAllGrammarGroups === 'function') {
                renderAllGrammarGroups();
            }
        },

        showTheoryView(slug, shouldScroll = true) {
            if (slug && (!this.topic || this.activeSlug !== slug)) {
                this.loadTopic(slug);
            }
            this.hideAllGrammarViews();
            const view = document.getElementById('view-grammar-theory');
            if (view) {
                view.classList.remove('hidden');
                if (this.isNotFound) {
                    this.renderNotFoundView(view);
                } else {
                    this.renderTheoryView();
                }
            }
            this.highlightSidebar();
            if (shouldScroll) window.scrollTo({ top: 0, behavior: 'smooth' });
        },

        showPracticeView(slug, shouldScroll = true) {
            if (slug && (!this.topic || this.activeSlug !== slug)) {
                this.loadTopic(slug);
            }
            this.hideAllGrammarViews();
            const view = document.getElementById('view-grammar-practice');
            if (view) {
                view.classList.remove('hidden');
                if (this.isNotFound) {
                    this.renderNotFoundView(view);
                } else {
                    this.renderPracticeView();
                    this.startCbtTimer();
                }
            }
            this.highlightSidebar();
            if (shouldScroll) window.scrollTo({ top: 0, behavior: 'smooth' });
        },

        hideAllGrammarViews() {
            this.stopCbtTimer();
            const allTabs = ['hom-nay', 'lo-trinh', 'ngu-phap', 'tu-vung', 'noi-viet', 'tu-dien', 'nghe', 'doc', 'thi-thu', 'bay-de-thi', 'nghe-chinh-ta', 'tu-vung-phim', 'take-note', 'tai-khoan', 'cai-dat'];
            allTabs.forEach(id => {
                const el = document.getElementById(`view-${id}`);
                if (el) el.classList.add('hidden');
            });
            const vt = document.getElementById('view-grammar-theory');
            if (vt) vt.classList.add('hidden');
            const vp = document.getElementById('view-grammar-practice');
            if (vp) vp.classList.add('hidden');
        },

        highlightSidebar() {
            document.querySelectorAll('[id^="nav-"]').forEach(el => {
                el.classList.remove(
                    'nav-active-home',
                    'nav-active-roadmap',
                    'nav-active-grammar',
                    'nav-active-vocab',
                    'nav-active-dict',
                    'nav-active-listen',
                    'nav-active-read',
                    'nav-active-mock',
                    'nav-active-traps',
                    'nav-active-dictation',
                    'nav-active-youglish',
                    'nav-active-note'
                );
            });
            const navEl = document.getElementById('nav-ngu-phap');
            if (navEl) {
                navEl.classList.add('nav-active-grammar');
            }
        },

        // =========================================================================
        // MÀN HÌNH 404 EMPTY STATE BẢO VỆ (KHÔNG FALLBACK ÂM THẦM)
        // =========================================================================
        renderNotFoundView(container) {
            container.innerHTML = `
                <div class="py-12 px-4 max-w-xl mx-auto">
                    <div class="glass-panel rounded-3xl p-8 sm:p-12 text-center border border-white/60 dark:border-slate-800 shadow-md space-y-5 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md">
                        <div class="w-20 h-20 rounded-full bg-rose-50 dark:bg-rose-950/40 text-rose-500 mx-auto flex items-center justify-center text-3xl shadow-inner border border-rose-200 dark:border-rose-800">
                            <i class="fa-solid fa-triangle-exclamation"></i>
                        </div>
                        <div>
                            <span class="px-3 py-1 rounded-full bg-rose-100 text-rose-800 text-[11px] font-extrabold uppercase tracking-wide">404 - Không tìm thấy</span>
                            <h2 class="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-2.5">Chuyên đề không tồn tại</h2>
                            <p class="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                                Đường dẫn <code class="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-purple-700 dark:text-purple-300 font-mono text-xs font-bold">/grammar/${this.missingSlug || 'unknown'}</code> chưa có trong hệ thống hoặc đã được cập nhật.
                            </p>
                        </div>
                        <div class="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                            <button onclick="GrammarEngine.navigateBackToTopics()" class="w-full sm:w-auto px-6 py-3 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-extrabold text-xs shadow-lg shadow-purple-500/25 flex items-center justify-center gap-2 hover:scale-105 active:scale-95 transition">
                                <i class="fa-solid fa-arrow-left"></i>
                                <span>Quay lại kho ngữ pháp</span>
                            </button>
                            <button onclick="GrammarEngine.navigateToTheory('present-tenses')" class="w-full sm:w-auto px-5 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-extrabold text-xs transition">
                                <span>Học Các thì hiện tại ➔</span>
                            </button>
                        </div>
                    </div>
                </div>
            `;
        },

        // =========================================================================
        // MÀN HÌNH 1: RENDER TRANG LÝ THUYẾT CHUYÊN SÂU (/grammar/[slug])
        // =========================================================================
        renderTheoryView() {
            const container = document.getElementById('view-grammar-theory');
            if (!container || !this.topic) return;

            const t = this.topic;
            const isBookmarked = this.savedBookmarks.topics.includes(t.slug);
            const correctCount = Object.values(this.questionStatusMap).filter(v => v === 'correct').length;
            const totalCount = this.questions.length;

            // Normalize Mental Model Steps
            const flowSteps = t.mentalModel ? (t.mentalModel.flowSteps || t.mentalModel.steps || []) : [];
            const mentalModelExplanation = (t.mentalModel && t.mentalModel.explanation) || t.description;

            // Normalize Level Badge (Minimalist, zero emoji)
            let levelBadgeHtml = '';
            if (t.level === '0-500') {
                levelBadgeHtml = '<span class="px-2.5 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200/80 text-xs font-semibold">0–500 Căn bản</span>';
            } else if (t.level === '600+') {
                levelBadgeHtml = '<span class="px-2.5 py-0.5 rounded-md bg-indigo-50 text-indigo-700 border border-indigo-200/80 text-xs font-semibold">600+ Cốt lõi</span>';
            } else {
                levelBadgeHtml = '<span class="px-2.5 py-0.5 rounded-md bg-amber-50 text-amber-700 border border-amber-200/80 text-xs font-semibold">800+ Nâng cao</span>';
            }

            // Normalize Usage Comparison
            let usageLeftHtml = '';
            let usageRightHtml = '';
            if (t.usageComparison) {
                if (t.usageComparison.leftBox && t.usageComparison.rightBox) {
                    const lb = t.usageComparison.leftBox;
                    const rb = t.usageComparison.rightBox;
                    usageLeftHtml = `
                        <div class="p-3.5 rounded-2xl bg-purple-50/70 dark:bg-slate-800 border border-purple-200/70 dark:border-slate-700 space-y-1.5">
                            <div class="text-xs font-black text-purple-900 dark:text-purple-300 flex items-center gap-1.5">
                                <span class="w-2 h-2 rounded-full bg-purple-600"></span>
                                <span>${lb.title}:</span>
                            </div>
                            <ul class="text-[11.5px] font-medium text-slate-700 dark:text-slate-300 space-y-1 list-disc list-inside">
                                ${(lb.items || []).map(it => `<li>${it}</li>`).join('')}
                            </ul>
                            ${lb.note ? `<div class="text-[10.5px] text-purple-700 dark:text-purple-400 italic pt-1">${lb.note}</div>` : ''}
                        </div>
                    `;
                    usageRightHtml = `
                        <div class="p-3.5 rounded-2xl bg-emerald-50/70 dark:bg-slate-800 border border-emerald-200/70 dark:border-slate-700 space-y-1.5">
                            <div class="text-xs font-black text-emerald-900 dark:text-emerald-300 flex items-center gap-1.5">
                                <span class="w-2 h-2 rounded-full bg-emerald-600"></span>
                                <span>${rb.title}:</span>
                            </div>
                            <ul class="text-[11.5px] font-medium text-slate-700 dark:text-slate-300 space-y-1 list-disc list-inside">
                                ${(rb.items || []).map(it => `<li>${it}</li>`).join('')}
                            </ul>
                            ${rb.note ? `<div class="text-[10.5px] text-emerald-700 dark:text-emerald-400 italic pt-1">${rb.note}</div>` : ''}
                        </div>
                    `;
                } else if (t.usageComparison.singular && t.usageComparison.plural) {
                    const sg = t.usageComparison.singular;
                    const pl = t.usageComparison.plural;
                    usageLeftHtml = `
                        <div class="p-3 rounded-2xl bg-purple-50/70 dark:bg-slate-800 border border-purple-200/70 dark:border-slate-700 space-y-1">
                            <div class="text-xs font-black text-purple-800 dark:text-purple-300 flex items-center gap-1.5">
                                <span class="w-2 h-2 rounded-full bg-purple-600"></span>
                                <span>${sg.title}:</span>
                            </div>
                            <div class="text-[11.5px] font-semibold text-slate-700 dark:text-slate-300">
                                ${(sg.subjects || []).join(', ')} ➔ <strong class="text-purple-700 dark:text-purple-300">${sg.rule || ''}</strong>
                            </div>
                        </div>
                    `;
                    usageRightHtml = `
                        <div class="p-3 rounded-2xl bg-emerald-50/70 dark:bg-slate-800 border border-emerald-200/70 dark:border-slate-700 space-y-1">
                            <div class="text-xs font-black text-emerald-800 dark:text-emerald-300 flex items-center gap-1.5">
                                <span class="w-2 h-2 rounded-full bg-emerald-600"></span>
                                <span>${pl.title}:</span>
                            </div>
                            <div class="text-[11.5px] font-semibold text-slate-700 dark:text-slate-300">
                                ${(pl.subjects || []).join(', ')} ➔ <strong class="text-emerald-700 dark:text-emerald-300">${pl.rule || ''}</strong>
                            </div>
                        </div>
                    `;
                }
            }

            const allFormulaItems = [];
            const seenFormulaSet = new Set();
            (t.goldenRule && Array.isArray(t.goldenRule.formulas) ? t.goldenRule.formulas : []).forEach((f, idx) => {
                const txt = cleanFormula(f);
                if (txt && !seenFormulaSet.has(txt.toLowerCase())) {
                    seenFormulaSet.add(txt.toLowerCase());
                    allFormulaItems.push({ id: `gr_${t.slug}_${idx}`, formula: txt });
                }
            });
            (t.quickFormulas || []).forEach((f, idx) => {
                const txt = cleanFormula(f.formula);
                if (txt && !seenFormulaSet.has(txt.toLowerCase())) {
                    seenFormulaSet.add(txt.toLowerCase());
                    allFormulaItems.push({ id: f.id || `qf_${t.slug}_${idx}`, formula: txt });
                }
            });

            container.innerHTML = `
                <div class="space-y-4 pb-32 max-w-6xl mx-auto">
                    <!-- 3.1. COMPACT DOCUMENT HEADER -->
                    <div class="bg-white/95 dark:bg-slate-900/95 rounded-2xl p-4 sm:p-5 border border-slate-200/80 dark:border-slate-800 shadow-2xs">
                        <div class="flex items-center gap-2 text-[11px] font-medium text-slate-400 mb-2">
                            <button onclick="GrammarEngine.navigateBackToTopics()" class="hover:text-slate-700 dark:hover:text-slate-200 transition cursor-pointer flex items-center gap-1">
                                <i class="fa-solid fa-arrow-left text-[10px]"></i>
                                <span>Danh sách chuyên đề</span>
                            </button>
                            <i class="fa-solid fa-chevron-right text-[8px] opacity-60"></i>
                            <span class="text-slate-600 dark:text-slate-300 font-semibold">${t.title}</span>
                        </div>

                        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div class="space-y-1">
                                <div class="flex flex-wrap items-center gap-2">
                                    <h1 class="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">${t.title}</h1>
                                    ${(t.targetTags || []).map(tag => `
                                        <span class="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[11px] font-semibold">${tag}</span>
                                    `).join('')}
                                    ${levelBadgeHtml}
                                </div>
                                <p class="text-xs text-slate-500 dark:text-slate-400 max-w-2xl leading-relaxed">${t.description}</p>
                            </div>

                            <div class="flex items-center gap-2 shrink-0">
                                <button onclick="GrammarEngine.toggleTopicBookmark('${t.slug}')" class="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold hover:bg-slate-100 transition flex items-center gap-1.5 cursor-pointer">
                                    <i class="${isBookmarked ? 'fa-solid text-indigo-600' : 'fa-regular'} fa-bookmark text-xs"></i>
                                    <span>Sổ tay</span>
                                    <span class="px-1.5 py-0.5 rounded-md bg-slate-200/80 dark:bg-slate-700 text-[10px] font-bold">${this.savedBookmarks.topics.length}</span>
                                </button>
                                <button onclick="GrammarEngine.navigateToPractice('${t.slug}')" class="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-indigo-600 text-white font-semibold text-xs flex items-center gap-1.5 transition cursor-pointer">
                                    <i class="fa-solid fa-play text-[10px]"></i>
                                    <span>Luyện tập (${totalCount} câu) →</span>
                                </button>
                            </div>
                        </div>
                    </div>

                    <!-- 3.2. SMART READING FLOW: LEFT STEP-BY-STEP (8 COL) + RIGHT CHEAT SHEET (4 COL) -->
                    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                        <!-- LEFT: LUỒNG ĐỌC TỪ TRÊN XUỐNG 1 -> 2 -> 3 -> 4 -->
                        <div class="lg:col-span-8 space-y-4">
                            <!-- Bước 1: Bản chất & Quy trình tư duy -->
                            <div class="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-2xs space-y-3">
                                <div class="flex items-center justify-between gap-2">
                                    <span class="text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">1. Bản chất &amp; Cách tư duy nhanh</span>
                                    <span class="text-[11px] text-slate-400 font-medium">${cleanFormula(t.goldenRule ? t.goldenRule.title : '')}</span>
                                </div>
                                <p class="text-sm font-medium text-slate-800 dark:text-slate-100 leading-relaxed">
                                    ${cleanFormula(t.goldenRule ? t.goldenRule.note : mentalModelExplanation)}
                                </p>
                                ${flowSteps.length ? `
                                    <div class="pt-2 border-t border-slate-100 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                                        ${flowSteps.map((s, si) => `
                                            <div class="p-3 rounded-xl bg-slate-50/80 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/70 space-y-1">
                                                <div class="text-[10.5px] font-bold uppercase tracking-wider text-slate-400">Bước ${s.step || (si + 1)}</div>
                                                <div class="text-xs font-bold text-slate-900 dark:text-white">${s.label || 'Phân tích'}</div>
                                                <div class="text-[11.5px] text-slate-600 dark:text-slate-300 leading-snug">${s.action || s}</div>
                                            </div>
                                        `).join('')}
                                    </div>
                                ` : ''}
                            </div>

                            <!-- Bước 2: Phân biệt Cách dùng thực chiến -->
                            ${(usageLeftHtml || usageRightHtml) ? `
                                <div class="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-2xs space-y-3">
                                    <div class="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                                        2. Cách dùng thực chiến
                                    </div>
                                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                        ${usageLeftHtml}
                                        ${usageRightHtml}
                                    </div>
                                </div>
                            ` : ''}

                            <!-- Bước 3: Bẫy thường gặp -->
                            ${(t.traps && t.traps.length) ? `
                                <div class="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-2xs space-y-3">
                                    <div class="flex items-center justify-between">
                                        <span class="text-[11px] font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">3. Bẫy đề thi cần tránh</span>
                                        <span class="text-[11px] text-slate-400">${t.traps.length} lưu ý</span>
                                    </div>
                                    <div class="space-y-2.5">
                                        ${t.traps.map((trap, idx) => `
                                            <div class="p-3.5 rounded-xl bg-slate-50/70 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700 space-y-1.5">
                                                <div class="text-xs font-bold text-slate-900 dark:text-white">${idx + 1}. ${trap.title}</div>
                                                <p class="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">${trap.explanation}</p>
                                                ${(trap.wrongExample || trap.incorrectExample || trap.rightExample || trap.correctExample) ? `
                                                    <div class="text-[11.5px] flex flex-col sm:flex-row sm:items-center gap-2 pt-1">
                                                        <span class="text-rose-600 dark:text-rose-400 line-through">${trap.wrongExample || trap.incorrectExample || ''}</span>
                                                        <span class="text-emerald-700 dark:text-emerald-400 font-semibold">→ ${trap.rightExample || trap.correctExample || ''}</span>
                                                    </div>
                                                ` : ''}
                                            </div>
                                        `).join('')}
                                    </div>
                                </div>
                            ` : ''}

                            <!-- Bước 4: Ví dụ ngữ cảnh chuẩn -->
                            ${(t.examples && t.examples.length) ? `
                                <div class="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-2xs space-y-3">
                                    <div class="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                        4. Ví dụ ngữ cảnh (${t.examples.length} câu mẫu)
                                    </div>
                                    <div class="space-y-2">
                                        ${t.examples.map(ex => {
                                            const enText = ex.sentenceEn || ex.en || '';
                                            const viText = ex.sentenceVi || ex.vi || '';
                                            return `
                                                <div class="p-3.5 rounded-xl bg-slate-50/70 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700 flex items-start justify-between gap-3">
                                                    <div class="space-y-0.5">
                                                        <p class="text-xs sm:text-[13px] font-semibold text-slate-900 dark:text-white leading-snug">${enText}</p>
                                                        <p class="text-[11.5px] text-slate-500 dark:text-slate-400">${viText}</p>
                                                    </div>
                                                    <button onclick="GrammarEngine.speakText('${enText.replace(/'/g, "\\'")}')" class="w-7 h-7 rounded-lg bg-white dark:bg-slate-900 border border-slate-200/80 text-slate-600 hover:text-slate-900 flex items-center justify-center shrink-0 cursor-pointer transition" title="Nghe phát âm">
                                                        <i class="fa-solid fa-volume-high text-[10px]"></i>
                                                    </button>
                                                </div>
                                            `;
                                        }).join('')}
                                    </div>
                                </div>
                            ` : ''}
                        </div>

                        <!-- RIGHT: TÓM TẮT BỎ TÚI (STICKY SIDEBAR - CÔNG THỨC + MẸO + BẮT ĐẦU) -->
                        <aside class="lg:col-span-4 lg:sticky lg:top-4 space-y-4">
                            <div class="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-2xs space-y-4">
                                <div class="space-y-2">
                                    <div class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Công thức cốt lõi</div>
                                    <div class="space-y-1.5">
                                        ${allFormulaItems.map(f => {
                                            const isSaved = GrammarEngine.savedBookmarks.formulas.includes(f.id);
                                            return `
                                                <div class="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200/70 dark:border-slate-700 text-xs font-bold text-slate-900 dark:text-slate-100 flex items-center justify-between gap-2">
                                                    <div class="flex flex-wrap items-center gap-1 min-w-0">${renderFormulaChips(f.formula)}</div>
                                                    <button onclick="GrammarEngine.toggleFormulaBookmark('${f.id}')" class="text-slate-400 hover:text-slate-900 cursor-pointer shrink-0" title="Lưu công thức">
                                                        <i class="${isSaved ? 'fa-solid text-indigo-600' : 'fa-regular'} fa-bookmark text-[11px]"></i>
                                                    </button>
                                                </div>
                                            `;
                                        }).join('')}
                                    </div>
                                </div>

                                <div class="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
                                    <div class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Mẹo nhớ nhanh</div>
                                    <div class="space-y-1.5">
                                        ${(t.quickTips || []).map(tip => `
                                            <div class="text-xs text-slate-700 dark:text-slate-300 flex items-start gap-2">
                                                <i class="fa-solid fa-check text-emerald-600 text-[10px] mt-1 shrink-0"></i>
                                                <span class="leading-snug">${tip}</span>
                                            </div>
                                        `).join('')}
                                    </div>
                                    ${t.mascotTip ? `
                                        <p class="text-[11.5px] text-slate-500 dark:text-slate-400 pt-1 italic">${t.mascotTip}</p>
                                    ` : ''}
                                </div>

                                <div class="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
                                    <div class="flex items-center justify-between text-xs text-slate-500">
                                        <span>Tiến độ bài tập</span>
                                        <strong class="text-slate-900 dark:text-white tabular-nums">${correctCount}/${totalCount} câu đúng</strong>
                                    </div>
                                    <button onclick="GrammarEngine.navigateToPractice('${t.slug}')" class="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-indigo-600 dark:hover:bg-indigo-700 text-white font-semibold text-xs flex items-center justify-center gap-1.5 transition cursor-pointer">
                                        <span>Bắt đầu Luyện tập (${totalCount} câu) →</span>
                                    </button>
                                </div>
                            </div>
                        </aside>
                    </div>
                </div>
            `;
        },

        // =========================================================================
        // MÀN HÌNH 2: RENDER ĐẤU TRƯỜNG LUYỆN TẬP 2 CỘT (/grammar/[slug]/practice)
        // ETS CBT EXAMINATION ENVIRONMENT (30S TIMER RING, QUESTION PALETTE 1-30, 3-STEP REASONING)
        // =========================================================================
        renderPracticeView() {
            const container = document.getElementById('view-grammar-practice');
            if (!container || !this.topic) return;

            const q = this.questions[this.currentQuestionIndex] || this.questions[0];
            const total = this.questions.length;
            const progressPct = total > 0 ? Math.round(((this.currentQuestionIndex + 1) / total) * 100) : 0;
            const answeredCount = Object.keys(this.questionStatusMap).length;
            const correctCount = Object.values(this.questionStatusMap).filter(v => v === 'correct').length;
            const flaggedCount = this.flaggedQuestions.length;
            const unansweredCount = Math.max(0, total - answeredCount);
            const selectedOpt = this.selectedOption;
            const isAnswered = this.isAnswered;
            const isBookmarked = q ? this.savedBookmarks.questions.includes(q.id) : false;
            const isFlagged = q ? this.flaggedQuestions.includes(q.id) : false;

            container.innerHTML = `
                <div class="space-y-3.5 pb-32 max-w-6xl mx-auto">
                    <!-- 4.1. MINIMALIST STICKY HEADER & QUESTION PALETTE -->
                    <div class="sticky top-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md rounded-2xl p-3.5 sm:p-4 border border-slate-200/80 dark:border-slate-800 shadow-2xs space-y-3">
                        <div class="flex flex-wrap items-center justify-between gap-2.5">
                            <div class="flex items-center gap-2.5">
                                <button onclick="GrammarEngine.navigateToTheory('${this.topic.slug}')" class="w-8 h-8 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-slate-900 hover:bg-slate-100 flex items-center justify-center transition cursor-pointer" title="Quay lại lý thuyết">
                                    <i class="fa-solid fa-arrow-left text-xs"></i>
                                </button>
                                <div>
                                    <div class="flex items-center gap-1.5 text-[11px] text-slate-400 font-medium">
                                        <span>ETS CBT Part 5</span>
                                        <span>·</span>
                                        <span class="text-slate-600 dark:text-slate-300 font-semibold">${this.topic.title}</span>
                                    </div>
                                    <div class="flex items-center gap-2 mt-0.5">
                                        <span class="text-sm font-bold text-slate-900 dark:text-white tabular-nums">Câu ${this.currentQuestionIndex + 1}/${total}</span>
                                        <span class="px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 text-[11px] font-semibold tabular-nums">Đúng ${correctCount}</span>
                                    </div>
                                </div>
                            </div>

                            <!-- Compact CBT Timer -->
                            <div class="flex items-center gap-2 px-2.5 py-1 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700">
                                <div class="relative w-8 h-8 flex items-center justify-center shrink-0">
                                    <svg class="w-8 h-8 transform -rotate-90" viewBox="0 0 44 44">
                                        <circle cx="22" cy="22" r="18" fill="none" stroke="currentColor" stroke-width="3" class="text-slate-200 dark:text-slate-700" />
                                        <circle id="cbtTimerRing" cx="22" cy="22" r="18" fill="none" stroke="#0f172a" stroke-width="3.5" stroke-dasharray="113.1" stroke-dashoffset="0" stroke-linecap="round" class="transition-all duration-300 dark:stroke-indigo-400" />
                                    </svg>
                                    <span id="cbtTimerText" class="absolute inset-0 flex items-center justify-center text-[10px] font-bold font-mono text-slate-800 dark:text-slate-200">${this.cbtTimerSeconds}s</span>
                                </div>
                                <span class="hidden sm:inline text-[11px] font-semibold text-slate-600 dark:text-slate-300">${this.cbtExamMode ? '30s/câu' : 'Tự do'}</span>
                                <button onclick="GrammarEngine.resetCbtTimer()" title="Làm mới đồng hồ" class="w-6 h-6 rounded-lg hover:bg-slate-200/70 dark:hover:bg-slate-700 text-slate-400 hover:text-slate-700 flex items-center justify-center transition text-[11px] cursor-pointer">
                                    <i class="fa-solid fa-arrow-rotate-right"></i>
                                </button>
                            </div>

                            <!-- Clean Monochrome Toolbar -->
                            <div class="flex items-center gap-1.5 flex-wrap">
                                <button type="button" onclick="GrammarEngine.toggleFlagQuestion()" class="px-2.5 py-1.5 rounded-xl ${isFlagged ? 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300' : 'bg-slate-50 text-slate-600 dark:bg-slate-800 dark:text-slate-300 border-slate-200/80 dark:border-slate-700 hover:bg-slate-100'} border text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer" title="Đánh dấu câu hỏi xem lại">
                                    <i class="fa-${isFlagged ? 'solid' : 'regular'} fa-flag text-[11px] ${isFlagged ? 'text-amber-500' : ''}"></i>
                                    <span class="hidden md:inline">${isFlagged ? 'Đã đánh dấu' : 'Đánh dấu'}</span>
                                </button>
                                <button type="button" onclick="GrammarEngine.toggleReasoningDrawer(true)" class="px-2.5 py-1.5 rounded-xl bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200/80 dark:border-slate-700 text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer" title="Mở phân tích suy luận 3 bước">
                                    <i class="fa-solid fa-list-check text-[11px] text-indigo-600 dark:text-indigo-400"></i>
                                    <span>3 bước</span>
                                </button>
                                <button type="button" onclick="GrammarEngine.toggleCbtExamMode()" class="px-2.5 py-1.5 rounded-xl ${this.cbtExamMode ? 'bg-slate-900 text-white border-slate-900 dark:bg-indigo-600' : 'bg-slate-50 text-slate-600 dark:bg-slate-800 dark:text-slate-300 border-slate-200/80'} border text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer" title="Chế độ thi CBT 30s">
                                    <i class="fa-solid fa-stopwatch text-[11px]"></i>
                                    <span class="hidden sm:inline">${this.cbtExamMode ? 'Thi CBT' : 'Tự do'}</span>
                                </button>
                                <button onclick="GrammarEngine.toggleTheoryDrawer(true)" class="px-2.5 py-1.5 rounded-xl bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700 text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer" title="Xem lý thuyết">
                                    <i class="fa-solid fa-book-open text-[11px]"></i>
                                    <span class="hidden sm:inline">Lý thuyết</span>
                                </button>
                                <button type="button" onclick="GrammarEngine.toggleXRay()" class="px-2.5 py-1.5 rounded-xl ${this.showXRay ? 'bg-blue-600 text-white border-blue-600' : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200/80 dark:border-slate-700 hover:bg-slate-100'} border text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer" title="X-Ray phân tích cấu trúc câu">
                                    <i class="fa-solid fa-microscope text-[11px]"></i>
                                    <span>X-Ray</span>
                                </button>
                                <button type="button" onclick="GrammarEngine.toggleSplitView()" class="px-2.5 py-1.5 rounded-xl ${this.splitViewMode ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200/80 dark:border-slate-700 hover:bg-slate-100'} border text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer" title="Ghim công thức nhanh">
                                    <i class="fa-solid fa-table-columns text-[11px]"></i>
                                    <span class="hidden sm:inline">Split-View</span>
                                </button>
                                <button type="button" onclick="GrammarEngine.toggleSpeedDrill()" class="px-2.5 py-1.5 rounded-xl ${this.speedDrillMode ? 'bg-rose-600 text-white border-rose-600' : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200/80 dark:border-slate-700 hover:bg-slate-100'} border text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer" title="Đua tốc độ 5 giây">
                                    <i class="fa-solid fa-bolt text-[11px]"></i>
                                    <span>5s</span>
                                </button>
                                <button onclick="GrammarEngine.toggleQuestionBookmark(${q.id})" class="w-8 h-8 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 text-slate-500 hover:text-slate-900 flex items-center justify-center transition cursor-pointer" title="Lưu vào Sổ tay">
                                    <i class="${isBookmarked ? 'fa-solid text-indigo-600' : 'fa-regular'} fa-bookmark text-xs"></i>
                                </button>
                            </div>
                        </div>

                        ${this.showXRay ? `
                            <div class="flex flex-wrap items-center gap-3 text-[11px] pt-1">
                                <span class="font-semibold text-slate-500">Chú giải X-Ray:</span>
                                <span class="xray-sv">Trợ/Động từ chính</span>
                                <span class="xray-prep">[Cụm giới từ / Mệnh đề phụ]</span>
                                <span class="xray-sig">Từ tín hiệu thì/loại từ</span>
                            </div>
                        ` : ''}

                        <!-- Compact Question Palette -->
                        <div class="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2">
                            <div class="flex items-center justify-between text-[11px] font-medium text-slate-500 flex-wrap gap-2">
                                <div class="flex items-center gap-3 flex-wrap">
                                    <span>Đã làm <strong class="text-emerald-600 tabular-nums">${answeredCount}</strong></span>
                                    <span>Đánh dấu <strong class="text-amber-600 tabular-nums">${flaggedCount}</strong></span>
                                    <span>Còn lại <strong class="text-slate-700 dark:text-slate-300 tabular-nums">${unansweredCount}</strong></span>
                                </div>
                                <span class="tabular-nums">Tiến độ ${progressPct}%</span>
                            </div>

                            <div class="flex items-center gap-1 overflow-x-auto pb-0.5 max-w-full scrollbar-thin">
                                ${this.questions.map((ques, idx) => {
                                    const isCur = idx === this.currentQuestionIndex;
                                    const status = this.questionStatusMap[ques.id];
                                    const isAns = status !== undefined;
                                    const isFlg = this.flaggedQuestions.includes(ques.id);
                                    let btnClass = 'bg-slate-50 dark:bg-slate-800 border-slate-200/80 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-slate-400';
                                    if (isCur) {
                                        btnClass = 'bg-slate-900 border-slate-900 dark:bg-indigo-600 dark:border-indigo-600 text-white font-bold';
                                    } else if (isFlg) {
                                        btnClass = 'bg-amber-50 dark:bg-amber-950/60 border-amber-300 dark:border-amber-700 text-amber-800 dark:text-amber-200 font-semibold';
                                    } else if (isAns) {
                                        btnClass = status === 'correct' ? 'bg-emerald-600 text-white font-semibold border-emerald-600' : 'bg-rose-500 text-white font-semibold border-rose-500';
                                    }
                                    return `
                                        <button type="button" onclick="GrammarEngine.jumpToQuestion(${idx})" class="w-7 h-7 rounded-lg border flex items-center justify-center text-[11px] tabular-nums shrink-0 transition relative cursor-pointer ${btnClass}" title="Câu ${idx + 1}">
                                            ${idx + 1}
                                        </button>
                                    `;
                                }).join('')}
                            </div>
                        </div>

                        <div class="w-full h-1 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                            <div class="h-full bg-slate-900 dark:bg-indigo-500 rounded-full transition-all duration-300" style="width: ${progressPct}%"></div>
                        </div>
                    </div>

                    ${this.splitViewMode ? `
                        <div class="rounded-2xl px-4 py-3 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
                            <div class="space-y-0.5">
                                <div class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Công thức nhanh · ${this.topic.title}</div>
                                <div class="text-xs font-semibold text-slate-800 dark:text-slate-200">${(this.topic.goldenRule && this.topic.goldenRule.formulas ? this.topic.goldenRule.formulas.map(cleanFormula).join(' · ') : cleanFormula(this.topic.goldenRule?.note || ''))}</div>
                            </div>
                            <span class="text-[11px] text-slate-500 dark:text-slate-400">${cleanFormula((this.topic.quickTips && this.topic.quickTips[0]) || '')}</span>
                        </div>
                    ` : ''}

                    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
                        <!-- CỘT TRÁI: ĐỀ BÀI & ĐÁP ÁN -->
                        <div class="lg:col-span-7 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6 shadow-2xs space-y-5">
                            <div class="flex items-center justify-between">
                                <span class="text-[11px] font-bold tracking-wider uppercase text-slate-400">
                                    ${q.instruction || 'CHỌN ĐÁP ÁN ĐÚNG'}
                                </span>
                                ${isFlagged ? `
                                    <span class="px-2 py-0.5 rounded-md bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-200 text-[10.5px] font-semibold flex items-center gap-1">
                                        <i class="fa-solid fa-flag text-[9px]"></i> Đánh dấu
                                    </span>
                                ` : ''}
                            </div>

                            <div class="space-y-2">
                                <h3 class="text-base sm:text-lg font-semibold text-slate-900 dark:text-white leading-relaxed">
                                    ${this.formatQuestionText(q.questionText)}
                                </h3>
                                ${this.isBilingual && q.translationVi ? `
                                    <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 text-xs text-slate-600 dark:text-slate-300 border border-slate-200/60 dark:border-slate-700">
                                        ${q.translationVi}
                                    </div>
                                ` : ''}
                            </div>

                            <div class="space-y-2.5">
                                ${(q.options || []).map(opt => {
                                    const isChosen = selectedOpt === opt.key;
                                    const isCorrect = opt.key === q.correctAnswer;
                                    let cardClass = 'bg-white dark:bg-slate-900 border-slate-200/90 dark:border-slate-700 hover:border-slate-400 hover:bg-slate-50/60 cursor-pointer';
                                    let circleClass = 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300';
                                    let statusIcon = opt.key;
                                    let inlineFeedbackHtml = '';

                                    if (isAnswered) {
                                        if (isChosen && !isCorrect) {
                                            cardClass = 'border border-rose-400 bg-rose-50/50 dark:bg-rose-950/40';
                                            circleClass = 'bg-rose-500 text-white';
                                            statusIcon = '<i class="fa-solid fa-xmark text-[10px]"></i>';
                                            inlineFeedbackHtml = `
                                                <div class="text-[11.5px] font-medium text-rose-600 dark:text-rose-400 pt-1.5 border-t border-rose-200/60 dark:border-rose-900">
                                                    ${opt.inlineExplanation}
                                                </div>
                                            `;
                                        } else if (isCorrect) {
                                            cardClass = 'border border-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/40';
                                            circleClass = 'bg-emerald-600 text-white';
                                            statusIcon = '<i class="fa-solid fa-check text-[10px]"></i>';
                                            inlineFeedbackHtml = `
                                                <div class="text-[11.5px] font-medium text-emerald-700 dark:text-emerald-400 pt-1.5 border-t border-emerald-200/60 dark:border-emerald-900">
                                                    ${opt.inlineExplanation}
                                                </div>
                                            `;
                                        } else {
                                            cardClass = 'border-slate-200/70 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-800/40 opacity-60';
                                            inlineFeedbackHtml = `
                                                <div class="text-[11px] text-slate-500 dark:text-slate-400 pt-1 border-t border-slate-100 dark:border-slate-800">
                                                    ${opt.inlineExplanation}
                                                </div>
                                            `;
                                        }
                                    }

                                    return `
                                        <div onclick="GrammarEngine.selectOption('${opt.key}')" class="px-4 py-3 rounded-xl border transition space-y-1.5 ${cardClass}">
                                            <div class="flex items-center gap-3">
                                                <div class="w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 transition ${circleClass}">
                                                    ${statusIcon}
                                                </div>
                                                <div class="text-sm font-medium text-slate-800 dark:text-slate-100 flex-1">
                                                    ${opt.text}
                                                </div>
                                            </div>
                                            ${inlineFeedbackHtml}
                                        </div>
                                    `;
                                }).join('')}
                            </div>

                            <div class="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800">
                                <button onclick="GrammarEngine.prevQuestion()" ${this.currentQuestionIndex === 0 ? 'disabled' : ''} class="px-3.5 py-2 rounded-xl bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold transition disabled:opacity-40 disabled:pointer-events-none flex items-center gap-1.5 cursor-pointer">
                                    <i class="fa-solid fa-chevron-left text-[10px]"></i>
                                    <span>Câu trước</span>
                                </button>

                                <div class="text-[11px] text-slate-400 hidden sm:block">
                                    Phím tắt <kbd class="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[10px]">A</kbd> <kbd class="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[10px]">B</kbd> <kbd class="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[10px]">C</kbd> <kbd class="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[10px]">D</kbd>
                                </div>

                                <button onclick="GrammarEngine.nextQuestion()" class="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-indigo-600 dark:hover:bg-indigo-700 text-white font-semibold text-xs flex items-center gap-1.5 transition cursor-pointer">
                                    <span>${this.currentQuestionIndex === total - 1 ? 'Xem tổng kết' : 'Câu tiếp theo'}</span>
                                    <i class="fa-solid fa-chevron-right text-[10px]"></i>
                                </button>
                            </div>
                        </div>

                        <!-- CỘT PHẢI: SUY LUẬN & PHÂN TÍCH -->
                        <div class="lg:col-span-5 space-y-3.5">
                            ${!isAnswered ? `
                                <div class="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-7 shadow-2xs flex flex-col items-center justify-center text-center min-h-[300px] space-y-3">
                                    <div class="w-11 h-11 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 flex items-center justify-center text-base">
                                        <i class="fa-regular fa-lightbulb"></i>
                                    </div>
                                    <h4 class="text-sm font-bold text-slate-800 dark:text-slate-200">Hướng dẫn suy luận</h4>
                                    <p class="text-xs text-slate-400 max-w-xs leading-relaxed">
                                        Chọn một đáp án ở cột bên trái hoặc mở phân tích 3 bước để xem cấu trúc giải câu.
                                    </p>
                                    <button onclick="GrammarEngine.toggleReasoningDrawer(true)" class="px-3.5 py-2 rounded-xl bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 border border-slate-200/80 dark:border-slate-700 transition cursor-pointer flex items-center gap-1.5">
                                        <span>Xem phân tích 3 bước</span>
                                        <i class="fa-solid fa-arrow-right text-[10px]"></i>
                                    </button>
                                </div>
                            ` : `
                                <div class="space-y-3.5">
                                    <div class="px-4 py-3 rounded-2xl ${selectedOpt === q.correctAnswer ? 'bg-emerald-50/70 border border-emerald-200 dark:bg-slate-800' : 'bg-rose-50/70 border border-rose-200 dark:bg-slate-800'} flex items-center justify-between">
                                        <div class="flex items-center gap-2 font-bold text-xs">
                                            ${selectedOpt === q.correctAnswer ? `
                                                <span class="w-6 h-6 rounded-lg bg-emerald-600 text-white flex items-center justify-center text-[10px]"><i class="fa-solid fa-check"></i></span>
                                                <span class="text-emerald-800 dark:text-emerald-300">Chính xác</span>
                                            ` : `
                                                <span class="w-6 h-6 rounded-lg bg-rose-500 text-white flex items-center justify-center text-[10px]"><i class="fa-solid fa-xmark"></i></span>
                                                <span class="text-rose-800 dark:text-rose-300">Chưa đúng</span>
                                            `}
                                        </div>
                                        <div class="flex items-center gap-2">
                                            <button onclick="GrammarEngine.toggleReasoningDrawer(true)" class="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-[11px] font-semibold hover:bg-slate-50 transition cursor-pointer">
                                                Mở Drawer
                                            </button>
                                            <span class="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-800 dark:text-white">
                                                Đáp án <strong class="text-emerald-600">${q.correctAnswer}</strong>
                                            </span>
                                        </div>
                                    </div>

                                    <div class="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-4 shadow-2xs space-y-3.5 max-h-[80vh] overflow-y-auto">
                                        <div class="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
                                            <div class="flex items-center gap-2 text-slate-700 dark:text-slate-300 font-bold text-xs uppercase tracking-wider">
                                                <i class="fa-solid fa-list-check text-xs"></i>
                                                <span>Cách suy luận (3 bước)</span>
                                            </div>
                                            <span class="text-[10.5px] font-bold text-slate-400">ETS CBT Standard</span>
                                        </div>

                                        <!-- Bước 1: Grammatical Category -->
                                        <div class="space-y-1">
                                            <div class="text-xs font-black text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                                                <span class="w-5 h-5 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center text-[10px] font-extrabold">1</span>
                                                <span>Bước 1: Phân loại từ loại & chỗ trống</span>
                                            </div>
                                            <p class="text-xs text-slate-600 dark:text-slate-300 pl-6 leading-relaxed">
                                                ${q.reasoning ? q.reasoning.step1_slotAnalysis : ''}
                                            </p>
                                        </div>

                                        <!-- Bước 2: Distractor Elimination -->
                                        <div class="space-y-1">
                                            <div class="text-xs font-black text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                                                <span class="w-5 h-5 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center text-[10px] font-extrabold">2</span>
                                                <span>Bước 2: Loại trừ phương án nhiễu & bẫy</span>
                                            </div>
                                            <p class="text-xs text-slate-600 dark:text-slate-300 pl-6 leading-relaxed">
                                                ${q.reasoning && q.reasoning.step2_tenseAnalysis ? q.reasoning.step2_tenseAnalysis.text : ''}
                                            </p>
                                            ${q.reasoning && q.reasoning.step2_tenseAnalysis && q.reasoning.step2_tenseAnalysis.eliminatedKeys && q.reasoning.step2_tenseAnalysis.eliminatedKeys.length > 0 ? `
                                                <div class="pl-6 flex items-center gap-1.5 pt-0.5">
                                                    ${q.reasoning.step2_tenseAnalysis.eliminatedKeys.map(k => `
                                                        <span class="px-2 py-0.5 rounded-md bg-rose-100 text-rose-700 text-[10.5px] font-bold">Loại ${k}</span>
                                                    `).join('')}
                                                </div>
                                            ` : ''}
                                        </div>

                                        <!-- Bước 3: Collocation Rule -->
                                        <div class="space-y-1">
                                            <div class="text-xs font-black text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                                                <span class="w-5 h-5 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center text-[10px] font-extrabold">3</span>
                                                <span>Bước 3: Quy tắc kết hợp từ & Chốt đáp án</span>
                                            </div>
                                            <p class="text-xs text-slate-600 dark:text-slate-300 pl-6 leading-relaxed">
                                                ${q.reasoning && q.reasoning.step3_subjectVerbAgreement ? q.reasoning.step3_subjectVerbAgreement.text : ''}
                                            </p>
                                        </div>

                                        <!-- Dòng kết luận -->
                                        <div class="p-3 rounded-2xl bg-emerald-50/70 dark:bg-slate-800 border border-emerald-200/70 dark:border-slate-700 text-xs font-bold text-emerald-800 dark:text-emerald-300 flex items-center gap-2">
                                            <span>✔</span>
                                            <span>${cleanFormula(q.reasoning ? q.reasoning.finalConclusion : q.explanation)}</span>
                                        </div>
                                    </div>

                                    <!-- Block NGỮ PHÁP CẦN NHỚ -->
                                    <div class="rounded-3xl p-5 bg-gradient-to-br from-purple-50 via-indigo-50 to-white dark:from-slate-850 dark:to-slate-900 border border-purple-200/80 dark:border-slate-700 shadow-sm space-y-2">
                                        <div class="flex items-center justify-between">
                                            <div class="text-xs font-black text-purple-900 dark:text-purple-300 flex items-center gap-1.5 uppercase">
                                                <i class="fa-solid fa-bookmark text-purple-600"></i>
                                                <span>NGỮ PHÁP CẦN NHỚ</span>
                                            </div>
                                            <button onclick="GrammarEngine.toggleTheoryDrawer(true)" class="text-[11px] font-bold text-purple-600 hover:underline flex items-center gap-1 cursor-pointer">
                                                <span>📖 Xem lý thuyết đầy đủ</span>
                                                <i class="fa-solid fa-chevron-right text-[8px]"></i>
                                            </button>
                                        </div>
                                        <p class="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-semibold">
                                            ${cleanFormula(q.recapNote || (this.topic.goldenRule ? this.topic.goldenRule.note : ''))}
                                        </p>
                                    </div>
                                </div>
                            `}
                        </div>
                    </div>
                </div>

                <!-- 3-STEP REASONING DRAWER (ETS STANDARD) -->
                ${this.renderReasoningDrawerHtml()}

                <!-- SLIDE-OVER DRAWER LÝ THUYẾT (Tóm tắt nhanh) -->
                ${this.renderTheoryDrawerHtml()}

                <!-- MODAL BẢN ĐỒ CÂU -->
                ${this.renderQuestionMapModalHtml()}
            `;
        },

        formatQuestionText(text) {
            if (!text) return '';
            let out = String(text);
            if (this.showXRay) {
                out = out
                    .replace(/\b((?:in|on|at|by|for|from|of|with|under|between|despite|although|because of)\s+[a-zA-Z-]+(?:\s+[a-zA-Z-]+){0,2})/gi, '<span class="xray-prep">$1</span>')
                    .replace(/\b(yesterday|already|since|every|currently|previously|recently|before|after|unless|until|whereas)\b/gi, '<span class="xray-sig">$1</span>')
                    .replace(/\b(will|must|should|would|could|has|have|had|is|are|was|were|being|been)\b/gi, '<span class="xray-sv">$1</span>');
            }
            return out.replace(/_{3,}/g, '<span class="inline-block px-4 py-0.5 border-b-2 border-purple-600 text-purple-600 font-black">_____</span>');
        },

        toggleXRay() {
            this.showXRay = !this.showXRay;
            this.renderPracticeView();
        },

        toggleSplitView() {
            this.splitViewMode = !this.splitViewMode;
            this.renderPracticeView();
        },

        toggleSpeedDrill() {
            this.speedDrillMode = !this.speedDrillMode;
            if (this.speedDrillMode) {
                this.cbtExamMode = true;
                this.cbtTimerSeconds = 5;
                if (typeof this.startCbtTimer === 'function') this.startCbtTimer();
            }
            this.renderPracticeView();
        },

        // =========================================================================
        // TƯƠNG TÁC CHỌN ĐÁP ÁN & ĐIỀU HƯỚNG CÂU HỎI
        // =========================================================================
        selectOption(key) {
            if (this.isAnswered) return;
            const q = this.questions[this.currentQuestionIndex];
            if (!q) return;

            if (this.cbtTimerInterval) {
                const clearFn = (typeof clearInterval === 'function') ? clearInterval : ((typeof window !== 'undefined' && typeof window.clearInterval === 'function') ? window.clearInterval : null);
                if (clearFn) clearFn(this.cbtTimerInterval);
                this.cbtTimerInterval = null;
            }
            if (typeof this.stopCbtTimer === 'function') {
                this.stopCbtTimer();
            }

            this.selectedOption = key;
            this.isAnswered = true;

            const isCorrect = key === q.correctAnswer;
            this.questionStatusMap[q.id] = isCorrect ? 'correct' : 'incorrect';
            this.saveTopicState();

            if (window.state) {
                window.state.grammarDone = (window.state.grammarDone || 0) + 1;
                if (typeof updateDashboardMetrics === 'function') updateDashboardMetrics();
            }
            if (window.PersonalizedRoadmapEngine && typeof window.PersonalizedRoadmapEngine.recordPillarResult === 'function') {
                window.PersonalizedRoadmapEngine.recordPillarResult('gap-part5-grammar', isCorrect);
            }

            this.playFeedbackAudio(isCorrect);
            this.renderPracticeView();
        },

        nextQuestion() {
            if (this.currentQuestionIndex < this.questions.length - 1) {
                this.currentQuestionIndex++;
                this.selectedOption = null;
                this.isAnswered = false;
                if (this.examMode || this.cbtExamMode) this.startCbtTimer();
                this.saveTopicState();
                this.renderPracticeView();
                if (typeof window !== 'undefined' && window.scrollTo) {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                }
            } else {
                this.showSummaryModal();
            }
        },

        prevQuestion() {
            if (this.currentQuestionIndex > 0) {
                this.currentQuestionIndex--;
                this.selectedOption = null;
                this.isAnswered = false;
                if (this.examMode || this.cbtExamMode) this.startCbtTimer();
                this.saveTopicState();
                this.renderPracticeView();
                if (typeof window !== 'undefined' && window.scrollTo) {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                }
            }
        },

        // =========================================================================
        // UTILITY TOGGLES: DRAWER, BILINGUAL, BOOKMARK, MAP
        // =========================================================================
        toggleBilingual() {
            this.isBilingual = !this.isBilingual;
            this.renderPracticeView();
            if (typeof showToast === 'function') {
                showToast(this.isBilingual ? '🌐 Đã bật hiển thị song ngữ' : '🌐 Đã tắt song ngữ');
            }
        },

        toggleInstantExplain() {
            this.instantExplainEnabled = !this.instantExplainEnabled;
            this.renderPracticeView();
            if (typeof showToast === 'function') {
                showToast(this.instantExplainEnabled ? '💡 Đã bật giải thích ngay' : '💡 Đã tắt giải thích ngay');
            }
        },

        toggleTheoryDrawer(open) {
            this.isTheoryDrawerOpen = open;
            const drawer = document.getElementById('theorySlideOverDrawer');
            const backdrop = document.getElementById('theoryDrawerBackdrop');
            if (drawer && backdrop) {
                if (open) {
                    backdrop.classList.remove('hidden');
                    drawer.classList.remove('translate-x-full');
                    drawer.style.transform = 'translateX(0)';
                } else {
                    drawer.classList.add('translate-x-full');
                    drawer.style.transform = 'translateX(100%)';
                    setTimeout(() => backdrop.classList.add('hidden'), 250);
                }
            }
        },

        openQuestionMap() {
            this.isQuestionMapOpen = true;
            const modal = document.getElementById('questionMapModal');
            if (modal) modal.classList.remove('hidden');
        },

        closeQuestionMap() {
            this.isQuestionMapOpen = false;
            const modal = document.getElementById('questionMapModal');
            if (modal) modal.classList.add('hidden');
        },

        toggleTopicBookmark(slug) {
            const idx = this.savedBookmarks.topics.indexOf(slug);
            if (idx >= 0) {
                this.savedBookmarks.topics.splice(idx, 1);
                if (typeof showToast === 'function') showToast('🔖 Đã bỏ lưu chủ điểm khỏi Sổ tay');
            } else {
                this.savedBookmarks.topics.push(slug);
                if (typeof showToast === 'function') showToast('🔖 Đã lưu chủ điểm vào Sổ tay học tập!');
            }
            this.saveGlobalBookmarks();
            this.renderTheoryView();
        },

        toggleQuestionBookmark(qid) {
            const idx = this.savedBookmarks.questions.indexOf(qid);
            if (idx >= 0) {
                this.savedBookmarks.questions.splice(idx, 1);
                if (typeof showToast === 'function') showToast('🔖 Đã bỏ lưu câu hỏi');
            } else {
                this.savedBookmarks.questions.push(qid);
                if (typeof showToast === 'function') showToast('🔖 Đã lưu câu hỏi vào Sổ tay!');
            }
            this.saveGlobalBookmarks();
            this.renderPracticeView();
        },

        toggleFormulaBookmark(fid) {
            const idx = this.savedBookmarks.formulas.indexOf(fid);
            if (idx >= 0) {
                this.savedBookmarks.formulas.splice(idx, 1);
                if (typeof showToast === 'function') showToast('🔖 Đã bỏ lưu công thức');
            } else {
                this.savedBookmarks.formulas.push(fid);
                if (typeof showToast === 'function') showToast('🔖 Đã lưu công thức vào Sổ tay!');
            }
            this.saveGlobalBookmarks();
            this.renderTheoryView();
        },

        speakText(text) {
            try {
                if (window.AudioService && typeof window.AudioService.playWord === 'function') {
                    window.AudioService.playWord(text, 'US', { rate: 0.9 });
                }
            } catch (e) {}
        },

        playFeedbackAudio(isCorrect) {
            try {
                const ctx = new (window.AudioContext || window.webkitAudioContext)();
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.connect(gain);
                gain.connect(ctx.destination);
                if (isCorrect) {
                    osc.frequency.setValueAtTime(523.25, ctx.currentTime);
                    osc.frequency.exponentialRampToValueAtTime(659.25, ctx.currentTime + 0.15);
                    gain.gain.setValueAtTime(0.12, ctx.currentTime);
                    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
                    osc.start(ctx.currentTime);
                    osc.stop(ctx.currentTime + 0.3);
                } else {
                    osc.frequency.setValueAtTime(261.63, ctx.currentTime);
                    osc.frequency.exponentialRampToValueAtTime(196.00, ctx.currentTime + 0.2);
                    gain.gain.setValueAtTime(0.12, ctx.currentTime);
                    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
                    osc.start(ctx.currentTime);
                    osc.stop(ctx.currentTime + 0.3);
                }
            } catch (e) {}
        },

        // =========================================================================
        // 3-STEP REASONING DRAWER (ETS CBT COGNITIVE FRAMEWORK)
        // =========================================================================
        renderReasoningDrawerHtml() {
            if (!this.topic) return '';
            const q = this.questions[this.currentQuestionIndex];
            if (!q) return '';

            const reasoning = q.reasoning || {};
            const category = reasoning.category || this.topic.title || 'Ngữ pháp Part 5';
            const step1Text = reasoning.step1_slotAnalysis || 'Phân tích thành phần ngữ pháp và vị trí của chỗ trống trong câu.';
            const step2Text = (reasoning.step2_tenseAnalysis && reasoning.step2_tenseAnalysis.text) || 'Loại trừ các phương án nhiễu theo bẫy đề thi và ngữ cảnh.';
            const step3Text = (reasoning.step3_subjectVerbAgreement && reasoning.step3_subjectVerbAgreement.text) || 'Áp dụng quy tắc kết hợp từ (collocation) và đối chiếu chủ ngữ - vị ngữ.';
            const collocationRule = reasoning.step3_collocationRule || (this.topic.goldenRule ? this.topic.goldenRule.note : 'Tuân thủ chặt chẽ cấu trúc collocation tiêu chuẩn ETS.');

            return `
                <div id="cbtReasoningBackdrop" onclick="GrammarEngine.toggleReasoningDrawer(false)" class="${this.isReasoningDrawerOpen ? '' : 'hidden'} fixed inset-0 bg-slate-950/60 backdrop-blur-xs z-50 transition-opacity"></div>
                <div id="cbtReasoningDrawer" class="fixed inset-y-0 right-0 max-w-lg w-full bg-white dark:bg-slate-900 z-50 shadow-2xl p-6 overflow-y-auto transition-transform duration-300 ease-in-out border-l border-slate-200 dark:border-slate-800 space-y-5" style="transform: ${this.isReasoningDrawerOpen ? 'translateX(0)' : 'translateX(100%)'};">
                    <!-- Drawer Header -->
                    <div class="flex items-center justify-between pb-3.5 border-b border-slate-100 dark:border-slate-800">
                        <div class="flex items-center gap-2.5">
                            <div class="w-8 h-8 rounded-xl bg-purple-600 text-white flex items-center justify-center text-sm font-black shadow-sm">
                                🧠
                            </div>
                            <div>
                                <h3 class="font-black text-slate-900 dark:text-white text-base">Bóc Tách Suy Luận 3 Bước</h3>
                                <p class="text-[11px] text-purple-600 dark:text-purple-400 font-bold">ETS CBT Cognitive Framework · Câu ${this.currentQuestionIndex + 1}</p>
                            </div>
                        </div>
                        <button onclick="GrammarEngine.toggleReasoningDrawer(false)" class="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white flex items-center justify-center transition cursor-pointer">
                            <i class="fa-solid fa-xmark text-sm"></i>
                        </button>
                    </div>

                    <!-- Question Stem Recap -->
                    <div class="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700 space-y-1.5">
                        <span class="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Câu hỏi kiểm tra</span>
                        <div class="text-xs font-bold text-slate-800 dark:text-slate-200 leading-relaxed">
                            ${this.formatQuestionText(q.questionText)}
                        </div>
                    </div>

                    <!-- 3-STEP REASONING PIPELINE -->
                    <div class="space-y-4">
                        <!-- Step 1: Grammatical Category & Slot Analysis -->
                        <div class="p-4 rounded-2xl bg-indigo-50/70 dark:bg-slate-800 border border-indigo-200/80 dark:border-slate-700 space-y-2">
                            <div class="flex items-center justify-between">
                                <div class="flex items-center gap-2">
                                    <span class="w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xs font-black">1</span>
                                    <span class="text-xs font-black text-indigo-950 dark:text-indigo-200 uppercase tracking-wide">Bước 1: Phân Loại Ngữ Pháp & Vị Trí Chỗ Trống</span>
                                </div>
                                <span class="px-2 py-0.5 rounded-md bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 text-[10px] font-black">${category}</span>
                            </div>
                            <p class="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-medium pl-8">
                                ${step1Text}
                            </p>
                        </div>

                        <!-- Step 2: Distractor Elimination -->
                        <div class="p-4 rounded-2xl bg-rose-50/70 dark:bg-slate-800 border border-rose-200/80 dark:border-slate-700 space-y-2">
                            <div class="flex items-center justify-between">
                                <div class="flex items-center gap-2">
                                    <span class="w-6 h-6 rounded-full bg-rose-600 text-white flex items-center justify-center text-xs font-black">2</span>
                                    <span class="text-xs font-black text-rose-950 dark:text-rose-200 uppercase tracking-wide">Bước 2: Loại Trừ Bẫy Đề Thi & Phương Án Nhiễu</span>
                                </div>
                            </div>
                            <p class="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-medium pl-8">
                                ${step2Text}
                            </p>
                            ${(q.options || []).map(opt => {
                                const isCor = opt.key === q.correctAnswer;
                                return `
                                    <div class="ml-8 p-2 rounded-xl ${isCor ? 'bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300' : 'bg-white dark:bg-slate-850 border border-rose-100 dark:border-slate-800 text-slate-600 dark:text-slate-300'} text-[11.5px] flex items-start gap-2">
                                        <span class="font-extrabold shrink-0 ${isCor ? 'text-emerald-600' : 'text-rose-500'}">${isCor ? '✔ [Đúng]' : '✕ [Loại]'} ${opt.key}:</span>
                                        <span>${opt.inlineExplanation || (isCor ? 'Phương án chính xác' : 'Bẫy ngữ pháp thường gặp trong Part 5')}</span>
                                    </div>
                                `;
                            }).join('')}
                        </div>

                        <!-- Step 3: Collocation Rule & Reference Example -->
                        <div class="p-4 rounded-2xl bg-emerald-50/70 dark:bg-slate-800 border border-emerald-200/80 dark:border-slate-700 space-y-2">
                            <div class="flex items-center justify-between">
                                <div class="flex items-center gap-2">
                                    <span class="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs font-black">3</span>
                                    <span class="text-xs font-black text-emerald-950 dark:text-emerald-200 uppercase tracking-wide">Bước 3: Quy Tắc Collocation & Chốt Đáp Án</span>
                                </div>
                                <span class="px-2 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-[10px] font-black">Đáp án: ${q.correctAnswer}</span>
                            </div>
                            <p class="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-medium pl-8">
                                ${step3Text}
                            </p>
                            <div class="ml-8 p-3 rounded-xl bg-white dark:bg-slate-850 border border-emerald-200/70 dark:border-slate-700 text-xs text-slate-800 dark:text-slate-200 leading-relaxed font-semibold">
                                📌 <em>Quy tắc vàng:</em> <mark class="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-900 dark:bg-emerald-900/60 dark:text-emerald-200 font-mono font-bold">${cleanFormula(collocationRule)}</mark>
                            </div>
                        </div>
                    </div>

                    <!-- Footer Action -->
                    <div class="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end">
                        <button onclick="GrammarEngine.toggleReasoningDrawer(false)" class="px-5 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-extrabold text-xs transition cursor-pointer">
                            Đã hiểu • Tiếp tục làm bài
                        </button>
                    </div>
                </div>
            `;
        },

        renderTheoryDrawerHtml() {
            if (!this.topic) return '';
            const t = this.topic;
            return `
                <div id="theoryDrawerBackdrop" onclick="GrammarEngine.toggleTheoryDrawer(false)" class="hidden fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 transition-opacity"></div>
                <div id="theorySlideOverDrawer" class="translate-x-full fixed inset-y-0 right-0 max-w-md w-full bg-white dark:bg-slate-900 z-50 shadow-2xl p-6 overflow-y-auto transition-transform duration-300 ease-in-out border-l border-slate-200 dark:border-slate-800 space-y-5" style="transform: translateX(100%);">
                    <div class="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                        <div class="flex items-center gap-2">
                            <i class="fa-solid fa-book-open text-purple-600 text-sm"></i>
                            <h3 class="font-black text-slate-900 dark:text-white text-base">Tóm tắt: ${t.title}</h3>
                        </div>
                        <button onclick="GrammarEngine.toggleTheoryDrawer(false)" class="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900 flex items-center justify-center transition">
                            <i class="fa-solid fa-xmark"></i>
                        </button>
                    </div>

                    <div class="space-y-4 text-xs">
                        <!-- Quy tắc vàng -->
                        <div class="p-4 rounded-2xl bg-purple-50 dark:bg-slate-800 border border-purple-200/80 dark:border-slate-700 space-y-2">
                            <div class="font-black text-purple-900 dark:text-purple-300 text-xs uppercase">${cleanFormula(t.goldenRule ? t.goldenRule.title : 'Quy tắc vàng')}</div>
                            <div class="font-extrabold text-sm text-purple-800 dark:text-purple-200">
                                ${(t.goldenRule && t.goldenRule.formulas ? t.goldenRule.formulas.map(cleanFormula).join(' | ') : '')}
                            </div>
                            <p class="text-slate-600 dark:text-slate-300">${cleanFormula(t.goldenRule ? t.goldenRule.note : '')}</p>
                        </div>

                        <!-- Mẹo nhớ nhanh -->
                        <div class="space-y-2">
                            <div class="font-black text-slate-900 dark:text-white text-xs uppercase">Mẹo nhớ nhanh:</div>
                            <div class="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 leading-relaxed space-y-1">
                                ${(t.quickTips || []).map(tip => `<div>• ${cleanFormula(tip)}</div>`).join('')}
                            </div>
                        </div>

                        <!-- Bẫy đề thi -->
                        <div class="p-3.5 rounded-2xl bg-amber-50 dark:bg-slate-800 border border-amber-200 dark:border-slate-700 text-amber-900 dark:text-amber-200 space-y-1">
                            <div class="font-black text-xs uppercase text-amber-800 dark:text-amber-300">⚠️ Bẫy đề thi:</div>
                            ${(t.traps || []).slice(0, 2).map(trap => `
                                <div class="text-[11px] leading-relaxed pt-1">
                                    <strong>${trap.title}:</strong> ${trap.explanation}
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            `;
        },

        renderQuestionMapModalHtml() {
            const total = this.questions.length;
            let cells = '';
            for (let i = 0; i < total; i++) {
                const qid = this.questions[i].id;
                const status = this.questionStatusMap[qid];
                const isCurrent = i === this.currentQuestionIndex;
                let bg = 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700';
                if (status === 'correct') {
                    bg = 'bg-emerald-500 text-white border-emerald-600 font-extrabold';
                } else if (status === 'incorrect') {
                    bg = 'bg-rose-500 text-white border-rose-600 font-extrabold';
                }
                const ring = isCurrent ? 'ring-2 ring-purple-600 ring-offset-2' : '';
                cells += `
                    <button onclick="GrammarEngine.jumpToQuestion(${i})" class="w-10 h-10 rounded-xl border flex items-center justify-center text-xs font-bold transition hover:scale-110 ${bg} ${ring}">
                        ${i + 1}
                    </button>
                `;
            }

            return `
                <div id="questionMapModal" class="hidden fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
                    <div class="bg-white dark:bg-slate-900 rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4">
                        <div class="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                            <div>
                                <h3 class="font-black text-slate-900 dark:text-white text-base">Bản đồ câu hỏi</h3>
                                <p class="text-xs text-slate-500">Nhấn vào số câu để chuyển nhanh đến câu đó</p>
                            </div>
                            <button onclick="GrammarEngine.closeQuestionMap()" class="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900 flex items-center justify-center">
                                <i class="fa-solid fa-xmark"></i>
                            </button>
                        </div>

                        <!-- Chú thích màu sắc -->
                        <div class="flex items-center gap-4 text-xs font-semibold text-slate-600 dark:text-slate-300">
                            <span class="flex items-center gap-1.5"><span class="w-3 h-3 rounded-full bg-emerald-500"></span> Đúng</span>
                            <span class="flex items-center gap-1.5"><span class="w-3 h-3 rounded-full bg-rose-500"></span> Sai</span>
                            <span class="flex items-center gap-1.5"><span class="w-3 h-3 rounded-full bg-slate-200 dark:bg-slate-700"></span> Chưa làm</span>
                        </div>

                        <!-- Grid các câu -->
                        <div class="grid grid-cols-5 sm:grid-cols-10 gap-2 max-h-[360px] overflow-y-auto p-1">
                            ${cells}
                        </div>
                    </div>
                </div>
            `;
        },

        showSummaryModal() {
            if (typeof updateDashboardMetrics === 'function') updateDashboardMetrics();
            if (typeof renderSidebarGrammarProgress === 'function') renderSidebarGrammarProgress();
            const correctCount = Object.values(this.questionStatusMap).filter(v => v === 'correct').length;
            const total = this.questions.length;
            const pct = total > 0 ? Math.round((correctCount / total) * 100) : 0;

            try {
                if (this.topic?.slug && total > 0) {
                    const prev = JSON.parse(localStorage.getItem('grammar_mastered_topics_v1') || '{}') || {};
                    const curBest = Number(prev[this.topic.slug]?.bestPct || 0);
                    prev[this.topic.slug] = { bestPct: Math.max(curBest, pct), total, passed: Math.max(curBest, pct) >= 75, updatedAt: Date.now() };
                    localStorage.setItem('grammar_mastered_topics_v1', JSON.stringify(prev));
                    if (window.PersonalizedRoadmapEngine && typeof window.PersonalizedRoadmapEngine.syncCefrCredits === 'function') {
                        window.PersonalizedRoadmapEngine.syncCefrCredits();
                    }
                }
            } catch (e) {}

            if (typeof showToast === 'function') {
                showToast(`🎉 Chúc mừng! Bạn đã hoàn thành bài luyện tập ${this.topic.title} với kết quả ${correctCount}/${total} (${pct}%)`);
            }
            setTimeout(() => {
                this.navigateToTheory(this.topic.slug);
            }, 1800);
        }
    };

    // Export ra global window
    window.GrammarEngine = GrammarEngine;

    // Tự động khởi chạy khi DOM sẵn sàng
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => GrammarEngine.init());
    } else {
        GrammarEngine.init();
    }
})();
