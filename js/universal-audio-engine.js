/**
 * =========================================================================
 * UNIVERSAL AUDIO ENGINE (HUMAN RECORDINGS ONLY - 0% AI VOICE)
 * =========================================================================
 * Ủy quyền toàn bộ về AudioService (chỉ phát thu âm giọng người thật).
 * Không dùng Web Speech API, Google Translate TTS hay Neural TTS.
 * =========================================================================
 */

(function (window) {
    'use strict';

    window.UniversalAudioEngine = {
        currentSpeed: 1.0,

        init() {
            if (window.AudioService && typeof window.AudioService.init === 'function') {
                window.AudioService.init();
            }
        },

        stop() {
            if (window.AudioService && typeof window.AudioService.stop === 'function') {
                try { window.AudioService.stop(); } catch (e) {}
            }
        },

        setSpeed(speed) {
            this.currentSpeed = Math.max(0.5, Math.min(2.0, parseFloat(speed) || 1.0));
            if (window.AudioService && typeof window.AudioService.setSpeed === 'function') {
                window.AudioService.setSpeed(this.currentSpeed);
            }
        },

        speak(rawText, options = {}) {
            if (!rawText) return Promise.resolve(false);
            if (window.AudioService && typeof window.AudioService.playWord === 'function') {
                const accent = options.accent || (options.lang === 'en-GB' ? 'UK' : 'US');
                return window.AudioService.playWord(rawText, accent, {
                    ...options,
                    rate: options.rate || this.currentSpeed || 1.0,
                    lang: options.lang || (accent === 'UK' ? 'en-GB' : 'en-US'),
                    explicitAudioUrl: options.explicitAudioUrl || options.audioUrl
                });
            }
            return Promise.resolve(false);
        }
    };

    if (typeof document !== 'undefined') {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => window.UniversalAudioEngine.init());
        } else {
            window.UniversalAudioEngine.init();
        }
    }
}(window));
