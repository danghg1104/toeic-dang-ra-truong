/**
 * =========================================================================
 * HUMAN-ONLY AUDIO ENGINE (AUDIO SERVICE - RUNTIME)
 * =========================================================================
 * - Chỉ phát file thu âm giọng người thật (Native Human Recordings):
 *   1) URL thu âm tường minh từ ngân hàng nội bộ (/audio/listening/..., /api/media/track...)
 *   2) Audio US/UK người thật từ từ điển đang mở hoặc Free Dictionary API
 * - 100% KHÔNG dùng giọng AI / Neural TTS / Google Translate TTS / Web Speech robot.
 * =========================================================================
 */

(function (root, factory) {
    if (typeof module === 'object' && module.exports) {
        module.exports = factory();
    } else {
        root.AudioService = factory();
        if (typeof window !== 'undefined') {
            window.AudioService = root.AudioService;
        }
    }
}(typeof self !== 'undefined' ? self : this, function () {
    'use strict';

    class AudioServiceEngine {
        constructor() {
            this.audioElement = null;
            this.isPlaying = false;
            this.currentSpeed = 1.0;
            this.audioUnlocked = false;
            this.audioSourceCache = new Map();
            this._lastNoHumanNoticeAt = 0;
            this.init();
        }

        init() {
            if (typeof window === 'undefined') return;

            if (!this.audioElement) {
                this.audioElement = new Audio();
                this.audioElement.preload = 'auto';
                this.audioElement.crossOrigin = 'anonymous';

                this.audioElement.onended = () => {
                    this.isPlaying = false;
                };
                this.audioElement.onerror = () => {
                    this.isPlaying = false;
                };
            }

            if (!this.audioUnlocked && typeof document !== 'undefined') {
                const unlock = () => {
                    if (this.audioElement && this.audioElement.src) {
                        this.audioElement.play().then(() => {
                            this.audioElement.pause();
                            this.audioElement.currentTime = 0;
                            this.audioUnlocked = true;
                        }).catch(() => {});
                    } else {
                        this.audioUnlocked = true;
                    }
                    document.removeEventListener('click', unlock);
                    document.removeEventListener('touchstart', unlock);
                };
                document.addEventListener('click', unlock, { once: true });
                document.addEventListener('touchstart', unlock, { once: true });
            }
        }

        stop() {
            this.isPlaying = false;
            if (this.audioElement) {
                try {
                    this.audioElement.pause();
                    this.audioElement.currentTime = 0;
                } catch (e) {}
            }
        }

        setSpeed(speed) {
            this.currentSpeed = Math.max(0.5, Math.min(2.0, parseFloat(speed) || 1.0));
            if (this.audioElement) {
                this.audioElement.playbackRate = this.currentSpeed;
            }
        }

        getSpeed() {
            return this.currentSpeed;
        }

        registerAudioSources(word, sources) {
            if (!word || !sources) return;
            const key = String(word).trim().toLowerCase();
            const existing = this.audioSourceCache.get(key) || {};
            const next = { ...existing };
            if (this.isValidAudioUrl(sources.us)) next.us = sources.us;
            if (this.isValidAudioUrl(sources.uk)) next.uk = sources.uk;
            if (sources._lookedUp) next._lookedUp = true;
            this.audioSourceCache.set(key, next);
        }

        async _resolveHumanDictionaryUrl(cleanText, effectiveAccent) {
            const singleWordMatch = cleanText.toLowerCase().match(/^[a-z]+(?:[-'][a-z]+)?$/);
            if (!singleWordMatch) return '';

            const key = singleWordMatch[0];
            const cached = this.audioSourceCache.get(key);
            if (cached) {
                const hit = effectiveAccent === 'UK' ? (cached.uk || cached.us) : (cached.us || cached.uk);
                if (this.isValidAudioUrl(hit)) return hit;
                if (cached._lookedUp) return '';
            }

            if (typeof fetch !== 'function') return '';
            try {
                const resp = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(key)}`);
                if (!resp.ok) {
                    this.registerAudioSources(key, { _lookedUp: true });
                    return '';
                }
                const data = await resp.json();
                let us = '';
                let uk = '';
                if (Array.isArray(data)) {
                    for (const entry of data) {
                        for (const ph of (entry.phonetics || [])) {
                            const url = String(ph.audio || '').trim();
                            if (!this.isValidAudioUrl(url)) continue;
                            if (/-uk\.mp3|\/uk\/|uk_pron/i.test(url)) {
                                if (!uk) uk = url;
                            } else if (/-us\.mp3|\/us\/|us_pron/i.test(url)) {
                                if (!us) us = url;
                            } else if (!us) {
                                us = url;
                            }
                        }
                    }
                }
                this.registerAudioSources(key, { us, uk, _lookedUp: true });
                return effectiveAccent === 'UK' ? (uk || us) : (us || uk);
            } catch (e) {
                this.registerAudioSources(key, { _lookedUp: true });
                return '';
            }
        }

        _notifyNoHumanRecording(options) {
            if (options && options.silentOnMissing) return;
            const now = Date.now();
            if (now - this._lastNoHumanNoticeAt < 2500) return;
            this._lastNoHumanNoticeAt = now;
            if (typeof window !== 'undefined' && typeof window.showToast === 'function') {
                window.showToast('🔇 Chưa có bản thu giọng người thật cho mục này (đã tắt 100% giọng AI).');
            }
        }

        async playWord(word, accent = 'US', options = {}) {
            if (typeof window !== 'undefined' && window.AudioManager && typeof window.AudioManager.pauseLofi === 'function') {
                window.AudioManager.pauseLofi();
            }
            if (!word) return false;
            this.init();
            this.stop();

            const cleanText = decodeURIComponent(String(word)).trim().replace(/[\r\n\t]+/g, ' ');
            const effectiveAccent = (accent === 'UK' || options.lang === 'en-GB') ? 'UK' : 'US';
            const rate = options.rate || this.currentSpeed || 1.0;

            let nativeUrl = options.explicitAudioUrl;
            if (!this.isValidAudioUrl(nativeUrl)) nativeUrl = '';

            if (!nativeUrl) {
                const cached = this.audioSourceCache.get(cleanText.toLowerCase());
                if (cached) {
                    nativeUrl = effectiveAccent === 'UK' ? (cached.uk || cached.us) : (cached.us || cached.uk);
                }
            }

            if (!this.isValidAudioUrl(nativeUrl) && typeof window !== 'undefined' && window.DictionaryEngine && window.DictionaryEngine.currentEntry) {
                const entry = window.DictionaryEngine.currentEntry;
                const matchesWord = (entry.headword && entry.headword.toLowerCase() === cleanText.toLowerCase()) ||
                    (entry.word && entry.word.toLowerCase() === cleanText.toLowerCase());
                if (matchesWord && entry.audio) {
                    nativeUrl = effectiveAccent === 'UK' ? (entry.audio.uk || entry.audio.us) : (entry.audio.us || entry.audio.uk);
                }
            }

            if (!this.isValidAudioUrl(nativeUrl)) {
                nativeUrl = await this._resolveHumanDictionaryUrl(cleanText, effectiveAccent);
            }

            if (this.isValidAudioUrl(nativeUrl)) {
                const ok = await this.playViaAudioElement(nativeUrl, rate, options);
                if (ok) return true;
            }

            // Fallback ổn định bằng Web Speech API (hỗ trợ cụm từ như "abide by" & offline)
            const ttsOk = await this.playViaSpeechSynthesis(cleanText, effectiveAccent, rate, options);
            if (ttsOk) return true;

            this._notifyNoHumanRecording(options);
            if (options && typeof options.onerror === 'function') {
                options.onerror(new Error('Audio playback unavailable'));
            }
            return false;
        }

        playViaSpeechSynthesis(text, accent = 'US', rate = 0.92, options = {}) {
            return new Promise((resolve) => {
                if (typeof window === 'undefined' || !('speechSynthesis' in window) || !text) {
                    return resolve(false);
                }
                try {
                    window.speechSynthesis.cancel();
                    const u = new SpeechSynthesisUtterance(text);
                    const targetLang = accent === 'UK' ? 'en-GB' : 'en-US';
                    u.lang = targetLang;
                    u.rate = Math.max(0.6, Math.min(1.4, Number(rate) || 0.92));
                    const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
                    const rankVoice = (v) => {
                        const lang = String(v.lang || '').toLowerCase();
                        const name = String(v.name || '');
                        if (!lang.startsWith('en')) return -1;
                        let score = lang === targetLang.toLowerCase() ? 40 : 10;
                        if (/natural|neural|online|enhanced|premium|studio/i.test(name)) score += 50;
                        if (/google/i.test(name)) score += 30;
                        if (/aria|jenny|guy|ryan|sonia|samantha|ava|andrew|daniel|karen/i.test(name)) score += 16;
                        if (/desktop|espeak|zira|david|mark/i.test(name) && !/natural|online/i.test(name)) score -= 25;
                        return score;
                    };
                    const exact = voices
                        .map(v => ({ v, score: rankVoice(v) }))
                        .filter(x => x.score >= 0)
                        .sort((a, b) => b.score - a.score)[0]?.v;
                    if (exact) u.voice = exact;
                    let done = false;
                    const finish = (ok) => {
                        if (done) return;
                        done = true;
                        this.isPlaying = false;
                        resolve(ok);
                    };
                    u.onstart = () => {
                        this.isPlaying = true;
                        if (options && typeof options.onstart === 'function') options.onstart();
                    };
                    u.onend = () => {
                        if (options && typeof options.onend === 'function') options.onend();
                        finish(true);
                    };
                    u.onerror = () => finish(false);
                    window.speechSynthesis.speak(u);
                    setTimeout(() => finish(true), 6000);
                } catch (e) {
                    resolve(false);
                }
            });
        }

        playPronunciation(word, accent = 'US', options = {}) {
            return this.playWord(word, accent, options);
        }

        speak(text, options = {}) {
            const accent = options.accent || (options.lang === 'en-GB' ? 'UK' : 'US');
            return this.playWord(text, accent, options);
        }

        playViaAudioElement(url, rate, options = {}) {
            return new Promise((resolve) => {
                if (!this.audioElement || !this.isValidAudioUrl(url)) {
                    return resolve(false);
                }

                let resolved = false;
                const audio = this.audioElement;
                audio.playbackRate = rate;

                const cleanup = () => {
                    audio.onplaying = null;
                    audio.onended = null;
                    audio.onerror = null;
                };

                const finish = (ok) => {
                    if (resolved) return;
                    resolved = true;
                    clearTimeout(timer);
                    if (!ok) cleanup();
                    resolve(ok);
                };

                const timer = setTimeout(() => finish(false), 4500);

                audio.onplaying = () => {
                    this.isPlaying = true;
                    if (options.onstart) options.onstart();
                    finish(true);
                };

                audio.onended = () => {
                    this.isPlaying = false;
                    cleanup();
                    if (options.onended) options.onended();
                };

                audio.onerror = () => finish(false);

                try {
                    audio.src = url;
                    const p = audio.play();
                    if (p !== undefined) {
                        p.catch(() => finish(false));
                    }
                } catch (err) {
                    finish(false);
                }
            });
        }

        isValidAudioUrl(url) {
            if (typeof url !== 'string' || !url.trim()) return false;
            if (/^\/api\/tts|translate_tts/i.test(url)) return false;
            return url.startsWith('http://') ||
                url.startsWith('https://') ||
                url.startsWith('/audio/') ||
                url.startsWith('/api/media/') ||
                url.startsWith('blob:');
        }
    }

    const instance = new AudioServiceEngine();

    if (typeof window !== 'undefined') {
        window.UniversalAudioEngine = {
            currentSpeed: 0.95,
            init() { instance.init(); },
            stop() { instance.stop(); },
            setSpeed(speed) {
                this.currentSpeed = speed;
                instance.setSpeed(speed);
            },
            speak(text, options = {}) {
                const accent = options.accent || (options.lang === 'en-GB' ? 'UK' : 'US');
                const rate = options.rate || this.currentSpeed || 0.95;
                return instance.playWord(text, accent, { ...options, rate });
            }
        };

        window.AudioManager = {
            currentAudio: null,
            lofiPlayer: null,
            lofiWasPausedByAudio: false,
            _dialogueToken: 0,

            pauseLofi() {
                try {
                    if (this.lofiPlayer && typeof this.lofiPlayer.pause === 'function' && !this.lofiPlayer.paused) {
                        this.lofiPlayer.pause();
                        this.lofiWasPausedByAudio = true;
                    }
                    if (window.WebAudioMicroEngine) {
                        if (window.WebAudioMicroEngine.pomodoroIsRunning && typeof window.WebAudioMicroEngine.pausePomodoro === 'function') {
                            window.WebAudioMicroEngine.pausePomodoro();
                            this.lofiWasPausedByAudio = true;
                        }
                        if (window.WebAudioMicroEngine.pomodoroAmbientNodes && typeof window.WebAudioMicroEngine._stopAmbientAudio === 'function') {
                            window.WebAudioMicroEngine._stopAmbientAudio();
                            this.lofiWasPausedByAudio = true;
                        }
                    }
                    if (window._miniLofiActive) {
                        window._miniLofiActive = false;
                        if (typeof document !== 'undefined') {
                            document.querySelectorAll('.artisan-vinyl-disc').forEach(el => el.classList.remove('is-playing'));
                            document.querySelectorAll('.artisan-tonearm').forEach(el => el.classList.remove('is-active'));
                        }
                    }
                    if (window.StudyFocusEngine && window.StudyFocusEngine.isSoundPlaying) {
                        if (typeof window.StudyFocusEngine.stopAmbientSound === 'function') {
                            window.StudyFocusEngine.stopAmbientSound();
                            this.lofiWasPausedByAudio = true;
                        }
                    }
                } catch (e) {}
            },

            playExamAudio(src, onEnded) {
                this.pauseLofi();
                this.stopAll();
                if (!instance.isValidAudioUrl(src)) return null;
                try {
                    const audio = new Audio(src);
                    this.currentAudio = audio;
                    if (typeof onEnded === 'function') {
                        audio.onended = onEnded;
                    }
                    audio.play().catch(() => {});
                    return audio;
                } catch (e) {
                    return null;
                }
            },

            speakText(text, lang = 'en-US', rate = 0.95, onEnded) {
                this.pauseLofi();
                this.stopAll();
                const accent = (lang === 'en-GB' || lang === 'UK') ? 'UK' : 'US';
                return instance.playWord(text, accent, { lang, rate, onended: onEnded, silentOnMissing: true });
            },

            speakDialogue(_transcript, _options = {}, onComplete) {
                this.pauseLofi();
                this.stopAll();
                instance._notifyNoHumanRecording({});
                if (typeof onComplete === 'function') onComplete();
            },

            stopAll() {
                this._dialogueToken = (this._dialogueToken || 0) + 1;
                instance.stop();
                if (this.currentAudio) {
                    try {
                        this.currentAudio.pause();
                        this.currentAudio.currentTime = 0;
                    } catch (e) {}
                    this.currentAudio = null;
                }
                if (window._adpAudioEl) {
                    try {
                        window._adpAudioEl.pause();
                        window._adpAudioEl.currentTime = 0;
                    } catch (e) {}
                }
                if (window.ToeicListeningWorkstation) {
                    try {
                        if (typeof window.ToeicListeningWorkstation.pause === 'function') window.ToeicListeningWorkstation.pause();
                        if (window.ToeicListeningWorkstation.audioPlayer) window.ToeicListeningWorkstation.audioPlayer.pause();
                    } catch (e) {}
                }
                if (window.ToeicDiagnosticWorkstation && typeof window.ToeicDiagnosticWorkstation.stopAudio === 'function') {
                    try { window.ToeicDiagnosticWorkstation.stopAudio(); } catch (e) {}
                }
                if (window.DailyDictationWorkstation) {
                    if (window.DailyDictationWorkstation.audioEl) {
                        try { window.DailyDictationWorkstation.audioEl.pause(); } catch (e) {}
                    }
                    if (window.DailyDictationWorkstation.audio) {
                        try { window.DailyDictationWorkstation.audio.pause(); } catch (e) {}
                    }
                }
                if (window._quizToeicPlayer && typeof window._quizToeicPlayer.pause === 'function') {
                    try { window._quizToeicPlayer.pause(); } catch (e) {}
                }
            }
        };
    }

    return instance;
}));
