(function () {
    'use strict';

    const DAYS_KEY = 'vientu_study_days_v1';
    let notebookTab = 'vocab'; // 'vocab' | 'grammar' | 'idioms'

    function getStudyDaysStorageKey() {
        return (window.ScopedStorage && typeof window.ScopedStorage.getKey === 'function')
            ? window.ScopedStorage.getKey(DAYS_KEY)
            : DAYS_KEY;
    }

    function esc(s) {
        return String(s || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function todayIso() {
        try {
            return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Ho_Chi_Minh' }).format(new Date());
        } catch (e) {
            return new Date().toISOString().slice(0, 10);
        }
    }

    function recordTodayStudy() {
        try {
            const sk = getStudyDaysStorageKey();
            const set = new Set(JSON.parse(localStorage.getItem(sk) || '[]') || []);
            set.add(todayIso());
            localStorage.setItem(sk, JSON.stringify(Array.from(set).slice(-90)));
            return set;
        } catch (e) {
            return new Set([todayIso()]);
        }
    }

    function getScholarStats() {
        let name = 'Học viên VieNT-U';
        let pct = 0;
        let trackLabel = 'CEFR (A1 → C2)';
        try {
            const nameEl = document.getElementById('sanhMemberGreetingName');
            if (nameEl && nameEl.textContent.trim()) name = nameEl.textContent.trim();
            if (window.currentUserAccount && window.currentUserAccount.name) name = window.currentUserAccount.name;

            const rm = window.PersonalizedRoadmapEngine;
            if (rm && typeof rm.getActiveTrack === 'function') {
                const tr = rm.getActiveTrack();
                if (tr === 'hsk') {
                    trackLabel = 'Tiếng Trung HSK (0 → 9)';
                    const total = (rm.hskStages || []).reduce((s, st) => s + (st.steps ? st.steps.length : 0), 0) || 1;
                    const done = (rm.calculateHskUnlockState().doneSteps || []).length;
                    pct = Math.round((done / total) * 100);
                } else if (tr === 'thpt') {
                    trackLabel = 'Tốt nghiệp THPT (0.0 → 10.0)';
                    const total = (rm.thptStages || []).reduce((s, st) => s + (st.steps ? st.steps.length : 0), 0) || 1;
                    const done = (rm.calculateThptUnlockState().doneSteps || []).length;
                    pct = Math.round((done / total) * 100);
                } else if (tr === 'toeic') {
                    trackLabel = 'TOEIC Thực chiến (0 → 990)';
                    const total = (rm.roadmapStages || []).reduce((s, st) => s + (st.nodes ? st.nodes.length : 0), 0) || 1;
                    const done = Object.values(rm.calculateNodeStates().nodeStates || {}).filter(x => x && (x.status === 'completed' || x.status === 'exempted')).length;
                    pct = Math.round((done / total) * 100);
                } else {
                    const total = (rm.cefrStages || []).reduce((s, st) => s + (st.steps ? st.steps.length : 0), 0) || 1;
                    const done = (rm.calculateCefrUnlockState().doneSteps || []).length;
                    pct = Math.round((done / total) * 100);
                }
            }
        } catch (e) {}

        let masteredWords = 0;
        try {
            const vKey = (window.ScopedStorage && typeof window.ScopedStorage.getKey === 'function')
                ? window.ScopedStorage.getKey('vocab_mastered_words_v1')
                : 'vocab_mastered_words_v1';
            const list = JSON.parse(localStorage.getItem(vKey) || '[]');
            if (Array.isArray(list)) masteredWords = list.length;
        } catch (e) {}

        const tiers = [
            { min: 0,  max: 9,   short: 'KHỞI\nSỰ',     name: 'Khởi Sự' },
            { min: 10, max: 24,  short: 'TÚ\nTÀI',      name: 'Tú Tài' },
            { min: 25, max: 44,  short: 'CỬ\nNHÂN',     name: 'Cử Nhân' },
            { min: 45, max: 64,  short: 'TIẾN\nSĨ',     name: 'Tiến Sĩ' },
            { min: 65, max: 84,  short: 'BẢNG\nNHÃN',   name: 'Bảng Nhãn' },
            { min: 85, max: 100, short: 'TRẠNG\nNGUYÊN', name: 'Trạng Nguyên' }
        ];
        const tierIndex = Math.max(0, tiers.findIndex(t => pct >= t.min && pct <= t.max));
        return { name, pct, trackLabel, masteredWords, tiers, tierIndex, curTier: tiers[tierIndex] };
    }

    function renderProfileFolio() {
        const slot = document.getElementById('vietScholarFolioSlot');
        if (!slot) return;
        const stats = getScholarStats();
        const studyDays = recordTodayStudy();

        // Build 28-day bamboo-segment heatmap
        const cells = [];
        const now = new Date();
        for (let i = 27; i >= 0; i--) {
            const d = new Date(now.getTime() - i * 86400000);
            const iso = d.toISOString().slice(0, 10);
            const active = studyDays.has(iso) || i === 0;
            cells.push(`<span class="vsf-day-cell ${active ? 'is-on' : ''}" title="${iso}${active ? ' · Đã học' : ''}"></span>`);
        }

        const ladderHtml = stats.tiers.map((t, i) => `
            <span class="vsf-tier-pill ${i < stats.tierIndex ? 'is-done' : i === stats.tierIndex ? 'is-now' : ''}">
                ${i < stats.tierIndex ? '✓ ' : i === stats.tierIndex ? '● ' : ''}${t.name}
            </span>
        `).join('');

        slot.innerHTML = `
            <div class="vsf-card">
                <div class="vsf-head">
                    <div class="vsf-identity">
                        <div class="viet-seal-stamp" aria-hidden="true">${stats.curTier.short.replace('\n', '<br>')}</div>
                        <div class="min-w-0">
                            <div class="vsf-kicker">Tờ Sớ Học Bạ · Khoa Bảng VieNT-U</div>
                            <h2 class="vsf-name">${esc(stats.name)} — <span>${stats.curTier.name}</span></h2>
                            <p class="vsf-sub">${esc(stats.trackLabel)} · Tiến độ ${stats.pct}% · ${stats.masteredWords} từ đã thuộc</p>
                        </div>
                    </div>
                    <button type="button" id="btnDownloadVietCert" onclick="window.VietScholarFolio.downloadCertificate()" class="vsf-cert-btn">
                        <i class="fa-solid fa-award text-xs"></i>
                        <span>Tải Giấy Chứng Nhận (PNG)</span>
                    </button>
                </div>

                <div class="vsf-ladder">${ladderHtml}</div>

                <div class="vsf-heat-row">
                    <div class="vsf-heat-label">Nhịp học 28 ngày gần nhất (${studyDays.size} ngày ghi sổ)</div>
                    <div class="vsf-heat-grid" aria-label="Lịch học 28 ngày">${cells.join('')}</div>
                </div>
            </div>
        `;
    }

    function downloadCertificate() {
        const stats = getScholarStats();
        const canvas = document.createElement('canvas');
        canvas.width = 1200;
        canvas.height = 800;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Warm Giấy Dó background
        const grad = ctx.createLinearGradient(0, 0, 0, 800);
        grad.addColorStop(0, '#FCF8EE');
        grad.addColorStop(1, '#F3E8CE');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 1200, 800);

        // Double antique-gold frame
        ctx.strokeStyle = '#C9A45C';
        ctx.lineWidth = 4;
        ctx.strokeRect(36, 36, 1128, 728);
        ctx.lineWidth = 1.5;
        ctx.strokeRect(52, 52, 1096, 696);

        // Corner L accents
        ctx.strokeStyle = '#9A6B21';
        ctx.lineWidth = 2.5;
        [[68, 68, 1, 1], [1132, 68, -1, 1], [68, 732, 1, -1], [1132, 732, -1, -1]].forEach(([x, y, dx, dy]) => {
            ctx.beginPath();
            ctx.moveTo(x, y + dy * 28);
            ctx.lineTo(x, y);
            ctx.lineTo(x + dx * 28, y);
            ctx.stroke();
        });

        // Header
        ctx.textAlign = 'center';
        ctx.fillStyle = '#9A6B21';
        ctx.font = 'bold 20px Georgia, serif';
        ctx.fillText('VIENT-U · THƯ PHÒNG KHOA BẢNG ĐƯƠNG ĐẠI', 600, 130);

        ctx.fillStyle = '#1F4E68';
        ctx.font = 'bold 52px Georgia, serif';
        ctx.fillText('GIẤY CHỨNG NHẬN HỌC TẬP', 600, 215);

        ctx.fillStyle = '#7A6648';
        ctx.font = 'italic 22px Georgia, serif';
        ctx.fillText('Trân trọng ghi nhận sự bền bỉ và nỗ lực của học viên', 600, 285);

        // Learner Name
        ctx.fillStyle = '#1C1917';
        ctx.font = 'bold 56px Georgia, serif';
        ctx.fillText(stats.name, 600, 370);

        // Decorative divider
        ctx.strokeStyle = '#D9BC84';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(340, 405);
        ctx.lineTo(860, 405);
        ctx.stroke();

        // Rank & Metrics
        ctx.fillStyle = '#A83822';
        ctx.font = 'bold 30px Georgia, serif';
        ctx.fillText(`Danh hiệu hiện tại: ${stats.curTier.name.toUpperCase()} (Bậc ${stats.tierIndex + 1}/6)`, 600, 470);

        ctx.fillStyle = '#44403C';
        ctx.font = '22px sans-serif';
        ctx.fillText(`Hệ đào tạo: ${stats.trackLabel}  ·  Tiến độ: ${stats.pct}%  ·  Từ vựng thuộc: ${stats.masteredWords} từ`, 600, 525);

        // Footer date
        ctx.fillStyle = '#7A6648';
        ctx.font = '18px Georgia, serif';
        ctx.fillText(`Ngày cấp sổ: ${todayIso()}  ·  "Tích tiểu thành đại — Nước chảy đá mòn"`, 600, 675);

        // Cinnabar Red Stamp (Dấu Triện Đỏ Son)
        ctx.save();
        ctx.translate(970, 585);
        ctx.rotate(-0.09);
        ctx.strokeStyle = '#A83822';
        ctx.lineWidth = 5;
        ctx.strokeRect(-56, -56, 112, 112);
        ctx.lineWidth = 1.5;
        ctx.strokeRect(-47, -47, 94, 94);
        ctx.fillStyle = 'rgba(168, 56, 34, 0.08)';
        ctx.fillRect(-54, -54, 108, 108);
        ctx.fillStyle = '#A83822';
        ctx.font = 'bold 21px Georgia, serif';
        const lines = stats.curTier.short.split('\n');
        ctx.fillText(lines[0] || 'VIENT-U', 0, lines.length > 1 ? -8 : 8);
        if (lines[1]) ctx.fillText(lines[1], 0, 22);
        ctx.restore();

        const link = document.createElement('a');
        link.download = `VieNT-U-Chung-Nhan-${stats.curTier.name.replace(/\s+/g, '-')}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
        if (typeof window.showToast === 'function') {
            window.showToast('Đã xuất Giấy Chứng Nhận Đỗ Chặng (PNG).');
        }
    }

    function renderUnifiedNotebook() {
        const slot = document.getElementById('vietUnifiedNotebookSlot');
        if (!slot) return;

        let savedVocab = [];
        try {
            if (window.VocabularyEngine && window.VocabularyEngine.bookmarkedWordsMap) {
                savedVocab = Object.keys(window.VocabularyEngine.bookmarkedWordsMap).filter(k => window.VocabularyEngine.bookmarkedWordsMap[k]);
            }
            if (!savedVocab.length) {
                const vKey = (window.ScopedStorage && typeof window.ScopedStorage.getKey === 'function')
                    ? window.ScopedStorage.getKey('vocab_mastered_words_v1')
                    : 'vocab_mastered_words_v1';
                const mastered = JSON.parse(localStorage.getItem(vKey) || '[]');
                if (Array.isArray(mastered)) savedVocab = mastered.slice(-12);
            }
        } catch (e) {}

        let savedFormulas = [];
        try {
            if (window.GrammarEngine && typeof window.GrammarEngine.getSavedFormulaEntries === 'function') {
                savedFormulas = window.GrammarEngine.getSavedFormulaEntries();
            } else if (window.GrammarEngine && window.GrammarEngine.savedBookmarks && Array.isArray(window.GrammarEngine.savedBookmarks.formulas)) {
                savedFormulas = window.GrammarEngine.savedBookmarks.formulas
                    .map(f => typeof f === 'string' && !/^(gr|qf)_/.test(f) ? { id: f, slug: '', topicTitle: '', formula: f } : null)
                    .filter(Boolean);
            }
        } catch (e) {}

        const sampleIdioms = [
            { vi: 'Nhập gia tùy tục', en: 'When in Rome, do as the Romans do.' },
            { vi: 'Trời sập đã có đất đỡ', en: "We'll cross that bridge when we come to it." },
            { vi: 'Có công mài sắt, có ngày nên kim', en: "Rome wasn't built in a day." },
            { vi: 'Nước chảy đá mòn', en: 'Slow and steady wins the race.' }
        ];

        let bodyHtml = '';
        if (notebookTab === 'vocab') {
            bodyHtml = savedVocab.length
                ? `<div class="vsf-chip-list">${savedVocab.slice(0, 16).map(w => `<span class="vsf-saved-chip">${esc(w)}</span>`).join('')}</div>`
                : `<p class="vsf-empty">Trang giấy còn thơm mùi mực mới — hãy bấm lưu hoặc thuộc vài từ vựng đầu tiên nhé.</p>`;
        } else if (notebookTab === 'grammar') {
            bodyHtml = savedFormulas.length
                ? `<div class="vsf-chip-list">${savedFormulas.slice(0, 12).map(entry => `<button type="button" onclick="window.GrammarEngine && window.GrammarEngine.navigateToTheory && window.GrammarEngine.navigateToTheory('${esc(entry.slug)}')" class="vsf-saved-chip cursor-pointer" title="${esc(entry.topicTitle || 'Mở lý thuyết')}">${esc(entry.formula)}</button>`).join('')}</div>`
                : `<p class="vsf-empty">Chưa có công thức ngữ pháp nào được ghim — bấm biểu tượng dấu trang trong bài Lý thuyết để gom vào đây.</p>`;
        } else {
            bodyHtml = `<div class="vsf-idiom-grid">${sampleIdioms.map(it => `<div class="vsf-idiom-mini"><strong>${esc(it.vi)}</strong><span>${esc(it.en)}</span></div>`).join('')}</div>`;
        }

        slot.innerHTML = `
            <div class="vsf-notebook-bar">
                <div class="vsf-nb-top">
                    <div class="flex flex-wrap items-center gap-2">
                        <span class="vsf-nb-title">Tập Bút Ký Tổng Hợp</span>
                        <div class="vsf-nb-tabs">
                            <button type="button" onclick="window.VietScholarFolio.setNotebookTab('vocab')" class="vsf-nb-tab ${notebookTab === 'vocab' ? 'is-active' : ''}">Từ vựng (${savedVocab.length})</button>
                            <button type="button" onclick="window.VietScholarFolio.setNotebookTab('grammar')" class="vsf-nb-tab ${notebookTab === 'grammar' ? 'is-active' : ''}">Ngữ pháp (${savedFormulas.length})</button>
                            <button type="button" onclick="window.VietScholarFolio.setNotebookTab('idioms')" class="vsf-nb-tab ${notebookTab === 'idioms' ? 'is-active' : ''}">Idiom chọn lọc</button>
                        </div>
                    </div>
                    <button type="button" onclick="typeof switchTab === 'function' && switchTab('tu-vung')" class="vsf-quick-rev-btn">Ôn nhanh 5 phút →</button>
                </div>
                <div class="vsf-nb-body">${bodyHtml}</div>
            </div>
        `;
    }

    window.VietScholarFolio = {
        refresh() {
            renderProfileFolio();
            renderUnifiedNotebook();
        },
        downloadCertificate,
        setNotebookTab(tab) {
            notebookTab = tab || 'vocab';
            renderUnifiedNotebook();
        }
    };

    const boot = () => {
        recordTodayStudy();
        setTimeout(() => window.VietScholarFolio.refresh(), 350);
    };
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
    } else {
        boot();
    }
})();
