        // =========================================================================
        // EXAM WORKSTATION SUITE: BOOKMARKS, PALETTE, HISTORY & PERSISTENCE
        // =========================================================================
        let quizBookmarks = new Set();
        let paletteFilter = 'all';

        function toggleQuizBookmark() {
            if (!activeQuizList || !activeQuizList.length) return;
            if (quizBookmarks.has(activeQuizIndex)) {
                quizBookmarks.delete(activeQuizIndex);
                showToast(`Đã bỏ đánh dấu câu ${activeQuizIndex + 1}`);
            } else {
                quizBookmarks.add(activeQuizIndex);
                showToast(`🚩 Đã đánh dấu xem lại câu ${activeQuizIndex + 1}`);
            }
            updateQuizBookmarkUI();
            if (typeof renderQuizPalette === 'function') renderQuizPalette();
            if (typeof saveActiveExamSession === 'function') saveActiveExamSession();
        }
        window.toggleQuizBookmark = toggleQuizBookmark;

        function updateQuizBookmarkUI() {
            const icon = document.getElementById('quizBookmarkIcon');
            const label = document.getElementById('quizBookmarkLabel');
            const btn = document.getElementById('quizBookmarkBtn');
            const isBookmarked = quizBookmarks.has(activeQuizIndex);
            if (icon) {
                icon.className = isBookmarked ? 'fa-solid fa-flag text-amber-500' : 'fa-regular fa-bookmark';
            }
            if (label) {
                label.textContent = isBookmarked ? 'Đã đánh dấu 🚩' : 'Đánh dấu';
            }
            if (btn) {
                if (isBookmarked) {
                    btn.className = 'px-3.5 py-2 rounded-xl text-xs font-bold text-amber-900 bg-amber-100 dark:bg-amber-950/80 dark:text-amber-200 border border-amber-300 dark:border-amber-700 transition flex items-center gap-1.5 cursor-pointer';
                } else {
                    btn.className = 'px-3.5 py-2 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition flex items-center gap-1.5 cursor-pointer';
                }
            }
        }
        window.updateQuizBookmarkUI = updateQuizBookmarkUI;

        function prevQuizQuestion() {
            if (activeQuizIndex > 0) {
                activeQuizIndex--;
                renderQuizQuestion();
            }
        }
        window.prevQuizQuestion = prevQuizQuestion;

        function handleExitQuiz() {
            if (activeQuizMode === 'exam') {
                const answered = Object.keys(examUserAnswers).length;
                const total = activeQuizList.length;
                const confirmExit = confirm(
                    `Bạn đang trong phòng thi thử (đã làm ${answered}/${total} câu).\n\n` +
                    `Tiến trình bài thi đã được tự động lưu. Bạn có chắc chắn muốn tạm thoát phòng thi không?`
                );
                if (!confirmExit) return;
            }
            closeQuizModal();
        }
        window.handleExitQuiz = handleExitQuiz;

        function toggleQuizQuestionPalette() {
            const drawer = document.getElementById('quizQuestionPaletteDrawer');
            if (!drawer) return;
            const isHidden = drawer.classList.contains('hidden');
            if (isHidden) {
                renderQuizPalette();
                drawer.classList.remove('hidden');
                drawer.classList.add('flex');
            } else {
                drawer.classList.add('hidden');
                drawer.classList.remove('flex');
            }
        }
        window.toggleQuizQuestionPalette = toggleQuizQuestionPalette;

        function setPaletteFilter(filter) {
            paletteFilter = filter;
            ['all', 'unanswered', 'bookmarked'].forEach(f => {
                const id = 'paletteFilter' + f.charAt(0).toUpperCase() + f.slice(1);
                const btn = document.getElementById(id);
                if (btn) {
                    if (f === filter) {
                        btn.className = 'px-3 py-1.5 rounded-xl bg-indigo-600 text-white transition cursor-pointer';
                    } else {
                        btn.className = 'px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 transition cursor-pointer';
                    }
                }
            });
            renderQuizPalette();
        }
        window.setPaletteFilter = setPaletteFilter;

        function jumpToQuizQuestion(idx) {
            if (idx >= 0 && idx < activeQuizList.length) {
                activeQuizIndex = idx;
                renderQuizQuestion();
                const drawer = document.getElementById('quizQuestionPaletteDrawer');
                if (drawer) {
                    drawer.classList.add('hidden');
                    drawer.classList.remove('flex');
                }
            }
        }
        window.jumpToQuizQuestion = jumpToQuizQuestion;

        function renderQuizPalette() {
            const grid = document.getElementById('paletteQuestionsGrid');
            if (!grid || !activeQuizList || !activeQuizList.length) return;

            const total = activeQuizList.length;
            let answeredCount = 0;
            let bookmarkedCount = quizBookmarks.size;
            let wrongCount = 0;

            for (let i = 0; i < total; i++) {
                if (examUserAnswers[i] !== undefined && examUserAnswers[i] !== '') {
                    answeredCount++;
                    if (activeQuizList[i] && !_isQuickQuizAnswerCorrect(activeQuizList[i], examUserAnswers[i])) {
                        wrongCount++;
                    }
                } else {
                    wrongCount++;
                }
            }

            const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
            if (activeQuizMode === 'review') {
                const correctCount = total - wrongCount;
                setTxt('paletteStatsLabel', `Xem lại: Đúng ${correctCount} / ${total} câu • Sai/Chưa làm: ${wrongCount}`);
                setTxt('paletteCountAll', total);
                setTxt('paletteCountUnanswered', wrongCount);
                setTxt('paletteCountBookmarked', bookmarkedCount);
                const unansTab = document.getElementById('paletteFilterUnanswered');
                if (unansTab) unansTab.innerHTML = `<span>Sai / Chưa làm</span> <span class="px-1.5 py-0.5 rounded-full bg-slate-200 dark:bg-slate-700 text-[10px]">${wrongCount}</span>`;
            } else {
                setTxt('paletteStatsLabel', `Đã làm ${answeredCount} / ${total} câu • ${bookmarkedCount} đã đánh dấu`);
                setTxt('paletteCountAll', total);
                setTxt('paletteCountUnanswered', total - answeredCount);
                setTxt('paletteCountBookmarked', bookmarkedCount);
                const unansTab = document.getElementById('paletteFilterUnanswered');
                if (unansTab) unansTab.innerHTML = `<span>Chưa làm</span> <span id="paletteCountUnanswered" class="px-1.5 py-0.5 rounded-full bg-slate-200 dark:bg-slate-700 text-[10px]">${total - answeredCount}</span>`;
            }

            let html = '';
            for (let i = 0; i < total; i++) {
                const userAns = examUserAnswers[i];
                const isAnswered = userAns !== undefined && userAns !== '';
                const isBookmarked = quizBookmarks.has(i);
                const isCurrent = (i === activeQuizIndex);
                const isCorrect = isAnswered && _isQuickQuizAnswerCorrect(activeQuizList[i], userAns);
                const isWrong = !isCorrect;

                if (activeQuizMode === 'review') {
                    if (paletteFilter === 'unanswered' && !isWrong) continue;
                    if (paletteFilter === 'bookmarked' && !isBookmarked) continue;
                } else {
                    if (paletteFilter === 'unanswered' && isAnswered) continue;
                    if (paletteFilter === 'bookmarked' && !isBookmarked) continue;
                }

                let bgClass = 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700';
                if (activeQuizMode === 'review') {
                    if (isCorrect) {
                        bgClass = 'bg-emerald-600 text-white border-emerald-700 font-bold';
                    } else if (isAnswered) {
                        bgClass = 'bg-rose-600 text-white border-rose-700 font-bold';
                    } else {
                        bgClass = 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-600';
                    }
                } else {
                    if (isAnswered) {
                        bgClass = 'bg-indigo-600 text-white border-indigo-700 font-bold';
                    }
                    if (isBookmarked) {
                        bgClass = isAnswered 
                            ? 'bg-amber-600 text-white border-amber-500 font-black'
                            : 'bg-amber-100 dark:bg-amber-950/70 text-amber-900 dark:text-amber-200 border-amber-400 font-black';
                    }
                }
                const ringClass = isCurrent ? 'ring-2 ring-indigo-400 ring-offset-2 dark:ring-offset-slate-900 font-black scale-105' : '';

                html += `
                    <button type="button" onclick="jumpToQuizQuestion(${i})" class="h-9 rounded-xl text-xs font-bold border transition flex items-center justify-center relative cursor-pointer ${bgClass} ${ringClass}">
                        <span>${i + 1}</span>
                        ${isBookmarked ? '<span class="absolute -top-1 -right-1 text-[9px]">🚩</span>' : ''}
                    </button>
                `;
            }
            grid.innerHTML = html;
        }
        window.renderQuizPalette = renderQuizPalette;

        function saveActiveExamSession() {
            if (activeQuizMode !== 'exam' || !activeQuizList || !activeQuizList.length) return;
            try {
                const session = {
                    title: document.getElementById('quizModalTitle')?.textContent || 'Bài thi thử TOEIC',
                    type: activeQuizType,
                    index: activeQuizIndex,
                    answers: examUserAnswers,
                    bookmarks: Array.from(quizBookmarks),
                    remainingSec: quizExamSecondsRemaining,
                    targetEndTimestamp: Date.now() + (quizExamSecondsRemaining * 1000),
                    totalQuestions: activeQuizList.length,
                    questions: activeQuizList,
                    timestamp: Date.now()
                };
                const uid = (currentUserAccount && currentUserAccount.id) ? currentUserAccount.id : 'guest';
                localStorage.setItem('toeic_active_exam_session_' + uid, JSON.stringify(session));
                localStorage.setItem('toeic_active_exam_session', JSON.stringify(session));
            } catch (e) {}
        }
        window.saveActiveExamSession = saveActiveExamSession;

        function clearActiveExamSession() {
            try {
                const uid = (currentUserAccount && currentUserAccount.id) ? currentUserAccount.id : 'guest';
                localStorage.removeItem('toeic_active_exam_session_' + uid);
                localStorage.removeItem('toeic_active_exam_session');
            } catch (e) {}
        }
        window.clearActiveExamSession = clearActiveExamSession;

        function checkAndResumeActiveExamSession() {
            try {
                // Đang làm bài thi hoặc modal thi đang mở thì không hỏi lại
                const modal = document.getElementById('quizModal');
                if (modal && !modal.classList.contains('hidden') && activeQuizMode === 'exam') return;

                const uid = (currentUserAccount && currentUserAccount.id) ? currentUserAccount.id : 'guest';
                const raw = localStorage.getItem('toeic_active_exam_session_' + uid) || localStorage.getItem('toeic_active_exam_session');
                if (!raw) return;
                const session = JSON.parse(raw);
                if (session && session.timestamp && (Date.now() - session.timestamp < 24 * 3600 * 1000) && session.questions && session.questions.length) {
                    const answered = Object.keys(session.answers || {}).length;
                    const confirmResume = confirm(
                        `Bạn có bài thi thử đang làm dở: "${session.title}" (đã làm ${answered}/${session.totalQuestions} câu).\n\n` +
                        `Bạn có muốn tiếp tục làm bài này không?`
                    );
                    if (confirmResume) {
                        activeQuizList = session.questions;
                        activeQuizIndex = session.index || 0;
                        activeQuizType = session.type || 'mock';
                        activeQuizMode = 'exam';
                        examUserAnswers = session.answers || {};
                        quizBookmarks = new Set(session.bookmarks || []);
                        
                        // Hiệu chỉnh đồng hồ theo thời gian thực (wall-clock elapsed time)
                        if (session.targetEndTimestamp) {
                            const now = Date.now();
                            window._quizExamEndTime = session.targetEndTimestamp;
                            quizExamSecondsRemaining = Math.max(0, Math.floor((session.targetEndTimestamp - now) / 1000));
                        } else {
                            const elapsedSec = Math.floor((Date.now() - session.timestamp) / 1000);
                            quizExamSecondsRemaining = Math.max(0, (session.remainingSec || (120 * 60)) - elapsedSec);
                            window._quizExamEndTime = Date.now() + quizExamSecondsRemaining * 1000;
                        }

                        const modal = document.getElementById('quizModal');
                        if (modal) {
                            modal.classList.remove('hidden');
                            modal.classList.add('flex', 'workstation-fullscreen-modal');
                        }
                        document.body.classList.add('in-workstation-mode', 'overflow-hidden');
                        const titleEl = document.getElementById('quizModalTitle');
                        if (titleEl) titleEl.textContent = session.title;
                        const timerContainer = document.getElementById('quizExamTimerContainer');
                        const timerText = document.getElementById('quizExamTimerText');
                        if (timerContainer) {
                            timerContainer.classList.remove('hidden');
                            timerContainer.classList.add('inline-flex');
                        }
                        if (quizExamTimerInterval) clearInterval(quizExamTimerInterval);
                        const updateTimerDisplay = () => {
                            if (!timerText) return;
                            const m = Math.floor(quizExamSecondsRemaining / 60);
                            const s = quizExamSecondsRemaining % 60;
                            timerText.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
                        };
                        updateTimerDisplay();
                        if (!window._quizExamEndTime || window._quizExamEndTime <= Date.now()) {
                            window._quizExamEndTime = Date.now() + quizExamSecondsRemaining * 1000;
                        }
                        quizExamTimerInterval = setInterval(() => {
                            quizExamSecondsRemaining = Math.max(0, Math.floor((window._quizExamEndTime - Date.now()) / 1000));
                            if (quizExamSecondsRemaining <= 0) {
                                clearInterval(quizExamTimerInterval);
                                quizExamTimerInterval = null;
                                window._quizExamEndTime = null;
                                finishExamQuiz(true);
                            } else {
                                updateTimerDisplay();
                            }
                        }, 500);

                        renderQuizQuestion();
                        showToast('🔄 Đã khôi phục phiên thi thử đang làm dở của bạn!');
                    } else {
                        clearActiveExamSession();
                    }
                }
            } catch (e) {}
        }
        window.checkAndResumeActiveExamSession = checkAndResumeActiveExamSession;

        function updateMockTestBannerStats() {
            try {
                const uid = (currentUserAccount && currentUserAccount.id) ? currentUserAccount.id : 'guest';
                const userHistoryKey = 'toeic_exam_history_' + uid;
                const history = JSON.parse(localStorage.getItem(userHistoryKey) || localStorage.getItem('toeic_exam_history') || '[]');
                const count = history.length;
                let bestScore = '—';
                let latestScore = '—';

                if (count > 0) {
                    latestScore = history[0].totalScore != null ? history[0].totalScore : '—';
                    let maxScore = -1;
                    for (const item of history) {
                        if (item.totalScore != null && item.totalScore > maxScore) {
                            maxScore = item.totalScore;
                        }
                    }
                    if (maxScore >= 0) bestScore = maxScore;
                }

                const bEl = document.getElementById('mockBestScore');
                const lEl = document.getElementById('mockLatestScore');
                const cEl = document.getElementById('mockCompletedCount');

                if (bEl) bEl.textContent = bestScore !== '—' ? `${bestScore}` : '—';
                if (lEl) lEl.textContent = latestScore !== '—' ? `${latestScore}` : '—';
                if (cEl) cEl.textContent = `${count} lượt`;
            } catch (e) {}
        }
        window.updateMockTestBannerStats = updateMockTestBannerStats;

        function openExamHistoryModal() {
            const modal = document.getElementById('examHistoryModal');
            const list = document.getElementById('examHistoryListContainer');
            const countLabel = document.getElementById('examHistoryCountLabel');
            if (!modal || !list) return;

            let history = [];
            try {
                const uid = (currentUserAccount && currentUserAccount.id) ? currentUserAccount.id : 'guest';
                const userHistoryKey = 'toeic_exam_history_' + uid;
                history = JSON.parse(localStorage.getItem(userHistoryKey) || localStorage.getItem('toeic_exam_history') || '[]');
            } catch (e) { history = []; }

            if (countLabel) countLabel.textContent = `${history.length} lượt thi thử`;

            if (!history.length) {
                list.innerHTML = `
                    <div class="p-8 text-center space-y-3">
                        <div class="w-14 h-14 rounded-2xl bg-amber-50 dark:bg-amber-950/40 text-amber-600 flex items-center justify-center mx-auto text-2xl">
                            <i class="fa-solid fa-file-circle-question"></i>
                        </div>
                        <h4 class="font-extrabold text-sm text-slate-800 dark:text-white">Chưa có bài thi thử nào trong lịch sử</h4>
                        <p class="text-xs text-slate-500 max-w-sm mx-auto">Hãy hoàn thành một đề thi thử mô phỏng 200 câu để hệ thống ghi nhận bảng điểm chi tiết của bạn tại đây!</p>
                        <div class="pt-2">
                            <button onclick="closeExamHistoryModal(); switchTab('thi-thu');" class="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-600 to-amber-700 text-white font-bold text-xs shadow-md hover:from-amber-700 hover:to-amber-800 transition cursor-pointer">
                                Vào làm bài thi thử ngay
                            </button>
                        </div>
                    </div>
                `;
            } else {
                list.innerHTML = history.map((item, idx) => {
                    const dateStr = item.date ? new Date(item.date).toLocaleString('vi-VN') : 'Vừa xong';
                    const mins = Math.floor((item.timeSpentSec || 0) / 60);
                    const secs = (item.timeSpentSec || 0) % 60;
                    const durationStr = `${mins}m ${secs}s`;
                    const accuracy = item.totalQuestions ? Math.round((item.totalCorrect / item.totalQuestions) * 100) : 0;

                    return `
                        <div class="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/80 shadow-xs space-y-3">
                            <div class="flex items-start justify-between gap-3">
                                <div>
                                    <div class="flex items-center gap-2">
                                        <span class="px-2 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-extrabold text-[10px] uppercase">Lần ${history.length - idx}</span>
                                        <span class="text-xs text-slate-400 font-medium">${dateStr}</span>
                                    </div>
                                    <h4 class="font-extrabold text-sm text-slate-900 dark:text-white mt-1">${item.title || 'Bài thi thử'}</h4>
                                </div>
                                <div class="text-right shrink-0">
                                    <div class="text-2xl font-black text-amber-600 dark:text-amber-400">${item.totalScore || 0}</div>
                                    <div class="text-[10px] uppercase text-slate-400 font-bold">/ 990 điểm ETS</div>
                                </div>
                            </div>

                            <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs pt-2 border-t border-slate-100 dark:border-slate-700/60">
                                <div class="p-2 rounded-xl bg-slate-50 dark:bg-slate-900/60">
                                    <div class="text-slate-400 text-[10px]">Listening</div>
                                    <div class="font-black text-teal-600 dark:text-teal-400 text-xs">${item.lcScaled || 0}/495 <span class="text-[10px] text-slate-400 font-normal">(${item.correctLC || 0}/${item.totalLC || 100})</span></div>
                                </div>
                                <div class="p-2 rounded-xl bg-slate-50 dark:bg-slate-900/60">
                                    <div class="text-slate-400 text-[10px]">Reading</div>
                                    <div class="font-black text-emerald-600 dark:text-emerald-400 text-xs">${item.rcScaled || 0}/495 <span class="text-[10px] text-slate-400 font-normal">(${item.correctRC || 0}/${item.totalRC || 100})</span></div>
                                </div>
                                <div class="p-2 rounded-xl bg-slate-50 dark:bg-slate-900/60">
                                    <div class="text-slate-400 text-[10px]">Độ chính xác</div>
                                    <div class="font-black text-slate-800 dark:text-white text-xs">${accuracy}% <span class="text-[10px] text-slate-400 font-normal">(${item.totalCorrect || 0}/${item.totalQuestions || 200})</span></div>
                                </div>
                                <div class="p-2 rounded-xl bg-slate-50 dark:bg-slate-900/60">
                                    <div class="text-slate-400 text-[10px]">Thời gian làm</div>
                                    <div class="font-black text-slate-800 dark:text-white text-xs">${durationStr}</div>
                                </div>
                            </div>

                            <div class="flex items-center justify-end gap-2 pt-1">
                                <button type="button" onclick="reviewHistoricalAttempt(${idx})" class="px-3.5 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-950/60 dark:hover:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300 text-xs font-bold transition flex items-center gap-1.5 cursor-pointer">
                                    <i class="fa-solid fa-magnifying-glass text-xs"></i>
                                    <span>Xem lại bài làm & Lời giải</span>
                                </button>
                            </div>
                        </div>
                    `;
                }).join('');
            }

            modal.classList.remove('hidden');
            modal.classList.add('flex');
        }
        window.openExamHistoryModal = openExamHistoryModal;

        function closeExamHistoryModal() {
            const modal = document.getElementById('examHistoryModal');
            if (modal) {
                modal.classList.add('hidden');
                modal.classList.remove('flex');
            }
        }
        window.closeExamHistoryModal = closeExamHistoryModal;

        async function reviewHistoricalAttempt(idx) {
            try {
                const uid = (currentUserAccount && currentUserAccount.id) ? currentUserAccount.id : 'guest';
                const history = JSON.parse(localStorage.getItem('toeic_exam_history_' + uid) || localStorage.getItem('toeic_exam_history') || '[]');
                const attempt = history[idx];
                if (!attempt) return;

                closeExamHistoryModal();

                if (attempt.questionsSummary && attempt.questionsSummary.length) {
                    activeQuizList = attempt.questionsSummary;
                } else if (window.Ets2026Database) {
                    if (window.Ets2026Database._isLazyProxy && window.DocumentToolkit && typeof window.DocumentToolkit.ensureEts2026Data === 'function') {
                        await window.DocumentToolkit.ensureEts2026Data();
                    }
                    const match = (attempt.title || '').match(/Test\s*0?(\d+)/i);
                    const testNum = match ? parseInt(match[1], 10) : 1;
                    activeQuizList = [
                        ...window.Ets2026Database.getFullListening(testNum),
                        ...window.Ets2026Database.getFullReading(testNum)
                    ];
                }

                examUserAnswers = attempt.userAnswers || {};
                quizBookmarks = new Set(attempt.bookmarks || []);
                activeQuizIndex = 0;
                activeQuizMode = 'review';
                activeQuizType = 'mock';

                const modal = document.getElementById('quizModal');
                if (modal) {
                    modal.classList.remove('hidden');
                    modal.classList.add('flex', 'workstation-fullscreen-modal');
                }
                document.body.classList.add('in-workstation-mode', 'overflow-hidden');
                const titleEl = document.getElementById('quizModalTitle');
                if (titleEl) titleEl.textContent = `Xem lại: ${attempt.title || 'Full Test'}`;
                const timerContainer = document.getElementById('quizExamTimerContainer');
                if (timerContainer) {
                    timerContainer.classList.add('hidden');
                    timerContainer.classList.remove('inline-flex');
                }

                const scrollArea = document.getElementById('quizModalScrollArea');
                if (scrollArea && initialQuizModalScrollAreaHtml) {
                    scrollArea.innerHTML = initialQuizModalScrollAreaHtml;
                }

                renderQuizQuestion();
                showToast('📖 Đang xem lại bài làm và lời giải chi tiết');
            } catch (e) {
                console.error('Error reviewing attempt:', e);
                showToast('Không thể mở lại bài làm: ' + e.message);
            }
        }
        window.reviewHistoricalAttempt = reviewHistoricalAttempt;


        function reviewExamQuestionsWithExplanations() {
            activeQuizMode = 'review';
            const scrollArea = document.getElementById('quizModalScrollArea');
            if (scrollArea && initialQuizModalScrollAreaHtml) {
                scrollArea.innerHTML = initialQuizModalScrollAreaHtml;
            }
            activeQuizIndex = 0;
            renderQuizQuestion();
        }
        window.reviewExamQuestionsWithExplanations = reviewExamQuestionsWithExplanations;

        function closeQuizModal() {
            isSubmittingExam = false;
            if (quizExamTimerInterval) {
                clearInterval(quizExamTimerInterval);
                quizExamTimerInterval = null;
            }
            const timerContainer = document.getElementById('quizExamTimerContainer');
            if (timerContainer) {
                timerContainer.classList.add('hidden');
                timerContainer.classList.remove('inline-flex');
            }
            const modal = document.getElementById('quizModal');
            if (modal) {
                modal.classList.add('hidden');
                modal.classList.remove('flex', 'workstation-fullscreen-modal');
            }
            document.body.classList.remove('in-workstation-mode', 'overflow-hidden');
            if (window.AudioManager && typeof window.AudioManager.stopAll === 'function') {
                window.AudioManager.stopAll();
            } else {
                if (window._quizToeicPlayer) window._quizToeicPlayer.pause();
                if (window.AudioService && typeof window.AudioService.stop === 'function') window.AudioService.stop();
            }
        }

        function speakCurrentListeningQuestion() {
            if (window.AudioManager && typeof window.AudioManager.pauseLofi === 'function') {
                window.AudioManager.pauseLofi();
            }
            if (window._quizToeicPlayer) {
                window._quizToeicPlayer.togglePlay();
                return;
            }
            const item = activeQuizList[activeQuizIndex];
            if (!item) return;
            const textToSpeak = item.audioScript || item.q;
            if (item.audioUrl && window.AudioService) {
                window.AudioService.playWord(textToSpeak, 'US', { rate: 0.95, explicitAudioUrl: item.audioUrl });
            } else {
                showToast('🔇 Câu hỏi này chưa gắn file thu âm người thật (0% giọng AI).');
            }
        }

        // Flashcard Data & Logic (Upgraded with Collocation & Memory Tip)
        const vocabCards = [
            {
                word: 'access',
                phonetic: '/ˈækses/ · (n, v)',
                meaning: 'quyền truy cập, sự tiếp cận',
                example: '"Only authorized employees have access to the company database."',
                exampleVi: 'Chỉ nhân viên được ủy quyền mới có quyền truy cập cơ sở dữ liệu công ty.',
                collocation: 'have access to (có quyền truy cập vào)',
                tip: '“Access” là đi đến dữ liệu, tức là vào và sử dụng nó.'
            },
            {
                word: 'abide by',
                phonetic: '/əˈbaɪd baɪ/ · (v. phr)',
                meaning: 'tuân thủ, tôn trọng (hợp đồng, quy định)',
                example: '"Both parties agreed to abide by the terms of the contract."',
                exampleVi: 'Cả hai bên đã đồng ý tuân thủ các điều khoản của hợp đồng.',
                collocation: 'abide by the law / terms (tuân thủ luật / điều khoản)',
                tip: 'Đồng nghĩa với comply with và adhere to trong TOEIC Part 5 & 7.'
            },
            {
                word: 'agreement',
                phonetic: '/əˈɡriːmənt/ · (n)',
                meaning: 'hợp đồng, thỏa thuận, sự đồng ý',
                example: '"The landlord and tenant signed a two-year rental agreement."',
                exampleVi: 'Chủ nhà và người thuê đã ký hợp đồng thuê nhà thời hạn hai năm.',
                collocation: 'reach / sign an agreement (đạt được / ký thỏa thuận)',
                tip: 'Danh từ của động từ agree, nhưng đi được với mạo từ a/an khi mang nghĩa hợp đồng.'
            },
            {
                word: 'assurance',
                phonetic: '/əˈʃʊərəns/ · (n)',
                meaning: 'sự cam đoan, sự bảo đảm chắc chắn',
                example: '"The sales associate gave his assurance that the parts would arrive tomorrow."',
                exampleVi: 'Nhân viên bán hàng đã cam đoan rằng các linh kiện sẽ đến vào ngày mai.',
                collocation: 'give an assurance / quality assurance (đảm bảo chất lượng)',
                tip: 'Gốc từ “sure” (chắc chắn) → assurance là lời cam đoan chắc chắn.'
            }
        ];
        let currentDeckCards = [];
        let currentDeckName = 'Contracts';
        let fcIndex = 0;
        let learnedVocabItems = [];
        window.learnedVocabItems = learnedVocabItems;
        window.savedVocabItems = window.savedVocabItems || [];
        let savedVocabItems = window.savedVocabItems;

        window.addWordToSavedVocab = function(item) {
            if (!item || !item.word) return;
            const w = item.word.trim();
            if (!savedVocabItems.find(x => (x.word || '').toLowerCase() === w.toLowerCase())) {
                savedVocabItems.push({
                    word: w,
                    meaning: item.meaning || '',
                    phonetic: item.phonetic || '',
                    level: item.level || 'B1',
                    dateAdded: item.dateAdded || new Date().toLocaleDateString('vi-VN'),
                    sourceFile: item.sourceFile || 'Sổ tay cá nhân'
                });
                window.savedVocabItems = savedVocabItems;
                const badge = document.getElementById('savedWordsBadge');
                if (badge) badge.textContent = savedVocabItems.length;
                const sub = document.getElementById('savedVocabSub');
                if (sub) sub.textContent = `Đã lưu ${savedVocabItems.length} từ vựng`;
                if (typeof renderSavedVocabList === 'function') renderSavedVocabList();
                const uid = (currentUserAccount && currentUserAccount.id) ? currentUserAccount.id : (currentUserAccount && currentUserAccount.uid ? currentUserAccount.uid : 'guest');
                localStorage.setItem(`cung_dang_${uid}_saved_vocab_v1`, JSON.stringify(savedVocabItems));
            }
        };

        async function openVocabFlashcardModal(deckName) {
            if (!currentUserAccount) {
                if (window.currentUserAccount) currentUserAccount = window.currentUserAccount;
                else if (typeof window.getCurrentUser === 'function') currentUserAccount = window.getCurrentUser();
            }
            if (!currentUserAccount) {
                currentUserAccount = { id: 'guest-' + Date.now(), name: 'Học viên', isGuest: true };
                window.currentUserAccount = currentUserAccount;
                try { localStorage.setItem('cung_dang_session_user', JSON.stringify(currentUserAccount)); } catch(e) {}
            }
            if (window.DocumentToolkit && typeof window.DocumentToolkit.ensureBundle === 'function') {
                await window.DocumentToolkit.ensureBundle('vocab-dict');
            }
            if (window.VocabularyEngine) {
                const slug = (deckName || 'contracts').toLowerCase().replace(/[^a-z0-9]+/g, '-');
                VocabularyEngine.navigateToStudy(slug);
                return;
            }
            if ((!window.vocabDecksDatabase || !window.vocabDecksDatabase[deckName]) && window.DocumentToolkit && typeof window.DocumentToolkit.ensureVocabBank === 'function') {
                await window.DocumentToolkit.ensureVocabBank('all');
            }
            currentDeckName = deckName;
            fcIndex = 0;
            document.getElementById('flashcardDeckTitle').textContent = `Bộ từ: ${deckName}`;

            // Load deck words from window.vocabDecksDatabase
            if (window.vocabDecksDatabase && window.vocabDecksDatabase[deckName]) {
                currentDeckCards = [...window.vocabDecksDatabase[deckName]];
            } else if (window.vocabDecksDatabase) {
                // Find matching by keyword
                let matched = null;
                for (let k in window.vocabDecksDatabase) {
                    if (deckName.toLowerCase().includes(k.toLowerCase()) || k.toLowerCase().includes(deckName.toLowerCase())) {
                        matched = window.vocabDecksDatabase[k];
                        break;
                    }
                }
                currentDeckCards = matched ? [...matched] : [...(window.vocabDecksDatabase['Contracts'] || vocabCards)];
            } else {
                currentDeckCards = [...vocabCards];
            }

            renderFlashcard();
            const modal = document.getElementById('flashcardModal');
            modal.classList.remove('hidden');
            modal.classList.add('flex');
        }

        function renderFlashcard() {
            if (!currentDeckCards || currentDeckCards.length === 0) return;
            const item = currentDeckCards[fcIndex];
            const prog = document.getElementById('fcProgressLabel');
            if (prog) {
                prog.textContent = `Thẻ ${fcIndex + 1} / ${currentDeckCards.length}`;
            }
            document.getElementById('fcWord').textContent = item.word;
            document.getElementById('fcPhonetic').textContent = item.phonetic;
            document.getElementById('fcMeaning').textContent = item.meaning;
            document.getElementById('fcExample').textContent = item.example;
            document.getElementById('fcExampleVi').textContent = item.exampleVi;
            document.getElementById('fcCollocation').textContent = item.collocation || 'Đang cập nhật';
            document.getElementById('fcTip').textContent = item.tip || 'Nhớ kỹ từ loại và ví dụ ngữ cảnh';
        }

        function flipFlashcard() {
            speakVocabWord('en-US');
        }

        function speakVocabWord(lang = 'en-US') {
            if (!currentDeckCards || currentDeckCards.length === 0) return;
            const item = currentDeckCards[fcIndex];
            if (!item || !item.word) return;
            const accent = lang === 'en-GB' ? 'UK' : 'US';
            if (window.AudioService) {
                window.AudioService.playWord(item.word, accent, { lang: lang, rate: 0.9 });
            } else if (window.UniversalAudioEngine) {
                window.UniversalAudioEngine.speak(item.word, { lang: lang, rate: 0.9 });
            }
        }

        function bookmarkCurrentVocab() {
            if (!currentDeckCards || currentDeckCards.length === 0) return;
            const item = currentDeckCards[fcIndex];
            if (!savedVocabItems.find(x => x.word === item.word)) {
                savedVocabItems.push(item);
                const badge = document.getElementById('savedWordsBadge');
                if (badge) badge.textContent = savedVocabItems.length;
                const sub = document.getElementById('savedVocabSub');
                if (sub) sub.textContent = `Đã lưu ${savedVocabItems.length} từ vựng`;
            }
            showToast(`🔖 Đã lưu từ "${item.word}" vào Sổ tay từ vựng!`);
        }

        function prevFlashcard() {
            if (fcIndex > 0) {
                fcIndex--;
                renderFlashcard();
            } else {
                showToast('Đây là thẻ từ vựng đầu tiên trong bộ!');
            }
        }

        function nextFlashcard(remembered) {
            if (!currentDeckCards || currentDeckCards.length === 0) return;
            const item = currentDeckCards[fcIndex];
            if (remembered) {
                state.vocabLearned++;
                state.xp += 5;
                state.streak = Math.max(1, state.streak);
                state.studyMinutes += 1;
                if (!learnedVocabItems.find(x => x.word === item.word)) {
                    learnedVocabItems.push(item);
                }
                if (window.DailyTaskManager) window.DailyTaskManager.recordProgress('vocabNew', 1);
                const learnedBadge = document.getElementById('learnedWordsBadge');
                if (learnedBadge) learnedBadge.textContent = learnedVocabItems.length;
                const headerLearned = document.getElementById('vocabHeaderLearned');
                if (headerLearned) headerLearned.textContent = state.vocabLearned;
                updateDashboardMetrics();
                showToast(`✓ Đã thuộc: "${item.word}"!`);
                if (window.StudySync) {
                    window.StudySync.broadcastLearning('FLASHCARD_LEARNED', item.word, 5);
                }
            } else {
                if (window.DailyTaskManager) window.DailyTaskManager.recordProgress('vocabReview', 1);
                showToast(`🔁 Đã đánh dấu cần ôn lại: "${item.word}"`);
            }

            if (fcIndex < currentDeckCards.length - 1) {
                fcIndex++;
                renderFlashcard();
            } else {
                state.xp += 15;
                updateDashboardMetrics();
                closeFlashcardModal();
                showToast(`🎉 Xuất sắc! Bạn đã hoàn thành toàn bộ ${currentDeckCards.length} từ trong bộ từ "${currentDeckName}"!`);
            }
        }

        function closeFlashcardModal() {
            const modal = document.getElementById('flashcardModal');
            modal.classList.add('hidden');
            modal.classList.remove('flex');
            if (window.AudioService && typeof window.AudioService.stop === 'function') window.AudioService.stop();
        }

        function renderLearnedVocabList() {
            const el = document.getElementById('learnedWordsListContainer');
            if (!el) return;
            if (learnedVocabItems.length === 0) {
                el.innerHTML = `<div class="col-span-2 text-center py-8 text-slate-400 text-xs">Bạn chưa đánh dấu thuộc từ nào. Hãy bấm "Học tiếp" để lật thẻ nhé!</div>`;
                return;
            }
            el.innerHTML = learnedVocabItems.map(w => `
                <div class="p-4 rounded-2xl bg-fuchsia-50/60 border border-fuchsia-200 flex items-start justify-between">
                    <div>
                        <div class="font-extrabold text-sm text-fuchsia-800">${w.word} <span class="text-xs font-normal text-slate-500">${w.phonetic}</span></div>
                        <div class="text-xs font-bold text-slate-700 mt-1">${w.meaning}</div>
                        <div class="text-xs text-slate-500 mt-0.5">Collocation: ${w.collocation}</div>
                    </div>
                    <span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold">Đã thuộc</span>
                </div>
            `).join('');
        }

        function renderSavedVocabList() {
            const el = document.getElementById('savedWordsListContainer');
            if (!el) return;
            if (!savedVocabItems || savedVocabItems.length === 0) {
                el.innerHTML = `<div class="col-span-1 md:col-span-2 text-center py-10 px-4 rounded-3xl bg-amber-50/40 dark:bg-slate-800/40 border border-dashed border-amber-200 dark:border-slate-700 text-slate-400 text-xs space-y-2">
                    <div class="text-3xl">📖</div>
                    <div class="font-bold text-slate-700 dark:text-slate-300">Sổ tay từ vựng hiện đang trống</div>
                    <p class="text-xs max-w-sm mx-auto">Bạn có thể quét tài liệu/sách ở mục "Học từ vựng", tích chọn các từ cần học hoặc bấm "Lưu từ" để hệ thống tự động ghi nhật ký ngày học!</p>
                </div>`;
                return;
            }

            // Nhóm từ theo Ngày học (dateAdded) và Nguồn tài liệu (sourceFile)
            const groups = {};
            savedVocabItems.forEach((w, origIdx) => {
                const date = w.dateAdded || 'Gần đây';
                const source = w.sourceFile || 'Sổ tay cá nhân';
                const groupKey = `${date}___${source}`;
                if (!groups[groupKey]) {
                    groups[groupKey] = {
                        date: date,
                        source: source,
                        groupKey: groupKey,
                        items: []
                    };
                }
                groups[groupKey].items.push({ ...w, origIdx: origIdx });
            });

            const groupKeys = Object.keys(groups);

            el.innerHTML = groupKeys.map(k => {
                const grp = groups[k];
                const count = grp.items.length;
                return `
                    <div class="col-span-1 md:col-span-2 bg-white dark:bg-slate-800/90 rounded-3xl p-5 border border-slate-200/90 dark:border-slate-700 shadow-2xs space-y-4">
                        <!-- Header nhóm ngày học & nguồn tài liệu -->
                        <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-700/60">
                            <div class="flex items-center gap-3">
                                <div class="w-10 h-10 rounded-2xl bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-400 flex items-center justify-center text-lg font-black shrink-0">
                                    📅
                                </div>
                                <div>
                                    <div class="flex items-center gap-2 flex-wrap">
                                        <span class="text-xs sm:text-sm font-black text-slate-900 dark:text-white">
                                            Học ngày: ${grp.date}
                                        </span>
                                        <span class="px-2.5 py-0.5 rounded-full text-xs font-black bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-cyan-300 border border-blue-200 dark:border-blue-800">
                                            📁 ${grp.source}
                                        </span>
                                    </div>
                                    <div class="text-xs text-slate-400 font-bold mt-0.5">
                                        Đã ghi lại ${count} từ vựng
                                    </div>
                                </div>
                            </div>

                            <!-- 2 NÚT HỌC TRỰC TIẾP: 1 LÀ FLASHCARD, 2 LÀ LUYỆN PHẢN XẠ -->
                            <div class="flex items-center gap-2 w-full sm:w-auto">
                                <button type="button" onclick="startSavedVocabStudy('${grp.groupKey}', 'flashcard')"
                                    class="flex-1 sm:flex-initial px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs transition flex items-center justify-center gap-1.5 shadow-2xs cursor-pointer active:scale-95">
                                    <i class="fa-solid fa-clone text-xs"></i>
                                    <span>🃏 Học Flashcard (${count})</span>
                                </button>

                                <button type="button" onclick="startSavedVocabStudy('${grp.groupKey}', 'arena')"
                                    class="flex-1 sm:flex-initial px-4 py-2 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500 hover:opacity-95 text-slate-950 font-black text-xs transition flex items-center justify-center gap-1.5 shadow-2xs cursor-pointer active:scale-95">
                                    <i class="fa-solid fa-gamepad text-xs"></i>
                                    <span>⚡ Luyện phản xạ (${count})</span>
                                </button>
                            </div>
                        </div>

                        <!-- Danh sách từ trong nhóm -->
                        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                            ${grp.items.map(w => `
                                <div class="p-3.5 rounded-2xl bg-amber-50/60 dark:bg-slate-900/60 border border-amber-200/80 dark:border-slate-700 flex flex-col justify-between gap-2">
                                    <div class="flex items-start justify-between gap-2">
                                        <div>
                                            <div class="flex items-center gap-2">
                                                <span class="font-black text-sm text-amber-950 dark:text-amber-200">${escapeHtml(w.word)}</span>
                                                <button onclick="speakText('${escapeHtml(w.word.replace(/'/g, "\\'"))}', 'en-US')" class="w-6 h-6 rounded-lg bg-amber-200/80 hover:bg-amber-300 dark:bg-slate-700 text-amber-900 dark:text-amber-300 flex items-center justify-center transition cursor-pointer" title="Nghe phát âm">
                                                    <i class="fa-solid fa-volume-high text-xs"></i>
                                                </button>
                                            </div>
                                            <div class="text-xs font-mono text-slate-500 dark:text-slate-400 mt-0.5">${escapeHtml(w.phonetic || '/' + w.word + '/')}</div>
                                        </div>
                                        <div class="flex items-center gap-1">
                                            <span class="px-2 py-0.5 rounded-md text-xs font-black bg-white dark:bg-slate-800 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-slate-700">
                                                ${escapeHtml(w.level || 'B1')}
                                            </span>
                                            <button onclick="removeSavedVocabItem(${w.origIdx})" class="w-6 h-6 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 flex items-center justify-center text-xs transition cursor-pointer" title="Xóa từ khỏi sổ">
                                                <i class="fa-regular fa-trash-can text-xs"></i>
                                            </button>
                                        </div>
                                    </div>
                                    <div class="text-xs font-semibold text-slate-700 dark:text-slate-300 bg-white/70 dark:bg-slate-800/60 p-2 rounded-xl">
                                        ${escapeHtml(w.meaning || 'Từ vựng học tập')}
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                `;
            }).join('');
        }

        window.startSavedVocabStudy = function(groupKey, mode) {
            if (!Array.isArray(savedVocabItems)) return;
            const items = savedVocabItems.filter(item => {
                const date = item.dateAdded || 'Gần đây';
                const source = item.sourceFile || 'Sổ tay cá nhân';
                return `${date}___${source}` === groupKey;
            });
            if (items.length === 0) {
                showToast('Nhóm từ này hiện không có từ vựng nào!');
                return;
            }

            const launchGroup = (vg) => {
                if (!vg) return;
                if (mode === 'flashcard' && typeof vg.openFlashcardModal === 'function') {
                    vg.openFlashcardModal(items, `Sổ từ: ${items[0].dateAdded || 'Ngày học'}`);
                } else if (mode === 'arena' && typeof vg.launchArenaWithWords === 'function') {
                    vg.launchArenaWithWords(items, `Sổ từ: ${items[0].dateAdded || 'Ngày học'}`);
                }
            };
            if (window.VocabGameWorkstation) {
                launchGroup(window.VocabGameWorkstation);
            } else if (window.DocumentToolkit && typeof window.DocumentToolkit.ensureVocabGame === 'function') {
                window.DocumentToolkit.ensureVocabGame().then(launchGroup).catch(() => {});
            }
        };

        window.removeSavedVocabItem = function(idx) {
            if (!Array.isArray(savedVocabItems) || idx < 0 || idx >= savedVocabItems.length) return;
            const removed = savedVocabItems.splice(idx, 1);
            const uid = (currentUserAccount && currentUserAccount.id) ? currentUserAccount.id : (currentUserAccount && currentUserAccount.uid ? currentUserAccount.uid : 'guest');
            localStorage.setItem(`cung_dang_${uid}_saved_vocab_v1`, JSON.stringify(savedVocabItems));
            
            const badge = document.getElementById('savedWordsBadge');
            if (badge) badge.textContent = savedVocabItems.length;
            const sub = document.getElementById('savedVocabSub');
            if (sub) sub.textContent = `Đã lưu ${savedVocabItems.length} từ vựng`;
            renderSavedVocabList();
            showToast(`🗑️ Đã xóa "${removed[0]?.word}" khỏi Sổ tay từ vựng!`);
        };

        function addCustomSavedWord() {
            const w = document.getElementById('customWordInput').value.trim();
            const m = document.getElementById('customMeaningInput').value.trim();
            if (!w || !m) {
                showToast('Vui lòng nhập cả từ tiếng Anh và nghĩa tiếng Việt!');
                return;
            }
            savedVocabItems.push({ word: w, meaning: m });
            document.getElementById('customWordInput').value = '';
            document.getElementById('customMeaningInput').value = '';
            const badgeEl = document.getElementById('savedWordsBadge');
            if (badgeEl) badgeEl.textContent = savedVocabItems.length;
            const subEl = document.getElementById('savedVocabSub');
            if (subEl) subEl.textContent = `Đã lưu ${savedVocabItems.length} từ vựng`;
            renderSavedVocabList();
            showToast(`Đã thêm "${w}" vào Sổ tay từ vựng!`);
        }

        // =========================================================================
        // Audio Lock, Dock & Native CEFR Audio Studio -> extracted to js/cefr-audio-studio.js

        let currentTheoryTopicTitle = '';
        function openTheoryModal(partTitle) {
            if (!currentUserAccount) {
                if (window.currentUserAccount) currentUserAccount = window.currentUserAccount;
                else if (typeof window.getCurrentUser === 'function') currentUserAccount = window.getCurrentUser();
            }
            if (!currentUserAccount) {
                currentUserAccount = { id: 'guest-' + Date.now(), name: 'Học viên', isGuest: true };
                window.currentUserAccount = currentUserAccount;
                try { localStorage.setItem('cung_dang_session_user', JSON.stringify(currentUserAccount)); } catch(e) {}
            }
            if (window.GrammarEngine && window.grammarDatabase) {
                const clean = partTitle.trim().toLowerCase();
                let matchedSlug = null;
                if (window.grammarDatabase[clean]) {
                    matchedSlug = window.grammarDatabase[clean].slug;
                } else {
                    for (const k of Object.keys(window.grammarDatabase)) {
                        const item = window.grammarDatabase[k];
                        if (clean.includes(k) || (item.title && (clean.includes(item.title.toLowerCase()) || item.title.toLowerCase().includes(clean)))) {
                            matchedSlug = item.slug;
                            break;
                        }
                    }
                }
                if (matchedSlug) {
                    GrammarEngine.navigateToTheory(matchedSlug);
                    return;
                }
            }
            currentTheoryTopicTitle = partTitle;
            const titleEl = document.getElementById('theoryModalTitle');
            const bodyEl = document.getElementById('theoryModalBody');
            titleEl.textContent = `Lý thuyết & Chiến thuật — ${partTitle}`;

            // Check if we have comprehensive theory in window.grammarTheoryDatabase
            let data = window.grammarTheoryDatabase ? window.grammarTheoryDatabase[partTitle] : null;
            if (!data && window.grammarTheoryDatabase) {
                for (let k in window.grammarTheoryDatabase) {
                    if (partTitle.toLowerCase().includes(k.toLowerCase()) || k.toLowerCase().includes(partTitle.toLowerCase())) {
                        data = window.grammarTheoryDatabase[k];
                        break;
                    }
                }
            }

            if (data) {
                let html = `
                    <div class="mb-4">
                        <span class="px-2.5 py-1 rounded-full bg-purple-100 dark:bg-purple-950/70 text-purple-800 dark:text-purple-300 text-xs font-extrabold uppercase border border-purple-200 dark:border-purple-800/60">${data.badge}</span>
                        <h4 class="text-[16px] font-extrabold text-slate-900 dark:text-white mt-1.5">${data.title}</h4>
                        <p class="text-[12.5px] text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">${data.overview}</p>
                    </div>
                `;

                data.sections.forEach(sec => {
                    if (sec.type === 'formula') {
                        html += `
                            <div class="p-3.5 sm:p-4 rounded-2xl bg-indigo-50/80 dark:bg-slate-800/90 border border-indigo-200/80 dark:border-slate-700 space-y-2 mb-3">
                                <div class="font-extrabold text-indigo-950 dark:text-indigo-300 text-xs sm:text-[13.5px] flex items-center gap-1.5">
                                    <i class="fa-solid fa-square-root-variable text-indigo-600"></i>
                                    <span>${sec.heading}</span>
                                </div>
                                <div class="space-y-2 pt-1">
                                    ${sec.items.map(it => `
                                        <div class="p-2.5 sm:p-3 rounded-xl bg-white dark:bg-slate-900 border border-indigo-100 dark:border-slate-800 shadow-xs">
                                            <div class="font-bold text-slate-800 dark:text-slate-100 text-xs">${it.title}</div>
                                            <div class="font-mono text-purple-700 dark:text-purple-300 font-bold text-xs my-1 p-1.5 rounded-lg bg-purple-50/60 dark:bg-purple-950/30 whitespace-pre-wrap">${it.formula}</div>
                                            <div class="text-slate-500 dark:text-slate-400 text-xs leading-relaxed">${it.note}</div>
                                        </div>
                                    `).join('')}
                                </div>
                            </div>
                        `;
                    } else if (sec.type === 'signals') {
                        html += `
                            <div class="p-3.5 sm:p-4 rounded-2xl bg-teal-50/80 dark:bg-slate-800/90 border border-teal-200/80 dark:border-slate-700 space-y-2 mb-3">
                                <div class="font-extrabold text-teal-950 dark:text-teal-300 text-xs sm:text-[13.5px] flex items-center gap-1.5">
                                    <i class="fa-solid fa-bullseye text-teal-600"></i>
                                    <span>${sec.heading}</span>
                                </div>
                                <ul class="list-disc list-inside space-y-1.5 text-slate-700 dark:text-slate-300 text-xs leading-relaxed">
                                    ${sec.items.map(it => `<li>${it}</li>`).join('')}
                                </ul>
                            </div>
                        `;
                    } else if (sec.type === 'traps') {
                        html += `
                            <div class="p-3.5 sm:p-4 rounded-2xl bg-rose-50/80 dark:bg-slate-800/90 border border-rose-200/80 dark:border-slate-700 space-y-2 mb-3">
                                <div class="font-extrabold text-rose-950 dark:text-rose-300 text-xs sm:text-[13.5px] flex items-center gap-1.5">
                                    <i class="fa-solid fa-triangle-exclamation text-rose-600"></i>
                                    <span>${sec.heading}</span>
                                </div>
                                <div class="space-y-1.5 text-xs text-rose-950 dark:text-rose-200">
                                    ${sec.items.map(it => `<div class="p-2.5 rounded-xl bg-white/80 dark:bg-slate-900 border border-rose-100 dark:border-slate-800 font-medium leading-relaxed">⚠️ ${it}</div>`).join('')}
                                </div>
                            </div>
                        `;
                    } else if (sec.type === 'shortcut') {
                        html += `
                            <div class="p-3.5 sm:p-4 rounded-2xl bg-amber-50/90 dark:bg-slate-800/90 border border-amber-200/90 dark:border-slate-700 space-y-2 mb-3">
                                <div class="font-extrabold text-amber-950 dark:text-amber-300 text-xs sm:text-[13.5px] flex items-center gap-1.5">
                                    <i class="fa-solid fa-bolt text-amber-600"></i>
                                    <span>${sec.heading}</span>
                                </div>
                                <div class="space-y-1 text-xs text-amber-950 dark:text-amber-200 font-medium">
                                    ${sec.items.map(it => `<div class="flex items-start gap-2 py-0.5"><span class="text-amber-600 font-bold shrink-0">⚡</span><span class="leading-relaxed">${it}</span></div>`).join('')}
                                </div>
                            </div>
                        `;
                    } else if (sec.type === 'example') {
                        html += `
                            <div class="p-3.5 sm:p-4 rounded-2xl bg-emerald-50/80 dark:bg-slate-800/90 border border-emerald-200/80 dark:border-slate-700 space-y-2 mb-3">
                                <div class="font-extrabold text-emerald-950 dark:text-emerald-300 text-xs sm:text-[13.5px] flex items-center gap-1.5">
                                    <i class="fa-solid fa-file-pen text-emerald-600"></i>
                                    <span>${sec.heading}</span>
                                </div>
                                <div class="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-emerald-100 dark:border-slate-800 text-xs space-y-2">
                                    <div class="font-bold text-slate-800 dark:text-slate-100 leading-snug">${sec.q}</div>
                                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-slate-600 dark:text-slate-300 text-xs font-semibold">
                                        ${sec.options.map(o => `<div class="p-1 rounded bg-slate-50 dark:bg-slate-800 px-2">${o}</div>`).join('')}
                                    </div>
                                    <div class="pt-1.5 border-t border-slate-100 dark:border-slate-800 text-emerald-700 dark:text-emerald-400 font-extrabold">
                                        ✓ Đáp án đúng: ${sec.ans}
                                    </div>
                                    <div class="text-slate-600 dark:text-slate-400 text-xs leading-relaxed bg-emerald-50/50 dark:bg-slate-800/50 p-2 rounded-lg">
                                        💡 <strong>Giải thích 3 bước:</strong> ${sec.explain}
                                    </div>
                                </div>
                            </div>
                        `;
                    }
                });

                bodyEl.innerHTML = html;
            } else {
                bodyEl.innerHTML = `
                    <div class="p-4 rounded-2xl bg-indigo-50/70 border border-indigo-200 space-y-2">
                        <div class="font-extrabold text-indigo-900">1. Phương pháp & Chiến thuật làm bài — ${partTitle}</div>
                        <p>Quan sát cấu trúc ngữ pháp tổng thể (Chủ ngữ - Vị ngữ - Tân ngữ), xác định vị trí chỗ trống để phân loại từ cần điền (Danh từ, Động từ, Tính từ hay Trạng từ). Tránh bẫy chia sai ngôi, bẫy mệnh đề thời gian và nhầm lẫn giữa liên từ và giới từ.</p>
                    </div>
                    <div class="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-2">
                        <div class="font-extrabold text-emerald-900">2. Phương pháp giải nhanh trong 5 giây</div>
                        <p>• Nhìn trước chỗ trống: có mạo từ (a/an/the), tính từ sở hữu hoặc to be.<br>• Nhìn sau chỗ trống: có danh từ tân ngữ hay giới từ để chọn thể chủ động/bị động.</p>
                    </div>
                `;
            }

            const m = document.getElementById('theoryModal');
            m.classList.remove('hidden');
            m.classList.add('flex');
        }

        function closeTheoryModal() {
            const m = document.getElementById('theoryModal');
            m.classList.add('hidden');
            m.classList.remove('flex');
        }

        function saveCurrentTheoryToNote() {
            const data = window.grammarTheoryDatabase ? (window.grammarTheoryDatabase[currentTheoryTopicTitle] || null) : null;
            let noteContent = '';
            if (data) {
                noteContent = `# ${data.title}\n\n${data.overview}\n\n`;
                data.sections.forEach(s => {
                    noteContent += `## ${s.heading}\n`;
                    if (s.items) {
                        s.items.forEach(it => {
                            if (typeof it === 'string') {
                                noteContent += `- ${it}\n`;
                            } else {
                                noteContent += `- **${it.title}**: ${it.formula} (${it.note || ''})\n`;
                            }
                        });
                    }
                    if (s.q) {
                        noteContent += `Câu hỏi ví dụ: ${s.q}\nĐáp án: ${s.ans}\nGiải thích: ${s.explain}\n`;
                    }
                    noteContent += '\n';
                });
            } else {
                noteContent = document.getElementById('theoryModalBody').innerText;
            }

            takeNotesList.unshift({
                id: 'note_' + Date.now(),
                title: `Lý thuyết: ${currentTheoryTopicTitle}`,
                category: 'Ngữ pháp',
                content: noteContent,
                date: new Date().toLocaleDateString('vi-VN')
            });
            persistTakeNotes();
            renderTakeNoteSidebarList();
            state.xp += 5;
            updateDashboardMetrics();
            showToast(`🔖 Đã lưu toàn bộ lý thuyết "${currentTheoryTopicTitle}" vào Sổ Take Note!`);
        }

        function startQuizFromTheory() {
            closeTheoryModal();
            startQuickQuiz('grammar', currentTheoryTopicTitle, 50);
        }

        // =========================================================================
        // DAILY TASKS MANAGER (NHIỆM VỤ HÔM NAY - THỰC TẾ THEO NGÀY, KHÔNG HARDCODE)
        // =========================================================================
        const DailyTaskManager = {
            defaultTargets: {
                grammar: 20,
                vocabReview: 10,
                vocabNew: 10,
                listening: 10,
                reading: 10
            },

            getTodayDateStr() {
                // Chuẩn hóa ngày theo múi giờ Việt Nam (Asia/Ho_Chi_Minh) tránh lật ngày lúc 17h
                return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Ho_Chi_Minh' }).format(new Date());
            },

            getStorageKey() {
                if (window.AuthSyncManager && typeof window.AuthSyncManager.getStorageKey === 'function') {
                    return `${window.AuthSyncManager.getStorageKey()}_daily_tasks`;
                }
                const uid = (currentUserAccount?.id || 'guest').replace(/[^a-zA-Z0-9_-]/g, '_');
                return `cung_dang_daily_tasks_${uid}`;
            },

            loadTasks() {
                const todayStr = this.getTodayDateStr();
                const key = this.getStorageKey();
                let data = null;
                try {
                    const raw = localStorage.getItem(key);
                    if (raw) data = JSON.parse(raw);
                } catch (e) {}

                // Nếu là người dùng mới, hoặc đã sang ngày mới -> Khởi tạo tất cả về 0 cho ngày hôm nay!
                if (!data || data.date !== todayStr || !data.tasks) {
                    data = {
                        date: todayStr,
                        tasks: {
                            grammar: { current: 0, target: this.defaultTargets.grammar, xp: 10 },
                            vocabReview: { current: 0, target: this.defaultTargets.vocabReview, xp: 10 },
                            vocabNew: { current: 0, target: this.defaultTargets.vocabNew, xp: 10 },
                            listening: { current: 0, target: this.defaultTargets.listening, xp: 10 },
                            reading: { current: 0, target: this.defaultTargets.reading, xp: 10 }
                        }
                    };
                    this.saveTasks(data);
                }
                return data;
            },

            saveTasks(data) {
                try {
                    const key = this.getStorageKey();
                    localStorage.setItem(key, JSON.stringify(data));
                } catch (e) {}
            },

            recordProgress(taskType, amount = 1) {
                const data = this.loadTasks();
                if (data.tasks && data.tasks[taskType]) {
                    const prevCurrent = data.tasks[taskType].current || 0;
                    const target = data.tasks[taskType].target || 10;
                    data.tasks[taskType].current = prevCurrent + amount;
                    this.saveTasks(data);
                    this.render();

                    // Khi nhiệm vụ chuyển từ chưa xong sang vừa hoàn thành
                    if (prevCurrent < target && data.tasks[taskType].current >= target) {
                        showToast('🎉 Chúc mừng! Bạn vừa hoàn thành một nhiệm vụ hôm nay!');
                        if (typeof updateDashboardMetrics === 'function') updateDashboardMetrics();
                        if (typeof saveCurrentUserProgressToServer === 'function') saveCurrentUserProgressToServer();
                    }
                }
            },

            async launchTask(taskType) {
                if (taskType === 'grammar') {
                    if (typeof switchTab === 'function') switchTab('ngu-phap');
                    return;
                }
                if (taskType === 'vocabReview') {
                    if (window.DocumentToolkit && typeof window.DocumentToolkit.ensureBundle === 'function') {
                        await window.DocumentToolkit.ensureBundle('vocab-dict');
                    }
                    if (window.VocabularyEngine && typeof window.VocabularyEngine.navigateToStudy === 'function') {
                        const slug = window.VocabularyEngine.currentTopicSlug || 'office-procedures';
                        window.VocabularyEngine.navigateToStudy(slug, 0, 'quiz');
                        return;
                    }
                    if (typeof switchTab === 'function') switchTab('tu-vung');
                    return;
                }
                if (taskType === 'vocabNew') {
                    if (window.DocumentToolkit && typeof window.DocumentToolkit.ensureBundle === 'function') {
                        await Promise.all([
                            window.DocumentToolkit.ensureBundle('listening-roadmap'),
                            window.DocumentToolkit.ensureBundle('vocab-dict')
                        ]);
                    }
                    const rm = window.PersonalizedRoadmapEngine;
                    if (rm && typeof rm.getActiveTrack === 'function') {
                        if (rm.getActiveTrack() === 'toeic') {
                            const st = rm.calculateNodeStates();
                            const vNode = (rm.roadmapStages || []).flatMap(s => s.nodes || []).find(n => n.creditType === 'vocab' && st.nodeStates?.[n.id]?.status !== 'completed');
                            if (vNode) { rm.startLesson(vNode.id); return; }
                        } else if (rm.getActiveTrack() === 'thpt') {
                            const states = rm.getThptStepStates();
                            const vStep = (rm.thptStages || []).flatMap(s => s.steps || []).find(sp => sp.action === 'vocab' && states[sp.id]?.status !== 'completed');
                            if (vStep) { rm.startThptStep(vStep.id); return; }
                        } else {
                            const vStep = (rm.cefrStages || []).flatMap(s => s.steps || []).find(sp => sp.action === 'vocab');
                            if (vStep) { rm.startCefrStep(vStep.id); return; }
                        }
                    }
                    if (typeof switchTab === 'function') switchTab('tu-vung');
                    return;
                }
                if (taskType === 'listening') {
                    let isThpt = false;
                    try {
                        isThpt = localStorage.getItem('roadmap_active_track_v1') === 'thpt';
                    } catch (e) {}
                    if (isThpt) {
                        if (typeof switchTab === 'function') switchTab('bay-de-thi');
                        return;
                    }
                    if (typeof switchTab === 'function') switchTab('nghe');
                    return;
                }
                if (taskType === 'reading') {
                    if (typeof switchTab === 'function') switchTab('doc');
                }
            },

            render() {
                const container = document.getElementById('dailyTasksContainer');
                const data = this.loadTasks();
                const tasks = data.tasks || {};
                let isThpt = false;
                try {
                    isThpt = (window.PersonalizedRoadmapEngine && window.PersonalizedRoadmapEngine.getActiveTrack?.() === 'thpt')
                        || localStorage.getItem('roadmap_active_track_v1') === 'thpt';
                } catch (e) {}

                const taskConfigs = isThpt ? [
                    { key: 'grammar', title: `Ngữ pháp THPT (${tasks.grammar?.target || 20} câu)`, tab: 'ngu-phap', desc: 'X-Ray & Săn bẫy' },
                    { key: 'vocabReview', title: `Ôn FSRS B2–C2 (${tasks.vocabReview?.target || 10} từ)`, tab: 'tu-vung', desc: 'Chống quên xoắn ốc' },
                    { key: 'vocabNew', title: `Từ vựng Siêu khó (${tasks.vocabNew?.target || 10} từ)`, tab: 'tu-vung', desc: 'Collocation & Phrasal' },
                    { key: 'listening', title: `Săn Bẫy & Paraphrase (${tasks.listening?.target || 10} câu)`, tab: 'bay-de-thi', desc: 'Cụm từ dễ nhầm' },
                    { key: 'reading', title: `Đọc hiểu & Điền mệnh đề (${tasks.reading?.target || 10} câu)`, tab: 'doc', desc: 'Leaflet · Sắp xếp · Đọc 8/10' }
                ] : [
                    { key: 'grammar', title: `Ngữ pháp (${tasks.grammar?.target || 20} câu)`, tab: 'ngu-phap', desc: 'Lý thuyết & trắc nghiệm' },
                    { key: 'vocabReview', title: `Ôn từ vựng (${tasks.vocabReview?.target || 10} từ)`, tab: 'tu-vung', desc: 'Recall mặt chữ & nghĩa' },
                    { key: 'vocabNew', title: `Từ mới (${tasks.vocabNew?.target || 10} từ)`, tab: 'tu-vung', desc: 'Học bộ từ lộ trình' },
                    { key: 'listening', title: `Luyện nghe (${tasks.listening?.target || 10} câu)`, tab: 'nghe', desc: 'Part 1–4 ETS 2026' },
                    { key: 'reading', title: `Luyện đọc (${tasks.reading?.target || 10} câu)`, tab: 'doc', desc: 'Part 5–7 đọc hiểu' }
                ];

                let completedCount = 0;
                const rowsHtml = taskConfigs.map(cfg => {
                    const t = tasks[cfg.key] || { current: 0, target: 10 };
                    const current = Math.max(0, t.current || 0);
                    const target = Math.max(1, t.target || 10);
                    const isDone = current >= target;
                    const pct = Math.min(100, Math.round((current / target) * 100));
                    if (isDone) completedCount++;

                    return `
                        <button type="button" data-daily-task="${cfg.key}" onclick="DailyTaskManager.launchTask('${cfg.key}')" class="w-full text-left px-3.5 py-2.5 rounded-xl border transition flex items-center justify-between gap-3 cursor-pointer ${isDone ? 'border-emerald-200 dark:border-emerald-800/70 bg-emerald-50/60 dark:bg-emerald-950/20' : 'border-slate-200/80 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 hover:bg-white dark:hover:bg-slate-800 hover:border-blue-300'}">
                            <div class="min-w-0 flex-1 space-y-1.5">
                                <div class="flex items-center justify-between gap-2 text-xs">
                                    <span class="font-bold text-slate-900 dark:text-slate-100 truncate">${isDone ? '✓ ' : ''}${cfg.title}</span>
                                    <span class="text-[11px] font-semibold tabular-nums ${isDone ? 'text-emerald-700 dark:text-emerald-300' : 'text-slate-500 dark:text-slate-400'}">${isDone ? 'Hoàn thành' : `${current}/${target}`}</span>
                                </div>
                                <div class="w-full h-1 rounded-full bg-slate-200/80 dark:bg-slate-700 overflow-hidden">
                                    <div class="h-full rounded-full transition-all duration-300 ${isDone ? 'bg-emerald-500' : 'bg-blue-600'}" style="width: ${pct}%"></div>
                                </div>
                            </div>
                            <span class="hidden sm:inline text-xs text-slate-400 shrink-0">${cfg.desc} →</span>
                            <span class="sm:hidden text-xs font-bold text-slate-400 shrink-0">→</span>
                        </button>
                    `;
                }).join('');

                if (container) container.innerHTML = rowsHtml;

                const subTitle = document.getElementById('memberTasksSubtitle');
                if (subTitle) {
                    subTitle.textContent = completedCount === 5 ? '5/5 đã xong ✓' : `${completedCount}/5 đã xong`;
                }

                const xpBadge = document.getElementById('memberTasksTotalXp');
                if (xpBadge) {
                    xpBadge.classList.add('hidden');
                    xpBadge.textContent = '';
                }
            }
        };
        
        // =========================================================================
        // STUDY STUDIO DASHBOARD HERO & SMART RECOMMENDATION LOGIC (GIAI ĐOẠN 2)
        // =========================================================================
        function getDynamicQuestionBankTotals() {
            let listening = 0;
            let reading = 0;
            let grammar = 0;
            let vocab = 0;

            try {
                if (window.Ets2026Database && Array.isArray(window.Ets2026Database.testsIndex)) {
                    window.Ets2026Database.testsIndex.forEach(t => {
                        listening += (t.listening || 100);
                        reading += (t.reading || 100);
                    });
                }
                if (window.ListeningDatabaseV2 && typeof window.ListeningDatabaseV2.getAllMockTestQuestions === 'function') {
                    listening += window.ListeningDatabaseV2.getAllMockTestQuestions().length;
                }
                if (window.ReadingPracticeDatabase) {
                    const rp = window.ReadingPracticeDatabase;
                    if (rp.subtopics_part5) {
                        Object.values(rp.subtopics_part5).forEach(arr => { if (Array.isArray(arr)) reading += arr.length; });
                    }
                    ['subtopics_part6', 'subtopics_part7'].forEach(key => {
                        if (rp[key]) {
                            Object.values(rp[key]).forEach(sets => {
                                if (Array.isArray(sets)) {
                                    sets.forEach(st => { reading += (st && Array.isArray(st.questions) ? st.questions.length : 1); });
                                }
                            });
                        }
                    });
                }
                if (window.GrammarEngine && typeof window.GrammarEngine.getTotalQuestionBankCount === 'function') {
                    grammar = window.GrammarEngine.getTotalQuestionBankCount();
                } else {
                    const seenGrammarQ = new Set();
                    if (window.grammarDatabase) {
                        const seenSlugs = new Set();
                        Object.values(window.grammarDatabase).forEach(v => {
                            if (v && v.slug && !seenSlugs.has(v.slug)) {
                                seenSlugs.add(v.slug);
                                (v.questions || []).forEach(q => {
                                    const qt = String(q.questionText || q.q || '').trim().toLowerCase();
                                    if (qt && !seenGrammarQ.has(qt)) {
                                        seenGrammarQ.add(qt);
                                        grammar++;
                                    }
                                });
                            }
                        });
                    }
                    if (window.grammarQuizBank) {
                        Object.values(window.grammarQuizBank).forEach(arr => {
                            if (Array.isArray(arr)) {
                                arr.forEach(q => {
                                    const qt = String(q.q || q.questionText || '').trim().toLowerCase();
                                    if (qt && !seenGrammarQ.has(qt)) {
                                        seenGrammarQ.add(qt);
                                        grammar++;
                                    }
                                });
                            }
                        });
                    }
                }
                if (window.vocabDecksDatabase) {
                    Object.values(window.vocabDecksDatabase).forEach(arr => { if (Array.isArray(arr)) vocab += arr.length; });
                }
                if (window.CURATED_FRONTEND_TOPIC_BANK) {
                    Object.values(window.CURATED_FRONTEND_TOPIC_BANK).forEach(t => {
                        if (!t) return;
                        if (Array.isArray(t.words)) vocab += t.words.length;
                        else if (t.words && typeof t.words === 'object') {
                            Object.values(t.words).forEach(lvl => { if (Array.isArray(lvl)) vocab += lvl.length; });
                        }
                    });
                }
            } catch (e) {}

            return {
                listening: listening || 1134,
                reading: reading || 1000,
                grammar: grammar || 1293,
                vocab: vocab || 576
            };
        }
        window.getDynamicQuestionBankTotals = getDynamicQuestionBankTotals;

        // Expose a small refresh hook so the dashboard can update when lazy-loaded banks arrive.
        window.updateDashboardMetrics = updateDashboardMetrics;

        window.startSmartRecommendationAction = function() {
            const target = window._smartRecActionTarget || 'quick_vocab';
            if (target === 'quick_vocab') {
                if (window.openTinderFlashcardModal && typeof window.openTinderFlashcardModal === 'function') {
                    window.openTinderFlashcardModal();
                    return;
                }
                if (typeof switchTab === 'function') {
                    switchTab('ngu-phap');
                    return;
                }
            }
            if (typeof switchTab === 'function') {
                switchTab(target);
            }
        };

        window.syncTrackAdaptiveUI = function(trackOverride) {
            try {
                let track = trackOverride;
                if (track === undefined) {
                    track = (typeof PersonalizedRoadmapEngine !== 'undefined' && PersonalizedRoadmapEngine.hasChosenTrack?.())
                        ? PersonalizedRoadmapEngine.getActiveTrack()
                        : (localStorage.getItem('roadmap_active_track_v1') || '');
                }
                if (document.body) {
                    if (track) document.body.setAttribute('data-active-track', track);
                    else document.body.removeAttribute('data-active-track');
                }
                const isHsk = track === 'hsk';
                const dockLabels = isHsk ? {
                    'nghe': 'Nghe hội thoại HSK',
                    'doc': 'Đọc hiểu HSK 1–9',
                    'ngu-phap': 'Ngữ pháp HSK',
                    'tu-vung': 'Từ vựng & Hán tự',
                    'noi-viet': 'Viết nét Hán tự',
                    'thi-thu': 'Thi thử HSK bấm giờ'
                } : {
                    'nghe': 'Luyện Nghe',
                    'doc': 'Luyện Đọc',
                    'ngu-phap': 'Ngữ pháp trọng tâm',
                    'tu-vung': 'Kho từ vựng',
                    'noi-viet': 'Luyện Viết & Nói',
                    'thi-thu': 'Thi thử Full Test'
                };
                Object.keys(dockLabels).forEach(tab => {
                    const btn = document.querySelector(`#macosFloatingDock .mac-dock-item[data-tab="${tab}"]`);
                    if (!btn) return;
                    btn.setAttribute('aria-label', dockLabels[tab]);
                    const tip = btn.querySelector('.mac-dock-tooltip');
                    if (tip) tip.textContent = dockLabels[tab];
                });
                const dictBtn = document.querySelector('#vlPersonalSheet button[onclick*="tu-dien"] span');
                if (dictBtn) dictBtn.textContent = isHsk ? 'Từ vựng & tra chữ HSK' : 'Từ điển Anh–Việt';
                const audioBtn = document.querySelector('#vlPersonalSheet button[onclick*="boc-bang-audio"] span');
                if (audioBtn) audioBtn.textContent = isHsk ? 'Nghe hội thoại HSK A/B' : 'Trạm Bóc Băng Audio';
                const drawerMap = isHsk ? {
                    'nghe': 'Nghe HSK', 'doc': 'Đọc HSK', 'ngu-phap': 'Ngữ pháp HSK', 'noi-viet': 'Viết nét Hán', 'bay-de-thi': 'Định bậc HSK'
                } : {
                    'nghe': 'Luyện Nghe', 'doc': 'Luyện Đọc', 'ngu-phap': 'Ngữ pháp', 'noi-viet': 'Viết & Nói', 'bay-de-thi': 'Bộ bẫy ETS'
                };
                Object.keys(drawerMap).forEach(tab => {
                    const el = document.querySelector(`#macDockMobileDrawer button[onclick*="'${tab}'"] span`);
                    if (el) el.textContent = drawerMap[tab];
                });
            } catch (e) {}
        };

        const HSK_HUB_CACHE = {};
        const HSK_HUB_STATE = {};
        const HSK_ROOMS_META = {
            'nghe': {
                folio: 'HỌC PHẦN 01 · HSK 0–6',
                titleHtml: 'Nghe <em>theo chủ đề</em>',
                sub: 'Chọn đúng chủ đề hội thoại A/B hoặc Pinyin HSK 0 bạn muốn luyện.',
                art: '/assets/vn-editorial/cover-nghe.webp?v=1',
                filters: [['all', 'Tất cả'], ['0', 'HSK 0'], ['1', 'HSK 1'], ['2', 'HSK 2'], ['3', 'HSK 3'], ['4', 'HSK 4'], ['5', 'HSK 5'], ['6', 'HSK 6']],
                placeholder: 'Tìm chủ đề nghe hoặc cấp độ (vd: Chào hỏi, Mua sắm, HSK 2)...'
            },
            'doc': {
                folio: 'HỌC PHẦN 02 · HSK 0–9',
                titleHtml: 'Đọc hiểu <em>theo chủ đề</em>',
                sub: 'Chọn từng bài đọc chia đôi màn hình hoặc bài sắp xếp câu theo trình độ.',
                art: '/assets/vn-editorial/cover-doc.webp?v=1',
                filters: [['all', 'Tất cả'], ['1_2', 'HSK 0–2'], ['3_4', 'HSK 3–4'], ['5_6', 'HSK 5–6'], ['7_9', 'HSK 7–9'], ['order', 'Sắp xếp câu']],
                placeholder: 'Tìm bài đọc, chủ đề, HSK...'
            },
            'ngu-phap': {
                folio: 'HỌC PHẦN 03 · HSK 1–9',
                titleHtml: 'Ngữ pháp <em>theo nhóm</em>',
                sub: '573 điểm ngữ pháp được chia gọn theo từng nhóm chủ điểm và cấp độ.',
                art: '/assets/vn-editorial/cover-nguphap.webp?v=1',
                filters: [['all', 'Tất cả'], ['1', 'HSK 1'], ['2', 'HSK 2'], ['3', 'HSK 3'], ['4', 'HSK 4'], ['5', 'HSK 5'], ['6', 'HSK 6'], ['7', 'HSK 7–9']],
                placeholder: 'Tìm nhóm ngữ pháp hoặc cấp độ (vd: Từ loại, Câu so sánh, HSK 3)...'
            },
            'tu-vung': {
                folio: 'HỌC PHẦN 04 · HSK 1–9',
                titleHtml: 'Từ vựng <em>theo chủ đề</em>',
                sub: '108 chủ đề từ vựng thực tế. Học từ nào gọn từ đó, tách riêng khỏi viết nét.',
                art: '/assets/vn-editorial/cover-tuvung.webp?v=1',
                filters: [['all', 'Tất cả'], ['srs', 'Sổ SRS'], ['1', 'HSK 1'], ['2', 'HSK 2'], ['3', 'HSK 3'], ['4', 'HSK 4'], ['5', 'HSK 5'], ['6', 'HSK 6'], ['7', 'HSK 7–9']],
                placeholder: 'Tìm chủ đề từ vựng hoặc cấp độ (vd: Gia đình, Thời gian, Du lịch, HSK 1)...'
            },
            'noi-viet': {
                folio: 'HỌC PHẦN 05 · HSK 1–9',
                titleHtml: 'Viết nét <em>Hán tự</em>',
                sub: '3.000 chữ Hán viết nét SVG chấm điểm bút thuận trực tiếp theo từng bộ.',
                art: '/assets/vn-editorial/cover-hsk.webp?v=1',
                filters: [['all', 'Tất cả'], ['1', 'HSK 1'], ['2', 'HSK 2'], ['3', 'HSK 3'], ['4', 'HSK 4'], ['5', 'HSK 5'], ['6', 'HSK 6'], ['7', 'HSK 7–9']],
                placeholder: 'Tìm bộ chữ viết hoặc cấp độ (vd: Bộ 01, HSK 2)...'
            },
            'thi-thu': {
                folio: 'HỌC PHẦN 06 · HSK 1–9',
                titleHtml: 'Thi thử <em>theo đề</em>',
                sub: 'Chọn đúng cấp độ & đề thi bấm giờ, hoặc bài định bậc 15 câu kèm Radar.',
                art: '/assets/vn-editorial/cover-thithu.webp?v=1',
                filters: [['all', 'Tất cả'], ['placement', 'Định bậc'], ['1', 'HSK 1'], ['2', 'HSK 2'], ['3', 'HSK 3'], ['4', 'HSK 4'], ['5', 'HSK 5'], ['6', 'HSK 6'], ['7', 'HSK 7–9']],
                placeholder: 'Tìm đề thi thử hoặc cấp độ (vd: Đề 1, HSK 3, Định bậc)...'
            },
            'bay-de-thi': {
                folio: 'ĐỊNH BẬC · HSK 0–9',
                titleHtml: 'Radar <em>năng lực</em>',
                sub: 'Kiểm tra nhanh 15 câu để đo 5 trục kỹ năng và gợi ý đúng chặng HSK.',
                art: '/assets/vn-editorial/cover-thithu.webp?v=1',
                filters: [],
                placeholder: ''
            }
        };

        function hskEsc(s) {
            return String(s || '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
        }

        function hskReadTel() {
            try {
                const k = (window.AuthSyncManager && typeof window.AuthSyncManager._scopedKey === 'function')
                    ? window.AuthSyncManager._scopedKey('hsk_telemetry_v1') : 'hsk_telemetry_v1';
                const parsed = JSON.parse(localStorage.getItem(k) || '{}') || {};
                const strokes = JSON.parse(localStorage.getItem('hsk_stroke_mastered_v1') || '{}') || {};
                return {
                    learnedWords: new Set(Array.isArray(parsed.learnedWords) ? parsed.learnedWords : []),
                    completedGrammar: new Set(Array.isArray(parsed.completedGrammar) ? parsed.completedGrammar : []),
                    masteredStrokes: Object.assign({}, strokes, parsed.masteredStrokes || {}),
                    srsDeck: (parsed.srsDeck && typeof parsed.srsDeck === 'object') ? parsed.srsDeck : {},
                    mockScores: (parsed.mockScores && typeof parsed.mockScores === 'object') ? parsed.mockScores : {},
                    placementLevel: Number(parsed.placementLevel || 0)
                };
            } catch (e) {
                return { learnedWords: new Set(), completedGrammar: new Set(), masteredStrokes: {}, srsDeck: {}, mockScores: {}, placementLevel: 0 };
            }
        }

        async function hskFetchJsonCached(url) {
            if (HSK_HUB_CACHE[url]) return HSK_HUB_CACHE[url];
            const res = await fetch(url);
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            const data = await res.json();
            HSK_HUB_CACHE[url] = data;
            return data;
        }

        async function loadHskHubItems(pageTab) {
            const tel = hskReadTel();
            const lvTag = lv => (Number(lv) === 0 ? 'HSK 0' : (Number(lv) >= 7 ? 'HSK 7–9' : `HSK ${lv}`));

            if (pageTab === 'nghe') {
                const topics = await hskFetchJsonCached('/data/hsk/roadmap_topics.json');
                const items = [{
                    id: 'nghe_pinyin', num: '00', filterKey: '0', badge: 'HSK 0',
                    title: 'Pinyin & 4 Thanh điệu',
                    meta: '413 âm tiết · Thanh mẫu, vận mẫu & bẫy phát âm',
                    status: 'Nền tảng phát âm',
                    action: { tab: 'pinyin', level: 1, title: 'HSK 0 · Pinyin & Thanh điệu', subtitle: '413 âm tiết · 5 thanh điệu & mẹo phân biệt mā / mǎ / ma', badge: 'HSK 0' }
                }];
                let n = 1;
                for (let lv = 1; lv <= 6; lv++) {
                    const list = Array.isArray(topics[String(lv)]) ? topics[String(lv)] : [];
                    list.forEach((tp, idx) => {
                        const dlgId = `dlg_${(lv - 1) * 12 + idx + 1}`;
                        const sc = tel.mockScores[dlgId] || tel.mockScores[`dlg_h${lv}_${idx + 1}`];
                        items.push({
                            id: `nghe_${lv}_${idx}`, num: String(n++).padStart(2, '0'), filterKey: String(lv), badge: `HSK ${lv}`,
                            title: tp.name || `Chủ đề ${idx + 1}`,
                            meta: `Hội thoại A/B · Tình huống thực tế #${idx + 1}`,
                            status: sc ? `${sc.passed ? 'Đạt' : 'Chưa đạt'}: ${sc.correct}/${sc.total}` : 'Chưa làm',
                            done: Boolean(sc && (sc.passed || (sc.total > 0 && sc.correct / sc.total >= 0.7))),
                            action: { tab: 'exam', subMode: 'dialogue', level: lv, dialogueIdx: idx, title: `HSK ${lv} · ${tp.name}`, subtitle: `Hội thoại A/B · Chủ đề #${idx + 1}`, badge: `HSK ${lv}` }
                        });
                    });
                }
                return items;
            }

            if (pageTab === 'doc') {
                const exams = await hskFetchJsonCached('/data/hsk/exams_hsk.json');
                const passages = (exams && exams.splitPassages) || [];
                const parseLv = p => {
                    const m = String((p && p.level) || '').match(/\d+/);
                    return m ? Number(m[0]) : 99;
                };
                const sorted = passages.map((p, origIdx) => ({ p, origIdx, lv: parseLv(p) }))
                    .sort((a, b) => a.lv - b.lv || a.origIdx - b.origIdx);
                const items = sorted.map((it, dispIdx) => {
                    const lv = it.lv;
                    const fk = lv <= 2 ? '1_2' : lv <= 4 ? '3_4' : lv <= 6 ? '5_6' : '7_9';
                    const sc = tel.mockScores[it.p.id];
                    const passed = Boolean(sc && (sc.passed || (sc.total > 0 && sc.correct / sc.total >= 0.67)));
                    return {
                        id: `doc_${it.origIdx}`, num: String(dispIdx + 1).padStart(2, '0'), filterKey: fk,
                        badge: String(it.p.level || lvTag(lv)).split(' · ')[0],
                        title: it.p.title || `Bài đọc ${dispIdx + 1}`,
                        meta: `${(it.p.questions || []).length} câu hỏi · ${it.p.genre || 'Đọc hiểu song ngữ'}`,
                        status: sc ? `${passed ? 'Đạt' : 'Chưa đạt'}: ${sc.correct}/${sc.total}` : 'Chưa làm',
                        done: passed,
                        action: { tab: 'exam', subMode: 'reading', level: lv >= 7 ? 7 : Math.max(1, lv), passageIdx: it.origIdx, title: it.p.title || `Bài đọc ${dispIdx + 1}`, subtitle: `${(it.p.questions || []).length} câu hỏi đọc hiểu song ngữ`, badge: String(it.p.level || lvTag(lv)).split(' · ')[0] }
                    };
                });
                const drills = (exams && exams.sentenceDrills) || [];
                const sortedDrills = drills.map((dr, origIdx) => ({ dr, origIdx, lv: Number(dr.lv) || 0 }))
                    .sort((a, b) => a.lv - b.lv || a.origIdx - b.origIdx);
                sortedDrills.forEach((entry, dispIdx) => {
                    const dr = entry.dr;
                    const sc = tel.mockScores[dr.id];
                    const cleanPrompt = String(dr.viPrompt || dr.vi || 'Luyện trật tự ngữ pháp Việt–Trung').replace(/^Xếp câu[^:]*:\s*/i, '');
                    items.push({
                        id: `ord_${entry.origIdx}`, num: `S${String(dispIdx + 1).padStart(2, '0')}`, filterKey: 'order',
                        badge: lvTag(entry.lv),
                        title: `Sắp xếp câu #${dispIdx + 1}`,
                        meta: cleanPrompt,
                        status: sc && sc.ok ? 'Đã đạt ✓' : 'Chưa đạt',
                        done: Boolean(sc && sc.ok),
                        action: { tab: 'exam', subMode: 'ordering', level: entry.lv || 1, drillIdx: entry.origIdx, title: `Sắp xếp câu #${dispIdx + 1}`, subtitle: cleanPrompt, badge: lvTag(entry.lv) }
                    });
                });
                return items;
            }

            if (pageTab === 'ngu-phap') {
                const gr = await hskFetchJsonCached('/data/hsk/grammar_h1_9.json');
                const groups = new Map();
                (gr || []).forEach(g => {
                    const lv = Number(g.lv) || 1;
                    const grp = g.group || 'Khác';
                    const key = `${lv}|${grp}`;
                    if (!groups.has(key)) groups.set(key, { lv, group: grp, items: [] });
                    groups.get(key).items.push(g);
                });
                const sorted = Array.from(groups.values()).sort((a, b) => a.lv - b.lv || b.items.length - a.items.length);
                return sorted.map((gObj, idx) => {
                    const doneN = gObj.items.filter(x => tel.completedGrammar.has(x.no)).length;
                    const sample = Array.from(new Set(gObj.items.map(x => x.category).filter(Boolean))).slice(0, 3).join(', ');
                    return {
                        id: `gram_${gObj.lv}_${idx}`, num: String(idx + 1).padStart(2, '0'),
                        filterKey: String(gObj.lv >= 7 ? 7 : gObj.lv), badge: lvTag(gObj.lv),
                        title: gObj.group,
                        meta: `${gObj.items.length} điểm ngữ pháp${sample ? ` · ${sample}` : ''}`,
                        status: `${doneN}/${gObj.items.length} đã nắm`,
                        done: doneN > 0 && doneN === gObj.items.length,
                        pct: Math.round((doneN / Math.max(1, gObj.items.length)) * 100),
                        action: { tab: 'grammar', level: gObj.lv >= 7 ? 7 : gObj.lv, topicFilter: { lv: gObj.lv, group: gObj.group }, title: `${lvTag(gObj.lv)} · ${gObj.group}`, subtitle: `${gObj.items.length} điểm ngữ pháp · ${doneN}/${gObj.items.length} đã nắm`, badge: lvTag(gObj.lv) }
                    };
                });
            }

            if (pageTab === 'tu-vung') {
                const topics = await hskFetchJsonCached('/data/hsk/roadmap_topics.json');
                const due = Object.values(tel.srsDeck).filter(c => c && (!c.nextReview || c.nextReview <= Date.now())).length;
                const items = [{
                    id: 'vocab_srs', num: 'SRS', filterKey: 'srs', badge: 'Ôn tập',
                    title: 'Sổ ôn ngắt quãng FSRS',
                    meta: `${Object.keys(tel.srsDeck).length} thẻ đã lưu · ${due} thẻ đến hạn hôm nay`,
                    status: due > 0 ? `Cần ôn ${due} thẻ` : 'Đã ôn hết',
                    action: { tab: 'srs', title: 'Sổ ôn SRS FSRS', subtitle: `${Object.keys(tel.srsDeck).length} thẻ đã lưu · ${due} thẻ đến hạn hôm nay`, badge: 'FSRS' }
                }];
                let n = 1;
                const tierCache = {};
                if (tel.learnedWords.size > 0) {
                    const neededTiers = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'h7_9'];
                    await Promise.all(neededTiers.map(async tk => {
                        try { tierCache[tk] = await hskFetchJsonCached(`/data/hsk/vocab_${tk}.json`); }
                        catch (_) { tierCache[tk] = []; }
                    }));
                }
                for (let lv = 1; lv <= 9; lv++) {
                    const list = Array.isArray(topics[String(lv)]) ? topics[String(lv)] : [];
                    const fk = lv >= 7 ? '7' : String(lv);
                    const tierKey = lv >= 7 ? 'h7_9' : `h${lv}`;
                    const tierWords = Array.isArray(tierCache[tierKey]) ? tierCache[tierKey] : [];
                    list.forEach((tp, idx) => {
                        const count = tp.count || (tp.end - tp.start);
                        const slice = tierWords.length ? tierWords.slice(tp.start, tp.end) : [];
                        const doneN = slice.length ? slice.filter(w => w && tel.learnedWords.has(w.s)).length : 0;
                        const pct = count > 0 ? Math.round((doneN / count) * 100) : 0;
                        items.push({
                            id: `voc_${lv}_${idx}`, num: String(n++).padStart(2, '0'),
                            filterKey: fk, badge: `HSK ${lv}`,
                            title: tp.name || `Chủ đề ${idx + 1}`,
                            meta: `${count} từ vựng · Pinyin, Hán-Việt & audio`,
                            status: `${doneN}/${count} đã thuộc`,
                            done: doneN > 0 && doneN >= count,
                            pct,
                            action: { tab: 'vocab', level: lv >= 7 ? 7 : lv, topicFilter: { lv: lv >= 7 ? 7 : lv, slice: [tp.start, tp.end], name: tp.name }, title: `HSK ${lv} · ${tp.name}`, subtitle: `${count} từ vựng · ${doneN}/${count} đã thuộc`, badge: `HSK ${lv}` }
                        });
                    });
                }
                return items;
            }

            if (pageTab === 'noi-viet') {
                const chars = await hskFetchJsonCached('/data/hsk/chars_hsk1_9.json');
                const items = [];
                let n = 1;
                for (let lv = 1; lv <= 7; lv++) {
                    const pool = (chars || []).filter(c => Number(c.lv) === lv);
                    const batch = lv === 7 ? 100 : 50;
                    for (let i = 0; i < pool.length; i += batch) {
                        const slice = pool.slice(i, i + batch);
                        const doneN = slice.filter(c => Boolean(tel.masteredStrokes[c.c])).length;
                        const batchIdx = Math.floor(i / batch) + 1;
                        items.push({
                            id: `str_${lv}_${batchIdx}`, num: String(n++).padStart(2, '0'),
                            filterKey: String(lv), badge: lvTag(lv),
                            title: `Viết nét Bộ ${String(batchIdx).padStart(2, '0')}`,
                            meta: `Chữ ${i + 1}–${i + slice.length} (${slice.slice(0, 4).map(c => c.c).join(' ')}...)`,
                            status: `${doneN}/${slice.length} đã viết`,
                            done: doneN > 0 && doneN === slice.length,
                            pct: Math.round((doneN / Math.max(1, slice.length)) * 100),
                            action: { tab: 'strokes', level: lv, strokeSlice: [i, i + slice.length], title: `${lvTag(lv)} · Viết nét Bộ ${String(batchIdx).padStart(2, '0')}`, subtitle: `Chữ ${i + 1}–${i + slice.length} · ${doneN}/${slice.length} đã viết`, badge: lvTag(lv) }
                        });
                    }
                }
                return items;
            }

            if (pageTab === 'thi-thu') {
                const plc = tel.placementLevel > 0 ? lvTag(tel.placementLevel) : 'Chưa test';
                const items = [{
                    id: 'tt_placement', num: 'R', filterKey: 'placement', badge: 'Định bậc',
                    title: 'Định bậc 15 câu · Radar 5 trục',
                    meta: 'Đo nhanh Nghe, Chữ Hán, Từ vựng, Ngữ pháp & Đọc hiểu',
                    status: plc,
                    action: { tab: 'placement', title: 'Định bậc năng lực HSK 0–9', subtitle: 'Kiểm tra 15 câu & vẽ Radar 5 kỹ năng', badge: 'Radar 5 trục' }
                }];
                const specs = [
                    ['hsk1', 1, '200đ'], ['hsk2', 2, '200đ'], ['hsk3', 3, '300đ'],
                    ['hsk4', 4, '300đ'], ['hsk5', 5, '300đ'], ['hsk6', 6, '300đ'], ['7_9', 7, '300đ']
                ];
                let n = 1;
                specs.forEach(([mk, lv, maxLabel]) => {
                    [1, 2].forEach(setNum => {
                        const setKey = `mock_${mk}_s${setNum}`;
                        const sc = tel.mockScores[setKey] || (setNum === 1 ? tel.mockScores[`mock_${mk}`] : null);
                        const passed = Boolean(sc && (sc.passed || (sc.total > 0 && sc.correct / sc.total >= 0.60)));
                        const statusTxt = sc
                            ? (typeof sc.score === 'number' && sc.max ? `${passed ? 'Đạt' : 'Chưa đạt'}: ${sc.score}/${sc.max}đ` : `${passed ? 'Đạt' : 'Chưa đạt'}: ${sc.correct}/${sc.total}`)
                            : 'Chưa thi';
                        items.push({
                            id: `mock_${mk}_${setNum}`, num: String(n++).padStart(2, '0'),
                            filterKey: String(lv), badge: lvTag(lv),
                            title: `${lvTag(lv)} · Đề thi số ${setNum}`,
                            meta: `Thi bấm giờ Nghe – Đọc · Thang ${maxLabel}`,
                            status: statusTxt,
                            done: passed,
                            action: { tab: 'exam', subMode: 'mock', level: lv, mockLevel: mk, mockSet: setNum, title: `${lvTag(lv)} · Đề thi số ${setNum}`, subtitle: `Thi bấm giờ Nghe – Đọc · Thang ${maxLabel}`, badge: lvTag(lv) }
                        });
                    });
                });
                return items;
            }
            return [];
        }

        function renderHskHubCards(grid, items, pageTab, onPick) {
            const st = HSK_HUB_STATE[pageTab] || { filter: 'all', query: '' };
            const q = String(st.query || '').trim().toLowerCase();
            const list = items.filter(it => {
                if (st.filter !== 'all' && it.filterKey !== st.filter) return false;
                if (!q) return true;
                return `${it.title} ${it.badge} ${it.meta} ${it.status}`.toLowerCase().includes(q);
            });
            if (!list.length) {
                grid.innerHTML = '<div class="hsk-paper-card p-10 text-center text-xs font-bold text-slate-500 col-span-full">Không tìm thấy chủ đề khớp bộ lọc. Thử xóa từ khóa hoặc chọn "Tất cả".</div>';
                return;
            }
            grid.innerHTML = list.map(it => `
                <button type="button" class="hsk-topic-card${it.done ? ' is-done' : ''}" data-hub-id="${hskEsc(it.id)}">
                    <div class="hsk-topic-top">
                        <span class="hsk-topic-num">${hskEsc(it.num)}</span>
                        <span class="hsk-topic-badge">${hskEsc(it.badge)}</span>
                    </div>
                    <h3 class="hsk-topic-title">${hskEsc(it.title)}</h3>
                    <p class="hsk-topic-meta">${hskEsc(it.meta)}</p>
                    ${typeof it.pct === 'number' ? `<div class="hsk-topic-bar"><span style="width:${it.pct}%"></span></div>` : ''}
                    <div class="hsk-topic-foot">
                        <span>${hskEsc(it.status)}</span>
                        <span class="hsk-topic-cta">Mở bài →</span>
                    </div>
                </button>
            `).join('');
            grid.querySelectorAll('[data-hub-id]').forEach(btn => {
                btn.addEventListener('click', () => {
                    const picked = list.find(x => x.id === btn.getAttribute('data-hub-id'));
                    if (picked) onPick(picked);
                });
            });
        }

        async function openHskTopicDetail(pageTab, action, shell) {
            try {
                const studio = await window.DocumentToolkit.ensureHskStrokeStudio();
                if (studio && typeof studio.openRoom === 'function') {
                    await studio.openRoom({
                        tab: action.tab,
                        subMode: action.subMode || '',
                        level: action.level || 0,
                        char: action.char || '',
                        dialogueIdx: Number.isInteger(action.dialogueIdx) ? action.dialogueIdx : null,
                        passageIdx: Number.isInteger(action.passageIdx) ? action.passageIdx : null,
                        drillIdx: Number.isInteger(action.drillIdx) ? action.drillIdx : null,
                        strokeSlice: Array.isArray(action.strokeSlice) ? action.strokeSlice : null,
                        topicFilter: action.topicFilter || null,
                        mockLevel: action.mockLevel || '',
                        mockSet: Number(action.mockSet) || 1,
                        roomTitle: action.title || 'Phòng học HSK',
                        roomSubtitle: action.subtitle || '',
                        roomBadge: action.badge || '',
                        hideChrome: true,
                        cleanTopicMode: true,
                        onOpenStroke: (ch, lv) => {
                            window._pendingHskStroke = { char: ch, level: lv || 1 };
                            if (typeof switchTab === 'function') switchTab('noi-viet');
                        },
                        onClose: () => {
                            if (pageTab && pageTab !== 'bay-de-thi') {
                                window.renderHskRoomView(pageTab, { showHub: true });
                            }
                        }
                    });
                    return;
                }
                const detailEl = shell && shell.querySelector('.hsk-detail-wrap');
                if (detailEl) detailEl.innerHTML = '<div class="hsk-paper-card p-6 text-center text-sm font-bold text-rose-700">Không khởi tạo được Phòng học HSK.</div>';
            } catch (e) {
                if (typeof showToast === 'function') showToast(`Không tải được bài học (${(e && e.message) || 'lỗi mạng'}).`);
            }
        }

        window.renderHskRoomView = async function(pageTab, opts = {}) {
            const meta = HSK_ROOMS_META[pageTab];
            const section = document.getElementById(`view-${pageTab}`);
            if (!meta || !section) return;
            if (document.body && document.body.dataset.activeTrack !== 'hsk') {
                document.body.setAttribute('data-active-track', 'hsk');
            }
            if (!HSK_HUB_STATE[pageTab]) HSK_HUB_STATE[pageTab] = { filter: 'all', query: '' };

            let shell = section.querySelector(':scope > .hsk-room-shell');
            if (!shell) {
                shell = document.createElement('div');
                shell.className = 'hsk-room-shell space-y-4';
                shell.innerHTML = `
                    <header class="vl-room-masthead">
                        <div class="vl-room-art" aria-hidden="true"><img src="${meta.art}" alt="" loading="lazy"></div>
                        <div class="vl-room-folio"><span>${meta.folio}</span><span>TIẾNG TRUNG · HSK 0–9</span></div>
                        <div class="vl-room-body">
                            <h2 class="vl-room-title">${meta.titleHtml}</h2>
                            <p class="vl-room-sub">${meta.sub}</p>
                        </div>
                    </header>
                    <div class="hsk-hub-wrap space-y-4">
                        ${meta.filters.length ? `
                        <div class="hsk-hub-toolbar">
                            <div class="hsk-hub-filters" role="tablist" aria-label="Lọc cấp độ ${pageTab}">
                                ${meta.filters.map(([k, lbl]) => `<button type="button" class="hsk-mode-pill" data-hub-filter="${hskEsc(k)}">${hskEsc(lbl)}</button>`).join('')}
                            </div>
                            <input type="search" class="hsk-hub-search" placeholder="${hskEsc(meta.placeholder)}" aria-label="Tìm chủ đề học">
                        </div>` : ''}
                        <div class="hsk-hub-grid"></div>
                    </div>
                    <div class="hsk-detail-wrap hidden space-y-3"></div>
                `;
                section.appendChild(shell);
            }

            if (pageTab === 'bay-de-thi') {
                return openHskTopicDetail(pageTab, { tab: 'placement', title: 'Định bậc năng lực HSK 0–9' }, shell);
            }
            if (opts.char) {
                return openHskTopicDetail(pageTab, { tab: 'strokes', level: opts.level || 1, char: opts.char, title: `Tập viết chữ ${opts.char}` }, shell);
            }
            if (!opts.showHub && opts.directAction) {
                return openHskTopicDetail(pageTab, opts.directAction, shell);
            }
            if (!opts.showHub && opts.tab === 'srs') {
                return openHskTopicDetail(pageTab, { tab: 'srs', title: 'Sổ ôn SRS FSRS' }, shell);
            }

            const hubEl = shell.querySelector('.hsk-hub-wrap');
            const detailEl = shell.querySelector('.hsk-detail-wrap');
            if (detailEl) { detailEl.classList.add('hidden'); detailEl.innerHTML = ''; }
            if (hubEl) hubEl.classList.remove('hidden');

            const grid = shell.querySelector('.hsk-hub-grid');
            const searchInp = shell.querySelector('.hsk-hub-search');
            const st = HSK_HUB_STATE[pageTab];
            if (searchInp) searchInp.value = st.query || '';

            const syncFilterBtns = () => {
                shell.querySelectorAll('[data-hub-filter]').forEach(btn => {
                    const active = btn.getAttribute('data-hub-filter') === st.filter;
                    btn.classList.toggle('is-active', active);
                    btn.setAttribute('aria-selected', active ? 'true' : 'false');
                });
            };
            syncFilterBtns();

            grid.innerHTML = '<div class="hsk-paper-card p-8 text-center text-xs font-bold text-slate-400 col-span-full">⏳ Đang tải danh sách chủ đề...</div>';
            try {
                const items = await loadHskHubItems(pageTab);
                const paint = () => renderHskHubCards(grid, items, pageTab, picked => openHskTopicDetail(pageTab, picked.action, shell));
                paint();
                shell.querySelectorAll('[data-hub-filter]').forEach(btn => {
                    btn.onclick = () => {
                        st.filter = btn.getAttribute('data-hub-filter') || 'all';
                        syncFilterBtns();
                        paint();
                    };
                });
                if (searchInp) {
                    searchInp.oninput = () => {
                        st.query = searchInp.value || '';
                        paint();
                    };
                }
            } catch (e) {
                grid.innerHTML = `<div class="hsk-paper-card p-6 text-center text-xs font-bold text-rose-700 col-span-full">Không tải được danh sách chủ đề (${hskEsc((e && e.message) || 'lỗi mạng')}).</div>`;
            }
        };

        function syncHeroProgressRing(pct) {
            const safePct = Math.max(0, Math.min(100, Math.round(Number(pct) || 0)));
            const ring = document.getElementById('vlProgressRing');
            const pctEl = document.getElementById('vlRingPctText');
            if (ring) ring.style.setProperty('--vl-pct', `${safePct}%`);
            if (pctEl) pctEl.textContent = `${safePct}%`;
            if (window.PersonalizedRoadmapEngine && typeof window.PersonalizedRoadmapEngine.renderHomeSeal === 'function') {
                window.PersonalizedRoadmapEngine.renderHomeSeal();
            }
        }

        window.updateDashboardStudioHero = function() {
            window.syncTrackAdaptiveUI();
            const rm = (typeof PersonalizedRoadmapEngine !== 'undefined') ? PersonalizedRoadmapEngine : null;
            const user = rm ? rm.getActiveUser() : currentUserAccount;
            const hour = new Date().getHours();
            const greeting = (hour >= 4 && hour < 11) ? 'Sớm mai thanh tĩnh' : (hour >= 11 && hour < 18) ? 'Nắng chiều dịu nhẹ' : 'Đêm tĩnh chong đèn';

            const prefixEl = document.getElementById('sanhGreetingPrefix');
            if (prefixEl) prefixEl.textContent = `${greeting},`;

            const nameEl = document.getElementById('sanhMemberGreetingName');
            const targetScoreEl = document.getElementById('memberTargetScore');
            const examDateEl = document.getElementById('memberExamDate');
            const subTextEl = document.getElementById('sanhHeaderSubText');

            const titleEl = document.getElementById('heroLessonTitle');
            const badgeText = document.getElementById('heroLessonBadgeText');
            const countEl = document.getElementById('heroLessonCount');
            const ctaText = document.getElementById('heroPrimaryCtaText');
            const trackLabelEl = document.getElementById('heroRoadmapTrackLabel');
            const progValEl = document.getElementById('heroRoadmapProgressVal');
            const progBarEl = document.getElementById('heroRoadmapProgressBar');

            let guestTarget = null;
            try {
                const rawTarget = localStorage.getItem('cung_dang_guest_goal_v1') || localStorage.getItem('toeic_guest_target');
                if (rawTarget) guestTarget = JSON.parse(rawTarget);
            } catch (e) {}

            let activeTrack = '';
            try { activeTrack = localStorage.getItem('roadmap_active_track_v1') || ''; } catch (e) {}
            const isThpt = (rm && rm.hasChosenTrack?.() && rm.getActiveTrack() === 'thpt') || activeTrack === 'thpt';
            const isHsk = (rm && rm.hasChosenTrack?.() && rm.getActiveTrack() === 'hsk') || activeTrack === 'hsk';

            if (user && user.id) {
                if (nameEl) nameEl.textContent = user.name || user.displayName || 'Học viên';
                const score = isThpt ? (user.thptTargetScore || (guestTarget && guestTarget.thptTargetScore) || '8.5') : (user.targetScore || '');
                if (targetScoreEl) targetScoreEl.textContent = isHsk ? 'HSK 9 (GF0025-2021)' : isThpt ? `${score}/10 THPT` : (score || '600');
                const daysRemaining = rm && typeof rm.calculateDaysRemaining === 'function' ? rm.calculateDaysRemaining() : null;
                if (examDateEl) examDateEl.textContent = daysRemaining !== null ? `Còn ${daysRemaining} ngày` : (user.examDate ? `Thi: ${user.examDate}` : 'Đặt ngày thi');
                if (subTextEl) subTextEl.textContent = isHsk ? `Hệ Tiếng Trung HSK 0→9${daysRemaining !== null ? ` · Còn ${daysRemaining} ngày` : ''}` : score ? `Mục tiêu ${isThpt ? `${score}/10 THPT` : `${score} TOEIC`}${daysRemaining !== null ? ` · Còn ${daysRemaining} ngày` : ''}` : 'Đặt mục tiêu & ngày thi để mở lộ trình';
            } else {
                if (nameEl) nameEl.textContent = 'Học viên';
                const tScore = isHsk ? 'HSK 9' : isThpt ? ((guestTarget && guestTarget.thptTargetScore) || '8.5/10 THPT') : ((guestTarget && guestTarget.targetScore) || 'Chưa đặt');
                if (targetScoreEl) targetScoreEl.textContent = tScore;
                if (examDateEl) examDateEl.textContent = (guestTarget && guestTarget.examDate) ? `Thi: ${guestTarget.examDate}` : 'Đặt ngày thi';
                if (subTextEl) subTextEl.textContent = isHsk ? 'Hệ Tiếng Trung HSK 0→9' : isThpt ? `Hệ Tốt nghiệp THPT · Mục tiêu ${tScore}` : 'Chế độ Khách · Chọn lộ trình để bắt đầu';
            }

            if (rm) {
                if (!rm.hasChosenTrack || !rm.hasChosenTrack()) {
                    const toeicTotal = (rm.roadmapStages || []).reduce((s, st) => s + (st.nodes?.length || 0), 0) || 254;
                    const cefrTotal = (rm.cefrStages || []).reduce((s, st) => s + (st.steps?.length || 0), 0) || 192;
                    const thptTotal = (rm.thptStages || []).reduce((s, st) => s + (st.steps?.length || 0), 0) || 360;
                    const hskTotal = (rm.hskStages || []).reduce((s, st) => s + (st.steps?.length || 0), 0) || 40;
                    if (badgeText) badgeText.textContent = 'BƯỚC 1 · CHỌN HỆ HỌC';
                    if (titleEl) titleEl.textContent = 'Chọn Lộ trình TOEIC, CEFR, THPT hoặc Tiếng Trung HSK 0→9';
                    if (countEl) countEl.textContent = `${toeicTotal} bài TOEIC · ${cefrTotal} bài CEFR · ${thptTotal} bước THPT · ${hskTotal} bước Tiếng Trung HSK (0→9).`;
                    if (trackLabelEl) trackLabelEl.textContent = '5 hệ lộ trình';
                    if (progValEl) progValEl.textContent = 'Chưa chọn hệ';
                    if (progBarEl) progBarEl.style.width = '0%';
                    syncHeroProgressRing(0);
                    if (ctaText) ctaText.textContent = 'Chọn Lộ trình →';
                    window._heroNextTabTarget = 'lo-trinh';
                    window._heroActionRunner = () => { if (typeof switchTab === 'function') switchTab('lo-trinh'); };
                    return;
                }

                if (rm.getActiveTrack() === 'hsk' && typeof rm.calculateHskUnlockState === 'function') {
                    if (typeof rm.ensureHskTopicsLoaded === 'function') rm.ensureHskTopicsLoaded();
                    const { curStage, doneSteps, snap } = rm.calculateHskUnlockState();
                    const totalHsk = (rm.hskStages || []).reduce((s, st) => s + (st.steps?.length || 0), 0) || 40;
                    const pct = totalHsk > 0 ? Math.round((doneSteps.length / totalHsk) * 100) : 0;
                    const curSt = (rm.hskStages || []).find(s => s.stageNum === curStage) || rm.hskStages[0];
                    const nextStep = (curSt?.steps || []).find(sp => !doneSteps.includes(sp.id)) || curSt?.steps?.[0];
                    if (badgeText) badgeText.textContent = `LUỒNG D · HSK CHẶNG ${curStage}/10 (${curSt?.lvLabel || 'HSK 0'})`;
                    if (titleEl) titleEl.textContent = nextStep ? nextStep.title : `Chặng ${curStage} · Tiếng Trung HSK 0→9`;
                    if (countEl) countEl.textContent = `${snap.vocabCount}/11.092 từ · ${snap.strokeCount}/3.000 nét · ${snap.grammarCount}/573 ngữ pháp${snap.placementLevel ? ` · Định bậc ${snap.placementLevel >= 7 ? 'HSK 7–9' : 'HSK ' + snap.placementLevel}` : ''}`;
                    if (trackLabelEl) trackLabelEl.textContent = 'Tiến độ HSK';
                    if (progValEl) progValEl.textContent = `${doneSteps.length} / ${totalHsk} bước (${pct}%)`;
                    if (progBarEl) progBarEl.style.width = `${pct}%`;
                    syncHeroProgressRing(pct);
                    if (ctaText) ctaText.textContent = 'Học tiếp HSK →';
                    window._heroNextTabTarget = 'lo-trinh';
                    window._heroActionRunner = () => nextStep ? rm.startHskStep(nextStep.id) : switchTab('lo-trinh');
                    return;
                }

                if (rm.getActiveTrack() === 'thpt') {
                    const { unlockedMaxStage, doneSteps } = rm.calculateThptUnlockState();
                    const totalThpt = (rm.thptStages || []).reduce((s, st) => s + (st.steps?.length || 0), 0) || 360;
                    const doneThpt = (rm.thptStages || []).reduce((s, st) => s + (st.steps || []).filter(x => doneSteps.includes(x.id)).length, 0);
                    const pct = totalThpt > 0 ? Math.round((doneThpt / totalThpt) * 100) : 0;
                    const curSt = (rm.thptStages || []).find(s => s.stageNum === unlockedMaxStage) || rm.thptStages[0];
                    const nextStep = (curSt?.steps || []).find(sp => !doneSteps.includes(sp.id)) || curSt?.steps?.[0];
                    if (badgeText) badgeText.textContent = `LUỒNG C · THPT CHẶNG ${unlockedMaxStage}/10 (0% NGHE)`;
                    if (titleEl) titleEl.textContent = nextStep ? nextStep.title : `Chặng ${unlockedMaxStage} · THPT Quốc gia`;
                    if (countEl) countEl.textContent = nextStep?.desc || 'Bám sát lộ trình 10 Chặng lặp xoắn ốc 70/30 & Từ vựng B2–C2.';
                    if (trackLabelEl) trackLabelEl.textContent = 'Tiến độ THPT';
                    if (progValEl) progValEl.textContent = `${doneThpt} / ${totalThpt} bước (${pct}%)`;
                    if (progBarEl) progBarEl.style.width = `${pct}%`;
                    syncHeroProgressRing(pct);
                    if (ctaText) ctaText.textContent = 'Học tiếp THPT →';
                    window._heroNextTabTarget = 'lo-trinh';
                    window._heroActionRunner = () => nextStep ? rm.startThptStep(nextStep.id) : switchTab('lo-trinh');
                    return;
                }

                if (rm.getActiveTrack() === 'cefr') {
                    const { unlockedMaxStage, doneSteps } = rm.calculateCefrUnlockState();
                    const totalCefr = (rm.cefrStages || []).reduce((s, st) => s + (st.steps?.length || 0), 0) || 192;
                    const doneCefr = (rm.cefrStages || []).reduce((s, st) => s + (st.steps || []).filter(x => doneSteps.includes(x.id)).length, 0);
                    const pct = totalCefr > 0 ? Math.round((doneCefr / totalCefr) * 100) : 0;
                    const curSt = (rm.cefrStages || []).find(s => s.stageNum === unlockedMaxStage) || rm.cefrStages[0];
                    const nextStep = (curSt?.steps || []).find(sp => !doneSteps.includes(sp.id)) || curSt?.steps?.[0];
                    if (badgeText) badgeText.textContent = `LUỒNG A · CEFR ${curSt?.level || 'A1'} (${unlockedMaxStage}/6)`;
                    if (titleEl) titleEl.textContent = nextStep ? nextStep.title : `Chặng ${curSt?.level || 'A1'} · Lộ trình CEFR`;
                    if (countEl) countEl.textContent = nextStep?.desc || 'Bám sát lộ trình 4 kỹ năng A1 → C2 (chấm Nói & Viết trực tiếp trên máy).';
                    if (trackLabelEl) trackLabelEl.textContent = 'Tiến độ CEFR';
                    if (progValEl) progValEl.textContent = `${doneCefr} / ${totalCefr} bài (${pct}%)`;
                    if (progBarEl) progBarEl.style.width = `${pct}%`;
                    syncHeroProgressRing(pct);
                    if (ctaText) ctaText.textContent = 'Học tiếp →';
                    window._heroNextTabTarget = 'lo-trinh';
                    window._heroActionRunner = () => nextStep ? rm.startCefrStep(nextStep.id) : switchTab('lo-trinh');
                    return;
                }

                // Active track is TOEIC (10 stages, 254 lessons)
                const st = rm.calculateNodeStates();
                const totalStages = (rm.roadmapStages || []).length || 10;
                const totalLessons = (rm.roadmapStages || []).reduce((s, x) => s + (x.nodes?.length || 0), 0) || 254;
                const doneCount = Object.values(st.nodeStates || {}).filter(x => x && (x.status === 'completed' || x.status === 'exempted')).length;
                const pct = totalLessons > 0 ? Math.round((doneCount / totalLessons) * 100) : 0;
                const activeNode = st.currentActiveNodeId ? rm.findNode(st.currentActiveNodeId) : null;
                if (badgeText) badgeText.textContent = `CHẶNG ${st.currentStageId || 1} / ${totalStages} · ${activeNode?.tag || 'TOEIC'}`;
                if (titleEl) titleEl.textContent = activeNode ? activeNode.title : `Lộ trình ${totalStages} Chặng (0 → 990)`;
                if (countEl) countEl.textContent = activeNode?.desc || 'Hoàn thành từng bài theo thứ tự để mở khóa chặng tiếp theo.';
                if (trackLabelEl) trackLabelEl.textContent = 'Tiến độ TOEIC';
                if (progValEl) progValEl.textContent = `${doneCount} / ${totalLessons} bài (${pct}%)`;
                if (progBarEl) progBarEl.style.width = `${pct}%`;
                syncHeroProgressRing(pct);
                if (ctaText) ctaText.textContent = activeNode ? 'Học tiếp →' : 'Mở Lộ trình →';
                window._heroNextTabTarget = 'lo-trinh';
                window._heroActionRunner = () => activeNode ? rm.startLesson(activeNode.id) : switchTab('lo-trinh');
            }
        };

        window.startHeroNextLesson = async function() {
            if (!window.PersonalizedRoadmapEngine && window.DocumentToolkit && typeof window.DocumentToolkit.ensureBundle === 'function') {
                await window.DocumentToolkit.ensureBundle('listening-roadmap');
                if (typeof window.updateDashboardStudioHero === 'function') window.updateDashboardStudioHero();
            }
            if (typeof window._heroActionRunner === 'function') {
                window._heroActionRunner();
                return;
            }
            if (typeof switchTab === 'function') {
                switchTab(window._heroNextTabTarget || 'lo-trinh');
            }
        };

        window.resetHeroRoadmapTrack = async function() {
            if (!window.PersonalizedRoadmapEngine && window.DocumentToolkit && typeof window.DocumentToolkit.ensureBundle === 'function') {
                await window.DocumentToolkit.ensureBundle('listening-roadmap');
            }
            if (window.PersonalizedRoadmapEngine && typeof window.PersonalizedRoadmapEngine.resetTrackChoice === 'function') {
                window.PersonalizedRoadmapEngine.resetTrackChoice();
            }
            if (typeof switchTab === 'function') {
                switchTab('lo-trinh');
            }
        };

        window.DailyTaskManager = DailyTaskManager;

        // Update UI metrics dynamically
        function updateDashboardMetrics() {
            const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
            const currentXp = state.xp || 0;
            const currentStreak = (currentUserAccount && currentUserAccount.streak !== undefined) ? currentUserAccount.streak : (state.streak || 0);
            const bank = getDynamicQuestionBankTotals();

            setTxt('topStreakText', `${currentStreak} ngày`);
            setTxt('mobileTopStreakText', `${currentStreak}`);
            setTxt('streakCardTitle', `${currentStreak} ngày liên tiếp`);

            const friCircle = document.getElementById('streak-day-4');
            if (friCircle) {
                if (currentStreak > 0) {
                    friCircle.className = 'w-8 h-8 rounded-full bg-orange-500 text-white border border-orange-300 flex items-center justify-center text-xs font-bold shadow-sm';
                    friCircle.innerHTML = '<i class="fa-solid fa-fire text-xs"></i>';
                } else {
                    friCircle.className = 'w-8 h-8 rounded-full bg-slate-100 text-slate-400 border border-slate-200 flex items-center justify-center text-xs font-bold';
                    friCircle.innerHTML = '5';
                }
            }

            // Vocab Metrics
            const vLearned = state.vocabLearned || 0;
            setTxt('dashVocabCount', vLearned);
            setTxt('dashVocabSub', vLearned > 0 ? `Đã học ${vLearned} từ mới tuần này` : 'Chưa học từ nào tuần này');
            setTxt('vocabHeaderLearned', vLearned);
            setTxt('vocabHeaderTotal', bank.vocab);
            setTxt('learnedWordsBadge', vLearned);
            setTxt('ring-vocab-cnt', `${vLearned}/${bank.vocab}`);
            setTxt('ring-vocab-pct', `${Math.min(100, Math.round((vLearned / Math.max(1, bank.vocab)) * 100))}%`);
            const taskBarVocab = document.getElementById('task-bar-vocab');
            if (taskBarVocab) taskBarVocab.style.width = `${Math.min(100, (vLearned / 10) * 100)}%`;
            setTxt('task-count-vocab', `${Math.min(10, vLearned)}/10`);

            // Accuracy Metrics
            const acc = (state.totalAnswers && state.totalAnswers > 0)
                ? Math.round((state.correctAnswers / state.totalAnswers) * 100)
                : 0;
            setTxt('dashAccuracyVal', acc);
            setTxt('grammarTotalPct', `${acc}%`);
            const dashAccuracyBar = document.getElementById('dashAccuracyBar');
            if (dashAccuracyBar) dashAccuracyBar.style.width = `${acc}%`;
            const grammarTotalBar = document.getElementById('grammarTotalBar');
            if (grammarTotalBar) grammarTotalBar.style.width = `${acc}%`;

            // Time Metrics
            const sMinutes = (currentUserAccount && currentUserAccount.studyMinutes !== undefined) ? currentUserAccount.studyMinutes : (state.studyMinutes || 0);
            setTxt('dashTimeVal', `${sMinutes}p`);
            setTxt('dashTimeSub', `Hôm nay: ${sMinutes} phút`);

            // Grammar Metrics
            const gDone = state.grammarDone || 0;
            setTxt('grammarDoneStat', gDone);
            setTxt('ring-grammar-cnt', `${gDone}/${bank.grammar}`);
            setTxt('ring-grammar-pct', `${Math.min(100, Math.round((gDone / Math.max(1, bank.grammar)) * 100))}%`);
            const taskBarGrammar = document.getElementById('task-bar-grammar');
            if (taskBarGrammar) taskBarGrammar.style.width = `${Math.min(100, (gDone / 20) * 100)}%`;
            setTxt('task-count-grammar', `${Math.min(20, gDone)}/20`);

            // Listen Metrics
            const lDone = state.listenDone || 0;
            setTxt('listenDoneStat', `${lDone}/${bank.listening}`);
            setTxt('ring-listen-cnt', `${lDone}/${bank.listening}`);
            setTxt('ring-listen-pct', `${Math.min(100, Math.round((lDone / Math.max(1, bank.listening)) * 100))}%`);
            const taskBarListen = document.getElementById('task-bar-listen');
            if (taskBarListen) taskBarListen.style.width = `${Math.min(100, (lDone / 10) * 100)}%`;
            setTxt('task-count-listen', `${Math.min(10, lDone)}/10`);

            // Read Metrics
            const rDone = state.readDone || 0;
            setTxt('readDoneStat', `${rDone}/${bank.reading}`);
            setTxt('ring-read-cnt', `${rDone}/${bank.reading}`);
            setTxt('ring-read-pct', `${Math.min(100, Math.round((rDone / Math.max(1, bank.reading)) * 100))}%`);
            const taskBarRead = document.getElementById('task-bar-read');
            if (taskBarRead) taskBarRead.style.width = `${Math.min(100, (rDone / 10) * 100)}%`;
            setTxt('task-count-read', `${Math.min(10, rDone)}/10`);

            // Member Dashboard Summary Cards (Single Source of Truth)
            let guestTarget = null;
            try {
                const rawTarget = localStorage.getItem('toeic_guest_target');
                if (rawTarget) guestTarget = JSON.parse(rawTarget);
            } catch (e) {}
            if (currentUserAccount) {
                setTxt('memberTargetScore', currentUserAccount.targetScore || 'Chưa đặt');
                setTxt('memberExamDate', currentUserAccount.examDate ? `Thi: ${currentUserAccount.examDate}` : 'Bấm để thiết lập ngày thi');
            } else {
                setTxt('memberTargetScore', (guestTarget && guestTarget.targetScore) || 'Chưa đặt');
                setTxt('memberExamDate', (guestTarget && guestTarget.examDate) ? `Thi: ${guestTarget.examDate}` : 'Bấm để thiết lập ngày thi');
            }
            setTxt('memberVocabCount', vLearned);
            setTxt('memberVocabSub', vLearned > 0 ? `Đã học ${vLearned} từ mới tuần này` : 'Mỗi ngày một chút · Giữ nhịp nhé');

            if (state.totalAnswers && state.totalAnswers > 0) {
                const acc = Math.round((state.correctAnswers / state.totalAnswers) * 100);
                setTxt('memberAccuracyVal', `Độ nhớ: ${acc}% đúng`);
                setTxt('memberAccuracySub', `Đã làm ${state.totalAnswers} câu`);
            } else {
                setTxt('memberAccuracyVal', 'Độ nhớ: Chưa kiểm tra');
                setTxt('memberAccuracySub', 'Chưa đủ dữ liệu');
            }

            if (sMinutes > 0) {
                setTxt('memberStudyTime', `${sMinutes} phút`);
                setTxt('memberStudyTimeSub', 'Thời gian học hôm nay');
            } else {
                setTxt('memberStudyTime', 'Sẵn sàng');
                setTxt('memberStudyTimeSub', 'Hôm nay ghé học');
            }

            setTxt('sanhMemberStreakVal', `${currentStreak} ngày`);
            setTxt('sanhMemberStreakTitle', `${currentStreak} ngày liên tiếp`);

            // 1. Tính toán câu đúng / câu làm Ngữ pháp thực tế
            let gAnswered = 0;
            let gCorrect = 0;
            const currentUserId = (window.ScopedStorage && typeof window.ScopedStorage.resolveUid === 'function')
                ? window.ScopedStorage.resolveUid()
                : ((currentUserAccount && currentUserAccount.id) ? String(currentUserAccount.id).replace(/[^a-zA-Z0-9_-]/g, '_') : 'guest');
            try {
                for (let i = 0; i < localStorage.length; i++) {
                    const k = localStorage.key(i);
                    if (k && k.startsWith(`grammar_progress_${currentUserId}_`)) {
                        const raw = localStorage.getItem(k);
                        if (raw) {
                            const parsed = JSON.parse(raw);
                            if (parsed.questionStatusMap) {
                                const vals = Object.values(parsed.questionStatusMap);
                                gAnswered += vals.length;
                                gCorrect += vals.filter(v => v === 'correct').length;
                            }
                        }
                    }
                }
            } catch (e) {}
            if (gAnswered === 0 && (state.grammarDone || 0) > 0) {
                gAnswered = state.grammarDone;
                gCorrect = (state.grammarCorrectAnswers !== undefined) ? state.grammarCorrectAnswers : 0;
            }

            // 2. Tính toán Từ vựng thực tế
            const vAnswered = state.vocabTotalAnswers || (vLearned > 0 ? vLearned : 0);
            const vCorrect = state.vocabCorrectAnswers || vLearned;

            // Update 4 Horizontal Progress Bars for Skill Balance (Neutral 0% when no data, dynamic bank counts)
            setTxt('skillBankTotalListen', `Ngân hàng: ${bank.listening} câu`);
            setTxt('skillBankTotalRead', `Ngân hàng: ${bank.reading} câu`);
            setTxt('skillBankTotalGrammar', `Ngân hàng: ${bank.grammar} câu`);
            setTxt('skillBankTotalVocab', `Ngân hàng: ${bank.vocab} từ cốt lõi`);

            const diag = (currentUserAccount && currentUserAccount.diagnosticResults) ? currentUserAccount.diagnosticResults : null;

            // 1. Luyện Nghe (Listening)
            const lProg = document.getElementById('skillAccuracyListenProgress');
            const lPct = document.getElementById('skillAccuracyListenPct');
            const lCount = document.getElementById('skillAccuracyListenCount');
            const lDetail = document.getElementById('skillAccuracyListenDetail');
            let listenProgWidth = 0;
            if (state.listenTotalAnswers && state.listenTotalAnswers > 0) {
                const correct = state.listenCorrectAnswers || 0;
                const total = state.listenTotalAnswers;
                const accPct = Math.min(100, Math.max(0, Math.round((correct / total) * 100)));
                if (lPct) { lPct.textContent = `${accPct}%`; lPct.className = 'font-bold text-teal-700 dark:text-teal-300'; }
                if (lCount) lCount.textContent = `${total}/${bank.listening} câu`;
                if (lDetail) lDetail.textContent = `Đã làm ${total} câu · Đúng ${correct}/${total} câu`;
                listenProgWidth = Math.min(100, Math.max(2, Math.round((total / Math.max(1, bank.listening)) * 100 * 5)));
            } else if (lDone > 0) {
                if (lPct) lPct.textContent = 'Chưa đủ dữ liệu';
                if (lPct) lPct.className = 'font-semibold text-slate-500 dark:text-slate-400 text-[11px]';
                if (lCount) lCount.textContent = `${lDone}/${bank.listening} câu`;
                if (lDetail) lDetail.textContent = `Đã hoàn thành ${lDone} câu`;
                listenProgWidth = Math.min(100, Math.max(2, Math.round((lDone / Math.max(1, bank.listening)) * 100 * 5)));
            } else if (diag && diag.listening) {
                const diagPct = Math.round((diag.listening / 495) * 100);
                if (lPct) { lPct.textContent = `${diagPct}%`; lPct.className = 'font-bold text-teal-700 dark:text-teal-300'; }
                if (lCount) lCount.textContent = `${diag.listening}/495 điểm ETS`;
                if (lDetail) lDetail.textContent = `Năng lực dự báo: ${diag.listening} điểm Listening`;
                listenProgWidth = diagPct;
            } else {
                if (lPct) { lPct.textContent = '0%'; lPct.className = 'font-bold text-slate-500 dark:text-slate-400'; }
                if (lCount) lCount.textContent = `0/${bank.listening} câu`;
                if (lDetail) lDetail.textContent = 'Chưa làm bài kiểm tra nào';
                listenProgWidth = 0;
            }
            if (lProg) lProg.style.width = `${listenProgWidth}%`;

            // 2. Luyện Đọc (Reading)
            const rProg = document.getElementById('skillAccuracyReadProgress');
            const rPct = document.getElementById('skillAccuracyReadPct');
            const rCount = document.getElementById('skillAccuracyReadCount');
            const rDetail = document.getElementById('skillAccuracyReadDetail');
            let readProgWidth = 0;
            if (state.readTotalAnswers && state.readTotalAnswers > 0) {
                const correct = state.readCorrectAnswers || 0;
                const total = state.readTotalAnswers;
                const accPct = Math.min(100, Math.max(0, Math.round((correct / total) * 100)));
                if (rPct) { rPct.textContent = `${accPct}%`; rPct.className = 'font-bold text-emerald-700 dark:text-emerald-300'; }
                if (rCount) rCount.textContent = `${total}/${bank.reading} câu`;
                if (rDetail) rDetail.textContent = `Đã làm ${total} câu · Đúng ${correct}/${total} câu`;
                readProgWidth = Math.min(100, Math.max(2, Math.round((total / Math.max(1, bank.reading)) * 100 * 5)));
            } else if (rDone > 0) {
                if (rPct) rPct.textContent = 'Chưa đủ dữ liệu';
                if (rPct) rPct.className = 'font-semibold text-slate-500 dark:text-slate-400 text-[11px]';
                if (rCount) rCount.textContent = `${rDone}/${bank.reading} câu`;
                if (rDetail) rDetail.textContent = `Đã hoàn thành ${rDone} câu`;
                readProgWidth = Math.min(100, Math.max(2, Math.round((rDone / Math.max(1, bank.reading)) * 100 * 5)));
            } else if (diag && diag.reading) {
                const diagPct = Math.round((diag.reading / 495) * 100);
                if (rPct) { rPct.textContent = `${diagPct}%`; rPct.className = 'font-bold text-emerald-700 dark:text-emerald-300'; }
                if (rCount) rCount.textContent = `${diag.reading}/495 điểm ETS`;
                if (rDetail) rDetail.textContent = `Năng lực dự báo: ${diag.reading} điểm Reading`;
                readProgWidth = diagPct;
            } else {
                if (rPct) { rPct.textContent = '0%'; rPct.className = 'font-bold text-slate-500 dark:text-slate-400'; }
                if (rCount) rCount.textContent = `0/${bank.reading} câu`;
                if (rDetail) rDetail.textContent = 'Chưa làm bài kiểm tra nào';
                readProgWidth = 0;
            }
            if (rProg) rProg.style.width = `${readProgWidth}%`;

            // 3. Ngữ pháp trọng tâm (Grammar)
            const gProg = document.getElementById('skillAccuracyGrammarProgress');
            const gPct = document.getElementById('skillAccuracyGrammarPct');
            const gCount = document.getElementById('skillAccuracyGrammarCount');
            const gDetail = document.getElementById('skillAccuracyGrammarDetail');
            let grammarProgWidth = 0;
            if (gAnswered > 0 && (state.grammarTotalAnswers || gCorrect > 0)) {
                const safeCorrect = Math.min(gCorrect, gAnswered);
                const accPct = Math.min(100, Math.max(0, Math.round((safeCorrect / gAnswered) * 100)));
                if (gPct) { gPct.textContent = `${accPct}%`; gPct.className = 'font-bold text-purple-700 dark:text-purple-300'; }
                if (gCount) gCount.textContent = `${gAnswered}/${bank.grammar} câu`;
                if (gDetail) gDetail.textContent = `Đã làm ${gAnswered} câu · Đúng ${safeCorrect}/${gAnswered} câu`;
                grammarProgWidth = Math.min(100, Math.max(2, Math.round((gAnswered / Math.max(1, bank.grammar)) * 100 * 5)));
            } else if ((state.grammarDone || 0) > 0) {
                if (gPct) gPct.textContent = 'Chưa đủ dữ liệu';
                if (gPct) gPct.className = 'font-semibold text-slate-500 dark:text-slate-400 text-[11px]';
                if (gCount) gCount.textContent = `${state.grammarDone}/${bank.grammar} câu`;
                if (gDetail) gDetail.textContent = `Đã làm ${state.grammarDone} câu`;
                grammarProgWidth = Math.min(100, Math.max(2, Math.round((state.grammarDone / Math.max(1, bank.grammar)) * 100 * 5)));
            } else if (diag && diag.reading) {
                const estPct = Math.round((diag.reading / 495) * 100);
                if (gPct) { gPct.textContent = `${estPct}%`; gPct.className = 'font-bold text-purple-700 dark:text-purple-300'; }
                if (gCount) gCount.textContent = 'Dự báo năng lực';
                if (gDetail) gDetail.textContent = `Ước lượng qua kỹ năng Đọc: ${estPct}%`;
                grammarProgWidth = estPct;
            } else {
                if (gPct) { gPct.textContent = '0%'; gPct.className = 'font-bold text-slate-500 dark:text-slate-400'; }
                if (gCount) gCount.textContent = `0/${bank.grammar} câu`;
                if (gDetail) gDetail.textContent = 'Chưa làm câu ngữ pháp nào';
                grammarProgWidth = 0;
            }
            if (gProg) gProg.style.width = `${grammarProgWidth}%`;

            // 4. Kho Từ vựng cốt lõi (Vocabulary)
            const vProg = document.getElementById('skillAccuracyVocabProgress');
            const vPct = document.getElementById('skillAccuracyVocabPct');
            const vCount = document.getElementById('skillAccuracyVocabCount');
            const vDetail = document.getElementById('skillAccuracyVocabDetail');
            let vocabProgWidth = 0;
            if (vAnswered > 0 && state.vocabTotalAnswers) {
                const safeVCorrect = Math.min(vCorrect, vAnswered);
                const accPct = Math.min(100, Math.max(0, Math.round((safeVCorrect / vAnswered) * 100)));
                if (vPct) { vPct.textContent = `${accPct}%`; vPct.className = 'font-bold text-amber-700 dark:text-amber-300'; }
                if (vCount) vCount.textContent = `${vLearned}/${bank.vocab} từ`;
                if (vDetail) vDetail.textContent = `Đã học ${vLearned} từ · Độ nhớ ${accPct}%`;
                vocabProgWidth = Math.min(100, Math.max(2, Math.round((vLearned / Math.max(1, bank.vocab)) * 100 * 5)));
            } else if (vLearned > 0) {
                if (vPct) vPct.textContent = 'Chưa đủ dữ liệu';
                if (vPct) vPct.className = 'font-semibold text-slate-500 dark:text-slate-400 text-[11px]';
                if (vCount) vCount.textContent = `${vLearned}/${bank.vocab} từ`;
                if (vDetail) vDetail.textContent = `Đã thuộc ${vLearned} từ vựng cốt lõi`;
                vocabProgWidth = Math.min(100, Math.max(2, Math.round((vLearned / Math.max(1, bank.vocab)) * 100 * 5)));
            } else {
                if (vPct) { vPct.textContent = '0%'; vPct.className = 'font-bold text-slate-500 dark:text-slate-400'; }
                if (vCount) vCount.textContent = `0/${bank.vocab} từ`;
                if (vDetail) vDetail.textContent = 'Chưa học từ vựng nào';
                vocabProgWidth = 0;
            }
            if (vProg) vProg.style.width = `${vocabProgWidth}%`;

            if (window.EtsAdaptiveScorer && typeof window.EtsAdaptiveScorer.renderDashboardWidget === 'function') {
                window.EtsAdaptiveScorer.renderDashboardWidget();
            }

            if (typeof updateDashboardStudioHero === 'function') {
                updateDashboardStudioHero();
            }

            if (window.DailyTaskManager && typeof window.DailyTaskManager.render === 'function') {
                window.DailyTaskManager.render();
            }
            if (typeof updateMockTestBannerStats === 'function') {
                updateMockTestBannerStats();
            }
            if (typeof checkAndResumeActiveExamSession === 'function') {
                setTimeout(checkAndResumeActiveExamSession, 600);
            }
        }

        // Target Modal Handlers (Hỗ trợ cả Khách và Tài khoản đăng nhập)
        function openTargetModal() {
            const inputScore = document.getElementById('inputTargetScore');
            const inputDate = document.getElementById('inputTargetDate');
            if (currentUserAccount) {
                if (inputScore) inputScore.value = currentUserAccount.targetScore || '600';
                if (inputDate) inputDate.value = currentUserAccount.examDate || '';
            } else {
                let guestTarget = null;
                try {
                    const rawTarget = localStorage.getItem('toeic_guest_target');
                    if (rawTarget) guestTarget = JSON.parse(rawTarget);
                } catch (e) {}
                if (inputScore) inputScore.value = (guestTarget && guestTarget.targetScore) || '600';
                if (inputDate) inputDate.value = (guestTarget && guestTarget.examDate) || '';
            }

            const m = document.getElementById('targetModal');
            if (m) {
                m.classList.remove('hidden');
                m.classList.add('flex');
            }
        }

        function saveTargetSettings() {
            const scoreInput = document.getElementById('inputTargetScore');
            const dateInput = document.getElementById('inputTargetDate');
            const score = (scoreInput && scoreInput.value) ? scoreInput.value.trim() : '600';
            const date = (dateInput && dateInput.value) ? dateInput.value.trim() : '';

            // 1. Cập nhật thẻ mục tiêu trên Sảnh hôm nay
            const scoreEl = document.getElementById('memberTargetScore');
            if (scoreEl) scoreEl.textContent = score || 'Chưa đặt';
            const dateEl = document.getElementById('memberExamDate');
            if (dateEl) dateEl.textContent = date ? `Thi: ${date}` : 'Bấm để thiết lập ngày thi';

            // 2. Cập nhật các trường phụ trong trang cài đặt
            const profTarget = document.getElementById('profileTargetScoreInput');
            const profDate = document.getElementById('profileExamDateInput');
            if (profTarget) profTarget.value = score;
            if (profDate) profDate.value = date;

            const oldScore = document.getElementById('targetScoreVal');
            if (oldScore) oldScore.textContent = score;
            const oldDate = document.getElementById('targetDateVal');
            if (oldDate) oldDate.textContent = date ? `Thi: ${date}` : 'Chưa đặt';

            // 3. Cập nhật tài khoản hoặc lưu cục bộ cho Khách
            if (currentUserAccount) {
                currentUserAccount.targetScore = score;
                currentUserAccount.examDate = date;
                syncCurrentAccountState();

                fetch('/api/user/update-target', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    credentials: 'include',
                    body: JSON.stringify({ targetScore: score, examDate: date, userId: currentUserAccount.id })
                }).catch(err => console.warn('Lỗi lưu mục tiêu lên máy chủ:', err));
            } else {
                try {
                    localStorage.setItem('toeic_guest_target', JSON.stringify({ targetScore: score, examDate: date }));
                } catch (e) {}
            }

            const m = document.getElementById('targetModal');
            if (m) {
                m.classList.add('hidden');
                m.classList.remove('flex');
            }
            if (typeof window.updateDashboardStudioHero === 'function') {
                window.updateDashboardStudioHero();
            }
            showToast('🎯 Đã lưu mục tiêu điểm số và ngày thi!');
        }
