/**
 * TOEIC READING WORKSTATION ENGINE (Chuẩn ETS 2026 / ETS 2019 / Study4 / Prep)
 * Phục vụ toàn diện kỹ năng Reading TOEIC:
 * - Part 5: Incomplete Sentences (1 câu / màn hình + phân tích từ loại, chia thì, collocations)
 * - Part 6: Text Completion (Bài đọc bên trái có chỗ trống ____[131], nhóm 4 câu hỏi bên phải)
 * - Part 7: Reading Comprehension (Đoạn đơn, đoạn kép, đoạn ba bên trái, cụm câu hỏi bên phải + Dẫn chứng)
 * Tích hợp công cụ đỉnh cao:
 * - Song ngữ (Dịch song song từng đoạn / câu)
 * - Dẫn chứng (Highlight câu chứa manh mối trong bài đọc)
 * - Giải thích chi tiết & Mẹo thi TOEIC
 * - Từ vựng trọng tâm (Vocab Drawer)
 * - Sổ ghi chú (Take Note)
 * - Bảng câu hỏi lưới (Question Palette Drawer)
 * - Bộ chọn đề & chuyên đề tức thì (Test & Topic Selector Pill)
 */

(function (window, document) {
    'use strict';

    const SUBTOPIC_PART_MAP = Object.freeze({
        word_form: 5,
        tenses_voice: 5,
        prep_conj: 5,
        collocations: 5,
        vocabulary: 5,
        email_letter: 6,
        notice_memo: 6,
        ads_articles: 6,
        sentence_insertion: 6,
        single_passage: 7,
        double_passage: 7,
        triple_passage: 7,
        text_message_chain: 7,
        inference_vocab: 7,
        cefr_a1: 7,
        cefr_a2: 7,
        cefr_b1: 7,
        cefr_b2: 7,
        cefr_academic: 7
    });

    class ToeicReadingWorkstation {
        constructor() {
            this.isOpen = false;
            this.part = 5; // 5 | 6 | 7 | 'full_rc'
            this.title = 'Part 5 - Incomplete Sentences (Điền từ)';
            this.subtitle = 'Câu hỏi tự biên soạn theo dạng TOEIC · Không phải đề ETS chính thức';
            this.currentTestName = 'Ngân hàng độc lập';
            this.currentTopic = '';
            this.isEts2026 = false;
            this.testNumber = 1;

            this.items = []; // Danh sách items (Part 5 là câu hỏi đơn; Part 6, 7 là passage sets)
            this.currentIndex = 0;
            this.userAnswers = {}; // { qId: selectedIndex }
            this.answeredState = {}; // { qId: { isCorrect, selectedIndex, checked: true } }
            this.flagged = {}; // { qId: boolean }

            // Toggles
            this.showBilingual = false;
            this.showEvidence = true;
            this.showExplanation = true; // Mặc định mở giải thích như ảnh mẫu
            this.activeBlankFocus = null;
            this._mobileScrollMem = { passage: 0, questions: 0 };

            this.dom = {};
            this.initKeyboardShortcuts();
        }

        cacheDom() {
            this.dom.modal = document.getElementById('toeicReadingWorkstation');
            this.dom.title = document.getElementById('trwTitle');
            this.dom.subtitle = document.getElementById('trwSubtitle');
            this.dom.testSelectorBtn = document.getElementById('trwTestSelectorBtn');
            this.dom.testSelectorLabel = document.getElementById('trwTestSelectorLabel');
            this.dom.testDropdown = document.getElementById('trwTestDropdown');

            this.dom.btnBilingual = document.getElementById('trwBtnBilingual');
            this.dom.btnEvidence = document.getElementById('trwBtnEvidence');
            this.dom.btnExplanation = document.getElementById('trwBtnExplanation');

            this.dom.leftCol = document.getElementById('trwLeftCol');
            this.dom.rightCol = document.getElementById('trwRightCol');
            this.dom.instruction = document.getElementById('trwInstruction');
            this.dom.passageContainer = document.getElementById('trwPassageContainer');
            this.dom.questionsContainer = document.getElementById('trwQuestionsContainer');

            this.dom.navRangeLabel = document.getElementById('trwNavRangeLabel');
            this.dom.prevBtn = document.getElementById('trwPrevBtn');
            this.dom.nextBtn = document.getElementById('trwNextBtn');

            this.dom.paletteDrawer = document.getElementById('trwPaletteDrawer');
            this.dom.paletteGrid = document.getElementById('trwPaletteGrid');
            this.dom.vocabModal = document.getElementById('trwVocabModal');
            this.dom.vocabList = document.getElementById('trwVocabList');
            this.dom.noteModal = document.getElementById('trwNoteModal');
            this.dom.noteText = document.getElementById('trwNoteText');
        }

        initKeyboardShortcuts() {
            if (typeof window === 'undefined' || typeof window.addEventListener !== 'function') return;
            window.addEventListener('keydown', (e) => {
                if (!this.isOpen) return;
                const activeTag = document.activeElement ? document.activeElement.tagName.toLowerCase() : '';
                if (activeTag === 'input' || activeTag === 'textarea') return;

                if (e.code === 'ArrowLeft') {
                    e.preventDefault();
                    this.prev();
                } else if (e.code === 'ArrowRight') {
                    e.preventDefault();
                    this.next();
                } else if (e.code === 'KeyE') {
                    this.toggleExplanation();
                } else if (e.code === 'KeyB') {
                    this.toggleBilingual();
                } else if (e.code === 'Escape') {
                    if (this.dom.paletteDrawer && !this.dom.paletteDrawer.classList.contains('hidden')) {
                        this.closeQuestionPalette();
                    } else if (this.dom.vocabModal && !this.dom.vocabModal.classList.contains('hidden')) {
                        this.closeVocab();
                    } else if (this.dom.noteModal && !this.dom.noteModal.classList.contains('hidden')) {
                        this.closeTakeNote();
                    } else {
                        this.close();
                    }
                }
            });
        }

        // =========================================================================
        // OPEN & INITIALIZE WORKSTATION
        // =========================================================================
        async open(options = {}) {
            if (!document.getElementById('toeicReadingWorkstation') && typeof window.ensureHostPartialLoaded === 'function') {
                await Promise.resolve(window.ensureHostPartialLoaded('lazyWorkstationsHost', '/partials/workstation-reading.html?v=20261202_g27', 'toeicReadingWorkstation')).catch(() => {});
            }
            this.cacheDom();
            if (!this.dom.modal) {
                console.error('Workstation modal #toeicReadingWorkstation not found');
                return;
            }

            // Xử lý options
            this.isThpt = !!options.isThpt;
            this.thptStageNum = Number(options.thptStageNum || options.stageId) || 1;
            this.thptMode = String(options.thptMode || '').trim();
            this.thptQuestionType = String(options.questionType || '').trim();
            this.thptSubSkill = String(options.thptSubSkill || '').trim();
            this.thptUnitCursor = Number(options.unitCursor) || 0;
            this.thptTier = String(options.tier || '').trim();
            this.thptSpiralMix = String(options.spiralMix || '').trim();
            this.thptWrongItems = Array.isArray(options.wrongItems) ? options.wrongItems : [];
            this.requestedQuestionsCount = Number(options.questionsCount) || 0;

            this.currentTopic = String(options.topic || '').trim();
            if (this.isThpt) {
                if (this.thptMode === 'micro_drill' || this.thptMode === 'rematch_wrong') {
                    this.part = 5;
                } else if (['announcement_cloze', 'leaflet_cloze', 'information_filling'].includes(this.thptQuestionType)) {
                    this.part = 6;
                } else {
                    this.part = 7;
                }
            } else {
                this.isFullRc = /^full_rc$/i.test(String(options.part || '')) || /^full_rc$/i.test(String(options.topic || ''));
                this.part = this.isFullRc ? 'full_rc' : (Number(options.part) || SUBTOPIC_PART_MAP[this.currentTopic] || 5);
            }
            if (this.isThpt) this.isFullRc = false;
            this.isEts2026 = !this.isThpt && !!options.isEts2026;
            this.testNumber = parseInt(options.testNum || options.testNumber || 1, 10) || 1;
            this.roadmapNodeId = options.roadmapNodeId || null;
            this.stageId = Number(options.stageId) || this.thptStageNum || 1;
            this.requestedCount = Number(options.count) || 0;
            this.customItems = Array.isArray(options.customItems) && options.customItems.length > 0 ? options.customItems : null;
            this.miniCheckStageId = Number(options.miniCheckStageId) || 0;
            this.miniCheckConfig = options.miniCheckConfig || null;
            this.strategyTip = options.strategyTip || '';
            this.timeLimitSec = Number(options.timeLimitSec) || (this.isFullRc ? 75 * 60 : 0);
            this.isTimeUp = false;
            this._mobileScrollMem = { passage: 0, questions: 0 };
            this.sessionStartAt = Date.now();
            this.stopTimer();

            // Đặt tiêu đề mặc định
            if (options.title) {
                this.title = options.title;
            } else if (this.isThpt) {
                this.title = `THPT Chặng ${this.thptStageNum} · Luyện tập chuyên sâu`;
            } else if (this.isFullRc) {
                this.title = 'Full Reading Test · 100 Câu RC (Part 5–6–7)';
            } else {
                if (this.part === 5) this.title = 'Part 5 - Incomplete Sentences (Điền từ)';
                else if (this.part === 6) this.title = 'Part 6 - Text Completion (Điền đoạn văn)';
                else if (this.part === 7) this.title = 'Part 7 - Reading Comprehension (Đọc hiểu)';
                else this.title = 'TOEIC Reading Practice';
            }

            // Xác định Tên bộ đề / chuyên đề hiển thị
            if (this.isThpt) {
                this.currentTestName = `THPT Quốc gia · Chặng ${this.thptStageNum}`;
                this.subtitle = this.thptSpiralMix || 'Dữ liệu đề thi & câu hỏi THPT chuẩn cấu trúc 2025+';
            } else if (this.isEts2026) {
                this.currentTestName = `ETS 2026 - Test ${String(this.testNumber).padStart(2, '0')}`;
                this.subtitle = 'Bộ đề Full Test 2026 chuẩn ETS';
            } else if (this.currentTopic) {
                const topicNames = {
                    word_form: 'Câu hỏi Từ loại (N, V, Adj, Adv)',
                    tenses_voice: 'Chia thì & Bị động (Tenses & Voice)',
                    prep_conj: 'Giới từ & Liên từ (Prep & Conj)',
                    collocations: 'Từ vựng ngữ cảnh (Collocations)',
                    vocabulary: 'Từ vựng ngữ cảnh (Collocations)',
                    email_letter: 'Email & Thư tín thương mại',
                    notice_memo: 'Thông báo & Bản ghi nhớ (Memo)',
                    ads_articles: 'Quảng cáo & Bài báo',
                    sentence_insertion: 'Điền câu vào chỗ trống',
                    single_passage: 'Đọc hiểu Đoạn đơn (Single Passage)',
                    double_passage: 'Đọc hiểu Đoạn kép (Double Passage)',
                    triple_passage: 'Đọc hiểu Đoạn ba (Triple Passage)',
                    inference_vocab: 'Suy luận & Điền câu (TOEIC 700+)',
                    cefr_a1: 'CEFR A1 · Đọc hiểu Đời sống',
                    cefr_a2: 'CEFR A2 · Đọc hiểu Cộng đồng & Trường học',
                    cefr_b1: 'CEFR B1 · Đọc hiểu Xã hội & Giáo dục',
                    cefr_b2: 'CEFR B2 · Đọc hiểu Công việc & Phân tích',
                    cefr_academic: 'CEFR C1–C2 · Đọc hiểu Học thuật'
                };
                this.currentTestName = topicNames[this.currentTopic] || this.currentTopic;
                this.subtitle = `Chuyên đề: ${this.currentTestName}`;
            } else {
                this.currentTestName = 'Ngân hàng độc lập';
                this.subtitle = 'Câu hỏi tự biên soạn theo dạng TOEIC · Không phải đề ETS chính thức';
            }

            // Tải dữ liệu
            try {
                await this.loadItems();
            } catch (err) {
                console.error('Lỗi khi nạp đề Reading:', err);
            }

            if (!this.items || this.items.length === 0) {
                if (typeof showToast === 'function') showToast('⚠️ Chưa tìm thấy câu hỏi phù hợp cho bài thi này.');
                return false;
            }

            this.currentIndex = 0;
            this.userAnswers = {};
            this.answeredState = {};
            this.flagged = {};

            // Cập nhật Header
            if (this.dom.title) this.dom.title.textContent = this.title;
            if (this.dom.subtitle) this.dom.subtitle.textContent = this.subtitle;
            if (this.dom.testSelectorLabel) this.dom.testSelectorLabel.textContent = this.currentTestName;

            // Ẩn/Hiện nút Dẫn chứng (chỉ dành cho Part 6 và 7)
            if (this.dom.btnEvidence) {
                if (this.part === 5) {
                    this.dom.btnEvidence.classList.add('hidden');
                } else {
                    this.dom.btnEvidence.classList.remove('hidden');
                }
            }

            this.updateToggleButtonsUI();

            // Hiển thị modal
            this.dom.modal.classList.remove('hidden');
            this.dom.modal.classList.add('flex');
            this.isOpen = true;
            if (window.SoiMayCompanion && typeof window.SoiMayCompanion.hideFloating === 'function') {
                window.SoiMayCompanion.hideFloating();
            } else {
                const dock = document.getElementById('soiMayFloatingDock');
                if (dock) dock.style.display = 'none';
            }
            document.body.style.overflow = 'hidden'; document.body.classList.add('in-workstation-mode');

            this.render();
            if (this.part !== 5) {
                this.switchMobileTab('passage');
            } else {
                if (this.dom.leftCol) this.dom.leftCol.style.display = '';
                if (this.dom.rightCol) this.dom.rightCol.style.display = '';
            }
            const autoSec = this.timeLimitSec > 0 ? this.timeLimitSec : this.computeRecommendedTimeSec();
            if (autoSec > 0) this.startTimer(autoSec);
        }

        computeRecommendedTimeSec() {
            if (!this.roadmapNodeId && !this.miniCheckConfig && !this.timeLimitSec) return 0;
            const totalQs = this.items.reduce((s, it) => s + (Array.isArray(it.questions) ? it.questions.length : 1), 0);
            if (totalQs <= 0) return 0;
            if (this.stageId < 3 && !this.miniCheckConfig) return 0;
            const perQ = this.part === 5 ? (this.stageId >= 5 ? 25 : 35) : (this.part === 6 ? 60 : 55);
            return totalQs * perQ;
        }

        startTimer(totalSeconds) {
            this.stopTimer();
            this.remainingSeconds = Math.max(10, Math.round(totalSeconds));
            this.initialTimerSeconds = this.remainingSeconds;
            this.isTimeUp = false;
            const badge = document.getElementById('trwTimerBadge');
            const label = document.getElementById('trwTimerText');
            const renderTick = () => {
                if (!label) return;
                const m = String(Math.floor(this.remainingSeconds / 60)).padStart(2, '0');
                const s = String(this.remainingSeconds % 60).padStart(2, '0');
                label.textContent = `${m}:${s}`;
                if (badge) {
                    badge.classList.remove('hidden');
                    badge.classList.add('inline-flex');
                    const low = this.remainingSeconds <= Math.max(15, Math.floor(this.initialTimerSeconds * 0.2));
                    badge.className = `inline-flex px-2.5 py-1 rounded-lg border text-xs font-mono font-bold items-center gap-1.5 ${low ? 'border-rose-500/60 bg-rose-950/60 text-rose-300 animate-pulse' : 'border-slate-700 bg-slate-800/90 text-emerald-300'}`;
                }
            };
            renderTick();
            this.timerInterval = setInterval(() => {
                if (!this.isOpen) { this.stopTimer(); return; }
                this.remainingSeconds = Math.max(0, this.remainingSeconds - 1);
                renderTick();
                if (this.remainingSeconds <= 0) {
                    this.stopTimer();
                    this.isTimeUp = true;
                    if (typeof showToast === 'function') showToast('⏱ Hết giờ áp lực! Kiểm tra tốc độ làm bài và bấm Hoàn thành.');
                }
            }, 1000);
        }

        stopTimer() {
            if (this.timerInterval) {
                clearInterval(this.timerInterval);
                this.timerInterval = null;
            }
            const badge = document.getElementById('trwTimerBadge');
            if (badge && !this.isOpen) {
                badge.classList.add('hidden');
                badge.classList.remove('inline-flex');
            }
        }

        switchMobileTab(targetTab = 'passage') {
            this._mobileScrollMem = this._mobileScrollMem || { passage: 0, questions: 0 };
            const prevTab = this.activeMobileTab || 'passage';
            const leftCol = this.dom.leftCol || document.getElementById('trwLeftCol');
            const rightCol = this.dom.rightCol || document.getElementById('trwRightCol');
            if (window.innerWidth < 1024 && prevTab !== targetTab) {
                if (prevTab === 'passage' && leftCol) this._mobileScrollMem.passage = leftCol.scrollTop || 0;
                if (prevTab === 'questions' && rightCol) this._mobileScrollMem.questions = rightCol.scrollTop || 0;
            }
            this.activeMobileTab = targetTab;
            const tabPassage = document.getElementById('trwMobileTabPassage');
            const tabQuestions = document.getElementById('trwMobileTabQuestions');

            if (window.innerWidth < 1024) {
                if (targetTab === 'passage') {
                    if (leftCol) leftCol.style.display = 'flex';
                    if (rightCol) rightCol.style.display = 'none';
                    if (tabPassage) {
                        tabPassage.className = 'flex-1 py-2 rounded-xl text-xs font-bold bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm flex items-center justify-center gap-1.5 transition active:scale-95 cursor-pointer';
                    }
                    if (tabQuestions) {
                        tabQuestions.className = 'flex-1 py-2 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-400 flex items-center justify-center gap-1.5 transition active:scale-95 cursor-pointer';
                    }
                    if (leftCol && typeof requestAnimationFrame === 'function') {
                        const saved = this._mobileScrollMem.passage || 0;
                        requestAnimationFrame(() => { leftCol.scrollTop = saved; });
                    }
                } else {
                    if (leftCol) leftCol.style.display = 'none';
                    if (rightCol) rightCol.style.display = 'flex';
                    if (tabQuestions) {
                        tabQuestions.className = 'flex-1 py-2 rounded-xl text-xs font-bold bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm flex items-center justify-center gap-1.5 transition active:scale-95 cursor-pointer';
                    }
                    if (tabPassage) {
                        tabPassage.className = 'flex-1 py-2 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-400 flex items-center justify-center gap-1.5 transition active:scale-95 cursor-pointer';
                    }
                    if (rightCol && typeof requestAnimationFrame === 'function') {
                        const saved = this._mobileScrollMem.questions || 0;
                        requestAnimationFrame(() => { rightCol.scrollTop = saved; });
                    }
                }
            } else {
                if (leftCol) leftCol.style.display = 'flex';
                if (rightCol) rightCol.style.display = 'flex';
            }
            if ('vibrate' in navigator) navigator.vibrate(12);
        }

        initMobileThumbGestures() {
            if (this._touchGesturesInitialized) return;
            this._touchGesturesInitialized = true;

            let touchStartX = 0;
            let touchStartY = 0;

            const modal = this.dom.modal || document.getElementById('toeicReadingWorkstation');
            if (!modal) return;

            modal.addEventListener('touchstart', (e) => {
                if (e.touches && e.touches.length === 1) {
                    touchStartX = e.touches[0].clientX;
                    touchStartY = e.touches[0].clientY;
                }
            }, { passive: true });

            modal.addEventListener('touchend', (e) => {
                if (!e.changedTouches || e.changedTouches.length !== 1 || window.innerWidth >= 1024) return;
                const diffX = e.changedTouches[0].clientX - touchStartX;
                const diffY = e.changedTouches[0].clientY - touchStartY;

                if (Math.abs(diffX) > 65 && Math.abs(diffX) > Math.abs(diffY) * 1.5) {
                    if (this.part !== 5) {
                        if (diffX < 0 && this.activeMobileTab === 'passage') {
                            this.switchMobileTab('questions');
                            if (window.SoiMayCompanion) window.SoiMayCompanion.playChime('pop');
                        } else if (diffX > 0 && this.activeMobileTab === 'questions') {
                            this.switchMobileTab('passage');
                            if (window.SoiMayCompanion) window.SoiMayCompanion.playChime('pop');
                        }
                    }
                }
            }, { passive: true });
        }

        async ensureReadingDatabase(silent = false) {
            if (window.ReadingPracticeDatabase) return true;
            if (this._loadingReadingDb) return this._loadingReadingDb;
            if (!silent && typeof showToast === 'function') showToast('⏳ Đang chuẩn bị ngân hàng đề đọc hiểu (Part 5-6-7)...');

            const loadingPromise = new Promise((resolve) => {
                let settled = false;
                let timer = null;
                let script = document.querySelector('script[src*="reading-practice-independent"]');

                const finish = (loaded) => {
                    if (settled) return;
                    settled = true;
                    if (timer) clearTimeout(timer);
                    resolve(Boolean(loaded || window.ReadingPracticeDatabase));
                };

                if (script && window.ReadingPracticeDatabase) {
                    finish(true);
                    return;
                }

                if (!script) {
                    script = document.createElement('script');
                    script.src = '/js/reading-practice-independent.js?v=20261204_stage2_ocean_v1';
                    script.async = true;
                }

                script.addEventListener('load', () => finish(true), { once: true });
                script.addEventListener('error', (event) => {
                    console.warn('Cannot load reading-practice-independent.js:', event);
                    finish(false);
                }, { once: true });

                // Do not resolve after 3.5 seconds while a large download is still validly in progress.
                timer = setTimeout(() => {
                    if (!window.ReadingPracticeDatabase) {
                        console.warn('Independent Reading practice bank load timed out.');
                        if (script && script.parentNode) script.parentNode.removeChild(script);
                    }
                    finish(Boolean(window.ReadingPracticeDatabase));
                }, 20000);

                if (!script.parentNode) document.head.appendChild(script);
            });

            this._loadingReadingDb = loadingPromise;
            const loaded = await loadingPromise;
            if (!loaded && this._loadingReadingDb === loadingPromise) {
                this._loadingReadingDb = null; // Allow a later retry after a network error.
            }

            const box = document.getElementById('toastBox');
            if (box) box.classList.add('opacity-0', 'translate-y-3');
            if (loaded && typeof window.updateDashboardMetrics === 'function') {
                window.updateDashboardMetrics();
            }
            return loaded;
        }

        async loadItems() {
            if (this.isThpt) {
                await this.loadThptItems();
                return;
            }
            if (Array.isArray(this.customItems) && this.customItems.length > 0) {
                this.items = this.customItems;
                this.currentIndex = 0;
                return;
            }
            // 1. Nếu ReadingPracticeDatabase đã có, lấy ngay không chờ
            if (!window.ReadingPracticeDatabase) {
                // Load only the independently authored, rights-cleared practice bank.
                await this.ensureReadingDatabase(true);
            }
            if (!window.ReadingPracticeDatabase) {
                this.items = [];
                this.currentIndex = 0;
                return;
            }

            if (window.ReadingPracticeDatabase) {
                let rawItems = window.ReadingPracticeDatabase.getItemsForPractice({
                    part: this.part,
                    topic: this.currentTopic,
                    testNum: this.testNumber,
                    stageId: this.stageId,
                    isEts2026: this.isEts2026
                }) || [];
                if (!this.isEts2026 && !this.isFullRc && this.requestedCount > 0 && rawItems.length > 0) {
                    const count = Math.min(this.requestedCount, rawItems.length);
                    const start = (((this.stageId || 1) - 1) * count) % rawItems.length;
                    const sliced = [];
                    for (let i = 0; i < count; i++) {
                        sliced.push(rawItems[(start + i) % rawItems.length]);
                    }
                    rawItems = sliced;
                }
                this.items = rawItems;
            }

            // Third-party exam archives remain private until reuse rights are verified.
            // Never fall back to or expose that archive from the public Reading workstation.
            if (this.isEts2026) {
                this.items = [];
                this.currentIndex = 0;
                return;
            }

            // No fallback to legacy third-party datasets: public practice uses only the independently authored bank.
        }

        _escapeThptHtml(str) {
            return String(str || '')
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;')
                .replace(/'/g, '&#39;');
        }

        _formatThptExplanation(q) {
            const parts = [];
            if (q.explanationVi) parts.push(String(q.explanationVi).trim());
            if (q.evidenceQuote) parts.push(`📍 Dẫn chứng: "${String(q.evidenceQuote).trim()}"`);
            if (Array.isArray(q.distractorHints) && q.distractorHints.length) {
                const hints = q.distractorHints
                    .filter(h => h && h.noteVi)
                    .map(h => `• ${h.tag ? `[${h.tag}] ` : ''}${h.noteVi}`)
                    .join('\n');
                if (hints) parts.push(`Bẫy đáp án nhiễu:\n${hints}`);
            }
            return parts.join('\n\n') || 'Đáp án đúng theo ngữ cảnh và cấu trúc đề THPT.';
        }

        _formatThptPassageHtml(rawText, isCloze, fallbackPrompt = '') {
            const safe = this._escapeThptHtml(rawText || fallbackPrompt || '').trim();
            if (!safe) return '';
            if (isCloze) {
                return safe
                    .replace(/\((\d{1,3})\)\s*_{2,}/g, '____[$1]')
                    .replace(/_{2,}\s*\((\d{1,3})\)\s*_{0,}/g, '____[$1]')
                    .replace(/\[(\d{1,3})\]\s*_{2,}/g, '____[$1]')
                    .replace(/\n{2,}/g, '\n\n');
            }
            return safe
                .split(/\n{2,}/)
                .map(p => `<p class="leading-relaxed">${p.replace(/\n/g, '<br>')}</p>`)
                .join('');
        }

        _adaptThptUnitToItem(unit, unitIdx = 0, extraHtml = '') {
            const qType = unit.questionType || 'reading_8';
            const isCloze = ['announcement_cloze', 'leaflet_cloze', 'information_filling'].includes(qType);
            const renderPart = isCloze ? 6 : 7;
            const typeLabelMap = {
                announcement_cloze: 'Thông báo / Quảng cáo (6 chỗ)',
                leaflet_cloze: 'Tờ rơi / Leaflet (6 chỗ)',
                arrangement: 'Sắp xếp Hội thoại / Đoạn văn (a–e)',
                information_filling: 'Điền khuyết Mệnh đề (5 chỗ)',
                reading_8: 'Đọc hiểu 8 câu (Chuẩn Bộ)',
                reading_10: 'Đọc hiểu chuyên sâu 10 câu [I–IV]'
            };
            const questions = (unit.questions || []).map((q, qIdx) => {
                const qNum = Number(q.num) || (qIdx + 1);
                const letters = ['A', 'B', 'C', 'D'];
                return {
                    id: `${unit.unitId || `thpt_u_${unitIdx}`}_q${qNum}`,
                    qNum,
                    q: qType === 'arrangement'
                        ? String(q.stem || '').trim()
                        : (q.stem && String(q.stem).trim()) ? String(q.stem).trim() : (isCloze ? `Chọn đáp án đúng cho chỗ trống (${qNum})` : `Câu ${qNum}`),
                    options: (q.options || []).map((opt, oIdx) => {
                        const txt = String(opt || '').trim();
                        return /^[A-D][.)]\s+/i.test(txt) ? txt : `${letters[oIdx] || ''}. ${txt}`;
                    }),
                    ans: Number(q.answerIndex) || 0,
                    ansLetter: letters[Number(q.answerIndex) || 0] || 'A',
                    explanation_vi: this._formatThptExplanation(q),
                    thptSubSkill: q.subSkill || '',
                    evidenceQuote: q.evidenceQuote || '',
                    _rawThptQ: q,
                    _sourceUnit: unit.unitId || ''
                };
            });
            const qStart = questions[0]?.qNum || 1;
            const qEnd = questions[questions.length - 1]?.qNum || qStart;
            const evidenceMap = {};
            questions.forEach(q => {
                if (q.evidenceQuote) evidenceMap[q.qNum] = q.evidenceQuote;
            });

            if (isCloze) {
                return {
                    id: unit.unitId || `thpt_u_${unitIdx}`,
                    _renderPart: renderPart,
                    _thptUnit: unit,
                    qRange: `${qStart}-${qEnd}`,
                    passageTitle: `${unit.sourceTitle || 'Đề THPT'} · ${typeLabelMap[qType] || qType}${unit.spiralRole === 'spiral_review_30' ? ' (Ôn Xoắn Ốc 30%)' : ''}`,
                    instruction: unit.instruction || 'Select the best option for each numbered blank.',
                    passageText: this._formatThptPassageHtml(unit.passageText, true),
                    questions
                };
            }

            const arrHelper = qType === 'arrangement'
                ? `<div class="p-4 rounded-xl bg-amber-50/70 dark:bg-slate-800/80 border border-amber-200 dark:border-slate-700 text-xs leading-relaxed space-y-1.5">
                        <div class="font-extrabold text-amber-900 dark:text-amber-300">Chiến thuật Sắp xếp THPT (a–e):</div>
                        <div>• Bước 1: Đọc câu hỏi/chào mở lượt (Turn 1) hoặc câu chủ đề khái quát.</div>
                        <div>• Bước 2: Bắt đại từ quy chiếu (<em>this, such, they</em>) và từ nối (<em>however, moreover, finally</em>) ở đầu mỗi câu để khóa cặp kề nhau.</div>
                        <div>• Bước 3: Đối chiếu câu đầu & câu kết trên 4 phương án A–B–C–D bên phải để loại ngay 2–3 đáp án sai.</div>
                   </div>`
                : '';

            const bodyHtml = unit.passageText
                ? `${extraHtml}${this._formatThptPassageHtml(unit.passageText, false)}`
                : `${extraHtml}${arrHelper}<p class="text-xs text-slate-500 mt-2">${this._escapeThptHtml(unit.instruction || '')}</p>`;

            return {
                id: unit.unitId || `thpt_u_${unitIdx}`,
                _renderPart: renderPart,
                _thptUnit: unit,
                qRange: `${qStart}-${qEnd}`,
                docType: typeLabelMap[qType] || 'Đoạn đọc THPT',
                passageTitle: `${unit.sourceTitle || 'Đề THPT'} · ${typeLabelMap[qType] || qType}${unit.spiralRole === 'spiral_review_30' ? ' (Ôn Xoắn Ốc 30%)' : ''}`,
                instruction: unit.instruction || '',
                passageContent: bodyHtml,
                evidence: evidenceMap,
                questions
            };
        }

        async _fetchThptJson(relPath) {
            if (window.DocumentToolkit && typeof window.DocumentToolkit.ensureThptData === 'function') {
                return window.DocumentToolkit.ensureThptData(relPath);
            }
            try {
                const r = await fetch(`/data/thpt/${relPath}?v=20261203_g5`);
                return r.ok ? await r.json() : null;
            } catch (e) {
                return null;
            }
        }

        async loadThptItems() {
            const stageNum = Math.max(1, Math.min(10, Number(this.thptStageNum) || 1));
            const pad2 = n => String(n).padStart(2, '0');
            const mode = this.thptMode || 'stage_primary';
            const letters = ['A', 'B', 'C', 'D'];

            if (mode === 'rematch_wrong') {
                const wrongList = Array.isArray(this.thptWrongItems) ? this.thptWrongItems : [];
                this.items = wrongList.map((w, idx) => ({
                    id: w.qId,
                    _renderPart: 5,
                    qNum: idx + 1,
                    q: w.q || `Câu ôn lại #${idx + 1}`,
                    options: Array.isArray(w.options) ? w.options : [],
                    ans: Number(w.ans) || 0,
                    ansLetter: letters[Number(w.ans) || 0] || 'A',
                    explanation_vi: w.explanation_vi || 'Ôn lại câu THPT bạn từng trả lời sai.',
                    _sourceWrongId: w.qId
                }));
                this.currentIndex = 0;
                return;
            }

            if (mode === 'micro_drill') {
                const data = await this._fetchThptJson('micro_drills.json');
                const all = Array.isArray(data?.drills) ? data.drills : [];
                const wanted = Math.max(5, Number(this.requestedCount) || 12);
                const sub = this.thptSubSkill || '';

                const matchSub = (d) => {
                    if (!sub || sub === 'spiral_mix') return true;
                    if (sub === 'word_formation') return /word_form|word_order/i.test(d.subSkill || '') || /word-formation/i.test(d.grammarSlug || '');
                    if (sub === 'collocation_phrasal') return /collocation|phrasal|preposition|word_choice/i.test(d.subSkill || '');
                    if (sub === 'grammar_trap') return /tense|voice|relative|conjunction|clause|agreement|infinitive|gerund|modal|inversion/i.test(`${d.subSkill || ''} ${d.grammarSlug || ''}`);
                    return true;
                };

                let chosen = [];
                if (sub === 'spiral_mix') {
                    const primaryTarget = Math.ceil(wanted * 0.7);
                    const spiralTarget = Math.max(1, wanted - primaryTarget);
                    const curPool = all.filter(d => Number(d.stageTarget) === stageNum);
                    const prevPool = all.filter(d => Number(d.stageTarget) < stageNum);
                    const curFill = curPool.length ? curPool : all.filter(d => Number(d.stageTarget) <= stageNum + 1);
                    const prevFill = prevPool.length ? prevPool : all;
                    for (let i = 0; i < primaryTarget && curFill.length; i++) chosen.push(curFill[i % curFill.length]);
                    for (let i = 0; i < spiralTarget && prevFill.length; i++) chosen.push(prevFill[(i * 3) % prevFill.length]);
                } else {
                    const exact = all.filter(d => Number(d.stageTarget) === stageNum && matchSub(d));
                    const stageAny = all.filter(d => Number(d.stageTarget) === stageNum);
                    const nearSub = all.filter(d => Math.abs(Number(d.stageTarget) - stageNum) <= 2 && matchSub(d));
                    const merged = [...exact, ...nearSub, ...stageAny, ...all];
                    const seenIds = new Set();
                    for (const d of merged) {
                        if (!d || seenIds.has(d.drillId)) continue;
                        seenIds.add(d.drillId);
                        chosen.push(d);
                        if (chosen.length >= wanted) break;
                    }
                }

                this.items = chosen.slice(0, wanted).map((d, idx) => ({
                    id: d.drillId || `thpt_md_${idx}`,
                    _renderPart: 5,
                    qNum: idx + 1,
                    q: d.stem || '',
                    options: (d.options || []).map((o, oIdx) => /^[A-D][.)]\s+/i.test(String(o)) ? String(o) : `${letters[oIdx] || ''}. ${o}`),
                    ans: Number(d.answerIndex) || 0,
                    ansLetter: letters[Number(d.answerIndex) || 0] || 'A',
                    explanation_vi: this._formatThptExplanation(d),
                    thptMeta: { stageTarget: d.stageTarget, grammarSlug: d.grammarSlug, subSkill: d.subSkill, examId: d.examId }
                }));
                this.currentIndex = 0;
                return;
            }

            if (mode === 'stage_mock') {
                const manifest = await this._fetchThptJson('manifest.json');
                const mockExams = (manifest?.exams || []).filter(e => e.pool === 'mock');
                const easyMocks = mockExams.filter(e => e.difficultyBand === 'easy');
                const medMocks = mockExams.filter(e => e.difficultyBand === 'medium');
                const hardMocks = mockExams.filter(e => e.difficultyBand === 'hard');
                const officialExam = mockExams.find(e => e.sourceType === 'bo_chinh_thuc');

                let pickedMeta = null;
                if (stageNum <= 2 && easyMocks.length) pickedMeta = easyMocks[(stageNum - 1) % easyMocks.length];
                else if (stageNum <= 5 && medMocks.length) pickedMeta = medMocks[(stageNum - 3) % medMocks.length];
                else if (stageNum === 10 && officialExam) pickedMeta = officialExam;
                else if (hardMocks.length) pickedMeta = hardMocks[(stageNum - 6 + hardMocks.length) % hardMocks.length];
                else pickedMeta = mockExams[(stageNum - 1) % Math.max(1, mockExams.length)];

                const examData = pickedMeta ? await this._fetchThptJson(pickedMeta.file || `exams/${pickedMeta.examId}.json`) : null;
                const sections = Array.isArray(examData?.sections) ? examData.sections : [];
                const targetQCount = Number(this.requestedQuestionsCount) || 40;
                const adapted = [];
                let accQs = 0;
                for (let i = 0; i < sections.length; i++) {
                    const sec = sections[i];
                    const item = this._adaptThptUnitToItem({
                        unitId: `${examData.examId}_${sec.sectionId || i}`,
                        sourceExamId: examData.examId,
                        sourceTitle: examData.title,
                        difficultyBand: examData.difficultyBand,
                        questionType: sec.questionType,
                        instruction: sec.instruction || sec.title,
                        passageText: sec.passageText || '',
                        questions: sec.questions || []
                    }, i);
                    adapted.push(item);
                    accQs += item.questions.length;
                    if (accQs >= targetQCount) break;
                }
                this.items = adapted;
                this.currentIndex = 0;
                if (this.items[0]?._renderPart) this.part = this.items[0]._renderPart;
                return;
            }

            // stage_primary | stage_spiral | paraphrase_drill -> fetch /data/thpt/drills/stage-XX.json
            const stageJson = await this._fetchThptJson(`drills/stage-${pad2(stageNum)}.json`);
            const units = Array.isArray(stageJson?.units) ? stageJson.units : [];
            const wantedUnits = Math.max(1, Number(this.requestedCount) || (mode === 'stage_spiral' ? 3 : 2));

            let selectedUnits = [];
            if (mode === 'stage_spiral') {
                const primaryPool = units.filter(u => u.spiralRole !== 'spiral_review_30');
                const spiralPool = units.filter(u => u.spiralRole === 'spiral_review_30');
                if (spiralPool.length > 0 && wantedUnits >= 2) {
                    const spiralWanted = Math.max(1, Math.round(wantedUnits * 0.3));
                    const primaryWanted = Math.max(1, wantedUnits - spiralWanted);
                    const cur = this.thptUnitCursor || 0;
                    for (let i = 0; i < primaryWanted && primaryPool.length; i++) {
                        selectedUnits.push(primaryPool[(cur + i) % primaryPool.length]);
                    }
                    for (let i = 0; i < spiralWanted && spiralPool.length; i++) {
                        selectedUnits.push(spiralPool[(cur + i) % spiralPool.length]);
                    }
                } else {
                    for (let i = 0; i < wantedUnits && units.length; i++) {
                        selectedUnits.push(units[(this.thptUnitCursor + i) % units.length]);
                    }
                }
            } else if (mode === 'paraphrase_drill') {
                const [paraData, s7Data] = await Promise.all([
                    this._fetchThptJson('paraphrase_map.json'),
                    stageNum < 7 ? this._fetchThptJson('drills/stage-07.json') : Promise.resolve(null)
                ]);
                const readUnits = [...units, ...(s7Data?.units || [])].filter(u => u.questionType === 'reading_8' || u.questionType === 'reading_10');
                const pool = readUnits.length ? readUnits : units;
                selectedUnits = pool.slice(0, wantedUnits);
                const pairs = (paraData?.pairs || []).slice(0, 12);
                const extraParaHtml = pairs.length ? `
                    <div class="p-3.5 mb-3 rounded-xl bg-indigo-50/80 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 space-y-2 text-xs">
                        <div class="font-black text-indigo-800 dark:text-indigo-200 uppercase">Paraphrase Map Trọng Điểm (Text ↔ Câu hỏi):</div>
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                            ${pairs.map(pr => `<div class="px-2 py-1 rounded bg-white/80 dark:bg-slate-800/80 border border-indigo-100 dark:border-slate-700 font-semibold"><strong>${this._escapeThptHtml(pr.passageTerm)}</strong> ↔ ${this._escapeThptHtml(pr.questionTerm)}</div>`).join('')}
                        </div>
                    </div>
                ` : '';
                this.items = selectedUnits.map((u, idx) => this._adaptThptUnitToItem(u, idx, idx === 0 ? extraParaHtml : ''));
                this.currentIndex = 0;
                if (this.items[0]?._renderPart) this.part = this.items[0]._renderPart;
                return;
            } else {
                // stage_primary
                const primaryPool = units.filter(u => u.spiralRole !== 'spiral_review_30');
                const typeMatches = this.thptQuestionType
                    ? primaryPool.filter(u => u.questionType === this.thptQuestionType)
                    : primaryPool;
                const basePool = typeMatches.length ? typeMatches : (primaryPool.length ? primaryPool : units);
                const ordered = [...basePool].sort((a, b) => {
                    const aHit = this.thptTier && a.difficultyBand === this.thptTier ? 0 : 1;
                    const bHit = this.thptTier && b.difficultyBand === this.thptTier ? 0 : 1;
                    return aHit - bHit;
                });
                const cur = this.thptUnitCursor || 0;
                for (let i = 0; i < wantedUnits && ordered.length; i++) {
                    selectedUnits.push(ordered[(cur + i) % ordered.length]);
                }
            }

            this.items = selectedUnits.map((u, idx) => this._adaptThptUnitToItem(u, idx));
            this.currentIndex = 0;
            if (this.items[0]?._renderPart) this.part = this.items[0]._renderPart;
        }

        close() {
            this.isOpen = false;
            this.stopTimer();
            if (!this.dom.modal) this.cacheDom();
            if (this.dom.modal) {
                this.dom.modal.classList.add('hidden');
                this.dom.modal.classList.remove('flex');
            }
            document.body.style.overflow = ''; document.body.classList.remove('in-workstation-mode');
            if (window.SoiMayCompanion && typeof window.SoiMayCompanion.showFloating === 'function') {
                window.SoiMayCompanion.showFloating();
            } else {
                const dock = document.getElementById('soiMayFloatingDock');
                if (dock) dock.style.display = '';
            }
            if (this.dom.testDropdown) this.dom.testDropdown.classList.add('hidden');
            if (this.dom.paletteDrawer) this.dom.paletteDrawer.classList.add('hidden');
            if (this.dom.vocabModal) this.dom.vocabModal.classList.add('hidden');
            if (this.dom.noteModal) this.dom.noteModal.classList.add('hidden');
        }

        // =========================================================================
        // RENDER LOGIC
        // =========================================================================
        render() {
            if (!this.items || this.items.length === 0) {
                const message = this.isEts2026
                    ? 'Đang tải dữ liệu bài thi ETS 2026...'
                    : 'Ngân hàng Reading chưa tải được. Hãy kiểm tra kết nối rồi mở lại mục luyện đọc.';
                const notice = `<div class="m-4 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-relaxed text-amber-900 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-100"><strong>Chưa có dữ liệu cho phần này.</strong><p class="mt-2">${message}</p></div>`;
                if (this.dom.passageContainer) this.dom.passageContainer.innerHTML = notice;
                if (this.dom.questionsContainer) this.dom.questionsContainer.innerHTML = notice;
                if (this.dom.navRangeLabel) this.dom.navRangeLabel.textContent = 'Không có câu hỏi';
                if (this.dom.prevBtn) this.dom.prevBtn.disabled = true;
                if (this.dom.nextBtn) this.dom.nextBtn.disabled = true;
                return;
            }

            const currentItem = this.items[this.currentIndex];
            const activePart = currentItem._renderPart || currentItem.part || this.part;
            if ((this.isThpt || this.isFullRc) && this.dom.btnEvidence) {
                if (activePart === 5) this.dom.btnEvidence.classList.add('hidden');
                else this.dom.btnEvidence.classList.remove('hidden');
            }
            if (this.isThpt && activePart !== this.part) {
                this.part = activePart;
            }
            this.updateNavRange(currentItem);

            if (activePart === 5) {
                this.renderPart5(currentItem);
            } else if (activePart === 6) {
                this.renderPart6(currentItem);
            } else if (activePart === 7) {
                this.renderPart7(currentItem);
            }
        }

        // -------------------------------------------------------------------------
        // 1. RENDER PART 5 (Mô phỏng 100% Ảnh 2)
        // -------------------------------------------------------------------------
        renderPart5(item) {
            // Instruction
            if (this.dom.instruction) {
                this.dom.instruction.textContent = 'Select the best answer to complete the sentence.';
            }

            // Left panel: Context & Translation (Bilingual)
            let leftHtml = '';
            if (this.showBilingual && item.translation_vi) {
                leftHtml = `
                    <div class="bg-blue-50/80 dark:bg-slate-900 rounded-2xl p-5 border border-blue-200 dark:border-slate-800 space-y-3 shadow-xs">
                        <div class="flex items-center gap-2 text-blue-700 dark:text-sky-400 font-extrabold text-xs uppercase tracking-wider">
                            <i class="fa-solid fa-language text-sm"></i>
                            <span>Dịch câu tiếng Việt (Song ngữ)</span>
                        </div>
                        <p class="text-sm font-semibold text-slate-800 dark:text-slate-100 leading-relaxed">
                            "${item.translation_vi}"
                        </p>
                    </div>
                `;
            } else {
                leftHtml = `
                    <div class="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 space-y-4 shadow-xs">
                        <div class="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-extrabold text-xs uppercase tracking-wider">
                            <i class="fa-solid fa-lightbulb text-sm"></i>
                            <span>${this.isThpt ? 'Hướng dẫn làm câu đơn THPT' : 'Hướng dẫn làm bài Part 5'}</span>
                        </div>
                        <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                            Đọc kỹ câu hỏi, xác định vị trí chỗ trống đứng trước hoặc sau từ loại gì để chọn phương án chính xác nhất.
                        </p>
                        <div class="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs text-slate-500 dark:text-slate-400 space-y-1.5">
                            <div class="font-bold text-slate-700 dark:text-slate-200">💡 Mẹo làm bài nhanh:</div>
                            <div>• Nhìn 4 đáp án trước để nhận biết dạng câu: Từ loại, Chia thì hay Giới từ.</div>
                            <div>• Bấm nút <strong>✨ Song ngữ</strong> trên thanh công cụ để xem bản dịch tiếng Việt tức thì.</div>
                            <div>• Bấm nút <strong>💡 Giải thích</strong> để xem phân tích ngữ pháp chuyên sâu.</div>
                        </div>
                    </div>
                `;
            }

            // Vocabulary tags if any
            if (item.vocab && item.vocab.length > 0) {
                leftHtml += `
                    <div class="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 space-y-2.5 shadow-xs">
                        <div class="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                            <i class="fa-solid fa-book text-indigo-500"></i>
                            <span>Từ vựng trọng tâm trong câu</span>
                        </div>
                        <div class="flex flex-wrap gap-1.5">
                            ${item.vocab.map(v => `
                                <span class="px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-slate-800 border border-indigo-100 dark:border-slate-700 text-indigo-900 dark:text-indigo-200 text-xs font-semibold">
                                    <strong>${v.word}</strong> <span class="text-slate-400 text-[10.5px]">(${v.pos})</span>: ${v.meaning}
                                </span>
                            `).join('')}
                        </div>
                    </div>
                `;
            }

            if (this.dom.passageContainer) {
                this.dom.passageContainer.innerHTML = leftHtml;
            }

            // Right panel: Question Card
            const qId = item.id || `q_${item.qNum || this.currentIndex}`;
            const selectedOpt = this.userAnswers[qId];
            const isAnswered = selectedOpt !== undefined;
            const isCorrect = isAnswered && selectedOpt === item.ans;

            let questionText = item.q || '';
            // Chuẩn hóa định dạng số câu
            if (!/^\d+\./.test(questionText) && item.qNum) {
                questionText = `${item.qNum}. ${questionText}`;
            }

            let rightHtml = `
                <div class="bg-white dark:bg-slate-900 rounded-2xl p-5 sm:p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5 pb-[calc(env(safe-area-inset-bottom,0px)+80px)] sm:pb-6">
                    ${this.strategyTip ? `<div class="rm-strategy-banner"><strong>🎯 Chiến thuật 60 giây:</strong> ${this.strategyTip}</div>` : ''}
                    <!-- Question Text -->
                    <div class="text-sm sm:text-[15.5px] font-bold text-slate-900 dark:text-white leading-relaxed">
                        ${questionText}
                    </div>

                    <!-- Options (A, B, C, D) with Radio Circles -->
                    <div class="space-y-2.5">
                        ${(item.options || []).map((optText, optIdx) => {
                            const isChosen = selectedOpt === optIdx;
                            const isThisCorrect = optIdx === item.ans;
                            
                            let optClass = 'border-slate-200 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-500 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200';
                            let circleClass = 'border-slate-300 dark:border-slate-700 bg-transparent';
                            let circleInner = '';

                            if (isChosen) {
                                optClass = 'border-blue-600 bg-blue-50/70 dark:bg-blue-950/40 text-blue-950 dark:text-blue-100 font-bold';
                                circleClass = 'border-blue-600 bg-blue-600';
                                circleInner = '<div class="w-2 h-2 rounded-full bg-white"></div>';
                            }

                            // Nếu đang bật Giải thích và đã chọn
                            if (this.showExplanation && isAnswered) {
                                if (isThisCorrect) {
                                    optClass = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-950 dark:text-emerald-100 font-bold';
                                    circleClass = 'border-emerald-500 bg-emerald-500';
                                    circleInner = '<i class="fa-solid fa-check text-white text-[9px]"></i>';
                                } else if (isChosen) {
                                    optClass = 'border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-950 dark:text-rose-100 font-bold';
                                    circleClass = 'border-rose-500 bg-rose-500';
                                    circleInner = '<i class="fa-solid fa-xmark text-white text-[9px]"></i>';
                                }
                            }

                            return `
                                <div onclick="ToeicReadingWorkstation.selectOption('${qId}', ${optIdx}, ${item.qNum || this.currentIndex + 1})" 
                                     class="p-3.5 sm:p-4 rounded-xl border-2 flex items-center gap-3.5 transition cursor-pointer select-none ${optClass}">
                                    <div class="w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition ${circleClass}">
                                        ${circleInner}
                                    </div>
                                    <div class="text-xs sm:text-sm font-semibold tracking-wide">
                                        ${optText}
                                    </div>
                                </div>
                            `;
                        }).join('')}
                    </div>

                    <!-- Explanation Box -->
                    ${(this.showExplanation && isAnswered) ? `
                        <div class="p-4 sm:p-5 rounded-2xl bg-amber-50/70 dark:bg-slate-800/90 border border-amber-200 dark:border-slate-700 space-y-2.5 animate-fadeIn">
                            <div class="flex items-center justify-between gap-2 flex-wrap">
                                <span class="px-2.5 py-0.5 rounded-full ${isCorrect ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'} text-[11px] font-black uppercase tracking-wider">
                                    ${isCorrect ? '✓ Đáp án đúng: ' + (item.ansLetter || ['A','B','C','D'][item.ans]) : '✗ Chưa chính xác (Đáp án đúng: ' + (item.ansLetter || ['A','B','C','D'][item.ans]) + ')'}
                                </span>
                                ${!isCorrect ? `
                                    <button onclick="window.askAiWhyWrong && window.askAiWhyWrong({
                                        question: '${(item.question_en || item.question || item.q || '').replace(/'/g, "\\'")}',
                                        userAnswer: '${(item.options && item.options[selectedOpt] ? item.options[selectedOpt] : String(selectedOpt)).replace(/'/g, "\\'")}',
                                        correctAnswer: '${(item.ansLetter || ['A','B','C','D'][item.ans] || '').replace(/'/g, "\\'")}',
                                        part: 5,
                                        trapCategory: '${item.trap_type || item.trapCategory || 'TRAP-09'}'
                                    })" class="px-3 py-1 rounded-xl bg-purple-600/20 hover:bg-purple-600 text-purple-700 hover:text-white dark:text-purple-300 dark:hover:text-white border border-purple-400/40 text-[11px] font-black flex items-center gap-1.5 transition cursor-pointer">
                                        <i class="fa-solid fa-wand-magic-sparkles text-[10px]"></i>
                                        <span>💡 Vì sao em sai?</span>
                                    </button>
                                ` : ''}
                            </div>
                            <div class="text-xs sm:text-[13px] text-slate-700 dark:text-slate-200 leading-relaxed whitespace-pre-line font-medium">
                                ${item.explanation_vi || 'Đáp án đúng theo cấu trúc ngữ pháp chuẩn TOEIC ETS.'}
                            </div>
                        </div>
                    ` : ''}
                </div>
            `;

            if (this.dom.questionsContainer) {
                this.dom.questionsContainer.innerHTML = rightHtml;
            }
        }

        getSafePart6Passage(set) {
            // The legacy Ets2026Database fallback flattens items and stores test as a number.
            // Inspect each metadata field independently so a numeric test value cannot mask ETS identity.
            const isEts2026Source =
                /^ETS\s*2026/i.test(String(set.test || '')) ||
                /^ETS\s*2026/i.test(String(set.topic || '')) ||
                /^ets26_/i.test(String(set.setId || '')) ||
                /^ets26_/i.test(String(set.id || ''));
            if (!isEts2026Source) {
                return {
                    text: String(set.passageText || set.passage || ''),
                    isEts2026Source: false,
                    isAvailable: Boolean(set.passageText || set.passage)
                };
            }

            // The raw ETS KEY field mixes source passage, answer notes and the next group.
            // Use only a clean, range-scoped Vietnamese translation from passage_vi.
            const rawTranslation = String(set.passage_vi || '')
                .replace(/^\s*\(Dịch\)\s*/i, '')
                .trim();
            const plainText = rawTranslation
                .replace(/<br\s*\/?\s*>/gi, '\n')
                .replace(/<\/p>/gi, '\n')
                .replace(/<[^>]*>/g, ' ')
                .replace(/&nbsp;/gi, ' ')
                .replace(/&amp;/gi, '&')
                .replace(/&quot;/gi, '"')
                .replace(/&#39;/gi, "'")
                // Remove OCR/PDF page furniture without altering passage wording.
                .replace(/^\s*ETS\s*20(?:2|3)6\s+READING\s+TEST(?:\s+\d+)?\s*$/gim, '')
                .replace(/^\s*\d{1,3}\s*$/gm, '')
                .replace(/[ \t]+/g, ' ')
                .replace(/\n\s*/g, '\n')
                .replace(/\n{2,}/g, '\n')
                .trim();

            const dirtyPatterns = [
                /\u0111\u00e1p \u00e1n\s*[:：]/i,
                /ch\u1ecdn\s+(?:\([A-D]\)|[A-D](?=\s*(?:[.,;:!?]|$)))/i,
                /gi\u1ea3i th\u00edch\s*[:：]/i,
                /correct answer|answer key|explanation:/i,
                /questions?\s*1[3-4]\d\s*[-–]\s*1[3-4]\d/i,
                /\b(?:Question|C\u00e2u)\s*1[3-4]\d\b/i,
                /(?:^|\n)\s*(?:[○●◦▪•]\s*)?(?:\([A-D]\)|[A-D][.)])\s+\S/im,
                /(?:^|\n)\s*(?:Chọn|Đáp án|Correct)\s*\(?[A-D]\)?\b/im,
                /\b(?:What|Which|Who|Where|When|Why|How)\b[^?]{0,140}\?/i
            ];
            const looksDirty = dirtyPatterns.some(pattern => pattern.test(plainText));
            const isAvailable = plainText.length >= 120 && !looksDirty;

            const escapeHtml = value => String(value || '')
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;')
                .replace(/'/g, '&#39;')
                .replace(/\n/g, '<br>');

            return {
                text: isAvailable
                    ? escapeHtml(plainText)
                    : 'Bài đọc Part 6 này chưa có bản dịch nguồn sạch. Hệ thống đã ẩn nội dung có thể lẫn câu hỏi, đáp án hoặc phần giải thích; cần bổ sung bản đề gốc để khôi phục.',
                isEts2026Source: true,
                isAvailable
            };
        }

        // -------------------------------------------------------------------------
        // 2. RENDER PART 6 (Mô phỏng 100% Ảnh 3)
        // -------------------------------------------------------------------------
        renderPart6(set) {
            if (this.dom.instruction) {
                this.dom.instruction.textContent = 'Select the best answer to complete the text.';
            }

            // Left panel: Passage with Blanks
            const safePassage = this.getSafePart6Passage(set);
            const isEts2026Source = safePassage.isEts2026Source;
            let passageRaw = safePassage.text;
            const normalizedBasePassage = passageRaw.replace(/\s+/g, ' ').trim();
            const normalizedTranslation = String(set.passage_vi || '').replace(/^\s*\(Dịch\)\s*/i, '').replace(/\s+/g, ' ').trim();
            const translationLooksContaminated = /(?:Correct answer|Answer key)/i.test(normalizedTranslation);
            const showSeparateTranslation = this.showBilingual && normalizedTranslation &&
                !translationLooksContaminated && normalizedTranslation !== normalizedBasePassage &&
                !isEts2026Source;
            // Định dạng các chỗ trống ____[131] hoặc ____[1] thành span có viền đẹp
            let formattedPassage = passageRaw.replace(/____\[?(\d{1,3})\]?/g, (m, qn) => {
                const isFocused = this.activeBlankFocus === qn;
                return `
                    <span id="blank_${qn}" onclick="ToeicReadingWorkstation.focusQuestion(${qn})" 
                          class="inline-flex items-center justify-center px-2 py-0.5 mx-1 rounded-md text-xs font-black transition cursor-pointer ${isFocused ? 'bg-amber-400 text-slate-900 ring-2 ring-amber-500 shadow-sm' : 'bg-blue-100 dark:bg-slate-700 text-blue-800 dark:text-sky-300 border border-blue-300 dark:border-slate-600 hover:bg-amber-200'}">
                        ____[${qn}]
                    </span>
                `;
            });

            let leftHtml = `
                <div class="bg-white dark:bg-slate-900 rounded-2xl p-5 sm:p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
                    ${set.passageTitle ? `
                        <h2 class="text-sm sm:text-base font-black text-slate-900 dark:text-white text-center border-b border-slate-100 dark:border-slate-800 pb-3">
                            ${set.passageTitle}
                        </h2>
                    ` : ''}
                    ${isEts2026Source ? `
                        <div class="text-[11px] leading-relaxed ${safePassage.isAvailable ? 'text-blue-700 dark:text-sky-300 bg-blue-50 dark:bg-blue-950/30 border-blue-200 dark:border-blue-900' : 'text-amber-800 dark:text-amber-200 bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-900'} border rounded-lg px-3 py-2">
                            <strong>${safePassage.isAvailable ? 'Bản dịch tiếng Việt từ tệp nguồn.' : 'Chưa có bài đọc an toàn cho nhóm câu này.'}</strong>
                            ${safePassage.isAvailable ? 'Tệp nguồn hiện không cung cấp đầy đủ văn bản tiếng Anh gốc.' : 'Nội dung lẫn đáp án hoặc giải thích đã được ẩn để tránh làm sai học liệu.'}
                        </div>
                    ` : ''}
                    <div class="text-xs sm:text-[14px] text-slate-800 dark:text-slate-200 leading-loose whitespace-pre-line font-serif sm:font-sans">
                        ${formattedPassage}
                    </div>

                    ${(showSeparateTranslation) ? `
                        <div class="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2">
                            <div class="flex items-center gap-1.5 text-blue-600 dark:text-sky-400 font-bold text-xs uppercase">
                                <i class="fa-solid fa-language"></i>
                                <span>Bản dịch tiếng Việt (Song ngữ)</span>
                            </div>
                            <div class="text-xs sm:text-[13px] text-slate-600 dark:text-slate-400 leading-relaxed whitespace-pre-line bg-slate-50 dark:bg-slate-800/60 p-4 rounded-xl">
                                ${set.passage_vi}
                            </div>
                        </div>
                    ` : ''}
                </div>
            `;

            if (this.dom.passageContainer) {
                this.dom.passageContainer.innerHTML = leftHtml;
            }

            // Right panel: Stack of 4 questions (Q131..Q134)
            const questions = set.questions || [];
            let rightHtml = `
                <div class="space-y-5">
                    ${questions.map((qItem) => {
                        const qId = qItem.id || `p6_q_${qItem.qNum}`;
                        const selectedOpt = this.userAnswers[qId];
                        const isAnswered = selectedOpt !== undefined;
                        const isCorrect = isAnswered && selectedOpt === qItem.ans;

                        return `
                            <div id="qcard_${qItem.qNum}" class="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 transition">
                                <div class="text-sm font-extrabold text-slate-900 dark:text-white flex items-center justify-between">
                                    <span>${qItem.qNum}.</span>
                                    ${(this.showExplanation && isAnswered) ? `
                                        <span class="px-2 py-0.5 rounded-full ${isCorrect ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'} text-[10px] font-black">
                                            ${isCorrect ? '✓ Đúng' : '✗ Sai'}
                                        </span>
                                    ` : ''}
                                </div>

                                <div class="space-y-2">
                                    ${(qItem.options || []).map((optText, optIdx) => {
                                        const isChosen = selectedOpt === optIdx;
                                        const isThisCorrect = optIdx === qItem.ans;

                                        let optClass = 'border-slate-200 dark:border-slate-800 hover:border-blue-400 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200';
                                        let circleClass = 'border-slate-300 dark:border-slate-700 bg-transparent';
                                        let circleInner = '';

                                        if (isChosen) {
                                            optClass = 'border-blue-600 bg-blue-50/70 dark:bg-blue-950/40 text-blue-950 dark:text-blue-100 font-bold';
                                            circleClass = 'border-blue-600 bg-blue-600';
                                            circleInner = '<div class="w-2 h-2 rounded-full bg-white"></div>';
                                        }

                                        if (this.showExplanation && isAnswered) {
                                            if (isThisCorrect) {
                                                optClass = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-950 dark:text-emerald-100 font-bold';
                                                circleClass = 'border-emerald-500 bg-emerald-500';
                                                circleInner = '<i class="fa-solid fa-check text-white text-[9px]"></i>';
                                            } else if (isChosen) {
                                                optClass = 'border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-950 dark:text-rose-100 font-bold';
                                                circleClass = 'border-rose-500 bg-rose-500';
                                                circleInner = '<i class="fa-solid fa-xmark text-white text-[9px]"></i>';
                                            }
                                        }

                                        return `
                                            <div onclick="ToeicReadingWorkstation.selectOption('${qId}', ${optIdx}, ${qItem.qNum})" 
                                                 class="p-3 sm:p-3.5 rounded-xl border flex items-center gap-3 transition cursor-pointer select-none ${optClass}">
                                                <div class="w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${circleClass}">
                                                    ${circleInner}
                                                </div>
                                                <div class="text-xs sm:text-[13px] font-semibold">
                                                    ${optText}
                                                </div>
                                            </div>
                                        `;
                                    }).join('')}
                                </div>

                                ${(this.showExplanation && isAnswered && qItem.explanation_vi) ? `
                                    <div class="p-3.5 rounded-xl bg-amber-50/70 dark:bg-slate-800/90 border border-amber-200 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-200 whitespace-pre-line leading-relaxed space-y-2">
                                        <div class="flex items-center justify-between gap-2 flex-wrap">
                                            <strong>Giải thích câu ${qItem.qNum}:</strong>
                                            ${!isCorrect ? `
                                                <button onclick="window.askAiWhyWrong && window.askAiWhyWrong({
                                                    question: 'Part 6 câu ${qItem.qNum}: Chỗ trống ____[${qItem.qNum}]',
                                                    userAnswer: '${(qItem.options && qItem.options[selectedOpt] ? qItem.options[selectedOpt] : String(selectedOpt)).replace(/'/g, "\\'")}',
                                                    correctAnswer: '${(qItem.options && qItem.options[qItem.ans] ? qItem.options[qItem.ans] : ['A','B','C','D'][qItem.ans] || '').replace(/'/g, "\\'")}',
                                                    part: 6,
                                                    trapCategory: 'TRAP-11'
                                                })" class="px-2.5 py-1 rounded-lg bg-purple-600/20 hover:bg-purple-600 text-purple-700 hover:text-white dark:text-purple-300 dark:hover:text-white border border-purple-400/40 text-[10.5px] font-bold flex items-center gap-1 transition cursor-pointer">
                                                    <span>💡 Vì sao em sai?</span>
                                                </button>
                                            ` : ''}
                                        </div>
                                        <div>${qItem.explanation_vi}</div>
                                    </div>
                                ` : ''}
                            </div>
                        `;
                    }).join('')}
                </div>
            `;

            if (this.dom.questionsContainer) {
                this.dom.questionsContainer.innerHTML = rightHtml;
            }
        }

        // ETS 2026 KEY PDFs contain Vietnamese source passages mixed with question/answer pages.
        // Extract only a range-matched passage; never fall back to a contaminated answer dump.
        getSafePart7Passage(set) {
            // Also recognize flattened legacy fallback items (numeric test + ETS topic/ID).
            const isEts2026 =
                /^ETS\s*2026/i.test(String(set.test || '')) ||
                /^ETS\s*2026/i.test(String(set.topic || '')) ||
                /^ets26_/i.test(String(set.setId || '')) ||
                /^ets26_/i.test(String(set.id || ''));
            if (!isEts2026) {
                return {
                    html: set.passageContent || set.passage || '',
                    isTranslatedSource: false,
                    isAvailable: Boolean(set.passageContent || set.passage),
                    showTranslation: Boolean(set.passage_vi)
                };
            }

            const questions = Array.isArray(set.questions) ? set.questions : [];
            const firstQuestion = questions[0] || {};
            const rangeMatch = String(set.qRange || '').match(/(\d{3})\s*[-–]\s*(\d{3})/);
            const startQuestion = rangeMatch ? Number(rangeMatch[1]) : Number(firstQuestion.qNum || 0);
            const endQuestion = rangeMatch ? Number(rangeMatch[2]) : startQuestion;
            const qText = String(firstQuestion.q || '').replace(/^\s*[A-D]\s+/i, '').trim();
            const hasQuestionContext = !!(rangeMatch && firstQuestion.q && firstQuestion.qNum !== undefined &&
                Number(firstQuestion.qNum) >= Number(rangeMatch[1]) && Number(firstQuestion.qNum) <= Number(rangeMatch[2]));
            if (!hasQuestionContext) {
                return {
                    html: '<div class="rounded-xl border border-amber-200 bg-amber-50 dark:bg-amber-950/30 dark:border-amber-900 p-4 text-xs leading-relaxed text-amber-900 dark:text-amber-100">Văn bản bài đọc của nhóm câu này chưa có mã nhóm và câu hỏi đối chiếu. Hệ thống tạm ẩn để tránh gắn nhầm passage sang nhóm khác.</div>',
                    isTranslatedSource: true,
                    isAvailable: false,
                    showTranslation: false
                };
            }

            const stripHtml = value => String(value || '')
                .replace(/<br\s*\/?\s*>/gi, '\n')
                .replace(/<\/p>/gi, '\n')
                .replace(/<[^>]*>/g, ' ')
                .replace(/&nbsp;/gi, ' ')
                .replace(/&amp;/gi, '&')
                .replace(/&quot;/gi, '"')
                .replace(/&#39;/gi, "'")
                .replace(/&lt;/gi, '<')
                .replace(/&gt;/gi, '>')
                // Remove OCR/PDF page furniture before collapsing whitespace.
                .replace(/^\s*ETS\s*20(?:2|3)6\s+READING\s+TEST(?:\s+\d+)?\s*$/gim, '')
                .replace(/^\s*\d{1,3}\s*$/gm, '')
                .replace(/\s+/g, ' ')
                .trim();
            const escapeHtml = value => String(value || '')
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;')
                .replace(/'/g, '&#39;')
                .replace(/\n/g, '<br>');
            const normalize = value => String(value || '').replace(/\s+/g, ' ').trim().toLowerCase();
            const hasAnswerLeak = value => {
                const text = String(value || '');
                return /(?:đáp án\s*[:：]|chọn\s+(?:\([a-d]\)|[a-d](?=\s*(?:[.,;:!?]|$)))|giải thích\s*[:：]|correct answer|answer key|explanation:|đáp án đúng)/i.test(text) ||
                    /(?:^|\s)(?:[○●◦▪•]\s*)?(?:\([A-D]\)|[A-D][.)])\s+\S/i.test(text) ||
                    /(?:^|\s)\d{3}\.?(?:\s+)(?:What|Which|Who|Where|When|Why|How|At|According|In)\b[^?\n]{0,180}\?/i.test(text);
            };

            const promptIndex = value => {
                if (!qText) return -1;
                const original = String(value || '');
                const needle = normalize(qText);
                let normalized = '';
                const originalPositions = [];
                for (let i = 0; i < original.length; i++) {
                    const character = original[i];
                    if (/\s/.test(character)) {
                        if (normalized && normalized[normalized.length - 1] !== ' ') {
                            normalized += ' ';
                            originalPositions.push(i);
                        }
                    } else {
                        normalized += character.toLowerCase();
                        originalPositions.push(i);
                    }
                }
                const index = normalized.trimEnd().indexOf(needle);
                return index >= 0 ? (originalPositions[index] ?? -1) : -1;
            };

            const sources = [
                set.passageContent,
                ...questions.map(question => question && question.passage)
            ].filter((value, index, all) => typeof value === 'string' && value.trim() && all.indexOf(value) === index)
                .sort((a, b) => b.length - a.length);

            // 1) Highest confidence: the source explicitly labels the exact question range.
            if (startQuestion && endQuestion) {
                const exactHeaderPattern = new RegExp('^questions?\\s*' + startQuestion + '\\s*[-–]\\s*' + endQuestion + '(?:\\s|$)', 'i');
                const firstQuestionHeaderPattern = new RegExp('^questions?\\s*' + startQuestion + '\\s*[-–]\\s*\\d{3}(?:\\s|$)', 'i');
                for (const source of sources) {
                    const rawBlocks = [...source.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)].map(match => match[1]);
                    const blocks = (rawBlocks.length ? rawBlocks : [source]).map(stripHtml).filter(Boolean);
                    const exactHeaderIndex = blocks.findIndex(block => exactHeaderPattern.test(normalize(block)));
                    const headerIndex = exactHeaderIndex >= 0
                        ? exactHeaderIndex
                        : blocks.findIndex(block => firstQuestionHeaderPattern.test(normalize(block)));
                    if (headerIndex < 0) continue;

                    const collected = [];
                    let stoppedAtQuestion = false;
                    for (let i = headerIndex; i < Math.min(blocks.length, headerIndex + 12); i++) {
                        let chunk = blocks[i];
                        if (i === headerIndex) {
                            const match = /^Questions?\s*\d{3}\s*[-–]\s*\d{3}/i.exec(chunk);
                            chunk = match ? chunk.slice(match.index + match[0].length) : chunk;
                            chunk = chunk.replace(/^\s*\d{1,3}(?=\s*(?:[-—–]{2,}|$))/, '');
                            chunk = chunk.replace(/^\s*[-—–]{2,}\s*/, '');
                            chunk = chunk.replace(/^\s*[:：.-]\s*/, '');
                        } else if (/Questions?\s*\d{3}\s*[-–]\s*\d{3}/i.test(chunk)) {
                            break;
                        }

                        const questionIndex = promptIndex(chunk);
                        if (questionIndex >= 0) {
                            chunk = chunk.slice(0, questionIndex);
                            stoppedAtQuestion = true;
                        }
                        if (chunk.trim()) collected.push(chunk.trim());
                        if (stoppedAtQuestion) break;
                    }

                    const passageText = collected.join(' ').replace(/\s+/g, ' ').trim();
                    if (passageText.length >= 70 && !hasAnswerLeak(passageText) &&
                        !/SINGLE PASSAGE NOTICE|SINGLE PASSAGE MEMO|tham khảo chi tiết câu hỏi/i.test(passageText)) {
                        return {
                            html: escapeHtml(passageText),
                            isTranslatedSource: true,
                            isAvailable: true,
                            showTranslation: false
                        };
                    }
                }
            }

            // 2) Conversation transcripts sometimes start mid-page without a range heading.
            for (const source of sources) {
                const text = stripHtml(source);
                const speakerStart = text.search(/(?:^|\s)[A-ZÀ-Ỹ][A-Za-zÀ-ỹ'’-]+(?:\s+[A-ZÀ-Ỹ][A-Za-zÀ-ỹ'’-]+){1,3}\s*\(\s*\d{1,2}:\d{2}\s*(?:A\.?M\.?|P\.?M\.?|SÁNG|CHIỀU)\s*\)/i);
                if (speakerStart < 0) continue;
                const bodyStart = text.slice(speakerStart).search(/[A-ZÀ-Ỹ][A-Za-zÀ-ỹ'’-]+(?:\s+[A-ZÀ-Ỹ][A-Za-zÀ-ỹ'’-]+){1,3}\s*\(/);
                const start = bodyStart >= 0 ? speakerStart + bodyStart : speakerStart;
                const body = text.slice(start);
                const questionIndex = promptIndex(body);
                if (questionIndex <= 0) continue;
                const passageText = body.slice(0, questionIndex).replace(/\s+/g, ' ').trim();
                if (passageText.length >= 100 && !hasAnswerLeak(passageText)) {
                    return {
                        html: escapeHtml(passageText),
                        isTranslatedSource: true,
                        isAvailable: true,
                        showTranslation: false
                    };
                }
            }

            // 3) Accept only short, self-contained translated documents with no answer/question material.
            for (const source of sources) {
                let text = stripHtml(source);
                text = text.replace(/^Thông Báo\s*\/\s*Tài Liệu Đọc\s*Part 7[^\n]*ETS 2026\s*/i, '').trim();
                if (text.length < 100 || text.length > 1800 || /^Dịch\s*:/i.test(text) ||
                    /\bDịch\s*:/i.test(text) || /\[\d{3}\]/.test(text) ||
                    /SINGLE PASSAGE NOTICE|SINGLE PASSAGE MEMO|tham khảo chi tiết câu hỏi/i.test(text) ||
                    hasAnswerLeak(text) || promptIndex(text) >= 0 ||
                    /\b(?:Question|Câu)\s*1[3-4]\d\b/i.test(text) ||
                    /\b(?:What|Which|Who|Where|When|Why|How)\b[^?]{0,120}\?/i.test(text)) continue;
                return {
                    html: escapeHtml(text),
                    isTranslatedSource: true,
                    isAvailable: true,
                    showTranslation: false
                };
            }

            return {
                html: '<div class="rounded-xl border border-amber-200 bg-amber-50 dark:bg-amber-950/30 dark:border-amber-900 p-4 text-xs leading-relaxed text-amber-900 dark:text-amber-100">Văn bản bài đọc của nhóm câu này chưa có bản nguồn sạch. Hệ thống tạm ẩn nội dung có thể lẫn đáp án hoặc thuộc nhóm câu khác; cần bổ sung/đối chiếu PDF gốc trước khi mở lại.</div>',
                isTranslatedSource: true,
                isAvailable: false,
                showTranslation: false
            };
        }

        // -------------------------------------------------------------------------
        // 3. RENDER PART 7 (Mô phỏng 100% Ảnh 4)
        // -------------------------------------------------------------------------
        renderPart7(set) {
            const qRangeStr = set.qRange || (set.questions && set.questions.length ? `${set.questions[0].qNum}-${set.questions[set.questions.length-1].qNum}` : '147-148');
            const docTypeStr = set.docType ? `the following ${set.docType.toLowerCase()}` : 'the following document';

            if (this.dom.instruction) {
                this.dom.instruction.textContent = set.instruction || `Questions ${qRangeStr} refer to ${docTypeStr}.`;
            }

            // Evidence highlighting only runs on the validated passage, never on the raw answer-key dump.
            const safePassage = this.getSafePart7Passage(set);
            let passageHtml = safePassage.html;
            let evidenceCount = 0;
            if (this.showEvidence && set.evidence) {
                Object.keys(set.evidence).forEach(qNum => {
                    const clue = set.evidence[qNum];
                    if (clue && passageHtml.includes(clue)) {
                        evidenceCount++;
                        passageHtml = passageHtml.replace(clue, `<mark class="bg-amber-200 dark:bg-amber-900/70 text-slate-900 dark:text-amber-100 px-1 py-0.5 rounded font-semibold border-b-2 border-amber-500" title="Dẫn chứng câu ${qNum}">${clue} <span class="text-[10px] bg-amber-600 text-white px-1 rounded ml-1 font-bold">[Q.${qNum}]</span></mark>`);
                    }
                });
            }
            const answeredQs = (set.questions || []).filter(qItem => {
                const qId = qItem.id || `p7_q_${qItem.qNum}`;
                return this.userAnswers[qId] !== undefined;
            });
            if (evidenceCount === 0 && answeredQs.length > 0 && passageHtml && !safePassage.isTranslatedSource) {
                const stopWords = new Set(['about','after','before','could','would','should','which','their','there','these','those','where','while','other','because','between','through','during','under','above','below','following','according','passage','article','author','people','company']);
                const evTokens = new Set();
                answeredQs.forEach(qItem => {
                    const ansText = (qItem.options && qItem.options[qItem.ans]) ? String(qItem.options[qItem.ans]) : '';
                    const expText = String(qItem.explanation_vi || '');
                    [ansText, expText].forEach(src => {
                        (src.match(/[a-zA-Z]{4,}/g) || []).forEach(w => {
                            const lw = w.toLowerCase();
                            if (!stopWords.has(lw)) evTokens.add(lw);
                        });
                    });
                });
                if (evTokens.size > 0) {
                    const tokenList = Array.from(evTokens);
                    passageHtml = passageHtml.split(/(<[^>]+>)/g).map(seg => {
                        if (!seg || seg.startsWith('<')) return seg;
                        return seg.split(/(?<=[.!?])\s+/).map(sent => {
                            const ls = sent.toLowerCase();
                            const hits = tokenList.filter(t => ls.includes(t));
                            if (hits.length >= 2 || (hits.length === 1 && hits[0].length >= 7)) {
                                evidenceCount++;
                                return `<mark class="bg-amber-100/90 dark:bg-amber-900/40 text-slate-900 dark:text-amber-100 px-1 rounded border-b-2 border-amber-400" title="Câu chứa từ khóa dẫn chứng">${sent}</mark>`;
                            }
                            return sent;
                        }).join(' ');
                    }).join('');
                }
            }

            let leftHtml = `
                <div class="bg-white dark:bg-slate-900 rounded-2xl p-5 sm:p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
                    ${set.passageTitle ? `
                        <div class="text-center border-b border-slate-100 dark:border-slate-800 pb-3">
                            <h2 class="text-sm sm:text-base font-black text-slate-900 dark:text-white uppercase tracking-wide">
                                ${set.passageTitle.replace(/\n/g, '<br>')}
                            </h2>
                        </div>
                    ` : ''}

                    ${safePassage.isTranslatedSource ? `
                        <div class="text-[11px] leading-relaxed text-blue-700 dark:text-sky-300 bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900 rounded-lg px-3 py-2">
                            <strong>Bản dịch tiếng Việt đã được tách khỏi phần câu hỏi/đáp án.</strong> Tệp nguồn hiện không cung cấp đầy đủ văn bản tiếng Anh gốc.
                        </div>
                    ` : ''}

                    <div class="text-xs sm:text-[14px] text-slate-800 dark:text-slate-200 leading-relaxed font-sans space-y-3">
                        ${this.strategyTip ? `<div class="rm-strategy-banner"><strong>🎯 Chiến thuật 60 giây:</strong> ${this.strategyTip}</div>` : ''}
                        ${passageHtml}
                    </div>

                    ${(this.showBilingual && safePassage.showTranslation && set.passage_vi) ? `
                        <div class="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2">
                            <div class="flex items-center gap-1.5 text-blue-600 dark:text-sky-400 font-bold text-xs uppercase">
                                <i class="fa-solid fa-language"></i>
                                <span>Bản dịch tiếng Việt (Song ngữ)</span>
                            </div>
                            <div class="text-xs sm:text-[13px] text-slate-600 dark:text-slate-400 leading-relaxed whitespace-pre-line bg-slate-50 dark:bg-slate-800/60 p-4 rounded-xl">
                                ${set.passage_vi}
                            </div>
                        </div>
                    ` : ''}
                </div>
            `;

            if (this.dom.passageContainer) {
                this.dom.passageContainer.innerHTML = leftHtml;
            }

            // Right panel: Question cards for Part 7
            const questions = set.questions || [];
            let rightHtml = `
                <div class="space-y-5">
                    ${questions.map((qItem) => {
                        const qId = qItem.id || `p7_q_${qItem.qNum}`;
                        const selectedOpt = this.userAnswers[qId];
                        const isAnswered = selectedOpt !== undefined;
                        const isCorrect = isAnswered && selectedOpt === qItem.ans;

                        let questionPrompt = qItem.q || '';
                        if (!/^\d+\./.test(questionPrompt)) {
                            questionPrompt = `${qItem.qNum}. ${questionPrompt}`;
                        }

                        return `
                            <div id="qcard_${qItem.qNum}" class="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 transition">
                                <div class="text-sm sm:text-[14.5px] font-bold text-slate-900 dark:text-white leading-relaxed flex items-start justify-between gap-3">
                                    <span class="whitespace-pre-line">${questionPrompt}</span>
                                    ${(this.showExplanation && isAnswered) ? `
                                        <span class="px-2 py-0.5 rounded-full ${isCorrect ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'} text-[10px] font-black shrink-0">
                                            ${isCorrect ? '✓ Đúng' : '✗ Sai'}
                                        </span>
                                    ` : ''}
                                </div>

                                <div class="space-y-2">
                                    ${(qItem.options || []).map((optText, optIdx) => {
                                        const isChosen = selectedOpt === optIdx;
                                        const isThisCorrect = optIdx === qItem.ans;

                                        let optClass = 'border-slate-200 dark:border-slate-800 hover:border-blue-400 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200';
                                        let circleClass = 'border-slate-300 dark:border-slate-700 bg-transparent';
                                        let circleInner = '';

                                        if (isChosen) {
                                            optClass = 'border-blue-600 bg-blue-50/70 dark:bg-blue-950/40 text-blue-950 dark:text-blue-100 font-bold';
                                            circleClass = 'border-blue-600 bg-blue-600';
                                            circleInner = '<div class="w-2 h-2 rounded-full bg-white"></div>';
                                        }

                                        if (this.showExplanation && isAnswered) {
                                            if (isThisCorrect) {
                                                optClass = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-950 dark:text-emerald-100 font-bold';
                                                circleClass = 'border-emerald-500 bg-emerald-500';
                                                circleInner = '<i class="fa-solid fa-check text-white text-[9px]"></i>';
                                            } else if (isChosen) {
                                                optClass = 'border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-950 dark:text-rose-100 font-bold';
                                                circleClass = 'border-rose-500 bg-rose-500';
                                                circleInner = '<i class="fa-solid fa-xmark text-white text-[9px]"></i>';
                                            }
                                        }

                                        return `
                                            <div onclick="ToeicReadingWorkstation.selectOption('${qId}', ${optIdx}, ${qItem.qNum})" 
                                                 class="p-3 sm:p-3.5 rounded-xl border flex items-center gap-3 transition cursor-pointer select-none ${optClass}">
                                                <div class="w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${circleClass}">
                                                    ${circleInner}
                                                </div>
                                                <div class="text-xs sm:text-[13px] font-semibold">
                                                    ${optText}
                                                </div>
                                            </div>
                                        `;
                                    }).join('')}
                                </div>

                                ${(this.showExplanation && isAnswered && qItem.explanation_vi) ? `
                                    <div class="p-3.5 rounded-xl bg-amber-50/70 dark:bg-slate-800/90 border border-amber-200 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-200 whitespace-pre-line leading-relaxed space-y-2">
                                        <div class="flex items-center justify-between gap-2 flex-wrap">
                                            <strong>Giải thích & Dẫn chứng câu ${qItem.qNum}:</strong>
                                            ${!isCorrect ? `
                                                <button onclick="window.askAiWhyWrong && window.askAiWhyWrong({
                                                    question: '${(qItem.q || qItem.question_en || 'Part 7 câu ' + qItem.qNum).replace(/'/g, "\\'")}',
                                                    userAnswer: '${(qItem.options && qItem.options[selectedOpt] ? qItem.options[selectedOpt] : String(selectedOpt)).replace(/'/g, "\\'")}',
                                                    correctAnswer: '${(qItem.options && qItem.options[qItem.ans] ? qItem.options[qItem.ans] : ['A','B','C','D'][qItem.ans] || '').replace(/'/g, "\\'")}',
                                                    part: 7,
                                                    trapCategory: 'TRAP-12'
                                                })" class="px-2.5 py-1 rounded-lg bg-purple-600/20 hover:bg-purple-600 text-purple-700 hover:text-white dark:text-purple-300 dark:hover:text-white border border-purple-400/40 text-[10.5px] font-bold flex items-center gap-1 transition cursor-pointer">
                                                    <span>💡 Vì sao em sai?</span>
                                                </button>
                                            ` : ''}
                                        </div>
                                        <div>${qItem.explanation_vi}</div>
                                    </div>
                                ` : ''}
                            </div>
                        `;
                    }).join('')}
                </div>
            `;

            if (this.dom.questionsContainer) {
                this.dom.questionsContainer.innerHTML = rightHtml;
            }
        }

        // =========================================================================
        // USER ACTIONS & INTERACTIVITY
        // =========================================================================
        selectOption(qId, optIdx, qNum) {
            if (this.isTimeUp) {
                if (typeof showToast === 'function') showToast('⏱ Đã hết giờ làm bài! Hãy bấm Hoàn thành để xem đánh giá tốc độ.');
                return;
            }
            this.userAnswers[qId] = optIdx;

            // Kiểm tra đúng/sai (hỗ trợ cả câu đơn lẫn đoạn văn trong session hỗn hợp 70/30)
            const currentSet = this.items[this.currentIndex];
            let targetItem = null;
            if (currentSet && Array.isArray(currentSet.questions)) {
                targetItem = currentSet.questions.find(q => (q.id || `q_${q.qNum}`) === qId || q.qNum === qNum);
            } else {
                targetItem = currentSet;
            }

            const isCorrect = targetItem && optIdx === targetItem.ans;
            this.answeredState[qId] = { checked: true, isCorrect, selectedIndex: optIdx };

            // Ghi nhận tích lũy vào State chung & Daily Tasks & AuthSyncManager
            if (window.state) {
                window.state.totalAnswers = (window.state.totalAnswers || 0) + 1;
                if (this.part === 5) {
                    window.state.grammarDone = (window.state.grammarDone || 0) + 1;
                    window.state.grammarTotalAnswers = (window.state.grammarTotalAnswers || 0) + 1;
                    if (isCorrect) {
                        window.state.grammarCorrectAnswers = (window.state.grammarCorrectAnswers || 0) + 1;
                    }
                    if (window.DailyTaskManager) {
                        window.DailyTaskManager.recordProgress('grammar', 1);
                    }
                } else {
                    window.state.readDone = (window.state.readDone || 0) + 1;
                    window.state.readTotalAnswers = (window.state.readTotalAnswers || 0) + 1;
                    if (isCorrect) {
                        window.state.readCorrectAnswers = (window.state.readCorrectAnswers || 0) + 1;
                    }
                    if (window.DailyTaskManager) {
                        window.DailyTaskManager.recordProgress('reading', 1);
                    }
                }

                if (isCorrect) {
                    window.state.correctAnswers = (window.state.correctAnswers || 0) + 1;
                    window.state.xp = (window.state.xp || 0) + 5;
                }

                if (typeof updateDashboardMetrics === 'function') updateDashboardMetrics();
                if (window.AuthSyncManager) {
                    window.AuthSyncManager.saveUserData();
                } else if (typeof saveCurrentUserProgressToServer === 'function') {
                    saveCurrentUserProgressToServer();
                }
            }

            if (window.PersonalizedRoadmapEngine && typeof window.PersonalizedRoadmapEngine.recordPillarResult === 'function') {
                const pillarId = this.isThpt
                    ? (window.PersonalizedRoadmapEngine.findThptStep?.(this.roadmapNodeId)?.step?.pillarId || 'thpt-reading8')
                    : window.PersonalizedRoadmapEngine.mapPartToPillarId(this.part, this.currentTopic);
                window.PersonalizedRoadmapEngine.recordPillarResult(pillarId, isCorrect);
            }
            if (!isCorrect && !this.isThpt && targetItem && window.ToeicListeningSRS && typeof window.ToeicListeningSRS.addQuestion === 'function') {
                window.ToeicListeningSRS.addQuestion({
                    id: qId,
                    part: this.part,
                    q: targetItem.q || '',
                    options: targetItem.options || [],
                    ans: targetItem.ans,
                    ansLetter: targetItem.ansLetter,
                    explanation_vi: targetItem.explanation_vi || '',
                    trap_type: `Part ${this.part} Reading`,
                    transcript: targetItem.q || ''
                });
            }

            // Render lại để hiển thị highlight
            this.render();
        }

        focusQuestion(qNum) {
            this.activeBlankFocus = String(qNum);
            const el = document.getElementById(`qcard_${qNum}`);
            if (el) {
                el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                el.classList.add('ring-2', 'ring-blue-500');
                setTimeout(() => el.classList.remove('ring-2', 'ring-blue-500'), 1500);
            }
            this.render();
        }

        toggleBilingual() {
            this.showBilingual = !this.showBilingual;
            this.updateToggleButtonsUI();
            this.render();
        }

        toggleEvidence() {
            this.showEvidence = !this.showEvidence;
            this.updateToggleButtonsUI();
            this.render();
        }

        toggleExplanation() {
            this.showExplanation = !this.showExplanation;
            this.updateToggleButtonsUI();
            this.render();
        }

        updateToggleButtonsUI() {
            if (this.dom.btnBilingual) {
                this.dom.btnBilingual.className = this.showBilingual 
                    ? 'px-2.5 sm:px-3 py-1.5 rounded-lg bg-blue-600 text-white text-[11px] sm:text-xs font-semibold flex items-center gap-1.5 shadow-xs transition'
                    : 'px-2.5 sm:px-3 py-1.5 rounded-lg border border-slate-700 hover:bg-slate-800 text-slate-300 hover:text-white text-[11px] sm:text-xs font-semibold flex items-center gap-1.5 transition';
            }
            if (this.dom.btnEvidence) {
                this.dom.btnEvidence.className = this.showEvidence 
                    ? 'px-2.5 sm:px-3 py-1.5 rounded-lg bg-amber-600 text-white text-[11px] sm:text-xs font-semibold flex items-center gap-1.5 shadow-xs transition'
                    : 'px-2.5 sm:px-3 py-1.5 rounded-lg border border-slate-700 hover:bg-slate-800 text-slate-300 hover:text-white text-[11px] sm:text-xs font-semibold flex items-center gap-1.5 transition';
                if (this.part === 5) this.dom.btnEvidence.classList.add('hidden');
            }
            if (this.dom.btnExplanation) {
                this.dom.btnExplanation.className = this.showExplanation 
                    ? 'px-2.5 sm:px-3 py-1.5 rounded-lg bg-amber-500 text-slate-900 text-[11px] sm:text-xs font-extrabold flex items-center gap-1.5 shadow-xs transition'
                    : 'px-2.5 sm:px-3 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/30 hover:bg-amber-500/20 text-amber-300 text-[11px] sm:text-xs font-semibold flex items-center gap-1.5 transition';
            }
        }

        // =========================================================================
        // NAVIGATION & QUESTION PALETTE
        // =========================================================================
        updateNavRange(item) {
            if (!this.dom.navRangeLabel) return;
            const activePart = item._renderPart || item.part || this.part;

            if (this.isFullRc) {
                let totalQs = 0;
                this.items.forEach(s => totalQs += (s.questions ? s.questions.length : 1));
                const posLabel = activePart === 5
                    ? `Câu ${item.qNum || (this.currentIndex + 1)}`
                    : `Câu ${item.qRange || (this.currentIndex + 1)}`;
                this.dom.navRangeLabel.textContent = `Part ${activePart} · ${posLabel}/${totalQs}`;
                return;
            }

            if (activePart === 5) {
                const total = this.items.length;
                this.dom.navRangeLabel.textContent = `${this.currentIndex + 1}/${total}`;
            } else if (activePart === 6 || activePart === 7) {
                const qRange = item.qRange || (item.questions && item.questions.length ? `${item.questions[0].qNum}-${item.questions[item.questions.length-1].qNum}` : `${this.currentIndex + 1}`);
                let totalQs = 0;
                this.items.forEach(s => totalQs += (s.questions ? s.questions.length : 1));
                this.dom.navRangeLabel.textContent = `${qRange}/${totalQs}`;
            }
        }

        _computePartStats() {
            const stats = {};
            (this.items || []).forEach((it, idx) => {
                const p = Number(it?._renderPart || it?.part || this.part || 5);
                if (!stats[p]) {
                    stats[p] = { part: p, total: 0, correct: 0, wrong: 0 };
                }
                const bucket = stats[p];
                if (Array.isArray(it?.questions) && it.questions.length > 0) {
                    it.questions.forEach(q => {
                        const qId = q?.id || (p === 6 ? `p6_q_${q?.qNum}` : `p7_q_${q?.qNum}`);
                        bucket.total++;
                        if (this.answeredState?.[qId]?.isCorrect) bucket.correct++;
                        else bucket.wrong++;
                    });
                } else {
                    const qId = it?.id || `q_${it?.qNum || idx}`;
                    bucket.total++;
                    if (this.answeredState?.[qId]?.isCorrect) bucket.correct++;
                    else bucket.wrong++;
                }
            });
            return stats;
        }

        _extractOutcomeItems() {
            const wrongItems = [];
            const clearedKeys = [];
            (this.items || []).forEach((it, idx) => {
                const p = Number(it?._renderPart || it?.part || this.part || 5);
                const isSet = Array.isArray(it?.questions) && it.questions.length > 0;
                const qs = isSet ? it.questions : [it];
                let answeredCount = 0;
                let wrongCount = 0;
                qs.forEach(q => {
                    const qId = isSet ? (q?.id || (p === 6 ? `p6_q_${q?.qNum}` : `p7_q_${q?.qNum}`)) : (it?.id || `q_${it?.qNum || idx}`);
                    const st = this.answeredState?.[qId];
                    if (st && st.checked) {
                        answeredCount++;
                        if (!st.isCorrect) wrongCount++;
                    }
                });
                const key = it?.id || `rc_p${p}_${qs[0]?.id || qs[0]?.qNum || idx}`;
                if (wrongCount > 0) {
                    wrongItems.push({ key, part: p, skill: 'RC', item: { ...it, _renderPart: p, part: p } });
                } else if (answeredCount === qs.length && qs.length > 0) {
                    clearedKeys.push(key);
                }
            });
            return { wrongItems, clearedKeys };
        }

        next() {
            if (this.currentIndex < this.items.length - 1) {
                this.currentIndex++;
                this.activeBlankFocus = null;
                this._mobileScrollMem = { passage: 0, questions: 0 };
                this.render();
                if (this.dom.rightCol) this.dom.rightCol.scrollTop = 0;
                if (this.dom.leftCol) this.dom.leftCol.scrollTop = 0;
            } else {
                let correct = 0;
                Object.values(this.answeredState || {}).forEach(st => {
                    if (st && st.checked && st.isCorrect) correct++;
                });
                const sessionTotal = this.items.reduce((s, it) => s + (Array.isArray(it.questions) ? it.questions.length : 1), 0) || this.items.length;
                const elapsedSec = Math.max(1, Math.round((Date.now() - (this.sessionStartAt || Date.now())) / 1000));
                const avgSecPerQ = sessionTotal > 0 ? Math.round(elapsedSec / sessionTotal) : 0;
                const partStats = this.isThpt ? null : this._computePartStats();

                if (this.miniCheckConfig && window.PersonalizedRoadmapEngine) {
                    const cfg = this.miniCheckConfig;
                    if (cfg.pendingPassageCheck && typeof window.PersonalizedRoadmapEngine.continueMiniCheckPassage === 'function') {
                        const nextCfg = { ...cfg, p5Correct: correct, p5Total: sessionTotal, pendingPassageCheck: false };
                        setTimeout(() => {
                            this.close();
                            window.PersonalizedRoadmapEngine.continueMiniCheckPassage(nextCfg);
                        }, 250);
                        return;
                    }
                    if (typeof window.PersonalizedRoadmapEngine.finishMiniCheckTotal === 'function') {
                        setTimeout(() => {
                            this.close();
                            window.PersonalizedRoadmapEngine.finishMiniCheckTotal(cfg, correct, sessionTotal);
                        }, 300);
                        return;
                    }
                }
                if (this.miniCheckStageId && window.PersonalizedRoadmapEngine) {
                    if (correct >= Math.ceil(sessionTotal * 0.75)) {
                        window.PersonalizedRoadmapEngine.passStageCheck(this.miniCheckStageId);
                        setTimeout(() => this.close(), 350);
                    } else if (typeof showToast === 'function') {
                        showToast(`Bạn đạt ${correct}/${sessionTotal} câu (cần ≥ ${Math.ceil(sessionTotal * 0.75)}/${sessionTotal} để vượt Chặng ${this.miniCheckStageId}).`);
                    }
                    return;
                }
                if (!this.isThpt && window.PersonalizedRoadmapEngine) {
                    const { wrongItems, clearedKeys } = this._extractOutcomeItems();
                    const isCefrNode = String(this.roadmapNodeId || '').startsWith('cefr_');
                    if (isCefrNode && typeof window.PersonalizedRoadmapEngine.recordCefrSrsOutcomes === 'function') {
                        const lvlMatch = String(this.roadmapNodeId || '').match(/^cefr_(a1|a2|b1|b2|c1|c2)_/i);
                        const cefrLevel = lvlMatch ? lvlMatch[1].toUpperCase() : 'A1';
                        const cefrWrong = (wrongItems || []).map(w => {
                            const it = w.item || {};
                            const firstQ = Array.isArray(it.questions) && it.questions.length ? it.questions[0] : it;
                            return {
                                key: w.key,
                                level: cefrLevel,
                                skill: 'reading',
                                stem: firstQ.q || it.q || 'CEFR Reading',
                                passage: it.passage || it.text || '',
                                options: firstQ.options || it.options || [],
                                answerIndex: typeof firstQ.ans === 'number' ? firstQ.ans : Number(it.ans || 0),
                                explanationVi: firstQ.explanation_vi || it.explanation_vi || ''
                            };
                        }).filter(x => x.stem && Array.isArray(x.options) && x.options.length >= 2);
                        window.PersonalizedRoadmapEngine.recordCefrSrsOutcomes(cefrWrong, clearedKeys);
                    } else {
                        if (typeof window.PersonalizedRoadmapEngine.recordToeicSrsOutcomes === 'function') {
                            window.PersonalizedRoadmapEngine.recordToeicSrsOutcomes('RC', wrongItems, clearedKeys);
                        }
                        if (this.roadmapNodeId !== '__toeic_srs_rc__' && typeof window.PersonalizedRoadmapEngine.recordToeicPartHistory === 'function') {
                            window.PersonalizedRoadmapEngine.recordToeicPartHistory('RC', partStats);
                        }
                    }
                }
                if (this.roadmapNodeId && window.PersonalizedRoadmapEngine && typeof window.PersonalizedRoadmapEngine.handleWorkstationComplete === 'function') {
                    const wrongItems = [];
                    const clearedIds = [];
                    if (this.isThpt) {
                        this.items.forEach((it, idx) => {
                            const qs = Array.isArray(it.questions) ? it.questions : [it];
                            qs.forEach(q => {
                                const qId = q.id || (it.questions ? `${it._renderPart === 6 ? 'p6' : 'p7'}_q_${q.qNum}` : `q_${q.qNum || idx}`);
                                const st = this.answeredState?.[qId];
                                if (st && st.checked && !st.isCorrect) {
                                    wrongItems.push({
                                        qId,
                                        q: q.q || `Câu ${q.qNum}`,
                                        options: q.options || [],
                                        ans: q.ans,
                                        explanation_vi: q.explanation_vi || ''
                                    });
                                } else if (st && st.checked && st.isCorrect) {
                                    clearedIds.push(qId);
                                }
                            });
                        });
                    }
                    window.PersonalizedRoadmapEngine.handleWorkstationComplete(this.roadmapNodeId, correct, sessionTotal, {
                        avgSecPerQ,
                        timedOut: this.isTimeUp,
                        isThpt: this.isThpt,
                        wrongItems,
                        clearedIds,
                        partStats
                    });
                    setTimeout(() => this.close(), 400);
                    return;
                }
                if (typeof showToast === 'function') {
                    showToast(`🎉 Hoàn thành bài luyện (${correct}/${sessionTotal} câu đúng · ${avgSecPerQ}s/câu)!`);
                }
                if (!this.isThpt) {
                    this.close();
                    if (window.PersonalizedRoadmapEngine && typeof window.PersonalizedRoadmapEngine.showWeakestPartSummary === 'function') {
                        window.PersonalizedRoadmapEngine.showWeakestPartSummary({
                            title: this.title || 'TOEIC Reading',
                            correct,
                            total: sessionTotal,
                            avgSecPerQ,
                            skill: 'RC',
                            partStats
                        });
                    }
                }
            }
        }

        prev() {
            if (this.currentIndex > 0) {
                this.currentIndex--;
                this.activeBlankFocus = null;
                this._mobileScrollMem = { passage: 0, questions: 0 };
                this.render();
                if (this.dom.rightCol) this.dom.rightCol.scrollTop = 0;
                if (this.dom.leftCol) this.dom.leftCol.scrollTop = 0;
            }
        }

        jumpTo(index) {
            if (index >= 0 && index < this.items.length) {
                this.currentIndex = index;
                this.activeBlankFocus = null;
                this._mobileScrollMem = { passage: 0, questions: 0 };
                this.render();
                this.closeQuestionPalette();
                if (this.dom.rightCol) this.dom.rightCol.scrollTop = 0;
                if (this.dom.leftCol) this.dom.leftCol.scrollTop = 0;
            }
        }

        openQuestionPalette() {
            if (!this.dom.paletteDrawer) this.cacheDom();
            if (!this.dom.paletteDrawer || !this.dom.paletteGrid) return;

            let html = '';
            if (this.isFullRc) {
                this.items.forEach((item, idx) => {
                    const p = item._renderPart || item.part || 5;
                    const isCurrent = idx === this.currentIndex;
                    if (p === 5) {
                        const qId = item.id || `q_${item.qNum || idx}`;
                        const isAnswered = this.userAnswers[qId] !== undefined;
                        let btnClass = 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700';
                        if (isCurrent) btnClass = 'ring-2 ring-blue-500 font-black';
                        if (isAnswered) btnClass += ' bg-blue-600 text-white border-blue-600';
                        html += `
                            <button onclick="ToeicReadingWorkstation.jumpTo(${idx})" 
                                    class="w-10 h-10 rounded-xl text-xs font-bold border flex items-center justify-center transition cursor-pointer ${btnClass}">
                                P5·${item.qNum || idx + 1}
                            </button>
                        `;
                    } else {
                        html += `
                            <div class="col-span-full p-2 rounded-xl ${isCurrent ? 'bg-blue-50 dark:bg-slate-800 border border-blue-200' : 'bg-slate-50 dark:bg-slate-900'} flex items-center justify-between cursor-pointer" onclick="ToeicReadingWorkstation.jumpTo(${idx})">
                                <span class="text-xs font-bold text-slate-900 dark:text-white">Part ${p} · Đoạn ${idx + 1} (Câu ${item.qRange || ''})</span>
                                <span class="text-[11px] text-blue-600 dark:text-sky-400 font-semibold">${isCurrent ? 'Đang làm' : 'Xem →'}</span>
                            </div>
                        `;
                    }
                });
            } else if (this.part === 5) {
                this.items.forEach((item, idx) => {
                    const qId = item.id || `q_${item.qNum || idx}`;
                    const isAnswered = this.userAnswers[qId] !== undefined;
                    const isCurrent = idx === this.currentIndex;

                    let btnClass = 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700';
                    if (isCurrent) btnClass = 'ring-2 ring-blue-500 font-black';
                    if (isAnswered) btnClass += ' bg-blue-600 text-white border-blue-600';

                    html += `
                        <button onclick="ToeicReadingWorkstation.jumpTo(${idx})" 
                                class="w-10 h-10 rounded-xl text-xs font-bold border flex items-center justify-center transition cursor-pointer ${btnClass}">
                            ${item.qNum || idx + 1}
                        </button>
                    `;
                });
            } else {
                this.items.forEach((set, sIdx) => {
                    const isCurrentSet = sIdx === this.currentIndex;
                    html += `
                        <div class="col-span-full p-2 rounded-xl ${isCurrentSet ? 'bg-blue-50 dark:bg-slate-800 border border-blue-200' : 'bg-slate-50 dark:bg-slate-900'} flex items-center justify-between cursor-pointer" onclick="ToeicReadingWorkstation.jumpTo(${sIdx})">
                            <span class="text-xs font-bold text-slate-900 dark:text-white">Đoạn văn ${sIdx + 1} (Câu ${set.qRange || ''})</span>
                            <span class="text-[11px] text-blue-600 dark:text-sky-400 font-semibold">${isCurrentSet ? 'Đang làm' : 'Xem →'}</span>
                        </div>
                    `;
                });
            }

            this.dom.paletteGrid.innerHTML = html;
            this.dom.paletteDrawer.classList.remove('hidden');
        }

        closeQuestionPalette() {
            if (this.dom.paletteDrawer) this.dom.paletteDrawer.classList.add('hidden');
        }

        // =========================================================================
        // TEST & TOPIC SELECTOR DROPDOWN
        // =========================================================================
        toggleTestDropdown() {
            if (!this.dom.testDropdown) this.cacheDom();
            if (!this.dom.testDropdown) return;
            this.dom.testDropdown.classList.toggle('hidden');
        }

        selectTestOrTopic(type, val) {
            if (this.dom.testDropdown) this.dom.testDropdown.classList.add('hidden');

            if (type === 'ets2019') {
                this.open({ part: this.part, isEts2026: false, title: `Part ${this.part} - ETS 2019 Test 2` });
            } else if (type === 'ets2026') {
                const num = parseInt(val, 10) || 1;
                this.open({ part: this.part, isEts2026: true, testNum: num, title: `ETS 2026 - Test ${String(num).padStart(2,'0')} - Part ${this.part}` });
            } else if (type === 'subtopic') {
                const targetPart = SUBTOPIC_PART_MAP[val] || this.part || 5;
                return this.open({ part: targetPart, topic: val });
            }
        }

        // =========================================================================
        // UTILITIES: VOCAB, TAKE NOTE, REPORT
        // =========================================================================
        toggleVocab() {
            if (!this.dom.vocabModal) this.cacheDom();
            if (!this.dom.vocabModal) return;

            const current = this.items[this.currentIndex];
            let vocabHtml = '';

            if (current && current.vocab && current.vocab.length > 0) {
                vocabHtml = current.vocab.map(v => `
                    <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-1">
                        <div class="flex items-center justify-between">
                            <span class="text-sm font-extrabold text-indigo-600 dark:text-indigo-400">${v.word}</span>
                            <span class="text-xs text-slate-400">${v.ipa || ''} · <span class="italic font-bold">${v.pos || ''}</span></span>
                        </div>
                        <p class="text-xs text-slate-700 dark:text-slate-300">${v.meaning}</p>
                    </div>
                `).join('');
            } else {
                vocabHtml = `
                    <div class="p-4 text-center text-slate-400 text-xs">
                        Từ vựng ngữ cảnh của câu này sẽ được cập nhật thêm theo ngữ pháp bài thi.
                    </div>
                `;
            }

            if (this.dom.vocabList) this.dom.vocabList.innerHTML = vocabHtml;
            this.dom.vocabModal.classList.remove('hidden');
        }

        closeVocab() {
            if (this.dom.vocabModal) this.dom.vocabModal.classList.add('hidden');
        }

        openTakeNote() {
            if (!this.dom.noteModal) this.cacheDom();
            if (!this.dom.noteModal) return;

            const key = `trw_note_p${this.part}_${this.currentIndex}`;
            let saved = localStorage.getItem(key) || '';

            // Nếu chưa có trong local key, tìm thử trong window.takeNotesList
            if (!saved && window.takeNotesList && Array.isArray(window.takeNotesList)) {
                const curItem = this.items ? this.items[this.currentIndex] : null;
                const qNum = curItem ? (curItem.qNum || (100 + this.currentIndex + 1)) : (this.currentIndex + 1);
                const matchNote = window.takeNotesList.find(n => n.title && n.title.includes(`Câu ${qNum}`) && n.title.includes(`Part ${this.part}`));
                if (matchNote && matchNote.content) {
                    const m = matchNote.content.match(/✍️\s*([\s\S]+?)<\/div>/);
                    if (m) saved = m[1].replace(/<[^>]+>/g, '').trim();
                }
            }

            if (this.dom.noteText) this.dom.noteText.value = saved;
            this.dom.noteModal.classList.remove('hidden');
        }

        saveTakeNote() {
            if (this.dom.noteText) {
                const key = `trw_note_p${this.part}_${this.currentIndex}`;
                const noteContent = this.dom.noteText.value.trim();
                localStorage.setItem(key, noteContent);

                if (noteContent) {
                    const curItem = this.items ? this.items[this.currentIndex] : null;
                    let qNum = '';
                    let qText = '';
                    const testName = this.testTitle || (this.testNum ? `ETS ${this.testNum}` : 'ETS TOEIC');

                    const activePart = curItem ? (curItem._renderPart || curItem.part || this.part) : this.part;
                    if (curItem) {
                        if (activePart === 5) {
                            qNum = curItem.qNum || (100 + this.currentIndex + 1);
                            qText = curItem.q || '';
                        } else if (curItem.questions && curItem.questions[0]) {
                            qNum = curItem.questions.map(q => q.qNum).join(', ');
                            qText = curItem.passage ? (curItem.passage.replace(/<[^>]+>/g, ' ').slice(0, 160) + '...') : (curItem.questions[0].q || '');
                        } else {
                            qNum = `${this.currentIndex + 1}`;
                        }
                    } else {
                        qNum = `${this.currentIndex + 1}`;
                    }

                    let category = 'Part 5 Bẫy';
                    if (activePart === 6) category = 'Part 6 Đọc';
                    else if (activePart === 7) category = 'Đọc hiểu';

                    const noteTitle = `📝 Ghi chú Part ${activePart} - Câu ${qNum} (${testName})`;

                    const escapeHtml = (str) => {
                        if (!str) return '';
                        return String(str)
                            .replace(/&/g, '&amp;')
                            .replace(/</g, '&lt;')
                            .replace(/>/g, '&gt;')
                            .replace(/"/g, '&quot;');
                    };

                    const noteHtml = `
                        <div class="toeic-note-box my-3 p-4 rounded-2xl bg-amber-50/90 dark:bg-amber-950/40 border-l-4 border-amber-500 text-slate-800 dark:text-slate-100 shadow-xs">
                            <div class="flex items-center gap-2 mb-1.5 text-amber-900 dark:text-amber-300 font-extrabold text-xs">
                                <span>📌 Ghi chú câu ${qNum} (Part ${this.part} · ${escapeHtml(testName)})</span>
                            </div>
                            ${qText ? `<div class="text-xs italic text-slate-600 dark:text-slate-300 mb-2.5 p-2 rounded-lg bg-white/70 dark:bg-slate-800/70 border border-amber-200/50 dark:border-slate-700">"${escapeHtml(qText)}"</div>` : ''}
                            <div class="text-sm font-extrabold text-slate-900 dark:text-white bg-amber-100/90 dark:bg-amber-900/50 p-3 rounded-xl border border-amber-300/60 dark:border-amber-700/60 whitespace-pre-wrap">✍️ ${escapeHtml(noteContent)}</div>
                        </div>
                    `.trim();

                    if (typeof window.takeNotesList === 'undefined' || !Array.isArray(window.takeNotesList)) {
                        try {
                            const raw = localStorage.getItem('cung_dang_take_notes_v1');
                            window.takeNotesList = raw ? JSON.parse(raw) : [];
                        } catch (e) {
                            window.takeNotesList = [];
                        }
                    }

                    const existingNote = window.takeNotesList.find(n => n.title === noteTitle || (n.title && n.title.includes(`Câu ${qNum}`) && n.title.includes(`Part ${this.part}`)));

                    if (existingNote) {
                        existingNote.title = noteTitle;
                        existingNote.content = noteHtml;
                        existingNote.updatedAt = 'Vừa xong';
                        existingNote.updatedAtMs = Date.now();
                        window.activeNoteId = existingNote.id;
                    } else {
                        const newNote = {
                            id: 'note_' + Date.now(),
                            title: noteTitle,
                            category: category,
                            paper: 'paper-lined',
                            updatedAt: 'Vừa xong',
                            updatedAtMs: Date.now(),
                            content: noteHtml
                        };
                        window.takeNotesList.unshift(newNote);
                        window.activeNoteId = newNote.id;
                    }

                    try {
                        if (typeof window.persistTakeNotes === 'function') {
                            window.persistTakeNotes();
                        } else {
                            localStorage.setItem('cung_dang_take_notes_v1', JSON.stringify(window.takeNotesList));
                        }
                    } catch (err) {}

                    if (window.FloatingTakeNote) {
                        window.FloatingTakeNote.syncWithGlobalNotes();
                        window.FloatingTakeNote.updateSelectorDropdown();
                        window.FloatingTakeNote.loadActiveNote();
                    }

                    if (typeof window.renderTakeNoteSidebarList === 'function') {
                        window.renderTakeNoteSidebarList();
                    }
                    if (typeof window.loadActiveTakeNoteIntoEditor === 'function') {
                        window.loadActiveTakeNoteIntoEditor();
                    }

                    if (typeof showToast === 'function') {
                        showToast('🎉 Đã lưu & đồng bộ vào Sổ Take Note thành công!');
                    }
                } else {
                    if (typeof showToast === 'function') {
                        showToast('📝 Đã xóa nội dung ghi chú câu hỏi này.');
                    }
                }

                this.closeTakeNote();
            }
        }

        openFloatingTakeNote() {
            this.closeTakeNote();
            if (window.FloatingTakeNote && typeof window.FloatingTakeNote.open === 'function') {
                const curItem = this.items ? this.items[this.currentIndex] : null;
                let qNum = '';
                let qText = '';
                if (curItem) {
                    if (this.part === 5) {
                        qNum = curItem.qNum || (100 + this.currentIndex + 1);
                        qText = curItem.q || '';
                    } else if (curItem.questions && curItem.questions[0]) {
                        qNum = curItem.questions.map(q => q.qNum).join(', ');
                        qText = curItem.passage ? (curItem.passage.replace(/<[^>]+>/g, ' ').slice(0, 160) + '...') : (curItem.questions[0].q || '');
                    } else {
                        qNum = `${this.currentIndex + 1}`;
                    }
                } else {
                    qNum = `${this.currentIndex + 1}`;
                }
                const testName = this.testTitle || (this.testNum ? `ETS ${this.testNum}` : 'ETS TOEIC');
                const snippet = `<strong>[Ghi chú Part ${this.part} - Câu ${qNum} · ${testName}]:</strong><br>${qText ? `<em>"${qText.replace(/"/g, '&quot;')}"</em><br>` : ''}`;
                window.FloatingTakeNote.open({ snippet });
            }
        }

        closeTakeNote() {
            if (this.dom.noteModal) this.dom.noteModal.classList.add('hidden');
        }

        reportIssue() {
            showToast('⚠️ Cảm ơn bạn! Đã ghi nhận báo lỗi nội dung câu hỏi để đội ngũ học thuật kiểm tra.');
        }

        giveFeedback() {
            showToast('💬 Cảm ơn bạn đã đóng góp ý kiến để nâng cấp giao diện ôn tập TOEIC!');
        }
    
        retryExam() {
            this.currentIndex = 0;
            this.userAnswers = {};
            this.activeBlankFocus = null;
            this.render();
            if (typeof showToast === 'function') {
                showToast('🔄 Đã khởi động lại bài luyện đọc từ câu đầu tiên!');
            }
        }
    }

    window.ToeicReadingWorkstation = new ToeicReadingWorkstation();

})(typeof window !== 'undefined' ? window : global, typeof document !== 'undefined' ? document : {});
