/**
 * 10-Chapter Physically Linked Walk-In 3D Spatial Journey — VieNT-U (v11)
 * Continuous one-shot route across Vietnam:
 * Cổng tre -> Vườn xoài -> Lối cuối vườn -> Cầu tre -> Rạch dừa -> Đầm sen
 *   -> Lối ra ga quê -> Sân ga tàu chiều -> Cầu vào thành phố -> Thành phố đêm xanh
 *
 * Raw WebGL 2.5D depth-map parallax + vanishing-point walk-in zoom (0 external libraries).
 * ZERO idle wobble, ZERO particles — solid calm 3D relief sleeping at 0% CPU/GPU when idle.
 * Preserves window.VnPortfolio3D, measureLayout(), #vn3dHeroGuestTrialBtn, and wheel everywhere.
 */
(function () {
    'use strict';

    const CHAPTERS = [
        {
            img: '/assets/vn-story-10/c01_gate.webp',
            depth: '/assets/vn-story-10/d01_gate.webp',
            vp: [0.50, 0.54],
            name: 'Cổng tre',
            time: '06:30',
            phase: 'Làng quê',
            dotColor: '#fde047',
            theme: '',
            kicker: '01 / 10 · KHỞI HÀNH TỪ LÀNG QUÊ',
            titleHtml: 'Học <span class="vns-accent">50 Đề TOEIC &amp; HSK 0–9</span> giữa không gian nắng chiều Việt&nbsp;Nam',
            sub: '',
            isHero: true
        },
        {
            img: '/assets/vn-story-10/c02_tunnel.webp',
            depth: '/assets/vn-story-10/d02_tunnel.webp',
            vp: [0.50, 0.50],
            name: 'Vườn xoài',
            time: '08:40',
            phase: 'Vào vườn',
            dotColor: '#facc15',
            theme: '',
            kicker: '02 / 10 · BƯỚC QUA CỔNG TRE',
            titleHtml: 'Đi sâu vào <span class="vns-accent">vòm vườn xoài</span>',
            sub: 'Qua cổng làng là con đường dẫn thẳng từ căn bản tới thực chiến theo đúng nhịp của bạn.'
        },
        {
            img: '/assets/vn-story-10/c03_orchard.webp',
            depth: '/assets/vn-story-10/d03_orchard.webp',
            vp: [0.50, 0.52],
            name: 'Lối ra kênh',
            time: '14:50',
            phase: 'Cuối vườn',
            dotColor: '#fbbf24',
            theme: '',
            kicker: '03 / 10 · TOEIC 0 → 990',
            titleHtml: '10 chặng lộ trình <span class="vns-accent">liền mạch</span>',
            sub: 'Hết vườn cây là lối mòn dẫn thẳng ra bến kênh chiều vàng.'
        },
        {
            img: '/assets/vn-story-10/c04_bamboo.webp',
            depth: '/assets/vn-story-10/d04_bamboo.webp',
            vp: [0.50, 0.44],
            name: 'Cầu tre',
            time: '16:15',
            phase: 'Qua cầu tre',
            dotColor: '#f59e0b',
            theme: '',
            kicker: '04 / 10 · PHÒNG NGHE CHUẨN THI',
            titleHtml: 'Nghe rõ từng chữ <span class="vns-accent">A · B · C · D</span>',
            sub: '50 đề TOEIC với ngữ điệu tự nhiên, hội thoại hai giọng tách bạch từng đáp án.',
            audio: [
                { title: 'TOEIC Part 3 · Hội thoại 2 giọng', sub: 'Phòng nghe chuẩn · Đề 02', url: '/audio/listening/kokoro/test_02/p3_item32.mp3', primary: true },
                { title: 'TOEIC Part 1 · Rõ nét A / B / C / D', sub: 'Phòng nghe chuẩn · Đề 50', url: '/audio/listening/kokoro/test_50/p1_item01.mp3' }
            ]
        },
        {
            img: '/assets/vn-story-10/c05_canal.webp',
            depth: '/assets/vn-story-10/d05_canal.webp',
            vp: [0.50, 0.48],
            name: 'Rạch dừa',
            time: '17:05',
            phase: 'Dọc bờ rạch',
            dotColor: '#fb923c',
            theme: 'vns-theme-lotus',
            kicker: '05 / 10 · PHẢN XẠ & BẪY ETS',
            titleHtml: 'Bắt trọn <span class="vns-accent">30 bẫy kinh điển</span>',
            sub: 'Men theo bờ rạch dừa nước sau cầu tre để tiến ra đầm sen hồng.'
        },
        {
            img: '/assets/vn-story-10/c06_lotus.webp',
            depth: '/assets/vn-story-10/d06_lotus.webp',
            vp: [0.50, 0.44],
            name: 'Đầm sen',
            time: '17:35',
            phase: 'Đầm sen',
            dotColor: '#f472b6',
            theme: 'vns-theme-lotus',
            kicker: '06 / 10 · HSK 0–9 BẢN XỨ',
            titleHtml: 'Giọng Trung <span class="vns-accent">chuẩn thanh điệu</span>',
            sub: 'Hội thoại A/B tự nhiên, luyện nghe đọc và bài thi mô phỏng HSK 1–6.',
            audio: [
                { title: 'HSK 1 · Hội thoại tiếng Trung A/B', sub: 'Hội thoại phổ thông chuẩn · Thanh điệu rõ nét', url: '/audio/hsk/dialogues/dlg_1.mp3', primary: true }
            ]
        },
        {
            img: '/assets/vn-story-10/c11_station_path.webp',
            depth: '/assets/vn-story-10/d11_station_path.webp',
            vp: [0.53, 0.56],
            name: 'Lối ra ga',
            time: '17:58',
            phase: 'Ra ga quê',
            dotColor: '#fb923c',
            theme: 'vns-theme-lotus',
            kicker: '07 / 10 · KHO HSK ĐỒ SỘ',
            titleHtml: '<span class="vns-accent">11.092 từ</span> &amp; đường ra ga quê',
            sub: 'Rời đầm sen hồng theo lối đất nhỏ tới nhà ga đón chuyến tàu lên thành phố.'
        },
        {
            img: '/assets/vn-story-10/c12_train_platform.webp',
            depth: '/assets/vn-story-10/d12_train_platform.webp',
            vp: [0.49, 0.54],
            name: 'Ga tàu lửa',
            time: '18:20',
            phase: 'Lên tàu',
            dotColor: '#38bdf8',
            theme: 'vns-theme-horizon',
            kicker: '08 / 10 · CHUYẾN TÀU LÊN PHỐ',
            titleHtml: 'Rời làng quê hướng về <span class="vns-accent">ánh đèn phố</span>',
            sub: 'Đường ray thẳng tắp dẫn tới bóng tòa nhà thành phố phía chân trời · 94 đề THPT sẵn sàng.'
        },
        {
            img: '/assets/vn-story-10/c08_citybridge.webp',
            depth: '/assets/vn-story-10/d08_citybridge.webp',
            vp: [0.50, 0.46],
            name: 'Cầu vào phố',
            time: '18:55',
            phase: 'Vào thành phố',
            dotColor: '#60a5fa',
            theme: 'vns-theme-horizon',
            kicker: '09 / 10 · CEFR A1 → C2',
            titleHtml: 'Tự luyện <span class="vns-accent">Nói &amp; Viết</span> tại chỗ',
            sub: 'Tàu qua cầu sông tiến thẳng vào đường chân trời — phân tích WPM và sửa bài ngay tại trình duyệt.'
        },
        {
            img: '/assets/vn-story-10/c09_bluehour_bridge.webp',
            depth: '/assets/vn-story-10/d09_bluehour_bridge.webp',
            vp: [0.50, 0.46],
            name: 'Phố đêm xanh',
            time: '19:45',
            phase: 'Thành phố',
            dotColor: '#c4b5fd',
            theme: 'vns-theme-starlit',
            kicker: '10 / 10 · ĐÃ TỚI ĐÍCH',
            titleHtml: 'Bước vào bài học <span class="vns-accent">đầu tiên</span> ngay',
            sub: 'Học thử không cần tài khoản — đăng ký miễn phí khi muốn lưu tiến độ.',
            isFinal: true
        }
    ];

    const DEPTH_MODES = [
        { key: 'deep', label: 'Sâu', strength: 0.036 },
        { key: 'mid', label: 'Vừa', strength: 0.020 },
        { key: 'off', label: 'Tắt', strength: 0.0 }
    ];
    const PENTATONIC = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25, 587.33, 659.25, 783.99, 880.00];
    const ROOT_ID = 'vnPortfolio3dRoot';

    // GLSL 2.5D Spatial Photo Shaders with vanishing-point walk-in zoom
    const VERT_SRC = `
        attribute vec2 aPos;
        varying vec2 vUv;
        void main() {
            vUv = vec2(aPos.x * 0.5 + 0.5, 0.5 - aPos.y * 0.5);
            gl_Position = vec4(aPos, 0.0, 1.0);
        }
    `;

    const FRAG_SRC = `
        precision mediump float;
        varying vec2 vUv;
        uniform sampler2D uImg;
        uniform sampler2D uDepth;
        uniform vec2 uOffset;      // normalized mouse tilt (-1..1)
        uniform vec2 uVp;          // scene vanishing point for forward walk-in zoom
        uniform float uStrength;   // parallax depth amount
        uniform float uZoom;       // forward walk-in zoom (>1 walks INTO scene, <1 emerges from far)
        uniform float uAlpha;      // blend opacity
        uniform float uCoverScaleX;
        uniform float uCoverScaleY;
        uniform float uAspectRatio;

        vec2 coverUv(vec2 uv) {
            vec2 c = (uv - uVp) / uZoom + uVp;
            return vec2((c.x - 0.5) * uCoverScaleX + 0.5, (c.y - 0.5) * uCoverScaleY + 0.5);
        }

        void main() {
            vec2 baseUv = coverUv(vUv);

            // 2-step self-refining depth parallax lookup prevents edge tearing
            float d0 = texture2D(uDepth, clamp(baseUv, 0.002, 0.998)).r;
            vec2 shift0 = uOffset * (d0 - 0.36) * uStrength;
            vec2 uv1 = baseUv - vec2(shift0.x, shift0.y * uAspectRatio * 0.65);
            float d1 = texture2D(uDepth, clamp(uv1, 0.002, 0.998)).r;

            vec2 finalUv = baseUv - uOffset * vec2((d1 - 0.36) * uStrength, (d1 - 0.36) * uStrength * 0.62);
            finalUv = clamp(finalUv, 0.003, 0.997);

            vec3 col = texture2D(uImg, finalUv).rgb;

            // Subtle directional 3D volume shading from depth gradient (calm even when still)
            float dx = texture2D(uDepth, clamp(finalUv + vec2(0.012, 0.0), 0.0, 1.0)).r
                     - texture2D(uDepth, clamp(finalUv - vec2(0.012, 0.0), 0.0, 1.0)).r;
            float dy = texture2D(uDepth, clamp(finalUv + vec2(0.0, 0.012), 0.0, 1.0)).r
                     - texture2D(uDepth, clamp(finalUv - vec2(0.0, 0.012), 0.0, 1.0)).r;
            vec3 normal = normalize(vec3(-dx * 4.5, dy * 4.5, 1.0));
            vec3 lightDir = normalize(vec3(0.28 + uOffset.x * 0.45, 0.35 - uOffset.y * 0.35, 0.85));
            float rim = clamp(dot(normal, lightDir), 0.0, 1.0);
            col *= mix(0.91, 1.09, rim) * mix(0.94, 1.07, d1);

            // Subtle aerial depth cooling on far horizon so foreground pops forward in 3D
            float far = (1.0 - d1) * (1.0 - d1);
            col = mix(col, col * vec3(0.96, 0.98, 1.04), far * 0.22);

            gl_FragColor = vec4(col, uAlpha);
        }
    `;

    const STATE = {
        mounted: false,
        isOpen: false,
        mode: 'preview',
        preset: 'drum',
        rafId: 0,
        openRafId: 0,
        bindTimer: 0,
        hasOpenedBefore: false,
        interactionsBound: false,
        depthModeIdx: 0,
        soundOn: false,
        ambientCtx: null,
        ambientGain: null,
        winW: 1280,
        winH: 720,
        maxScroll: 1,
        progress: 0,
        targetProgress: 0,
        mouseX: 0,
        mouseY: 0,
        smoothMX: 0,
        smoothMY: 0,
        audioEl: null,
        playingUrl: '',
        activeChapter: 0,
        lastActiveIdx: -1,
        lastCueHidden: null,
        keyHandler: null,
        lastTs: 0,
        gl: null,
        prog: null,
        loc: {},
        texReady: false,
        scenes: [],
        useFallback: false,
        needsDraw: true
    };

    const DOM = {
        root: null,
        canvas: null,
        fallbackWorld: null,
        fallbackLayers: [],
        bar: null,
        cue: null,
        clockTime: null,
        clockLabel: null,
        clockDot: null,
        pWorld: null,
        ind: null,
        depthBtn: null,
        soundBtn: null,
        panels: [],
        panelVis: [],
        panelInt: [],
        ticks: []
    };

    function clamp01(v) { return v < 0 ? 0 : (v > 1 ? 1 : v); }
    function smoothstep(t) { return t * t * (3 - 2 * t); }

    function requestFrame() {
        STATE.needsDraw = true;
        if (!STATE.rafId && STATE.isOpen) {
            STATE.lastTs = 0;
            STATE.rafId = window.requestAnimationFrame(tick);
        }
    }

    function updateDepthButton() {
        const btn = DOM.depthBtn;
        if (!btn) return;
        const m = DEPTH_MODES[STATE.depthModeIdx];
        btn.classList.toggle('is-on', m.strength > 0);
        btn.title = 'Chỉnh độ sâu 3D (Sâu / Vừa / Tắt)';
        btn.innerHTML = `3D<span class="vns-pill-label">: ${m.label}</span>`;
    }

    function updateSoundButton() {
        const btn = DOM.soundBtn;
        if (!btn) return;
        btn.classList.toggle('is-on', STATE.soundOn);
        btn.setAttribute('aria-pressed', String(STATE.soundOn));
        btn.title = STATE.soundOn ? 'Tắt âm thanh nền' : 'Bật âm thanh gió chiều & đàn tranh';
        btn.innerHTML = STATE.soundOn
            ? '♫<span class="vns-pill-label"> Bật</span>'
            : '♪<span class="vns-pill-label"> Âm</span>';
    }

    function ensureAmbientAudio() {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        if (!STATE.ambientCtx) {
            const ctx = new AC();
            const master = ctx.createGain();
            master.gain.value = 0;
            master.connect(ctx.destination);

            const bufSize = ctx.sampleRate * 2;
            const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
            const data = buf.getChannelData(0);
            let lastOut = 0;
            for (let i = 0; i < bufSize; i++) {
                const white = Math.random() * 2 - 1;
                data[i] = (lastOut + 0.02 * white) / 1.02;
                lastOut = data[i];
            }
            const noise = ctx.createBufferSource();
            noise.buffer = buf;
            noise.loop = true;

            const filter = ctx.createBiquadFilter();
            filter.type = 'lowpass';
            filter.frequency.value = 340;
            const breezeGain = ctx.createGain();
            breezeGain.gain.value = 0.085;
            noise.connect(filter);
            filter.connect(breezeGain);
            breezeGain.connect(master);
            noise.start();

            STATE.ambientCtx = ctx;
            STATE.ambientGain = master;
        }
        return STATE.ambientCtx;
    }

    function setSoundEnabled(on) {
        STATE.soundOn = !!on;
        updateSoundButton();
        if (STATE.soundOn) {
            const ctx = ensureAmbientAudio();
            if (ctx) {
                if (ctx.state === 'suspended') ctx.resume().catch(() => {});
                const now = ctx.currentTime;
                STATE.ambientGain.gain.cancelScheduledValues(now);
                STATE.ambientGain.gain.setTargetAtTime(STATE.playingUrl ? 0.12 : 1.0, now, 0.35);
                playChime(STATE.activeChapter);
            }
        } else if (STATE.ambientCtx && STATE.ambientGain) {
            const now = STATE.ambientCtx.currentTime;
            STATE.ambientGain.gain.cancelScheduledValues(now);
            STATE.ambientGain.gain.setTargetAtTime(0, now, 0.25);
        }
    }

    function playChime(idx) {
        if (!STATE.soundOn || !STATE.ambientCtx || !STATE.ambientGain || STATE.playingUrl) return;
        const ctx = STATE.ambientCtx;
        if (ctx.state === 'suspended') return;
        const freq = PENTATONIC[Math.max(0, Math.min(PENTATONIC.length - 1, idx))];
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.exponentialRampToValueAtTime(0.055, now + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 1.1);
        osc.connect(g);
        g.connect(STATE.ambientGain);
        osc.start(now);
        osc.stop(now + 1.15);
    }

    function createShader(gl, type, src) {
        const s = gl.createShader(type);
        gl.shaderSource(s, src);
        gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
            gl.deleteShader(s);
            return null;
        }
        return s;
    }

    function createTexture(gl, unitFallback) {
        const tex = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(unitFallback));
        return tex;
    }

    function initWebGL() {
        const canvas = DOM.canvas;
        if (!canvas) return false;
        let gl = null;
        try {
            gl = canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'high-performance' })
              || canvas.getContext('experimental-webgl');
        } catch (_) { gl = null; }
        if (!gl) return false;

        const vs = createShader(gl, gl.VERTEX_SHADER, VERT_SRC);
        const fs = createShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
        if (!vs || !fs) return false;

        const prog = gl.createProgram();
        gl.attachShader(prog, vs);
        gl.attachShader(prog, fs);
        gl.linkProgram(prog);
        if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return false;

        const buf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

        const aPos = gl.getAttribLocation(prog, 'aPos');
        gl.enableVertexAttribArray(aPos);
        gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

        gl.useProgram(prog);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

        STATE.gl = gl;
        STATE.prog = prog;
        STATE.loc = {
            uImg: gl.getUniformLocation(prog, 'uImg'),
            uDepth: gl.getUniformLocation(prog, 'uDepth'),
            uOffset: gl.getUniformLocation(prog, 'uOffset'),
            uVp: gl.getUniformLocation(prog, 'uVp'),
            uStrength: gl.getUniformLocation(prog, 'uStrength'),
            uZoom: gl.getUniformLocation(prog, 'uZoom'),
            uAlpha: gl.getUniformLocation(prog, 'uAlpha'),
            uCoverScaleX: gl.getUniformLocation(prog, 'uCoverScaleX'),
            uCoverScaleY: gl.getUniformLocation(prog, 'uCoverScaleY'),
            uAspectRatio: gl.getUniformLocation(prog, 'uAspectRatio')
        };
        gl.uniform1i(STATE.loc.uImg, 0);
        gl.uniform1i(STATE.loc.uDepth, 1);

        STATE.scenes = CHAPTERS.map((ch, idx) => {
            const entry = {
                imgTex: createTexture(gl, [14, 11, 9, 255]),
                depthTex: createTexture(gl, [128, 128, 128, 255]),
                imgW: 16,
                imgH: 9
            };
            const im = new Image();
            im.decoding = 'async';
            im.onload = () => {
                if (!STATE.gl) return;
                entry.imgW = im.naturalWidth || 16;
                entry.imgH = im.naturalHeight || 9;
                gl.bindTexture(gl.TEXTURE_2D, entry.imgTex);
                gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im);
                if (idx === 0) STATE.texReady = true;
                requestFrame();
            };
            im.src = ch.img;

            const dp = new Image();
            dp.decoding = 'async';
            dp.onload = () => {
                if (!STATE.gl) return;
                gl.bindTexture(gl.TEXTURE_2D, entry.depthTex);
                gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, dp);
                requestFrame();
            };
            dp.src = ch.depth;
            return entry;
        });

        return true;
    }

    function measureLayout() {
        const root = DOM.root || document.getElementById(ROOT_ID);
        STATE.winW = window.innerWidth || 1280;
        STATE.winH = window.innerHeight || 720;
        if (root) {
            STATE.maxScroll = Math.max(1, root.scrollHeight - root.clientHeight);
        }
        if (DOM.canvas && STATE.gl) {
            const lowMem = (navigator.deviceMemory || 8) <= 4;
            const dpr = lowMem ? 1 : Math.min(window.devicePixelRatio || 1, 1.25);
            const cw = Math.round(STATE.winW * dpr);
            const ch = Math.round(STATE.winH * dpr);
            if (DOM.canvas.width !== cw || DOM.canvas.height !== ch) {
                DOM.canvas.width = cw;
                DOM.canvas.height = ch;
                STATE.gl.viewport(0, 0, cw, ch);
            }
        }
        requestFrame();
    }

    function buildMarkup() {
        const fallbackHtml = CHAPTERS.map((ch, idx) => `
            <div id="vnsFb${idx}" class="vns-fallback-layer">
                <img src="${ch.img}" alt="${ch.name}" ${idx === 0 ? 'fetchpriority="high"' : ''} loading="eager">
            </div>
        `).join('');

        const panelsHtml = CHAPTERS.map((ch, idx) => {
            const subHtml = ch.sub ? `<p class="vns-chapter-sub">${ch.sub}</p>` : '';
            const titleTag = ch.isHero
                ? `<h1 class="vns-hero-title">${ch.titleHtml}</h1>`
                : `<h2 class="vns-chapter-title">${ch.titleHtml}</h2>`;
            const heroCta = ch.isHero ? `
                <div class="vns-cta-row">
                    <button type="button" id="vn3dHeroGuestTrialBtn" class="vns-btn vns-btn--crimson vns-btn-lg" onclick="window.VnPortfolio3D.enterGuestTrial()">
                        <span>Học thử ngay (không cần đăng nhập) →</span>
                    </button>
                    <button type="button" id="vn3dHeroLoginBtn" class="vns-btn vns-btn--ghost vns-btn-lg" onclick="window.VnPortfolio3D.triggerAuth('login')">
                        <span>Đăng nhập</span>
                    </button>
                </div>
            ` : '';
            const audioHtml = ch.audio ? `
                <div class="vns-audio-strip">
                    ${ch.audio.map((item) => `
                        <div class="vns-audio-item">
                            <div>
                                <div class="vns-audio-meta-title">${item.title}</div>
                                <div class="vns-audio-meta-sub">${item.sub}</div>
                            </div>
                            <button type="button" class="vns-btn ${item.primary ? 'vns-btn--crimson' : 'vns-btn--ghost'}" onclick="window.VnPortfolio3D.toggleSampleAudio('${item.url}', this)">▶ Nghe thử</button>
                        </div>
                    `).join('')}
                </div>
            ` : '';
            const finalCta = ch.isFinal ? `
                <div class="vns-cta-row">
                    <button type="button" id="vn3dHeroRegisterBtn" class="vns-btn vns-btn--crimson vns-btn-lg" onclick="window.VnPortfolio3D.triggerAuth('register')">
                        <span>Đăng ký miễn phí →</span>
                    </button>
                    <button type="button" class="vns-btn vns-btn--gold vns-btn-lg" onclick="window.VnPortfolio3D.enterGuestTrial()">
                        <span>Vào học thử ngay</span>
                    </button>
                </div>
            ` : '';

            return `
                <div id="vnsPanel${idx}" class="vns-panel ${ch.theme}${idx === 0 ? ' is-vis is-interactive' : ''}">
                    <div class="vns-panel-inner">
                        <span class="vns-kicker">★ ${ch.kicker}</span>
                        ${titleTag}
                        ${subHtml}
                        ${heroCta}
                        ${audioHtml}
                        ${finalCta}
                    </div>
                </div>
            `;
        }).join('');

        const ticksHtml = CHAPTERS.map((ch, idx) =>
            `<button type="button" class="vns-tick${idx === 0 ? ' is-active' : ''}" data-vns-idx="${idx}" data-tip="${idx + 1}. ${ch.name}" aria-label="Chặng ${idx + 1}: ${ch.name}"></button>`
        ).join('');

        return `
            <div class="vns-progress-track" aria-hidden="true"><div id="vnStoryProgressBar" class="vns-progress-bar"></div></div>

            <div class="vns-clock-badge" aria-hidden="true">
                <span id="vnsClockDot" class="vns-clock-dot"></span>
                <span id="vnsClockTime" class="vns-clock-time">06:30</span>
                <span id="vnsClockLabel" class="vns-clock-label">· Làng quê</span>
            </div>

            <div class="vns-scroll-track">
                <div class="vns-stage">
                    <div id="vnsFallbackWorld" class="vns-fallback-world">${fallbackHtml}</div>
                    <canvas id="vnSpatialCanvas" aria-hidden="true"></canvas>
                    <div class="vns-scrim" aria-hidden="true"></div>
                    <div class="vns-panel-stage">
                        <div id="vnsPanelWorld" class="vns-panel-world">
                            ${panelsHtml}
                        </div>
                    </div>
                </div>
            </div>

            <div id="vnsScrollCue" class="vns-scroll-cue" aria-hidden="true">↓ Lướt để đi xuyên 10 cảnh</div>

            <div class="vns-nav-rail" aria-label="Điều khiển 10 cảnh 3D">
                <button type="button" id="vnsPrevBtn" class="vns-step-btn" aria-label="Cảnh trước">‹</button>
                <div class="vns-ticks">${ticksHtml}</div>
                <button type="button" id="vnsNextBtn" class="vns-step-btn" aria-label="Cảnh sau">›</button>
                <span id="vnsChapterInd" class="vns-chapter-indicator">01/10<span class="vns-chapter-label-text"> · Cổng tre</span></span>
                <button type="button" id="vnsSoundToggle" class="vns-rail-pill" aria-label="Bật hoặc tắt âm thanh nền">♪<span class="vns-pill-label"> Âm</span></button>
                <button type="button" id="vnsDepthToggle" class="vns-rail-pill is-on" aria-label="Chỉnh độ sâu 3D">3D<span class="vns-pill-label">: Sâu</span></button>
            </div>
        `;
    }

    function cacheDom(root) {
        DOM.root = root;
        DOM.canvas = document.getElementById('vnSpatialCanvas');
        DOM.fallbackWorld = document.getElementById('vnsFallbackWorld');
        DOM.bar = document.getElementById('vnStoryProgressBar');
        DOM.cue = document.getElementById('vnsScrollCue');
        DOM.clockTime = document.getElementById('vnsClockTime');
        DOM.clockLabel = document.getElementById('vnsClockLabel');
        DOM.clockDot = document.getElementById('vnsClockDot');
        DOM.pWorld = document.getElementById('vnsPanelWorld');
        DOM.ind = document.getElementById('vnsChapterInd');
        DOM.depthBtn = document.getElementById('vnsDepthToggle');
        DOM.soundBtn = document.getElementById('vnsSoundToggle');
        DOM.ticks = Array.from(root.querySelectorAll('.vns-tick'));
        DOM.fallbackLayers = [];
        DOM.panels = [];
        DOM.panelVis = [];
        DOM.panelInt = [];

        for (let i = 0; i < CHAPTERS.length; i++) {
            DOM.fallbackLayers.push(document.getElementById(`vnsFb${i}`));
            DOM.panels.push(document.getElementById(`vnsPanel${i}`));
            DOM.panelVis.push(i === 0);
            DOM.panelInt.push(i === 0);
        }
        STATE.lastActiveIdx = -1;
        STATE.lastCueHidden = null;
    }

    function stopSampleAudio() {
        if (STATE.audioEl) {
            try { STATE.audioEl.pause(); } catch (_) {}
            STATE.audioEl = null;
        }
        STATE.playingUrl = '';
        if (STATE.ambientCtx && STATE.ambientGain && STATE.soundOn) {
            STATE.ambientGain.gain.setTargetAtTime(1.0, STATE.ambientCtx.currentTime, 0.3);
        }
        if (DOM.root) {
            DOM.root.querySelectorAll('.vns-audio-item.is-playing').forEach((el) => el.classList.remove('is-playing'));
            DOM.root.querySelectorAll('[onclick*="toggleSampleAudio"]').forEach((btn) => { btn.textContent = '▶ Nghe thử'; });
        }
    }

    function drawWebGLScene(idx, alpha, zoom, strength) {
        const gl = STATE.gl;
        const sc = STATE.scenes[idx];
        const ch = CHAPTERS[idx];
        if (!gl || !sc || !ch || alpha <= 0.002) return;

        const viewAspect = (STATE.winW || 1280) / Math.max(1, STATE.winH || 720);
        const imgAspect = sc.imgW / Math.max(1, sc.imgH);
        let sx = 1.0, sy = 1.0;
        if (viewAspect > imgAspect) {
            sy = imgAspect / viewAspect;
        } else {
            sx = viewAspect / imgAspect;
        }
        // Safe crop margin prevents parallax & emerging zoom from pulling past borders
        const safeMargin = 1.0 + strength * 2.15;
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, sc.imgTex);
        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, sc.depthTex);

        gl.uniform2f(STATE.loc.uOffset, STATE.smoothMX, STATE.smoothMY);
        gl.uniform2f(STATE.loc.uVp, ch.vp[0], ch.vp[1]);
        gl.uniform1f(STATE.loc.uStrength, strength);
        gl.uniform1f(STATE.loc.uZoom, zoom * safeMargin);
        gl.uniform1f(STATE.loc.uAlpha, alpha);
        gl.uniform1f(STATE.loc.uCoverScaleX, sx);
        gl.uniform1f(STATE.loc.uCoverScaleY, sy);
        gl.uniform1f(STATE.loc.uAspectRatio, viewAspect);

        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }

    function renderFrame() {
        const n = CHAPTERS.length;
        const p = STATE.progress;
        const fIdx = p * (n - 1);
        const i0 = Math.max(0, Math.min(n - 1, Math.floor(fIdx)));
        const i1 = Math.min(n - 1, i0 + 1);
        const rawT = clamp01(fIdx - i0);
        const t = smoothstep(rawT);
        const activeIdx = Math.max(0, Math.min(n - 1, Math.round(fIdx)));
        STATE.activeChapter = activeIdx;

        if (DOM.bar) DOM.bar.style.transform = `scaleX(${p.toFixed(4)})`;

        const hideCue = p > 0.025;
        if (DOM.cue && hideCue !== STATE.lastCueHidden) {
            STATE.lastCueHidden = hideCue;
            DOM.cue.classList.toggle('is-hidden', hideCue);
        }

        const strength = DEPTH_MODES[STATE.depthModeIdx].strength;

        if (!STATE.useFallback && STATE.gl) {
            const gl = STATE.gl;
            gl.clearColor(0.043, 0.035, 0.027, 1.0);
            gl.clear(gl.COLOR_BUFFER_BIT);
            // TRUE forward walk-in transition straight into each scene's vanishing point:
            // Outgoing scene walks forward (1.00 -> 1.44); incoming emerges from ahead (0.94 -> 1.00)
            const outZoom = 1.0 + Math.pow(rawT, 1.15) * 0.44;
            const inZoom = 0.94 + t * 0.06;
            const blend = smoothstep(clamp01((rawT - 0.14) / 0.72));
            drawWebGLScene(i0, 1.0, outZoom, strength);
            if (i1 !== i0 && blend > 0.002) {
                drawWebGLScene(i1, blend, inZoom, strength);
            }
        } else {
            for (let i = 0; i < n; i++) {
                const el = DOM.fallbackLayers[i];
                if (!el) continue;
                const d = fIdx - i;
                if (Math.abs(d) > 1.05) {
                    el.style.opacity = '0';
                } else {
                    const op = d < 0 ? smoothstep(clamp01(1 + d)) : smoothstep(clamp01(1 - d));
                    const sc = d < 0 ? 0.95 + (1 + d) * 0.05 : 1.0 + d * 0.28;
                    el.style.opacity = op.toFixed(3);
                    el.style.transform = `translate3d(${(-STATE.smoothMX * 14).toFixed(1)}px, ${(-STATE.smoothMY * 10).toFixed(1)}px, 0) scale(${sc.toFixed(3)})`;
                }
            }
        }

        if (DOM.pWorld) {
            const ptx = STATE.smoothMX * (strength > 0 ? 14 : 0);
            const pty = STATE.smoothMY * (strength > 0 ? 9 : 0);
            DOM.pWorld.style.transform = `translate3d(${ptx.toFixed(1)}px, ${pty.toFixed(1)}px, 0)`;
        }

        for (let i = 0; i < n; i++) {
            const panel = DOM.panels[i];
            if (!panel) continue;
            const d = fIdx - i;
            const ad = Math.abs(d);
            const isVis = ad <= 0.56;
            if (isVis !== DOM.panelVis[i]) {
                DOM.panelVis[i] = isVis;
                panel.classList.toggle('is-vis', isVis);
            }
            if (isVis) {
                const op = smoothstep(clamp01(1 - ad / 0.42));
                const isInt = op > 0.45;
                if (isInt !== DOM.panelInt[i]) {
                    DOM.panelInt[i] = isInt;
                    panel.classList.toggle('is-interactive', isInt);
                }
                const y = -d * 22;
                const sc = d > 0 ? (1 + d * 0.10) : (1 + d * 0.06);
                panel.style.opacity = op.toFixed(3);
                panel.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) scale(${sc.toFixed(3)})`;
            }
        }

        if (activeIdx !== STATE.lastActiveIdx) {
            const hadPrev = STATE.lastActiveIdx !== -1;
            STATE.lastActiveIdx = activeIdx;
            const ch = CHAPTERS[activeIdx];
            for (let i = 0; i < DOM.ticks.length; i++) {
                DOM.ticks[i].classList.toggle('is-active', i === activeIdx);
                DOM.ticks[i].classList.toggle('is-passed', i < activeIdx);
            }
            if (DOM.ind) {
                const num = String(activeIdx + 1).padStart(2, '0');
                DOM.ind.innerHTML = `${num}/10<span class="vns-chapter-label-text"> · ${ch.name}</span>`;
            }
            if (DOM.clockTime) DOM.clockTime.textContent = ch.time;
            if (DOM.clockLabel) DOM.clockLabel.textContent = `· ${ch.phase}`;
            if (DOM.clockDot) {
                DOM.clockDot.style.background = ch.dotColor;
                DOM.clockDot.style.boxShadow = `0 0 8px ${ch.dotColor}`;
            }
            if (hadPrev) playChime(activeIdx);
        }
    }

    function tick(ts) {
        if (!STATE.isOpen) {
            STATE.rafId = 0;
            return;
        }
        const now = ts || performance.now();
        const dt = STATE.lastTs ? Math.min(0.05, Math.max(0.001, (now - STATE.lastTs) * 0.001)) : (1 / 60);
        STATE.lastTs = now;

        const pFactor = 1 - Math.exp(-11.0 * dt);
        const mFactor = 1 - Math.exp(-7.5 * dt);

        const prevP = STATE.progress;
        const prevMX = STATE.smoothMX;
        const prevMY = STATE.smoothMY;

        STATE.progress += (STATE.targetProgress - STATE.progress) * pFactor;
        if (Math.abs(STATE.targetProgress - STATE.progress) < 0.0004) STATE.progress = STATE.targetProgress;

        STATE.smoothMX += (STATE.mouseX - STATE.smoothMX) * mFactor;
        STATE.smoothMY += (STATE.mouseY - STATE.smoothMY) * mFactor;
        if (Math.abs(STATE.mouseX - STATE.smoothMX) < 0.001) STATE.smoothMX = STATE.mouseX;
        if (Math.abs(STATE.mouseY - STATE.smoothMY) < 0.001) STATE.smoothMY = STATE.mouseY;

        renderFrame();

        const stillMoving =
            STATE.needsDraw ||
            Math.abs(STATE.targetProgress - STATE.progress) > 0.0004 ||
            Math.abs(STATE.mouseX - STATE.smoothMX) > 0.001 ||
            Math.abs(STATE.mouseY - STATE.smoothMY) > 0.001 ||
            STATE.progress !== prevP ||
            STATE.smoothMX !== prevMX ||
            STATE.smoothMY !== prevMY;
        STATE.needsDraw = false;

        if (stillMoving) {
            STATE.rafId = window.requestAnimationFrame(tick);
        } else {
            STATE.rafId = 0;
        }
    }

    function jumpToChapter(idx) {
        const root = DOM.root || document.getElementById(ROOT_ID);
        if (!root) return;
        const clamped = Math.max(0, Math.min(CHAPTERS.length - 1, idx));
        const frac = clamped / (CHAPTERS.length - 1);
        STATE.maxScroll = Math.max(1, root.scrollHeight - root.clientHeight);
        root.scrollTo({ top: frac * STATE.maxScroll, behavior: 'smooth' });
        requestFrame();
    }

    function startLoop() {
        updateDepthButton();
        updateSoundButton();
        measureLayout();
        requestFrame();
    }

    function stopLoop() {
        if (STATE.rafId) {
            window.cancelAnimationFrame(STATE.rafId);
            STATE.rafId = 0;
        }
        if (STATE.openRafId) {
            window.cancelAnimationFrame(STATE.openRafId);
            STATE.openRafId = 0;
        }
        if (STATE.bindTimer) {
            window.clearTimeout(STATE.bindTimer);
            STATE.bindTimer = 0;
        }
        if (STATE.soundOn && STATE.ambientCtx && STATE.ambientGain) {
            STATE.ambientGain.gain.setTargetAtTime(0, STATE.ambientCtx.currentTime, 0.2);
        }
    }

    function normalizeWheelDelta(e) {
        let dy = e.deltaY || 0;
        if (e.deltaMode === 1) dy *= 34;
        else if (e.deltaMode === 2) dy *= STATE.winH;
        return dy;
    }

    function bindInteractions(root) {
        root.addEventListener('scroll', () => {
            STATE.maxScroll = Math.max(1, root.scrollHeight - root.clientHeight);
            STATE.targetProgress = clamp01(root.scrollTop / STATE.maxScroll);
            requestFrame();
        }, { passive: true });

        root.addEventListener('wheel', (e) => {
            if (!STATE.isOpen) return;
            const target = e.target;
            const isOverFixedChrome = !!(target && target.closest && target.closest('.vns-nav-rail, .vns-audio-strip, .vns-btn'));
            if (isOverFixedChrome) {
                const dy = normalizeWheelDelta(e);
                if (dy !== 0) {
                    e.preventDefault();
                    STATE.maxScroll = Math.max(1, root.scrollHeight - root.clientHeight);
                    root.scrollTop = Math.max(0, Math.min(STATE.maxScroll, root.scrollTop + dy));
                    STATE.targetProgress = clamp01(root.scrollTop / STATE.maxScroll);
                    requestFrame();
                }
            }
        }, { passive: false });

        root.addEventListener('mousemove', (e) => {
            STATE.mouseX = ((e.clientX / (STATE.winW || 1)) - 0.5) * 2;
            STATE.mouseY = ((e.clientY / (STATE.winH || 1)) - 0.5) * 2;
            requestFrame();
        }, { passive: true });

        root.addEventListener('mouseleave', () => {
            STATE.mouseX = 0;
            STATE.mouseY = 0;
            requestFrame();
        });

        DOM.ticks.forEach((btn) => {
            btn.addEventListener('click', () => {
                jumpToChapter(Number(btn.getAttribute('data-vns-idx')) || 0);
            });
        });

        const prevBtn = document.getElementById('vnsPrevBtn');
        const nextBtn = document.getElementById('vnsNextBtn');
        if (prevBtn) prevBtn.addEventListener('click', () => jumpToChapter(STATE.activeChapter - 1));
        if (nextBtn) nextBtn.addEventListener('click', () => jumpToChapter(STATE.activeChapter + 1));

        if (DOM.soundBtn) {
            DOM.soundBtn.addEventListener('click', () => setSoundEnabled(!STATE.soundOn));
        }

        if (DOM.depthBtn) {
            DOM.depthBtn.addEventListener('click', () => {
                STATE.depthModeIdx = (STATE.depthModeIdx + 1) % DEPTH_MODES.length;
                updateDepthButton();
                requestFrame();
            });
        }

        if (!STATE.keyHandler) {
            STATE.keyHandler = (e) => {
                if (!STATE.isOpen) return;
                if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === 'PageDown') {
                    e.preventDefault();
                    jumpToChapter(STATE.activeChapter + 1);
                } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft' || e.key === 'PageUp') {
                    e.preventDefault();
                    jumpToChapter(STATE.activeChapter - 1);
                }
            };
            window.addEventListener('keydown', STATE.keyHandler);
        }

        window.addEventListener('resize', () => {
            if (STATE.isOpen) measureLayout();
        }, { passive: true });
    }

    const VnPortfolio3D = {
        init() {
            const root = document.getElementById(ROOT_ID);
            if (!root) return false;
            if (!STATE.mounted) {
                root.innerHTML = buildMarkup();
                cacheDom(root);
                const glOk = initWebGL();
                STATE.useFallback = !glOk;
                if (STATE.useFallback && DOM.fallbackWorld) {
                    DOM.fallbackWorld.classList.add('is-active');
                    if (DOM.canvas) DOM.canvas.style.display = 'none';
                }
                STATE.mounted = true;
            }
            return true;
        },

        setPreset(preset) {
            if (!['drum', 'star', 'dual'].includes(preset)) return;
            STATE.preset = preset;
        },

        triggerAuth(tab) {
            stopSampleAudio();
            if (typeof window.openAuthModal === 'function') {
                window.openAuthModal(tab === 'register' ? 'register' : 'login');
            }
        },

        toggleSampleAudio(url, btnEl) {
            const wasSame = STATE.playingUrl === url;
            stopSampleAudio();
            if (wasSame) return;

            const audio = new Audio(url);
            STATE.audioEl = audio;
            STATE.playingUrl = url;
            if (STATE.ambientCtx && STATE.ambientGain && STATE.soundOn) {
                STATE.ambientGain.gain.setTargetAtTime(0.12, STATE.ambientCtx.currentTime, 0.25);
            }
            if (btnEl) btnEl.textContent = '⏸ Tạm dừng';
            const row = btnEl && btnEl.closest('.vns-audio-item');
            if (row) row.classList.add('is-playing');
            audio.onended = () => stopSampleAudio();
            audio.onerror = () => {
                stopSampleAudio();
                if (typeof window.showToast === 'function') {
                    window.showToast('Không tải được file audio mẫu lúc này.');
                }
            };
            audio.play().catch(() => stopSampleAudio());
        },

        open(opts = {}) {
            if (!this.init()) return;
            const root = DOM.root || document.getElementById(ROOT_ID);
            if (!root) return;

            const nextMode = opts.mode === 'gate' ? 'gate' : 'preview';
            if (STATE.isOpen && STATE.mode === nextMode && !root.classList.contains('hidden')) return;

            STATE.mode = nextMode;
            STATE.isOpen = true;
            root.classList.remove('hidden');
            if (STATE.hasOpenedBefore) {
                root.scrollTop = 0;
                STATE.progress = 0;
                STATE.targetProgress = 0;
            }
            STATE.hasOpenedBefore = true;

            document.body.style.overflow = 'hidden';
            if (STATE.openRafId) window.cancelAnimationFrame(STATE.openRafId);
            STATE.openRafId = window.requestAnimationFrame(() => {
                STATE.openRafId = 0;
                if (!STATE.isOpen) return;
                startLoop();
                if (!STATE.interactionsBound) {
                    STATE.bindTimer = window.setTimeout(() => {
                        STATE.bindTimer = 0;
                        if (!STATE.interactionsBound && STATE.isOpen) {
                            STATE.interactionsBound = true;
                            bindInteractions(root);
                        }
                    }, 80);
                }
            });
        },

        enterGuestTrial() {
            stopSampleAudio();
            try { sessionStorage.setItem('vn3d_guest_trial_dismissed', '1'); } catch (e) {}
            this.close();
            if (typeof window.switchTab === 'function') window.switchTab('hom-nay');
            if (typeof window.showToast === 'function') {
                window.showToast('✨ Chế độ Học thử: bạn có thể học mọi bài miễn phí, đăng nhập khi muốn lưu tiến độ!');
            }
        },

        close() {
            stopSampleAudio();
            const root = DOM.root || document.getElementById(ROOT_ID);
            if (!root) return;
            if (STATE.mode === 'gate') {
                try { sessionStorage.setItem('vn3d_guest_trial_dismissed', '1'); } catch (e) {}
            }
            STATE.isOpen = false;
            stopLoop();
            root.classList.add('hidden');
            document.body.style.overflow = '';
            if (window.location.hash === '#portfolio-3d') {
                try { history.replaceState(null, '', '#hom-nay'); } catch (e) {}
            }
        },

        isOpen() { return STATE.isOpen; },
        getMode() { return STATE.mode; },
        getPreset() { return STATE.preset; }
    };

    window.VnPortfolio3D = VnPortfolio3D;

    const handleHash = () => {
        if (window.location.hash === '#portfolio-3d') {
            const isAuth = !!(window.currentUserAccount || localStorage.getItem('cung_dang_session_user'));
            VnPortfolio3D.open({ mode: isAuth ? 'preview' : 'gate' });
        }
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', handleHash);
    } else {
        handleHash();
    }
    window.addEventListener('hashchange', handleHash);
})();
