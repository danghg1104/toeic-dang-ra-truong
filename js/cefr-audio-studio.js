/**
 * =========================================================================
 * CEFR AUDIO STUDIO & GLOBAL AUDIO LOCK (A1 - C2, 383+ TRACKS)
 * Extracted from js/app-core.bundle.js during Stage 4 modularization.
 * =========================================================================
 */

// SINGLE-AUDIO LOCK & GLOBAL FLOATING MINI-AUDIO DOCK (Alt+P, Alt+Arrows)
window._osActiveAudioDockState = window._osActiveAudioDockState || null;

window.pauseAllOtherAudio = function (activeEl) {
    try {
        document.querySelectorAll('audio').forEach(el => {
            if (el && el !== activeEl && !el.paused) {
                try { el.pause(); } catch (e) {}
            }
        });
        if (window.ToeicListeningWorkstation && window.ToeicListeningWorkstation.audio && window.ToeicListeningWorkstation.audio !== activeEl) {
            try { window.ToeicListeningWorkstation.pause(); } catch (e) {}
        }
        if (window.DailyDictationWorkstation && window.DailyDictationWorkstation.audioEl && window.DailyDictationWorkstation.audioEl !== activeEl) {
            try { window.DailyDictationWorkstation.audioEl.pause(); } catch (e) {}
        }
        const studioAudio = document.getElementById('cefrStudioAudio');
        if (studioAudio && studioAudio !== activeEl && !studioAudio.paused) {
            try { studioAudio.pause(); } catch (e) {}
        }
        if (window.AudioManager && typeof window.AudioManager.pauseLofi === 'function') {
            window.AudioManager.pauseLofi();
        }
        if (window.AudioService && typeof window.AudioService.stop === 'function') window.AudioService.stop();
    } catch (e) {}
};

window.syncOsAudioDock = function (meta) {
    if (meta && meta.audio) window._osActiveAudioDockState = meta;
};

window.toggleOsAudioDockPlay = function () {
    const st = window._osActiveAudioDockState;
    if (!st || !st.audio) return;
    if (typeof st.onToggle === 'function') {
        st.onToggle();
    } else if (st.audio.paused) {
        window.pauseAllOtherAudio(st.audio);
        st.audio.play().catch(() => {});
    } else {
        st.audio.pause();
    }
    window.syncOsAudioDock();
};

window.seekOsAudioDock = function (deltaSec) {
    const st = window._osActiveAudioDockState;
    if (!st || !st.audio || !Number.isFinite(st.audio.duration)) return;
    if (window.ToeicListeningWorkstation && window.ToeicListeningWorkstation.isOpen && window.ToeicListeningWorkstation.mode === 'exam') return;
    st.audio.currentTime = Math.max(0, Math.min(st.audio.duration, (st.audio.currentTime || 0) + deltaSec));
};

if (!window._osAudioGlobalKeysBound) {
    window._osAudioGlobalKeysBound = true;
    window.addEventListener('keydown', function (e) {
        if (!e.altKey) return;
        if (e.code === 'KeyP') {
            e.preventDefault();
            window.toggleOsAudioDockPlay();
        } else if (e.code === 'ArrowLeft') {
            e.preventDefault();
            window.seekOsAudioDock(-5);
        } else if (e.code === 'ArrowRight') {
            e.preventDefault();
            window.seekOsAudioDock(5);
        }
    });
}

// =========================================================================
// NATIVE CEFR AUDIO STUDIO (A1 - C2 VIA /api/cefr-packs)
// =========================================================================
const ellloLessons = [
    {
        key: 'fallback_a1_1',
        level: 'A1',
        category: 'Sinh hoạt hàng ngày',
        title: 'Morning Coffee & Commute',
        blurb: 'Hội thoại sáng đi làm chuẩn tốc độ A1.',
        keywords: ['usually', 'subway', 'office', 'morning'],
        clozeItems: [{ prompt: 'I wake up at ______ A.M.', answer: '6:30' }],
        transcript: [
            'Sarah: What time do you usually wake up, Mike?',
            'Mike: I wake up at 6:30 A.M. and take the subway to the office at 7:15.'
        ],
        quiz: [{ q: 'How does Mike go to his office?', options: ['A. By bus', 'B. By subway', 'C. On foot'], answer: 1 }]
    }
];

const cefrAudioState = {
    level: 'A1',
    packsByLevel: {},
    activeTrackIdx: 0,
    hideScript: false,
    speed: 1.0,
    clozeRevealed: false,
    revealedEvidence: false
};

async function openEllloModal(initialLevel = 'A1') {
    if (!window.currentUserAccount && typeof window.getCurrentUser === 'function') {
        try { window.currentUserAccount = window.getCurrentUser(); } catch (e) {}
    }
    const m = document.getElementById('ellloModal');
    if (!m) return;
    m.classList.remove('hidden');
    m.classList.add('flex');
    const lvl = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].includes(String(initialLevel).toUpperCase())
        ? String(initialLevel).toUpperCase()
        : 'A1';
    await selectCefrAudioLevel(lvl);
}

function closeEllloModal() {
    const m = document.getElementById('ellloModal');
    if (m) {
        m.classList.add('hidden');
        m.classList.remove('flex');
    }
    const a = document.getElementById('cefrStudioAudio');
    if (a && !a.paused) a.pause();
    if (window.AudioService && typeof window.AudioService.stop === 'function') window.AudioService.stop();
}

async function selectCefrAudioLevel(level) {
    cefrAudioState.level = level;
    cefrAudioState.activeTrackIdx = 0;
    cefrAudioState.revealedEvidence = false;
    ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].forEach(lvl => {
        const btn = document.getElementById(`cefrTab${lvl}`);
        if (!btn) return;
        const active = lvl === level;
        btn.className = active
            ? 'px-3 py-1.5 rounded-lg bg-slate-900 text-white dark:bg-teal-600 text-xs font-semibold cursor-pointer shadow-2xs'
            : 'px-3 py-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:text-slate-900 text-xs font-semibold cursor-pointer';
    });

    if (!cefrAudioState.packsByLevel[level]) {
        const box = document.getElementById('ellloLessonContent');
        if (box) box.innerHTML = '<div class="p-6 text-center text-xs text-slate-500">⏳ Đang tải kho hội thoại bản xứ ' + level + '...</div>';
        try {
            const res = await fetch(`/api/cefr-packs?level=${encodeURIComponent(level)}`);
            const json = await res.json();
            if (json && json.counts && Number(json.counts.total) > 0) {
                window._cefrPacksTotalCount = Number(json.counts.total);
            }
            if (json && json.success && Array.isArray(json.tracks) && json.tracks.length > 0) {
                cefrAudioState.packsByLevel[level] = json.tracks;
            } else {
                cefrAudioState.packsByLevel[level] = ellloLessons;
            }
        } catch (e) {
            cefrAudioState.packsByLevel[level] = ellloLessons;
        }
    }
    renderCefrTrackList();
}

function getFilteredCefrTracks() {
    const list = cefrAudioState.packsByLevel[cefrAudioState.level] || [];
    const q = (document.getElementById('cefrAudioSearchInput')?.value || '').trim().toLowerCase();
    if (!q) return list;
    return list.filter(t => (t.title || '').toLowerCase().includes(q) || (t.category || '').toLowerCase().includes(q));
}

function renderCefrTrackList() {
    const box = document.getElementById('ellloLessonContent');
    if (!box) return;
    const list = getFilteredCefrTracks();
    if (!list.length) {
        box.innerHTML = '<div class="p-6 text-center text-xs text-slate-500">Không tìm thấy bài phù hợp. Thử xóa bộ lọc tìm kiếm.</div>';
        return;
    }
    if (cefrAudioState.activeTrackIdx >= list.length) cefrAudioState.activeTrackIdx = 0;
    const track = list[cefrAudioState.activeTrackIdx];
    window._lastCefrActiveTrack = track;

    const keywords = Array.isArray(track.keywords) ? track.keywords : [];
    const clozeItems = Array.isArray(track.clozeItems) ? track.clozeItems : [];
    const transcript = Array.isArray(track.transcript) ? track.transcript : [];
    const quiz = Array.isArray(track.quiz) ? track.quiz : [];

    const esc = (s) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

    box.innerHTML = `
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <!-- Left: Track Playlist -->
            <div class="lg:col-span-4 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-2 max-h-[540px] overflow-y-auto space-y-1 bg-slate-50/60 dark:bg-slate-950/50">
                <div class="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-2.5 py-1">Danh sách (${list.length} bài ${cefrAudioState.level})</div>
                ${list.map((t, i) => `
                    <button type="button" onclick="selectCefrTrack(${i})" class="w-full text-left p-2.5 rounded-xl border transition cursor-pointer ${i === cefrAudioState.activeTrackIdx ? 'bg-slate-900 text-white border-slate-900 dark:bg-teal-600 dark:border-teal-600 shadow-2xs' : 'bg-white dark:bg-slate-900 border-slate-200/70 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:border-slate-400'}">
                        <div class="text-[10.5px] opacity-70 font-medium">${esc(t.category || cefrAudioState.level)}</div>
                        <div class="text-xs font-semibold leading-snug line-clamp-2 mt-0.5">${esc(t.title)}</div>
                    </button>
                `).join('')}
            </div>

            <!-- Right: Minimalist Audio Studio -->
            <div class="lg:col-span-8 space-y-3">
                <div class="p-4 rounded-2xl bg-slate-50/70 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700 space-y-2.5">
                    <div class="flex flex-wrap items-start justify-between gap-2">
                        <div>
                            <span class="text-[10.5px] font-bold uppercase tracking-wider text-teal-700 dark:text-teal-300">${esc(track.level)} · ${esc(track.category)}</span>
                            <h4 class="text-sm sm:text-base font-bold text-slate-900 dark:text-white tracking-tight mt-0.5">${esc(track.title)}</h4>
                            ${track.blurb ? `<p class="text-xs text-slate-500 dark:text-slate-400 mt-0.5">${esc(track.blurb)}</p>` : ''}
                        </div>
                    </div>
                    ${keywords.length ? `
                        <div class="flex flex-wrap items-center gap-1.5 pt-1">
                            <span class="text-[11px] font-medium text-slate-500"><i class="fa-regular fa-clock mr-1"></i>Từ khóa 15s trước khi nghe:</span>
                            ${keywords.map(k => `<button type="button" onclick="speakText('${esc(k)}')" class="px-2 py-0.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-slate-400 cursor-pointer"><i class="fa-solid fa-volume-high text-[10px] text-teal-600 mr-1"></i>${esc(k)}</button>`).join('')}
                        </div>
                    ` : ''}

                    <div class="pt-2 space-y-2">
                        ${track.audioUrl ? `
                            <audio id="cefrStudioAudio" controls preload="metadata" src="${track.audioUrl}" class="w-full h-10"></audio>
                            ${track.attribution ? `<div id="cefrAudioAttribution" class="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400 px-1"><span>🎙 Giọng người thật · <strong>${esc(track.attribution.author)}</strong> · <span class="text-emerald-700 dark:text-emerald-300 font-semibold">${esc(track.attribution.license)}</span></span><a href="${esc(track.attribution.url)}" target="_blank" rel="noopener noreferrer" class="underline hover:text-slate-800 dark:hover:text-slate-200">Nguồn ${esc(track.attribution.source || 'Tatoeba')} ↗</a></div>` : ''}
                        ` : `
                            <div class="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                                <span class="text-xs font-medium text-slate-600 dark:text-slate-300"><i class="fa-solid fa-microphone-lines text-emerald-600 mr-1.5"></i>Bài học thuật ${esc(track.level)} · 0% Giọng AI — Tự đọc &amp; Thu âm đối chiếu bằng Micro của bạn</span>
                                <button type="button" onclick="if(window.SpeakingWritingWorkstation){closeEllloModal(); SpeakingWritingWorkstation.openFromCefrTranscript(window._lastCefrActiveTrack);}" class="px-3.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-teal-600 text-white text-xs font-semibold cursor-pointer">
                                    Mở Phòng Luyện Nói (Micro thật) →
                                </button>
                            </div>
                        `}
                        <div class="flex flex-wrap items-center justify-between gap-2">
                            <div class="flex items-center gap-1.5">
                                <span class="text-[11px] font-medium text-slate-500">Tốc độ:</span>
                                ${[0.8, 1.0, 1.15].map(sp => `
                                    <button type="button" onclick="setCefrAudioSpeed(${sp})" class="px-2.5 py-1 rounded-lg text-xs font-semibold border cursor-pointer ${cefrAudioState.speed === sp ? 'bg-slate-900 text-white border-slate-900 dark:bg-teal-600 dark:border-teal-600' : 'bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-700 text-slate-600 dark:text-slate-300'}">${sp === 1 ? '1.0' : sp}x</button>
                                `).join('')}
                            </div>
                            <button type="button" onclick="toggleCefrScript()" class="px-3 py-1 rounded-lg border border-slate-200/90 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 cursor-pointer">
                                <i class="fa-regular ${cefrAudioState.hideScript ? 'fa-eye' : 'fa-eye-slash'} text-[11px] mr-1"></i>
                                ${cefrAudioState.hideScript ? 'Hiện Transcript' : 'Ẩn Transcript (Nghe mù)'}
                            </button>
                        </div>
                    </div>
                </div>

                <!-- Transcript Panel (Double-click to look up word) -->
                ${!cefrAudioState.hideScript ? `
                    <div id="cefrTranscriptPanel" class="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-700 space-y-1.5 text-xs max-h-56 overflow-y-auto" ondblclick="lookupCefrSelectionWord()">
                        <div class="flex items-center justify-between pb-1.5 border-b border-slate-100 dark:border-slate-800">
                            <span class="font-bold text-slate-800 dark:text-white">Transcript đầy đủ</span>
                            <span class="text-[11px] text-slate-400">Đúp chuột vào từ để tra nghĩa</span>
                        </div>
                        ${transcript.map((line, li) => {
                            const safeLine = esc(line);
                            if (!cefrAudioState.revealedEvidence) {
                                return `<p data-cefr-line="${li}" class="text-slate-700 dark:text-slate-200 leading-relaxed select-text">${safeLine}</p>`;
                            }
                            const evTerms = [...keywords, ...clozeItems.map(c => c.answer)].map(x => String(x || '').trim().toLowerCase()).filter(x => x.length >= 3);
                            const hasMatch = evTerms.some(term => String(line).toLowerCase().includes(term));
                            return `<p data-cefr-line="${li}" class="leading-relaxed select-text ${hasMatch ? 'px-2 py-1 rounded-lg bg-amber-100/80 dark:bg-amber-900/40 text-slate-900 dark:text-amber-100 font-semibold border-l-2 border-amber-500' : 'text-slate-700 dark:text-slate-200'}">${safeLine}</p>`;
                        }).join('')}
                    </div>
                ` : `
                    <div class="p-3 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 text-center text-xs text-slate-500">
                        Đang ẩn Transcript để tập trung nghe bắt ý trước khi đối chiếu.
                    </div>
                `}

                <!-- Smart Cloze -->
                ${clozeItems.length ? `
                    <div class="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-700 space-y-2.5">
                        <div class="flex items-center justify-between">
                            <span class="text-xs font-bold text-slate-800 dark:text-slate-200"><i class="fa-solid fa-pen-to-square text-indigo-600 mr-1.5"></i>Smart Cloze 60s (Nghe điền từ khóa)</span>
                            <button type="button" onclick="checkCefrCloze()" class="px-3 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-indigo-600 text-white text-xs font-semibold cursor-pointer">Kiểm tra</button>
                        </div>
                        ${clozeItems.map((c, idx) => `
                            <div class="flex flex-wrap items-center gap-2 text-xs">
                                <span class="text-slate-700 dark:text-slate-200">${idx + 1}. ${esc(c.prompt)}</span>
                                <input id="cefrClozeIn_${idx}" data-answer="${esc(c.answer)}" type="text" placeholder="Gõ từ nghe được..." class="px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold w-36 focus:outline-none focus:bg-white focus:border-slate-400">
                                <span id="cefrClozeOut_${idx}" class="text-xs font-semibold"></span>
                            </div>
                        `).join('')}
                    </div>
                ` : ''}

                <!-- Comprehension Quiz -->
                ${quiz.length ? `
                    <div class="space-y-2">
                        <div class="text-xs font-bold text-slate-800 dark:text-white"><i class="fa-regular fa-circle-check text-emerald-600 mr-1.5"></i>Kiểm tra nhanh nội dung (${quiz.length} câu)</div>
                        ${quiz.slice(0, 4).map((qz) => `
                            <div class="p-3 rounded-xl border border-slate-200/80 dark:border-slate-800 space-y-1.5 bg-white dark:bg-slate-900">
                                <div class="text-xs font-semibold text-slate-800 dark:text-slate-100">${esc(qz.q)}</div>
                                <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                                    ${(qz.options || []).map((opt, oi) => `
                                        <button type="button" onclick="answerCefrQuiz(this, ${oi}, '${esc(String(qz.answer || ''))}')" class="text-left px-3 py-2 rounded-lg border border-slate-200/80 dark:border-slate-700 text-xs font-medium hover:border-slate-400 hover:bg-slate-50 cursor-pointer transition">${esc(opt)}</button>
                                    `).join('')}
                                </div>
                            </div>
                        `).join('')}
                    </div>
                ` : ''}
            </div>
        </div>
    `;

    const audioEl = document.getElementById('cefrStudioAudio');
    if (audioEl) {
        audioEl.playbackRate = cefrAudioState.speed;
        audioEl.addEventListener('play', () => {
            window.pauseAllOtherAudio(audioEl);
            window.syncOsAudioDock({ label: `${track.level}: ${track.title}`, audio: audioEl });
        });
        audioEl.addEventListener('pause', () => window.syncOsAudioDock());
        audioEl.addEventListener('ended', () => window.syncOsAudioDock());
    }
}

function recordCefrAudioTrackDone() {
    try {
        const list = getFilteredCefrTracks();
        const tr = list[cefrAudioState.activeTrackIdx];
        if (!tr) return;
        const lv = String(tr.level || cefrAudioState.level || 'A1').toUpperCase();
        const audioDoneKey = (window.ScopedStorage && typeof window.ScopedStorage.getKey === 'function')
            ? window.ScopedStorage.getKey('cefr_audio_done_v1')
            : 'cefr_audio_done_v1';
        const done = JSON.parse(localStorage.getItem(audioDoneKey) || '{}') || {};
        const arr = new Set(Array.isArray(done[lv]) ? done[lv] : []);
        arr.add(String(tr.id || tr.title));
        done[lv] = Array.from(arr);
        localStorage.setItem(audioDoneKey, JSON.stringify(done));
        if (window.PersonalizedRoadmapEngine && typeof window.PersonalizedRoadmapEngine.syncCefrCredits === 'function') {
            window.PersonalizedRoadmapEngine.syncCefrCredits();
        }
    } catch (e) {}
}

function selectCefrTrack(idx) {
    cefrAudioState.activeTrackIdx = idx;
    cefrAudioState.revealedEvidence = false;
    renderCefrTrackList();
}

function setCefrAudioSpeed(sp) {
    cefrAudioState.speed = sp;
    const audioEl = document.getElementById('cefrStudioAudio');
    if (audioEl) audioEl.playbackRate = sp;
    renderCefrTrackList();
}

function toggleCefrScript() {
    cefrAudioState.hideScript = !cefrAudioState.hideScript;
    renderCefrTrackList();
}

function refreshCefrEvidenceHighlights() {
    cefrAudioState.revealedEvidence = true;
    const panel = document.getElementById('cefrTranscriptPanel');
    if (!panel) return;
    const list = getFilteredCefrTracks();
    const track = list[cefrAudioState.activeTrackIdx];
    if (!track) return;
    const keywords = Array.isArray(track.keywords) ? track.keywords : [];
    const clozeItems = Array.isArray(track.clozeItems) ? track.clozeItems : [];
    const transcript = Array.isArray(track.transcript) ? track.transcript : [];
    const evTerms = [...keywords, ...clozeItems.map(c => c.answer)].map(x => String(x || '').trim().toLowerCase()).filter(x => x.length >= 3);
    panel.querySelectorAll('p[data-cefr-line]').forEach(p => {
        const li = Number(p.getAttribute('data-cefr-line'));
        const rawLine = String(transcript[li] || p.textContent || '');
        const hasMatch = evTerms.some(term => rawLine.toLowerCase().includes(term));
        p.className = `leading-relaxed select-text ${hasMatch ? 'px-2 py-1 rounded-lg bg-amber-100/80 dark:bg-amber-900/40 text-slate-900 dark:text-amber-100 font-semibold border-l-2 border-amber-500' : 'text-slate-700 dark:text-slate-200'}`;
    });
}

function checkCefrCloze() {
    let hitCount = 0;
    document.querySelectorAll('[id^="cefrClozeIn_"]').forEach(inp => {
        const idx = inp.id.replace('cefrClozeIn_', '');
        const ans = (inp.getAttribute('data-answer') || '').trim();
        const val = (inp.value || '').trim();
        const out = document.getElementById('cefrClozeOut_' + idx);
        if (!out) return;
        if (val.toLowerCase() === ans.toLowerCase()) {
            hitCount++;
            out.textContent = '✓ Đúng (' + ans + ')';
            out.className = 'text-xs font-bold text-emerald-600';
        } else {
            out.textContent = '✗ Đáp án: ' + ans;
            out.className = 'text-xs font-bold text-rose-600';
        }
    });
    refreshCefrEvidenceHighlights();
    if (hitCount > 0) recordCefrAudioTrackDone();
}

function answerCefrQuiz(btn, optIdx, rawAns) {
    const letter = ['a', 'b', 'c', 'd'][optIdx] || '';
    const norm = String(rawAns).trim().toLowerCase();
    const optText = (btn.textContent || '').trim().toLowerCase();
    const isCorrect = norm === String(optIdx) || norm === letter || optText.startsWith(norm) || optText.startsWith(letter + ')') && norm === optText || (norm.length > 0 && optText.includes(norm) && norm.length >= 2);
    if (isCorrect) {
        btn.classList.add('bg-emerald-100', 'border-emerald-500', 'text-emerald-900', 'font-bold');
        refreshCefrEvidenceHighlights();
        recordCefrAudioTrackDone();
        if (typeof window.showToast === 'function') window.showToast('Chính xác! Đã ghi nhận bài nghe vào lộ trình.');
    } else {
        btn.classList.add('bg-rose-100', 'border-rose-500', 'text-rose-900');
    }
}

function lookupCefrSelectionWord() {
    const w = (window.getSelection ? window.getSelection().toString() : '').trim().replace(/[^a-zA-Z'-]/g, '');
    if (!w || w.length < 2) return;
    if (window.DictionaryEngine && typeof window.DictionaryEngine.lookupWord === 'function') {
        window.DictionaryEngine.lookupWord(w).then(res => {
            if (res && typeof window.showToast === 'function') {
                window.showToast(`📖 ${res.headword || w} ${res.ipa?.us ? `/${res.ipa.us}/` : ''}: ${res.mainMeaning || res.vi || ''}`);
            }
        }).catch(() => {});
    }
}

function selectEllloLesson(idx) {
    selectCefrTrack(idx || 0);
}

function speakText(txt, lang = 'en-US') {
    if (!txt) return;
    const accent = (lang === 'en-GB' || lang === 'UK') ? 'UK' : 'US';
    const effectiveLang = accent === 'UK' ? 'en-GB' : 'en-US';
    if (window.AudioService && typeof window.AudioService.playWord === 'function') {
        window.AudioService.playWord(txt, accent, { lang: effectiveLang, rate: 0.95 });
    } else if (window.UniversalAudioEngine) {
        window.UniversalAudioEngine.speak(txt, { lang: effectiveLang, accent: accent, rate: 0.95 });
    }
}

window.cefrAudioState = cefrAudioState;
window.openEllloModal = openEllloModal;
window.closeEllloModal = closeEllloModal;
window.selectCefrAudioLevel = selectCefrAudioLevel;
window.getFilteredCefrTracks = getFilteredCefrTracks;
window.renderCefrTrackList = renderCefrTrackList;
window.recordCefrAudioTrackDone = recordCefrAudioTrackDone;
window.selectCefrTrack = selectCefrTrack;
window.setCefrAudioSpeed = setCefrAudioSpeed;
window.toggleCefrScript = toggleCefrScript;
window.refreshCefrEvidenceHighlights = refreshCefrEvidenceHighlights;
window.checkCefrCloze = checkCefrCloze;
window.answerCefrQuiz = answerCefrQuiz;
window.lookupCefrSelectionWord = lookupCefrSelectionWord;
window.selectEllloLesson = selectEllloLesson;
window.speakText = speakText;
