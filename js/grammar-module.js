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
        'linking-verbs': 'Động từ nối (Linking Verbs + Adjective)',
        'spelling-pronunciation-endings': 'Quy tắc thêm đuôi -s/-es/-ed/-ing & Phát âm đuôi',
        'word-formations-and-forms': 'Cấu tạo từ & Hình thức của Từ (Word Forms)',
        'phrasal-verbs': 'Cụm động từ thiết yếu (Phrasal Verbs)',
        'wish-if-only-would-rather': 'Câu ước (Wish / If only) & Cấu trúc Would rather'
    };

    const CONTRACTION_PAIRS = [
        [/\bdon['’]t\b/g, 'do not'],
        [/\bdoesn['’]t\b/g, 'does not'],
        [/\bdidn['’]t\b/g, 'did not'],
        [/\bisn['’]t\b/g, 'is not'],
        [/\baren['’]t\b/g, 'are not'],
        [/\bwasn['’]t\b/g, 'was not'],
        [/\bweren['’]t\b/g, 'were not'],
        [/\bhaven['’]t\b/g, 'have not'],
        [/\bhasn['’]t\b/g, 'has not'],
        [/\bhadn['’]t\b/g, 'had not'],
        [/\bwon['’]t\b/g, 'will not'],
        [/\bwouldn['’]t\b/g, 'would not'],
        [/\bcan['’]t\b/g, 'cannot'],
        [/\bcannot\b/g, 'can not'],
        [/\bcouldn['’]t\b/g, 'could not'],
        [/\bshouldn['’]t\b/g, 'should not'],
        [/\bmustn['’]t\b/g, 'must not'],
        [/\bneedn['’]t\b/g, 'need not'],
        [/\bi['’]m\b/g, 'i am'],
        [/\byou['’]re\b/g, 'you are'],
        [/\bwe['’]re\b/g, 'we are'],
        [/\bthey['’]re\b/g, 'they are'],
        [/\bhe['’]s\b/g, 'he is'],
        [/\bshe['’]s\b/g, 'she is'],
        [/\bit['’]s\b/g, 'it is'],
        [/\bi['’]ve\b/g, 'i have'],
        [/\byou['’]ve\b/g, 'you have'],
        [/\bwe['’]ve\b/g, 'we have'],
        [/\bthey['’]ve\b/g, 'they have'],
        [/\bi['’]ll\b/g, 'i will'],
        [/\bhe['’]ll\b/g, 'he will'],
        [/\bshe['’]ll\b/g, 'she will'],
        [/\bthey['’]ll\b/g, 'they will'],
        [/\bwe['’]ll\b/g, 'we will']
    ];

    function normalizeFillAnswer(raw) {
        let s = String(raw || '')
            .replace(/[’‘]/g, "'")
            .trim()
            .toLowerCase();
        if (!s) return '';
        if (['×', 'x', 'none', 'no', '-', '0', 'empty', 'no preposition'].includes(s)) {
            return '×';
        }
        s = s
            .replace(/\s*[,/;]\s*/g, ' / ')
            .replace(/[.?!]+$/g, '')
            .replace(/\s+/g, ' ')
            .trim();
        CONTRACTION_PAIRS.forEach(([re, full]) => {
            s = s.replace(re, full);
        });
        return s.replace(/\bcan not\b/g, 'cannot').replace(/\s+/g, ' ').trim();
    }

    function isFillBlankCorrect(userInput, acceptedAnswers = []) {
        const normUser = normalizeFillAnswer(userInput);
        if (!normUser) return false;
        const normUserSpace = normUser.replace(/\s*\/\s*/g, ' ');
        return (Array.isArray(acceptedAnswers) ? acceptedAnswers : [acceptedAnswers]).some(ans => {
            const normAns = normalizeFillAnswer(ans);
            if (!normAns) return false;
            return normUser === normAns || normUserSpace === normAns.replace(/\s*\/\s*/g, ' ');
        });
    }

    function escHtml(str) {
        return String(str ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    const _topicCountCache = new Map();

    const TIER_META = {
        1: { id: 1, label: 'Bậc 1 · Căn bản đời sống', shortLabel: '1. Căn bản', badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800' },
        2: { id: 2, label: 'Bậc 2 · Ngoại lệ & Dễ bẫy', shortLabel: '2. Ngoại lệ', badgeClass: 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800' },
        3: { id: 3, label: 'Bậc 3 · Thực chiến TOEIC', shortLabel: '3. Thực chiến', badgeClass: 'bg-indigo-50 text-indigo-800 border-indigo-200 dark:bg-indigo-950/40 dark:text-indigo-300 dark:border-indigo-800' }
    };

    function classifyQuestionTier(item) {
        if (item && (item.rawTier === 1 || item.rawTier === 2 || item.rawTier === 3)) {
            return item.rawTier;
        }
        const qText = String((item && item.questionText) || '').trim();
        const expText = String((item && item.explanation) || '').trim();
        const combined = `${qText} ${expText}`;

        const isCorporateToeic = /\b(mr\.|ms\.|mrs\.|inc\.|corp\.|ltd\.|manager|director|executive|ceo|quarterly|revenue|audit|auditor|compliance|contract|invoice|proposal|procurement|applicant|department|committee|policy|budget|warranty|supervisor|symposium|conference|corporate|enterprise|dividend|shipment|shipping|vendor|personnel|headquarters|merger|client|customer|customers|employee|employees|staff|facility|facilities|marketing|campaign|survey|platform|courier|reception|resignation|inspection|inventory|productivity|submission|deadline|presentation|representative|itinerary|reimbursement|accommodation|maintenance|technician|technicians|attendee|summit|interviewer|candidate|salary|board of directors|project|researcher|company|firm|factory|firm's|logistics|catering|council|foundation|optical|inquiries|software|beta users|installation|consulting|medical device|agency|distribution|confidential|preliminary|trial|structural|modifications|technical delays|identification card|cost-effective|merchandise|commercial|raw material|engineering team|mentorship|initiative|keynote|turbine|parcels|dispatched|server room|cooling|chemical laboratory|asbestos|library branch|mba|premium line|sales|manufactured)\b/i.test(qText)
            || qText.split(/\s+/).filter(Boolean).length >= 17;
        if (isCorporateToeic) return 3;

        const isExceptionOrTrap = Boolean(item && item.isZeroTarget)
            || /\b(bẫy|ngoại lệ|tuyệt đối không|cấm dùng|không dùng với|stative verb|be used to|would rather|it is (high|about) time|had better|bare[- ]infinitive|đảo ngữ|hardly\s+had|under no circumstances|never\s+(have|has|had|did)|seldom\s+(do|does|did|have)|neither\b.*\bnor|either\b.*\bor|the number of|a number of|along with|together with|mixed conditional|hỗn hợp|giả định|subjunctive|nội động từ|không có bị động|âm "h" câm)\b/i.test(combined);
        if (isExceptionOrTrap) return 2;

        return 1;
    }

    /**
     * Nạp danh sách câu hỏi THẬT từ topic + window.grammarQuizBank (hỗ trợ cả trắc nghiệm & tự điền fill_blank)
     * và sắp xếp theo lộ trình 3 bậc: Căn bản đời sống -> Ngoại lệ & Dễ bẫy -> Thực chiến TOEIC.
     */
    function buildTopicQuestions(topic) {
        if (!topic) return [];
        const baseQuestions = (topic.questions || []).map((q, idx) => ({
            id: q.id || (idx + 1),
            rawTier: q.tier,
            isZeroTarget: false,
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

            if (raw.type === 'fill_blank') {
                const rawAcc = Array.isArray(raw.acceptedAnswers) && raw.acceptedAnswers.length
                    ? raw.acceptedAnswers
                    : [String(raw.ans || '').trim()];
                const primaryAns = String(raw.ans || rawAcc[0] || '').trim();
                const isZeroTarget = rawAcc.some(a => ['×', 'x', 'none'].includes(String(a).trim().toLowerCase()));
                const id = baseQuestions.length + 1;
                baseQuestions.push({
                    id,
                    rawTier: raw.tier,
                    isZeroTarget,
                    type: 'fill_blank',
                    part: raw.part || 5,
                    instruction: raw.instruction || `TỰ ĐIỀN / CHIA TỪ: ${(topic.title || 'NGỮ PHÁP').toUpperCase()}`,
                    questionText: qText,
                    translationVi: raw.translation_vi || '',
                    acceptedAnswers: rawAcc,
                    allowCross: isZeroTarget || ['articles-a-an-the', 'prepositions-time-place'].includes(topic.slug),
                    hintText: raw.hint || primaryAns.split(/\s*\/\s*/).map(p => p.trim() === '×' ? '×' : (p.trim().charAt(0) + '___')).join(' / '),
                    options: [],
                    correctAnswer: primaryAns,
                    explanation: raw.explain || '',
                    reasoning: {
                        step1_slotAnalysis: raw.explain || `Xác định cấu trúc hoặc dạng từ cần điền cho "${topic.title}".`,
                        step2_tenseAnalysis: {
                            text: 'Kiểm tra dấu hiệu thì, chủ ngữ hoặc ngoại lệ ngữ pháp tiếng Anh.',
                            eliminatedKeys: []
                        },
                        step3_subjectVerbAgreement: {
                            text: `Chốt đáp án chuẩn: ${primaryAns}.`,
                            eliminatedKeys: []
                        },
                        finalConclusion: raw.explain || `Đáp án chuẩn: ${primaryAns}.`
                    },
                    recapNote: topic.goldenRule ? topic.goldenRule.note : topic.description
                });
                return;
            }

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
                rawTier: raw.tier,
                isZeroTarget: false,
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

        baseQuestions.forEach((item, idx) => {
            const tier = classifyQuestionTier(item);
            item._origIdx = idx;
            item.tier = tier;
            item.tierMeta = TIER_META[tier] || TIER_META[1];
        });
        baseQuestions.sort((a, b) => {
            if (a.tier !== b.tier) return a.tier - b.tier;
            const aFill = a.type === 'fill_blank' ? 0 : 1;
            const bFill = b.type === 'fill_blank' ? 0 : 1;
            if (aFill !== bFill) return aFill - bFill;
            return a._origIdx - b._origIdx;
        });

        return baseQuestions;
    }

    // =========================================================================
    // STATE MANAGEMENT ENGINE
    // =========================================================================
    const GrammarEngine = {
        activeSlug: null,
        topic: null,
        allQuestions: [],
        questions: [],
        practiceTypeFilter: 'all',
        difficultyFilter: 'all',
        currentQuestionIndex: 0,
        selectedOption: null,
        fillUserAnswer: '',
        fillHintShown: false,
        lastAnswerCorrect: false,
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

        _getBookmarksStorageKey() {
            if (window.ScopedStorage && typeof window.ScopedStorage.getKey === 'function') {
                return window.ScopedStorage.getKey('grammar_saved_bookmarks');
            }
            const rawId = (window.currentUserAccount && window.currentUserAccount.id) ? window.currentUserAccount.id : 'guest';
            return `grammar_saved_bookmarks_${String(rawId).replace(/[^a-zA-Z0-9_-]/g, '_')}`;
        },

        loadGlobalBookmarks() {
            this.savedBookmarks = { topics: [], questions: [], formulas: [] };
            try {
                const b = localStorage.getItem(this._getBookmarksStorageKey());
                if (b) {
                    const parsed = JSON.parse(b);
                    if (Array.isArray(parsed.topics)) this.savedBookmarks.topics = parsed.topics;
                    if (Array.isArray(parsed.questions)) this.savedBookmarks.questions = parsed.questions;
                    if (Array.isArray(parsed.formulas)) this.savedBookmarks.formulas = parsed.formulas;
                }
            } catch (e) {}
        },

        saveGlobalBookmarks() {
            try {
                localStorage.setItem(this._getBookmarksStorageKey(), JSON.stringify(this.savedBookmarks));
            } catch (e) {}
            if (window.VietScholarFolio && typeof window.VietScholarFolio.refresh === 'function') {
                try { window.VietScholarFolio.refresh(); } catch (e) {}
            }
        },

        reloadForActiveUser() {
            this.loadGlobalBookmarks();
            this.invalidateCountCache();
            if (this.topic && this.topic.slug) {
                this.loadTopicState(this.topic.slug);
            } else {
                this.questionStatusMap = {};
                this.flaggedQuestions = [];
                this.currentQuestionIndex = 0;
                this.selectedOption = null;
                this.isAnswered = false;
            }
        },

        resolveFormulaBookmark(fid) {
            if (!fid || typeof fid !== 'string') return null;
            const stripTags = s => String(s || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
            const getTopic = slug => (typeof window.getGrammarTopic === 'function' ? window.getGrammarTopic(slug) : (window.grammarDatabase && window.grammarDatabase[slug])) || null;

            const grMatch = fid.match(/^gr_([a-z0-9-]+)_(\d+)$/i);
            if (grMatch) {
                const t = getTopic(grMatch[1]);
                const txt = stripTags(t && t.goldenRule && Array.isArray(t.goldenRule.formulas) ? t.goldenRule.formulas[Number(grMatch[2])] : '');
                return txt ? { id: fid, slug: t.slug, topicTitle: t.title, formula: txt } : null;
            }
            const qfMatch = fid.match(/^qf_([a-z0-9-]+)_(\d+)$/i);
            if (qfMatch) {
                const t = getTopic(qfMatch[1]);
                const f = t && Array.isArray(t.quickFormulas) ? t.quickFormulas[Number(qfMatch[2])] : null;
                const txt = stripTags(f && (f.formula || f));
                return txt ? { id: fid, slug: t.slug, topicTitle: t.title, formula: txt } : null;
            }
            const allTopics = (typeof window.getAllGrammarTopics === 'function') ? window.getAllGrammarTopics() : [];
            for (const t of allTopics) {
                const found = (t && Array.isArray(t.quickFormulas)) ? t.quickFormulas.find(f => f && f.id === fid) : null;
                if (found) {
                    const txt = stripTags(found.formula || found);
                    if (txt) return { id: fid, slug: t.slug, topicTitle: t.title, formula: txt };
                }
            }
            return null;
        },

        getSavedFormulaEntries() {
            const list = Array.isArray(this.savedBookmarks?.formulas) ? this.savedBookmarks.formulas : [];
            const dbLoaded = Boolean(window.grammarDatabase && Object.keys(window.grammarDatabase).length > 0);
            const entries = [];
            const validIds = [];
            list.forEach(fid => {
                const resolved = this.resolveFormulaBookmark(fid);
                if (resolved) {
                    entries.push(resolved);
                    validIds.push(fid);
                }
            });
            if (dbLoaded && validIds.length !== list.length) {
                this.savedBookmarks.formulas = validIds;
                this.saveGlobalBookmarks();
            }
            return entries;
        },

        getTopicStorageKey(slug) {
            const rawId = (window.currentUserAccount && window.currentUserAccount.id) ? window.currentUserAccount.id : 'guest';
            const userId = (window.ScopedStorage && typeof window.ScopedStorage.sanitizeUid === 'function')
                ? window.ScopedStorage.sanitizeUid(rawId)
                : rawId;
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
            this.fillUserAnswer = '';
            this.fillHintShown = false;
            this.lastAnswerCorrect = false;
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
            this.practiceTypeFilter = 'all';
            this.difficultyFilter = 'all';
            this.fillUserAnswer = '';
            this.fillHintShown = false;
            this.lastAnswerCorrect = false;
            this.loadTopicState(cleanSlug);
            this.allQuestions = buildTopicQuestions(topicData);
            this.questions = this.allQuestions.slice();
            if (this.currentQuestionIndex < 0 || this.currentQuestionIndex >= this.questions.length) {
                this.currentQuestionIndex = 0;
            }
            return true;
        },

        _applyPracticeFilters(preferAxis) {
            const src = Array.isArray(this.allQuestions) && this.allQuestions.length ? this.allQuestions : this.questions;
            const matches = (q, typeF, tierF) => {
                if (typeF === 'fill_blank' && q.type !== 'fill_blank') return false;
                if (typeF === 'mcq' && q.type === 'fill_blank') return false;
                if (tierF !== 'all' && Number(q.tier) !== Number(tierF)) return false;
                return true;
            };
            let filtered = src.filter(q => matches(q, this.practiceTypeFilter, this.difficultyFilter));
            if (!filtered.length) {
                if (preferAxis === 'tier') {
                    this.practiceTypeFilter = 'all';
                    filtered = src.filter(q => matches(q, 'all', this.difficultyFilter));
                } else {
                    this.difficultyFilter = 'all';
                    filtered = src.filter(q => matches(q, this.practiceTypeFilter, 'all'));
                }
            }
            if (!filtered.length) {
                this.practiceTypeFilter = 'all';
                this.difficultyFilter = 'all';
                filtered = src.slice();
            }
            this.questions = filtered;
            this.currentQuestionIndex = 0;
            this.selectedOption = null;
            this.fillUserAnswer = '';
            this.fillHintShown = false;
            this.lastAnswerCorrect = false;
            this.isAnswered = false;
            this.renderPracticeView();
        },

        setPracticeTypeFilter(filter) {
            this.practiceTypeFilter = String(filter || 'all');
            this._applyPracticeFilters('type');
        },

        setDifficultyFilter(tier) {
            const next = (tier === 'all' || tier === null || tier === undefined) ? 'all' : Number(tier);
            this.difficultyFilter = (next === 1 || next === 2 || next === 3) ? next : 'all';
            this._applyPracticeFilters('tier');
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
                this.activeTheoryTab = 'gtSecEssence';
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

            // Mở khóa kho công thức chi tiết (+ / - / ?), dấu hiệu nhận biết & mẹo nhanh từ window.grammarTheoryDatabase
            const theoryDb = (typeof window !== 'undefined' && window.grammarTheoryDatabase) ? window.grammarTheoryDatabase : {};
            const rawThEntry = theoryDb[t.title] || null;
            const thEntry = (rawThEntry && !rawThEntry.isSynthesized) ? rawThEntry : null;
            const thFormulas = [];
            const thSignals = [];
            const thShortcuts = [];
            const thExtraTraps = [];
            if (thEntry && Array.isArray(thEntry.sections)) {
                const existingTrapKeys = new Set([
                    ...(t.pedagogyNotes && Array.isArray(t.pedagogyNotes.vnNotes) ? t.pedagogyNotes.vnNotes : []),
                    ...(Array.isArray(t.traps) ? t.traps.map(tr => `${tr.title || ''} ${tr.explanation || ''}`) : [])
                ].map(s => String(s || '').trim().toLowerCase()));
                thEntry.sections.forEach(sec => {
                    if (!sec || !Array.isArray(sec.items)) return;
                    if (sec.type === 'formula') {
                        sec.items.forEach(it => { if (it) thFormulas.push(it); });
                    } else if (sec.type === 'signals') {
                        sec.items.forEach(it => { if (it) thSignals.push(String(it)); });
                    } else if (sec.type === 'shortcut') {
                        sec.items.forEach(it => { if (it) thShortcuts.push(String(it)); });
                    } else if (sec.type === 'traps' && !sec.isMlhPedagogy) {
                        sec.items.forEach(it => {
                            const s = String(it || '').trim();
                            if (s && !existingTrapKeys.has(s.toLowerCase())) thExtraTraps.push(s);
                        });
                    }
                });
            }
            const hasTheoryBankHtml = Boolean(thFormulas.length || thSignals.length || thShortcuts.length || thExtraTraps.length);
            const tocLinks = [
                { id: 'gtSecEssence', label: 'I. Bản chất' },
                t.pedagogyNotes ? { id: 'gtMlhPedagogySection', label: 'Hệ thống & Lưu ý' } : null,
                hasTheoryBankHtml ? { id: 'gtTheoryBankSection', label: 'Công thức & Dấu hiệu' } : null,
                (usageLeftHtml || usageRightHtml) ? { id: 'gtSecUsage', label: 'II. Phân biệt' } : null,
                (t.traps && t.traps.length) ? { id: 'gtSecTraps', label: 'III. Bẫy đề thi' } : null,
                (t.examples && t.examples.length) ? { id: 'gtSecExamples', label: 'IV. Ví dụ' } : null
            ].filter(Boolean);
            this._theoryTocLinks = tocLinks;
            const activeTab = (this.activeTheoryTab === 'all' || tocLinks.some(lk => lk.id === this.activeTheoryTab))
                ? this.activeTheoryTab
                : (tocLinks[0]?.id || 'all');
            this.activeTheoryTab = activeTab;

            container.innerHTML = `
                <div class="gt-shell space-y-4 pb-16 max-w-6xl mx-auto">
                    <!-- 3.1. COMPACT DOCUMENT HEADER -->
                    <div class="gt-doc-header bg-white/95 dark:bg-slate-900/95 rounded-2xl p-5 sm:p-6 border border-slate-200/80 dark:border-slate-800 shadow-2xs">
                        <div class="flex items-center gap-2 text-xs font-medium text-slate-400 mb-2">
                            <button onclick="GrammarEngine.navigateBackToTopics()" class="hover:text-slate-700 dark:hover:text-slate-200 transition cursor-pointer flex items-center gap-1.5 font-semibold">
                                <i class="fa-solid fa-arrow-left text-[11px]"></i>
                                <span>Danh sách chuyên đề</span>
                            </button>
                            <i class="fa-solid fa-chevron-right text-[8px] opacity-60"></i>
                            <span class="text-slate-600 dark:text-slate-300 font-semibold">${t.title}</span>
                        </div>

                        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div class="space-y-1.5">
                                <div class="flex flex-wrap items-center gap-2">
                                    <h1 class="gt-title text-2xl sm:text-[26px] font-bold text-slate-900 dark:text-white tracking-tight">${t.title}</h1>
                                    ${(t.targetTags || []).map(tag => `
                                        <span class="gt-tag-pill">${tag}</span>
                                    `).join('')}
                                    ${levelBadgeHtml}
                                </div>
                                <p class="text-[13.5px] text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">${t.description}</p>
                            </div>

                            <div class="flex items-center gap-2 shrink-0">
                                <button onclick="GrammarEngine.toggleTopicBookmark('${t.slug}')" class="gt-btn-ghost px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer">
                                    <i class="${isBookmarked ? 'fa-solid text-[#A83822]' : 'fa-regular'} fa-bookmark text-xs"></i>
                                    <span>Sổ tay</span>
                                    <span class="px-1.5 py-0.5 rounded-md bg-[#EFE6D2] dark:bg-slate-700 text-[10.5px] font-bold">${this.savedBookmarks.topics.length}</span>
                                </button>
                                <button onclick="GrammarEngine.navigateToPractice('${t.slug}')" class="gt-btn-primary px-4 py-2 rounded-xl font-bold text-xs flex items-center gap-1.5 transition cursor-pointer">
                                    <i class="fa-solid fa-play text-[10px]"></i>
                                    <span>Luyện tập (${totalCount} câu) →</span>
                                </button>
                            </div>
                        </div>
                    </div>

                    <!-- 3.2. SMART READING FLOW: LEFT STEP-BY-STEP (8 COL) + RIGHT CHEAT SHEET (4 COL) -->
                    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                        <!-- LEFT: LUỒNG ĐỌC TỪ TRÊN XUỐNG I -> II -> III -> IV -->
                        <div class="lg:col-span-8 space-y-4">
                            ${tocLinks.length > 1 ? `
                                <nav id="gtQuickTocBar" aria-label="Mục lục bài học" class="gt-section-card rounded-2xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
                                    <div class="flex flex-wrap items-center gap-1.5">
                                        <span class="text-[11px] font-bold uppercase tracking-wider text-[#7A6648] dark:text-slate-400 mr-1">Mục lục:</span>
                                        ${tocLinks.map(lk => `
                                            <button type="button" data-toc-tab="${lk.id}" onclick="GrammarEngine.setTheoryTab('${lk.id}')" class="px-3 py-1.5 rounded-full text-[11.5px] font-bold border transition cursor-pointer">${lk.label}</button>
                                        `).join('')}
                                    </div>
                                    <button type="button" data-toc-tab="all" onclick="GrammarEngine.setTheoryTab('all')" class="px-3 py-1.5 rounded-xl text-[11px] font-bold border transition cursor-pointer shrink-0">Xem toàn bộ</button>
                                </nav>
                            ` : ''}

                            <!-- Mục I: Bản chất & Quy trình tư duy -->
                            <div id="gtSecEssence" class="gt-section-card rounded-2xl p-5 sm:p-6 space-y-3.5 scroll-mt-4">
                                <div class="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-dashed border-[#DFC99B] dark:border-slate-700">
                                    <h2 class="gt-sec-head gt-sec-head--cerulean">I. Bản chất &amp; Cách tư duy nhanh</h2>
                                    <span class="text-xs font-semibold text-[#7A6648] dark:text-slate-400">${cleanFormula(t.goldenRule ? t.goldenRule.title : '')}</span>
                                </div>
                                <p class="text-[15px] font-semibold text-[#1C1917] dark:text-slate-100 leading-relaxed">
                                    ${cleanFormula(t.goldenRule ? t.goldenRule.note : mentalModelExplanation)}
                                </p>
                                ${flowSteps.length ? `
                                    <div class="pt-1 grid grid-cols-1 sm:grid-cols-3 gap-3">
                                        ${flowSteps.map((s, si) => `
                                            <div class="gt-step-box">
                                                <div class="gt-step-num">Bước ${s.step || (si + 1)}</div>
                                                <div class="gt-step-title">${s.label || 'Phân tích'}</div>
                                                <div class="gt-step-desc">${s.action || s}</div>
                                            </div>
                                        `).join('')}
                                    </div>
                                ` : ''}
                            </div>

                            ${t.pedagogyNotes ? (() => {
                                const ped = t.pedagogyNotes;
                                const cls = Array.isArray(ped.classifications) ? ped.classifications : [];
                                const vns = Array.isArray(ped.vnNotes) ? ped.vnNotes : [];
                                const tbls = Array.isArray(ped.tables) ? ped.tables : [];
                                const wLists = Array.isArray(ped.wordLists) ? ped.wordLists : [];
                                return `
                                    <div id="gtMlhPedagogySection" class="gt-section-card rounded-2xl p-5 sm:p-6 space-y-4 scroll-mt-4">
                                        <div class="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-dashed border-[#DFC99B] dark:border-slate-700">
                                            <h2 class="gt-sec-head gt-sec-head--cerulean">Bản chất hệ thống &amp; Lưu ý cho người Việt</h2>
                                            <span class="px-2 py-0.5 rounded-md bg-teal-50 dark:bg-teal-950/50 border border-teal-200 dark:border-teal-800 text-[11px] font-bold text-teal-800 dark:text-teal-300">Chuẩn Nền Tảng</span>
                                        </div>
                                        ${ped.coreConcept ? `<p class="text-[13.5px] text-[#3F372C] dark:text-slate-200 leading-relaxed">${ped.coreConcept}</p>` : ''}
                                        ${cls.length ? `
                                            <div class="space-y-3">
                                                ${cls.map((c, ci) => `
                                                    <div class="p-3.5 rounded-xl bg-[#FBF7EE]/85 dark:bg-slate-800/75 border border-[#E6DAC3] dark:border-slate-700 space-y-2">
                                                        <div class="font-bold text-xs sm:text-[13.5px] text-[#1C1917] dark:text-white">${ci + 1}. ${c.title}</div>
                                                        <p class="text-xs text-[#5E4B2C] dark:text-slate-300 leading-relaxed whitespace-pre-line">${c.detail}</p>
                                                        ${Array.isArray(c.examples) && c.examples.length ? `
                                                            <div class="space-y-1.5 pt-1">
                                                                ${c.examples.map(ex => `
                                                                    <div class="gt-example-box">
                                                                        <div class="space-y-0.5 min-w-0">
                                                                            <div class="text-xs font-semibold text-[#1C1917] dark:text-white">${ex.en}</div>
                                                                            <div class="text-[11.5px] text-[#6E542B] dark:text-slate-300">${ex.vi}</div>
                                                                        </div>
                                                                        <button type="button" onclick="GrammarEngine.speakText('${String(ex.en || '').replace(/'/g, "\\'")}')" class="gt-audio-btn" title="Nghe phát âm">
                                                                            <i class="fa-solid fa-volume-high text-[11px]"></i>
                                                                        </button>
                                                                    </div>
                                                                `).join('')}
                                                            </div>
                                                        ` : ''}
                                                    </div>
                                                `).join('')}
                                            </div>
                                        ` : ''}
                                        ${tbls.length ? `
                                            <div class="space-y-3.5 pt-1">
                                                ${tbls.map(tbl => `
                                                    <div class="space-y-1.5">
                                                        ${tbl.title ? `<div class="text-xs sm:text-[13px] font-bold text-[#1F4E68] dark:text-sky-300">${escHtml(tbl.title)}</div>` : ''}
                                                        ${tbl.caption ? `<p class="text-[11.5px] text-[#6E542B] dark:text-slate-400">${escHtml(tbl.caption)}</p>` : ''}
                                                        <div class="overflow-x-auto rounded-xl border border-[#E6DAC3] dark:border-slate-700">
                                                            <table class="gt-mlh-table w-full text-left border-collapse text-xs" data-cols="${Array.isArray(tbl.headers) ? tbl.headers.length : 0}">
                                                                ${Array.isArray(tbl.headers) && tbl.headers.length ? `
                                                                    <thead class="bg-[#F3EAD6]/80 dark:bg-slate-800 text-[#4A3B22] dark:text-slate-200">
                                                                        <tr>
                                                                            ${tbl.headers.map(h => `<th class="px-3 py-2 font-extrabold border-b border-[#E6DAC3] dark:border-slate-700">${escHtml(h)}</th>`).join('')}
                                                                        </tr>
                                                                    </thead>
                                                                ` : ''}
                                                                <tbody class="divide-y divide-[#EFE6D2] dark:divide-slate-800">
                                                                    ${(Array.isArray(tbl.rows) ? tbl.rows : []).map((row, rIdx) => `
                                                                        <tr class="${rIdx % 2 === 1 ? 'bg-[#FBF7EE]/60 dark:bg-slate-800/40' : 'bg-[#FFFDF8] dark:bg-slate-900'}">
                                                                            ${(Array.isArray(row) ? row : []).map((cell, cIdx) => `<td data-label="${escHtml((tbl.headers && tbl.headers[cIdx]) || '')}" class="px-3 py-2 text-[#1C1917] dark:text-slate-200 align-top leading-relaxed">${escHtml(cell)}</td>`).join('')}
                                                                        </tr>
                                                                    `).join('')}
                                                                </tbody>
                                                            </table>
                                                        </div>
                                                    </div>
                                                `).join('')}
                                            </div>
                                        ` : ''}
                                        ${wLists.length ? `
                                            <div class="space-y-3 pt-1">
                                                ${wLists.map(wl => `
                                                    <div class="p-3.5 rounded-xl bg-[#FBF7EE]/85 dark:bg-slate-800/75 border border-[#E6DAC3] dark:border-slate-700 space-y-2.5">
                                                        <div class="flex flex-wrap items-center justify-between gap-2">
                                                            <div class="font-bold text-xs sm:text-[13.5px] text-[#1C1917] dark:text-white">${escHtml(wl.title || 'Bảng từ cần nhớ')}</div>
                                                            ${wl.subtitle ? `<span class="text-[11px] text-[#7A6648] dark:text-slate-400">${escHtml(wl.subtitle)}</span>` : ''}
                                                        </div>
                                                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                                            ${(Array.isArray(wl.items) ? wl.items : []).map(it => {
                                                                const speakTarget = String(it.en || it.word || '').replace(/'/g, "\\'");
                                                                return `
                                                                    <div class="p-2.5 rounded-xl bg-[#FFFDF8] dark:bg-slate-900 border border-[#E6DAC3]/80 dark:border-slate-700 flex items-start justify-between gap-2">
                                                                        <div class="min-w-0 space-y-0.5">
                                                                            <div class="text-xs font-extrabold text-[#1F4E68] dark:text-sky-300">${escHtml(it.word || '')}</div>
                                                                            ${it.note ? `<div class="text-[11.5px] text-[#4A3B22] dark:text-slate-300">${escHtml(it.note)}</div>` : ''}
                                                                            ${it.en ? `<div class="text-[11.5px] font-medium text-[#1C1917] dark:text-slate-200 pt-0.5">${escHtml(it.en)}${it.vi ? ` <span class="text-[#7A6648] dark:text-slate-400">— ${escHtml(it.vi)}</span>` : ''}</div>` : ''}
                                                                        </div>
                                                                        ${speakTarget ? `
                                                                            <button type="button" onclick="GrammarEngine.speakText('${speakTarget}')" class="gt-audio-btn shrink-0" title="Nghe phát âm">
                                                                                <i class="fa-solid fa-volume-high text-[10px]"></i>
                                                                            </button>
                                                                        ` : ''}
                                                                    </div>
                                                                `;
                                                            }).join('')}
                                                        </div>
                                                    </div>
                                                `).join('')}
                                            </div>
                                        ` : ''}
                                        ${vns.length ? `
                                            <div class="p-3.5 rounded-xl bg-amber-50/70 dark:bg-slate-800/80 border border-amber-200/80 dark:border-slate-700 space-y-1.5">
                                                <div class="text-xs font-extrabold text-amber-900 dark:text-amber-300">☆ Lưu ý ngoại lệ &amp; Lỗi sinh viên Việt hay sai:</div>
                                                <ul class="list-disc list-inside space-y-1 text-xs text-[#4A3B22] dark:text-slate-200 leading-relaxed">
                                                    ${vns.map(n => `<li>${n}</li>`).join('')}
                                                </ul>
                                            </div>
                                        ` : ''}
                                    </div>
                                `;
                            })() : ''}

                            ${hasTheoryBankHtml ? `
                                <div id="gtTheoryBankSection" class="gt-section-card rounded-2xl p-5 sm:p-6 space-y-4 scroll-mt-4">
                                    <div class="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-dashed border-[#DFC99B] dark:border-slate-700">
                                        <h2 class="gt-sec-head gt-sec-head--jade">Bảng công thức chi tiết &amp; Dấu hiệu nhận biết</h2>
                                        <span class="px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-[11px] font-bold text-emerald-800 dark:text-emerald-300">Tra cứu nhanh</span>
                                    </div>
                                    ${thFormulas.length ? `
                                        <div class="space-y-2.5">
                                            ${thFormulas.map(f => `
                                                <div class="p-3.5 rounded-xl bg-[#FBF7EE]/85 dark:bg-slate-800/75 border border-[#E6DAC3] dark:border-slate-700 space-y-1.5">
                                                    ${f.title ? `<div class="text-xs sm:text-[13px] font-bold text-[#1C1917] dark:text-white">${escHtml(f.title)}</div>` : ''}
                                                    ${f.formula ? `<div class="font-mono text-xs font-bold text-[#1F4E68] dark:text-sky-300 bg-[#FFFDF8] dark:bg-slate-900 px-2.5 py-1.5 rounded-lg border border-[#E6DAC3] dark:border-slate-700 whitespace-pre-wrap">${escHtml(cleanFormula(f.formula))}</div>` : ''}
                                                    ${f.note ? `<p class="text-xs text-[#5E4B2C] dark:text-slate-300 leading-relaxed">${escHtml(f.note)}</p>` : ''}
                                                </div>
                                            `).join('')}
                                        </div>
                                    ` : ''}
                                    ${thSignals.length ? `
                                        <div class="p-3.5 rounded-xl bg-teal-50/60 dark:bg-slate-800/80 border border-teal-200/80 dark:border-slate-700 space-y-1.5">
                                            <div class="text-xs font-extrabold text-teal-900 dark:text-teal-300">Dấu hiệu nhận biết (Signal Words &amp; Collocations):</div>
                                            <ul class="list-disc list-inside space-y-1 text-xs text-[#2C3E35] dark:text-slate-200 leading-relaxed">
                                                ${thSignals.map(sig => `<li>${escHtml(sig)}</li>`).join('')}
                                            </ul>
                                        </div>
                                    ` : ''}
                                    ${(thShortcuts.length || thExtraTraps.length) ? `
                                        <div class="grid grid-cols-1 ${thShortcuts.length && thExtraTraps.length ? 'sm:grid-cols-2' : ''} gap-3">
                                            ${thShortcuts.length ? `
                                                <div class="p-3 rounded-xl bg-[#FBF7EE]/85 dark:bg-slate-800/75 border border-[#E6DAC3] dark:border-slate-700 space-y-1.5">
                                                    <div class="text-xs font-extrabold text-[#1F4E68] dark:text-sky-300">Mẹo giải nhanh 5 giây:</div>
                                                    <ul class="list-disc list-inside space-y-1 text-xs text-[#4A3B22] dark:text-slate-300 leading-relaxed">
                                                        ${thShortcuts.map(sc => `<li>${escHtml(sc)}</li>`).join('')}
                                                    </ul>
                                                </div>
                                            ` : ''}
                                            ${thExtraTraps.length ? `
                                                <div class="p-3 rounded-xl bg-rose-50/60 dark:bg-slate-800/80 border border-rose-200/80 dark:border-slate-700 space-y-1.5">
                                                    <div class="text-xs font-extrabold text-rose-900 dark:text-rose-300">Lưu ý bẫy đề thi bổ sung:</div>
                                                    <ul class="list-disc list-inside space-y-1 text-xs text-[#4A2622] dark:text-slate-200 leading-relaxed">
                                                        ${thExtraTraps.map(tr => `<li>${escHtml(tr)}</li>`).join('')}
                                                    </ul>
                                                </div>
                                            ` : ''}
                                        </div>
                                    ` : ''}
                                </div>
                            ` : ''}

                            <!-- Mục II: Phân biệt Cách dùng thực chiến -->
                            ${(usageLeftHtml || usageRightHtml) ? `
                                <div id="gtSecUsage" class="gt-section-card gt-section-card--usage rounded-2xl p-5 sm:p-6 space-y-3.5 scroll-mt-4">
                                    <div class="pb-2 border-b border-dashed border-[#DFC99B] dark:border-slate-700">
                                        <h2 class="gt-sec-head gt-sec-head--jade">II. Cách dùng thực chiến</h2>
                                    </div>
                                    <div class="gt-usage-grid grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                                        ${usageLeftHtml}
                                        ${usageRightHtml}
                                    </div>
                                </div>
                            ` : ''}

                            <!-- Mục III: Bẫy thường gặp -->
                            ${(t.traps && t.traps.length) ? `
                                <div id="gtSecTraps" class="gt-section-card rounded-2xl p-5 sm:p-6 space-y-3.5 scroll-mt-4">
                                    <div class="flex items-center justify-between pb-2 border-b border-dashed border-[#DFC99B] dark:border-slate-700">
                                        <h2 class="gt-sec-head gt-sec-head--cinnabar">III. Bẫy đề thi cần tránh</h2>
                                        <span class="text-xs font-semibold text-[#7A6648] dark:text-slate-400">${t.traps.length} lưu ý quan trọng</span>
                                    </div>
                                    <div class="space-y-3">
                                        ${t.traps.map((trap, idx) => `
                                            <div class="gt-trap-box">
                                                <div class="gt-trap-title">${idx + 1}. ${trap.title}</div>
                                                <p class="gt-trap-desc">${trap.explanation}</p>
                                                ${(trap.wrongExample || trap.incorrectExample || trap.rightExample || trap.correctExample) ? `
                                                    <div class="gt-trap-compare">
                                                        <span class="gt-trap-bad">✗ ${trap.wrongExample || trap.incorrectExample || ''}</span>
                                                        <span class="gt-trap-good">✓ ${trap.rightExample || trap.correctExample || ''}</span>
                                                    </div>
                                                ` : ''}
                                            </div>
                                        `).join('')}
                                    </div>
                                </div>
                            ` : ''}

                            <!-- Mục IV: Ví dụ ngữ cảnh chuẩn -->
                            ${(t.examples && t.examples.length) ? `
                                <div id="gtSecExamples" class="gt-section-card rounded-2xl p-5 sm:p-6 space-y-3.5 scroll-mt-4">
                                    <div class="pb-2 border-b border-dashed border-[#DFC99B] dark:border-slate-700">
                                        <h2 class="gt-sec-head gt-sec-head--wood">IV. Ví dụ ngữ cảnh (${t.examples.length} câu mẫu)</h2>
                                    </div>
                                    <div class="space-y-2.5">
                                        ${t.examples.map(ex => {
                                            const enText = ex.sentenceEn || ex.en || '';
                                            const viText = ex.sentenceVi || ex.vi || '';
                                            return `
                                                <div class="gt-example-box">
                                                    <div class="space-y-1 min-w-0">
                                                        <p class="text-[14px] font-semibold text-[#1C1917] dark:text-white leading-relaxed">${enText}</p>
                                                        <p class="text-[13px] text-[#6E542B] dark:text-slate-300 leading-relaxed">${viText}</p>
                                                    </div>
                                                    <button onclick="GrammarEngine.speakText('${enText.replace(/'/g, "\\'")}')" class="gt-audio-btn" title="Nghe phát âm">
                                                        <i class="fa-solid fa-volume-high text-[11px]"></i>
                                                    </button>
                                                </div>
                                            `;
                                        }).join('')}
                                    </div>
                                </div>
                            ` : ''}
                            <div id="gtTheoryTabFooter" class="gt-section-card rounded-2xl px-5 py-3.5 flex flex-wrap items-center justify-between gap-2"></div>
                        </div>

                        <!-- RIGHT: TÓM TẮT BỎ TÚI (STICKY SIDEBAR - CÔNG THỨC + MẸO + BẮT ĐẦU) -->
                        <aside class="lg:col-span-4 lg:sticky lg:top-4 space-y-4">
                            <div class="gt-sidebar-card rounded-2xl p-5 sm:p-6 space-y-4 relative overflow-hidden">
                                <span class="viet-margin-tag" aria-hidden="true">BÍ KÍP</span>
                                <div class="space-y-2.5 relative z-[1]">
                                    <div class="gt-side-label">Công thức cốt lõi</div>
                                    <div class="space-y-2">
                                        ${allFormulaItems.map(f => {
                                            const isSaved = GrammarEngine.savedBookmarks.formulas.includes(f.id);
                                            return `
                                                <div class="gt-formula-row">
                                                    <div class="flex flex-wrap items-center gap-1 min-w-0">${renderFormulaChips(f.formula)}</div>
                                                    <button onclick="GrammarEngine.toggleFormulaBookmark('${f.id}')" class="text-[#7A6648] hover:text-[#A83822] cursor-pointer shrink-0" title="Lưu công thức">
                                                        <i class="${isSaved ? 'fa-solid text-[#A83822]' : 'fa-regular'} fa-bookmark text-xs"></i>
                                                    </button>
                                                </div>
                                            `;
                                        }).join('')}
                                    </div>
                                </div>

                                <details class="pt-3.5 border-t border-dashed border-[#DFC99B] dark:border-slate-700 relative z-[1] group">
                                    <summary class="flex items-center justify-between cursor-pointer select-none list-none">
                                        <span class="gt-side-label">Mẹo nhớ nhanh (${(t.quickTips || []).length})</span>
                                        <span class="text-[11px] font-bold text-[#1B5E5B] dark:text-emerald-400 group-open:hidden">Mở ▾</span>
                                        <span class="text-[11px] font-bold text-[#7A6648] dark:text-slate-400 hidden group-open:inline">Thu gọn ▴</span>
                                    </summary>
                                    <div class="space-y-2 pt-2.5">
                                        ${(t.quickTips || []).map(tip => `
                                            <div class="text-[13px] text-[#3F372C] dark:text-slate-200 flex items-start gap-2 leading-relaxed">
                                                <i class="fa-solid fa-check text-[#266150] dark:text-emerald-400 text-[10px] mt-1.5 shrink-0"></i>
                                                <span>${tip}</span>
                                            </div>
                                        `).join('')}
                                        ${t.mascotTip ? `
                                            <p class="text-xs text-[#7A6648] dark:text-slate-400 pt-1 italic leading-relaxed">${t.mascotTip}</p>
                                        ` : ''}
                                    </div>
                                </details>

                                <div class="pt-3.5 border-t border-dashed border-[#DFC99B] dark:border-slate-700 space-y-2.5 relative z-[1]">
                                    <div class="flex items-center justify-between text-xs text-[#6E542B] dark:text-slate-400">
                                        <span>Tiến độ bài tập</span>
                                        <strong class="text-[#1C1917] dark:text-white tabular-nums">${correctCount}/${totalCount} câu đúng</strong>
                                    </div>
                                    <button onclick="GrammarEngine.navigateToPractice('${t.slug}')" class="gt-btn-primary w-full py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition cursor-pointer">
                                        <span>Bắt đầu Luyện tập (${totalCount} câu) →</span>
                                    </button>
                                </div>
                            </div>
                        </aside>
                    </div>
                </div>
            `;
            this.setTheoryTab(activeTab, false);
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
            const activeIds = new Set(this.questions.map(it => it.id));
            const answeredCount = Object.keys(this.questionStatusMap).filter(id => activeIds.has(Number(id)) || activeIds.has(id)).length;
            const correctCount = Object.entries(this.questionStatusMap).filter(([id, v]) => v === 'correct' && (activeIds.has(Number(id)) || activeIds.has(id))).length;
            const flaggedCount = this.flaggedQuestions.filter(id => activeIds.has(id)).length;
            const unansweredCount = Math.max(0, total - answeredCount);
            const selectedOpt = this.selectedOption;
            const isAnswered = this.isAnswered;
            const isBookmarked = q ? this.savedBookmarks.questions.includes(q.id) : false;
            const isFlagged = q ? this.flaggedQuestions.includes(q.id) : false;

            container.innerHTML = `
                <div class="gp-shell space-y-3.5 pb-16 max-w-6xl mx-auto">
                    <!-- 4.1. MINIMALIST STICKY HEADER & QUESTION PALETTE -->
                    <div class="gp-header-card sticky top-0 z-40 backdrop-blur-md rounded-2xl p-3.5 sm:p-4 shadow-2xs space-y-3">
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
                                    let btnClass = 'gp-qbtn';
                                    if (isCur) {
                                        btnClass = 'gp-qbtn gp-qbtn--cur';
                                    } else if (isFlg) {
                                        btnClass = 'gp-qbtn gp-qbtn--flag';
                                    } else if (isAns) {
                                        btnClass = status === 'correct' ? 'gp-qbtn gp-qbtn--ok' : 'gp-qbtn gp-qbtn--bad';
                                    }
                                    return `
                                        <button type="button" onclick="GrammarEngine.jumpToQuestion(${idx})" class="w-7 h-7 rounded-lg border flex items-center justify-center text-[11px] tabular-nums shrink-0 transition relative cursor-pointer ${btnClass}" title="Câu ${idx + 1}">
                                            ${idx + 1}
                                        </button>
                                    `;
                                }).join('')}
                            </div>
                            ${(() => {
                                const srcAll = Array.isArray(this.allQuestions) && this.allQuestions.length ? this.allQuestions : this.questions;
                                const fillTotal = srcAll.filter(it => it.type === 'fill_blank').length;
                                const mcqTotal = srcAll.length - fillTotal;
                                const curF = this.practiceTypeFilter || 'all';
                                const curT = this.difficultyFilter || 'all';
                                const c1 = srcAll.filter(it => it.tier === 1).length;
                                const c2 = srcAll.filter(it => it.tier === 2).length;
                                const c3 = srcAll.filter(it => it.tier === 3).length;
                                return `
                                    <div id="gpFilterBarsWrap" class="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px]">
                                        ${fillTotal ? `
                                            <div id="gpPracticeTypeFilterBar" class="flex flex-wrap items-center gap-1.5">
                                                <span class="font-semibold text-slate-500 dark:text-slate-400 mr-0.5">Dạng bài:</span>
                                                <button type="button" onclick="GrammarEngine.setPracticeTypeFilter('all')" class="px-2.5 py-1 rounded-lg font-bold border transition cursor-pointer ${curF === 'all' ? 'bg-slate-900 text-white border-slate-900 dark:bg-teal-600 dark:border-teal-600' : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'}">Tất cả (${srcAll.length})</button>
                                                <button type="button" onclick="GrammarEngine.setPracticeTypeFilter('mcq')" class="px-2.5 py-1 rounded-lg font-bold border transition cursor-pointer ${curF === 'mcq' ? 'bg-slate-900 text-white border-slate-900 dark:bg-teal-600 dark:border-teal-600' : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'}">Trắc nghiệm (${mcqTotal})</button>
                                                <button type="button" id="gpFilterFillBlankBtn" onclick="GrammarEngine.setPracticeTypeFilter('fill_blank')" class="px-2.5 py-1 rounded-lg font-bold border transition cursor-pointer ${curF === 'fill_blank' ? 'bg-teal-700 text-white border-teal-700 dark:bg-teal-600' : 'bg-teal-50/80 dark:bg-teal-950/40 border-teal-200 dark:border-teal-800 text-teal-800 dark:text-teal-200'}">Tự điền &amp; Chia từ (${fillTotal})</button>
                                            </div>
                                        ` : ''}
                                        <div id="gpDifficultyFilterBar" class="flex flex-wrap items-center gap-1">
                                            <span class="font-semibold text-slate-500 dark:text-slate-400 mr-0.5">Bậc:</span>
                                            <button type="button" onclick="GrammarEngine.setDifficultyFilter('all')" class="px-2 py-1 rounded-lg font-bold border transition cursor-pointer ${curT === 'all' ? 'bg-slate-900 text-white border-slate-900 dark:bg-indigo-600 dark:border-indigo-600' : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'}">Theo lộ trình</button>
                                            ${c1 ? `<button type="button" id="gpTier1Btn" onclick="GrammarEngine.setDifficultyFilter(1)" class="px-2 py-1 rounded-lg font-bold border transition cursor-pointer ${Number(curT) === 1 ? 'bg-emerald-700 text-white border-emerald-700' : 'bg-emerald-50/70 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300'}">1. Căn bản (${c1})</button>` : ''}
                                            ${c2 ? `<button type="button" id="gpTier2Btn" onclick="GrammarEngine.setDifficultyFilter(2)" class="px-2 py-1 rounded-lg font-bold border transition cursor-pointer ${Number(curT) === 2 ? 'bg-amber-600 text-white border-amber-600' : 'bg-amber-50/70 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-300'}">2. Ngoại lệ (${c2})</button>` : ''}
                                            ${c3 ? `<button type="button" id="gpTier3Btn" onclick="GrammarEngine.setDifficultyFilter(3)" class="px-2 py-1 rounded-lg font-bold border transition cursor-pointer ${Number(curT) === 3 ? 'bg-indigo-700 text-white border-indigo-700' : 'bg-indigo-50/70 dark:bg-indigo-950/40 border-indigo-200 dark:border-indigo-800 text-indigo-800 dark:text-indigo-300'}">3. Thực chiến (${c3})</button>` : ''}
                                        </div>
                                    </div>
                                `;
                            })()}
                        </div>

                        <div class="w-full h-1.5 bg-[#EFE6D2] dark:bg-slate-800 rounded-full overflow-hidden">
                            <div class="gp-progress-fill h-full rounded-full transition-all duration-300" style="width: ${progressPct}%"></div>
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
                        <div class="gp-question-card lg:col-span-7 rounded-2xl p-5 sm:p-6 shadow-2xs space-y-5">
                            <div class="flex flex-wrap items-center justify-between gap-2">
                                <span class="text-[11px] font-bold tracking-wider uppercase text-[#9A6B21] dark:text-amber-400">
                                    ${q.instruction || 'CHỌN ĐÁP ÁN ĐÚNG'}
                                </span>
                                <div class="flex items-center gap-1.5">
                                    ${q.tierMeta ? `
                                        <span id="gpQuestionTierBadge" class="px-2 py-0.5 rounded-md border text-[10.5px] font-bold ${q.tierMeta.badgeClass}">
                                            ${q.tierMeta.label}
                                        </span>
                                    ` : ''}
                                    ${isFlagged ? `
                                        <span class="px-2 py-0.5 rounded-md bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-200 text-[10.5px] font-semibold flex items-center gap-1">
                                            <i class="fa-solid fa-flag text-[9px]"></i> Đánh dấu
                                        </span>
                                    ` : ''}
                                </div>
                            </div>

                            <div class="space-y-2">
                                <h3 class="gp-question-text text-lg sm:text-[21px] font-bold text-[#1C1917] dark:text-white leading-relaxed">
                                    ${this.formatQuestionText(q.questionText)}
                                </h3>
                                ${this.isBilingual && q.translationVi ? `
                                    <div class="p-3 rounded-xl bg-[#FBF7EE] dark:bg-slate-800 text-xs text-[#5E4B2C] dark:text-slate-300 border border-[#E6DAC3] dark:border-slate-700">
                                        ${q.translationVi}
                                    </div>
                                ` : ''}
                            </div>

                            ${q.type === 'fill_blank' ? (() => {
                                const isRightFill = isAnswered ? Boolean(this.lastAnswerCorrect) : false;
                                return `
                                    <form id="gpFillForm" onsubmit="GrammarEngine.submitFillBlank(event)" class="space-y-3">
                                        <div class="flex flex-wrap items-center gap-2">
                                            <input id="gpFillInput" type="text" value="${String(this.fillUserAnswer || '').replace(/"/g, '&quot;')}" ${isAnswered ? 'disabled' : ''} placeholder="${q.allowCross ? 'Gõ đáp án (hoặc × nếu không điền)...' : 'Gõ đáp án của bạn rồi nhấn Enter...'}" autocomplete="off" autocapitalize="off" spellcheck="false" class="flex-1 min-w-[220px] px-4 py-3 rounded-xl border text-base font-bold transition focus:outline-none ${isAnswered ? (isRightFill ? 'bg-emerald-50 border-emerald-400 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200' : 'bg-rose-50 border-rose-400 text-rose-900 dark:bg-rose-950/40 dark:text-rose-200') : 'bg-white dark:bg-slate-900 border-[#DFC99B] dark:border-slate-700 text-[#1C1917] dark:text-white focus:border-teal-600'}" />
                                            ${!isAnswered && q.allowCross ? `
                                                <button type="button" onclick="GrammarEngine.insertFillSymbol('×')" class="px-3 py-3 rounded-xl border border-[#DFC99B] dark:border-slate-700 bg-[#FBF7EE] dark:bg-slate-800 text-xs font-extrabold text-[#5E4B2C] dark:text-slate-200 hover:border-teal-500 cursor-pointer" title="Không điền giới từ">Chèn ×</button>
                                            ` : ''}
                                        </div>
                                        ${this.fillHintShown && q.hintText ? `
                                            <div id="gpFillHintBox" class="px-3 py-2 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-xs font-semibold text-amber-900 dark:text-amber-200">
                                                Gợi ý chữ cái đầu: <span class="font-mono font-bold">${q.hintText}</span>
                                            </div>
                                        ` : ''}
                                        ${!isAnswered ? `
                                            <div class="flex flex-wrap items-center gap-2">
                                                <button type="submit" id="gpSubmitFillBtn" class="gt-btn-primary px-4 py-2.5 rounded-xl text-xs font-bold cursor-pointer">
                                                    Kiểm tra đáp án
                                                </button>
                                                <button type="button" id="gpFillHintBtn" onclick="GrammarEngine.revealFillHint()" class="gt-btn-ghost px-3.5 py-2.5 rounded-xl text-xs font-bold cursor-pointer">
                                                    Gợi ý chữ đầu
                                                </button>
                                            </div>
                                        ` : `
                                            <div class="p-3.5 rounded-xl border ${isRightFill ? 'bg-emerald-50/80 border-emerald-200 dark:bg-emerald-950/30 dark:border-emerald-800' : 'bg-rose-50/80 border-rose-200 dark:bg-rose-950/30 dark:border-rose-800'} space-y-1.5 text-xs">
                                                <div class="font-extrabold ${isRightFill ? 'text-emerald-800 dark:text-emerald-300' : 'text-rose-800 dark:text-rose-300'}">
                                                    ${isRightFill ? '✓ Chính xác!' : `✕ Chưa đúng · Bạn điền: "${this.fillUserAnswer || '(trống)'}"`}
                                                </div>
                                                <div class="font-bold text-slate-800 dark:text-slate-100">
                                                    Đáp án chuẩn: <span class="text-emerald-700 dark:text-emerald-300 font-mono">${q.correctAnswer}</span>
                                                </div>
                                                ${q.explanation ? `<p class="text-slate-600 dark:text-slate-300 leading-relaxed pt-1 border-t border-slate-200/70 dark:border-slate-700">${q.explanation}</p>` : ''}
                                            </div>
                                        `}
                                    </form>
                                `;
                            })() : `
                            <div class="space-y-2.5">
                                ${(q.options || []).map(opt => {
                                    const isChosen = selectedOpt === opt.key;
                                    const isCorrect = opt.key === q.correctAnswer;
                                    let cardClass = 'gp-opt-card cursor-pointer';
                                    let circleClass = 'gp-opt-key';
                                    let statusIcon = opt.key;
                                    let inlineFeedbackHtml = '';

                                    if (isAnswered) {
                                        if (isChosen && !isCorrect) {
                                            cardClass = 'gp-opt-card gp-opt-card--bad';
                                            circleClass = 'gp-opt-key gp-opt-key--bad';
                                            statusIcon = '<i class="fa-solid fa-xmark text-[10px]"></i>';
                                            inlineFeedbackHtml = `
                                                <div class="text-xs font-medium text-[#A83822] dark:text-rose-300 pt-1.5 border-t border-rose-200/60 dark:border-rose-900">
                                                    ${opt.inlineExplanation}
                                                </div>
                                            `;
                                        } else if (isCorrect) {
                                            cardClass = 'gp-opt-card gp-opt-card--ok';
                                            circleClass = 'gp-opt-key gp-opt-key--ok';
                                            statusIcon = '<i class="fa-solid fa-check text-[10px]"></i>';
                                            inlineFeedbackHtml = `
                                                <div class="text-xs font-medium text-[#166534] dark:text-emerald-300 pt-1.5 border-t border-emerald-200/60 dark:border-emerald-900">
                                                    ${opt.inlineExplanation}
                                                </div>
                                            `;
                                        } else {
                                            cardClass = 'gp-opt-card opacity-55';
                                            inlineFeedbackHtml = `
                                                <div class="text-[11.5px] text-slate-500 dark:text-slate-400 pt-1 border-t border-[#E6DAC3] dark:border-slate-800">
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
                                                <div class="text-[14.5px] font-semibold text-[#1C1917] dark:text-slate-100 flex-1">
                                                    ${opt.text}
                                                </div>
                                            </div>
                                            ${inlineFeedbackHtml}
                                        </div>
                                    `;
                                }).join('')}
                            </div>
                            `}

                            <div class="flex items-center justify-between pt-3 border-t border-dashed border-[#DFC99B] dark:border-slate-800">
                                <button onclick="GrammarEngine.prevQuestion()" ${this.currentQuestionIndex === 0 ? 'disabled' : ''} class="gt-btn-ghost px-3.5 py-2 rounded-xl text-xs font-bold transition disabled:opacity-40 disabled:pointer-events-none flex items-center gap-1.5 cursor-pointer">
                                    <i class="fa-solid fa-chevron-left text-[10px]"></i>
                                    <span>Câu trước</span>
                                </button>

                                <div class="text-[11px] text-[#7A6648] dark:text-slate-400 hidden sm:block">
                                    Phím tắt <kbd class="px-1.5 py-0.5 rounded bg-[#EFE6D2] dark:bg-slate-800 text-[#5E4B2C] dark:text-slate-300 text-[10px] font-bold">A</kbd> <kbd class="px-1.5 py-0.5 rounded bg-[#EFE6D2] dark:bg-slate-800 text-[#5E4B2C] dark:text-slate-300 text-[10px] font-bold">B</kbd> <kbd class="px-1.5 py-0.5 rounded bg-[#EFE6D2] dark:bg-slate-800 text-[#5E4B2C] dark:text-slate-300 text-[10px] font-bold">C</kbd> <kbd class="px-1.5 py-0.5 rounded bg-[#EFE6D2] dark:bg-slate-800 text-[#5E4B2C] dark:text-slate-300 text-[10px] font-bold">D</kbd>
                                </div>

                                <button onclick="GrammarEngine.nextQuestion()" class="gt-btn-primary px-4 py-2 rounded-xl font-bold text-xs flex items-center gap-1.5 transition cursor-pointer">
                                    <span>${this.currentQuestionIndex === total - 1 ? 'Xem tổng kết' : 'Câu tiếp theo'}</span>
                                    <i class="fa-solid fa-chevron-right text-[10px]"></i>
                                </button>
                            </div>
                        </div>

                        <!-- CỘT PHẢI: SUY LUẬN & PHÂN TÍCH -->
                        <div class="lg:col-span-5 space-y-3.5">
                            ${!isAnswered ? `
                                <div class="gp-reason-idle rounded-2xl p-7 shadow-2xs flex flex-col items-center justify-center text-center min-h-[320px] space-y-3 relative overflow-hidden">
                                    <span class="viet-margin-tag" aria-hidden="true">SUY LUẬN</span>
                                    <div class="w-11 h-11 rounded-xl bg-[#EFE6D2] dark:bg-slate-800 text-[#1F4E68] dark:text-amber-300 flex items-center justify-center text-base relative z-[1]">
                                        <i class="fa-regular fa-lightbulb"></i>
                                    </div>
                                    <h4 style="font-family:'Lora',Georgia,serif;" class="text-base font-bold text-[#1C1917] dark:text-slate-100 relative z-[1]">Hướng dẫn suy luận</h4>
                                    <p class="text-[13px] text-[#6E542B] dark:text-slate-300 max-w-xs leading-relaxed relative z-[1]">
                                        Chọn một đáp án ở trang bên trái hoặc mở phân tích 3 bước để soi cấu trúc giải câu.
                                    </p>
                                    <button onclick="GrammarEngine.toggleReasoningDrawer(true)" class="gt-btn-ghost px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-1.5 relative z-[1]">
                                        <span>Xem phân tích 3 bước</span>
                                        <i class="fa-solid fa-arrow-right text-[10px]"></i>
                                    </button>
                                </div>
                            ` : `
                                <div class="space-y-3.5">
                                    ${(() => {
                                        const isCurCorrect = q.type === 'fill_blank' ? Boolean(this.lastAnswerCorrect) : (selectedOpt === q.correctAnswer);
                                        return `
                                    <div class="px-4 py-3 rounded-2xl ${isCurCorrect ? 'bg-emerald-50/70 border border-emerald-200 dark:bg-slate-800' : 'bg-rose-50/70 border border-rose-200 dark:bg-slate-800'} flex items-center justify-between">
                                        <div class="flex items-center gap-2 font-bold text-xs">
                                            ${isCurCorrect ? `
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
                                        `;
                                    })()}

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
                                    <div class="gp-remember-card rounded-2xl p-5 space-y-2">
                                        <div class="flex items-center justify-between gap-2">
                                            <div class="gp-remember-head text-xs font-extrabold flex items-center gap-1.5 uppercase">
                                                <i class="fa-solid fa-bookmark"></i>
                                                <span>NGỮ PHÁP CẦN NHỚ</span>
                                            </div>
                                            <button onclick="GrammarEngine.toggleTheoryDrawer(true)" class="gp-remember-link text-[11px] font-bold hover:underline flex items-center gap-1 cursor-pointer">
                                                <span>Xem lý thuyết đầy đủ</span>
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
        _finalizeAnswer(q, isCorrect) {
            if (this.cbtTimerInterval) {
                const clearFn = (typeof clearInterval === 'function') ? clearInterval : ((typeof window !== 'undefined' && typeof window.clearInterval === 'function') ? window.clearInterval : null);
                if (clearFn) clearFn(this.cbtTimerInterval);
                this.cbtTimerInterval = null;
            }
            if (typeof this.stopCbtTimer === 'function') {
                this.stopCbtTimer();
            }

            this.lastAnswerCorrect = Boolean(isCorrect);
            this.isAnswered = true;
            this.questionStatusMap[q.id] = this.lastAnswerCorrect ? 'correct' : 'incorrect';
            this.saveTopicState();

            if (window.state) {
                window.state.grammarDone = (window.state.grammarDone || 0) + 1;
                if (typeof updateDashboardMetrics === 'function') updateDashboardMetrics();
            }
            if (window.PersonalizedRoadmapEngine && typeof window.PersonalizedRoadmapEngine.recordPillarResult === 'function') {
                window.PersonalizedRoadmapEngine.recordPillarResult('gap-part5-grammar', this.lastAnswerCorrect);
            }

            this.playFeedbackAudio(this.lastAnswerCorrect);
            this.renderPracticeView();
        },

        selectOption(key) {
            if (this.isAnswered) return;
            const q = this.questions[this.currentQuestionIndex];
            if (!q) return;
            this.selectedOption = key;
            this._finalizeAnswer(q, key === q.correctAnswer);
        },

        insertFillSymbol(sym) {
            const inp = document.getElementById('gpFillInput');
            if (inp && !this.isAnswered) {
                inp.value = sym;
                this.fillUserAnswer = sym;
                inp.focus();
            }
        },

        revealFillHint() {
            this.fillHintShown = true;
            const inp = document.getElementById('gpFillInput');
            if (inp) this.fillUserAnswer = inp.value;
            this.renderPracticeView();
        },

        checkFillAnswer: isFillBlankCorrect,

        submitFillBlank(ev, rawOverride) {
            if (ev && typeof ev.preventDefault === 'function') ev.preventDefault();
            if (this.isAnswered) {
                this.nextQuestion();
                return;
            }
            const q = this.questions[this.currentQuestionIndex];
            if (!q || q.type !== 'fill_blank') return;

            const inp = typeof document !== 'undefined' ? document.getElementById('gpFillInput') : null;
            const userText = rawOverride !== undefined ? String(rawOverride) : String(inp ? inp.value : (this.fillUserAnswer || ''));
            if (!userText.trim()) {
                if (typeof showToast === 'function') showToast('Hãy gõ đáp án vào ô trống trước khi kiểm tra.');
                if (inp && typeof inp.focus === 'function') inp.focus();
                return;
            }

            this.fillUserAnswer = userText.trim();
            const isCorrect = isFillBlankCorrect(userText, q.acceptedAnswers || [q.correctAnswer]);
            this._finalizeAnswer(q, isCorrect);
        },

        nextQuestion() {
            if (this.currentQuestionIndex < this.questions.length - 1) {
                this.currentQuestionIndex++;
                this.selectedOption = null;
                this.fillUserAnswer = '';
                this.fillHintShown = false;
                this.lastAnswerCorrect = false;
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
                this.fillUserAnswer = '';
                this.fillHintShown = false;
                this.lastAnswerCorrect = false;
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

        setTheoryTab(tabId, shouldScroll = true) {
            const links = Array.isArray(this._theoryTocLinks) ? this._theoryTocLinks : [];
            if (!links.length) return;
            const nextTab = (tabId === 'all' || links.some(lk => lk.id === tabId)) ? tabId : links[0].id;
            this.activeTheoryTab = nextTab;

            links.forEach(lk => {
                const sec = document.getElementById(lk.id);
                if (sec) sec.classList.toggle('hidden', nextTab !== 'all' && lk.id !== nextTab);
            });

            document.querySelectorAll('#gtQuickTocBar [data-toc-tab]').forEach(btn => {
                const isAct = btn.getAttribute('data-toc-tab') === nextTab;
                btn.className = isAct
                    ? 'gt-btn-primary px-3 py-1.5 rounded-full text-[11.5px] font-bold border transition cursor-pointer'
                    : 'gt-btn-ghost px-3 py-1.5 rounded-full text-[11.5px] font-bold transition cursor-pointer';
            });

            const footer = document.getElementById('gtTheoryTabFooter');
            if (footer) {
                if (nextTab === 'all' || links.length <= 1) {
                    footer.classList.add('hidden');
                } else {
                    footer.classList.remove('hidden');
                    const idx = Math.max(0, links.findIndex(lk => lk.id === nextTab));
                    const prev = idx > 0 ? links[idx - 1] : null;
                    const next = idx < links.length - 1 ? links[idx + 1] : null;
                    const slug = this.activeSlug || this.topic?.slug || '';
                    footer.innerHTML = `
                        <button type="button" ${prev ? `onclick="GrammarEngine.setTheoryTab('${prev.id}')"` : 'disabled'} class="gt-btn-ghost px-3.5 py-2 rounded-xl text-xs font-bold transition ${prev ? 'cursor-pointer' : 'opacity-50 cursor-not-allowed'}">← ${prev ? prev.label : 'Phần trước'}</button>
                        <span class="text-xs font-bold text-[#7A6648] dark:text-slate-400 tabular-nums">Phần ${idx + 1} / ${links.length}</span>
                        ${next
                            ? `<button type="button" onclick="GrammarEngine.setTheoryTab('${next.id}')" class="gt-btn-primary px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer">Phần tiếp: ${next.label} →</button>`
                            : `<button type="button" onclick="GrammarEngine.navigateToPractice('${slug}')" class="gt-btn-primary px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer">Bắt đầu Luyện tập →</button>`}
                    `;
                }
            }

            if (shouldScroll) {
                try {
                    const bar = document.getElementById('gtQuickTocBar');
                    if (bar && typeof bar.scrollIntoView === 'function') {
                        bar.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                    }
                } catch (e) {}
            }
        },

        scrollToTheorySection(secId) {
            this.setTheoryTab(secId, true);
        },

        invalidateCountCache() {
            _topicCountCache.clear();
        },

        getTopicQuestionCount(slug) {
            if (!slug) return 0;
            const cleanSlug = String(slug).trim().toLowerCase();
            let topicData = null;
            if (typeof window.getGrammarTopic === 'function') {
                topicData = window.getGrammarTopic(cleanSlug);
            } else if (window.grammarDatabase && window.grammarDatabase[cleanSlug]) {
                topicData = window.grammarDatabase[cleanSlug];
            }
            if (!topicData) return 0;
            const bank = (typeof window !== 'undefined' && window.grammarQuizBank) ? window.grammarQuizBank : {};
            const bankKey = SLUG_TO_QUIZ_KEY[topicData.slug] || topicData.title;
            const bankLen = Array.isArray(bank[bankKey]) ? bank[bankKey].length : 0;
            const dbLen = Array.isArray(topicData.questions) ? topicData.questions.length : 0;
            const cacheKey = `${topicData.slug}:${dbLen}:${bankLen}`;
            if (_topicCountCache.has(cacheKey)) {
                return _topicCountCache.get(cacheKey);
            }
            const count = buildTopicQuestions(topicData).length;
            _topicCountCache.set(cacheKey, count);
            return count;
        },

        getTopicQuestions(slug) {
            if (!slug) return [];
            const cleanSlug = String(slug).trim().toLowerCase();
            const topicData = typeof window.getGrammarTopic === 'function'
                ? window.getGrammarTopic(cleanSlug)
                : (window.grammarDatabase && window.grammarDatabase[cleanSlug]) || null;
            return topicData ? buildTopicQuestions(topicData) : [];
        },

        getTotalQuestionBankCount() {
            const topics = (typeof window.getAllGrammarTopics === 'function') ? window.getAllGrammarTopics() : [];
            if (!topics.length) return 0;
            return topics.reduce((sum, t) => sum + this.getTopicQuestionCount(t.slug), 0);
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
                            ${t.pedagogyNotes && Array.isArray(t.pedagogyNotes.vnNotes) && t.pedagogyNotes.vnNotes.length ? `
                                <div class="pt-2 mt-1 border-t border-amber-200/70 dark:border-slate-700 text-[11px] space-y-1">
                                    <strong class="block">☆ Lưu ý người Việt hay sai:</strong>
                                    ${t.pedagogyNotes.vnNotes.slice(0, 2).map(n => `<div>• ${n}</div>`).join('')}
                                </div>
                            ` : ''}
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
                    const gmKey = (window.ScopedStorage && typeof window.ScopedStorage.getKey === 'function')
                        ? window.ScopedStorage.getKey('grammar_mastered_topics_v1')
                        : 'grammar_mastered_topics_v1';
                    const prev = JSON.parse(localStorage.getItem(gmKey) || '{}') || {};
                    const curBest = Number(prev[this.topic.slug]?.bestPct || 0);
                    prev[this.topic.slug] = { bestPct: Math.max(curBest, pct), total, passed: Math.max(curBest, pct) >= 75, updatedAt: Date.now() };
                    localStorage.setItem(gmKey, JSON.stringify(prev));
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
