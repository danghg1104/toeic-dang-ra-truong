(function () {
    'use strict';

    const SESSION_SIZE = 10;
    let sessionCards = [];
    let currentDeckName = '';
    let currentIdx = 0;
    let isFlipped = false;
    let results = []; // 'easy' | 'hard' | 'again'
    let touchStartX = 0;
    let touchStartY = 0;

    function esc(s) {
        return String(s || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function pickRecommendedDeck(excludeName) {
        const db = window.vocabDecksDatabase || {};
        const allNames = Object.keys(db).filter(k => Array.isArray(db[k]) && db[k].length >= 5);
        if (!allNames.length) return '';

        if (!excludeName) {
            try {
                const rm = window.PersonalizedRoadmapEngine;
                if (rm && typeof rm.getActiveTrack === 'function') {
                    const track = rm.getActiveTrack();
                    if (track === 'thpt' && Array.isArray(rm.thptStages)) {
                        const states = typeof rm.getThptStepStates === 'function' ? rm.getThptStepStates() : {};
                        for (const st of rm.thptStages) {
                            const cur = st.steps.find(s => states[s.id]?.status === 'current' && Array.isArray(s.decks) && s.decks.length);
                            if (cur && db[cur.decks[0]]) return cur.decks[0];
                        }
                    } else if (track === 'cefr' && Array.isArray(rm.cefrStages)) {
                        const states = typeof rm.getCefrStepStates === 'function' ? rm.getCefrStepStates() : {};
                        for (const st of rm.cefrStages) {
                            const cur = st.steps.find(s => states[s.id]?.status === 'current' && Array.isArray(s.decks) && s.decks.length);
                            if (cur && db[cur.decks[0]]) return cur.decks[0];
                        }
                    } else if (Array.isArray(rm.roadmapStages)) {
                        const states = typeof rm.calculateNodeStates === 'function' ? rm.calculateNodeStates().nodeStates : {};
                        for (const st of rm.roadmapStages) {
                            const cur = st.nodes.find(n => states[n.id]?.status === 'current' && Array.isArray(n.decks) && n.decks.length);
                            if (cur && db[cur.decks[0]]) return cur.decks[0];
                        }
                    }
                }
            } catch (e) {}
            if (db['A1 · Family, Friends & People']) return 'A1 · Family, Friends & People';
            return allNames[0];
        }

        const pool = allNames.filter(n => n !== excludeName);
        return pool[Math.floor(Math.random() * pool.length)] || allNames[0];
    }

    function startSession(deckName) {
        const db = window.vocabDecksDatabase || {};
        const name = (deckName && db[deckName] && db[deckName].length) ? deckName : pickRecommendedDeck('');
        if (!name || !db[name]) return;
        currentDeckName = name;
        const pool = [...db[name]].sort(() => Math.random() - 0.5);
        sessionCards = pool.slice(0, Math.min(SESSION_SIZE, pool.length));
        currentIdx = 0;
        isFlipped = false;
        results = new Array(sessionCards.length).fill(null);
        render();
    }

    function speakWord(text, e) {
        if (e && e.stopPropagation) e.stopPropagation();
        if (!text || !('speechSynthesis' in window)) return;
        try {
            window.speechSynthesis.cancel();
            const u = new SpeechSynthesisUtterance(text);
            u.lang = 'en-US';
            u.rate = 0.92;
            window.speechSynthesis.speak(u);
        } catch (err) {}
    }

    function flipCard() {
        if (!sessionCards.length || currentIdx >= sessionCards.length) return;
        isFlipped = !isFlipped;
        render();
    }

    function rateCard(rating) {
        if (!sessionCards.length || currentIdx >= sessionCards.length) return;
        const card = sessionCards[currentIdx];
        results[currentIdx] = rating;

        // Flash subtle feedback on the card
        const cardEl = document.getElementById('vocabInstantCardSurface');
        if (cardEl) {
            cardEl.classList.add(rating === 'easy' ? 'is-flash-ok' : 'is-flash-retry');
        }

        // Sync mastery if mastered
        if (rating === 'easy' && card && card.word && window.VocabularyEngine && typeof window.VocabularyEngine.markWordLearned === 'function') {
            try { window.VocabularyEngine.markWordLearned(currentDeckName, card.word); } catch (e) {}
        }

        setTimeout(() => {
            currentIdx++;
            isFlipped = false;
            render();
        }, 160);
    }

    function render() {
        const wrap = document.getElementById('vocabInstantCardWrap');
        if (!wrap) return;
        if (!sessionCards.length) {
            wrap.innerHTML = '';
            return;
        }

        const dotsHtml = results.map((r, i) => {
            const cls = r === 'easy' ? 'is-done' : r ? 'is-retry' : i === currentIdx ? 'is-now' : '';
            return `<span class="vis-dot ${cls}" aria-hidden="true"></span>`;
        }).join('');

        if (currentIdx >= sessionCards.length) {
            const knownCount = results.filter(r => r === 'easy').length;
            wrap.innerHTML = `
                <div class="vis-shell">
                    <div class="vis-top">
                        <span class="vis-deck-pill">${esc(currentDeckName)}</span>
                        <div class="vis-dots" aria-label="Tiến độ phiên học">${dotsHtml}</div>
                    </div>
                    <div class="vis-complete">
                        <div class="vis-seal" aria-hidden="true">ĐẠT<br>10 TỪ</div>
                        <h2 class="vis-complete-title">Đã nạp xong ${sessionCards.length} từ hôm nay</h2>
                        <p class="vis-complete-sub">Thuộc chắc ${knownCount}/${sessionCards.length} từ · Mỗi ngày một chút, nước chảy đá mòn.</p>
                        <div class="vis-complete-actions">
                            <button type="button" onclick="window.VocabInstantStudio.restartSame()" class="vis-btn-ghost">Ôn lại 10 từ này</button>
                            <button type="button" onclick="window.VocabInstantStudio.nextDeck()" class="vis-btn-primary">Học tiếp 10 từ mới →</button>
                        </div>
                    </div>
                </div>
            `;
            return;
        }

        const card = sessionCards[currentIdx];
        const exampleHtml = card.example ? esc(card.example) : '';

        wrap.innerHTML = `
            <div class="vis-shell">
                <div class="vis-top">
                    <div class="vis-top-left">
                        <span class="vis-deck-pill">${esc(currentDeckName)}</span>
                        <span class="vis-counter">${currentIdx + 1}/${sessionCards.length}</span>
                    </div>
                    <div class="vis-top-right">
                        <div class="vis-dots" aria-label="Tiến độ phiên">${dotsHtml}</div>
                        <button type="button" onclick="window.VocabInstantStudio.nextDeck()" class="vis-switch-btn" title="Đổi bộ từ khác">Đổi bộ ↻</button>
                    </div>
                </div>

                <div id="vocabInstantCardSurface" class="vis-card ${isFlipped ? 'is-flipped' : ''}" role="button" tabindex="0" aria-label="Chạm để lật thẻ từ vựng">
                    ${!isFlipped ? `
                        <div class="vis-face vis-face--front">
                            <div class="vis-word-row">
                                <span class="vis-word">${esc(card.word)}</span>
                                <button type="button" class="vis-audio-btn" onclick="window.VocabInstantStudio.speak(event)" aria-label="Nghe phát âm">
                                    <i class="fa-solid fa-volume-high"></i>
                                </button>
                            </div>
                            ${card.phonetic ? `<div class="vis-ipa">${esc(card.phonetic)}</div>` : ''}
                            ${exampleHtml ? `<p class="vis-context">"${exampleHtml}"</p>` : ''}
                            <div class="vis-hint">Chạm vào thẻ hoặc bấm <kbd>Space</kbd> để xem nghĩa</div>
                        </div>
                    ` : `
                        <div class="vis-face vis-face--back">
                            <div class="vis-back-head">
                                <span class="vis-back-word">${esc(card.word)}</span>
                                ${card.phonetic ? `<span class="vis-ipa-sm">${esc(card.phonetic)}</span>` : ''}
                                <button type="button" class="vis-audio-btn vis-audio-btn--sm" onclick="window.VocabInstantStudio.speak(event)" aria-label="Nghe phát âm">
                                    <i class="fa-solid fa-volume-high"></i>
                                </button>
                            </div>
                            <div class="vis-meaning">${esc(card.meaning)}</div>
                            ${card.collocation ? `<div class="vis-colloc">Cụm hay gặp: <strong>${esc(card.collocation)}</strong></div>` : ''}
                            ${card.example ? `
                                <div class="vis-example-box">
                                    <p class="vis-ex-en">${esc(card.example)}</p>
                                    ${card.exampleVi ? `<p class="vis-ex-vi">${esc(card.exampleVi)}</p>` : ''}
                                </div>
                            ` : ''}
                            ${card.tip ? `<p class="vis-tip">💡 ${esc(card.tip)}</p>` : ''}
                        </div>
                    `}
                </div>

                <div class="vis-actions">
                    <button type="button" onclick="window.VocabInstantStudio.rate('again')" class="vis-rate-btn vis-rate-btn--again">
                        <span>Chưa nhớ</span><kbd class="hidden sm:inline">1</kbd>
                    </button>
                    <button type="button" onclick="window.VocabInstantStudio.rate('hard')" class="vis-rate-btn vis-rate-btn--hard">
                        <span>Hơi quên</span><kbd class="hidden sm:inline">2</kbd>
                    </button>
                    <button type="button" onclick="window.VocabInstantStudio.rate('easy')" class="vis-rate-btn vis-rate-btn--easy">
                        <span>Đã thuộc ✓</span><kbd class="hidden sm:inline">3</kbd>
                    </button>
                </div>
            </div>
        `;

        const surface = document.getElementById('vocabInstantCardSurface');
        if (surface) {
            surface.addEventListener('click', (e) => {
                if (e.target.closest('button')) return;
                flipCard();
            });
            surface.addEventListener('touchstart', (e) => {
                if (!e.touches || !e.touches[0]) return;
                touchStartX = e.touches[0].clientX;
                touchStartY = e.touches[0].clientY;
            }, { passive: true });
            surface.addEventListener('touchend', (e) => {
                if (!e.changedTouches || !e.changedTouches[0]) return;
                const dx = e.changedTouches[0].clientX - touchStartX;
                const dy = e.changedTouches[0].clientY - touchStartY;
                if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
                    rateCard(dx > 0 ? 'easy' : 'again');
                }
            }, { passive: true });
        }
    }

    document.addEventListener('keydown', (e) => {
        const view = document.getElementById('view-tu-vung');
        if (!view || view.classList.contains('hidden')) return;
        const tag = (document.activeElement?.tagName || '').toUpperCase();
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
        if (document.querySelector('#proverbVaultModal:not(.hidden), #vocabFlashcardModal:not(.hidden), dialog[open]')) return;

        if (e.code === 'Space') {
            e.preventDefault();
            flipCard();
        } else if (e.key === '1' || e.key === 'ArrowLeft') {
            rateCard('again');
        } else if (e.key === '2' || e.key === 'ArrowDown') {
            rateCard('hard');
        } else if (e.key === '3' || e.key === 'ArrowRight') {
            rateCard('easy');
        }
    });

    window.VocabInstantStudio = {
        init() {
            if (!sessionCards.length) startSession('');
            else render();
        },
        speak(e) {
            const card = sessionCards[currentIdx];
            if (card) speakWord(card.word, e);
        },
        flip: flipCard,
        rate: rateCard,
        restartSame() {
            startSession(currentDeckName);
        },
        nextDeck() {
            startSession(pickRecommendedDeck(currentDeckName));
        }
    };

    // Initialized lazily by runTabInitializers('tu-vung') once the vocabulary partial mounts.
})();
