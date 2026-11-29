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

    window.closeProverbVaultModal = function () {
        const modal = document.getElementById('proverbVaultModal');
        if (modal) modal.classList.add('hidden');
        document.body.classList.remove('overflow-hidden');
    };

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
