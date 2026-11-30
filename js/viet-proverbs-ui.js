(function () {
    'use strict';

    const PROVERB_URL = '/data/ca_dao_tuc_ngu_vi_en.json';
    let proverbsCache = null;
    let currentProverb = null;

    function getTodaySeed() {
        const d = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Ho_Chi_Minh' }).format(new Date());
        let hash = 0;
        for (let i = 0; i < d.length; i++) {
            hash = ((hash << 5) - hash) + d.charCodeAt(i);
            hash |= 0;
        }
        return Math.abs(hash);
    }

    async function loadProverbs() {
        if (Array.isArray(proverbsCache) && proverbsCache.length > 0) return proverbsCache;
        const res = await fetch(PROVERB_URL, { cache: 'no-cache' });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const data = await res.json();
        proverbsCache = Array.isArray(data) ? data : [];
        return proverbsCache;
    }

    function formatMultilineHtml(text) {
        return String(text || '')
            .split(/\s*\/\s*/)
            .map(part => escapeHtml(part.trim()))
            .filter(Boolean)
            .join('<br>');
    }

    function renderProverb(item) {
        if (!item) return;
        currentProverb = item;
        const viEl = document.getElementById('dailyProverbVi');
        const enEl = document.getElementById('dailyProverbEn');
        const typeEl = document.getElementById('dailyProverbType');
        const meaningEl = document.getElementById('dailyProverbMeaning');
        const meaningWrap = document.getElementById('dailyProverbMeaningWrap');

        if (viEl) viEl.innerHTML = formatMultilineHtml(item.vi);
        if (enEl) enEl.innerHTML = formatMultilineHtml(item.en);
        if (typeEl) {
            typeEl.textContent = item.type === 'ca dao' ? 'Ca dao Việt Nam' : 'Tục ngữ Việt Nam';
        }
        if (meaningEl) meaningEl.textContent = item.meaning_vi || '';
        if (meaningWrap) meaningWrap.classList.add('hidden');
    }

    async function initDailyProverb() {
        try {
            const list = await loadProverbs();
            if (!list.length) return;
            const idx = getTodaySeed() % list.length;
            renderProverb(list[idx]);
            const vaultBtnLabel = document.getElementById('dailyProverbVaultCountLabel');
            if (vaultBtnLabel) vaultBtnLabel.textContent = `Kho ${list.length.toLocaleString('vi-VN')} câu`;
        } catch (err) {
            console.warn('[VietProverbs] Load failed:', err && err.message);
        }
    }

    window.nextDailyProverb = async function () {
        try {
            const list = await loadProverbs();
            if (!list.length) return;
            let idx = Math.floor(Math.random() * list.length);
            if (currentProverb && list.length > 1 && list[idx].id === currentProverb.id) {
                idx = (idx + 1) % list.length;
            }
            renderProverb(list[idx]);
        } catch (e) {}
    };

    window.toggleDailyProverbMeaning = function () {
        const wrap = document.getElementById('dailyProverbMeaningWrap');
        if (wrap) wrap.classList.toggle('hidden');
    };

    window.speakDailyProverbEn = function () {
        if (!currentProverb || !currentProverb.en || !('speechSynthesis' in window)) return;
        try {
            window.speechSynthesis.cancel();
            const u = new SpeechSynthesisUtterance(currentProverb.en.replace(/\s*\/\s*/g, '. '));
            u.lang = 'en-US';
            u.rate = 0.94;
            window.speechSynthesis.speak(u);
        } catch (e) {}
    };

    window.openProverbVaultModal = async function () {
        const modal = document.getElementById('proverbVaultModal');
        const listEl = document.getElementById('proverbVaultList');
        const countEl = document.getElementById('proverbVaultCount');
        const searchEl = document.getElementById('proverbVaultSearch');
        if (!modal || !listEl) return;

        modal.classList.remove('hidden');
        document.body.classList.add('overflow-hidden');

        try {
            const list = await loadProverbs();
            if (countEl) countEl.textContent = `${list.length.toLocaleString('vi-VN')} câu`;

            const renderFiltered = (q) => {
                const kw = (q || '').trim().toLowerCase();
                const filtered = kw
                    ? list.filter(x =>
                        (x.vi && x.vi.toLowerCase().includes(kw)) ||
                        (x.en && x.en.toLowerCase().includes(kw)) ||
                        (x.meaning_vi && x.meaning_vi.toLowerCase().includes(kw))
                    )
                    : list;
                const slice = filtered.slice(0, 60);
                if (countEl) {
                    countEl.textContent = kw
                        ? `${filtered.length.toLocaleString('vi-VN')} kết quả`
                        : `${list.length.toLocaleString('vi-VN')} câu (hiện 60 câu đầu — gõ để tìm)`;
                }
                if (!slice.length) {
                    listEl.innerHTML = '<div class="py-10 text-center text-sm text-slate-500 dark:text-slate-400">Không tìm thấy câu phù hợp.</div>';
                    return;
                }
                listEl.innerHTML = slice.map(item => `
                    <div class="p-4 rounded-xl border border-[#E6DAC3] dark:border-slate-700/80 bg-[#FBF7EE]/70 dark:bg-slate-800/50 space-y-1.5">
                        <div class="flex items-center justify-between gap-2">
                            <span class="text-[11px] font-bold uppercase tracking-wide text-[#9A6B21] dark:text-amber-400">${item.type === 'ca dao' ? 'Ca dao' : 'Tục ngữ'}</span>
                            <button type="button" data-proverb-speak="${encodeURIComponent(item.en)}" class="text-xs font-semibold text-[#1F4E68] dark:text-sky-300 hover:underline cursor-pointer">
                                <i class="fa-solid fa-volume-high mr-1"></i>Nghe
                            </button>
                        </div>
                        <p class="text-[15px] font-bold text-[#1E242B] dark:text-slate-100 leading-snug">${formatMultilineHtml(item.vi)}</p>
                        <p class="text-[13.5px] font-medium text-[#1F4E68] dark:text-sky-200 leading-snug">${formatMultilineHtml(item.en)}</p>
                        ${item.meaning_vi ? `<p class="text-xs text-slate-500 dark:text-slate-400 pt-0.5">${escapeHtml(item.meaning_vi)}</p>` : ''}
                    </div>
                `).join('');
            };

            renderFiltered(searchEl ? searchEl.value : '');
            if (searchEl && !searchEl.dataset.bound) {
                searchEl.dataset.bound = '1';
                searchEl.addEventListener('input', () => renderFiltered(searchEl.value));
            }
            if (!listEl.dataset.bound) {
                listEl.dataset.bound = '1';
                listEl.addEventListener('click', (e) => {
                    const btn = e.target.closest('[data-proverb-speak]');
                    if (!btn || !('speechSynthesis' in window)) return;
                    const text = decodeURIComponent(btn.getAttribute('data-proverb-speak') || '');
                    if (!text) return;
                    window.speechSynthesis.cancel();
                    const u = new SpeechSynthesisUtterance(text.replace(/\s*\/\s*/g, '. '));
                    u.lang = 'en-US';
                    u.rate = 0.94;
                    window.speechSynthesis.speak(u);
                });
            }
        } catch (err) {
            listEl.innerHTML = '<div class="py-8 text-center text-sm text-rose-600">Không tải được kho ca dao tục ngữ.</div>';
        }
    };

    let quizMode = false;
    let activeQuiz = null;
    const STOP_WORDS = new Set(['the','and','for','with','that','this','from','have','will','your','they','them','their','into','when','what','where','which','who','how','not','but','are','was','were','been','being','has','had','does','did','can','could','should','would','may','might','must','than','then','only','even','also','just','very','much','more','most','some','any','each','every','one','two','all','our','its','his','her','you','she','him']);

    function buildProverbQuiz(list) {
        const candidates = list.filter(x => x.en && x.en.length >= 18 && x.en.length <= 130);
        if (candidates.length < 10) return null;
        for (let tries = 0; tries < 20; tries++) {
            const item = candidates[Math.floor(Math.random() * candidates.length)];
            const tokens = item.en.match(/[A-Za-z]{4,}/g) || [];
            const keywords = tokens.filter(w => !STOP_WORDS.has(w.toLowerCase()));
            if (!keywords.length) continue;
            const target = keywords[Math.floor(Math.random() * keywords.length)];
            const distractors = new Set();
            let guard = 0;
            while (distractors.size < 3 && guard < 80) {
                guard++;
                const other = candidates[Math.floor(Math.random() * candidates.length)];
                const oTokens = (other.en.match(/[A-Za-z]{4,}/g) || []).filter(w => !STOP_WORDS.has(w.toLowerCase()) && w.toLowerCase() !== target.toLowerCase());
                if (oTokens.length) distractors.add(oTokens[Math.floor(Math.random() * oTokens.length)].toLowerCase());
            }
            if (distractors.size < 3) continue;
            const choices = [target.toLowerCase(), ...Array.from(distractors)].sort(() => Math.random() - 0.5);
            const maskedEn = item.en.replace(new RegExp('\\b' + target.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b'), '_____');
            return { item, answer: target.toLowerCase(), choices, maskedEn, answered: false };
        }
        return null;
    }

    function renderProverbQuiz() {
        const area = document.getElementById('proverbVaultQuizArea');
        if (!area || !activeQuiz) return;
        const { item, maskedEn, choices } = activeQuiz;
        area.innerHTML = `
            <div class="max-w-xl mx-auto space-y-5 py-2">
                <div class="rounded-2xl border border-[#DFC99B] dark:border-slate-700 bg-[#FBF4E1] dark:bg-slate-800/70 p-5 text-center space-y-2.5">
                    <span class="inline-block px-2.5 py-0.5 rounded-full bg-[#EFE6D2] dark:bg-slate-700 text-[#6E542B] dark:text-amber-300 text-[11px] font-bold">Đoán vui 1 phút · Không tính điểm</span>
                    <p style="font-family: 'Noto Serif', 'Times New Roman', serif;" class="text-xl sm:text-2xl font-medium text-[#1E242B] dark:text-amber-50 leading-snug">${formatMultilineHtml(item.vi)}</p>
                    <p id="proverbQuizEnText" class="text-sm sm:text-[15px] font-semibold text-[#1F4E68] dark:text-sky-200 leading-relaxed">${formatMultilineHtml(maskedEn)}</p>
                </div>
                <div id="proverbQuizChoices" class="grid grid-cols-2 gap-2.5">
                    ${choices.map((c, idx) => `
                        <button type="button" data-quiz-idx="${idx}" onclick="window.answerProverbQuiz(${idx})" class="px-4 py-3 rounded-xl border border-[#DFC99B] dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-[#1F4E68] text-sm font-bold text-[#1E242B] dark:text-slate-100 transition cursor-pointer">
                            ${escapeHtml(c)}
                        </button>
                    `).join('')}
                </div>
                <div id="proverbQuizFeedback" class="hidden rounded-xl border border-[#E6DAC3] dark:border-slate-700 bg-[#FBF7EE] dark:bg-slate-800/60 p-4 text-center space-y-2"></div>
            </div>
        `;
    }

    window.answerProverbQuiz = function (idx) {
        if (!activeQuiz || activeQuiz.answered) return;
        activeQuiz.answered = true;
        const chosen = activeQuiz.choices[idx];
        const isRight = chosen === activeQuiz.answer;
        const enText = document.getElementById('proverbQuizEnText');
        if (enText) enText.innerHTML = formatMultilineHtml(activeQuiz.item.en);
        document.querySelectorAll('#proverbQuizChoices button').forEach((btn, i) => {
            btn.disabled = true;
            const c = activeQuiz.choices[i];
            if (c === activeQuiz.answer) {
                btn.style.background = '#ECFDF5';
                btn.style.borderColor = '#10B981';
                btn.style.color = '#065F46';
            } else if (i === idx && !isRight) {
                btn.style.background = '#FEF2F2';
                btn.style.borderColor = '#EF4444';
                btn.style.color = '#991B1B';
            }
        });
        const fb = document.getElementById('proverbQuizFeedback');
        if (fb) {
            fb.classList.remove('hidden');
            fb.innerHTML = `
                <div class="text-sm font-extrabold ${isRight ? 'text-emerald-700 dark:text-emerald-400' : 'text-amber-700 dark:text-amber-300'}">${isRight ? '✓ Chính xác! Thấm chữ rồi đó' : `Đáp án là: "${escapeHtml(activeQuiz.answer)}"`}</div>
                ${activeQuiz.item.meaning_vi ? `<p class="text-xs text-slate-600 dark:text-slate-300">${escapeHtml(activeQuiz.item.meaning_vi)}</p>` : ''}
                <div class="pt-1">
                    <button type="button" onclick="window.nextProverbQuiz()" style="background:#1F4E68;color:#FFFFFF;" class="px-4 py-2 rounded-full text-xs font-bold cursor-pointer">Câu khác ↻</button>
                </div>
            `;
        }
    };

    window.nextProverbQuiz = async function () {
        const list = await loadProverbs();
        activeQuiz = buildProverbQuiz(list);
        renderProverbQuiz();
    };

    window.toggleProverbQuizMode = async function () {
        const searchWrap = document.getElementById('proverbVaultSearchWrap');
        const listEl = document.getElementById('proverbVaultList');
        const quizEl = document.getElementById('proverbVaultQuizArea');
        const toggleBtn = document.getElementById('proverbVaultQuizToggleBtn');
        if (!quizEl || !listEl) return;
        quizMode = !quizMode;
        if (quizMode) {
            if (searchWrap) searchWrap.classList.add('hidden');
            listEl.classList.add('hidden');
            quizEl.classList.remove('hidden');
            if (toggleBtn) toggleBtn.textContent = '← Về kho câu';
            await window.nextProverbQuiz();
        } else {
            if (searchWrap) searchWrap.classList.remove('hidden');
            listEl.classList.remove('hidden');
            quizEl.classList.add('hidden');
            if (toggleBtn) toggleBtn.textContent = 'Đoán vui 1 phút';
        }
    };

    window.closeProverbVaultModal = function () {
        const modal = document.getElementById('proverbVaultModal');
        if (modal) modal.classList.add('hidden');
        document.body.classList.remove('overflow-hidden');
        if (quizMode) {
            quizMode = false;
            const searchWrap = document.getElementById('proverbVaultSearchWrap');
            const listEl = document.getElementById('proverbVaultList');
            const quizEl = document.getElementById('proverbVaultQuizArea');
            const toggleBtn = document.getElementById('proverbVaultQuizToggleBtn');
            if (searchWrap) searchWrap.classList.remove('hidden');
            if (listEl) listEl.classList.remove('hidden');
            if (quizEl) quizEl.classList.add('hidden');
            if (toggleBtn) toggleBtn.textContent = 'Đoán vui 1 phút';
        }
    };

    window.closeMobileDockDrawer = function () {
        const d = document.getElementById('macDockMobileDrawer');
        if (d) d.classList.add('hidden');
    };

    window.toggleMobileDockDrawer = function (e) {
        if (e && e.stopPropagation) e.stopPropagation();
        const d = document.getElementById('macDockMobileDrawer');
        if (d) d.classList.toggle('hidden');
    };

    document.addEventListener('click', (e) => {
        const d = document.getElementById('macDockMobileDrawer');
        const btn = document.getElementById('macDockMobileMoreBtn');
        if (!d || d.classList.contains('hidden')) return;
        if (!d.contains(e.target) && (!btn || !btn.contains(e.target))) {
            d.classList.add('hidden');
        }
    });

    function escapeHtml(s) {
        return String(s || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initDailyProverb);
    } else {
        initDailyProverb();
    }
})();
