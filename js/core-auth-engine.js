        // =========================================================================
        // 8. PROFILE DROPDOWN, ACCOUNT PROFILE (IMAGE 3), SETTINGS (IMAGE 4) & MULTI-USER AUTH
        // =========================================================================
        const defaultAccountsList = [];
        let accountsDirectory = [];
        if (!currentUserAccount) currentUserAccount = null;
        if (!window.currentUserAccount) window.currentUserAccount = null;

        window.getCurrentUser = function() {
            if (currentUserAccount && currentUserAccount.id) {
                window.currentUserAccount = currentUserAccount;
                return currentUserAccount;
            }
            if (window.currentUserAccount && window.currentUserAccount.id) {
                currentUserAccount = window.currentUserAccount;
                return window.currentUserAccount;
            }
            try {
                const s = localStorage.getItem('cung_dang_session_user');
                if (s) {
                    const u = JSON.parse(s);
                    if (u && u.id) {
                        currentUserAccount = u;
                        window.currentUserAccount = u;
                        return u;
                    }
                }
            } catch(e) {}
            return null;
        };

        function getAccountDisplayName(account) {
            if (!account || typeof account !== 'object') return 'Thành viên';
            const placeholders = /^(khách|guest|học viên|hoc vien|user|account|tài khoản|tai khoan)$/i;
            const candidates = [account.displayName, account.fullName, account.name];
            for (const candidate of candidates) {
                if (typeof candidate !== 'string') continue;
                const value = candidate.trim();
                if (!value || placeholders.test(value) || value.includes('@')) continue;
                return value;
            }
            const username = typeof account.username === 'string' ? account.username.trim() : '';
            if (username && !placeholders.test(username) && !username.includes('@')) {
                return username.replace(/[._-]+/g, ' ').replace(/\s+/g, ' ').trim();
            }
            const email = typeof account.email === 'string' ? account.email.trim() : '';
            const localPart = email.includes('@') ? email.split('@')[0] : '';
            if (localPart) return localPart.replace(/[._-]+/g, ' ').replace(/\s+/g, ' ').trim();
            return account.id ? 'Thành viên' : 'Khách';
        }

        function renderStreakWeekDays(streakInfo) {
            const row = document.getElementById('memberStreakDaysRow');
            const title = document.getElementById('sanhMemberStreakTitle');
            const streakVal = document.getElementById('sanhMemberStreakVal');
            const streakCount = streakInfo?.streak !== undefined ? streakInfo.streak : ((currentUserAccount && currentUserAccount.streak !== undefined) ? currentUserAccount.streak : (state.streak || 0));

            if (title) title.textContent = `${streakCount} ngày liên tiếp`;
            if (streakVal) streakVal.textContent = `${streakCount} ngày`;

            if (!row) return;

            // Xây dựng 7 ngày trong tuần hiện tại (T2 -> CN)
            const todayIdx = (new Date().getDay() + 6) % 7; // 0 = T2, 6 = CN
            const weekDays = (streakInfo && Array.isArray(streakInfo.weekDays) && streakInfo.weekDays.length === 7)
                ? streakInfo.weekDays
                : [
                    { label: 'T2', active: streakCount >= (todayIdx >= 0 ? 1 : 0) },
                    { label: 'T3', active: streakCount >= (todayIdx >= 1 ? 2 : 0) },
                    { label: 'T4', active: streakCount >= (todayIdx >= 2 ? 3 : 0) },
                    { label: 'T5', active: streakCount >= (todayIdx >= 3 ? 4 : 0) },
                    { label: 'T6', active: streakCount >= (todayIdx >= 4 ? 5 : 0) },
                    { label: 'T7', active: streakCount >= (todayIdx >= 5 ? 6 : 0) },
                    { label: 'CN', active: streakCount >= (todayIdx >= 6 ? 7 : 0) }
                ];

            row.innerHTML = weekDays.map((d, idx) => {
                const isToday = idx === todayIdx;
                if (d.active) {
                    return `
                        <div class="flex flex-col items-center gap-0.5">
                            <div class="w-5 h-5 rounded-full bg-amber-500 text-white flex items-center justify-center text-[9px] shadow-xs ${isToday ? 'ring-2 ring-amber-300 dark:ring-amber-600 font-bold' : ''}" title="${d.label}: Đã học liên tục">
                                <i class="fa-solid fa-fire text-[8.5px]"></i>
                            </div>
                            <span class="text-xs font-bold text-amber-700 dark:text-amber-400">${d.label}</span>
                        </div>
                    `;
                }
                return `
                    <div class="flex flex-col items-center gap-0.5">
                        <div class="w-5 h-5 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-[9px] text-slate-400 ${isToday ? 'ring-2 ring-blue-400 dark:ring-blue-500 font-bold text-blue-600' : ''}" title="${d.label}: Chưa có hoạt động">
                            ${isToday ? '•' : ''}
                        </div>
                        <span class="text-xs font-semibold text-slate-400">${d.label}</span>
                    </div>
                `;
            }).join('');
        }
        window.renderStreakWeekDays = renderStreakWeekDays;

        function applyGuestStateToUI() {
            currentUserAccount = null;
            window.currentUserAccount = null;
            const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };

            let guestTarget = null;
            try {
                const rawTarget = localStorage.getItem('toeic_guest_target');
                if (rawTarget) guestTarget = JSON.parse(rawTarget);
            } catch (e) {}

            setTxt('userNameDisplay', 'Học viên!');
            setTxt('topUserName', 'Chưa đăng nhập');
            setTxt('dropdownUserName', 'Chưa đăng nhập');
            setTxt('dropdownUserEmail', 'Vui lòng đăng nhập để bắt đầu');
            setTxt('sanhGreetingPrefix', 'Chào bạn,');
            setTxt('sanhMemberGreetingName', 'Học viên!');
            setTxt('sanhHeaderSubText', 'Chế độ Khách · Chưa đăng nhập');
            setTxt('sanhMemberProfileName', 'Khách');
            setTxt('sanhMemberDropdownEmail', 'Chưa đăng nhập');
            setTxt('mobileDropdownEmail', 'Chưa đăng nhập');
            setTxt('memberTargetScore', (guestTarget && guestTarget.targetScore) || 'Chưa đặt');
            setTxt('memberExamDate', (guestTarget && guestTarget.examDate) ? `Thi: ${guestTarget.examDate}` : 'Bấm để thiết lập ngày thi');
            setTxt('memberVocabCount', '0');
            setTxt('memberAccuracyVal', 'Độ nhớ: Chưa kiểm tra');
            setTxt('memberStudyTime', 'Chưa học');
            setTxt('memberStudyTimeSub', 'Hôm nay: 0 phút');
            setTxt('sanhMemberStreakVal', '0 ngày');
            setTxt('sanhMemberStreakTitle', '0 ngày liên tiếp');
            setTxt('targetScoreVal', (guestTarget && guestTarget.targetScore) || '--');
            setTxt('targetDateVal', (guestTarget && guestTarget.examDate) ? `Thi: ${guestTarget.examDate}` : 'Chưa đặt');

            renderStreakWeekDays({ streak: 0, weekDays: [] });
            if (window.DailyTaskManager && typeof window.DailyTaskManager.render === 'function') {
                window.DailyTaskManager.render();
            }

            const sanhAv = document.getElementById('sanhMemberAvatar');
            if (sanhAv) {
                sanhAv.textContent = '?';
                sanhAv.className = 'w-7 h-7 rounded-full bg-slate-400 text-white font-extrabold text-xs flex items-center justify-center ring-2 ring-slate-300/40';
            }
            const mobTopAv = document.getElementById('mobileTopAvatar');
            if (mobTopAv) {
                mobTopAv.innerHTML = '<span id="mobileTopAvatarText">?</span>';
                mobTopAv.className = 'w-8 h-8 rounded-full bg-slate-400 text-white font-bold text-xs flex items-center justify-center ring-2 ring-slate-400/50 cursor-pointer';
            }

            // Đảm bảo các ô hồ sơ trống trơn
            const nameIn = document.getElementById('profileFullNameInput');
            const emailIn = document.getElementById('profileEmailInput');
            const targetIn = document.getElementById('profileTargetScoreInput');
            const dateIn = document.getElementById('profileExamDateInput');
            if (nameIn) nameIn.value = '';
            if (emailIn) emailIn.value = '';
            if (targetIn) targetIn.value = '';
            if (dateIn) dateIn.value = '';

            const avatarPrev = document.getElementById('profileAvatarPreview');
            if (avatarPrev) {
                avatarPrev.innerHTML = '<i class="fa-solid fa-user"></i>';
                avatarPrev.className = 'w-20 h-20 rounded-full bg-blue-600 text-white font-extrabold text-2xl flex items-center justify-center shadow-lg ring-4 ring-white dark:ring-slate-800 overflow-hidden cursor-pointer';
            }

            // Đảm bảo các ô đăng nhập trống trơn
            const loginEmailIn = document.getElementById('loginEmailInput');
            if (loginEmailIn) loginEmailIn.value = '';
            const loginPassIn = document.getElementById('loginPasswordInput');
            if (loginPassIn) loginPassIn.value = '';

            // Đặt tất cả chỉ số về 0 để không lẫn lộn với bất kỳ ai
            state.xp = 0;
            state.streak = 0;
            state.vocabLearned = 0;
            state.dictationDone = 0;
            state.grammarDone = 0;
            state.readDone = 0;
            state.listenDone = 0;
            state.studyMinutes = 0;
            state.totalAnswers = 0;
            state.correctAnswers = 0;
            learnedVocabItems = [];
            savedVocabItems = [];
            savedGrammarNotes = window.savedGrammarNotes = [];
            state.savedWords = [];

            updateDashboardMetrics();
            if (typeof window.updateDashboardStudioHero === 'function') {
                window.updateDashboardStudioHero();
            }
            const _tvVis = (id) => { const el = document.getElementById('view-' + id); return !!(el && !el.classList.contains('hidden')); };
            if (_tvVis('tu-vung')) {
                renderLearnedVocabList();
                renderSavedVocabList();
                renderAllVocabGroups();
            }
            if (_tvVis('ngu-phap')) {
                renderAllGrammarGroups();
            }
            renderMultiAccountLists();
            if (typeof updateSanhAndSidebarVisibility === 'function') {
                updateSanhAndSidebarVisibility(false);
            }
        }

        function closeAllProfileDropdowns() {
            const m1 = document.getElementById('profileDropdownMenu');
            if (m1) m1.classList.add('hidden');
            const m2 = document.getElementById('sanhMemberProfileMenu');
            if (m2) m2.classList.add('hidden');
            const m3 = document.getElementById('mobileProfileMenu');
            if (m3) m3.classList.add('hidden');
            const bubble = document.getElementById('heroSoiMayBubble');
            if (bubble) bubble.classList.remove('invisible', 'opacity-0');
        }

        function toggleMemberProfileDropdown(e) {
            if (e) e.stopPropagation();
            const menu = document.getElementById('sanhMemberProfileMenu');
            if (menu) {
                const isOpening = menu.classList.contains('hidden');
                menu.classList.toggle('hidden');
                const bubble = document.getElementById('heroSoiMayBubble');
                if (bubble) {
                    if (isOpening) {
                        bubble.classList.add('invisible', 'opacity-0');
                    } else {
                        bubble.classList.remove('invisible', 'opacity-0');
                    }
                }
            }
        }

        function toggleProfileDropdown(e) {
            if (e) e.stopPropagation();
            const menu = document.getElementById('profileDropdownMenu');
            if (menu) menu.classList.toggle('hidden');
        }

        function toggleMobileProfileDropdown(e) {
            if (e) e.stopPropagation();
            const menu = document.getElementById('mobileProfileMenu');
            if (menu) menu.classList.toggle('hidden');
        }

        // Close profile dropdown when clicking outside
        document.addEventListener('click', function (e) {
            const w1 = document.getElementById('profileDropdownWrapper');
            const m1 = document.getElementById('profileDropdownMenu');
            if (w1 && m1 && !w1.contains(e.target)) {
                m1.classList.add('hidden');
            }

            const w2 = document.getElementById('sanhMemberDropdownWrapper');
            const m2 = document.getElementById('sanhMemberProfileMenu');
            if (w2 && m2 && !w2.contains(e.target)) {
                m2.classList.add('hidden');
                const bubble = document.getElementById('heroSoiMayBubble');
                if (bubble) bubble.classList.remove('invisible', 'opacity-0');
            }

            const w3 = document.getElementById('mobileProfileDropdownWrapper');
            const m3 = document.getElementById('mobileProfileMenu');
            if (w3 && m3 && !w3.contains(e.target)) {
                m3.classList.add('hidden');
            }
        });

        function openAccountProfileView() {
            closeAllProfileDropdowns();
            if (!currentUserAccount) {
                showToast('⚠️ Vui lòng đăng nhập hoặc tạo tài khoản để quản lý hồ sơ!');
                if (window.UserAuthEngine) window.UserAuthEngine.showForcedGatekeeper();
                return;
            }
            populateAccountProfileForm();
            switchTab('tai-khoan');
            if (window.RankAvatarFrames && typeof window.RankAvatarFrames.renderShowcaseInProfile === 'function') {
                window.RankAvatarFrames.renderShowcaseInProfile();
                window.RankAvatarFrames.updateHeaderAvatar(currentUserAccount);
            }
        }

        function openAccountSettingsView() {
            closeAllProfileDropdowns();
            if (!currentUserAccount) {
                showToast('⚠️ Vui lòng đăng nhập hoặc tạo tài khoản để cài đặt!');
                if (window.UserAuthEngine) window.UserAuthEngine.showForcedGatekeeper();
                return;
            }
            updateSettingsThemeButtonsUI();
            initBocBangSettingsGlobalUI();
            switchTab('cai-dat');
        }

        function saveBocBangSettingsFromGlobal() {
            const engine = document.getElementById('settingsSttEngineSelect')?.value || 'browser_transformers';
            const key = (document.getElementById('settingsGroqApiKeyInput')?.value || '').trim();
            localStorage.setItem('cd_stt_engine', engine);
            localStorage.setItem('cd_groq_api_key', key);
            if (window.ToeicBocBangStation && window.ToeicBocBangStation.instance) {
                window.ToeicBocBangStation.instance.activeEngine = engine;
                window.ToeicBocBangStation.instance.groqApiKey = key;
            }
            if (typeof showToast === 'function') showToast('✅ Đã lưu cấu hình AI Bóc Băng!');
        }

        function initBocBangSettingsGlobalUI() {
            const engine = localStorage.getItem('cd_stt_engine') || 'browser_transformers';
            const key = localStorage.getItem('cd_groq_api_key') || '';
            const sel = document.getElementById('settingsSttEngineSelect');
            const inp = document.getElementById('settingsGroqApiKeyInput');
            if (sel) sel.value = engine;
            if (inp) inp.value = key;
        }

        function populateAccountProfileForm() {
            const nameIn = document.getElementById('profileFullNameInput');
            const emailIn = document.getElementById('profileEmailInput');
            const examIn = document.getElementById('profileExamInput');
            const targetIn = document.getElementById('profileTargetScoreInput');
            const dateIn = document.getElementById('profileExamDateInput');

            if (!currentUserAccount) {
                if (nameIn) nameIn.value = '';
                if (emailIn) emailIn.value = '';
                if (targetIn) targetIn.value = '';
                if (dateIn) dateIn.value = '';
                return;
            }

            if (nameIn) nameIn.value = currentUserAccount.name || '';
            if (emailIn) emailIn.value = currentUserAccount.email || '';
            if (examIn) examIn.value = currentUserAccount.exam || 'TOEIC';
            if (targetIn) targetIn.value = currentUserAccount.targetScore || '600';
            if (dateIn) dateIn.value = currentUserAccount.examDate || '';
        }

        function saveAccountProfileChanges() {
            if (!currentUserAccount) {
                showToast('⚠️ Vui lòng đăng nhập để lưu thay đổi hồ sơ!');
                if (window.UserAuthEngine) window.UserAuthEngine.showForcedGatekeeper();
                return;
            }
            const nameVal = (document.getElementById('profileFullNameInput')?.value || '').trim();
            const emailVal = (document.getElementById('profileEmailInput')?.value || '').trim();
            const examVal = document.getElementById('profileExamInput')?.value || 'TOEIC';
            const scoreVal = document.getElementById('profileTargetScoreInput')?.value || '600';
            const dateVal = (document.getElementById('profileExamDateInput')?.value || '').trim();

            if (!nameVal) {
                showToast('⚠️ Họ và tên không được để trống!');
                return;
            }

            currentUserAccount.name = nameVal;
            if (emailVal) currentUserAccount.email = emailVal;
            currentUserAccount.exam = examVal;
            currentUserAccount.targetScore = scoreVal;
            currentUserAccount.examDate = dateVal;

            applyCurrentAccountToUI();
            syncCurrentAccountState();
            showToast('💾 Đã lưu thay đổi hồ sơ tài khoản thành công!');
        }

        function updateAccountPassword() {
            const p1 = document.getElementById('settingsNewPassword')?.value || '';
            const p2 = document.getElementById('settingsConfirmPassword')?.value || '';
            if (!p1) {
                showToast('Vui lòng nhập mật khẩu mới!');
                return;
            }
            if (p1 !== p2) {
                showToast('Mật khẩu xác nhận không khớp. Vui lòng kiểm tra lại!');
                return;
            }
            currentUserAccount.password = p1;
            document.getElementById('settingsNewPassword').value = '';
            document.getElementById('settingsConfirmPassword').value = '';
            syncCurrentAccountState();
            showToast('🔒 Đã cập nhật mật khẩu cho tài khoản ' + currentUserAccount.email);
        }

        function setAppThemeMode(mode) {
            const htmlEl = document.documentElement;
            if (mode === 'dark') {
                htmlEl.classList.add('dark');
                document.getElementById('themeIcon').className = 'fa-solid fa-moon text-[15px] text-amber-300';
            } else {
                htmlEl.classList.remove('dark');
                document.getElementById('themeIcon').className = 'fa-regular fa-sun text-[15px]';
            }
            updateSettingsThemeButtonsUI();
        }

        function updateSettingsThemeButtonsUI() {
            const isDark = document.documentElement.classList.contains('dark');
            const lightBtn = document.getElementById('settingsThemeLightBtn');
            const darkBtn = document.getElementById('settingsThemeDarkBtn');
            if (!lightBtn || !darkBtn) return;
            if (isDark) {
                darkBtn.className = 'px-4 py-1.5 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center gap-1.5 transition';
                lightBtn.className = 'px-4 py-1.5 rounded-full text-slate-700 dark:text-slate-300 text-xs font-bold flex items-center gap-1.5 transition';
            } else {
                lightBtn.className = 'px-4 py-1.5 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center gap-1.5 transition';
                darkBtn.className = 'px-4 py-1.5 rounded-full text-slate-700 dark:text-slate-300 text-xs font-bold flex items-center gap-1.5 transition';
            }
        }

        function renderUserAvatarElement(el, account, options = {}) {
            if (!el) return;
            const avatar = account?.avatar || '/assets/vn/logo-vietnam-sm.webp?v=vn4';
            const avatarColor = account?.avatarColor || 'bg-blue-600';
            const initial = (account?.name || 'U').trim().charAt(0).toUpperCase();
            const rank = account?.rankTier || 'diamond';

            // If RankAvatarFrames engine is loaded and frame is requested (default true)
            if (window.RankAvatarFrames && options.showFrame === true) {
                const isProfile = el.id === 'profileAvatarPreview';
                const isHeader = el.id === 'sanhMemberAvatar' || el.id === 'mobileTopAvatar' || el.id === 'sanhMemberDropdownAvatar' || el.id === 'topUserAvatar';
                const size = options.size || (isProfile ? 88 : (isHeader ? 42 : 36));
                el.innerHTML = window.RankAvatarFrames.getSvg(rank, avatar, { size });
                el.className = el.className.replace(/\bbg-[a-z0-9-]+\b/g, '').replace('rounded-full', '').trim();
                el.classList.add('relative', 'flex', 'items-center', 'justify-center', 'shrink-0');
                return;
            }

            // Fallback if RankAvatarFrames not yet loaded
            el.innerHTML = '';
            el.className = el.className.replace(/\bbg-[a-z0-9-]+\b/g, '').trim();

            const isImg = avatar && (
                avatar.startsWith('data:image/') ||
                avatar.startsWith('http://') ||
                avatar.startsWith('https://') ||
                avatar.startsWith('/') ||
                avatar.includes('.png') ||
                avatar.includes('.jpg') ||
                avatar.includes('.jpeg') ||
                avatar.includes('.webp') ||
                avatar.includes('.svg')
            );

            if (isImg) {
                el.classList.add('rounded-full', 'overflow-hidden', 'relative');
                const img = document.createElement('img');
                img.src = avatar;
                img.alt = account?.name || 'avatar';
                img.className = 'w-full h-full object-cover rounded-full';
                img.referrerPolicy = 'no-referrer';
                img.onerror = function() {
                    this.remove();
                    el.classList.remove('bg-slate-100');
                    el.classList.add(avatarColor, 'overflow-hidden', 'flex', 'items-center', 'justify-center');
                    el.innerHTML = `<span class="select-none font-black text-white leading-none drop-shadow-xs">${initial}</span>`;
                };
                el.appendChild(img);
            } else if (avatar && avatar.length <= 4) { // Emoji mascot
                el.classList.add(avatarColor, 'overflow-hidden', 'flex', 'items-center', 'justify-center');
                el.innerHTML = `<span class="select-none leading-none">${avatar}</span>`;
            } else {
                el.classList.add(avatarColor, 'overflow-hidden', 'flex', 'items-center', 'justify-center');
                el.innerHTML = `<span class="select-none font-black text-white leading-none drop-shadow-xs">${initial}</span>`;
            }
        }

        function handleCustomAvatarUpload(event) {
            const file = event.target.files?.[0];
            if (!file) return;
            if (!file.type.startsWith('image/')) {
                showToast('Vui lòng chọn file hình ảnh hợp lệ (PNG, JPG, WEBP)!');
                return;
            }
            if (file.size > 8 * 1024 * 1024) {
                showToast('Ảnh quá lớn (> 8MB). Vui lòng chọn ảnh nhỏ hơn để tối ưu bộ nhớ!');
                return;
            }
            const reader = new FileReader();
            reader.onload = function(e) {
                if (!currentUserAccount) return;
                const rawData = e.target.result;
                const img = new Image();
                img.onload = function() {
                    try {
                        const canvas = document.createElement('canvas');
                        const size = 256;
                        canvas.width = size;
                        canvas.height = size;
                        const ctx = canvas.getContext('2d');
                        const minDim = Math.min(img.width, img.height);
                        const sx = (img.width - minDim) / 2;
                        const sy = (img.height - minDim) / 2;
                        ctx.drawImage(img, sx, sy, minDim, minDim, 0, 0, size, size);
                        const compactData = canvas.toDataURL('image/jpeg', 0.88);
                        currentUserAccount.avatar = compactData;
                        const uid = currentUserAccount.id || 'current';
                        try {
                            localStorage.setItem('toeic_user_avatar_' + uid, compactData);
                            localStorage.setItem('toeic_saved_avatar', compactData);
                        } catch (err) {}
                    } catch (canvasErr) {
                        currentUserAccount.avatar = rawData;
                    }
                    applyCurrentAccountToUI();
                    syncCurrentAccountState();
                    showToast('🎉 Đã cập nhật ảnh đại diện mới thành công!');
                };
                img.onerror = function() {
                    currentUserAccount.avatar = rawData;
                    applyCurrentAccountToUI();
                    syncCurrentAccountState();
                    showToast('🎉 Đã cập nhật ảnh đại diện mới thành công!');
                };
                img.src = rawData;
            };
            reader.readAsDataURL(file);
        }

        function selectPresetAvatar(val) {
            if (!currentUserAccount) return;
            currentUserAccount.avatar = val;
            applyCurrentAccountToUI();
            syncCurrentAccountState();
            if (val.startsWith('/') || val.includes('.')) {
                showToast('✨ Đã đổi avatar sang Linh vật Sói Mây!');
            } else {
                showToast(`✨ Đã đổi avatar sang linh vật ${val}!`);
            }
        }

        function selectColorAvatar(colorClass) {
            if (!currentUserAccount) return;
            currentUserAccount.avatarColor = colorClass;
            // Nếu đang dùng ảnh upload thì quay lại dùng chữ với màu này
            if (currentUserAccount.avatar && currentUserAccount.avatar.startsWith('data:image/')) {
                currentUserAccount.avatar = '';
            }
            applyCurrentAccountToUI();
            syncCurrentAccountState();
            showToast('🎨 Đã đổi màu sắc đại diện!');
        }

        function resetAvatarToDefault() {
            if (!currentUserAccount) return;
            currentUserAccount.avatar = '';
            currentUserAccount.avatarColor = 'bg-blue-600';
            applyCurrentAccountToUI();
            syncCurrentAccountState();
            showToast('🔄 Đã khôi phục avatar về chữ cái đầu!');
        }

        function applyCurrentAccountToUI() {
            if (!currentUserAccount) {
                if (typeof window.getCurrentUser === 'function') {
                    currentUserAccount = window.getCurrentUser();
                }
            }
            if (!currentUserAccount) {
                applyGuestStateToUI();
                return;
            }
            window.currentUserAccount = currentUserAccount;
            const displayName = getAccountDisplayName(currentUserAccount);
            const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };

            setTxt('userNameDisplay', displayName + '!');
            setTxt('topUserName', displayName);
            setTxt('dropdownUserName', displayName);
            setTxt('dropdownUserEmail', currentUserAccount.email || '');
            setTxt('targetScoreVal', currentUserAccount.targetScore || '600');
            setTxt('targetDateVal', currentUserAccount.examDate ? `Thi: ${currentUserAccount.examDate}` : 'Thi: Chưa đặt');

            // Ẩn nút đăng nhập, hiển thị profile dropdown
            const unauthBtn = document.getElementById('unauthLoginBtnGroup');
            const profWrapper = document.getElementById('profileDropdownWrapper');
            const mobUnauthBtn = document.getElementById('mobileUnauthLoginBtn');
            const mobTopAv = document.getElementById('mobileTopAvatar');

            if (unauthBtn) unauthBtn.classList.add('hidden');
            if (profWrapper) profWrapper.classList.remove('hidden');
            if (mobUnauthBtn) mobUnauthBtn.classList.add('hidden');
            if (mobTopAv) mobTopAv.classList.remove('hidden');

            // Cập nhật avatar đồng bộ khắp các vị trí
            renderUserAvatarElement(document.getElementById('sanhMemberAvatar'), currentUserAccount);
            renderUserAvatarElement(document.getElementById('sanhMemberDropdownAvatar'), currentUserAccount);
            renderUserAvatarElement(document.getElementById('topUserAvatar'), currentUserAccount);
            renderUserAvatarElement(document.getElementById('mobileTopAvatar'), currentUserAccount);
            renderUserAvatarElement(document.getElementById('profileAvatarPreview'), currentUserAccount);
            if (window.RankAvatarFrames && typeof window.RankAvatarFrames.updateHeaderAvatar === 'function') {
                window.RankAvatarFrames.updateHeaderAvatar(currentUserAccount);
            }

            state.xp = currentUserAccount.xp || 0;
            state.streak = currentUserAccount.streak || 0;
            state.vocabLearned = currentUserAccount.vocabLearned || 0;
            state.dictationDone = currentUserAccount.dictationDone || 0;

            populateAccountProfileForm();
            updateDashboardMetrics();
            renderMultiAccountLists();
            const _tvVis = (id) => { const el = document.getElementById('view-' + id); return !!(el && !el.classList.contains('hidden')); };
            if (_tvVis('tu-vung')) {
                renderAllVocabGroups();
                renderLearnedVocabList();
                renderSavedVocabList();
            }
            if (_tvVis('ngu-phap')) {
                renderAllGrammarGroups();
            }
            if (_tvVis('lo-trinh') && window.PersonalizedRoadmapEngine) {
                window.PersonalizedRoadmapEngine.renderRoadmapView();
            }

            // Cập nhật Sảnh Study Studio chuẩn Quiet Confidence
            setTxt('sanhMemberProfileName', displayName);
            setTxt('memberTargetScore', currentUserAccount.targetScore || 'Chưa đặt');
            setTxt('memberExamDate', currentUserAccount.examDate ? `Thi: ${currentUserAccount.examDate}` : 'Bấm để thiết lập ngày thi');
            setTxt('sanhMemberStreakVal', `${currentUserAccount.streak || 0} ngày`);
            setTxt('sanhMemberStreakTitle', `${currentUserAccount.streak || 0} ngày liên tiếp`);
            setTxt('sanhMemberProfileDropdownName', displayName);
            setTxt('sanhMemberDropdownEmail', currentUserAccount.email || '');
            setTxt('mobileDropdownEmail', currentUserAccount.email || '');
            if (window.RankAvatarFrames && typeof window.RankAvatarFrames.updateHeaderAvatar === 'function') {
                window.RankAvatarFrames.updateHeaderAvatar(currentUserAccount);
            } else {
                renderUserAvatarElement(document.getElementById('sanhMemberAvatar'), currentUserAccount);
            }
            if (typeof renderStreakWeekDays === 'function') {
                renderStreakWeekDays({ streak: currentUserAccount.streak || state.streak || 0 });
            }
            if (typeof window.updateDashboardStudioHero === 'function') {
                window.updateDashboardStudioHero();
            }

            if (typeof updateSanhAndSidebarVisibility === 'function') {
                updateSanhAndSidebarVisibility(true);
            }
        }

        function syncCurrentAccountState() {
            if (!currentUserAccount) return;
            currentUserAccount.xp = state.xp;
            currentUserAccount.streak = state.streak;
            currentUserAccount.vocabLearned = state.vocabLearned;
            currentUserAccount.dictationDone = state.dictationDone;
            try {
                localStorage.setItem('cung_dang_session_user', JSON.stringify(currentUserAccount));
            } catch (err) {
                console.warn('[Sync] QuotaExceeded saving session user, saving sanitized profile:', err.message);
                const miniUser = { ...currentUserAccount };
                delete miniUser.avatar;
                try { localStorage.setItem('cung_dang_session_user', JSON.stringify(miniUser)); } catch (e) {}
            }
            if (currentUserAccount.avatar) {
                try {
                    localStorage.setItem('toeic_user_avatar_' + (currentUserAccount.id || 'current'), currentUserAccount.avatar);
                    localStorage.setItem('toeic_saved_avatar', currentUserAccount.avatar);
                } catch (e) {}
            }
            renderMultiAccountLists();

            // Persist profile & avatar to backend so page refresh never loses it
            try {
                fetch('/api/user/profile', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    credentials: 'include',
                    body: JSON.stringify({
                        userId: currentUserAccount.id,
                        name: currentUserAccount.name,
                        avatar: currentUserAccount.avatar,
                        avatarColor: currentUserAccount.avatarColor,
                        rankTier: currentUserAccount.rankTier,
                        targetScore: currentUserAccount.targetScore,
                        examDate: currentUserAccount.examDate,
                        completedNodes: Array.isArray(currentUserAccount.completedNodes) ? currentUserAccount.completedNodes : []
                    })
                }).catch(() => {});
            } catch (e) {}

            if (window.syncAccountToCloud) {
                window.syncAccountToCloud(currentUserAccount);
            }
        }

        // =========================================================================
        window.syncCurrentAccountState = syncCurrentAccountState;

        // KÊNH ĐỒNG BỘ ĐĂNG NHẬP / ĐĂNG XUẤT ĐA TAB (BROADCAST CHANNEL)
        // =========================================================================
        const authBroadcastChannel = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel('cung_dang_auth_channel') : null;
        if (authBroadcastChannel) {
            authBroadcastChannel.onmessage = (evt) => {
                if (evt.data && evt.data.type === 'AUTH_LOGOUT') {
                    handleLogoutUser(false);
                } else if (evt.data && evt.data.type === 'AUTH_LOGIN') {
                    UserAuthEngine.init();
                }
            };
        }

        // =========================================================================
        // HỆ THỐNG XÁC THỰC THÀNH VIÊN & RÀ SOÁT TÀI KHOẢN (USER AUTH ENGINE)
        // =========================================================================
        const UserAuthEngine = {
            isGatekeeperActive: false,

            async init() {
                window._userAuthInitDone = true;
                try {
                    const r = await fetch('/api/me', { credentials: 'include' });
                    if (r.ok) {
                        const res = await r.json();
                        if (res && res.success && res.user) {
                            currentUserAccount = res.user;
                            const cachedAvt = localStorage.getItem('toeic_user_avatar_' + res.user.id) || localStorage.getItem('toeic_saved_avatar');
                            if (cachedAvt && (!currentUserAccount.avatar || currentUserAccount.avatar === '/assets/mascot/may_avatar.png' || currentUserAccount.avatar === '/assets/vn/logo-vietnam-sm.webp?v=vn4' || currentUserAccount.avatar.length <= 4 || cachedAvt.startsWith('data:image/'))) {
                                currentUserAccount.avatar = cachedAvt;
                            }
                            window.currentUserAccount = currentUserAccount;
                            try { localStorage.setItem('cung_dang_session_user', JSON.stringify(currentUserAccount)); } catch (e) {}
                            applyCurrentAccountToUI();
                            if (res.streakInfo) {
                                renderStreakWeekDays(res.streakInfo);
                            }
                            if (window.AuthSyncManager) {
                                window.AuthSyncManager.onAccountChange(res.user);
                            } else {
                                this.loadUserProgress();
                                if (window.StudySync) {
                                    window.StudySync.connectStream();
                                }
                            }
                            if (typeof updateSanhAndSidebarVisibility === 'function') {
                                updateSanhAndSidebarVisibility(true);
                            }
                            return;
                        }
                    }
                } catch (e) {
                    console.warn('[UserAuthEngine] Kiểm tra /api/me:', e.message);
                }

                // Nếu chưa có phiên nhưng có tài khoản đã lưu trong localStorage, thử khôi phục
                try {
                    const savedStr = localStorage.getItem('cung_dang_session_user');
                    if (savedStr) {
                        const savedUser = JSON.parse(savedStr);
                        if (savedUser && savedUser.id) {
                            const rRetry = await fetch(`/api/me?userId=${encodeURIComponent(savedUser.id)}`, { credentials: 'include' });
                            if (rRetry.ok) {
                                const resRetry = await rRetry.json();
                                if (resRetry && resRetry.success && resRetry.user) {
                                    currentUserAccount = resRetry.user;
                                    window.currentUserAccount = resRetry.user;
                                    applyCurrentAccountToUI();
                                    if (resRetry.streakInfo) renderStreakWeekDays(resRetry.streakInfo);
                                    if (typeof updateSanhAndSidebarVisibility === 'function') updateSanhAndSidebarVisibility(true);
                                    return;
                                }
                            }
                        }
                    }
                } catch (err) {}

                // Nếu chưa đăng nhập (401 / không có phiên)
                localStorage.removeItem('cung_dang_session_user');
                currentUserAccount = null;
                window.currentUserAccount = null;
                applyGuestStateToUI();
                if (typeof updateSanhAndSidebarVisibility === 'function') {
                    updateSanhAndSidebarVisibility(false);
                }
            },

            showForcedGatekeeper() {
                this.isGatekeeperActive = true;
                const m = document.getElementById('authModal');
                const closeBtn = document.getElementById('authModalCloseBtn');
                const notice = document.getElementById('authGatekeeperNotice');
                if (closeBtn) closeBtn.classList.remove('hidden');
                if (notice) notice.classList.remove('hidden');
                if (m) {
                    m.classList.remove('hidden');
                    m.classList.add('flex');
                }
                switchAuthModalTab('login');
                this.fetchServerUsers();
                if (typeof initGoogleIdentityServices === 'function') {
                    initGoogleIdentityServices();
                }
            },

            dismissGatekeeper() {
                this.isGatekeeperActive = false;
                const m = document.getElementById('authModal');
                const closeBtn = document.getElementById('authModalCloseBtn');
                const notice = document.getElementById('authGatekeeperNotice');
                if (closeBtn) closeBtn.classList.remove('hidden');
                if (notice) notice.classList.add('hidden');
                if (m) {
                    m.classList.add('hidden');
                    m.classList.remove('flex');
                }
            },

            fetchServerUsers() {
                fetch('/api/auth/users-list')
                    .then(r => r.json())
                    .then(res => {
                        if (res && res.users && Array.isArray(res.users)) {
                            accountsDirectory = res.users;
                            renderMultiAccountLists();
                        }
                    })
                    .catch(() => {});
            },

            loadUserProgress() {
                // Client không gửi userId - Server tự trích xuất từ phiên cookie an toàn
                fetch('/api/user/load-progress')
                    .then(r => {
                        if (!r.ok) throw new Error('Chưa đăng nhập hoặc lỗi phiên');
                        return r.json();
                    })
                    .then(res => {
                        if (res && res.success && res.data) {
                            const p = res.data;
                            if (p.state) {
                                state.xp = p.state.xp || 0;
                                state.streak = p.state.streak || 0;
                                state.vocabLearned = p.state.vocabLearned || 0;
                                state.dictationDone = p.state.dictationDone || 0;
                                state.grammarDone = p.state.grammarDone || 0;
                                state.readDone = p.state.readDone || 0;
                                state.listenDone = p.state.listenDone || 0;
                                state.studyMinutes = p.state.studyMinutes || 0;
                                state.totalAnswers = p.state.totalAnswers || 0;
                                state.correctAnswers = p.state.correctAnswers || 0;
                                state.listenTotalAnswers = p.state.listenTotalAnswers || 0;
                                state.listenCorrectAnswers = p.state.listenCorrectAnswers || 0;
                                state.readTotalAnswers = p.state.readTotalAnswers || 0;
                                state.readCorrectAnswers = p.state.readCorrectAnswers || 0;
                                state.grammarTotalAnswers = p.state.grammarTotalAnswers || 0;
                                state.grammarCorrectAnswers = p.state.grammarCorrectAnswers || 0;
                            }
                            if (currentUserAccount) {
                                if (p.targetScore) currentUserAccount.targetScore = p.targetScore;
                                if (p.examDate) currentUserAccount.examDate = p.examDate;
                            }
                            if (p.streakInfo) {
                                renderStreakWeekDays(p.streakInfo);
                            } else {
                                renderStreakWeekDays({ streak: state.streak, weekDays: [] });
                            }
                            // Tách biệt 100% dữ liệu từng người dùng: Gán trực tiếp, không gộp đè với tài khoản trước
                            learnedVocabItems = Array.isArray(p.learnedVocabItems) ? [...p.learnedVocabItems] : [];
                            savedVocabItems = Array.isArray(p.savedVocabItems) ? [...p.savedVocabItems] : [];
                            savedGrammarNotes = window.savedGrammarNotes = Array.isArray(p.savedGrammarNotes) ? [...p.savedGrammarNotes] : [];
                            state.savedWords = Array.isArray(p.savedWords) ? [...p.savedWords] : [];

                            if (Array.isArray(p.takeNotesList) && p.takeNotesList.length > 0) {
                                takeNotesList = [...p.takeNotesList];
                            } else {
                                const userName = currentUserAccount?.name || 'bạn';
                                takeNotesList = [{
                                    id: 'note-' + Date.now(),
                                    title: `📒 Sổ tay của ${userName}`,
                                    category: 'Ngữ pháp',
                                    paper: 'paper-lined',
                                    updatedAt: 'Vừa xong',
                                    updatedAtMs: Date.now(),
                                    content: `<p>Xin chào <strong>${userName}</strong>! Chúc bạn ôn thi đạt kết quả xuất sắc!</p><p>Ghi chú và từ vựng của bạn được lưu trữ riêng biệt và đồng bộ an toàn 100%.</p>`
                                }];
                            }
                            activeNoteId = takeNotesList[0].id;
                            window.takeNotesList = takeNotesList;
                            window.activeNoteId = activeNoteId;
                            persistTakeNotes();
                            const _tvVis = (id) => { const el = document.getElementById('view-' + id); return !!(el && !el.classList.contains('hidden')); };
                            if (_tvVis('take-note')) {
                                renderTakeNoteSidebarList();
                                loadActiveTakeNoteIntoEditor();
                            }

                            const cntEl = document.getElementById('grammarNotebookCount');
                            if (cntEl) cntEl.textContent = savedGrammarNotes.length;

                            updateDashboardMetrics();
                            if (_tvVis('tu-vung')) {
                                renderLearnedVocabList();
                                renderSavedVocabList();
                                renderAllVocabGroups();
                            }
                            if (_tvVis('ngu-phap')) {
                                renderAllGrammarGroups();
                            }
                            if (_tvVis('lo-trinh') && window.PersonalizedRoadmapEngine) {
                                window.PersonalizedRoadmapEngine.renderRoadmapView();
                            }
                            if (window.StudySync) {
                                window.StudySync.connectStream();
                            }
                        }
                    })
                    .catch(() => {});
            },

            saveUserProgress() {
                if (!currentUserAccount) return;
                const payload = {
                    data: {
                        state: {
                            xp: state.xp,
                            streak: state.streak,
                            vocabLearned: Math.max(state.vocabLearned, learnedVocabItems.length),
                            dictationDone: state.dictationDone,
                            grammarDone: state.grammarDone || 0,
                            readDone: state.readDone || 0,
                            listenDone: state.listenDone || 0,
                            studyMinutes: state.studyMinutes || 0,
                            totalAnswers: state.totalAnswers || 0,
                            correctAnswers: state.correctAnswers || 0,
                            listenTotalAnswers: state.listenTotalAnswers || 0,
                            listenCorrectAnswers: state.listenCorrectAnswers || 0,
                            readTotalAnswers: state.readTotalAnswers || 0,
                            readCorrectAnswers: state.readCorrectAnswers || 0,
                            grammarTotalAnswers: state.grammarTotalAnswers || 0,
                            grammarCorrectAnswers: state.grammarCorrectAnswers || 0
                        },
                        learnedVocabItems: learnedVocabItems,
                        savedVocabItems: savedVocabItems,
                        takeNotesList: takeNotesList,
                        savedGrammarNotes: savedGrammarNotes,
                        savedWords: state.savedWords || []
                    }
                };

                fetch('/api/user/save-progress', {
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
            }
        };

        window.UserAuthEngine = UserAuthEngine;
        window.saveCurrentUserProgressToServer = () => UserAuthEngine.saveUserProgress();

        function checkRegisterPasswordMatching() {
            const p1 = document.getElementById('regPasswordInput')?.value || '';
            const p2 = document.getElementById('regConfirmPasswordInput')?.value || '';
            const notice = document.getElementById('regPasswordMatchNotice');
            if (!notice) return;

            if (!p2) {
                notice.textContent = '';
                return;
            }
            if (p1 === p2) {
                notice.innerHTML = '<span class="text-emerald-600 font-extrabold">✓ Mật khẩu khớp hoàn hảo!</span>';
            } else {
                notice.innerHTML = '<span class="text-rose-500 font-bold">✗ Mật khẩu xác nhận chưa khớp với mật khẩu trên</span>';
            }
        }

        function openAuthModal(defaultTab = 'login') {
            const menu = document.getElementById('profileDropdownMenu');
            if (menu) menu.classList.add('hidden');
            switchAuthModalTab(defaultTab);
            UserAuthEngine.fetchServerUsers();
            renderMultiAccountLists();

            // Show the modal before asking Google GIS to measure and render its button.
            // Rendering while an ancestor is display:none can produce a blank Google area.
            const m = document.getElementById('authModal');
            if (m) {
                // Authentication is a document-level overlay. Move it out of the
                // current tab/content container so an ancestor's "hidden" class
                // cannot keep the entire login dialog invisible.
                if (m.parentElement !== document.body) {
                    document.body.appendChild(m);
                }
                m.classList.remove('hidden');
                m.classList.add('flex');
            }

            const initializeGoogleAfterLayout = () => {
                // initGoogleIdentityServices already renders the official buttons.
                // Do not render a second time: repeated renderButton calls tear down
                // GIS iframes and can leave the user with aborted/blank buttons.
                initGoogleIdentityServices()
                    .catch(err => console.warn('[Google Auth] Deferred initialization failed:', err));
            };
            if (typeof window.requestAnimationFrame === 'function') {
                window.requestAnimationFrame(initializeGoogleAfterLayout);
            } else {
                setTimeout(initializeGoogleAfterLayout, 50);
            }
        }

        function toggleLoginPasswordEye() {
            const input = document.getElementById('loginPasswordInput');
            const icon = document.getElementById('loginPassEyeIcon');
            if (!input || !icon) return;
            if (input.type === 'password') {
                input.type = 'text';
                icon.classList.remove('fa-eye');
                icon.classList.add('fa-eye-slash');
            } else {
                input.type = 'password';
                icon.classList.remove('fa-eye-slash');
                icon.classList.add('fa-eye');
            }
        }

        function closeAuthModal() {
            UserAuthEngine.isGatekeeperActive = false;
            const m = document.getElementById('authModal');
            if (m) {
                m.classList.add('hidden');
                m.classList.remove('flex');
            }
        }

        function switchAuthModalTab(tab) {
            const panels = {
                'login': document.getElementById('authPanelLogin'),
                'register': document.getElementById('authPanelRegister'),
                'switch': document.getElementById('authPanelSwitch'),
                'forgot': document.getElementById('authPanelForgot')
            };

            Object.keys(panels).forEach(key => {
                if (panels[key]) {
                    panels[key].classList.toggle('hidden', key !== tab);
                }
            });

            // Cập nhật giao diện thanh chuyển tab hình viên thuốc chuẩn Ảnh 4
            const btnLogin = document.getElementById('authTabBtnLogin');
            const btnRegister = document.getElementById('authTabBtnRegister');
            if (btnLogin && btnRegister) {
                if (tab === 'login') {
                    btnLogin.className = 'w-1/2 py-2 rounded-full font-extrabold text-sm bg-white dark:bg-slate-900 text-blue-600 shadow-sm transition';
                    btnRegister.className = 'w-1/2 py-2 rounded-full font-bold text-sm text-slate-500 hover:text-slate-800 dark:hover:text-white transition';
                } else if (tab === 'register') {
                    btnRegister.className = 'w-1/2 py-2 rounded-full font-extrabold text-sm bg-white dark:bg-slate-900 text-blue-600 shadow-sm transition';
                    btnLogin.className = 'w-1/2 py-2 rounded-full font-bold text-sm text-slate-500 hover:text-slate-800 dark:hover:text-white transition';
                } else {
                    btnLogin.className = 'w-1/2 py-2 rounded-full font-bold text-sm text-slate-500 hover:text-slate-800 dark:hover:text-white transition';
                    btnRegister.className = 'w-1/2 py-2 rounded-full font-bold text-sm text-slate-500 hover:text-slate-800 dark:hover:text-white transition';
                }
            }

            const modalTitle = document.getElementById('authModalTitle');
            const modalSubtitle = document.getElementById('authModalSubtitle');
            const modalIcon = document.getElementById('authModalIcon');

            if (tab === 'login') {
                if (modalTitle) modalTitle.textContent = 'Đăng nhập tài khoản';
                if (modalSubtitle) modalSubtitle.textContent = 'Nhập thông tin để vào học và đồng bộ tiến độ đa thiết bị';
                if (modalIcon) modalIcon.innerHTML = '<i class="fa-solid fa-right-to-bracket"></i>';
                renderGoogleOfficialButtons();
            } else if (tab === 'register') {
                if (modalTitle) modalTitle.textContent = 'Đăng ký tài khoản mới';
                if (modalSubtitle) modalSubtitle.textContent = 'Khởi tạo tài khoản riêng để lưu từ vựng, điểm số và sổ tay';
                if (modalIcon) modalIcon.innerHTML = '<i class="fa-solid fa-user-plus"></i>';
                renderGoogleOfficialButtons();
            } else if (tab === 'switch') {
                if (modalTitle) modalTitle.textContent = 'Quản lý & Đổi tài khoản';
                if (modalSubtitle) modalSubtitle.textContent = 'Chạm vào tài khoản bất kỳ bên dưới để chuyển nhanh';
                if (modalIcon) modalIcon.innerHTML = '<i class="fa-solid fa-users"></i>';
            } else if (tab === 'forgot') {
                if (modalTitle) modalTitle.textContent = 'Khôi phục mật khẩu';
                if (modalSubtitle) modalSubtitle.textContent = 'Nhập email và mật khẩu mới để thiết lập lại tài khoản';
                if (modalIcon) modalIcon.innerHTML = '<i class="fa-solid fa-key"></i>';
            }

            // Ẩn các thông báo lỗi cũ khi chuyển tab
            const errLogin = document.getElementById('loginErrorAlert');
            const errReg = document.getElementById('regErrorAlert');
            const errForgot = document.getElementById('forgotErrorAlert');
            const succForgot = document.getElementById('forgotSuccessAlert');
            if (errLogin) errLogin.classList.add('hidden');
            if (errReg) errReg.classList.add('hidden');
            if (errForgot) errForgot.classList.add('hidden');
            if (succForgot) succForgot.classList.add('hidden');
        }

        function handleLoginSubmit() {
            const loginId = (document.getElementById('loginEmailInput')?.value || '').trim();
            const password = document.getElementById('loginPasswordInput')?.value || '';
            const errAlert = document.getElementById('loginErrorAlert');
            const errMsg = document.getElementById('loginErrorMsg');
            const successAlert = document.getElementById('loginSuccessAlert');
            const submitBtn = document.getElementById('loginSubmitBtn');

            if (errAlert) errAlert.classList.add('hidden');
            if (successAlert) successAlert.classList.add('hidden');

            if (!loginId) {
                if (errAlert && errMsg) {
                    errMsg.textContent = 'Vui lòng nhập Email hoặc Tên đăng nhập!';
                    errAlert.classList.remove('hidden');
                }
                document.getElementById('loginEmailInput')?.focus();
                return;
            }
            if (!password) {
                if (errAlert && errMsg) {
                    errMsg.textContent = 'Vui lòng nhập mật khẩu để đăng nhập.';
                    errAlert.classList.remove('hidden');
                }
                document.getElementById('loginPasswordInput')?.focus();
                return;
            }

            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.textContent = 'Đang xác thực...';
            }

            fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ loginId, password })
            })
            .then(r => r.json())
            .then(res => {
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.textContent = 'Đăng nhập vào học ngay →';
                }
                if (!res.success) {
                    if (errAlert && errMsg) {
                        errMsg.textContent = res.error || 'Đăng nhập thất bại!';
                        errAlert.classList.remove('hidden');
                    }
                    showToast(res.error || 'Đăng nhập thất bại!');
                    return;
                }

                // Đăng nhập thành công!
                currentUserAccount = res.user;
                window.currentUserAccount = res.user;
                localStorage.setItem('cung_dang_session_user', JSON.stringify(res.user));
                if (authBroadcastChannel) {
                    authBroadcastChannel.postMessage({ type: 'AUTH_LOGIN' });
                }
                UserAuthEngine.dismissGatekeeper();
                applyCurrentAccountToUI();
                if (window.AuthSyncManager) {
                    window.AuthSyncManager.onAccountChange(res.user);
                } else {
                    UserAuthEngine.loadUserProgress();
                    if (window.StudySync) window.StudySync.connectStream();
                }
                if (typeof updateSanhAndSidebarVisibility === 'function') updateSanhAndSidebarVisibility(true);
                closeAuthModal();
                showToast(`👋 Chào mừng ${currentUserAccount.name} đã đăng nhập!`);
            })
            .catch(err => {
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.textContent = 'Đăng nhập vào học ngay →';
                }
                if (errAlert && errMsg) {
                    errMsg.textContent = 'Lỗi kết nối máy chủ: ' + err.message;
                    errAlert.classList.remove('hidden');
                }
            });
        }

        function handleRegisterSubmit() {
            const name = (document.getElementById('regNameInput')?.value || '').trim();
            const username = (document.getElementById('regUsernameInput')?.value || '').trim();
            const email = (document.getElementById('regEmailInput')?.value || '').trim();
            const password = document.getElementById('regPasswordInput')?.value || '';
            const confirmPassword = document.getElementById('regConfirmPasswordInput')?.value || '';
            const exam = document.getElementById('regExamInput')?.value || 'TOEIC';
            const target = document.getElementById('regTargetInput')?.value || '650';

            const errAlert = document.getElementById('regErrorAlert');
            const errMsg = document.getElementById('regErrorMsg');
            const submitBtn = document.getElementById('regSubmitBtn');

            if (errAlert) errAlert.classList.add('hidden');

            if (!name) {
                if (errAlert && errMsg) {
                    errMsg.textContent = 'Vui lòng nhập đầy đủ Họ và tên!';
                    errAlert.classList.remove('hidden');
                }
                return;
            }
            if (!username && !email) {
                if (errAlert && errMsg) {
                    errMsg.textContent = 'Vui lòng nhập Tên đăng nhập hoặc Email!';
                    errAlert.classList.remove('hidden');
                }
                return;
            }
            if (password.length < 6) {
                if (errAlert && errMsg) {
                    errMsg.textContent = 'Mật khẩu phải chứa ít nhất 6 ký tự!';
                    errAlert.classList.remove('hidden');
                }
                return;
            }
            if (password !== confirmPassword) {
                if (errAlert && errMsg) {
                    errMsg.textContent = 'Mật khẩu xác nhận không khớp! Vui lòng kiểm tra lại.';
                    errAlert.classList.remove('hidden');
                }
                return;
            }

            if (submitBtn) submitBtn.innerHTML = '<span>Đang khởi tạo tài khoản...</span>';

            fetch('/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name,
                    username,
                    email,
                    password,
                    confirmPassword,
                    exam,
                    targetScore: target
                })
            })
            .then(r => r.json())
            .then(res => {
                if (submitBtn) submitBtn.innerHTML = '<i class="fa-solid fa-user-plus"></i><span>Tạo tài khoản & Đăng ký</span>';
                if (!res.success) {
                    if (errAlert && errMsg) {
                        errMsg.textContent = res.error || 'Đăng ký không thành công!';
                        errAlert.classList.remove('hidden');
                    }
                    showToast(res.error || 'Đăng ký không thành công!');
                    return;
                }

                // Đăng ký thành công -> tự động đăng nhập luôn vào app chính và đóng Portfolio 3D
                try { localStorage.removeItem('roadmap_active_track_v1'); } catch (e) {}
                if (res.user) {
                    currentUserAccount = res.user;
                    window.currentUserAccount = res.user;
                    try {
                        localStorage.setItem('cung_dang_session_user', JSON.stringify(res.user));
                        if (res.token) localStorage.setItem('cd_session_token', res.token);
                    } catch (e) {}
                    if (authBroadcastChannel) {
                        authBroadcastChannel.postMessage({ type: 'AUTH_LOGIN' });
                    }
                    UserAuthEngine.dismissGatekeeper();
                    applyCurrentAccountToUI();
                    if (window.AuthSyncManager) {
                        window.AuthSyncManager.onAccountChange(res.user);
                    } else {
                        UserAuthEngine.loadUserProgress();
                        if (window.StudySync) window.StudySync.connectStream();
                    }
                    closeAuthModal();
                    if (typeof switchTab === 'function') switchTab('hom-nay', true);
                    if (typeof updateSanhAndSidebarVisibility === 'function') updateSanhAndSidebarVisibility(true);
                    showToast(`🎉 Chào mừng ${res.user.name || name}! Chọn Lộ trình để bắt đầu học.`);
                    return;
                }

                switchAuthModalTab('login');
                showToast(`🎉 Đăng ký tài khoản thành công! Vui lòng đăng nhập để bắt đầu học.`);
            })
            .catch(err => {
                if (submitBtn) submitBtn.innerHTML = '<i class="fa-solid fa-user-plus"></i><span>Tạo tài khoản & Đăng ký</span>';
                if (errAlert && errMsg) {
                    errMsg.textContent = 'Lỗi kết nối máy chủ: ' + err.message;
                    errAlert.classList.remove('hidden');
                }
            });
        }

        // =========================================================================
        // ĐĂNG NHẬP GOOGLE IDENTITY SERVICES (GIS THẬT CHUẨN GOOGLE OAUTH)
        // =========================================================================
        function isCapacitorNativeApp() {
            return Boolean(
                (window.Capacitor && typeof window.Capacitor.isNativePlatform === 'function' && window.Capacitor.isNativePlatform())
                || window.location.protocol === 'capacitor:'
                || window.__CAPACITOR_REMOTE_ORIGIN__
            );
        }

        let gsiClientInited = false;
        async function initGoogleIdentityServices() {
            try {
                const loginSec = document.getElementById('googleSignInSectionLogin');
                const regSec = document.getElementById('googleSignInSectionRegister');

                if (isCapacitorNativeApp()) {
                    // Android WebView (https://localhost) không được Google GIS cấp origin; ẩn sạch để tránh lỗi UI
                    if (loginSec) loginSec.classList.add('hidden');
                    if (regSec) regSec.classList.add('hidden');
                    return;
                }

                let clientId = window.googleAuthClientId || '';
                if (!clientId) {
                    try {
                        const cfgRes = await fetch('/api/auth/config');
                        const cfg = await cfgRes.json();
                        clientId = (cfg.googleClientId || '').trim();
                        window.googleAuthClientId = clientId;
                    } catch (e) {}
                }

                if (!clientId) {
                    // Yêu cầu c: Khi thiếu GOOGLE_CLIENT_ID: ẨN nút Google, chỉ hiện form email/mật khẩu. KHÔNG có bảng giả hay fallback đăng nhập nào.
                    if (loginSec) loginSec.classList.add('hidden');
                    if (regSec) regSec.classList.add('hidden');
                    return;
                }

                // Khi có GOOGLE_CLIENT_ID: Hiện khu vực Google ngay lập tức trên cả 2 tab
                if (loginSec) loginSec.classList.remove('hidden');
                if (regSec) regSec.classList.remove('hidden');

                if (typeof google === 'undefined' || !google.accounts || !google.accounts.id) {
                    if (!document.querySelector('script[src*="accounts.google.com/gsi/client"]')) {
                        const gisScript = document.createElement('script');
                        gisScript.src = 'https://accounts.google.com/gsi/client';
                        gisScript.async = true;
                        gisScript.defer = true;
                        gisScript.onload = () => {
                            if (typeof initGoogleIdentityServices === 'function') initGoogleIdentityServices();
                        };
                        document.head.appendChild(gisScript);
                    }
                    // Chờ thư viện GIS nạp xong và retry
                    if (!window._gisInitPoll) {
                        let attempts = 0;
                        window._gisInitPoll = setInterval(() => {
                            attempts++;
                            if (typeof google !== 'undefined' && google.accounts && google.accounts.id) {
                                clearInterval(window._gisInitPoll);
                                window._gisInitPoll = null;
                                initGoogleIdentityServices();
                            } else if (attempts >= 50) {
                                clearInterval(window._gisInitPoll);
                                window._gisInitPoll = null;
                            }
                        }, 100);
                    }
                    return;
                }

                if (!gsiClientInited) {
                    google.accounts.id.initialize({
                        client_id: clientId,
                        callback: handleGoogleCredentialResponse,
                        auto_select: false,
                        cancel_on_tap_outside: true
                    });
                    gsiClientInited = true;
                }
                renderGoogleOfficialButtons();
            } catch (err) {
                console.warn('[Google Auth] Lỗi khởi tạo GIS:', err);
            }
        }

        function renderGoogleOfficialButtons() {
            if (isCapacitorNativeApp() || typeof google === 'undefined' || !google.accounts || !google.accounts.id || !window.googleAuthClientId) return;
            try {
                const renderOneGoogleButton = (containerId, fallbackId) => {
                    const container = document.getElementById(containerId);
                    const fallback = document.getElementById(fallbackId);
                    if (!container) return;

                    const existingFrame = container.querySelector('iframe');
                    if (existingFrame) {
                        container.classList.remove('hidden');
                        if (fallback) fallback.classList.add('hidden');
                        return;
                    }
                    if (container.dataset.gsiRenderPending === 'true') return;

                    // Keep a working, labelled fallback visible unless GIS really inserted its iframe.
                    container.innerHTML = '';
                    container.classList.add('hidden');
                    if (fallback) fallback.classList.remove('hidden');
                    container.dataset.gsiRenderPending = 'true';

                    try {
                        google.accounts.id.renderButton(container, {
                            type: 'standard',
                            shape: 'pill',
                            theme: 'outline',
                            text: 'continue_with',
                            size: 'large',
                            logo_alignment: 'left',
                            width: 320
                        });

                        const confirmRendered = () => {
                            const frame = container.querySelector('iframe');
                            container.dataset.gsiRenderPending = 'false';
                            if (frame) {
                                container.classList.remove('hidden');
                                if (fallback) fallback.classList.add('hidden');
                            } else {
                                container.classList.add('hidden');
                                if (fallback) fallback.classList.remove('hidden');
                            }
                        };
                        confirmRendered();
                        setTimeout(confirmRendered, 350);
                    } catch (renderError) {
                        container.dataset.gsiRenderPending = 'false';
                        console.warn('[Google Auth] Official button could not render:', renderError);
                        container.classList.add('hidden');
                        if (fallback) fallback.classList.remove('hidden');
                    }
                };

                renderOneGoogleButton('googleOfficialBtnContainerLogin', 'customGoogleSignInBtnLogin');
                renderOneGoogleButton('googleOfficialBtnContainerRegister', 'customGoogleSignInBtnRegister');
            } catch (e) {
                console.warn('[Google Auth] Lỗi render nút Google:', e);
            }
        }
        window.renderGoogleOfficialButtons = renderGoogleOfficialButtons;

        async function handleGoogleCredentialResponse(response) {
            if (!response || !response.credential) {
                showToast('⚠️ Không nhận được mã xác thực từ Google!');
                return;
            }
            try {
                const res = await fetch('/api/auth/google', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ credential: response.credential })
                });
                const data = await res.json();
                if (data && data.success && data.user) {
                    currentUserAccount = data.user;
                    window.currentUserAccount = data.user;
                    try { localStorage.setItem('cung_dang_session_user', JSON.stringify(data.user)); } catch (e) {}
                    if (authBroadcastChannel) {
                        authBroadcastChannel.postMessage({ type: 'AUTH_LOGIN' });
                    }
                    UserAuthEngine.dismissGatekeeper();
                    applyCurrentAccountToUI();
                    if (window.AuthSyncManager) {
                        window.AuthSyncManager.onAccountChange(data.user);
                    } else {
                        UserAuthEngine.loadUserProgress();
                        if (window.StudySync) window.StudySync.connectStream();
                    }
                    if (typeof updateSanhAndSidebarVisibility === 'function') updateSanhAndSidebarVisibility(true);
                    closeAuthModal();
                    showToast(`🎉 Đăng nhập Google thành công! Xin chào ${data.user.name}.`);
                } else {
                    showToast('⚠️ Đăng nhập Google thất bại: ' + (data.error || 'Lỗi không xác định'));
                }
            } catch (err) {
                showToast('⚠️ Lỗi kết nối máy chủ Google Auth: ' + err.message);
            }
        }
        window.handleGoogleCredentialResponse = handleGoogleCredentialResponse;

        async function handleGoogleSignIn() {
            if (isCapacitorNativeApp()) {
                showToast('📱 Trên app Android, vui lòng đăng nhập bằng Email/Mật khẩu hoặc chế độ Khách.');
                return;
            }
            let clientId = window.googleAuthClientId || '';
            if (!clientId) {
                try {
                    const cfgRes = await fetch('/api/auth/config');
                    const cfg = await cfgRes.json();
                    clientId = (cfg.googleClientId || '').trim();
                    window.googleAuthClientId = clientId;
                } catch (e) {}
            }

            if (!clientId) {
                showToast('⚠️ Hệ thống chưa nhận được GOOGLE_CLIENT_ID từ biến môi trường. Vui lòng kiểm tra file .env hoặc cấu hình trên Render!');
                return;
            }

            if (typeof google === 'undefined' || !google.accounts || !google.accounts.id) {
                showToast('⚠️ Không thể tải thư viện Google Identity Services. Vui lòng kiểm tra kết nối mạng hoặc chặn quảng cáo!');
                return;
            }

            try {
                await initGoogleIdentityServices();
                google.accounts.id.prompt((notification) => {
                    if (notification.isNotDisplayed()) {
                        const reason = notification.getNotDisplayedReason();
                        console.warn('[Google Auth] One Tap không hiển thị:', reason);
                        renderGoogleOfficialButtons();
                        if (reason === 'unregistered_origin') {
                            showToast('⚠️ Google chưa cho phép đăng nhập từ địa chỉ này. Quản trị viên cần thêm https://vient-u.onrender.com vào Authorized JavaScript origins trong Google Cloud Console. Bạn vẫn có thể đăng nhập bằng Email và mật khẩu.');
                        }
                    } else if (notification.isDismissedMoment()) {
                        if (notification.getDismissedReason() !== 'credential_returned') {
                            renderGoogleOfficialButtons();
                        }
                    }
                });
            } catch (err) {
                console.warn('[Google Auth] Lỗi khởi chạy Google prompt:', err);
                renderGoogleOfficialButtons();
            }
        }
        window.handleGoogleSignIn = handleGoogleSignIn;

        function switchUserAccountById(accId) {
            const target = accountsDirectory.find(a => a.id === accId);
            if (!target) return;
            UserAuthEngine.saveUserProgress();
            currentUserAccount = target;
            localStorage.setItem('cung_dang_session_user', JSON.stringify(target));
            applyCurrentAccountToUI();
            if (window.AuthSyncManager) {
                window.AuthSyncManager.onAccountChange(target);
            } else {
                UserAuthEngine.loadUserProgress();
            }
            closeAuthModal();
            showToast(`🔄 Đã chuyển sang tài khoản: ${currentUserAccount.name}`);
        }

        async function handleLogoutUser(broadcast = true) {
            closeAllProfileDropdowns();
            
            // 1. Sao lưu tiến độ hiện tại lên server trước khi thoát (Bảo toàn dữ liệu)
            try { UserAuthEngine.saveUserProgress(); } catch (e) {}
            
            // 2. Gửi lệnh hủy phiên đăng nhập an toàn lên server
            try {
                await fetch('/api/auth/logout', { method: 'POST' });
            } catch (e) {}

            // 3. Tắt tự động đăng nhập Google One Tap
            if (typeof google !== 'undefined' && google.accounts && google.accounts.id) {
                try { google.accounts.id.disableAutoSelect(); } catch (e) {}
            }

            // 4. Đóng luồng kết nối Realtime SSE
            if (window.StudySync && typeof window.StudySync.disconnect === 'function') {
                window.StudySync.disconnect();
            }

            // 5. Đồng bộ đăng xuất giữa các tab trình duyệt
            if (broadcast && authBroadcastChannel) {
                authBroadcastChannel.postMessage({ type: 'AUTH_LOGOUT' });
            }

            // 6. Xóa session lưu trữ client & reset namespace qua AuthSyncManager
            if (window.AuthSyncManager) {
                window.AuthSyncManager.onLogout();
            }
            localStorage.removeItem('cung_dang_session_user');
            currentUserAccount = null;
            window.currentUserAccount = null;
            
            // 7. Khôi phục giao diện khách sạch sẽ -> trở về Portfolio 3D cổng chào
            applyGuestStateToUI();
            switchTab('hom-nay');
            if (typeof updateSanhAndSidebarVisibility === 'function') {
                updateSanhAndSidebarVisibility(false);
            }

            showToast('🔒 Đã đăng xuất an toàn!');
        }
        window.handleLogoutUser = handleLogoutUser;

        function renderMultiAccountLists() {
            const switchEl = document.getElementById('savedAccountsListContainer');
            const commEl = document.getElementById('communityMembersListContainer');
            const badgeEl = document.getElementById('communityTotalBadge');
            const onlineLabel = document.getElementById('onlineUsersCountLabel');

            if (badgeEl) badgeEl.textContent = `${accountsDirectory.length} học viên`;
            if (onlineLabel) onlineLabel.textContent = `${accountsDirectory.length} người đang học`;

            if (switchEl) {
                switchEl.innerHTML = accountsDirectory.map(acc => {
                    const isCurrent = acc.id === currentUserAccount?.id;
                    const init = acc.name.trim().charAt(0).toUpperCase();
                    return `
                        <div onclick="switchUserAccountById('${acc.id}')" class="cursor-pointer p-3.5 rounded-2xl border transition flex items-center justify-between ${isCurrent ? 'bg-blue-50/90 border-blue-400 dark:bg-slate-800' : 'bg-white dark:bg-slate-800/60 border-slate-200 hover:border-blue-300'}">
                            <div class="flex items-center gap-3">
                                <div class="w-10 h-10 rounded-full ${acc.avatarColor || 'bg-purple-700'} text-white font-extrabold text-sm flex items-center justify-center">${init}</div>
                                <div>
                                    <div class="text-xs font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                                        <span>${acc.name}</span>
                                        ${isCurrent ? '<span class="px-2 py-0.5 rounded-full bg-blue-600 text-white text-xs">Đang dùng</span>' : ''}
                                    </div>
                                    <div class="text-xs text-slate-500">${acc.email} · Mục tiêu ${acc.targetScore} ${acc.exam}</div>
                                </div>
                            </div>
                            <div class="text-right">
                                <div class="text-xs text-orange-600 font-bold">🔥 ${acc.streak || 0} ngày</div>
                            </div>
                        </div>
                    `;
                }).join('');
            }

            if (commEl) {
                commEl.innerHTML = accountsDirectory.map(acc => {
                    const init = acc.name.trim().charAt(0).toUpperCase();
                    return `
                        <div class="p-3.5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 flex items-center justify-between">
                            <div class="flex items-center gap-3">
                                <div class="relative">
                                    <div class="w-10 h-10 rounded-full ${acc.avatarColor || 'bg-indigo-600'} text-white font-extrabold text-sm flex items-center justify-center">${init}</div>
                                    <span class="w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-white absolute bottom-0 right-0"></span>
                                </div>
                                <div>
                                    <div class="text-xs font-extrabold text-slate-900 dark:text-white">${acc.name}</div>
                                    <div class="text-xs text-slate-500">${acc.email} · Đang luyện ${acc.exam} (${acc.targetScore} điểm)</div>
                                </div>
                            </div>
                            <div class="flex items-center gap-2">
                                <button onclick="switchUserAccountById('${acc.id}')" class="px-3 py-1 rounded-xl bg-slate-100 hover:bg-blue-50 text-blue-600 text-xs font-bold">Vào TK này</button>
                            </div>
                        </div>
                    `;
                }).join('');
            }
        }

        function openProfileModal() {
            openAccountProfileView();
        }

        function openFeedbackModal() {
            showToast('💬 Cảm ơn bạn! Hộp thư góp ý cho TART đã ghi nhận phản hồi.');
        }

        async function handleResetPasswordSubmit() {
            const email = (document.getElementById('forgotEmailInput')?.value || '').trim();
            const currentPassword = document.getElementById('forgotCurrentPasswordInput')?.value || '';
            const newPassword = document.getElementById('forgotNewPasswordInput')?.value || '';
            const errAlert = document.getElementById('forgotErrorAlert');
            const errMsg = document.getElementById('forgotErrorMsg');
            const successAlert = document.getElementById('forgotSuccessAlert');
            const successMsg = document.getElementById('forgotSuccessMsg');
            const submitBtn = document.getElementById('forgotSubmitBtn');

            if (errAlert) errAlert.classList.add('hidden');
            if (successAlert) successAlert.classList.add('hidden');

            if (!email) {
                if (errAlert && errMsg) {
                    errMsg.textContent = 'Vui lòng nhập địa chỉ email!';
                    errAlert.classList.remove('hidden');
                }
                return;
            }
            if (!currentPassword) {
                if (errAlert && errMsg) {
                    errMsg.textContent = 'Vui lòng nhập mật khẩu hiện tại để xác thực!';
                    errAlert.classList.remove('hidden');
                }
                return;
            }
            if (!newPassword || newPassword.length < 6) {
                if (errAlert && errMsg) {
                    errMsg.textContent = 'Mật khẩu mới phải có ít nhất 6 ký tự!';
                    errAlert.classList.remove('hidden');
                }
                return;
            }

            if (submitBtn) submitBtn.textContent = 'Đang xử lý...';

            try {
                const res = await fetch('/api/auth/reset-password', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email, currentPassword, newPassword })
                });
                const data = await res.json();
                if (submitBtn) submitBtn.textContent = 'Cập nhật mật khẩu mới';
                if (!data.success) {
                    if (errAlert && errMsg) {
                        errMsg.textContent = data.error || 'Không thể đặt lại mật khẩu!';
                        errAlert.classList.remove('hidden');
                    }
                    return;
                }

                if (successAlert && successMsg) {
                    successMsg.textContent = data.message || 'Đặt lại mật khẩu thành công! Vui lòng đăng nhập.';
                    successAlert.classList.remove('hidden');
                }
                showToast('🎉 Đổi mật khẩu thành công! Vui lòng đăng nhập lại.');
                setTimeout(() => {
                    switchAuthModalTab('login');
                    const loginIn = document.getElementById('loginEmailInput');
                    if (loginIn) loginIn.value = email;
                    const passIn = document.getElementById('loginPasswordInput');
                    if (passIn) {
                        passIn.value = '';
                        passIn.focus();
                    }
                }, 1200);
            } catch (err) {
                if (submitBtn) submitBtn.textContent = 'Cập nhật mật khẩu mới';
                if (errAlert && errMsg) {
                    errMsg.textContent = 'Lỗi kết nối máy chủ: ' + err.message;
                    errAlert.classList.remove('hidden');
                }
            }
        }
        window.handleResetPasswordSubmit = handleResetPasswordSubmit;

        async function handleUserResetProgress() {
            if (!confirm('Bạn có chắc chắn muốn đặt lại toàn bộ tiến độ học tập về 0? Hành động này sẽ xóa điểm số, lịch sử làm đề và số phút đã học.')) {
                return;
            }
            try {
                const res = await fetch('/api/user/reset-progress', { method: 'POST' });
                const data = await res.json();
                if (data.success) {
                    try {
                        localStorage.removeItem('toeic_exam_history');
                        localStorage.removeItem('user_study_stats');
                        localStorage.removeItem('toeic_diagnostic_v1');
                        localStorage.removeItem('ets_adaptive_diagnostic_result');
                        localStorage.removeItem('toeic_learning_progress');
                    } catch (e) {}
                    showToast('✅ Đã đặt lại toàn bộ tiến độ học tập!');
                    setTimeout(() => { window.location.reload(); }, 800);
                } else {
                    showToast('⚠️ Không thể đặt lại tiến độ: ' + (data.error || 'Lỗi không xác định'));
                }
            } catch (err) {
                showToast('⚠️ Lỗi kết nối: ' + err.message);
            }
        }
        window.handleUserResetProgress = handleUserResetProgress;

        async function handleUserDeleteAccount() {
            if (!confirm('CẢNH BÁO NGUY HIỂM: Bạn có chắc chắn muốn XÓA VĨNH VIỄN tài khoản và toàn bộ dữ liệu cá nhân không? Hành động này KHÔNG THỂ khôi phục!')) {
                return;
            }
            const secondConfirm = prompt('Nhập chữ "XOA" để xác nhận xóa tài khoản:');
            if (secondConfirm !== 'XOA') {
                showToast('Đã hủy thao tác xóa tài khoản.');
                return;
            }
            try {
                const res = await fetch('/api/auth/delete-account', { method: 'POST' });
                const data = await res.json();
                if (data.success) {
                    showToast('✅ Tài khoản đã được xóa hoàn toàn.');
                    handleLogoutUser(false);
                    try {
                        localStorage.clear();
                    } catch (e) {}
                    setTimeout(() => { window.location.reload(); }, 1000);
                } else {
                    showToast('⚠️ Không thể xóa tài khoản: ' + (data.error || 'Lỗi không xác định'));
                }
            } catch (err) {
                showToast('⚠️ Lỗi kết nối: ' + err.message);
            }
        }
        window.handleUserDeleteAccount = handleUserDeleteAccount;

        function openPrivacyPolicyModal() {
            const modal = document.getElementById('privacyPolicyModal');
            if (modal) {
                modal.classList.remove('hidden');
                modal.classList.add('flex');
            }
        }
        function closePrivacyPolicyModal() {
            const modal = document.getElementById('privacyPolicyModal');
            if (modal) {
                modal.classList.add('hidden');
                modal.classList.remove('flex');
            }
        }
        function openTermsOfServiceModal() {
            const modal = document.getElementById('termsOfServiceModal');
            if (modal) {
                modal.classList.remove('hidden');
                modal.classList.add('flex');
            }
        }
        function closeTermsOfServiceModal() {
            const modal = document.getElementById('termsOfServiceModal');
            if (modal) {
                modal.classList.add('hidden');
                modal.classList.remove('flex');
            }
        }
        window.openPrivacyPolicyModal = openPrivacyPolicyModal;
        window.closePrivacyPolicyModal = closePrivacyPolicyModal;
        window.openTermsOfServiceModal = openTermsOfServiceModal;
        window.closeTermsOfServiceModal = closeTermsOfServiceModal;

        // =========================================================================
        // MỞ WEB TRÊN ĐIỆN THOẠI (MOBILE CONNECT VIA LAN IP & QR CODE)
        // =========================================================================
        function openMobileConnectModal() {
            const modal = document.getElementById('mobileConnectModal');
            if (!modal) return;
            // Tự động truy vấn IP mạng LAN mới nhất từ server
            fetch('/api/network-info')
                .then(r => r.json())
                .then(data => {
                    if (data && data.mobileUrl) {
                        const input = document.getElementById('mobileLanUrlInput');
                        if (input) input.value = data.mobileUrl;
                        const qrImg = document.getElementById('mobileQrCodeImg');
                        if (qrImg) qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(data.mobileUrl)}`;
                        const condEl = document.getElementById('mobileConnectConditionText');
                        if (condEl) {
                            if (data.isCloud) {
                                condEl.innerHTML = '<i class="fa-solid fa-shield-halved text-emerald-500 mr-1"></i> Truy cập trực tiếp qua kết nối HTTPS bảo mật (hoạt động trên cả 4G/5G và Wi-Fi).';
                            } else {
                                condEl.innerHTML = '⚡ Điều kiện: Điện thoại và Máy tính cùng kết nối vào một mạng Wi-Fi.';
                            }
                        }
                    }
                })
                .catch(() => {});
            modal.classList.remove('hidden');
            modal.classList.add('flex');
        }
        window.openMobileConnectModal = openMobileConnectModal;

        function closeMobileConnectModal() {
            const modal = document.getElementById('mobileConnectModal');
            if (!modal) return;
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        }

        function copyMobileLanUrl() {
            const input = document.getElementById('mobileLanUrlInput');
            if (!input) return;
            input.select();
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(input.value).then(() => {
                    showToast('✅ Đã sao chép link điện thoại: ' + input.value);
                }).catch(() => {
                    showToast('📱 Link điện thoại: ' + input.value);
                });
            } else {
                document.execCommand('copy');
                showToast('✅ Đã sao chép: ' + input.value);
            }
        }

        function openSyncDetailsModal() {
            const modal = document.getElementById('syncDetailsModal');
            if (!modal) return;
            if (window.StudySync) window.StudySync.updateUIStatus();
            modal.classList.remove('hidden');
            modal.classList.add('flex');
        }
        window.openSyncDetailsModal = openSyncDetailsModal;

        function closeSyncDetailsModal() {
            const modal = document.getElementById('syncDetailsModal');
            if (!modal) return;
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        }

        // Search Filters
        function filterGrammarCards() {
            const q = document.getElementById('grammarSearchInput').value.toLowerCase();
            const cards = document.querySelectorAll('#grammarCardsGrid > div');
            cards.forEach(c => {
                const title = (c.getAttribute('data-title') || '').toLowerCase();
                c.style.display = title.includes(q) ? '' : 'none';
            });
        }

        function filterVocabDecks() {
            const q = document.getElementById('vocabSearchInput').value.toLowerCase();
            const cards = document.querySelectorAll('#vocabDecksGrid > div');
            cards.forEach(c => {
                const title = (c.getAttribute('data-deck') || '').toLowerCase();
                c.style.display = title.includes(q) ? '' : 'none';
            });
        }

        function filterMockSource(src, btnEl) {
            document.querySelectorAll('.mock-src-btn').forEach(b => {
                b.className = 'mock-src-btn px-3.5 py-1.5 rounded-xl text-slate-700 dark:text-slate-300 hover:bg-white/60';
            });
            btnEl.className = 'mock-src-btn px-3.5 py-1.5 rounded-xl bg-white text-amber-900 shadow-sm';
            showToast(`Đang hiển thị bộ đề thi thử: ${src}`);
        }
