/**
 * TOEIC LISTENING WORKSTATION (Chuẩn ETS 2026 / Study4 / Prep)
 * Phục vụ toàn bộ bài thi nghe TOEIC: Part 1, Part 2, Part 3, Part 4
 * Giao diện 2 cột toàn màn hình (Split Pane), Waveform Audio Player, 
 * Phím tắt bàn phím thực chiến, Bảng câu hỏi lưới (Palette), Song ngữ & Dẫn chứng.
 */

(function (window, document) {
    'use strict';

    class ToeicListeningWorkstation {
        constructor() {
            this.isOpen = false;
            this.mode = 'practice'; // 'practice' | 'exam'
            this.part = 1; // 1 | 2 | 3 | 4
            this.title = '';
            this.items = []; // Danh sách items (Part 1, 2 là câu hỏi; Part 3, 4 là các set 3 câu)
            this.currentIndex = 0;
            this.userAnswers = {}; // { questionId: selectedIndex }
            this.answeredState = {}; // { questionId: { isCorrect, selectedIndex, checked: true } }

            // Audio Player state
            this.audio = new Audio();
            this.isPlaying = false;
            this.currentTime = 0;
            this.duration = 0;
            this.playbackRate = 1.0;
            this.isLooping = false;
            this.loopA = null;
            this.loopB = null;
            this.examPlaysCount = 0;
            this.currentItem = null;
            this._usingSpeech = false;
            this._speechRunId = 0;
            this._speechTimer = null;
            this._activeUtter = null;
            this.roadmapNodeId = null;
            this.stageId = 1;
            this.strategyTip = '';
            try {
                const savedVol = localStorage.getItem('tlw_user_volume');
                this.volume = savedVol !== null ? parseFloat(savedVol) : 0.9;
            } catch(e) {
                this.volume = 0.9;
            }
            this.audioWaveData = [];

            // UI Toggles
            this.showTranscript = false;
            this.showBilingual = false;
            this.showEvidence = false;
            this.showExplanation = false;
            this.showStressCoach = false;

            this.initAudioEvents();
            this.initKeyboardShortcuts();
        }

        // =========================================================================
        // KHỞI TẠO AUDIO & PHÍM TẮT
        // =========================================================================
        initAudioEvents() {
            this.audio.preload = 'auto';
            this.audio.preservesPitch = true;
            this.audio.mozPreservesPitch = true;
            this.audio.webkitPreservesPitch = true;

            this.audio.addEventListener('timeupdate', () => {
                if (this.loopA !== null && this.loopB !== null && this.loopB > this.loopA && this.audio.currentTime >= this.loopB) {
                    this.audio.currentTime = this.loopA;
                }
                this.currentTime = this.audio.currentTime;
                this.duration = this.audio.duration || 0;
                this.updateWaveformProgress();
                this.updateTimeDisplay();
                this.updateTranscriptHighlight();
            });

            this.audio.addEventListener('loadedmetadata', () => {
                this.duration = this.audio.duration || 0;
                this.updateTimeDisplay();
            });

            this.audio.addEventListener('play', () => {
                this.isPlaying = true;
                this.updatePlayPauseButton();
                if (typeof window.syncOsAudioDock === 'function') {
                    window.syncOsAudioDock({
                        label: this.title || `Listening Part ${this.part}`,
                        audio: this.audio,
                        onToggle: () => this.togglePlay()
                    });
                }
            });

            this.audio.addEventListener('pause', () => {
                this.isPlaying = false;
                this.updatePlayPauseButton();
                if (typeof window.syncOsAudioDock === 'function') window.syncOsAudioDock();
            });

            this.audio.addEventListener('ended', () => {
                if (this.mode === 'exam') this.examPlaysCount++;
                if (this.isLooping && this.mode !== 'exam') {
                    this.audio.currentTime = 0;
                    this.audio.play();
                } else {
                    this.isPlaying = false;
                    this.updatePlayPauseButton();
                    if (typeof window.syncOsAudioDock === 'function') window.syncOsAudioDock();
                }
            });
        }

        initKeyboardShortcuts() {
            window.addEventListener('keydown', (e) => {
                if (!this.isOpen) return;

                // Tránh can thiệp khi đang gõ vào input hoặc textarea
                const activeTag = document.activeElement ? document.activeElement.tagName.toLowerCase() : '';
                if (activeTag === 'input' || activeTag === 'textarea') return;

                if (e.code === 'Space') {
                    e.preventDefault();
                    if (e.shiftKey) {
                        this.seekTo(0);
                    } else {
                        this.togglePlay();
                    }
                } else if (e.code === 'ArrowLeft') {
                    e.preventDefault();
                    if (e.shiftKey) {
                        this.changeSpeed(-1);
                    } else {
                        this.seekBy(-5);
                    }
                } else if (e.code === 'ArrowRight') {
                    e.preventDefault();
                    if (e.shiftKey) {
                        this.changeSpeed(1);
                    } else {
                        this.seekBy(5);
                    }
                } else if (e.code === 'ArrowUp') {
                    e.preventDefault();
                    this.changeVolume(0.05);
                } else if (e.code === 'ArrowDown') {
                    e.preventDefault();
                    this.changeVolume(-0.05);
                } else if (e.code === 'Escape') {
                    const paletteModal = document.getElementById('tlwPaletteModal');
                    if (paletteModal && !paletteModal.classList.contains('hidden')) {
                        paletteModal.classList.add('hidden');
                    } else {
                        this.close();
                    }
                }
            });
        }

        // =========================================================================
        // MỞ WORKSTATION TỪ CÁC THẺ BÀI THI
        // =========================================================================
        async open(config = {}) {
            if (!document.getElementById('toeicListeningWorkstation') && typeof window.ensureHostPartialLoaded === 'function') {
                await Promise.resolve(window.ensureHostPartialLoaded('lazyWorkstationsHost', '/partials/workstation-listening.html?v=20261202_g27', 'toeicListeningWorkstation')).catch(() => {});
            }
            let type = config.type || 'listening_part1';
            let title = config.title || 'Luyện nghe TOEIC';
            let count = config.count || 50;

            if (typeof config === 'string') {
                type = config;
                title = arguments[1] || 'Luyện nghe TOEIC';
            }

            this.title = title;
            const cleanTitle = title.toLowerCase();

            // Xác định Part từ config, type hoặc title
            if (config.part) {
                this.part = String(config.part).toLowerCase() === 'full_lc' ? 'full_lc' : parseInt(config.part, 10);
            } else if (type.includes('full_lc') || type.includes('full') || cleanTitle.includes('full listening')) {
                this.part = 'full_lc';
            } else if (type.includes('part1') || type.includes('p1') || cleanTitle.includes('part 1')) {
                this.part = 1;
            } else if (type.includes('part2') || type.includes('p2') || cleanTitle.includes('part 2')) {
                this.part = 2;
            } else if (type.includes('part3') || type.includes('p3') || cleanTitle.includes('part 3')) {
                this.part = 3;
            } else if (type.includes('part4') || type.includes('p4') || cleanTitle.includes('part 4')) {
                this.part = 4;
            } else {
                this.part = 1;
            }

            // Xác định testNumber
            let testNum = config.testNumber || config.testNum;
            if (!testNum) {
                const match = (type + ' ' + title).match(/(?:test|t)\s*0?(\d+)/i);
                if (match) testNum = parseInt(match[1], 10);
                else if (window.Ets2026Database) testNum = window.Ets2026Database.currentTestNum;
                else testNum = 1;
            }
            this.testNumber = testNum || 1;
            this.stageId = Number(config.stageId) || 1;

            // Đảm bảo dữ liệu đề thi ETS 2026 được nạp
            const isEts = cleanTitle.includes('ets 2026') || type.includes('ets2026') || cleanTitle.includes('ets2026') || config.isEts2026;
            if (isEts && window.Ets2026Database) {
                if (!window.Ets2026Database.hasTest(this.testNumber)) {
                    await window.Ets2026Database.loadTest(this.testNumber);
                }
            }

            // Nạp dữ liệu tương ứng từ Ets2026Database hoặc ListeningDatabaseV2
            this.loadDataset(type, title, count, config);

            if (!this.items || this.items.length === 0) {
                if (typeof showToast === 'function') showToast('⚠️ Chưa tìm thấy câu hỏi phù hợp cho bài thi này.');
                return;
            }

            this.currentIndex = 0;
            this.userAnswers = {};
            this.answeredState = {};
            this.showTranscript = false;
            this.showBilingual = false;
            this.showEvidence = false;
            this.showExplanation = false;
            this.loopA = null;
            this.loopB = null;
            this.examPlaysCount = 0;
            this.mode = config.mode === 'exam' ? 'exam' : 'practice';
            this.roadmapNodeId = config.roadmapNodeId || null;
            this.stageId = Number(config.stageId) || 1;
            this.strategyTip = config.strategyTip || '';
            this.miniCheckConfig = config.miniCheckConfig || null;

            const el = document.getElementById('toeicListeningWorkstation');
            if (el) {
                el.classList.remove('hidden');
                el.classList.add('flex');
                document.body.classList.add('overflow-hidden', 'in-workstation-mode');
            }

            this.isOpen = true;
            this.setSpeed(Number(config.playbackRate) || 1.0);
            this.updateModeUI();
            this.updateABBarUI();
            this.renderCurrentQuestion();
        }

        close() {
            this.pause();
            const el = document.getElementById('toeicListeningWorkstation');
            if (el) {
                el.classList.add('hidden');
                el.classList.remove('flex');
                document.body.classList.remove('overflow-hidden', 'in-workstation-mode');
            }
            this.isOpen = false;
        }

        // =========================================================================
        // NẠP DỮ LIỆU ĐỀ THI
        // =========================================================================
        loadDataset(type, title, count, config = {}) {
            const cleanTitle = title.toLowerCase();
            this.items = [];
            if (Array.isArray(config.customItems) && config.customItems.length > 0) {
                this.items = config.customItems;
                return;
            }

            // Ưu tiên nạp từ bộ đề chính thức ETS 2026 nếu được chọn
            if (cleanTitle.includes('ets 2026') || type.includes('ets2026') || cleanTitle.includes('ets2026') || config.isEts2026) {
                if (window.Ets2026Database) {
                    const tNum = this.testNumber || 1;
                    if (type.includes('full') || cleanTitle.includes('full') || type.includes('lc') || cleanTitle.includes('100 câu')) {
                        this.items = [
                            ...window.Ets2026Database.getPart(1, tNum),
                            ...window.Ets2026Database.getPart(2, tNum),
                            ...window.Ets2026Database.getPart(3, tNum),
                            ...window.Ets2026Database.getPart(4, tNum)
                        ];
                    } else if (this.part === 1) this.items = window.Ets2026Database.getPart(1, tNum);
                    else if (this.part === 2) this.items = window.Ets2026Database.getPart(2, tNum);
                    else if (this.part === 3) this.items = window.Ets2026Database.getPart(3, tNum);
                    else if (this.part === 4) this.items = window.Ets2026Database.getPart(4, tNum);
                    if (this.items && this.items.length > 0) {
                        if (!type.includes('full') && !cleanTitle.includes('full') && count && (count < this.items.length || config.offset)) {
                            const off = Math.max(0, Number(config.offset) || 0);
                            this.items = this.items.slice(off, off + count);
                        }
                        return;
                    }
                }
            }

            const isFullLc = String(this.part) === 'full_lc'
                || String(type || '').toLowerCase().includes('full')
                || String(type || '').toLowerCase().includes('lc');
            if (isFullLc && window.ListeningDatabaseV2) {
                const db = window.ListeningDatabaseV2;
                const p1 = typeof db.getFlattenedQuestions === 'function' ? db.getFlattenedQuestions(1) : (db.part1 || []);
                const p2 = typeof db.getFlattenedQuestions === 'function' ? db.getFlattenedQuestions(2) : (db.part2 || []);
                const p3 = db.part3 || (db.database && db.database.part3) || [];
                const p4 = db.part4 || (db.database && db.database.part4) || [];
                const seed = Math.max(0, (Number(this.testNumber || config.testNum || config.stageId || this.stageId || 1) || 1) - 1);
                const pickRotated = (arr, n, stride) => {
                    if (!Array.isArray(arr) || arr.length === 0) return [];
                    const out = [];
                    const start = (seed * stride) % arr.length;
                    const take = Math.min(n, arr.length);
                    for (let i = 0; i < take; i++) {
                        out.push(arr[(start + i) % arr.length]);
                    }
                    return out;
                };
                this.items = [
                    ...pickRotated(p1, 6, 6),
                    ...pickRotated(p2, 25, 25),
                    ...pickRotated(p3, 13, 13),
                    ...pickRotated(p4, 10, 10)
                ];
                return;
            }

            if (this.part === 1) {
                // Part 1: 40 câu chia 4 chủ đề (hoặc tất cả)
                let allP1 = [];
                if (window.ListeningDatabaseV2) {
                    allP1 = window.ListeningDatabaseV2.getFlattenedQuestions(1);
                } else if (window.quizQuestions && window.quizQuestions.listening_part1) {
                    allP1 = window.quizQuestions.listening_part1;
                }

                if (cleanTitle.includes('người & vật') || cleanTitle.includes('người và vật') || cleanTitle.includes('tương tác')) {
                    this.items = allP1.filter(q => q.topic && (q.topic.includes('Người & vật') || q.topic.includes('người và vật') || q.topic.includes('tương tác')));
                } else if (cleanTitle.includes('tả người') || cleanTitle.includes('người')) {
                    this.items = allP1.filter(q => q.topic && q.topic.includes('tả người'));
                } else if (cleanTitle.includes('tả vật') || cleanTitle.includes('vật')) {
                    this.items = allP1.filter(q => q.topic && q.topic.includes('tả vật'));
                } else if (cleanTitle.includes('cảnh') || cleanTitle.includes('bối cảnh')) {
                    this.items = allP1.filter(q => q.topic && (q.topic.includes('cảnh') || q.topic.includes('bối cảnh')));
                }

                if (!this.items || this.items.length === 0) {
                    this.items = [...allP1];
                }
            } else if (this.part === 2) {
                // Part 2: 25 câu Wh-, Yes/No, Choice, Statement
                let allP2 = [];
                if (window.ListeningDatabaseV2) {
                    allP2 = window.ListeningDatabaseV2.getFlattenedQuestions(2);
                } else if (window.quizQuestions && window.quizQuestions.listening_part2) {
                    allP2 = window.quizQuestions.listening_part2;
                }

                if (cleanTitle.includes('wh-') || cleanTitle.includes('wh')) {
                    this.items = allP2.filter(q => ['who', 'where', 'when', 'why', 'how', 'what'].includes(q.question_type));
                } else if (cleanTitle.includes('yes/no') || cleanTitle.includes('yes no')) {
                    this.items = allP2.filter(q => ['yes_no', 'tag_question', 'opinion'].includes(q.question_type) || (q.q && q.q.match(/^(Is|Are|Do|Did|Has|Have|Can|Could|Will|Would)/i)));
                } else if (cleanTitle.includes('lựa chọn') || cleanTitle.includes('đề nghị')) {
                    this.items = allP2.filter(q => ['choice', 'offer'].includes(q.question_type) || (q.q && q.q.toLowerCase().includes(' or ')));
                } else if (cleanTitle.includes('trần thuật')) {
                    this.items = allP2.filter(q => q.question_type === 'statement' || (q.q && q.q.trim().endsWith('.')));
                }

                if (!this.items || this.items.length === 0) {
                    this.items = [...allP2];
                }
            } else if (this.part === 3) {
                // Part 3: Lấy theo Set (mỗi Set gồm 3 câu hỏi)
                let setsP3 = [];
                if (window.ListeningDatabaseV2 && window.ListeningDatabaseV2.part3) {
                    setsP3 = window.ListeningDatabaseV2.part3;
                } else if (window.ListeningDatabaseV2 && window.ListeningDatabaseV2.database) {
                    setsP3 = window.ListeningDatabaseV2.database.part3 || [];
                }

                if (cleanTitle.includes('công sở') || cleanTitle.includes('nhân sự')) {
                    this.items = setsP3.filter(s => [1, 3, 6, 9, 13].includes(s.setNumber));
                } else if (cleanTitle.includes('mua sắm') || cleanTitle.includes('đặt hàng') || cleanTitle.includes('dịch vụ')) {
                    this.items = setsP3.filter(s => [2, 5, 7].includes(s.setNumber));
                } else if (cleanTitle.includes('du lịch') || cleanTitle.includes('di chuyển') || cleanTitle.includes('sự kiện')) {
                    this.items = setsP3.filter(s => [4, 8].includes(s.setNumber));
                } else if (cleanTitle.includes('ngụ ý') || cleanTitle.includes('bảng biểu')) {
                    this.items = setsP3.filter(s => [10, 11, 12].includes(s.setNumber));
                }

                if (!this.items || this.items.length === 0) {
                    this.items = [...setsP3];
                }
            } else if (this.part === 4) {
                // Part 4: Lấy theo Set (mỗi Set gồm 3 câu hỏi)
                let setsP4 = [];
                if (window.ListeningDatabaseV2 && window.ListeningDatabaseV2.part4) {
                    setsP4 = window.ListeningDatabaseV2.part4;
                } else if (window.ListeningDatabaseV2 && window.ListeningDatabaseV2.database) {
                    setsP4 = window.ListeningDatabaseV2.database.part4 || [];
                }

                if (cleanTitle.includes('thông báo') || cleanTitle.includes('tin nhắn') || cleanTitle.includes('voicemail')) {
                    this.items = setsP4.filter(s => [1, 2, 8].includes(s.setNumber));
                } else if (cleanTitle.includes('quảng cáo') || cleanTitle.includes('giới thiệu')) {
                    this.items = setsP4.filter(s => [3, 7].includes(s.setNumber));
                } else if (cleanTitle.includes('phát biểu') || cleanTitle.includes('tour')) {
                    this.items = setsP4.filter(s => [5, 6].includes(s.setNumber));
                } else if (cleanTitle.includes('bản tin') || cleanTitle.includes('thời tiết') || cleanTitle.includes('giao thông')) {
                    this.items = setsP4.filter(s => [4, 9, 10].includes(s.setNumber));
                }

                if (!this.items || this.items.length === 0) {
                    this.items = [...setsP4];
                }
            }

            if (count && count < this.items.length) {
                if (config.stageId && config.stageId > 1) {
                    const n = Math.min(count, this.items.length);
                    const start = ((Number(config.stageId) - 1) * n) % this.items.length;
                    const sliced = [];
                    for (let i = 0; i < n; i++) sliced.push(this.items[(start + i) % this.items.length]);
                    this.items = sliced;
                } else {
                    this.items = this.items.slice(0, count);
                }
            }
        }

        // =========================================================================
        // RENDER CÂU HỎI HIỆN TẠI
        // =========================================================================
        renderCurrentQuestion() {
            const currentItem = this.items[this.currentIndex];
            if (!currentItem) return;

            // Tự động cập nhật Part nếu câu hỏi thuộc đề thi Full LC hỗn hợp
            if (currentItem.part) {
                this.part = currentItem.part;
            }

            // 1. Cập nhật Top Bar (Header)
            this.updateHeader(currentItem);

            // 2. Cập nhật Cột trái: Hướng dẫn, Waveform Player, Ảnh / Bảng biểu / Transcript
            this.updateLeftColumn(currentItem);

            // 3. Cập nhật Cột phải: Danh sách câu hỏi (1 câu cho P1, P2; 3 câu cho P3, P4)
            this.updateRightColumn(currentItem);

            // 4. Cập nhật Bottom Bar: Palette button, Next, Prev, Speaker Accent
            this.updateFooter(currentItem);

            // 5. Nạp audio cho item hiện tại (không tự phát)
            this.loadAudioForItem(currentItem);
        }

        updateHeader(item) {
            const titleEl = document.getElementById('tlwTitle');
            const subtitleEl = document.getElementById('tlwSubtitle');
            const badgeEl = document.getElementById('tlwTestBadge');

            let partName = `Part ${this.part}`;
            if (this.part === 1) partName = `Part 1 - Photographs (${item.topic || 'Mô tả tranh'})`;
            else if (this.part === 2) partName = `Part 2 - Question-Response (${item.topic || 'Hỏi & Đáp'})`;
            else if (this.part === 3) partName = `Part 3 - Conversations (${item.topic || 'Hội thoại'})`;
            else if (this.part === 4) partName = `Part 4 - Short Talks (${item.topic || 'Bài nói ngắn'})`;

            if (titleEl) titleEl.textContent = partName;

            let questionNumberText = '';
            if (this.part === 1) {
                const qNum = item.qNum || (this.currentIndex + 1);
                questionNumberText = `Ngân hàng độc lập · Câu ${qNum} (${this.currentIndex + 1} / ${this.items.length})`;
            } else if (this.part === 2) {
                const qNum = item.qNum || (7 + this.currentIndex);
                questionNumberText = `Ngân hàng độc lập · Câu ${qNum} (${this.currentIndex + 1} / ${this.items.length})`;
            } else if (this.part === 3) {
                const qRange = item.qRange || `${32 + this.currentIndex * 3}-${34 + this.currentIndex * 3}`;
                questionNumberText = `Ngân hàng độc lập · Câu ${qRange} (Set ${this.currentIndex + 1} / ${this.items.length})`;
            } else if (this.part === 4) {
                const qRange = item.qRange || `${71 + this.currentIndex * 3}-${73 + this.currentIndex * 3}`;
                questionNumberText = `Ngân hàng độc lập · Câu ${qRange} (Set ${this.currentIndex + 1} / ${this.items.length})`;
            }

            const audioUrl = item.audio_url || (item.questions && item.questions[0]?.audio_url) || '';
            const hasAudioUrl = Boolean(audioUrl);
            const isKokoro = item.voice_source === 'kokoro_82m' || audioUrl.includes('/kokoro/');
            const isHuman = hasAudioUrl && !isKokoro && item.human_recorded !== false && item.recording_type !== 'neural_tts';
            const audioLabel = (item.audioMode === 'speech' || !hasAudioUrl)
                ? 'Audio Đọc Trình Duyệt (Web Speech)'
                : isKokoro
                    ? 'Audio Kokoro-82M Studio'
                    : isHuman
                        ? 'Audio Giọng Người Thật'
                        : 'Audio Giọng Đọc';
            if (subtitleEl) subtitleEl.textContent = `${audioLabel} · ${questionNumberText}`;
            if (badgeEl) badgeEl.textContent = `Ngân hàng độc lập · Part ${this.part}`;
        }

        updateLeftColumn(item) {
            if (!item) return;
            // Instruction
            const instEl = document.getElementById('tlwInstruction');
            if (instEl) {
                if (this.part === 1) instEl.textContent = 'Select the one statement that best describes what you see in the picture.';
                else if (this.part === 2) instEl.textContent = 'Select the best response to the question.';
                else instEl.textContent = 'Select the best response to each question.';
            }

            // Visual Area
            const visualContainer = document.getElementById('tlwVisualArea');
            if (!visualContainer) return;
            visualContainer.innerHTML = '';

            if (this.strategyTip) {
                const sb = document.createElement('div');
                sb.className = 'rm-strategy-banner';
                sb.innerHTML = `<strong><i class="fa-solid fa-crosshairs text-indigo-600 mr-1"></i>Chiến thuật 60 giây:</strong> ${this.strategyTip}`;
                visualContainer.appendChild(sb);
            }

            // Pre-listening 15s cue strip (keywords / question cues before Play)
            const vocabCues = (item.key_vocab || []).slice(0, 4).map(v => typeof v === 'string' ? v : v.word).filter(Boolean);
            const fallbackQ = (item.questions && item.questions.length)
                ? item.questions.map(q => q.q).slice(0, 2).join(' · ')
                : (item.topic ? `Chủ điểm: ${item.topic}` : 'Chú ý động từ hành động & từ khóa chuyển ý');
            const prepStrip = document.createElement('div');
            prepStrip.className = 'ws-prep-strip bg-white/95 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-700 flex flex-wrap items-center justify-between gap-2';
            prepStrip.innerHTML = `
                <div>
                    <span class="font-bold text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400"><i class="fa-regular fa-clock mr-1"></i>Khởi động 15s:</span>
                    <span class="text-slate-700 dark:text-slate-300 ml-1">${vocabCues.length ? vocabCues.map(w => `<b>${w}</b>`).join(' · ') : fallbackQ}</span>
                </div>
                <button type="button" onclick="ToeicListeningWorkstation.toggleStressCoach()" class="px-2.5 py-0.5 rounded-lg border text-[11px] font-semibold cursor-pointer ${this.showStressCoach ? 'bg-slate-900 text-white border-slate-900 dark:bg-amber-500 dark:border-amber-500' : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'}" title="Hiển thị nhịp ngắt hơi / và từ khóa nhấn giọng trong Transcript">
                    ${this.showStressCoach ? '✓ Nhịp nhấn /' : 'Nhịp nhấn /'}
                </button>
            `;
            visualContainer.appendChild(prepStrip);

            // Part 1: Ảnh chụp
            if (this.part === 1 && item.image) {
                const imgWrap = document.createElement('div');
                imgWrap.className = 'rounded-2xl overflow-hidden border border-slate-200/80 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 max-w-xl mx-auto';
                imgWrap.innerHTML = `
                    <img src="${item.image}" alt="${item.alt_text || 'Part 1 Photograph'}" class="w-full h-auto max-h-[460px] object-cover cursor-zoom-in" onclick="window.open(this.src, '_blank')" onerror="this.onerror=null; this.src='assets/listening/part1/p1_sample_01_person.webp';">
                `;
                visualContainer.appendChild(imgWrap);
            }

            // Part 2: Không có ảnh, hiển thị khung tập trung âm thanh tối giản
            if (this.part === 2) {
                const focusBox = document.createElement('div');
                focusBox.className = 'p-6 rounded-2xl bg-slate-50/70 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 text-center space-y-2';
                focusBox.innerHTML = `
                    <div class="w-11 h-11 rounded-xl bg-slate-900 dark:bg-slate-800 text-white flex items-center justify-center mx-auto text-base">
                        <i class="fa-solid fa-ear-listen"></i>
                    </div>
                    <div class="font-bold text-sm text-slate-800 dark:text-slate-200">Lắng nghe câu hỏi và 3 lựa chọn phản hồi</div>
                    <p class="text-xs text-slate-500 max-w-sm mx-auto">Chọn câu trả lời logic nhất. Chú ý bẫy từ đồng âm và thì ngữ pháp.</p>
                `;
                visualContainer.appendChild(focusBox);
            }

            // Part 3/4: Bảng biểu / Graphic Table (nếu có)
            if ((this.part === 3 || this.part === 4) && item.graphic) {
                const g = item.graphic;
                const gBox = document.createElement('div');
                gBox.className = 'p-4 rounded-2xl bg-slate-50/70 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700 space-y-2.5';
                gBox.innerHTML = `
                    <div class="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2">
                        <i class="fa-solid fa-table-cells text-slate-500"></i>
                        <span>${g.title || 'Bảng biểu đính kèm'}</span>
                    </div>
                    <div class="overflow-x-auto rounded-xl border border-slate-200/80 dark:border-slate-700 bg-white dark:bg-slate-900">
                        <table class="w-full text-xs text-left">
                            <thead class="bg-slate-100/80 dark:bg-slate-800 text-slate-700 dark:text-slate-200 uppercase text-[10.5px] font-bold">
                                <tr>
                                    ${g.columns.map(c => `<th class="px-3.5 py-2">${c}</th>`).join('')}
                                </tr>
                            </thead>
                            <tbody class="divide-y divide-teal-100 dark:divide-slate-800">
                                ${g.rows.map(r => `
                                    <tr class="hover:bg-teal-50/40 dark:hover:bg-slate-800/50">
                                        ${r.map(cell => `<td class="px-3.5 py-2 font-medium">${cell}</td>`).join('')}
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                `;
                visualContainer.appendChild(gBox);
            }

            // Transcript / Song ngữ / Dẫn chứng Area
            const transcriptBox = document.createElement('div');
            transcriptBox.id = 'tlwTranscriptBox';
            transcriptBox.className = `p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 leading-relaxed space-y-2 ${this.showTranscript ? '' : 'hidden'}`;
            
            let transcriptHtml = '';
            const scriptText = item.transcript || item.audioScript || item.dialogue || item.talk || '';
            const transVi = item.translation_vi || item.dialogue_vi || item.talk_vi || '';

            const escAttr = (s) => String(s || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
            const lineTimestamps = Array.isArray(item.timestamps) ? item.timestamps : (Array.isArray(item.segments) ? item.segments : null);

            if (this.part === 1 || this.part === 2) {
                const pLines = scriptText.split('\n').map(l => l.trim()).filter(l => l.length > 0);
                const linesArr = pLines.length > 0 ? pLines : (scriptText ? [scriptText.trim()] : []);
                const pLinesHtml = linesArr.map((l, idx) => {
                    const ts = (lineTimestamps && lineTimestamps[idx]) ? lineTimestamps[idx] : null;
                    const tsAttr = ts && Number.isFinite(ts.start) ? `data-start="${ts.start}" data-end="${ts.end ?? (ts.start + 4)}"` : '';
                    const tsPill = ts && Number.isFinite(ts.start) ? `<span class="ws-ts-pill">${this.formatTime(ts.start)}</span>` : '';
                    const lineDecorated = this.showStressCoach
                        ? l.replace(/,\s+/g, '<span class="ws-stress-slash">/</span> ').replace(/\b([A-Za-z]{6,})\b/g, '<strong>$1</strong>')
                        : l;
                    return `
                        <button type="button" onclick="ToeicListeningWorkstation.speakTranscriptLine(${idx})" ondblclick="ToeicListeningWorkstation.lookupSelectionWord(event)" class="tlw-transcript-line group w-full text-left flex items-start gap-2 px-2.5 py-1.5 rounded-xl hover:bg-indigo-50/80 dark:hover:bg-slate-800/80 transition-colors font-medium text-slate-800 dark:text-slate-100 text-[13px] leading-relaxed cursor-pointer" data-line-index="${idx}" data-speech-text="${escAttr(l)}" ${tsAttr} title="Bấm để nghe / đúp chuột để tra từ">
                            <i class="fa-solid fa-volume-high text-[10px] text-indigo-500 mt-1 opacity-60 group-hover:opacity-100 shrink-0"></i>
                            <span class="flex-1">${tsPill}${lineDecorated}</span>
                        </button>
                    `;
                }).join('');

                transcriptHtml = `
                    <div class="flex items-center justify-between gap-2 mb-1">
                        <span class="font-bold uppercase tracking-wider text-[10.5px] text-indigo-600 dark:text-indigo-400 flex items-center gap-1.5">
                            <i class="fa-solid fa-file-audio"></i> Lời thoại trong audio:
                        </span>
                        <span class="text-[10.5px] text-slate-400 font-medium">Bấm vào câu để nghe lại</span>
                    </div>
                    <div class="space-y-1">${pLinesHtml}</div>
                    ${this.showBilingual && (item.explanation_vi || transVi) ? `<div class="pt-2 border-t border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 text-xs italic">${item.explanation_vi || transVi}</div>` : ''}
                `;
            } else {
                // Part 3 & 4 (Hội thoại có người nói hoặc bài nói độc thoại)
                const lines = scriptText.split('\n').filter(l => l.trim().length > 0);
                const viLines = transVi.split('\n').filter(l => l.trim().length > 0);

                const linesHtml = lines.map((line, idx) => {
                    const trimmed = line.trim();
                    const hasColon = trimmed.includes(':');
                    let speakerPrefix = '';
                    let speakerColor = 'text-teal-600';
                    let dialogueContent = trimmed;

                    if (hasColon) {
                        const colonIdx = trimmed.indexOf(':');
                        const speaker = trimmed.substring(0, colonIdx).trim();
                        dialogueContent = trimmed.substring(colonIdx + 1).trim();
                        const isWoman = speaker === 'W' || speaker.startsWith('Woman') || speaker.startsWith('Female') || speaker === 'Nữ';
                        const isMan = speaker === 'M' || speaker.startsWith('Man') || speaker.startsWith('Male') || speaker === 'Nam';
                        speakerColor = isWoman ? 'text-purple-600 dark:text-purple-400' : isMan ? 'text-indigo-600 dark:text-indigo-400' : 'text-teal-600';
                        const speakerLabel = isWoman ? 'Woman' : isMan ? 'Man' : speaker;
                        speakerPrefix = `<span class="font-bold ${speakerColor}">${speakerLabel}:</span> `;
                    }

                    let lineContent = dialogueContent;
                    if (this.showEvidence) {
                        lineContent = lineContent.replace(/(\b[A-Za-z0-9\s]{15,40}\b)/g, match => {
                            return `<span class="bg-amber-100 dark:bg-amber-950/60 text-amber-900 dark:text-amber-200 font-bold px-1 rounded">${match}</span>`;
                        });
                    }

                    const viSub = (this.showBilingual && viLines[idx]) ? `<div class="text-[11.5px] text-slate-500 dark:text-slate-400 pl-4 border-l-2 border-slate-300 dark:border-slate-700 italic mt-0.5">${viLines[idx].trim()}</div>` : '';
                    const ts = (lineTimestamps && lineTimestamps[idx]) ? lineTimestamps[idx] : null;
                    const tsAttr = ts && Number.isFinite(ts.start) ? `data-start="${ts.start}" data-end="${ts.end ?? (ts.start + 5)}"` : '';
                    const tsPill = ts && Number.isFinite(ts.start) ? `<span class="ws-ts-pill">${this.formatTime(ts.start)}</span>` : '';
                    const finalContent = this.showStressCoach
                        ? lineContent.replace(/,\s+/g, '<span class="ws-stress-slash">/</span> ').replace(/\b([A-Za-z]{6,})\b/g, '<strong>$1</strong>')
                        : lineContent;

                    return `
                        <button type="button" onclick="ToeicListeningWorkstation.speakTranscriptLine(${idx})" ondblclick="ToeicListeningWorkstation.lookupSelectionWord(event)" class="tlw-transcript-line group w-full text-left block px-2.5 py-1.5 rounded-xl hover:bg-indigo-50/80 dark:hover:bg-slate-800/80 transition-colors cursor-pointer" data-line-index="${idx}" data-speech-text="${escAttr(trimmed)}" ${tsAttr} title="Bấm để nghe / đúp chuột để tra từ">
                            <div class="font-semibold text-[12.5px] text-slate-800 dark:text-slate-200 flex items-start gap-2">
                                <i class="fa-solid fa-volume-high text-[10px] text-indigo-500 mt-1 opacity-60 group-hover:opacity-100 shrink-0"></i>
                                <span class="flex-1">${tsPill}${speakerPrefix}${finalContent}</span>
                            </div>
                            ${viSub}
                        </button>
                    `;
                }).join('');

                transcriptHtml = `
                    <div class="flex items-center justify-between gap-2 mb-2">
                        <span class="font-bold uppercase tracking-wider text-[10.5px] text-indigo-600 dark:text-indigo-400 flex items-center gap-1.5">
                            <i class="fa-solid fa-comments"></i> Transcript lời thoại ${this.part === 3 ? 'hội thoại' : 'bài nói'}:
                        </span>
                        <span class="text-[10.5px] text-slate-400 font-medium">Bấm vào từng câu để nghe lại</span>
                    </div>
                    <div class="space-y-1.5">${linesHtml}</div>
                `;
            }

            transcriptBox.innerHTML = transcriptHtml;
            visualContainer.appendChild(transcriptBox);

            // Explanation & Key Vocab Area (Hiện khi nhấn nút "Giải thích" hoặc sau khi hoàn thành)
            const explanationBox = document.createElement('div');
            explanationBox.id = 'tlwExplanationBox';
            explanationBox.className = `p-4 rounded-2xl bg-emerald-50/70 dark:bg-slate-900 border border-emerald-200 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 leading-relaxed space-y-3 shadow-xs ${this.showExplanation ? '' : 'hidden'}`;

            let explHtml = '';
            if (this.part === 1 || this.part === 2) {
                explHtml = `
                    <div class="flex items-center justify-between gap-2 flex-wrap">
                        <div class="flex items-center gap-2">
                            <span class="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300 font-extrabold text-[11px]">GIẢI THÍCH CHI TIẾT</span>
                            ${item.trap_type ? `<span class="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 font-bold text-[10.5px]"><i class="fa-solid fa-shield-halved mr-1"></i>${item.trap_type}</span>` : ''}
                        </div>
                        <button onclick="window.askAiWhyWrong && window.askAiWhyWrong({
                            question: '${(item.audio_script || item.transcript || item.question || 'Part ' + this.part).replace(/'/g, "\\'")}',
                            userAnswer: '${(this.userAnswers && this.userAnswers[item.id] !== undefined ? this.userAnswers[item.id] : 'Đáp án của em').replace(/'/g, "\\'")}',
                            correctAnswer: '${(item.ansLetter || item.correct_answer || ['A','B','C','D'][item.correctIndex] || 'Đáp án đúng').replace(/'/g, "\\'")}',
                            part: ${this.part || 1},
                            trapCategory: '${item.trap_type || item.trapCategory || (this.part === 1 ? 'TRAP-01' : 'TRAP-03')}'
                        })" class="px-3 py-1 rounded-xl bg-purple-600/20 hover:bg-purple-600 text-purple-700 hover:text-white dark:text-purple-300 dark:hover:text-white border border-purple-400/40 text-[11px] font-bold flex items-center gap-1.5 transition cursor-pointer">
                            <i class="fa-solid fa-wand-magic-sparkles text-[10px]"></i>
                            <span>💡 Vì sao em sai?</span>
                        </button>
                    </div>
                    <p class="text-xs sm:text-[13px] leading-relaxed text-slate-800 dark:text-slate-200">${item.explanation_vi || item.correct_reason || 'Đang cập nhật giải thích.'}</p>
                    ${item.exam_tip ? `
                        <div class="p-2.5 rounded-xl bg-amber-50 dark:bg-slate-800 border border-amber-200/80 dark:border-slate-700 text-[11.5px] text-amber-950 dark:text-amber-200 flex items-start gap-2">
                            <i class="fa-solid fa-lightbulb text-amber-600 mt-0.5"></i>
                            <div><strong>Mẹo làm bài:</strong> ${item.exam_tip}</div>
                        </div>
                    ` : ''}
                    ${item.key_vocab && item.key_vocab.length ? `
                        <div class="pt-2 border-t border-emerald-200/70 dark:border-slate-800">
                            <div class="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Từ vựng trọng tâm:</div>
                            <div class="flex flex-wrap gap-2">
                                ${item.key_vocab.map(v => `
                                    <div class="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs">
                                        <strong class="text-indigo-600 dark:text-indigo-400">${v.word}</strong> <span class="text-slate-400 font-mono text-[10.5px]">${v.ipa || ''}</span>: <span class="text-slate-700 dark:text-slate-300">${v.meaning}</span>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    ` : ''}
                `;
            } else {
                explHtml = `
                    <div class="font-extrabold text-xs text-emerald-800 dark:text-emerald-300 mb-1 flex items-center gap-1.5">
                        <i class="fa-solid fa-circle-check text-emerald-600"></i>
                        <span>Chiến thuật & Giải thích theo từng câu:</span>
                    </div>
                    <div class="space-y-2">
                        ${(item.questions || []).map((q, qIdx) => `
                            <div class="p-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-1">
                                <div class="flex items-center justify-between gap-2 flex-wrap">
                                    <div class="font-bold text-xs text-slate-900 dark:text-white">Câu ${qIdx + 1}: ${q.q}</div>
                                    <button onclick="window.askAiWhyWrong && window.askAiWhyWrong({
                                        question: '${(q.q || '').replace(/'/g, "\\'")}',
                                        userAnswer: '${(this.userAnswers && this.userAnswers[q.id || (item.id + '_' + qIdx)] !== undefined ? this.userAnswers[q.id || (item.id + '_' + qIdx)] : 'Chưa đúng').replace(/'/g, "\\'")}',
                                        correctAnswer: '${(q.ansLetter || q.ans || '').replace(/'/g, "\\'")}',
                                        part: ${this.part || 3},
                                        trapCategory: '${q.trap_type || item.trap_type || (this.part === 3 ? 'TRAP-06' : 'TRAP-07')}'
                                    })" class="px-2.5 py-0.5 rounded-lg bg-purple-600/20 hover:bg-purple-600 text-purple-700 hover:text-white dark:text-purple-300 dark:hover:text-white border border-purple-400/40 text-[10px] font-bold flex items-center gap-1 transition cursor-pointer">
                                        <span>💡 Vì sao em sai?</span>
                                    </button>
                                </div>
                                <div class="text-[11.5px] text-emerald-700 dark:text-emerald-400 font-semibold">Đáp án đúng: (${q.ansLetter})</div>
                                <div class="text-[11.5px] text-slate-600 dark:text-slate-300">${q.explanation_vi || q.correct_reason || ''}</div>
                            </div>
                        `).join('')}
                    </div>
                `;
            }

            const paraPairs = [];
            if (window.ToeicListeningSync && window.ToeicListeningSync.synonymDict && scriptText) {
                const lowerScript = scriptText.toLowerCase();
                for (const [k, syns] of Object.entries(window.ToeicListeningSync.synonymDict)) {
                    if (paraPairs.length >= 4) break;
                    if (lowerScript.includes(k.toLowerCase()) && Array.isArray(syns) && syns.length) {
                        paraPairs.push(`<strong>${k}</strong> ⇄ <span class="text-indigo-600 dark:text-indigo-400 font-semibold">${syns.slice(0, 2).join(', ')}</span>`);
                    }
                }
            }
            const paraHtml = paraPairs.length
                ? `<div class="ws-paraphrase-card bg-white/80 dark:bg-slate-800/80 mt-2"><div class="text-[11px] font-extrabold uppercase text-indigo-600 dark:text-indigo-400 mb-1">🔄 Từ khóa Paraphrase bắt gặp trong băng</div><div class="flex flex-wrap gap-x-4 gap-y-1 text-xs">${paraPairs.join(' · ')}</div></div>`
                : '';

            explanationBox.innerHTML = explHtml + paraHtml;
            visualContainer.appendChild(explanationBox);
        }

        updateRightColumn(item) {
            const container = document.getElementById('tlwQuestionsContainer');
            if (!container) return;
            container.innerHTML = '';

            if (this.part === 1 || this.part === 2 || !item.questions) {
                // Single Question Layout (Chuẩn Image 2 & Image 3)
                const qNum = item.qNum || (this.part === 1 ? (this.currentIndex + 1) : (7 + this.currentIndex));
                const qCard = this.buildQuestionCard(item, qNum, 0);
                container.appendChild(qCard);
            } else {
                // Clustered 3 Questions Layout (Chuẩn Image 4 & Image 5)
                const baseQNum = this.part === 3 ? (32 + this.currentIndex * 3) : (71 + this.currentIndex * 3);
                (item.questions || []).forEach((qItem, idx) => {
                    const qNum = qItem.qNum || (baseQNum + idx);
                    const qCard = this.buildQuestionCard(qItem, qNum, idx);
                    container.appendChild(qCard);
                });
            }
        }

        buildQuestionCard(qItem, displayNum, subIndex = 0) {
            const card = document.createElement('div');
            card.className = 'bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3.5';

            // Question Prompt
            const isPart1 = this.part === 1;
            const isPart2 = this.part === 2;
            const isPart3or4 = this.part === 3 || this.part === 4;

            let promptHtml = '';
            if (isPart1 || isPart2) {
                promptHtml = `<div class="font-bold text-sm text-slate-900 dark:text-white">${displayNum}.</div>`;
            } else {
                promptHtml = `<div class="font-bold text-sm text-slate-900 dark:text-white leading-snug">${displayNum}. ${qItem.q}</div>`;
            }
            card.innerHTML = promptHtml;

            // Options List
            const optionsBox = document.createElement('div');
            optionsBox.className = 'space-y-2';

            const userSelected = this.userAnswers[qItem.id];
            const state = this.answeredState[qItem.id];
            const isChecked = state && state.checked;

            qItem.options.forEach((optText, optIdx) => {
                const optLetter = ['A', 'B', 'C', 'D'][optIdx];
                const btn = document.createElement('button');
                btn.type = 'button';
                
                let baseBtnClass = 'w-full text-left px-4 py-3 rounded-xl border font-semibold text-xs sm:text-[13px] transition flex items-center justify-between cursor-pointer';
                
                const isCorrectOpt = optIdx === qItem.ans;
                const isSelected = userSelected === optIdx;

                if (isChecked) {
                    if (isCorrectOpt) {
                        btn.className = `${baseBtnClass} bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 text-emerald-900 dark:text-emerald-200`;
                    } else if (isSelected && !isCorrectOpt) {
                        btn.className = `${baseBtnClass} bg-rose-50 dark:bg-rose-950/40 border-rose-500 text-rose-900 dark:text-rose-200`;
                    } else {
                        btn.className = `${baseBtnClass} border-slate-200 dark:border-slate-800 text-slate-400 opacity-60`;
                    }
                } else if (isSelected) {
                    btn.className = `${baseBtnClass} bg-blue-50 dark:bg-blue-950/40 border-[#1a73e8] text-[#1a73e8] dark:text-sky-300`;
                } else {
                    btn.className = `${baseBtnClass} bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/60 text-slate-700 dark:text-slate-200`;
                }

                // Radio Circle Indicator
                const radioCircle = isChecked && isCorrectOpt
                    ? '<span class="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center text-[10px] shrink-0 mr-3"><i class="fa-solid fa-check"></i></span>'
                    : isChecked && isSelected && !isCorrectOpt
                    ? '<span class="w-5 h-5 rounded-full bg-rose-600 text-white flex items-center justify-center text-[10px] shrink-0 mr-3"><i class="fa-solid fa-xmark"></i></span>'
                    : isSelected
                    ? '<span class="w-5 h-5 rounded-full border-2 border-[#1a73e8] flex items-center justify-center shrink-0 mr-3"><span class="w-2.5 h-2.5 rounded-full bg-[#1a73e8]"></span></span>'
                    : '<span class="w-5 h-5 rounded-full border-2 border-slate-300 dark:border-slate-600 shrink-0 mr-3"></span>';

                // Label & Statement
                let labelContent = '';
                if (isPart1 || isPart2) {
                    // Part 1 & Part 2: Không lộ chữ trước khi chọn
                    if (isChecked) {
                        labelContent = `<div class="flex items-start gap-2"><span class="font-black text-xs shrink-0">(${optLetter})</span> <span class="leading-relaxed font-normal">${optText.replace(/^[A-D]\.\s*/, '')}</span></div>`;
                    } else {
                        labelContent = `<span class="font-bold text-xs sm:text-sm">(${optLetter})</span>`;
                    }
                } else {
                    // Part 3 & 4: Luôn hiển thị chữ của các phương án
                    labelContent = `<div class="flex items-start gap-2"><span class="font-bold shrink-0">(${optLetter})</span> <span class="leading-relaxed">${optText.replace(/^[A-D]\.\s*/, '')}</span></div>`;
                }

                btn.innerHTML = `
                    <div class="flex items-center w-full">
                        ${radioCircle}
                        ${labelContent}
                    </div>
                `;

                btn.onclick = () => {
                    this.selectOption(qItem, optIdx);
                };

                optionsBox.appendChild(btn);
            });

            card.appendChild(optionsBox);
            return card;
        }

        // =========================================================================
        // XỬ LÝ CHỌN ĐÁP ÁN
        // =========================================================================
        selectOption(qItem, optIdx) {
            this.userAnswers[qItem.id] = optIdx;
            const isCorrect = optIdx === qItem.ans;
            this.answeredState[qItem.id] = {
                selectedIndex: optIdx,
                isCorrect: isCorrect,
                checked: true
            };

            // Ghi nhận điểm số & XP vào state chung
            if (window.state) {
                window.state.totalAnswers = (window.state.totalAnswers || 0) + 1;
                window.state.listenDone = (window.state.listenDone || 0) + 1;
                window.state.listenTotalAnswers = (window.state.listenTotalAnswers || 0) + 1;
                if (isCorrect) {
                    window.state.correctAnswers = (window.state.correctAnswers || 0) + 1;
                    window.state.listenCorrectAnswers = (window.state.listenCorrectAnswers || 0) + 1;
                    window.state.xp = (window.state.xp || 0) + 10;
                }
                if (window.DailyTaskManager) {
                    window.DailyTaskManager.recordProgress('listening', 1);
                }
                if (window.ToeicListeningSRS && !isCorrect) {
                    window.ToeicListeningSRS.addQuestion(qItem);
                }
                if (typeof updateDashboardMetrics === 'function') updateDashboardMetrics();
                if (window.AuthSyncManager) {
                    window.AuthSyncManager.saveUserData();
                } else if (typeof saveCurrentUserProgressToServer === 'function') {
                    saveCurrentUserProgressToServer();
                }
            }

            if (window.PersonalizedRoadmapEngine && typeof window.PersonalizedRoadmapEngine.recordPillarResult === 'function') {
                const pillarId = window.PersonalizedRoadmapEngine.mapPartToPillarId(this.part);
                window.PersonalizedRoadmapEngine.recordPillarResult(pillarId, isCorrect);
            }

            // Cập nhật lại UI câu hỏi để hiện màu xanh/đỏ và lời thoại
            const currentItem = this.items[this.currentIndex];
            this.updateRightColumn(currentItem);
            this.updateFooter(currentItem);

            // Bật tự động giải thích nếu người dùng muốn học sâu
            if (this.showExplanation) {
                this.updateLeftColumn(currentItem);
            }
        }

        // =========================================================================
        // FOOTER & ĐIỀU HƯỚNG CÂU HỎI
        // =========================================================================
        updateFooter(item) {
            // Palette counter text (e.g. "1/10" hoặc "1-3/13")
            const paletteBtnText = document.getElementById('tlwPaletteBtnText');
            if (paletteBtnText) {
                if (item && item.questions && item.questions.length > 0) {
                    const qRange = item.qRange || (item.questions[0]?.qNum ? `${item.questions[0].qNum}-${item.questions[item.questions.length - 1].qNum}` : `${this.currentIndex + 1}`);
                    paletteBtnText.textContent = `Q${qRange} (${this.currentIndex + 1}/${this.items.length})`;
                } else {
                    const qNum = (item && item.qNum) ? item.qNum : (this.part === 2 ? 7 + this.currentIndex : this.currentIndex + 1);
                    paletteBtnText.textContent = `Q${qNum} (${this.currentIndex + 1}/${this.items.length})`;
                }
            }

            // Prev button state
            const prevBtn = document.getElementById('tlwPrevBtn');
            if (prevBtn) {
                prevBtn.disabled = this.currentIndex <= 0;
                prevBtn.classList.toggle('opacity-40', this.currentIndex <= 0);
            }

            // Next button state / finish
            const nextBtn = document.getElementById('tlwNextBtn');
            if (nextBtn) {
                if (this.currentIndex >= this.items.length - 1) {
                    nextBtn.innerHTML = `<span>Hoàn thành</span><i class="fa-solid fa-flag-checkered text-xs ml-1"></i>`;
                } else {
                    nextBtn.innerHTML = `<i class="fa-solid fa-chevron-right text-xs"></i>`;
                }
            }

            // Speaker flag badge
            const speakerBadge = document.getElementById('tlwSpeakerBadge');
            if (speakerBadge) {
                const accent = (item.accent || (item.speakers && item.speakers[0]?.accent) || 'US').toUpperCase();
                const gender = item.gender || 'Female';
                const flag = accent.includes('GB') || accent.includes('UK') ? '🇬🇧' :
                             accent.includes('AU') ? '🇦🇺' :
                             accent.includes('CA') ? '🇨🇦' : '🇺🇸';
                const name = accent.includes('GB') || accent.includes('UK') ? `Anh (${gender === 'Female' ? 'Nữ' : 'Nam'})` :
                             accent.includes('AU') ? `Úc (${gender === 'Female' ? 'Nữ' : 'Nam'})` :
                             accent.includes('CA') ? `Canada (${gender === 'Female' ? 'Nữ' : 'Nam'})` : `Mỹ (${gender === 'Female' ? 'Nữ' : 'Nam'})`;
                speakerBadge.innerHTML = `<span>${flag} Giọng ${name}</span>`;
            }
        }

        prev() {
            if (this.currentIndex > 0) {
                this.currentIndex--;
                this.renderCurrentQuestion();
            }
        }

        next() {
            if (this.currentIndex < this.items.length - 1) {
                this.currentIndex++;
                this.renderCurrentQuestion();
            } else {
                this.finishQuiz();
            }
        }

        _computePartStats() {
            const stats = {};
            (this.items || []).forEach((item, idx) => {
                const partNum = Number(item?.part || this.part || 1);
                if (!stats[partNum]) {
                    stats[partNum] = { part: partNum, total: 0, correct: 0, wrong: 0 };
                }
                const bucket = stats[partNum];
                if (Array.isArray(item?.questions) && item.questions.length > 0) {
                    item.questions.forEach((q, qIdx) => {
                        const qId = q?.id || `lc_p${partNum}_${idx}_${qIdx}`;
                        bucket.total++;
                        if (this.answeredState?.[qId]?.isCorrect) bucket.correct++;
                        else bucket.wrong++;
                    });
                } else {
                    const qId = item?.id || `lc_p${partNum}_${idx}`;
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
            (this.items || []).forEach((item, idx) => {
                const part = Number(item?.part || this.part || 1);
                const isSet = Array.isArray(item?.questions) && item.questions.length > 0;
                const qs = isSet ? item.questions : [item];
                let answeredCount = 0;
                let wrongCount = 0;
                qs.forEach((q, qIdx) => {
                    const qId = isSet ? (q?.id || `lc_p${part}_${idx}_${qIdx}`) : (item?.id || `lc_p${part}_${idx}`);
                    const st = this.answeredState?.[qId];
                    if (st && st.isCorrect !== undefined) {
                        answeredCount++;
                        if (!st.isCorrect) wrongCount++;
                    }
                });
                const key = item?.id || `lc_p${part}_${qs[0]?.id || idx}`;
                if (wrongCount > 0) {
                    wrongItems.push({ key, part, skill: 'LC', item: { ...item, part } });
                } else if (answeredCount === qs.length && qs.length > 0) {
                    clearedKeys.push(key);
                }
            });
            return { wrongItems, clearedKeys };
        }

        finishQuiz() {
            let correctCount = 0;
            let totalCount = 0;
            for (let qId in this.answeredState) {
                totalCount++;
                if (this.answeredState[qId].isCorrect) correctCount++;
            }

            const sessionTotal = this.items.reduce((s, it) => s + (Array.isArray(it.questions) ? it.questions.length : 1), 0) || this.items.length;
            const partStats = this._computePartStats();

            if (this.miniCheckConfig && window.PersonalizedRoadmapEngine && typeof window.PersonalizedRoadmapEngine.continueMiniCheckReading === 'function') {
                const cfg = { ...this.miniCheckConfig, listenCorrect: correctCount, listenTotal: sessionTotal };
                this.close();
                window.PersonalizedRoadmapEngine.continueMiniCheckReading(cfg);
                return;
            }

            if (window.PersonalizedRoadmapEngine) {
                const { wrongItems, clearedKeys } = this._extractOutcomeItems();
                if (typeof window.PersonalizedRoadmapEngine.recordToeicSrsOutcomes === 'function') {
                    window.PersonalizedRoadmapEngine.recordToeicSrsOutcomes('LC', wrongItems, clearedKeys);
                }
                if (this.roadmapNodeId !== '__toeic_srs_lc__' && typeof window.PersonalizedRoadmapEngine.recordToeicPartHistory === 'function') {
                    window.PersonalizedRoadmapEngine.recordToeicPartHistory('LC', partStats);
                }
            }

            if (this.roadmapNodeId && window.PersonalizedRoadmapEngine && typeof window.PersonalizedRoadmapEngine.handleWorkstationComplete === 'function') {
                window.PersonalizedRoadmapEngine.handleWorkstationComplete(this.roadmapNodeId, correctCount, sessionTotal, { partStats });
            } else if (typeof showToast === 'function') {
                showToast(`🎉 Chúc mừng bạn đã hoàn thành bài thi với ${correctCount}/${sessionTotal} câu đúng!`);
            }

            // Cập nhật lên server nếu hàm tồn tại
            if (typeof saveCurrentUserProgressToServer === 'function') {
                saveCurrentUserProgressToServer();
            }

            this.close();

            if (!this.miniCheckConfig && !this.roadmapNodeId && window.PersonalizedRoadmapEngine && typeof window.PersonalizedRoadmapEngine.showWeakestPartSummary === 'function') {
                window.PersonalizedRoadmapEngine.showWeakestPartSummary({
                    title: this.title || 'TOEIC Listening',
                    correct: correctCount,
                    total: sessionTotal,
                    skill: 'LC',
                    partStats
                });
            }
        }

        // =========================================================================
        // AUDIO PLAYER CONTROLS & WAVEFORM
        // =========================================================================
        loadAudioForItem(item) {
            this.loopA = null;
            this.loopB = null;
            this.examPlaysCount = 0;
            this._stopSpeech();
            this.currentItem = item || null;
            this.updateABBarUI();
            const url = item && (item.audio_url || (item.questions && item.questions[0]?.audio_url));
            if (url && (!item || item.audioMode !== 'speech')) {
                this._usingSpeech = false;
                if (this.audio.src !== url && !this.audio.src.endsWith(url)) {
                    this.pause();
                    this.audio.src = url;
                    this.audio.defaultPlaybackRate = this.playbackRate || 1.0;
                    this.audio.playbackRate = this.playbackRate || 1.0;
                    this.currentTime = 0;
                    this.duration = 0;
                    this.generateWaveformData();
                    this.renderWaveform();
                }
            } else {
                this._usingSpeech = true;
                this.pause();
                if (this.audio && typeof this.audio.removeAttribute === 'function') {
                    this.audio.removeAttribute('src');
                }
                this.currentTime = 0;
                this.duration = 0;
                this.generateWaveformData();
                this.renderWaveform();
                this.updateTimeDisplay();
                this.updatePlayPauseButton();
            }
        }

        _stopSpeech() {
            this._speechRunId = (this._speechRunId || 0) + 1;
            if (this._speechTimer) {
                clearTimeout(this._speechTimer);
                this._speechTimer = null;
            }
            this._activeUtter = null;
            if (typeof window !== 'undefined' && 'speechSynthesis' in window && window.speechSynthesis && typeof window.speechSynthesis.cancel === 'function') {
                window.speechSynthesis.cancel();
            }
            if (this._usingSpeech && this.isPlaying) {
                this.isPlaying = false;
                this.updatePlayPauseButton();
            }
        }

        _pickSpeechVoice(synth, accentCode, preferFemale) {
            const localeMap = { US: 'en-US', UK: 'en-GB', AU: 'en-AU', CA: 'en-CA' };
            const targetLang = localeMap[String(accentCode || 'US').toUpperCase()] || 'en-US';
            const voices = (synth && typeof synth.getVoices === 'function' ? synth.getVoices() : []) || [];
            const enVoices = voices.filter(v => v && /^en[-_]/i.test(String(v.lang || '')));
            if (!enVoices.length) return { voice: null, lang: targetLang, genderMatched: false };

            const naturalRe = /natural|online|google|neural|aria|jenny|guy|sonia|ryan|libby|natasha|william|clara|liam/i;
            const femaleRe = /\b(?:aria|jenny|sonia|libby|natasha|clara|zira|hazel|susan|heather|linda|samantha|victoria|karen|kate|emily|female|woman)\b/i;
            const maleRe = /\b(?:guy|ryan|william|liam|david|mark|george|daniel|sean|richard|alex|thomas|james|male|man)\b/i;

            let bestVoice = null;
            let bestScore = -1;
            let bestGenderMatched = false;

            for (const v of enVoices) {
                const vLang = String(v.lang || '').replace('_', '-');
                const vName = String(v.name || '');
                let score = 0;
                if (vLang.toLowerCase().startsWith(targetLang.toLowerCase())) score += 40;
                else if (/^en-US/i.test(vLang)) score += 10;
                if (naturalRe.test(vName)) score += 30;

                const isFemale = femaleRe.test(vName);
                const isMale = !isFemale && maleRe.test(vName);
                const genderMatch = preferFemale ? isFemale : isMale;
                if (genderMatch) score += 15;

                if (score > bestScore) {
                    bestScore = score;
                    bestVoice = v;
                    bestGenderMatched = genderMatch;
                }
            }

            return {
                voice: bestVoice,
                lang: (bestVoice && bestVoice.lang) || targetLang,
                genderMatched: bestGenderMatched
            };
        }

        _buildSpeechTurns(item, rawScript) {
            const primaryAccent = String(item?.accent || 'US').toUpperCase();
            const secondaryAccent = String(item?.secondaryAccent || (primaryAccent === 'US' ? 'UK' : 'US')).toUpperCase();

            // Part 2: Question followed by distinct paced (A), (B), (C) responses
            if (Number(item?.part) === 2 && Array.isArray(item.options) && item.options.length >= 3 && item.q) {
                const turns = [{
                    text: String(item.q).trim(),
                    isWoman: false,
                    accent: primaryAccent,
                    pauseAfterMs: 650
                }];
                const letters = ['A', 'B', 'C', 'D'];
                item.options.slice(0, 4).forEach((opt, idx) => {
                    const body = String(opt || '').replace(/^[A-D]\s*[.)]\s*/i, '').trim();
                    if (body) {
                        turns.push({
                            text: `${letters[idx]}. ${body}`,
                            isWoman: true,
                            accent: secondaryAccent,
                            pauseAfterMs: idx === item.options.length - 1 ? 0 : 550
                        });
                    }
                });
                return turns;
            }

            // Part 3: Multi-speaker dialogue turns
            if (/\b(?:M\d?|W\d?|F\d?|Man|Woman):\s/i.test(rawScript)) {
                let rawLines = rawScript.split(/\n+/).map(s => s.trim()).filter(Boolean);
                if (rawLines.length === 1) {
                    rawLines = rawScript.split(/(?=(?:^|\s)(?:M\d?|W\d?|F\d?|Man|Woman):\s)/i).map(s => s.trim()).filter(Boolean);
                }
                return rawLines.map((line, idx) => {
                    const match = line.match(/^(M\d?|W\d?|F\d?|Man|Woman):\s*(.+)$/i);
                    if (match) {
                        const isWoman = /^(?:w|f)/i.test(match[1]);
                        return {
                            text: match[2].trim(),
                            isWoman,
                            accent: isWoman ? secondaryAccent : primaryAccent,
                            pauseAfterMs: idx === rawLines.length - 1 ? 0 : 320
                        };
                    }
                    return {
                        text: line.replace(/\(([A-D])\)/g, 'Option $1.'),
                        isWoman: false,
                        accent: primaryAccent,
                        pauseAfterMs: idx === rawLines.length - 1 ? 0 : 320
                    };
                });
            }

            // Part 1: Picture statement choices (A)-(D)
            if (Number(item?.part) === 1 && /\([A-D]\)/.test(rawScript)) {
                const parts = rawScript.split(/(?=\([A-D]\))/).map(s => s.trim()).filter(Boolean);
                return parts.map((p, idx) => ({
                    text: p.replace(/\(([A-D])\)/g, 'Statement $1.'),
                    isWoman: false,
                    accent: primaryAccent,
                    pauseAfterMs: idx === parts.length - 1 ? 0 : 550
                }));
            }

            // Part 4 / Monologue: chunk into <= 220 char segments to prevent Chromium TTS cutoff
            const sentences = rawScript.match(/[^.!?]+[.!?]+(?:\s+|$)|[^.!?]+$/g) || [rawScript];
            const chunks = [];
            let current = '';
            const pushChunk = (s) => {
                const clean = s.trim();
                if (!clean) return;
                if (clean.length <= 220) {
                    chunks.push(clean);
                    return;
                }
                let rem = clean;
                while (rem.length > 220) {
                    let cut = rem.lastIndexOf(',', 220);
                    if (cut < 80) cut = rem.lastIndexOf(' ', 220);
                    if (cut < 40) cut = 220;
                    chunks.push(rem.slice(0, cut + 1).trim());
                    rem = rem.slice(cut + 1).trim();
                }
                if (rem) chunks.push(rem);
            };
            for (const sent of sentences) {
                const s = sent.trim();
                if (!s) continue;
                if (current && (current.length + 1 + s.length) > 220) {
                    pushChunk(current);
                    current = s;
                } else {
                    current = current ? `${current} ${s}` : s;
                }
            }
            if (current) pushChunk(current);

            return chunks.map((text, idx) => ({
                text: text.replace(/\(([A-D])\)/g, 'Option $1.'),
                isWoman: false,
                accent: primaryAccent,
                pauseAfterMs: idx === chunks.length - 1 ? 0 : 220
            }));
        }

        _speakCurrentItem() {
            const synth = typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : null;
            const UtterCtor = (typeof window !== 'undefined' && window.SpeechSynthesisUtterance) || (typeof SpeechSynthesisUtterance !== 'undefined' ? SpeechSynthesisUtterance : null);
            if (!synth || !UtterCtor || typeof synth.speak !== 'function') {
                if (typeof showToast === 'function') showToast('⚠️ Trình duyệt không hỗ trợ đọc giọng Web Speech.');
                return;
            }
            const item = this.currentItem || {};
            const rawScript = String(item.audioScript || item.transcript || item.dialogue || item.talk || item.q || '').trim();
            if (!rawScript) return;

            this._stopSpeech();
            const runId = ++this._speechRunId;
            this.isPlaying = true;
            this.updatePlayPauseButton();

            const turns = this._buildSpeechTurns(item, rawScript);
            if (!turns.length) {
                this.isPlaying = false;
                this.updatePlayPauseButton();
                return;
            }

            const speakTurn = (idx) => {
                if (runId !== this._speechRunId || idx >= turns.length) return;
                const turn = turns[idx];
                const utter = new UtterCtor(turn.text);
                this._activeUtter = utter;
                const picked = this._pickSpeechVoice(synth, turn.accent, turn.isWoman);
                utter.lang = picked.lang;
                if (picked.voice) utter.voice = picked.voice;
                utter.rate = this.playbackRate || 1.0;
                utter.volume = typeof this.volume === 'number' ? this.volume : 0.9;
                utter.pitch = picked.genderMatched ? 1.0 : (turn.isWoman ? 1.05 : 0.96);

                utter.onend = () => {
                    if (runId !== this._speechRunId) return;
                    if (idx < turns.length - 1) {
                        this._speechTimer = setTimeout(() => {
                            this._speechTimer = null;
                            speakTurn(idx + 1);
                        }, turn.pauseAfterMs || 0);
                    } else {
                        this._activeUtter = null;
                        if (this.mode === 'exam') this.examPlaysCount++;
                        this.isPlaying = false;
                        this.updatePlayPauseButton();
                    }
                };
                utter.onerror = () => {
                    if (runId !== this._speechRunId) return;
                    this._activeUtter = null;
                    this.isPlaying = false;
                    this.updatePlayPauseButton();
                };

                synth.speak(utter);
            };

            speakTurn(0);
        }

        togglePlay() {
            if (this.isPlaying) {
                this.pause();
            } else {
                this.play();
            }
        }

        play() {
            if (!this._usingSpeech && !this.audio.src) return;
            if (this.mode === 'exam' && this.examPlaysCount >= 1 && (this._usingSpeech || this.currentTime === 0)) {
                if (typeof showToast === 'function') showToast('🔒 Chế độ Phòng thi thật chỉ cho phép nghe 1 lượt.');
                return;
            }
            if (typeof window.pauseAllOtherAudio === 'function') {
                window.pauseAllOtherAudio(this.audio);
            }
            if (typeof window !== 'undefined' && window.AudioManager && typeof window.AudioManager.pauseLofi === 'function') {
                window.AudioManager.pauseLofi();
            }
            if (this._usingSpeech) {
                this._speakCurrentItem();
                return;
            }
            this.audio.play().catch(e => {
                console.warn('Audio play error:', e.message);
            });
        }

        pause() {
            this._stopSpeech();
            if (this.audio && typeof this.audio.pause === 'function') {
                this.audio.pause();
            }
        }

        seekBy(seconds) {
            if (this.mode === 'exam') return;
            if (!this.audio.duration) return;
            this.audio.currentTime = Math.max(0, Math.min(this.audio.duration, this.audio.currentTime + seconds));
        }

        seekTo(seconds) {
            if (this.mode === 'exam') return;
            if (!this.audio.duration) return;
            this.audio.currentTime = Math.max(0, Math.min(this.audio.duration, seconds));
        }

        setSpeed(rate) {
            this.playbackRate = rate;
            this.audio.defaultPlaybackRate = rate;
            this.audio.playbackRate = rate;
            // Highlight active speed pill
            document.querySelectorAll('.tlw-speed-pill').forEach(btn => {
                const val = parseFloat(btn.dataset.speed);
                btn.classList.toggle('bg-[#1a73e8]', val === rate);
                btn.classList.toggle('text-white', val === rate);
                btn.classList.toggle('bg-slate-100', val !== rate);
                btn.classList.toggle('dark:bg-slate-800', val !== rate);
            });
        }

        changeSpeed(direction) {
            const speeds = [0.75, 0.9, 1.0, 1.1, 1.25];
            let idx = speeds.indexOf(this.playbackRate);
            if (idx === -1) idx = 2;
            const newIdx = Math.max(0, Math.min(speeds.length - 1, idx + direction));
            this.setSpeed(speeds[newIdx]);
        }

        toggleLoop() {
            this.isLooping = !this.isLooping;
            const btn = document.getElementById('tlwLoopBtn');
            if (btn) {
                btn.classList.toggle('text-[#1a73e8]', this.isLooping);
                btn.classList.toggle('text-slate-400', !this.isLooping);
            }
        }

        changeVolume(delta) {
            this.volume = Math.max(0, Math.min(1, this.volume + delta));
            this.audio.volume = this.volume;
            try { localStorage.setItem('tlw_user_volume', this.volume); } catch(e) {}
            const slider = document.getElementById('tlwVolumeSlider');
            if (slider) slider.value = Math.round(this.volume * 100);
        }

        setVolume(percent) {
            this.volume = Math.max(0, Math.min(1, percent / 100));
            this.audio.volume = this.volume;
            try { localStorage.setItem('tlw_user_volume', this.volume); } catch(e) {}
        }

        updatePlayPauseButton() {
            const btn = document.getElementById('tlwPlayBtn');
            if (btn) {
                btn.innerHTML = this.isPlaying
                    ? '<i class="fa-solid fa-pause text-base"></i>'
                    : '<i class="fa-solid fa-play text-base ml-0.5"></i>';
            }
        }

        updateTimeDisplay() {
            const curEl = document.getElementById('tlwTimeCurrent');
            const durEl = document.getElementById('tlwTimeDuration');
            if (curEl) curEl.textContent = this.formatTime(this.currentTime, false);
            if (durEl) durEl.textContent = this.formatTime(this.duration, true);
        }

        formatTime(seconds, isDuration = false) {
            if (!Number.isFinite(seconds) || seconds <= 0) return isDuration ? '--:--' : '00:00';
            const m = Math.floor(seconds / 60);
            const s = Math.floor(seconds % 60);
            return `${m < 10 ? '0' : ''}${m}:${s < 10 ? '0' : ''}${s}`;
        }

        generateWaveformData() {
            this.audioWaveData = [];
            const barCount = 42;
            for (let i = 0; i < barCount; i++) {
                // Wave pattern ngẫu nhiên nhưng có nhịp điệu tự nhiên
                const h = 8 + Math.sin(i * 0.45) * 12 + Math.cos(i * 0.8) * 8 + (i % 3) * 3;
                this.audioWaveData.push(Math.max(6, Math.min(30, Math.round(h))));
            }
        }

        renderWaveform() {
            const container = document.getElementById('tlwWaveformContainer');
            if (!container) return;
            container.innerHTML = '';

            this.audioWaveData.forEach((height, idx) => {
                const bar = document.createElement('div');
                bar.className = 'w-1 rounded-full transition-colors cursor-pointer bg-slate-200 dark:bg-slate-700 hover:opacity-80';
                bar.style.height = `${height}px`;
                bar.dataset.index = idx;
                bar.onclick = (e) => {
                    e.stopPropagation();
                    const ratio = idx / this.audioWaveData.length;
                    if (this.duration) this.seekTo(ratio * this.duration);
                };
                container.appendChild(bar);
            });
            this.updateWaveformProgress();
        }

        updateWaveformProgress() {
            const container = document.getElementById('tlwWaveformContainer');
            if (!container || !this.duration) return;

            const progress = this.currentTime / this.duration;
            const barCount = container.children.length;
            const activeBars = Math.floor(progress * barCount);

            for (let i = 0; i < barCount; i++) {
                const bar = container.children[i];
                if (i <= activeBars) {
                    bar.className = 'w-1 rounded-full cursor-pointer bg-[#1a73e8] dark:bg-sky-400';
                } else {
                    bar.className = 'w-1 rounded-full cursor-pointer bg-slate-200 dark:bg-slate-700';
                }
            }
        }

        setTranscriptActiveLine(activeIdx) {
            const box = document.getElementById('tlwTranscriptBox');
            if (!box) return;
            const lineEls = box.querySelectorAll('.tlw-transcript-line');
            lineEls.forEach((el, idx) => {
                const isActive = (idx === activeIdx);
                el.classList.toggle('bg-indigo-100/90', isActive);
                el.classList.toggle('dark:bg-indigo-900/60', isActive);
                el.classList.toggle('ring-1', isActive);
                el.classList.toggle('ring-indigo-300', isActive);
                el.classList.toggle('dark:ring-indigo-700', isActive);
            });
        }

        updateTranscriptHighlight() {
            const box = document.getElementById('tlwTranscriptBox');
            if (!box || !this.duration || this.duration <= 0) return;

            const lineEls = box.querySelectorAll('.tlw-transcript-line');
            if (!lineEls.length) return;

            // Chỉ tô sáng theo audio khi có mảng per-line timestamps thật; tắt hoàn toàn chia giờ theo ký tự
            const hasRealTimestamps = Array.from(lineEls).some(el => el.dataset.start !== undefined);
            if (!hasRealTimestamps) return;

            let activeIdx = -1;
            if (this.isPlaying) {
                for (let i = 0; i < lineEls.length; i++) {
                    const start = parseFloat(lineEls[i].dataset.start);
                    const end = parseFloat(lineEls[i].dataset.end);
                    if (!Number.isNaN(start) && this.currentTime >= start && (Number.isNaN(end) || this.currentTime < end)) {
                        activeIdx = i;
                        break;
                    }
                }
            }
            this.setTranscriptActiveLine(activeIdx);
        }

        speakTranscriptLine(idx) {
            const box = document.getElementById('tlwTranscriptBox');
            if (!box) return;
            const targetEl = box.querySelector(`.tlw-transcript-line[data-line-index="${idx}"]`);
            if (!targetEl) return;

            const startTs = parseFloat(targetEl.dataset.start);
            if (!Number.isNaN(startTs) && this.mode !== 'exam' && this.audio && this.audio.src && this.duration > 0) {
                this.seekTo(startTs);
                this.play();
                this.setTranscriptActiveLine(idx);
                return;
            }

            if (this.audio && this.audio.src && this.duration > 0) {
                if (this.mode !== 'exam') {
                    this.seekTo(Math.max(0, Number.isNaN(startTs) ? 0 : startTs));
                    this.play();
                    this.setTranscriptActiveLine(idx);
                }
                return;
            }
            if (typeof window !== 'undefined' && typeof window.showToast === 'function') {
                window.showToast('🔇 Đoạn này chưa có mốc tua file thu âm người thật (0% giọng AI).');
            }
        }

        setLoopPointA() {
            if (this.mode === 'exam') return;
            this.loopA = Math.max(0, this.audio.currentTime || 0);
            if (this.loopB !== null && this.loopB <= this.loopA) this.loopB = null;
            this.updateABBarUI();
        }

        setLoopPointB() {
            if (this.mode === 'exam') return;
            const cur = this.audio.currentTime || 0;
            if (this.loopA === null) this.loopA = Math.max(0, cur - 3);
            this.loopB = Math.max(this.loopA + 0.5, cur);
            this.audio.currentTime = this.loopA;
            if (!this.isPlaying) this.play();
            this.updateABBarUI();
        }

        clearLoopAB() {
            this.loopA = null;
            this.loopB = null;
            this.updateABBarUI();
        }

        updateABBarUI() {
            const label = document.getElementById('tlwABStatus');
            if (!label) return;
            if (this.loopA !== null && this.loopB !== null) {
                label.textContent = `A-B: ${this.formatTime(this.loopA)} → ${this.formatTime(this.loopB)}`;
            } else if (this.loopA !== null) {
                label.textContent = `Điểm A: ${this.formatTime(this.loopA)} (bấm B để chốt)`;
            } else {
                label.textContent = 'Lặp đoạn A-B';
            }
        }

        toggleExamMode() {
            this.mode = this.mode === 'exam' ? 'practice' : 'exam';
            if (this.mode === 'exam') {
                this.clearLoopAB();
                this.showTranscript = false;
                this.showBilingual = false;
                this.showEvidence = false;
                this.setSpeed(1.0);
            }
            this.updateModeUI();
            this.renderCurrentQuestion();
        }

        updateModeUI() {
            const btn = document.getElementById('tlwModeBtn');
            if (btn) {
                btn.textContent = this.mode === 'exam' ? '🔒 Chế độ Thi Thật' : '🎧 Luyện Sâu';
                btn.classList.toggle('bg-rose-600', this.mode === 'exam');
                btn.classList.toggle('text-white', this.mode === 'exam');
            }
            const abBar = document.getElementById('tlwABBar');
            if (abBar) abBar.classList.toggle('hidden', this.mode === 'exam');
        }

        toggleStressCoach() {
            this.showStressCoach = !this.showStressCoach;
            if (!this.showTranscript) this.showTranscript = true;
            const currentItem = this.items[this.currentIndex];
            if (currentItem) this.updateLeftColumn(currentItem);
        }

        lookupSelectionWord(ev) {
            const sel = (window.getSelection ? window.getSelection().toString() : '').trim().replace(/[^a-zA-Z'-]/g, '');
            if (!sel || sel.length < 2) return;
            ev.preventDefault();
            ev.stopPropagation();
            if (typeof window.quickLookupDictionaryWord === 'function') {
                window.quickLookupDictionaryWord(sel);
            } else if (window.DictionaryEngine && typeof window.DictionaryEngine.lookupWord === 'function') {
                window.DictionaryEngine.lookupWord(sel).then(res => {
                    if (res && typeof showToast === 'function') {
                        showToast(`📖 ${res.headword || sel} ${res.ipa?.us ? `/${res.ipa.us}/` : ''}: ${res.mainMeaning || res.vi || ''}`);
                    }
                }).catch(() => {});
            }
        }

        // =========================================================================
        // TOP UTILITY BUTTON TOGGLES
        // =========================================================================
        toggleTranscript() {
            this.showTranscript = !this.showTranscript;
            const box = document.getElementById('tlwTranscriptBox');
            if (box) box.classList.toggle('hidden', !this.showTranscript);
            const btn = document.getElementById('tlwBtnTranscript');
            if (btn) {
                btn.classList.toggle('bg-slate-800', this.showTranscript);
                btn.classList.toggle('border-indigo-500', this.showTranscript);
                btn.classList.toggle('text-white', this.showTranscript);
            }
        }

        toggleBilingual() {
            this.showBilingual = !this.showBilingual;
            if (!this.showTranscript) this.toggleTranscript();
            else {
                const currentItem = this.items[this.currentIndex];
                if (currentItem) this.updateLeftColumn(currentItem);
            }
            const btn = document.getElementById('tlwBtnBilingual');
            if (btn) {
                btn.classList.toggle('bg-slate-800', this.showBilingual);
                btn.classList.toggle('border-indigo-500', this.showBilingual);
                btn.classList.toggle('text-white', this.showBilingual);
            }
        }

        toggleEvidence() {
            this.showEvidence = !this.showEvidence;
            if (!this.showTranscript) this.toggleTranscript();
            else {
                const currentItem = this.items[this.currentIndex];
                if (currentItem) this.updateLeftColumn(currentItem);
            }
            const btn = document.getElementById('tlwBtnEvidence');
            if (btn) {
                btn.classList.toggle('bg-slate-800', this.showEvidence);
                btn.classList.toggle('border-amber-500', this.showEvidence);
                btn.classList.toggle('text-amber-300', this.showEvidence);
            }
        }

        toggleExplanation() {
            this.showExplanation = !this.showExplanation;
            const box = document.getElementById('tlwExplanationBox');
            if (box) box.classList.toggle('hidden', !this.showExplanation);
            const btn = document.getElementById('tlwBtnExplanation');
            if (btn) {
                btn.classList.toggle('bg-amber-500/30', this.showExplanation);
                btn.classList.toggle('border-amber-400', this.showExplanation);
            }
        }

        openDictation() {
            const currentItem = this.items[this.currentIndex];
            if (typeof switchTab === 'function') {
                this.close();
                switchTab('nghe-chinh-ta');
            }
        }

        toggleVocab() {
            const currentItem = this.items[this.currentIndex];
            const modal = document.getElementById('tlwVocabModal');
            if (!modal) return;
            modal.classList.toggle('hidden');

            const vocabContainer = document.getElementById('tlwVocabModalBody');
            if (!vocabContainer) return;

            let words = currentItem.key_vocab || [];
            if (!words.length && currentItem.questions) {
                currentItem.questions.forEach(q => {
                    if (q.key_vocab) words.push(...q.key_vocab);
                });
            }

            if (!words.length) {
                vocabContainer.innerHTML = '<p class="text-xs text-slate-500 italic">Chưa có danh sách từ vựng riêng cho câu này.</p>';
                return;
            }

            vocabContainer.innerHTML = words.map(w => `
                <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-between">
                    <div>
                        <div class="font-bold text-xs sm:text-sm text-indigo-600 dark:text-indigo-400">${w.word} <span class="font-mono text-slate-400 text-xs font-normal">${w.ipa || ''}</span></div>
                        <div class="text-xs text-slate-600 dark:text-slate-300 font-medium">${w.meaning}</div>
                    </div>
                    <button onclick="if(typeof saveWordToNotebook==='function') saveWordToNotebook('${w.word.replace(/'/g, "\\'")}')" class="px-2.5 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold transition flex items-center gap-1">
                        <i class="fa-regular fa-bookmark"></i> Lưu
                    </button>
                </div>
            `).join('');
        }

        openTakeNote() {
            if (window.FloatingTakeNote && typeof window.FloatingTakeNote.open === 'function') {
                const curItem = this.items ? this.items[this.currentIndex] : null;
                let qNum = '';
                if (curItem) {
                    qNum = curItem.qNum || (curItem.part === 2 ? 7 + this.currentIndex : this.currentIndex + 1);
                }
                const testName = this.testTitle || this.title || 'Ngân hàng độc lập';
                const snippet = qNum ? `<strong>[Ghi chú Listening Part ${this.part} - Câu ${qNum} · ${testName}]:</strong><br>` : '';
                window.FloatingTakeNote.open({ snippet });
            } else if (typeof openTakeNoteDrawer === 'function') {
                openTakeNoteDrawer();
            } else if (typeof switchTab === 'function') {
                switchTab('take-note');
            }
        }

        // =========================================================================
        // PALETTE LƯỚI CÂU HỎI (POPUP QUESTION GRID)
        // =========================================================================
        openPalette() {
            const modal = document.getElementById('tlwPaletteModal');
            if (!modal) return;
            modal.classList.remove('hidden');

            const gridContainer = document.getElementById('tlwPaletteGrid');
            if (!gridContainer) return;
            gridContainer.innerHTML = '';

            this.items.forEach((item, idx) => {
                const isSet = item.questions && Array.isArray(item.questions) && item.questions.length > 0;
                if (!isSet) {
                    const qNum = item.qNum || (item.part === 2 ? 7 + idx : idx + 1);
                    const isAnswered = this.answeredState[item.id];
                    const isCurrent = idx === this.currentIndex;

                    const btn = document.createElement('button');
                    let btnClass = 'w-10 h-10 rounded-xl font-bold text-xs flex items-center justify-center transition border cursor-pointer';

                    if (isAnswered) {
                        btnClass += isAnswered.isCorrect ? ' bg-emerald-500 text-white border-emerald-600' : ' bg-rose-500 text-white border-rose-600';
                    } else if (isCurrent) {
                        btnClass += ' bg-blue-50 text-[#1a73e8] border-[#1a73e8] ring-2 ring-blue-300';
                    } else {
                        btnClass += ' bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-[#1a73e8]';
                    }

                    btn.className = btnClass;
                    btn.textContent = qNum;
                    btn.onclick = () => {
                        this.currentIndex = idx;
                        this.renderCurrentQuestion();
                        modal.classList.add('hidden');
                    };
                    gridContainer.appendChild(btn);
                } else {
                    const qRange = item.qRange || (item.questions[0]?.qNum ? `${item.questions[0].qNum}-${item.questions[item.questions.length - 1].qNum}` : `Q${idx}`);
                    const isCurrent = idx === this.currentIndex;

                    const setBox = document.createElement('div');
                    setBox.className = `p-2.5 rounded-xl border ${isCurrent ? 'border-[#1a73e8] ring-2 ring-blue-300/40 bg-blue-50/40' : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800'} space-y-1.5 cursor-pointer`;
                    
                    setBox.innerHTML = `
                        <div class="flex items-center justify-between text-[11px] font-bold text-slate-500">
                            <span>Part ${item.part || 3}</span>
                            <span class="text-[#1a73e8]">Q${qRange}</span>
                        </div>
                        <div class="flex items-center gap-1.5">
                            ${(item.questions || []).map((q, qSubIdx) => {
                                const qState = this.answeredState[q.id];
                                let colorClass = 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200';
                                if (qState) {
                                    colorClass = qState.isCorrect ? 'bg-emerald-500 text-white' : 'bg-rose-500 text-white';
                                }
                                return `<span class="w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center ${colorClass}">${q.qNum || (qSubIdx + 1)}</span>`;
                            }).join('')}
                        </div>
                    `;

                    setBox.onclick = () => {
                        this.currentIndex = idx;
                        this.renderCurrentQuestion();
                        modal.classList.add('hidden');
                    };
                    gridContainer.appendChild(setBox);
                }
            });
        }
    }

    // Export singleton instance ra window
    window.ToeicListeningWorkstation = new ToeicListeningWorkstation();

})(window, document);
