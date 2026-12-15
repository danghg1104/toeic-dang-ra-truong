        (function() {
            // 1. Đồng bộ lời chào buổi Sáng / Chiều / Tối ngay tức thì (không bị chớp "Chào buổi sáng!" vào ban đêm)
            const hr = new Date().getHours();
            const greetPrefix = hr >= 5 && hr < 11 ? 'Chào buổi sáng' : (hr >= 11 && hr < 18 ? 'Chào buổi chiều' : 'Chào buổi tối');
            const hdrGreet = document.getElementById('sanhGreetingPrefix');
            if (hdrGreet) hdrGreet.textContent = greetPrefix + ',';
            const mascotBubble = document.getElementById('heroMascotSpeechText');
            if (mascotBubble && /Chào buổi sáng!/.test(mascotBubble.textContent)) {
                mascotBubble.textContent = greetPrefix + ' bạn! Cùng tiếp tục lộ trình học nhé!';
            }

            // 2. macOS Floating Dock — 60-120fps Continuous Cosine Wave + Spring Lerp + Bounce
            const dock = document.getElementById('macosFloatingDock');
            const items = dock ? Array.from(dock.querySelectorAll('.mac-dock-item')) : [];
            const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
            const curScales = items.map(() => 1);
            const targetScales = items.map(() => 1);
            let pointerX = null;
            let rafId = 0;

            function stepDockSpring() {
                let moving = false;
                const lerpFactor = pointerX === null ? 0.38 : 0.26;
                for (let i = 0; i < items.length; i++) {
                    const diff = targetScales[i] - curScales[i];
                    if (Math.abs(diff) > 0.002) {
                        curScales[i] += diff * lerpFactor;
                        moving = true;
                    } else {
                        curScales[i] = targetScales[i];
                    }
                    items[i].style.setProperty('--dock-s', curScales[i].toFixed(3));
                }
                if (moving) {
                    rafId = requestAnimationFrame(stepDockSpring);
                } else {
                    rafId = 0;
                    if (pointerX === null && dock) dock.classList.remove('is-tracking');
                }
            }

            function updateDockTargets() {
                if (!dock || window.innerWidth < 768 || pointerX === null) {
                    for (let i = 0; i < items.length; i++) targetScales[i] = 1;
                } else {
                    const radius = 156;
                    const peakBoost = (reducedMotion && reducedMotion.matches) ? 0.42 : 0.5;
                    for (let i = 0; i < items.length; i++) {
                        const r = items[i].getBoundingClientRect();
                        const center = r.left + r.width / 2;
                        const dist = Math.abs(pointerX - center);
                        if (dist < radius) {
                            const wave = Math.pow((1 + Math.cos((Math.PI * dist) / radius)) * 0.5, 1.35);
                            targetScales[i] = 1 + peakBoost * wave;
                        } else {
                            targetScales[i] = 1;
                        }
                    }
                }
                if (!rafId) rafId = requestAnimationFrame(stepDockSpring);
            }

            if (dock) {
                const resetDockTracking = () => {
                    pointerX = null;
                    updateDockTargets();
                };
                dock.addEventListener('pointermove', (ev) => {
                    if (ev.pointerType === 'touch' || window.innerWidth < 768) return;
                    pointerX = ev.clientX;
                    dock.classList.add('is-tracking');
                    updateDockTargets();
                });
                dock.addEventListener('pointerleave', resetDockTracking);
                dock.addEventListener('pointercancel', resetDockTracking);
                window.addEventListener('blur', resetDockTracking);
                dock.addEventListener('scroll', () => {
                    const atEnd = dock.scrollLeft + dock.clientWidth >= dock.scrollWidth - 8;
                    dock.classList.toggle('is-scrolled-end', atEnd);
                }, { passive: true });
                items.forEach((btn) => {
                    btn.addEventListener('click', () => {
                        resetDockTracking();
                        if (window.UIMotion && window.UIMotion.sound) window.UIMotion.sound.pop();
                        if (!reducedMotion || !reducedMotion.matches) {
                            btn.classList.remove('is-bouncing');
                            void btn.offsetWidth;
                            btn.classList.add('is-bouncing');
                            setTimeout(() => btn.classList.remove('is-bouncing'), 600);
                        }
                    });
                });
            }

            // 3. macOS Top Menu Bar Sync + Clock + Sound/Theme Controls
            const APP_TITLES = {
                'hom-nay': 'Tổng quan',
                'lo-trinh': 'Lộ trình cá nhân',
                'nghe': 'Phòng Luyện Nghe',
                'doc': 'Phòng Luyện Đọc',
                'ngu-phap': 'Ngữ pháp trọng tâm',
                'tu-vung': 'Kho Từ vựng',
                'pvp-arena': 'Đấu trường PvP 1v1',
                'thi-thu': 'Thi thử Full Test',
                'bay-de-thi': 'Bộ bẫy kinh điển',
                'take-note': 'Sổ tay Take Note',
                'tu-dien': 'Từ điển Anh – Việt',
                'tai-khoan': 'Tài khoản & Mục tiêu'
            };

            function syncMenuBarIcons() {
                const isDark = document.documentElement.classList.contains('dark');
                const thIcon = document.getElementById('macosMenuThemeIcon');
                if (thIcon) thIcon.className = isDark ? 'fa-solid fa-moon text-[12px] text-amber-300' : 'fa-regular fa-sun text-[12px] text-amber-600';
            }

            function updateMenuClock() {
                const el = document.getElementById('macosMenuClock');
                if (!el) return;
                const d = new Date();
                const days = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
                el.textContent = `${days[d.getDay()]} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
            }
            updateMenuClock();
            setInterval(updateMenuClock, 15000);
            syncMenuBarIcons();
            new MutationObserver(syncMenuBarIcons).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

            window.syncMacosDockActive = function(tabId) {
                const map = {
                    'hoc-tu-vung': 'tu-vung',
                    'vocabulary-study': 'tu-vung',
                    'vocabulary-match': 'tu-vung',
                    'tu-vung-phim': 'tu-vung',
                    'boc-bang-audio': 'nghe',
                    'nghe-chinh-ta': 'nghe',
                    'bay-de-thi': 'thi-thu'
                };
                const resolved = map[tabId] || tabId || 'hom-nay';
                const lbl = document.getElementById('macosActiveAppLabel');
                if (lbl) lbl.textContent = APP_TITLES[tabId] || APP_TITLES[resolved] || 'TOEIC OS';
                items.forEach(el => {
                    const isActive = el.getAttribute('data-tab') === resolved;
                    el.classList.toggle('is-active', isActive);
                    if (isActive) {
                        el.setAttribute('aria-current', 'page');
                        if (window.innerWidth < 768) {
                            try { el.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' }); } catch (e) {}
                        }
                    } else {
                        el.removeAttribute('aria-current');
                    }
                });
            };

            // 4. macOS Spotlight Command Palette (Ctrl+K / ⌘K + Native <dialog>)
            const spotlightDlg = document.getElementById('macosSpotlightDialog');
            const spotlightInput = document.getElementById('macosSpotlightInput');
            const spotlightList = document.getElementById('macosSpotlightList');
            let spotIdx = 0;

            const SPOTLIGHT_ACTIONS = [
                { title: 'Tổng quan & Hôm nay', sub: 'Trang chủ, nhiệm vụ ngày và Test chẩn đoán', icon: 'fa-solid fa-house text-blue-600', run: () => switchTab('hom-nay') },
                { title: 'Lộ trình cá nhân 6 chặng', sub: 'Theo dõi tiến độ mục tiêu TOEIC', icon: 'fa-solid fa-arrow-turn-up text-emerald-600', run: () => switchTab('lo-trinh') },
                { title: 'Phòng Luyện Nghe (Part 1–4 & Bóc băng)', sub: 'Luyện nghe chuẩn ETS & chép chính tả', icon: 'fa-solid fa-headphones text-teal-600', run: () => switchTab('nghe') },
                { title: 'Phòng Luyện Đọc (Part 5–7)', sub: 'Đọc hiểu song ngữ & dẫn chứng', icon: 'fa-solid fa-book-open text-emerald-700', run: () => switchTab('doc') },
                { title: 'Ngữ pháp trọng tâm (8 chuyên đề · 49 bài)', sub: 'Lý thuyết chuẩn nền tảng & bài tập thực hành', icon: 'fa-solid fa-spell-check text-teal-700', run: () => switchTab('ngu-phap') },
                { title: 'Kho Từ vựng FSRS & Flashcard', sub: 'Ôn từ vựng lặp lại ngắt quãng', icon: 'fa-solid fa-clone text-purple-600', run: () => switchTab('tu-vung') },
                { title: 'Thi thử Full Test ETS 2026', sub: 'Đề thi chuẩn 200 câu bấm giờ', icon: 'fa-solid fa-bolt text-amber-600', run: () => switchTab('thi-thu') },
                { title: 'Bộ Bẫy Đề Thi Kinh Điển', sub: 'Tổng hợp bẫy ngữ pháp & nghe hay sai', icon: 'fa-solid fa-triangle-exclamation text-red-600', run: () => switchTab('bay-de-thi') },
                { title: 'Sổ tay Take Note', sub: 'Ghi chú học tập cá nhân hóa', icon: 'fa-solid fa-book-open-reader text-amber-700', run: () => switchTab('take-note') },
                { title: 'Từ điển Anh – Việt tích hợp', sub: 'Tra từ, phiên âm IPA & ví dụ', icon: 'fa-solid fa-book-atlas text-sky-600', run: () => switchTab('tu-dien') },
                { title: 'HSK 0 · Pinyin & Viết Chữ Hán Từng Nét', sub: 'Tập viết 3.000 chữ Hán chuẩn bút thuận & nghe 4 thanh điệu', icon: 'fa-solid fa-pen-nib text-rose-600', run: () => window.openHskStudio && window.openHskStudio({ tab: 'strokes' }) },
                { title: 'HSK 1–9 · Từ Vựng, Mạng Chữ & Ngữ Pháp', sub: '11.092 từ HSK 3.0/2025, 573 ngữ pháp bấm tra từ & Sổ SRS', icon: 'fa-solid fa-language text-amber-600', run: () => window.openHskStudio && window.openHskStudio({ tab: 'vocab' }) },
                { title: 'HSK · Ôn Tập Sổ SRS Tiếng Trung', sub: 'Thuật toán FSRS v5 nhắc ôn từ & chữ Hán đúng hạn', icon: 'fa-solid fa-brain text-emerald-600', run: () => window.openHskStudio && window.openHskStudio({ tab: 'srs' }) },
                { title: 'HSK 1–9 · Test Định Bậc & Radar 5 Kỹ Năng', sub: 'Chẩn đoán trình độ HSK 0→9 và vẽ biểu đồ 5 trục năng lực', icon: 'fa-solid fa-bullseye text-rose-600', run: () => window.openHskStudio && window.openHskStudio({ tab: 'placement' }) },
                { title: 'HSK · Phòng Đọc Chia Đôi & Sắp Xếp Câu', sub: 'Bôi vàng dẫn chứng + bấm tra từ trực tiếp trên đoạn văn', icon: 'fa-solid fa-newspaper text-amber-600', run: () => window.openHskStudio && window.openHskStudio({ tab: 'exam' }) },
                { title: 'Hỏi Trợ lý Gia sư Mây AI', sub: 'Giải thích ngữ pháp & mẹo 3 giây', icon: 'fa-solid fa-wand-magic-sparkles text-purple-600', run: () => typeof openAITutorModal === 'function' && openAITutorModal() },
                { title: 'Chuyển giao diện Sáng / Tối', sub: 'Đổi nhanh chế độ nền Sáng hoặc Tối', icon: 'fa-solid fa-circle-half-stroke text-slate-600', run: () => typeof toggleDarkMode === 'function' && toggleDarkMode() }
            ];

            function getFilteredSpot() {
                const q = (spotlightInput ? spotlightInput.value : '').trim().toLowerCase();
                if (!q) return SPOTLIGHT_ACTIONS;
                return SPOTLIGHT_ACTIONS.filter(a => (a.title + ' ' + a.sub).toLowerCase().includes(q));
            }

            function renderSpotlight() {
                if (!spotlightList) return;
                const arr = getFilteredSpot();
                if (spotIdx >= arr.length) spotIdx = 0;
                spotlightList.innerHTML = arr.length
                    ? arr.map((item, i) => `
                        <button type="button" data-spot-idx="${i}" class="spotlight-item ${i === spotIdx ? 'is-selected' : ''} w-full px-3 py-2.5 rounded-xl flex items-center gap-3 text-left transition cursor-pointer">
                            <span class="w-8 h-8 rounded-xl bg-black/5 dark:bg-white/10 flex items-center justify-center shrink-0">
                                <i class="${item.icon} text-sm" aria-hidden="true"></i>
                            </span>
                            <span class="min-w-0 flex-1">
                                <span class="block font-extrabold text-slate-900 dark:text-white truncate">${item.title}</span>
                                <span class="block text-[11px] text-slate-500 dark:text-slate-400 truncate">${item.sub}</span>
                            </span>
                            <span class="text-[10px] font-mono opacity-55">↵</span>
                        </button>
                    `).join('')
                    : '<div class="p-6 text-center text-slate-400 font-semibold">Không tìm thấy mục phù hợp.</div>';
            }

            function runSpotItem(i) {
                const arr = getFilteredSpot();
                const picked = arr[i];
                if (!picked) return;
                if (spotlightDlg && spotlightDlg.open) spotlightDlg.close();
                picked.run();
            }

            if (spotlightList) {
                spotlightList.addEventListener('click', (ev) => {
                    const btn = ev.target.closest('[data-spot-idx]');
                    if (btn) runSpotItem(parseInt(btn.getAttribute('data-spot-idx'), 10));
                });
            }
            if (spotlightInput) {
                spotlightInput.addEventListener('input', () => { spotIdx = 0; renderSpotlight(); });
                spotlightInput.addEventListener('keydown', (ev) => {
                    const arr = getFilteredSpot();
                    if (!arr.length) return;
                    if (ev.key === 'ArrowDown') { ev.preventDefault(); spotIdx = (spotIdx + 1) % arr.length; renderSpotlight(); }
                    else if (ev.key === 'ArrowUp') { ev.preventDefault(); spotIdx = (spotIdx - 1 + arr.length) % arr.length; renderSpotlight(); }
                    else if (ev.key === 'Enter') { ev.preventDefault(); runSpotItem(spotIdx); }
                });
            }

            // Fallback light-dismiss cho trình duyệt chưa hỗ trợ <dialog closedby="any">
            if (spotlightDlg && typeof HTMLDialogElement !== 'undefined' && !('closedBy' in HTMLDialogElement.prototype)) {
                spotlightDlg.addEventListener('click', (event) => {
                    if (event.target !== spotlightDlg) return;
                    const rect = spotlightDlg.getBoundingClientRect();
                    const inside = rect.top <= event.clientY && event.clientY <= rect.top + rect.height && rect.left <= event.clientX && event.clientX <= rect.left + rect.width;
                    if (!inside) spotlightDlg.close();
                });
            }

            window.openMacosSpotlight = function() {
                if (!spotlightDlg) return;
                if (spotlightInput) spotlightInput.value = '';
                spotIdx = 0;
                renderSpotlight();
                if (!spotlightDlg.open) spotlightDlg.showModal();
                if (spotlightInput) spotlightInput.focus();
            };

            document.addEventListener('keydown', (ev) => {
                if ((ev.metaKey || ev.ctrlKey) && ev.key.toLowerCase() === 'k') {
                    ev.preventDefault();
                    if (spotlightDlg && spotlightDlg.open) spotlightDlg.close();
                    else window.openMacosSpotlight();
                }
            });
        })();
;
        (function() {
            let currentPomoMode = 'work';
            let currentAmbient = 'lofi';
            let isPomodoroPaused = false;
            let customWorkMinutes = 25;

            window.adjustPomodoroMinutes = function(delta) {
                const newMins = Math.max(1, Math.min(180, customWorkMinutes + delta));
                window.setPomodoroMinutes(newMins);
            };

            window.setPomodoroMinutes = function(mins) {
                customWorkMinutes = Math.max(1, Math.min(180, parseInt(mins) || 25));
                const input = document.getElementById('pomoCustomMinutesInput');
                if (input) input.value = customWorkMinutes;
                const label = document.getElementById('pomoDurationLabel');
                if (label) label.textContent = customWorkMinutes + ' phút';

                // Highlight active preset
                [15, 25, 30, 45, 60].forEach(m => {
                    const btn = document.getElementById('pomoPreset' + m);
                    if (btn) {
                        if (m === customWorkMinutes) {
                            btn.className = 'py-1 rounded-xl text-[11px] font-extrabold bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border border-rose-300 dark:border-rose-800 transition text-center cursor-pointer shadow-xs';
                        } else {
                            btn.className = 'py-1 rounded-xl text-[11px] font-bold bg-white dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:text-rose-600 border border-slate-200 dark:border-slate-600 transition text-center cursor-pointer';
                        }
                    }
                });

                // Update display if not running
                if (window.WebAudioMicroEngine && !window.WebAudioMicroEngine.pomodoroIsRunning) {
                    const sec = customWorkMinutes * 60;
                    const mm = String(Math.floor(sec / 60)).padStart(2, '0');
                    const ss = String(sec % 60).padStart(2, '0');
                    const disp = document.getElementById('pomodoroCountdownDisplay');
                    const quick = document.getElementById('quickPomodoroTimeDisplay');
                    if (disp) disp.textContent = `${mm}:${ss}`;
                    if (quick) quick.textContent = `${mm}:${ss}`;
                    window.WebAudioMicroEngine.setPomodoroSeconds(sec);
                } else if (window.WebAudioMicroEngine && window.WebAudioMicroEngine.pomodoroIsRunning) {
                    // Nếu đang chạy và bấm nút chỉnh, cộng/trừ trực tiếp
                    const deltaSec = (customWorkMinutes * 60) - window.WebAudioMicroEngine.pomodoroRemaining;
                    if (deltaSec !== 0) {
                        window.WebAudioMicroEngine.addPomodoroSeconds(deltaSec);
                        if (typeof showToast === 'function') {
                            showToast(`⏱️ Đã điều chỉnh phiên học sang ${customWorkMinutes} phút!`);
                        }
                    }
                }
            };

            window.onPomodoroCustomInputChange = function(val) {
                const parsed = parseInt(val);
                if (parsed && parsed >= 1 && parsed <= 180) {
                    window.setPomodoroMinutes(parsed);
                }
            };

            window.togglePomodoroHudModal = function() {
                const m = document.getElementById('pomodoroHudModal');
                if (!m) return;
                if (m.classList.contains('hidden')) {
                    m.classList.remove('hidden');
                    m.classList.add('flex');
                } else {
                    m.classList.add('hidden');
                    m.classList.remove('flex');
                }
            };

            window.setPomodoroMode = function(mode) {
                currentPomoMode = mode;
                isPomodoroPaused = false;
                if (window.WebAudioMicroEngine) {
                    window.WebAudioMicroEngine.stopPomodoro();
                    window.WebAudioMicroEngine.stopExamSoundscape();
                }
                const startBtn = document.getElementById('pomoStartBtn');
                const pauseBtn = document.getElementById('pomoPauseBtn');
                if (startBtn) startBtn.classList.remove('hidden');
                if (pauseBtn) pauseBtn.classList.add('hidden');

                const btnWork = document.getElementById('pomoBtnWork');
                const btnBreak = document.getElementById('pomoBtnBreak');
                const btnExam = document.getElementById('pomoBtnExam');
                const display = document.getElementById('pomodoroCountdownDisplay');

                [btnWork, btnBreak, btnExam].forEach(b => {
                    if (b) {
                        b.className = 'py-2 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-300 transition text-center cursor-pointer hover:text-slate-900';
                    }
                });

                if (mode === 'work') {
                    if (btnWork) btnWork.className = 'py-2 rounded-xl text-xs font-extrabold transition text-center cursor-pointer bg-white dark:bg-slate-700 text-rose-600 shadow-xs';
                    if (display) display.textContent = '25:00';
                } else if (mode === 'break') {
                    if (btnBreak) btnBreak.className = 'py-2 rounded-xl text-xs font-extrabold transition text-center cursor-pointer bg-white dark:bg-slate-700 text-emerald-600 shadow-xs';
                    if (display) display.textContent = '05:00';
                } else if (mode === 'exam') {
                    if (btnExam) btnExam.className = 'py-2 rounded-xl text-xs font-extrabold transition text-center cursor-pointer bg-white dark:bg-slate-700 text-indigo-600 shadow-xs';
                    if (display) display.textContent = '60:00';
                }
            };

            window.handlePomodoroStart = function() {
                const startBtn = document.getElementById('pomoStartBtn');
                const pauseBtn = document.getElementById('pomoPauseBtn');
                if (startBtn) startBtn.classList.add('hidden');
                if (pauseBtn) pauseBtn.classList.remove('hidden');

                if (window.WebAudioMicroEngine) {
                    if (currentPomoMode === 'exam') {
                        if (isPomodoroPaused && window.WebAudioMicroEngine.examRemaining > 0 && typeof window.WebAudioMicroEngine.resumeExamSoundscape === 'function') {
                            isPomodoroPaused = false;
                            window.WebAudioMicroEngine.resumeExamSoundscape(({ formattedTime, isUrgent }) => {
                                const d = document.getElementById('pomodoroCountdownDisplay');
                                const q = document.getElementById('quickPomodoroTimeDisplay');
                                if (d) d.textContent = formattedTime;
                                if (q) q.textContent = formattedTime;
                                if (isUrgent && d) d.classList.add('text-rose-600', 'animate-pulse');
                            });
                        } else {
                            isPomodoroPaused = false;
                            window.WebAudioMicroEngine.startExamSoundscape(3600, ({ formattedTime, isUrgent }) => {
                                const d = document.getElementById('pomodoroCountdownDisplay');
                                const q = document.getElementById('quickPomodoroTimeDisplay');
                                if (d) d.textContent = formattedTime;
                                if (q) q.textContent = formattedTime;
                                if (isUrgent && d) d.classList.add('text-rose-600', 'animate-pulse');
                            });
                        }
                    } else {
                        if (isPomodoroPaused && window.WebAudioMicroEngine.pomodoroRemaining > 0) {
                            isPomodoroPaused = false;
                            window.WebAudioMicroEngine.resumePomodoro(({ formattedTime }) => {
                                const d = document.getElementById('pomodoroCountdownDisplay');
                                const q = document.getElementById('quickPomodoroTimeDisplay');
                                if (d) d.textContent = formattedTime;
                                if (q) q.textContent = formattedTime;
                            }, () => {
                                isPomodoroPaused = false;
                                if (startBtn) startBtn.classList.remove('hidden');
                                if (pauseBtn) pauseBtn.classList.add('hidden');
                            });
                        } else {
                            isPomodoroPaused = false;
                            window.WebAudioMicroEngine.setAmbient(currentAmbient);
                            const durationSeconds = (currentPomoMode === 'work') ? (customWorkMinutes * 60) : null;
                            const customSec = (currentPomoMode === 'work') ? (customWorkMinutes * 60) : null;
                            window.WebAudioMicroEngine.startPomodoro(currentPomoMode, ({ formattedTime }) => {
                                const d = document.getElementById('pomodoroCountdownDisplay');
                                const q = document.getElementById('quickPomodoroTimeDisplay');
                                if (d) d.textContent = formattedTime;
                                if (q) q.textContent = formattedTime;
                            }, () => {
                                isPomodoroPaused = false;
                                if (startBtn) startBtn.classList.remove('hidden');
                                if (pauseBtn) pauseBtn.classList.add('hidden');
                            }, customSec);
                        }
                    }
                }
            };

            window.handlePomodoroPause = function() {
                const startBtn = document.getElementById('pomoStartBtn');
                const pauseBtn = document.getElementById('pomoPauseBtn');
                if (startBtn) startBtn.classList.remove('hidden');
                if (pauseBtn) pauseBtn.classList.add('hidden');

                isPomodoroPaused = true;
                if (window.WebAudioMicroEngine) {
                    if (currentPomoMode === 'exam') {
                        if (typeof window.WebAudioMicroEngine.pauseExamSoundscape === 'function') {
                            window.WebAudioMicroEngine.pauseExamSoundscape();
                        } else {
                            window.WebAudioMicroEngine.stopExamSoundscape();
                        }
                    } else {
                        window.WebAudioMicroEngine.pausePomodoro();
                    }
                }
            };

            window.handlePomodoroReset = function() {
                isPomodoroPaused = false;
                window.handlePomodoroPause();
                if (window.WebAudioMicroEngine) {
                    window.WebAudioMicroEngine.stopPomodoro();
                    window.WebAudioMicroEngine.stopExamSoundscape();
                }
                window.setPomodoroMode(currentPomoMode);
                const q = document.getElementById('quickPomodoroTimeDisplay');
                if (q) q.textContent = (currentPomoMode === 'break') ? '05:00' : ((currentPomoMode === 'exam') ? '60:00' : '25:00');
            };

            window.changeAmbientChannel = function(ch) {
                currentAmbient = ch;
                const buttons = {
                    lofi: document.getElementById('ambientBtnLofi'),
                    rain: document.getElementById('ambientBtnRain'),
                    cafe: document.getElementById('ambientBtnCafe'),
                    none: document.getElementById('ambientBtnNone')
                };

                const names = {
                    lofi: 'Lo-fi Beat',
                    rain: 'Mưa rơi hiên nhà',
                    cafe: 'Quán cà phê yên tĩnh',
                    none: 'Đã tắt'
                };

                Object.keys(buttons).forEach(k => {
                    const b = buttons[k];
                    if (!b) return;
                    if (k === ch) {
                        b.className = 'p-2 rounded-xl text-center bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 text-xs font-bold transition border border-indigo-200 dark:border-indigo-800 cursor-pointer';
                    } else {
                        b.className = 'p-2 rounded-xl text-center bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-medium transition hover:bg-slate-100 dark:hover:bg-slate-600 cursor-pointer';
                    }
                });

                const nameEl = document.getElementById('pomoActiveAmbientName');
                if (nameEl) nameEl.textContent = names[ch] || ch;

                if (window.WebAudioMicroEngine) {
                    window.WebAudioMicroEngine.setAmbient(ch);
                }
            };
        })();
;
        (function() {
            // Adaptive Test State Controller
            let adaptiveEngine = null;
            let adpTimer = null;
            let currentSelectedOption = null;

            window.openAdaptiveTestModal = function() {
                const modal = document.getElementById('toeicAdaptiveTestModal');
                if (!modal) return;
                modal.classList.remove('hidden');

                if (window.ToeicAdaptiveEngine) {
                    adaptiveEngine = new window.ToeicAdaptiveEngine();
                    const q1 = adaptiveEngine.startTest();
                    renderAdaptiveQuestion(q1);
                    startAdaptiveTimer();
                    document.getElementById('adpQuestionView').classList.remove('hidden');
                    document.getElementById('adpTestingFooter').classList.remove('hidden');
                    document.getElementById('adpResultsView').classList.add('hidden');
                }
            };

            window.closeAdaptiveTestModal = function() {
                const modal = document.getElementById('toeicAdaptiveTestModal');
                if (modal) modal.classList.add('hidden');
                if (adpTimer) {
                    clearInterval(adpTimer);
                    adpTimer = null;
                }
            };

            function startAdaptiveTimer() {
                if (adpTimer) clearInterval(adpTimer);
                const timerText = document.getElementById('adpTimerText');
                const pill = document.getElementById('adpCountdownPill');

                adpTimer = setInterval(() => {
                    if (!adaptiveEngine) return;
                    const remaining = adaptiveEngine.getTimeRemaining();
                    const mins = Math.floor(remaining / 60);
                    const secs = remaining % 60;
                    if (timerText) {
                        timerText.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
                    }
                    if (remaining <= 120 && pill) {
                        pill.classList.add('animate-pulse', 'bg-rose-950/80', 'text-rose-400', 'border-rose-800');
                    }
                    if (remaining <= 0) {
                        clearInterval(adpTimer);
                        finishAdaptiveTest();
                    }
                }, 1000);
            }

            function renderAdaptiveQuestion(q) {
                if (!q) {
                    finishAdaptiveTest();
                    return;
                }
                currentSelectedOption = null;
                const qNumBadge = document.getElementById('adpQuestionNumBadge');
                const partBadge = document.getElementById('adpPartBadge');
                const tierBadge = document.getElementById('adpTierBadge');
                const promptEl = document.getElementById('adpQuestionPrompt');
                const ctxEl = document.getElementById('adpContextContainer');
                const optionsCont = document.getElementById('adpOptionsContainer');
                const feedbackEl = document.getElementById('adpFeedbackBanner');
                const submitBtn = document.getElementById('adpSubmitBtn');

                if (feedbackEl) feedbackEl.classList.add('hidden');
                if (submitBtn) {
                    submitBtn.disabled = true;
                    submitBtn.textContent = 'Xác nhận & Câu tiếp';
                }

                if (qNumBadge) qNumBadge.textContent = `Câu ${(q.totalAnswered || 0) + 1} / 18`;
                if (partBadge) partBadge.textContent = `Part ${q.part}`;
                if (tierBadge) tierBadge.textContent = `Tier ${q.tier}`;
                if (promptEl) promptEl.textContent = q.q;

                // Live ability indicators
                const liveTheta = document.getElementById('adpThetaLive');
                const liveSe = document.getElementById('adpSeLive');
                if (liveTheta && adaptiveEngine) liveTheta.textContent = adaptiveEngine.theta.toFixed(2);
                if (liveSe && adaptiveEngine) liveSe.textContent = adaptiveEngine.standardError.toFixed(2);

                // Context display
                if (ctxEl) {
                    const isListening = (q.part >= 1 && q.part <= 4);
                    const dialogue = q.dialogue || q.talk;
                    const readingCtx = q.passage || q.graphic;
                    if (isListening) {
                        window._currentAdpAudioText = dialogue || q.q || '';
                        window._currentAdpAudioUrl = q.audio_url || q.audio || '';
                        ctxEl.innerHTML = `
                            <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-3.5 rounded-2xl bg-gradient-to-r from-indigo-50/80 to-blue-50/60 dark:from-slate-800 dark:to-indigo-950/40 border border-indigo-200/80 dark:border-indigo-900/50">
                                <div class="flex items-center gap-2.5 min-w-0">
                                    <div class="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                                        <i class="fa-solid fa-headphones text-xs animate-pulse"></i>
                                    </div>
                                    <div>
                                        <div class="text-xs font-bold text-slate-800 dark:text-slate-200">Âm thanh hội thoại Part ${q.part}</div>
                                        <div class="text-[11px] text-slate-500 dark:text-slate-400">Bản bóc băng ẩn trong khi làm bài, chỉ xem khi chữa bài</div>
                                    </div>
                                </div>
                                <button type="button" id="adpAudioPlayBtn" onclick="window.playAdaptiveListeningAudio()" class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white font-bold text-xs flex items-center gap-1.5 shadow-md shadow-indigo-500/25 cursor-pointer transition shrink-0">
                                    <i class="fa-solid fa-play text-xs" id="adpAudioPlayIcon"></i>
                                    <span id="adpAudioPlayText">Phát âm thanh</span>
                                </button>
                            </div>
                        `;
                        ctxEl.classList.remove('hidden');
                    } else if (readingCtx) {
                        ctxEl.textContent = readingCtx;
                        ctxEl.classList.remove('hidden');
                    } else {
                        ctxEl.classList.add('hidden');
                    }
                }








                // Render options
                if (optionsCont && Array.isArray(q.options)) {
                    optionsCont.innerHTML = q.options.map((opt, idx) => `
                        <div class="adp-opt-item p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 hover:border-indigo-500 bg-white dark:bg-slate-800/80 cursor-pointer transition flex items-center justify-between text-xs sm:text-sm text-slate-800 dark:text-slate-200"
                             data-opt-index="${idx}" onclick="window.selectAdaptiveOption(${idx})">
                            <span>${opt}</span>
                            <span class="w-5 h-5 rounded-full border border-slate-300 dark:border-slate-600 flex items-center justify-center text-[10px] text-transparent checkmark">✓</span>
                        </div>
                    `).join('');
                }
            }

            window.selectAdaptiveOption = function(idx) {
                currentSelectedOption = idx;
                const items = document.querySelectorAll('.adp-opt-item');
                items.forEach((it, i) => {
                    const chk = it.querySelector('.checkmark');
                    if (i === idx) {
                        it.classList.add('border-indigo-600', 'bg-indigo-50/70', 'dark:bg-indigo-950/40', 'dark:border-indigo-600');
                        if (chk) {
                            chk.classList.remove('text-transparent');
                            chk.classList.add('bg-indigo-600', 'text-white', 'border-indigo-600');
                        }
                    } else {
                        it.classList.remove('border-indigo-600', 'bg-indigo-50/70', 'dark:bg-indigo-950/40', 'dark:border-indigo-600');
                        if (chk) {
                            chk.classList.add('text-transparent');
                            chk.classList.remove('bg-indigo-600', 'text-white', 'border-indigo-600');
                        }
                    }
                });
                const submitBtn = document.getElementById('adpSubmitBtn');
                if (submitBtn) submitBtn.disabled = false;
            };

            window.playAdaptiveListeningAudio = function() {
                const icon = document.getElementById('adpAudioPlayIcon');
                const txt = document.getElementById('adpAudioPlayText');

                if (window._adpAudioEl && !window._adpAudioEl.paused) {
                    window._adpAudioEl.pause();
                    if (icon) icon.className = 'fa-solid fa-play text-xs';
                    if (txt) txt.textContent = 'Phát âm thanh';
                    return;
                }

                if (window._currentAdpAudioUrl && !/^\/api\/tts|translate_tts/i.test(window._currentAdpAudioUrl)) {
                    if (!window._adpAudioEl) window._adpAudioEl = new Audio();
                    window._adpAudioEl.src = window._currentAdpAudioUrl;
                    window._adpAudioEl.onended = () => {
                        if (icon) icon.className = 'fa-solid fa-play text-xs';
                        if (txt) txt.textContent = 'Nghe lại';
                    };
                    window._adpAudioEl.play().then(() => {
                        if (icon) icon.className = 'fa-solid fa-pause text-xs';
                        if (txt) txt.textContent = 'Tạm dừng';
                    }).catch(() => {
                        if (icon) icon.className = 'fa-solid fa-volume-xmark text-xs';
                        if (txt) txt.textContent = 'Chưa có file người thật';
                    });
                } else {
                    if (icon) icon.className = 'fa-solid fa-volume-xmark text-xs';
                    if (txt) txt.textContent = 'Chưa có file người thật';
                }
            };

            window.submitAdaptiveAnswer = function() {
                if (currentSelectedOption === null || !adaptiveEngine) return;
                const curQ = adaptiveEngine.currentQuestion;
                if (!curQ) return;

                // Log mistake to Trap Heat Matrix if incorrect
                const isCorrect = (currentSelectedOption === curQ.ans);
                if (window.ToeicTrapHeatMatrix && curQ.trapCategory) {
                    window.ToeicTrapHeatMatrix.recordAttempt(curQ.trapCategory, isCorrect);
                }

                // Micro-Audio sound feedback
                if (window.WebAudioMicroEngine) {
                    if (isCorrect) window.WebAudioMicroEngine.playDing();
                }

                const res = adaptiveEngine.submitAnswer(curQ.id, currentSelectedOption);
                if (res.isFinished) {
                    finishAdaptiveTest(res.results);
                } else {
                    renderAdaptiveQuestion(res.nextQuestion);
                }
            };

            function finishAdaptiveTest(customResults) {
                if (adpTimer) {
                    clearInterval(adpTimer);
                    adpTimer = null;
                }
                const results = customResults || (adaptiveEngine ? adaptiveEngine.finishTest() : null);
                if (!results) return;

                document.getElementById('adpQuestionView').classList.add('hidden');
                document.getElementById('adpTestingFooter').classList.add('hidden');
                const resultsView = document.getElementById('adpResultsView');
                if (resultsView) resultsView.classList.remove('hidden');

                // Fill values
                const scoreRangeEl = document.getElementById('adpResultScoreRange');
                const lcEl = document.getElementById('adpResultLcScore');
                const rcEl = document.getElementById('adpResultRcScore');
                const probEl = document.getElementById('adpResultProb650');
                const countEl = document.getElementById('adpResultCount');

                if (scoreRangeEl) scoreRangeEl.textContent = `${results.estimatedScore[0]} – ${results.estimatedScore[1]}`;
                if (lcEl) lcEl.textContent = results.listeningScore;
                if (rcEl) rcEl.textContent = results.readingScore;
                if (probEl) probEl.textContent = `${results.probabilityOver650}%`;
                if (countEl) countEl.textContent = results.administeredCount;

                // Render 7-Axis Radar Chart
                if (window.ToeicRadarChart) {
                    window.ToeicRadarChart.render('adpRadarChartContainer', results.partBreakdown, { radius: 100, width: 280, height: 280 });
                }

                // Fire celebration confetti if score >= 600
                if (results.totalScore >= 600 && window.WebAudioMicroEngine) {
                    window.WebAudioMicroEngine.fireConfetti();
                }

                // Render Detailed Review with Transcripts (revealed after test completion)
                const revContainer = document.getElementById('adpReviewContainer');
                if (revContainer && adaptiveEngine && Array.isArray(adaptiveEngine.administered)) {
                    revContainer.innerHTML = adaptiveEngine.administered.map((it, idx) => {
                        const qData = (adaptiveEngine.pool && adaptiveEngine.pool.find(p => p.id === it.id)) || {};
                        const dialogue = qData.dialogue || qData.talk || '';
                        const isLc = (it.part >= 1 && it.part <= 4);
                        const selOptText = (qData.options && qData.options[it.selectedOption]) ? qData.options[it.selectedOption] : 'Chưa chọn';
                        const corrOptText = (qData.options && qData.options[it.correctOption]) ? qData.options[it.correctOption] : '';
                        return `
                            <div class="p-3.5 rounded-2xl border ${it.isCorrect ? 'border-emerald-200 dark:border-emerald-900 bg-emerald-50/40 dark:bg-emerald-950/20' : 'border-rose-200 dark:border-rose-900 bg-rose-50/40 dark:bg-rose-950/20'} space-y-2 text-xs">
                                <div class="flex items-center justify-between font-bold">
                                    <span class="flex items-center gap-1.5">
                                        <i class="fa-solid ${it.isCorrect ? 'fa-circle-check text-emerald-600' : 'fa-circle-xmark text-rose-500'}"></i>
                                        <span>Câu ${idx + 1} · Part ${it.part}</span>
                                    </span>
                                    <span class="px-2 py-0.5 rounded-full ${it.isCorrect ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'} text-[10.5px]">
                                        ${it.isCorrect ? 'Đúng' : 'Sai'}
                                    </span>
                                </div>
                                <div class="text-slate-800 dark:text-slate-200 font-medium">${qData.q || ''}</div>
                                ${isLc && dialogue ? `
                                    <div class="p-2.5 rounded-xl bg-indigo-50 dark:bg-slate-800/80 border border-indigo-100 dark:border-slate-700 text-slate-700 dark:text-slate-300">
                                        <div class="font-bold text-indigo-700 dark:text-indigo-300 text-[11px] mb-1 flex items-center gap-1">
                                            <i class="fa-solid fa-headphones text-[10px]"></i> Bản bóc băng Transcript:
                                        </div>
                                        <div class="italic whitespace-pre-line leading-relaxed">${dialogue}</div>
                                    </div>
                                ` : ''}
                                <div class="space-y-0.5 pt-1 text-[11.5px]">
                                    <div>Lựa chọn của bạn: <strong class="${it.isCorrect ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}">${selOptText}</strong></div>
                                    ${!it.isCorrect ? `<div>Đáp án đúng: <strong class="text-emerald-700 dark:text-emerald-400">${corrOptText}</strong></div>` : ''}
                                </div>
                                ${qData.explanation ? `
                                    <div class="text-[11px] text-slate-500 dark:text-slate-400 pt-1 border-t border-slate-200/60 dark:border-slate-700">
                                        💡 <strong>Giải thích:</strong> ${qData.explanation}
                                    </div>
                                ` : ''}
                            </div>
                        `;
                    }).join('');
                }
            }

            // Trap Heat Matrix Controller
            window.openTrapHeatMatrixModal = function() {
                const modal = document.getElementById('toeicTrapHeatMatrixModal');
                if (!modal) return;
                modal.classList.remove('hidden');

                if (window.ToeicTrapHeatMatrix) {
                    window.ToeicTrapHeatMatrix.renderMatrix('trapHeatMatrixContainer', {
                        onCellClick: (cell) => {
                            if (typeof showToast === 'function') {
                                showToast(`🎯 Bẫy ${cell.code}: Tỷ lệ sai ${cell.heat}% (${cell.tierName})`);
                            }
                        }
                    });
                }
            };

            window.closeTrapHeatMatrixModal = function() {
                const modal = document.getElementById('toeicTrapHeatMatrixModal');
                if (modal) modal.classList.add('hidden');
            };

            window.resetTrapHeatDemoData = function() {
                if (!window.ToeicTrapHeatMatrix) return;
                const inst = window.ToeicTrapHeatMatrix.defaultInstance;
                // Add sample attempts
                inst.recordAttempt('TRAP-01', true);
                inst.recordAttempt('TRAP-01', true);
                inst.recordAttempt('TRAP-01', false);
                inst.recordAttempt('TRAP-06', false);
                inst.recordAttempt('TRAP-06', false);
                inst.recordAttempt('TRAP-06', false); // Critical
                inst.recordAttempt('TRAP-09', true);
                inst.recordAttempt('TRAP-09', false);
                inst.recordAttempt('TRAP-09', false);
                window.openTrapHeatMatrixModal();
            };

            // Radar Analytics Modal Controller
            window.openRadarAnalyticsModal = function() {
                if (typeof toggleSidebar === 'function') toggleSidebar(false);
                document.body.classList.add('overflow-hidden');
                const modal = document.getElementById('toeicRadarAnalyticsModal');
                if (!modal) return;
                modal.classList.remove('hidden');

                if (window.ToeicRadarChart) {
                    const sampleMasteries = [0.85, 0.70, 0.45, 0.65, 0.90, 0.50, 0.80];
                    window.ToeicRadarChart.render('radarModalChartContainer', sampleMasteries, { radius: 110, width: 290, height: 290 });

                    // Generate weekly report
                    const sampleLogs = [
                        { count: 25, correct: 20, part: 5, date: Date.now() - 86400000 },
                        { count: 35, correct: 28, part: 2, date: Date.now() - 2 * 86400000 },
                        { count: 30, correct: 22, part: 1, date: Date.now() - 3 * 86400000 }
                    ];
                    const report = window.ToeicRadarChart.generateWeeklyReport(sampleLogs, { manualStreak: 5 });
                    const msgEl = document.getElementById('radarWeeklyMessage');
                    const countEl = document.getElementById('radarWeeklyCount');
                    const accEl = document.getElementById('radarWeeklyAcc');

                    if (msgEl) msgEl.textContent = report.message;
                    if (countEl) countEl.textContent = report.questionsCount;
                    if (accEl) accEl.textContent = `${report.accuracy}%`;

                    window.updateRadarPrediction();
                }
            };

            window.closeRadarAnalyticsModal = function() {
                document.body.classList.remove('overflow-hidden');
                const modal = document.getElementById('toeicRadarAnalyticsModal');
                if (modal) modal.classList.add('hidden');
            };

            window.updateRadarPrediction = function() {
                const scoreSlider = document.getElementById('radarScoreSlider');
                const targetSlider = document.getElementById('radarTargetSlider');
                const curScoreVal = document.getElementById('radarCurrentScoreVal');
                const targetVal = document.getElementById('radarTargetScoreVal');
                const probEl = document.getElementById('radarLiveProb');

                if (!scoreSlider || !targetSlider || !window.ToeicRadarChart) return;
                const cur = parseInt(scoreSlider.value, 10);
                const target = parseInt(targetSlider.value, 10);

                if (curScoreVal) curScoreVal.textContent = cur;
                if (targetVal) targetVal.textContent = target;

                const prob = window.ToeicRadarChart.predictOverTarget(cur, 30, 1.5, target);
                if (probEl) probEl.textContent = `${prob}%`;
            };
        })();
;
        (function() {
            // Milestone 3 Controller Instances
            let capsuleStation = null;
            let currentCapsule = null;
            let capsuleTimer = null;
            let capsuleRemaining = 180;
            let capsuleQIndex = 0;
            let capsuleScore = 0;

            let docTemplates = null;
            let cheatSheet = null;

            // 1. Capsule Station Modal
            window.openCapsuleStationModal = function() {
                const modal = document.getElementById('toeicCapsuleStationModal');
                if (!modal) return;
                modal.classList.remove('hidden');

                if (!capsuleStation && window.ToeicCapsuleStation) {
                    capsuleStation = new window.ToeicCapsuleStation();
                }

                document.getElementById('capsuleSelectView').classList.remove('hidden');
                document.getElementById('capsuleActiveView').classList.add('hidden');
                document.getElementById('capsuleResultView').classList.add('hidden');
                document.getElementById('capsuleTimerPill').classList.add('hidden');
            };

            window.closeCapsuleStationModal = function() {
                const modal = document.getElementById('toeicCapsuleStationModal');
                if (modal) modal.classList.add('hidden');
                if (capsuleTimer) {
                    clearInterval(capsuleTimer);
                    capsuleTimer = null;
                }
            };

            window.startCapsuleDrill = function(type) {
                if (!capsuleStation && window.ToeicCapsuleStation) {
                    capsuleStation = new window.ToeicCapsuleStation();
                }
                currentCapsule = capsuleStation.createCapsule(type);
                capsuleRemaining = 180;
                capsuleQIndex = 0;
                capsuleScore = 0;

                document.getElementById('capsuleSelectView').classList.add('hidden');
                document.getElementById('capsuleResultView').classList.add('hidden');
                document.getElementById('capsuleActiveView').classList.remove('hidden');
                document.getElementById('capsuleTimerPill').classList.remove('hidden');
                document.getElementById('capsuleTimerPill').classList.add('flex');

                startCapsuleTimer();
                renderCapsuleStep();
            };

            function startCapsuleTimer() {
                if (capsuleTimer) clearInterval(capsuleTimer);
                const timerText = document.getElementById('capsuleTimerText');

                capsuleTimer = setInterval(() => {
                    capsuleRemaining--;
                    const m = Math.floor(capsuleRemaining / 60);
                    const s = capsuleRemaining % 60;
                    if (timerText) timerText.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;

                    if (capsuleRemaining <= 0) {
                        clearInterval(capsuleTimer);
                        finishCapsule();
                    }
                }, 1000);
            }

            function renderCapsuleStep() {
                if (!currentCapsule) return;
                const phaseBadge = document.getElementById('capsulePhaseBadge');
                const trapBadge = document.getElementById('capsuleTrapBadge');
                const promptEl = document.getElementById('capsulePrompt');
                const optionsEl = document.getElementById('capsuleOptionsContainer');

                if (currentCapsule.type === 'TRAP_DRILL') {
                    const q = currentCapsule.questions[capsuleQIndex];
                    if (!q) {
                        finishCapsule();
                        return;
                    }
                    if (phaseBadge) phaseBadge.textContent = `Câu ${capsuleQIndex + 1} / ${currentCapsule.questions.length}`;
                    if (trapBadge) trapBadge.textContent = q.trapCategory || 'TRAP';
                    if (promptEl) promptEl.textContent = q.q;

                    if (optionsEl) {
                        optionsEl.innerHTML = q.options.map((opt, idx) => `
                            <button onclick="window.submitCapsuleOption(${idx})" class="w-full text-left p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 hover:border-teal-500 bg-white dark:bg-slate-800 text-xs text-slate-800 dark:text-slate-200 transition font-medium flex items-center justify-between">
                                <span>${opt}</span>
                                <span class="text-xs text-slate-400">➔</span>
                            </button>
                        `).join('');
                    }
                } else {
                    // Vocab Type B
                    const w = currentCapsule.words[capsuleQIndex];
                    if (!w) {
                        finishCapsule();
                        return;
                    }
                    if (phaseBadge) phaseBadge.textContent = `Từ ${capsuleQIndex + 1} / ${currentCapsule.words.length}`;
                    if (trapBadge) trapBadge.textContent = w.tier || '80/20';
                    if (promptEl) {
                        promptEl.innerHTML = `
                            <div class="text-2xl font-black text-slate-900 dark:text-white">${w.word}</div>
                            <div class="text-xs text-indigo-600 font-mono mt-1">${w.ipa} • (${w.meaning})</div>
                            <div class="text-xs text-slate-500 mt-2">Collocation: <i>${w.collocation}</i></div>
                        `;
                    }
                    if (optionsEl) {
                        optionsEl.innerHTML = `
                            <button onclick="window.submitCapsuleOption(0)" class="w-full py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs transition">
                                Đã Thuộc & Chuyển Từ Tiếp Theo ➔
                            </button>
                        `;
                    }
                }
            }

            window.submitCapsuleOption = function(idx) {
                if (currentCapsule.type === 'TRAP_DRILL') {
                    const q = currentCapsule.questions[capsuleQIndex];
                    const isCorrect = (idx === q.ans);
                    if (isCorrect) {
                        capsuleScore++;
                        if (window.WebAudioMicroEngine) window.WebAudioMicroEngine.playDing();
                    } else {
                        if (window.WebAudioMicroEngine) window.WebAudioMicroEngine.playThud();
                    }
                    // Log to Heat Matrix
                    if (window.ToeicTrapHeatMatrix && q.trapCategory) {
                        window.ToeicTrapHeatMatrix.recordAttempt(q.trapCategory, isCorrect);
                    }
                } else {
                    capsuleScore++;
                    if (window.WebAudioMicroEngine) window.WebAudioMicroEngine.playPop();
                }

                capsuleQIndex++;
                const total = currentCapsule.type === 'TRAP_DRILL' ? currentCapsule.questions.length : currentCapsule.words.length;
                if (capsuleQIndex >= total) {
                    finishCapsule();
                } else {
                    renderCapsuleStep();
                }
            };

            function finishCapsule() {
                if (capsuleTimer) {
                    clearInterval(capsuleTimer);
                    capsuleTimer = null;
                }
                document.getElementById('capsuleActiveView').classList.add('hidden');
                document.getElementById('capsuleTimerPill').classList.add('hidden');
                document.getElementById('capsuleResultView').classList.remove('hidden');

                const total = currentCapsule ? (currentCapsule.type === 'TRAP_DRILL' ? currentCapsule.questions.length : currentCapsule.words.length) : 3;

                const summaryEl = document.getElementById('capsuleResultSummary');
                if (summaryEl) {
                    summaryEl.textContent = `Đúng ${capsuleScore}/${total} • Đã cập nhật tiến độ vào lộ trình của bạn!`;
                }

                if (window.WebAudioMicroEngine) {
                    window.WebAudioMicroEngine.playComboCheer();
                    window.WebAudioMicroEngine.fireConfetti();
                }
            }

            // 2. Tinder 3D Flashcard Modal
            window.openTinderFlashcardModal = function() {
                const modal = document.getElementById('toeicTinderFlashcardModal');
                if (!modal) return;
                modal.classList.remove('hidden');

                if (!window.tinderFlashcardsInstance && window.TinderFlashcards3D) {
                    window.tinderFlashcardsInstance = new window.TinderFlashcards3D();
                }

                const sampleDeck = [
                    { word: 'abide by', ipa: '/əˈbaɪd baɪ/', pos: 'v.', meaning: 'Tuân thủ, tôn trọng thỏa thuận', example: 'Both parties agreed to abide by the terms of the contract.', exampleVi: 'Cả hai bên đồng ý tuân thủ các điều khoản hợp đồng.', collocation: 'abide by the contract', tier: 'Cực Cao' },
                    { word: 'accommodate', ipa: '/əˈkɑː.mə.deɪt/', pos: 'v.', meaning: 'Đáp ứng nhu cầu, cung cấp chỗ', example: 'The conference hall can accommodate up to 500 attendees.', exampleVi: 'Hội trường hội nghị có thể chứa đến 500 người tham dự.', collocation: 'accommodate requests', tier: 'Cực Cao' },
                    { word: 'expedite', ipa: '/ˈek.spə.daɪt/', pos: 'v.', meaning: 'Xúc tiến, đẩy nhanh tiến độ', example: 'Please expedite the shipping process for this urgent client.', exampleVi: 'Vui lòng đẩy nhanh quá trình giao hàng cho khách hàng khẩn cấp này.', collocation: 'expedite shipment', tier: 'Cực Cao' },
                    { word: 'discrepancy', ipa: '/dɪˈskrep.ən.si/', pos: 'n.', meaning: 'Sự chênh lệch, sai số tài chính', example: 'The accountant discovered a discrepancy between invoice and ledger.', exampleVi: 'Kế toán phát hiện sự sai lệch giữa hóa đơn và sổ cái.', collocation: 'budget discrepancy', tier: 'Cao' },
                    { word: 'moratorium', ipa: '/ˌmɔːr.əˈtɔːr.i.əm/', pos: 'n.', meaning: 'Lệnh tạm hoãn nợ, đình chỉ thanh toán', example: 'The government placed a moratorium on commercial loan defaults.', exampleVi: 'Chính phủ đã ban hành lệnh tạm hoãn trả nợ thương mại.', collocation: 'debt moratorium', tier: 'Trung Bình' },
                    { word: 'remittance', ipa: '/rɪˈmɪt.əns/', pos: 'n.', meaning: 'Khoản tiền gửi, tiền thanh toán chuyển khoản', example: 'We received your remittance for invoice #4928 yesterday.', exampleVi: 'Chúng tôi đã nhận được khoản thanh toán chuyển khoản của bạn ngày hôm qua.', collocation: 'prompt remittance', tier: 'Cao' },
                    { word: 'prerequisite', ipa: '/priːˈrek.wə.zɪt/', pos: 'n.', meaning: 'Điều kiện tiên quyết, bắt buộc trước', example: 'Five years of managerial experience is a prerequisite for this position.', exampleVi: 'Năm năm kinh nghiệm quản lý là điều kiện tiên quyết cho vị trí này.', collocation: 'prerequisite course', tier: 'Cực Cao' },
                    { word: 'lucrative', ipa: '/ˈluː.krə.tɪv/', pos: 'adj.', meaning: 'Sinh lợi cao, béo bở, đắt khách', example: 'The merger proved to be a highly lucrative business venture.', exampleVi: 'Thương vụ sáp nhập đã chứng minh là một dự án kinh doanh cực kỳ sinh lợi.', collocation: 'lucrative deal', tier: 'Cao' },
                    { word: 'consensus', ipa: '/kənˈsen.səs/', pos: 'n.', meaning: 'Sự đồng thuận, nhất trí chung của tập thể', example: 'The committee finally reached a consensus on the new budget proposal.', exampleVi: 'Ủy ban cuối cùng đã đạt được sự đồng thuận về đề xuất ngân sách mới.', collocation: 'reach a consensus', tier: 'Cực Cao' },
                    { word: 'reimburse', ipa: '/ˌriː.ɪmˈbɜːrs/', pos: 'v.', meaning: 'Hoàn trả chi phí công tác, bồi hoàn', example: 'The company will reimburse travel expenses within ten business days.', exampleVi: 'Công ty sẽ hoàn trả chi phí đi lại trong vòng mười ngày làm việc.', collocation: 'reimburse expenses', tier: 'Cực Cao' },
                    { word: 'tentative', ipa: '/ˈten.tə.tɪv/', pos: 'adj.', meaning: 'Dự kiến, tạm thời chưa chốt chung cuộc', example: 'We have made a tentative agreement subject to board approval.', exampleVi: 'Chúng tôi đã đạt được thỏa thuận dự kiến chờ hội đồng quản trị phê duyệt.', collocation: 'tentative agreement', tier: 'Cao' },
                    { word: 'unanimous', ipa: '/juːˈnæn.ə.məs/', pos: 'adj.', meaning: 'Nhất trí 100%, đồng lòng toàn thể', example: 'The board gave unanimous approval to the international expansion plan.', exampleVi: 'Hội đồng quản trị đã nhất trí 100% phê duyệt kế hoạch mở rộng quốc tế.', collocation: 'unanimous decision', tier: 'Cực Cao' }
                ]

                window.tinderFlashcardsInstance.mount('tinderCardStageContainer', sampleDeck);
            };

            window.closeTinderFlashcardModal = function() {
                const modal = document.getElementById('toeicTinderFlashcardModal');
                if (modal) modal.classList.add('hidden');
            };

            // 3. Authentic Documents Modal
            window.openAuthenticDocumentModal = function(docType = 'Email') {
                const modal = document.getElementById('toeicAuthenticDocumentModal');
                if (!modal) return;
                modal.classList.remove('hidden');

                if (!docTemplates && window.AuthenticDocumentTemplates) {
                    docTemplates = new window.AuthenticDocumentTemplates();
                }

                window.switchAuthenticDocTab(docType);
            };

            window.closeAuthenticDocumentModal = function() {
                const modal = document.getElementById('toeicAuthenticDocumentModal');
                if (modal) modal.classList.add('hidden');
            };

            window.switchAuthenticDocTab = function(type) {
                if (!docTemplates && window.AuthenticDocumentTemplates) {
                    docTemplates = new window.AuthenticDocumentTemplates();
                }
                const container = document.getElementById('authenticDocPreviewContainer');
                if (!container || !docTemplates) return;

                // Tab highlight
                ['Email', 'Invoice', 'BoardingPass', 'Slack'].forEach(t => {
                    const btn = document.getElementById('tabDoc' + (t === 'BoardingPass' ? 'Pass' : t));
                    if (btn) {
                        if (t === type) {
                            btn.className = 'px-3.5 py-1.5 rounded-xl bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-300 shadow-xs flex items-center gap-1.5 transition font-bold';
                        } else {
                            btn.className = 'px-3.5 py-1.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-white/50 flex items-center gap-1.5 transition';
                        }
                    }
                });

                let sample = {};
                if (type === 'Email') {
                    sample = {
                        subject: 'Q4 Global Logistics Operations Update',
                        sender: 'Sarah Jenkins',
                        email: 'sjenkins@nexuscorp.com',
                        recipient: 'all-managers@nexuscorp.com',
                        timestamp: 'Today, 09:42 AM',
                        body: 'Please review the attached project charter before tomorrow morning. We are planning to expedite the overseas shipping route to avoid port congestion.',
                        attachmentName: 'Q4_Logistics_Charter.pdf',
                        attachmentSize: '2.4 MB'
                    };
                } else if (type === 'Invoice') {
                    sample = {
                        serial: 'AA/26E',
                        no: '0049281',
                        date: '15/10/2026',
                        seller: 'Nexus Office Solutions JSC',
                        taxId: '0109847291',
                        buyer: 'Global Trading Ltd',
                        items: [
                            { name: 'Ergonomic Desk Chair (Model EC-200)', unit: 'Pcs', qty: 10, unitPrice: 85.0, amount: 850.0 },
                            { name: 'Dual Monitor Aluminum Mount Arm', unit: 'Pcs', qty: 5, unitPrice: 40.0, amount: 200.0 }
                        ],
                        subtotal: '$1,050.00',
                        vat: '$105.00',
                        total: '$1,155.00'
                    };
                } else if (type === 'BoardingPass') {
                    sample = {
                        airline: 'Pacific Airways',
                        passenger: 'DAVID MILLER',
                        flight: 'PA-204',
                        gate: 'A12',
                        seat: '14C',
                        origin: 'SGN (Ho Chi Minh)',
                        destination: 'ICN (Seoul Incheon)',
                        boardingTime: '08:20 AM',
                        date: '24 NOV 2026'
                    };
                } else if (type === 'Slack') {
                    sample = {
                        channel: 'announcements-internal',
                        members: 142,
                        posterName: 'Elena Rostova',
                        posterBadge: 'Operations Lead',
                        postTime: 'Today at 10:14 AM',
                        message: 'Hello team, the Q4 financial audit has concluded. Please submit any remaining travel expenses by 5:00 PM today.',
                        reactions: ['👍 18', '👀 24', '🚀 12']
                    };
                }

                container.innerHTML = docTemplates.render(type, sample);
            };

            // 4. One-Page Cheat Sheet Modal
            window.openCheatSheetModal = function(lessonId = 'unit03') {
                const modal = document.getElementById('toeicCheatSheetModal');
                if (!modal) return;
                modal.classList.remove('hidden');

                if (!cheatSheet && window.OnePageCheatSheet) {
                    cheatSheet = new window.OnePageCheatSheet();
                }

                const container = document.getElementById('cheatSheetModalContainer');
                if (container && cheatSheet) {
                    const sampleLesson = {
                        lessonId,
                        title: 'Unit 03: Corporate Procurement & Travel Logistics',
                        keyRules: [
                            'Quy tắc 8 giây quét trước: Nhìn 2 từ đầu để định vị loại câu hỏi (Where/Who/Why)',
                            'Cảnh giác bẫy đổi ý phút chót (Wait, Actually, On second thought)',
                            'Phân biệt mệnh đề hoàn chỉnh (S+V) vs cụm danh từ (Due to vs Because)'
                        ],
                        vocab: [
                            { word: 'expedite', ipa: '/ˈek.spə.daɪt/', meaning: 'xúc tiến, đẩy nhanh', collocation: 'expedite shipment' },
                            { word: 'abide by', ipa: '/əˈbaɪd baɪ/', meaning: 'tuân thủ hợp đồng', collocation: 'abide by the contract' },
                            { word: 'requisition', ipa: '/ˌrek.wəˈzɪʃ.ən/', meaning: 'giấy yêu cầu vật tư', collocation: 'requisition form' }
                        ],
                        traps: [
                            'TRAP-06: Bẫy đổi ý phút chót',
                            'TRAP-10: Bẫy Giới từ vs Liên từ',
                            'TRAP-03: Bẫy từ đồng âm'
                        ]
                    };
                    container.innerHTML = cheatSheet.generateHtml(sampleLesson, {
                        student: { name: 'Dang Nguyen', score: 720, target: 800 }
                    });
                }
            };

            window.closeCheatSheetModal = function() {
                const modal = document.getElementById('toeicCheatSheetModal');
                if (modal) modal.classList.add('hidden');
            };
        })();
;
        (function() {
            // Tự động xoay đĩa than vinyl khi có bất kỳ audio nào phát
            document.addEventListener('play', function(e) {
                if (e.target && e.target.tagName === 'AUDIO') {
                    document.querySelectorAll('.artisan-vinyl-disc').forEach(function(el) {
                        el.classList.add('is-playing');
                    });
                    document.querySelectorAll('.artisan-tonearm').forEach(function(el) {
                        el.classList.add('is-active');
                    });
                }
            }, true);

            document.addEventListener('pause', function(e) {
                if (e.target && e.target.tagName === 'AUDIO') {
                    document.querySelectorAll('.artisan-vinyl-disc').forEach(function(el) {
                        el.classList.remove('is-playing');
                    });
                    document.querySelectorAll('.artisan-tonearm').forEach(function(el) {
                        el.classList.remove('is-active');
                    });
                }
            }, true);

            document.addEventListener('ended', function(e) {
                if (e.target && e.target.tagName === 'AUDIO') {
                    document.querySelectorAll('.artisan-vinyl-disc').forEach(function(el) {
                        el.classList.remove('is-playing');
                    });
                    document.querySelectorAll('.artisan-tonearm').forEach(function(el) {
                        el.classList.remove('is-active');
                    });
                }
            }, true);
            // Hộp nhạc Sói Mây Mini Lofi Controller
            window._miniLofiActive = false;
            window.toggleMiniMusicBox = function() {
                window._miniLofiActive = !window._miniLofiActive;
                if (window.WebAudioMicroEngine) {
                    try {
                        if (window._miniLofiActive) {
                            if (typeof window.WebAudioMicroEngine._startAmbientAudio === 'function') {
                                window.WebAudioMicroEngine._startAmbientAudio('lofi');
                            }
                            document.querySelectorAll('.artisan-vinyl-disc').forEach(el => el.classList.add('is-playing'));
                            document.querySelectorAll('.artisan-tonearm').forEach(el => el.classList.add('is-active'));
                        } else {
                            if (typeof window.WebAudioMicroEngine._stopAmbientAudio === 'function') {
                                window.WebAudioMicroEngine._stopAmbientAudio();
                            }
                            document.querySelectorAll('.artisan-vinyl-disc').forEach(el => el.classList.remove('is-playing'));
                            document.querySelectorAll('.artisan-tonearm').forEach(el => el.classList.remove('is-active'));
                        }
                    } catch(e) {}
                }
                const toast = document.getElementById('toastBox');
                const text = document.getElementById('toastText');
                if (toast && text) {
                    text.textContent = window._miniLofiActive
                        ? '🎵 Hộp nhạc Sói Mây: Giai điệu Lofi du dương đang phát... Tự động tạm dừng khi vào bài nghe!'
                        : '⏸️ Đã tạm dừng Hộp nhạc Lofi Sói Mây.';
                    toast.classList.remove('opacity-0', 'translate-y-3', 'pointer-events-none');
                    toast.classList.add('opacity-100', 'translate-y-0');
                    setTimeout(function() {
                        toast.classList.add('opacity-0', 'translate-y-3', 'pointer-events-none');
                        toast.classList.remove('opacity-100', 'translate-y-0');
                    }, 3500);
                }
            };
        })();
;
        (function() {
            let secondsLeft = 25 * 60;
            let timerId = null;
            let mode = 'idle';

            function renderSwissWeekBars() {
                return;
            }

            function addCompletedMinutes(mins) {
                const jsDay = new Date().getDay();
                const todayIdx = jsDay === 0 ? 6 : jsDay - 1;
                let logs = [15, 25, 10, 30, 20, 0, 0];
                try {
                    const saved = JSON.parse(localStorage.getItem('swiss_week_minutes') || 'null');
                    if (Array.isArray(saved) && saved.length === 7) logs = saved;
                } catch (e) {}
                logs[todayIdx] = (logs[todayIdx] || 0) + mins;
                try { localStorage.setItem('swiss_week_minutes', JSON.stringify(logs)); } catch (e) {}
                renderSwissWeekBars();
            }

            function syncDisplay() {
                const m = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
                const s = String(secondsLeft % 60).padStart(2, '0');
                const formatted = m + ':' + s;
                const heroClock = document.getElementById('swissFocusTimerDisplay');
                const headerClock = document.getElementById('quickPomodoroTimeDisplay');
                if (heroClock) heroClock.textContent = formatted;
                if (headerClock) headerClock.textContent = formatted;
            }

            window.toggleSwissFocusSession = function() {
                if (mode === 'focus') {
                    clearInterval(timerId);
                    timerId = null;
                    mode = 'idle';
                    document.body.classList.remove('is-focus-running', 'is-break-mode');
                    const lbl = document.getElementById('swissFocusStatusLabel');
                    const btn = document.getElementById('swissFocusToggleBtn');
                    if (lbl) lbl.textContent = 'Tạm dừng · Sẵn sàng tiếp tục';
                    if (btn) btn.innerHTML = '<i class="fa-solid fa-play mr-1.5 text-[11px]"></i>Tiếp tục học';
                    return;
                }
                clearInterval(timerId);
                if (mode === 'break') secondsLeft = 25 * 60;
                mode = 'focus';
                document.body.classList.remove('is-break-mode');
                document.body.classList.add('is-focus-running');
                const lbl = document.getElementById('swissFocusStatusLabel');
                const btn = document.getElementById('swissFocusToggleBtn');
                if (lbl) lbl.textContent = 'Đang tập trung học TOEIC';
                if (btn) btn.innerHTML = '<i class="fa-solid fa-pause mr-1.5 text-[11px]"></i>Tạm dừng';
                syncDisplay();
                timerId = setInterval(function() {
                    if (secondsLeft > 0) {
                        secondsLeft--;
                        syncDisplay();
                    } else {
                        clearInterval(timerId);
                        timerId = null;
                        addCompletedMinutes(25);
                        window.toggleSwissBreakSession();
                    }
                }, 1000);
            };

            window.toggleSwissBreakSession = function() {
                clearInterval(timerId);
                timerId = null;
                if (mode === 'break') {
                    mode = 'idle';
                    secondsLeft = 25 * 60;
                    document.body.classList.remove('is-focus-running', 'is-break-mode');
                    const lbl = document.getElementById('swissFocusStatusLabel');
                    const btn = document.getElementById('swissFocusToggleBtn');
                    if (lbl) lbl.textContent = 'Sẵn sàng · Phiên tập trung 25 phút';
                    if (btn) btn.innerHTML = '<i class="fa-solid fa-play mr-1.5 text-[11px]"></i>Bắt đầu phiên học';
                    syncDisplay();
                    return;
                }
                mode = 'break';
                secondsLeft = 5 * 60;
                document.body.classList.remove('is-focus-running');
                document.body.classList.add('is-break-mode');
                const lbl = document.getElementById('swissFocusStatusLabel');
                const btn = document.getElementById('swissFocusToggleBtn');
                if (lbl) lbl.textContent = 'Nghỉ giải lao 5 phút';
                if (btn) btn.innerHTML = '<i class="fa-solid fa-play mr-1.5 text-[11px]"></i>Quay lại học';
                syncDisplay();
                timerId = setInterval(function() {
                    if (secondsLeft > 0) {
                        secondsLeft--;
                        syncDisplay();
                    } else {
                        clearInterval(timerId);
                        timerId = null;
                        mode = 'idle';
                        secondsLeft = 25 * 60;
                        document.body.classList.remove('is-break-mode');
                        syncDisplay();
                    }
                }, 1000);
            };
        })();
;
        (function () {
            // Sắc giấy theo khung giờ (Sáng – Chiều – Đêm) & Lời chào có chất thơ
            const hr = new Date().getHours();
            document.documentElement.dataset.vietTod = (hr >= 5 && hr < 12) ? 'morning' : (hr >= 12 && hr < 18) ? 'afternoon' : 'evening';
            const applyPoeticGreeting = function () {
                const gEl = document.getElementById('sanhGreetingPrefix');
                if (gEl) {
                    gEl.textContent = (hr >= 5 && hr < 11) ? 'Sớm mai thanh tĩnh,' : (hr >= 11 && hr < 18) ? 'Nắng chiều dịu nhẹ,' : 'Đêm tĩnh chong đèn,';
                }
            };
            applyPoeticGreeting();
            setTimeout(applyPoeticGreeting, 500);
            setTimeout(applyPoeticGreeting, 1600);

            // Đồng bộ Dấu Triện Đỏ Son trên Trang chủ
            setTimeout(function () {
                if (window.PersonalizedRoadmapEngine && typeof window.PersonalizedRoadmapEngine.renderHomeSeal === 'function') {
                    window.PersonalizedRoadmapEngine.renderHomeSeal();
                }
            }, 300);

            window.toggleVietZenMode = function (force) {
                const on = typeof force === 'boolean' ? force : !document.documentElement.classList.contains('viet-zen-mode');
                document.documentElement.classList.toggle('viet-zen-mode', on);
                const btn = document.getElementById('btnZenModeToggle');
                if (btn) btn.setAttribute('aria-pressed', on ? 'true' : 'false');
            };

            // Tiếng mưa tĩnh tâm 100% Web Audio API (opt-in, 0 KB file âm thanh)
            let rainCtx = null, rainSrc = null, rainGain = null, rainOn = false;
            window.toggleVietRainAudio = function () {
                const btn = document.getElementById('btnVietRainAudio');
                if (rainOn) {
                    try { if (rainSrc) rainSrc.stop(); if (rainCtx) rainCtx.close(); } catch (e) {}
                    rainCtx = rainSrc = rainGain = null;
                    rainOn = false;
                    if (btn) { btn.classList.remove('is-playing'); btn.setAttribute('aria-pressed', 'false'); }
                    return;
                }
                try {
                    const AC = window.AudioContext || window.webkitAudioContext;
                    if (!AC) return;
                    rainCtx = new AC();
                    const len = rainCtx.sampleRate * 3;
                    const buf = rainCtx.createBuffer(1, len, rainCtx.sampleRate);
                    const data = buf.getChannelData(0);
                    let b0 = 0, b1 = 0, b2 = 0;
                    for (let i = 0; i < len; i++) {
                        const w = Math.random() * 2 - 1;
                        b0 = 0.997 * b0 + w * 0.029;
                        b1 = 0.985 * b1 + w * 0.032;
                        b2 = 0.950 * b2 + w * 0.048;
                        data[i] = (b0 + b1 + b2 + w * 0.02) * 0.5;
                    }
                    rainSrc = rainCtx.createBufferSource();
                    rainSrc.buffer = buf;
                    rainSrc.loop = true;
                    const filter = rainCtx.createBiquadFilter();
                    filter.type = 'lowpass';
                    filter.frequency.value = 680;
                    rainGain = rainCtx.createGain();
                    rainGain.gain.value = 0.06;
                    rainSrc.connect(filter);
                    filter.connect(rainGain);
                    rainGain.connect(rainCtx.destination);
                    rainSrc.start();
                    rainOn = true;
                    if (btn) { btn.classList.add('is-playing'); btn.setAttribute('aria-pressed', 'true'); }
                } catch (e) {}
            };

            document.addEventListener('keydown', function (e) {
                const tag = (document.activeElement?.tagName || '').toUpperCase();
                if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
                if (e.shiftKey && (e.key === 'Z' || e.key === 'z')) {
                    e.preventDefault();
                    window.toggleVietZenMode();
                } else if (e.key === 'Escape' && document.documentElement.classList.contains('viet-zen-mode')) {
                    window.toggleVietZenMode(false);
                }
            });
        })();
;
/* === Stage 27/32: Lazy Secondary-Modal & Roadmap Engine Wrapper === */
(function () {
    if (typeof window.wrapLazyPartialOpener !== 'function' || typeof window.ensureSecondaryModalsLoaded !== 'function') return;
    [
        ['togglePomodoroHudModal', 'pomodoroHudModal', null],
        ['openAdaptiveTestModal', 'toeicAdaptiveTestModal', 'ToeicAdaptiveEngine'],
        ['openTrapHeatMatrixModal', 'toeicTrapHeatMatrixModal', 'ToeicTrapHeatMatrix'],
        ['openRadarAnalyticsModal', 'toeicRadarAnalyticsModal', 'ToeicRadarChart'],
        ['openCapsuleStationModal', 'toeicCapsuleStationModal', 'ToeicCapsuleStation'],
        ['openTinderFlashcardModal', 'toeicTinderFlashcardModal', 'TinderFlashcards3D'],
        ['openAuthenticDocumentModal', 'toeicAuthenticDocumentModal', 'AuthenticDocumentTemplates'],
        ['openCheatSheetModal', 'toeicCheatSheetModal', 'OnePageCheatSheet'],
        ['openPrivacyPolicyModal', 'privacyPolicyModal', null],
        ['openTermsOfServiceModal', 'termsOfServiceModal', null],
        ['openMobileConnectModal', 'mobileConnectModal', null],
        ['openSyncDetailsModal', 'syncDetailsModal', null]
    ].forEach(([fnName, probeId, requiredGlobal]) => {
        const readyCheck = requiredGlobal
            ? () => !!document.getElementById(probeId) && !!window[requiredGlobal]
            : probeId;
        const loader = requiredGlobal
            ? () => Promise.all([
                window.DocumentToolkit && typeof window.DocumentToolkit.ensureBundle === 'function'
                    ? window.DocumentToolkit.ensureBundle('listening-roadmap') : Promise.resolve(),
                window.ensureSecondaryModalsLoaded()
            ])
            : window.ensureSecondaryModalsLoaded;
        window.wrapLazyPartialOpener(window, fnName, readyCheck, loader);
    });
})();
