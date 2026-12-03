        // =========================================================================
        // PWA & SERVICE WORKER INSTALL ENGINE
        // =========================================================================
        let deferredPwaInstallPrompt = null;
        window.addEventListener('beforeinstallprompt', (e) => {
            e.preventDefault();
            deferredPwaInstallPrompt = e;
            const installBtn = document.getElementById('pwaInstallPromptBtn');
            if (installBtn) installBtn.classList.remove('hidden');
        });

        function promptInstallPwaApp() {
            if (typeof window.triggerPwaInstallPrompt === 'function') {
                window.triggerPwaInstallPrompt();
                return;
            }
            if (deferredPwaInstallPrompt) {
                deferredPwaInstallPrompt.prompt();
                deferredPwaInstallPrompt.userChoice.then((choiceResult) => {
                    if (choiceResult.outcome === 'accepted') {
                        showToast('🎉 Đang cài đặt ứng dụng vào điện thoại!');
                    }
                    deferredPwaInstallPrompt = null;
                });
            } else if (typeof openIosPwaInstallModal === 'function') {
                openIosPwaInstallModal();
            } else {
                openMobileConnectModal();
            }
        }

        if ('serviceWorker' in navigator) {
            window.addEventListener('load', () => {
                navigator.serviceWorker.register('/sw.js?v=toididaudo_v19_celestial').then(reg => {
                    reg.update();
                }).catch((err) => {
                    console.log('SW registration note:', err.message);
                });
                if ('caches' in window) {
                    caches.keys().then(keys => {
                        keys.forEach(k => {
                            if (k !== 'study-studio-cache-v12-pastel-musicbox' && k !== 'study-studio-audio-offline-v1') {
                                console.log('[Client] Purging old cache:', k);
                                caches.delete(k);
                            }
                        });
                    });
                }
            });
        }

        // =========================================================================
        // REAL-TIME CROSS-DEVICE STUDY SYNC ENGINE (TỰ ĐỘNG HÓA ĐỒNG BỘ ĐA THIẾT BỊ)
        // =========================================================================
        const StudySync = {
            deviceId: '',
            deviceName: '',
            evtSource: null,
            isConnected: false,

            init() {
                // Khởi tạo định danh thiết bị độc nhất
                let savedId = localStorage.getItem('cung_dang_device_id');
                if (!savedId) {
                    savedId = 'dev-' + Math.random().toString(36).substring(2, 9) + '-' + Date.now();
                    localStorage.setItem('cung_dang_device_id', savedId);
                }
                this.deviceId = savedId;

                // Tự động nhận diện thiết bị
                const isMobile = window.innerWidth <= 768 || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
                this.deviceName = isMobile ? 'Điện thoại' : 'Laptop';

                // Khôi phục dữ liệu đã học từ localStorage
                this.loadFromLocalStorage();

                // Kết nối luồng Server-Sent Events (SSE) để đồng bộ Realtime hai chiều
                this.connectStream();

                // Cập nhật nhãn trạng thái lên giao diện
                this.updateUIStatus();
            },

            loadFromLocalStorage() {
                try {
                    const uid = (currentUserAccount && currentUserAccount.id) ? currentUserAccount.id : 'guest';
                    const rawState = localStorage.getItem(`cung_dang_${uid}_study_state_v1`);
                    if (rawState) {
                        const parsed = JSON.parse(rawState);
                        if (parsed.xp > state.xp) state.xp = parsed.xp;
                        if (parsed.streak > state.streak) state.streak = parsed.streak;
                        if (parsed.vocabLearned > state.vocabLearned) state.vocabLearned = parsed.vocabLearned;
                        if (parsed.dictationDone > state.dictationDone) state.dictationDone = parsed.dictationDone;
                        if (parsed.listenDone > (state.listenDone || 0)) state.listenDone = parsed.listenDone;
                        if (parsed.readDone > (state.readDone || 0)) state.readDone = parsed.readDone;
                        if (parsed.grammarDone > (state.grammarDone || 0)) state.grammarDone = parsed.grammarDone;
                        if (parsed.totalAnswers > (state.totalAnswers || 0)) state.totalAnswers = parsed.totalAnswers;
                        if (parsed.correctAnswers > (state.correctAnswers || 0)) state.correctAnswers = parsed.correctAnswers;
                        if (parsed.listenTotalAnswers > (state.listenTotalAnswers || 0)) state.listenTotalAnswers = parsed.listenTotalAnswers;
                        if (parsed.listenCorrectAnswers > (state.listenCorrectAnswers || 0)) state.listenCorrectAnswers = parsed.listenCorrectAnswers;
                        if (parsed.readTotalAnswers > (state.readTotalAnswers || 0)) state.readTotalAnswers = parsed.readTotalAnswers;
                        if (parsed.readCorrectAnswers > (state.readCorrectAnswers || 0)) state.readCorrectAnswers = parsed.readCorrectAnswers;
                        if (parsed.grammarTotalAnswers > (state.grammarTotalAnswers || 0)) state.grammarTotalAnswers = parsed.grammarTotalAnswers;
                        if (parsed.grammarCorrectAnswers > (state.grammarCorrectAnswers || 0)) state.grammarCorrectAnswers = parsed.grammarCorrectAnswers;
                    }

                    const rawLearned = localStorage.getItem(`cung_dang_${uid}_learned_vocab_v1`);
                    if (rawLearned) {
                        const items = JSON.parse(rawLearned);
                        if (Array.isArray(items)) {
                            items.forEach(it => {
                                if (!learnedVocabItems.find(x => (x.word || '').toLowerCase() === (it.word || '').toLowerCase())) {
                                    learnedVocabItems.push(it);
                                }
                            });
                        }
                    }

                    const rawSaved = localStorage.getItem(`cung_dang_${uid}_saved_vocab_v1`);
                    if (rawSaved) {
                        const sItems = JSON.parse(rawSaved);
                        if (Array.isArray(sItems)) {
                            sItems.forEach(it => {
                                if (!savedVocabItems.find(x => (x.word || '').toLowerCase() === (it.word || '').toLowerCase())) {
                                    savedVocabItems.push(it);
                                }
                            });
                        }
                    }
                } catch (e) {
                    console.warn('Lỗi đọc dữ liệu học tập cục bộ:', e);
                }
            },

            saveToLocalStorage() {
                try {
                    const uid = (currentUserAccount && currentUserAccount.id) ? currentUserAccount.id : 'guest';
                    localStorage.setItem(`cung_dang_${uid}_study_state_v1`, JSON.stringify({
                        xp: state.xp,
                        streak: state.streak,
                        vocabLearned: Math.max(state.vocabLearned, learnedVocabItems.length),
                        dictationDone: state.dictationDone,
                        studyMinutes: state.studyMinutes,
                        listenDone: state.listenDone || 0,
                        readDone: state.readDone || 0,
                        grammarDone: state.grammarDone || 0,
                        totalAnswers: state.totalAnswers || 0,
                        correctAnswers: state.correctAnswers || 0,
                        listenTotalAnswers: state.listenTotalAnswers || 0,
                        listenCorrectAnswers: state.listenCorrectAnswers || 0,
                        readTotalAnswers: state.readTotalAnswers || 0,
                        readCorrectAnswers: state.readCorrectAnswers || 0,
                        grammarTotalAnswers: state.grammarTotalAnswers || 0,
                        grammarCorrectAnswers: state.grammarCorrectAnswers || 0
                    }));
                    localStorage.setItem(`cung_dang_${uid}_learned_vocab_v1`, JSON.stringify(learnedVocabItems));
                    localStorage.setItem(`cung_dang_${uid}_saved_vocab_v1`, JSON.stringify(savedVocabItems));
                } catch (e) {}
            },

            connectStream() {
                if (typeof EventSource === 'undefined') return;
                if (!currentUserAccount) {
                    if (this.evtSource) {
                        this.evtSource.close();
                        this.evtSource = null;
                    }
                    this.isConnected = false;
                    this.updateUIStatus();
                    return;
                }
                try {
                    if (this.evtSource) {
                        this.evtSource.close();
                        this.evtSource = null;
                    }
                    this.evtSource = new EventSource('/api/study-sync/stream');

                    this.evtSource.onopen = () => {
                        this.isConnected = true;
                        this.updateUIStatus();
                    };

                    this.evtSource.onmessage = (e) => {
                        try {
                            const payload = JSON.parse(e.data);
                            if (payload.type === 'INIT_STATE') {
                                const currentUid = currentUserAccount ? currentUserAccount.id : null;
                                if (!payload.userId || !currentUid || payload.userId === currentUid) {
                                    this.handleIncomingData(payload.data, false);
                                }
                            } else if (payload.type === 'SYNC_UPDATE') {
                                const currentUid = currentUserAccount ? currentUserAccount.id : null;
                                const isSameUser = !payload.userId || !currentUid || payload.userId === currentUid;
                                if (isSameUser && payload.senderDeviceId !== this.deviceId) {
                                    this.handleIncomingData(payload.data, true, payload);
                                }
                            }
                        } catch (err) {}
                    };

                    this.evtSource.onerror = () => {
                        this.isConnected = false;
                        this.updateUIStatus();
                    };
                } catch (e) {}
            },

            disconnect() {
                if (this.evtSource) {
                    this.evtSource.close();
                    this.evtSource = null;
                }
                this.isConnected = false;
                this.updateUIStatus();
            },

            handleIncomingData(data, isLiveUpdate = false, eventMeta = null) {
                if (!data) return;
                let hasChanges = false;

                // 1. Cập nhật XP & Metrics
                if (data.state) {
                    if (data.state.xp > state.xp) { state.xp = data.state.xp; hasChanges = true; }
                    if (data.state.streak > state.streak) { state.streak = data.state.streak; hasChanges = true; }
                    if (data.state.dictationDone > state.dictationDone) { state.dictationDone = data.state.dictationDone; hasChanges = true; }
                    if ((data.state.grammarDone || 0) > (state.grammarDone || 0)) { state.grammarDone = data.state.grammarDone; hasChanges = true; }
                    if ((data.state.readDone || 0) > (state.readDone || 0)) { state.readDone = data.state.readDone; hasChanges = true; }
                    if ((data.state.listenDone || 0) > (state.listenDone || 0)) { state.listenDone = data.state.listenDone; hasChanges = true; }
                    if ((data.state.studyMinutes || 0) > (state.studyMinutes || 0)) { state.studyMinutes = data.state.studyMinutes; hasChanges = true; }
                }

                // 2. Cập nhật danh sách từ vựng đã thuộc
                if (Array.isArray(data.learnedVocabItems)) {
                    data.learnedVocabItems.forEach(it => {
                        if (!learnedVocabItems.find(x => (x.word || '').toLowerCase() === (it.word || '').toLowerCase())) {
                            learnedVocabItems.push(it);
                            hasChanges = true;
                        }
                    });
                }
                state.vocabLearned = Math.max(state.vocabLearned, learnedVocabItems.length);

                // 3. Cập nhật danh sách từ vựng đã lưu
                if (Array.isArray(data.savedVocabItems)) {
                    data.savedVocabItems.forEach(it => {
                        if (!savedVocabItems.find(x => (x.word || '').toLowerCase() === (it.word || '').toLowerCase())) {
                            savedVocabItems.push(it);
                            hasChanges = true;
                        }
                    });
                }

                // 4. ĐỒNG BỘ TOÀN BỘ SỔ TAKE NOTE (Bao gồm hình ảnh base64, tài liệu đính kèm)
                if (Array.isArray(data.takeNotesList) && data.takeNotesList.length > 0) {
                    const map = new Map();
                    takeNotesList.forEach(n => map.set(n.id, n));
                    let notesChanged = false;
                    data.takeNotesList.forEach(inNote => {
                        const ex = map.get(inNote.id);
                        if (!ex || (inNote.updatedAtMs || 0) >= (ex.updatedAtMs || 0)) {
                            map.set(inNote.id, inNote);
                            notesChanged = true;
                        }
                    });
                    if (notesChanged) {
                        takeNotesList = Array.from(map.values());
                        persistTakeNotes();
                        renderTakeNoteSidebarList();
                        // Nếu trang ghi chú đang mở được cập nhật thì nạp lại nội dung ảnh và chữ vào trình soạn thảo
                        const active = takeNotesList.find(n => n.id === activeNoteId);
                        if (active) {
                            loadActiveTakeNoteIntoEditor();
                        }
                        hasChanges = true;
                    }
                }

                // 5. ĐỒNG BỘ CÂU HỎI NGỮ PHÁP ĐÃ LƯU
                if (Array.isArray(data.savedGrammarNotes)) {
                    let gramChanged = false;
                    data.savedGrammarNotes.forEach(gn => {
                        if (!savedGrammarNotes.find(x => x.q === gn.q)) {
                            savedGrammarNotes.push(gn);
                            gramChanged = true;
                        }
                    });
                    if (gramChanged) {
                        const countEl = document.getElementById('grammarNotebookCount');
                        if (countEl) countEl.textContent = savedGrammarNotes.length;
                        const listEl = document.getElementById('grammarSavedList');
                        if (listEl) {
                            listEl.innerHTML = savedGrammarNotes.map((n, i) => `
                                <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 text-xs">
                                    <div class="font-extrabold text-slate-900 dark:text-white">${i + 1}. ${n.q}</div>
                                    <div class="text-purple-600 font-bold mt-1">✓ Đáp án: ${n.ans}</div>
                                    <div class="text-slate-500 mt-0.5">${n.step}</div>
                                </div>
                            `).join('');
                        }
                        hasChanges = true;
                    }
                }

                // 6. ĐỒNG BỘ TỪ ĐIỂN ĐÃ LƯU
                if (Array.isArray(data.savedWords)) {
                    if (!state.savedWords) state.savedWords = [];
                    data.savedWords.forEach(sw => {
                        if (!state.savedWords.find(x => (x.en || '').toLowerCase() === (sw.en || '').toLowerCase())) {
                            state.savedWords.push(sw);
                            hasChanges = true;
                        }
                    });
                }

                if (hasChanges || isLiveUpdate) {
                    this.saveToLocalStorage();
                    updateDashboardMetrics();
                    renderLearnedVocabList();
                    renderSavedVocabList();

                    const learnedBadge = document.getElementById('learnedWordsBadge');
                    if (learnedBadge) learnedBadge.textContent = learnedVocabItems.length;
                    const headerLearned = document.getElementById('vocabHeaderLearned');
                    if (headerLearned) headerLearned.textContent = state.vocabLearned;
                    const dictationBadge = document.getElementById('dictationDoneCount');
                    if (dictationBadge) dictationBadge.textContent = `${state.dictationDone} câu`;
                }

                // Đã gỡ bỏ thông báo popup đồng bộ thiết bị khác & XP theo yêu cầu người dùng (vẫn đồng bộ dữ liệu âm thầm).
            },

            broadcastLearning(action, lastActionWord = '', xpGained = 5) {
                this.saveToLocalStorage();
                updateDashboardMetrics();

                if (!currentUserAccount) return;

                const payload = {
                    deviceId: this.deviceId,
                    deviceName: this.deviceName,
                    action: action,
                    lastActionWord: lastActionWord,
                    xpGained: xpGained,
                    state: {
                        xp: state.xp,
                        vocabLearned: Math.max(state.vocabLearned, learnedVocabItems.length),
                        dictationDone: state.dictationDone,
                        grammarDone: state.grammarDone || 0,
                        readDone: state.readDone || 0,
                        listenDone: state.listenDone || 0,
                        studyMinutes: state.studyMinutes || 0
                    },
                    learnedVocabItems: learnedVocabItems,
                    savedVocabItems: savedVocabItems,
                    takeNotesList: takeNotesList,
                    savedGrammarNotes: savedGrammarNotes,
                    savedWords: state.savedWords || []
                };

                // Đẩy sang Local Server
                fetch('/api/study-sync', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                })
                .then(r => r.json())
                .then(res => {
                    if (res && res.data && res.data.streakInfo) {
                        renderStreakWeekDays(res.data.streakInfo);
                    }
                })
                .catch(() => {});
            },

            forcePullLatest() {
                if (!currentUserAccount) {
                    showToast('ℹ️ Vui lòng đăng nhập để đồng bộ tiến độ.');
                    return;
                }
                fetch('/api/study-sync')
                    .then(r => r.json())
                    .then(res => {
                        if (res && res.data) {
                            this.handleIncomingData(res.data, true, {
                                senderDeviceName: res.data.lastSourceDevice || 'Máy chủ',
                                lastActionWord: 'Toàn bộ dữ liệu',
                                xpGained: 0
                            });
                            if (res.data.streakInfo) {
                                renderStreakWeekDays(res.data.streakInfo);
                            }
                            showToast('✅ Đã kiểm tra và đồng bộ dữ liệu mới nhất!');
                        }
                    })
                    .catch(() => {
                        showToast('ℹ️ Đang hoạt động ở chế độ Offline.');
                    });
            },

            playChime() {
                try {
                    const ctx = new (window.AudioContext || window.webkitAudioContext)();
                    const osc1 = ctx.createOscillator();
                    const osc2 = ctx.createOscillator();
                    const gain = ctx.createGain();
                    osc1.type = 'sine'; osc2.type = 'sine';
                    osc1.frequency.setValueAtTime(587.33, ctx.currentTime);
                    osc2.frequency.setValueAtTime(880, ctx.currentTime + 0.1);
                    gain.gain.setValueAtTime(0.1, ctx.currentTime);
                    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
                    osc1.connect(gain); osc2.connect(gain); gain.connect(ctx.destination);
                    osc1.start(); osc2.start(ctx.currentTime + 0.1);
                    osc1.stop(ctx.currentTime + 0.1); osc2.stop(ctx.currentTime + 0.35);
                } catch(e) {}
            },

            flashSyncButton(fromDevice) {
                const btn = document.getElementById('topSyncStatusBtn');
                const txt = document.getElementById('topSyncStatusText');
                if (!btn) return;
                btn.classList.add('ring-2', 'ring-emerald-400', 'bg-emerald-100');
                if (txt) txt.textContent = `Vừa nhận từ ${fromDevice}!`;
                setTimeout(() => {
                    btn.classList.remove('ring-2', 'ring-emerald-400', 'bg-emerald-100');
                    if (txt) txt.textContent = 'Đồng bộ Realtime';
                }, 3500);
            },

            updateUIStatus() {
                const dot = document.getElementById('syncPulseDot');
                const txt = document.getElementById('topSyncStatusText');
                if (dot) dot.className = this.isConnected ? 'w-2 h-2 rounded-full bg-emerald-500 animate-pulse' : 'w-2 h-2 rounded-full bg-amber-400';
                if (txt) txt.textContent = this.isConnected ? 'Đồng bộ Realtime' : 'Đang kết nối';

                const modalDot = document.getElementById('modalSyncStatusDot');
                const modalLbl = document.getElementById('modalSyncStatusLabel');
                const modalBadge = document.getElementById('modalCurrentDeviceBadge');
                const modalCount = document.getElementById('modalSyncVocabCount');
                const modalTime = document.getElementById('modalSyncLastTime');

                if (modalDot) modalDot.className = this.isConnected ? 'w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping' : 'w-2.5 h-2.5 rounded-full bg-amber-400';
                if (modalLbl) modalLbl.textContent = this.isConnected ? 'ĐANG KẾT NỐI REAL-TIME TỰ ĐỘNG' : 'CHẾ ĐỘ OFFLINE LOCAL';
                if (modalBadge) modalBadge.textContent = `Thiết bị này: ${this.deviceName}`;
                if (modalCount) modalCount.textContent = `${learnedVocabItems.length} từ`;
                if (modalTime) modalTime.textContent = new Date().toLocaleTimeString('vi-VN');
            }
        };

        window.StudySync = StudySync;

        function initAllAppViews() {
            try {
                StudySync.init();
                const isDark = document.documentElement.classList.contains('dark');
                const themeIcon = document.getElementById('themeIcon');
                if (themeIcon) {
                    themeIcon.className = isDark ? 'fa-solid fa-moon text-[15px] text-amber-300' : 'fa-regular fa-sun text-[15px]';
                }
                applyCurrentAccountToUI();
                if (typeof window.syncTrackAdaptiveUI === 'function') {
                    window.syncTrackAdaptiveUI();
                }
                const yieldTask = (fn, delay = 0) => {
                    if (typeof window.requestIdleCallback === 'function' && delay >= 80) {
                        window.requestIdleCallback(() => { try { fn(); } catch (e) {} }, { timeout: delay + 250 });
                    } else {
                        setTimeout(() => { try { fn(); } catch (e) {} }, delay);
                    }
                };
                yieldTask(() => renderAllMascots(), 16);
                yieldTask(() => updateDashboardMetrics(), 48);
                if (window.EtsAdaptiveScorer) {
                    yieldTask(() => window.EtsAdaptiveScorer && window.EtsAdaptiveScorer.renderDashboardWidget(), 120);
                }
            } catch (err) {
                console.error('App views initialization warning:', err);
            }
        }
        window.initAllAppViews = initAllAppViews;

        function setupTakeNotePasteListener() {
            const paperEditor = document.getElementById('takeNoteEditorPaper');
            if (paperEditor && !paperEditor._pasteListenerAttached) {
                paperEditor._pasteListenerAttached = true;
                paperEditor.addEventListener('paste', function (e) {
                    const items = (e.clipboardData || e.originalEvent?.clipboardData)?.items;
                    if (items) {
                        for (const item of items) {
                            if (item.type.indexOf('image') !== -1) {
                                e.preventDefault();
                                const file = item.getAsFile();
                                const reader = new FileReader();
                                reader.onload = function (evt) {
                                    const dataUrl = evt.target.result;
                                    const imgHtml = `
                                        <div class="my-2 text-center">
                                            <img src="${dataUrl}" alt="Ảnh dán clipboard" class="max-w-full h-auto rounded-xl border border-slate-200 mx-auto shadow-sm" style="max-height: 520px;" />
                                            <p class="text-xs text-slate-500 mt-1 italic">📷 Ảnh chụp màn hình dán trực tiếp</p>
                                        </div><p><br></p>
                                    `;
                                    document.execCommand('insertHTML', false, imgHtml);
                                    saveCurrentTakeNote();
                                    showToast('🖼️ Đã dán ảnh vào Sổ Take Note và tự động đồng bộ!');
                                };
                                reader.readAsDataURL(file);
                                return;
                            }
                        }
                    }
                });
            }
        }

        // Lắng nghe phím Escape để đóng nhanh cửa sổ Auth Modal
        window.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' || e.key === 'Esc') {
                closeAuthModal();
            }
        });

        // Khởi chạy Gatekeeper & Master Views NGAY LẬP TỨC khi DOM sẵn sàng (Zero-delay)
        
        // =========================================================================
        // MOBILE EXPERIENCE ENGINE (iOS & Android Virtual Keyboard & AudioContext)
        // =========================================================================
        function initMobileExperience() {
            // 1. Unlock AudioContext trên thiết bị di động (Mobile Autoplay Restriction)
            const unlockAudio = () => {
                try {
                    const AudioContext = window.AudioContext || window.webkitAudioContext;
                    if (AudioContext) {
                        if (!window._globalAudioCtx) {
                            window._globalAudioCtx = new AudioContext();
                        }
                        if (window._globalAudioCtx.state === 'suspended') {
                            window._globalAudioCtx.resume();
                        }
                    }
                    if (window.VocabGameWorkstation && window.VocabGameWorkstation.audioCtx && window.VocabGameWorkstation.audioCtx.state === 'suspended') {
                        window.VocabGameWorkstation.audioCtx.resume();
                    }
                } catch (e) {}
                window.removeEventListener('touchstart', unlockAudio);
                window.removeEventListener('pointerdown', unlockAudio);
            };
            window.addEventListener('touchstart', unlockAudio, { passive: true });
            window.addEventListener('pointerdown', unlockAudio, { passive: true });

            // 2. VisualViewport & Virtual Keyboard Resize Manager (iOS & Android)
            const handleViewportChange = () => {
                if (!window.visualViewport) return;
                const vh = window.visualViewport.height;
                const totalH = window.innerHeight;
                const isKeyboard = vh < totalH * 0.78;
                
                document.documentElement.style.setProperty('--mobile-visual-height', `${vh}px`);
                document.body.classList.toggle('keyboard-open', isKeyboard);

                const nav = document.getElementById('mobileBottomNav');
                if (nav) {
                    nav.style.display = isKeyboard ? 'none' : '';
                }
            };

            if (window.visualViewport) {
                window.visualViewport.addEventListener('resize', handleViewportChange);
                window.visualViewport.addEventListener('scroll', handleViewportChange);
                handleViewportChange();
            }

            // Fallback cho trình duyệt cũ
            window.addEventListener('focusin', (e) => {
                const tag = e.target.tagName ? e.target.tagName.toLowerCase() : '';
                if (tag === 'input' || tag === 'textarea') {
                    document.body.classList.add('keyboard-open');
                    const nav = document.getElementById('mobileBottomNav');
                    if (nav) nav.style.display = 'none';
                }
            });

            window.addEventListener('focusout', (e) => {
                setTimeout(() => {
                    const active = document.activeElement;
                    const tag = active && active.tagName ? active.tagName.toLowerCase() : '';
                    if (tag !== 'input' && tag !== 'textarea') {
                        document.body.classList.remove('keyboard-open');
                        const nav = document.getElementById('mobileBottomNav');
                        if (nav) nav.style.display = '';
                    }
                }, 150);
            });
        }
        if (typeof window !== 'undefined') {
            window.initMobileExperience = initMobileExperience;
        }
    
        function bootstrapApplication() {
            try { initMobileExperience(); } catch(e) {}
            // Dọn dẹp an toàn các khóa tiến độ ngữ pháp cũ chưa gắn userId (tránh hiển thị nhầm 2% từ dữ liệu cache cũ)
            try {
                for (let i = localStorage.length - 1; i >= 0; i--) {
                    const key = localStorage.key(i);
                    if (key && key.startsWith('grammar_progress_') && !key.slice('grammar_progress_'.length).includes('_')) {
                        localStorage.removeItem(key);
                    }
                }
            } catch (e) {}

            UserAuthEngine.init();
            initAllAppViews();
            setupTakeNotePasteListener();
            if (typeof updateSanhAndSidebarVisibility === 'function') {
                updateSanhAndSidebarVisibility(!!currentUserAccount);
            }
            if (typeof initSidebarState === 'function') {
                initSidebarState();
            }
            if (window.DailyTaskManager && typeof window.DailyTaskManager.render === 'function') {
                setTimeout(() => window.DailyTaskManager && window.DailyTaskManager.render(), 0);
            }
            try {
                const path = (window.location && window.location.pathname) || '';
                const initialHash = window.location.hash.replace('#', '');
                if (initialHash.startsWith('trap=') && typeof switchTab === 'function') {
                    window._pendingTrapSlug = initialHash.slice(5) || 'trap-p1-being';
                    switchTab('bay-de-thi', true);
                } else if (initialHash === 'portfolio-3d') {
                    if (window.VnPortfolio3D) {
                        window.VnPortfolio3D.open({ mode: currentUserAccount ? 'preview' : 'gate' });
                    }
                } else if (initialHash && typeof switchTab === 'function' && typeof tabConfig !== 'undefined' && tabConfig[initialHash]) {
                    switchTab(initialHash, true);
                } else if (path.includes('/study') || path.includes('/match') || path === '/vocabulary') {
                    const bootVocab = () => {
                        if (window.VocabularyEngine && typeof window.VocabularyEngine.init === 'function') {
                            window.VocabularyEngine.init();
                        }
                    };
                    if (window.DocumentToolkit && typeof window.DocumentToolkit.ensureBundle === 'function') {
                        window.DocumentToolkit.ensureBundle('vocab-dict').then(bootVocab).catch(() => {});
                    } else {
                        bootVocab();
                    }
                    return;
                } else if (path.startsWith('/grammar')) {
                    if (window.DocumentToolkit && typeof window.DocumentToolkit.ensureBundle === 'function') {
                        window.DocumentToolkit.ensureBundle('grammar').catch(() => {});
                    }
                } else if (typeof switchTab === 'function') {
                    switchTab('hom-nay', true);
                }
                if (!window._hashChangeRouterAttached) {
                    window._hashChangeRouterAttached = true;
                    window.addEventListener('hashchange', function() {
                        try {
                            const hRaw = (window.location.hash || '').replace('#', '');
                            if (!hRaw) {
                                const curPath = (window.location.pathname || '/');
                                if (curPath.includes('/vocabulary/') || curPath.startsWith('/grammar/')) return;
                            }
                            const h = hRaw || 'hom-nay';
                            if (h === 'portfolio-3d') {
                                if (window.VnPortfolio3D) {
                                    window.VnPortfolio3D.open({ mode: currentUserAccount ? 'preview' : 'gate' });
                                }
                                return;
                            }
                            if (h.startsWith('trap=') && typeof switchTab === 'function') {
                                window._pendingTrapSlug = h.slice(5) || 'trap-p1-being';
                                switchTab('bay-de-thi', true);
                            } else if (typeof switchTab === 'function' && typeof tabConfig !== 'undefined') {
                                switchTab(tabConfig[h] ? h : 'hom-nay', true);
                            }
                        } catch (err) {}
                    });
                }
            } catch(e) {}
        }

        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', bootstrapApplication);
        } else {
            bootstrapApplication();
        }

        // Safeguard trên window.onload trong trường hợp có tài nguyên trễ
        window.onload = function () {
            try {
                if (!currentUserAccount && !window._userAuthInitDone) {
                    UserAuthEngine.init();
                }
                setupTakeNotePasteListener();
                // Chỉ render sẵn nếu tab đó đang mở ở màn hình hiện tại
                const vocabView = document.getElementById('view-tu-vung');
                const vocabGrid = document.getElementById('vocabModeCardsContainer');
                if (vocabView && !vocabView.classList.contains('hidden') && vocabGrid && !vocabGrid.children.length) {
                    renderAllVocabGroups();
                }
                const gramView = document.getElementById('view-ngu-phap');
                const gramGrid = document.getElementById('grammarAllGroupsContainer');
                if (gramView && !gramView.classList.contains('hidden') && gramGrid && !gramGrid.children.length) {
                    renderAllGrammarGroups();
                }
            } catch (err) {
                console.error('Window onload safeguard warning:', err);
            }
        };
