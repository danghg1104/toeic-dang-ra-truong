/**
 * 3D "Tự hào Việt Nam" Portfolio Showcase — Warm Beige Minimalist Heritage Edition
 * Procedural 3D Projection Canvas (Antique Bronze Dong Son Drum & Lac Hong Star)
 * Interactive CSS 3D tilt cards, zero external CDN dependencies, 100% grounded platform facts.
 */
(function () {
    'use strict';

    const STATE = {
        mounted: false,
        isOpen: false,
        mode: 'preview', // 'preview' | 'gate'
        preset: 'drum',  // 'drum' | 'star' | 'dual'
        rafId: 0,
        lastTs: 0,
        yaw: 0.28,
        pitch: 0.54,
        targetYaw: 0.28,
        targetPitch: 0.54,
        autoSpin: 0.0036,
        dragging: false,
        dragStartX: 0,
        dragStartY: 0,
        cursorX: -999,
        cursorY: -999,
        smoothCursorX: -999,
        smoothCursorY: -999,
        cursorNormX: 0,
        cursorNormY: 0,
        particles: [],
        ambientNodes: [],
        reducedMotion: false,
        boxW: 480,
        boxH: 380,
        winW: 1280,
        winH: 720,
        heroCanvas: null,
        heroCtx: null,
        ambCanvas: null,
        ambCtx: null,
        haloEl: null,
        spinTimer: 0,
        openRafId: 0,
        bindTimer: 0,
        hasOpenedBefore: false,
        interactionsBound: false,
        lastDrawTs: 0,
        pointerMoveAt: 0
    };

    const ROOT_ID = 'vnPortfolio3dRoot';

    function isReducedMotion() {
        return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    }

    function buildMarkup() {
        return `
            <canvas id="vnPortfolio3dAmbientCanvas" aria-hidden="true"></canvas>
            <div id="vn3dCursorHalo" aria-hidden="true"></div>
            <div class="vn3d-shell">
                <nav class="vn3d-topbar" aria-label="Điều hướng Portfolio 3D">
                    <div class="vn3d-brand">
                        <img src="/assets/vn/logo-vietnam-sm.webp?v=vn4" alt="Biểu tượng TOEIC &amp; THPT Việt Nam" width="34" height="24" class="vn3d-brand-logo" decoding="async">
                        <div class="min-w-0">
                            <div class="vn3d-brand-title">VieNT-U · Việt Nam</div>
                            <div class="vn3d-brand-sub">Học thuật Tự chủ · 0% API Phụ thuộc</div>
                        </div>
                    </div>
                    <div class="vn3d-nav-actions">
                        <button type="button" id="vn3dClosePreviewBtn" class="vn3d-btn vn3d-btn--ghost" onclick="window.VnPortfolio3D.close()">
                            <span>Vào app →</span>
                        </button>
                        <button type="button" class="vn3d-btn vn3d-btn--ghost vn3d-hide-xs" onclick="window.VnPortfolio3D.triggerAuth('login')">
                            <span>Đăng nhập</span>
                        </button>
                        <button type="button" class="vn3d-btn vn3d-btn--crimson" onclick="window.VnPortfolio3D.triggerAuth('register')">
                            <span>Đăng ký</span>
                        </button>
                    </div>
                </nav>

                <section class="vn3d-hero">
                    <div>
                        <span class="vn3d-kicker">
                            <span class="vn3d-kicker-star" aria-hidden="true">★</span>
                            TỰ HÀO VIỆT NAM · HỌC THUẬT TỰ CHỦ
                        </span>
                        <h1 class="vn3d-hero-title">
                            Chinh phục <span class="vn3d-hero-title-accent">990 TOEIC, C2 CEFR &amp; 10.0 THPT</span> theo cách vững chắc
                        </h1>
                        <p class="vn3d-hero-desc">
                            Ba hệ lộ trình độc lập theo đúng mục tiêu của bạn, từ vựng học thuật B2–C2 chuyên sâu, tự chấm Nói &amp; Viết ngay trên trình duyệt không tốn API ngoài.
                        </p>
                        <div class="vn3d-hero-cta-row">
                            <button type="button" id="vn3dHeroRegisterBtn" class="vn3d-btn vn3d-btn--crimson vn3d-btn-lg" onclick="window.VnPortfolio3D.triggerAuth('register')">
                                <span>Đăng ký miễn phí →</span>
                            </button>
                            <button type="button" id="vn3dHeroLoginBtn" class="vn3d-btn vn3d-btn--ghost vn3d-btn-lg" onclick="window.VnPortfolio3D.triggerAuth('login')">
                                <span>Đã có tài khoản · Đăng nhập</span>
                            </button>
                            <button type="button" id="vn3dHeroGuestTrialBtn" class="vn3d-btn vn3d-btn--ghost vn3d-btn-lg" onclick="window.VnPortfolio3D.enterGuestTrial()">
                                <span>Học thử ngay (không cần đăng nhập) →</span>
                            </button>
                        </div>
                    </div>

                    <div class="vn3d-stage-wrap">
                        <div class="vn3d-stage-card">
                            <div id="vnPortfolio3dCanvasBox" class="vn3d-canvas-box">
                                <canvas id="vnPortfolio3dCanvas" aria-label="Mô hình 3D Trống đồng Đông Sơn và Sao vàng Lạc Việt"></canvas>
                            </div>
                        </div>
                    </div>
                </section>

                <section class="vn3d-section vn3d-scroll-reveal">
                    <div class="vn3d-section-head">
                        <div class="vn3d-section-kicker">4 Trụ cột Chính</div>
                        <h2 class="vn3d-section-title">Gọn gàng, thực chất và tự chủ hoàn toàn</h2>
                    </div>
                    <div class="vn3d-bento-grid">
                        <article class="vn3d-tilt-card">
                            <div class="vn3d-pop">
                                <div class="vn3d-card-top">
                                    <span class="vn3d-card-badge">3 Trục Đào Tạo</span>
                                    <span class="vn3d-card-icon"><i class="fa-solid fa-route" aria-hidden="true"></i></span>
                                </div>
                                <h3 class="vn3d-card-title">3 Lộ trình Độc lập: TOEIC · CEFR · THPT</h3>
                                <p class="vn3d-card-desc">Chọn 1 trong 3 hệ học rõ ràng: TOEIC 10 chặng (0 → 990 · 254 bài), CEFR 6 chặng (A1 → C2 · 192 bước) hoặc Tốt nghiệp THPT 10 chặng (360 bước lặp xoắn ốc).</p>
                            </div>
                        </article>

                        <article class="vn3d-tilt-card">
                            <div class="vn3d-pop">
                                <div class="vn3d-card-top">
                                    <span class="vn3d-card-badge">Chấm Cục bộ</span>
                                    <span class="vn3d-card-icon"><i class="fa-solid fa-microphone-lines" aria-hidden="true"></i></span>
                                </div>
                                <h3 class="vn3d-card-title">Tự chấm Nói &amp; Viết 0% API ngoài</h3>
                                <p class="vn3d-card-desc">Phân tích tốc độ nói WPM, âm đuôi (-s/-ed/-t), từ khóa và bố cục bài viết trực tiếp tại máy người học theo chuẩn thời gian thực.</p>
                            </div>
                        </article>

                        <article class="vn3d-tilt-card">
                            <div class="vn3d-pop">
                                <div class="vn3d-card-top">
                                    <span class="vn3d-card-badge">Kho Dữ liệu Lõi</span>
                                    <span class="vn3d-card-icon"><i class="fa-solid fa-layer-group" aria-hidden="true"></i></span>
                                </div>
                                <h3 class="vn3d-card-title">10 Đề ETS 2026 &amp; Ngữ pháp X-Ray</h3>
                                <p class="vn3d-card-desc">Tích hợp 30 Bẫy Kinh điển TOEIC, Nghe chép chính tả nội bộ và chế độ thi thử bấm giờ CBT hoàn toàn ngoại tuyến.</p>
                            </div>
                        </article>

                        <article class="vn3d-tilt-card">
                            <div class="vn3d-pop">
                                <div class="vn3d-card-top">
                                    <span class="vn3d-card-badge">Ghi nhớ &amp; PvP</span>
                                    <span class="vn3d-card-icon"><i class="fa-solid fa-trophy" aria-hidden="true"></i></span>
                                </div>
                                <h3 class="vn3d-card-title">Thuật toán FSRS v5 &amp; Đấu trường 1v1</h3>
                                <p class="vn3d-card-desc">Tự động gom từ sai vào hàng đợi ôn lặp FSRS v5, đi kèm Đấu trường PvP tốc độ và Sổ tay Take Note cá nhân.</p>
                            </div>
                        </article>
                    </div>
                </section>

                <section class="vn3d-section vn3d-scroll-reveal">
                    <div class="vn3d-section-head">
                        <div class="vn3d-section-kicker">Bản sắc Tự hào Việt Nam</div>
                        <h2 class="vn3d-section-title">Di sản văn hóa đồng hành cùng từng chặng học</h2>
                    </div>
                    <div class="vn3d-heritage-grid">
                        <div class="vn3d-heritage-card">
                            <div class="vn3d-heritage-img-wrap">
                                <img src="/assets/vn/sticker-dongson.png" alt="Cổ vật Lạc Việt" class="vn3d-heritage-img" loading="lazy" decoding="async">
                            </div>
                            <div class="vn3d-heritage-name">Bản lĩnh Lạc Việt</div>
                            <div class="vn3d-heritage-sub">Vững bước qua 10 chặng TOEIC.</div>
                        </div>
                        <div class="vn3d-heritage-card">
                            <div class="vn3d-heritage-img-wrap">
                                <img src="/assets/vn/sticker-cay.png" alt="Di sản ngàn năm" class="vn3d-heritage-img" loading="lazy" decoding="async">
                            </div>
                            <div class="vn3d-heritage-name">Gốc rễ Di sản</div>
                            <div class="vn3d-heritage-sub">Chắc nền CEFR từ A1 đến C2.</div>
                        </div>
                        <div class="vn3d-heritage-card">
                            <div class="vn3d-heritage-img-wrap">
                                <img src="/assets/vn/sticker-caphe.png" alt="Cà phê sữa đá luyện đề" class="vn3d-heritage-img" loading="lazy" decoding="async">
                            </div>
                            <div class="vn3d-heritage-name">Cà phê Luyện đề</div>
                            <div class="vn3d-heritage-sub">5 nhiệm vụ ngắn gọn mỗi ngày.</div>
                        </div>
                        <div class="vn3d-heritage-card">
                            <div class="vn3d-heritage-img-wrap">
                                <img src="/assets/vn/sticker-mucoi.png" alt="Mũ cối kiên cường" class="vn3d-heritage-img" loading="lazy" decoding="async">
                            </div>
                            <div class="vn3d-heritage-name">Mũ cối Kiên cường</div>
                            <div class="vn3d-heritage-sub">Tự tin chinh phục chuẩn đầu ra.</div>
                        </div>
                    </div>
                </section>

                <section class="vn3d-footer-cta vn3d-scroll-reveal">
                    <div>
                        <h2 class="vn3d-footer-title">Sẵn sàng bắt đầu lộ trình TOEIC, CEFR hoặc THPT của bạn?</h2>
                        <p class="vn3d-footer-sub">Đăng ký nhanh để lưu tiến độ 254 bài TOEIC, 192 bước CEFR và 360 bước THPT Quốc gia.</p>
                    </div>
                    <div class="vn3d-nav-actions">
                        <button type="button" class="vn3d-btn vn3d-btn--bronze vn3d-btn-lg" onclick="window.VnPortfolio3D.triggerAuth('login')">
                            <span>Đăng nhập</span>
                        </button>
                        <button type="button" class="vn3d-btn vn3d-btn--crimson vn3d-btn-lg" onclick="window.VnPortfolio3D.triggerAuth('register')">
                            <span>Đăng ký ngay →</span>
                        </button>
                    </div>
                </section>
            </div>
        `;
    }

    function initParticles() {
        const list = [];
        for (let i = 0; i < 20; i++) {
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.acos(2 * Math.random() - 1);
            const r = 132 + Math.random() * 75;
            list.push({
                x: r * Math.sin(phi) * Math.cos(theta),
                y: r * Math.sin(phi) * Math.sin(theta),
                z: r * Math.cos(phi),
                size: 1.1 + Math.random() * 1.7,
                red: i % 5 === 0
            });
        }
        STATE.particles = list;

        const amb = [];
        for (let i = 0; i < 28; i++) {
            amb.push({
                x: (Math.random() - 0.5) * 1400,
                y: (Math.random() - 0.5) * 900,
                z: 100 + Math.random() * 520,
                vx: (Math.random() - 0.5) * 0.22,
                vy: (Math.random() - 0.5) * 0.18,
                size: 1.4 + Math.random() * 2.2,
                red: i % 6 === 0
            });
        }
        STATE.ambientNodes = amb;
    }

    function measureLayout() {
        const hc = STATE.heroCanvas || document.getElementById('vnPortfolio3dCanvas');
        const ac = STATE.ambCanvas || document.getElementById('vnPortfolio3dAmbientCanvas');
        if (hc) {
            STATE.heroCanvas = hc;
            if (!STATE.heroCtx) STATE.heroCtx = hc.getContext('2d');
            const box = hc.parentElement;
            const w = Math.max(280, box && box.clientWidth ? box.clientWidth : (window.innerWidth < 600 ? 320 : 480));
            const h = Math.max(240, box && box.clientHeight ? box.clientHeight : (window.innerWidth < 600 ? 270 : 380));
            const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
            STATE.boxW = w;
            STATE.boxH = h;
            const tw = Math.round(w * dpr);
            const th = Math.round(h * dpr);
            if (hc.width !== tw || hc.height !== th) {
                hc.width = tw;
                hc.height = th;
            }
        }
        if (ac) {
            STATE.ambCanvas = ac;
            if (!STATE.ambCtx) STATE.ambCtx = ac.getContext('2d');
            const ww = Math.max(320, window.innerWidth || 1280);
            const wh = Math.max(320, window.innerHeight || 720);
            const adpr = Math.min(window.devicePixelRatio || 1, 1.25);
            STATE.winW = ww;
            STATE.winH = wh;
            const atw = Math.round(ww * adpr);
            const ath = Math.round(wh * adpr);
            if (ac.width !== atw || ac.height !== ath) {
                ac.width = atw;
                ac.height = ath;
            }
        }
        if (!STATE.haloEl) {
            STATE.haloEl = document.getElementById('vn3dCursorHalo');
        }
    }

    function rotatePoint3D(x, y, z, yaw, pitch) {
        const cy = Math.cos(yaw), sy = Math.sin(yaw);
        const x1 = x * cy + z * sy;
        const z1 = -x * sy + z * cy;
        const cx = Math.cos(pitch), sx = Math.sin(pitch);
        const y2 = y * cx - z1 * sx;
        const z2 = y * sx + z1 * cx;
        return { x: x1, y: y2, z: z2 };
    }

    function projectPoint(p, cx, cy, fov) {
        const depth = Math.max(80, fov + p.z);
        const scale = fov / depth;
        return {
            sx: cx + p.x * scale,
            sy: cy + p.y * scale,
            z: p.z,
            scale
        };
    }

    function renderCanvasFrame(dt) {
        const canvas = STATE.heroCanvas;
        const ctx = STATE.heroCtx;
        if (!canvas || !ctx) return;
        const w = STATE.boxW || 480;
        const h = STATE.boxH || 380;
        const dpr = canvas.width / w || 1;

        ctx.save();
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, w, h);

        if (!STATE.dragging && !STATE.reducedMotion) {
            STATE.targetYaw += STATE.autoSpin * (dt / 16.6);
        }
        const hoverYawOffset = STATE.reducedMotion ? 0 : STATE.cursorNormX * 0.38;
        const hoverPitchOffset = STATE.reducedMotion ? 0 : STATE.cursorNormY * 0.24;
        STATE.yaw += ((STATE.targetYaw + hoverYawOffset) - STATE.yaw) * 0.14;
        STATE.pitch += ((STATE.targetPitch + hoverPitchOffset) - STATE.pitch) * 0.14;

        const cx = w * 0.5;
        const cy = h * 0.5;
        const radius = Math.min(w, h) * 0.37;
        const fov = 500;

        // Soft warm daylight paper aura (no harsh neon)
        const glow = ctx.createRadialGradient(cx, cy, radius * 0.15, cx, cy, radius * 1.45);
        glow.addColorStop(0, 'rgba(245, 158, 11, 0.16)');
        glow.addColorStop(0.5, 'rgba(180, 83, 9, 0.07)');
        glow.addColorStop(1, 'rgba(247, 243, 234, 0)');
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, w, h);

        const drawOps = [];

        // 1. Delicate muted bronze & crimson ambient motes
        const nowT = performance.now() * 0.00055;
        for (let i = 0; i < STATE.particles.length; i++) {
            const pt = STATE.particles[i];
            const ang = nowT * (1 + i * 0.01);
            const rx = pt.x * Math.cos(ang * 0.15) - pt.z * Math.sin(ang * 0.15);
            const rz = pt.x * Math.sin(ang * 0.15) + pt.z * Math.cos(ang * 0.15);
            const rp = rotatePoint3D(rx * (radius / 125), pt.y * (radius / 125), rz * (radius / 125), STATE.yaw * 0.4, STATE.pitch * 0.4);
            const pr = projectPoint(rp, cx, cy, fov);
            drawOps.push({
                z: pr.z,
                draw: () => {
                    const alpha = Math.max(0.16, Math.min(0.55, (pr.scale - 0.55) * 0.8));
                    ctx.beginPath();
                    ctx.arc(pr.sx, pr.sy, pt.size * pr.scale, 0, Math.PI * 2);
                    ctx.fillStyle = pt.red ? `rgba(185, 28, 28, ${alpha})` : `rgba(146, 64, 14, ${alpha})`;
                    ctx.fill();
                }
            });
        }

        // 2. Antique Bronze Dong Son Drum Shell & Rings on Warm Parchment
        const drumThickness = STATE.preset === 'dual' ? 26 : 18;
        const rimSegments = 28;
        const rimPtsFront = [];
        const rimPtsBack = [];
        for (let i = 0; i < rimSegments; i++) {
            const a = (i / rimSegments) * Math.PI * 2;
            const x = Math.cos(a) * radius;
            const y = Math.sin(a) * radius;
            rimPtsFront.push(projectPoint(rotatePoint3D(x, y, drumThickness * 0.5, STATE.yaw, STATE.pitch), cx, cy, fov));
            rimPtsBack.push(projectPoint(rotatePoint3D(x, y, -drumThickness * 0.5, STATE.yaw, STATE.pitch), cx, cy, fov));
        }

        drawOps.push({
            z: 10,
            draw: () => {
                ctx.beginPath();
                for (let i = 0; i < rimSegments; i++) {
                    const next = (i + 1) % rimSegments;
                    ctx.moveTo(rimPtsFront[i].sx, rimPtsFront[i].sy);
                    ctx.lineTo(rimPtsFront[next].sx, rimPtsFront[next].sy);
                    ctx.lineTo(rimPtsBack[next].sx, rimPtsBack[next].sy);
                    ctx.lineTo(rimPtsBack[i].sx, rimPtsBack[i].sy);
                }
                ctx.fillStyle = 'rgba(180, 83, 9, 0.14)';
                ctx.strokeStyle = 'rgba(146, 64, 14, 0.24)';
                ctx.lineWidth = 0.85;
                ctx.fill();
                ctx.stroke();
            }
        });

        const ringRatios = STATE.preset === 'dual' ? [0.98, 0.78, 0.58, 0.36] : [1.0, 0.84, 0.68, 0.52, 0.34];
        ringRatios.forEach((ratio, idx) => {
            const segs = 32;
            const zLift = (idx % 2 === 0 ? 1 : -1) * 2.5 + drumThickness * 0.5;
            const pts = [];
            let zSum = 0;
            for (let s = 0; s < segs; s++) {
                const a = (s / segs) * Math.PI * 2;
                const p3 = rotatePoint3D(Math.cos(a) * radius * ratio, Math.sin(a) * radius * ratio, zLift, STATE.yaw, STATE.pitch);
                const pr = projectPoint(p3, cx, cy, fov);
                pts.push(pr);
                zSum += pr.z;
            }
            drawOps.push({
                z: zSum / segs,
                draw: () => {
                    ctx.beginPath();
                    pts.forEach((pt, idx2) => (idx2 === 0 ? ctx.moveTo(pt.sx, pt.sy) : ctx.lineTo(pt.sx, pt.sy)));
                    ctx.closePath();
                    ctx.strokeStyle = idx === 0 ? 'rgba(120, 53, 15, 0.78)' : 'rgba(180, 83, 9, 0.45)';
                    ctx.lineWidth = idx === 0 ? 1.8 : 1.1;
                    ctx.stroke();
                    if (idx === 1) {
                        for (let s = 0; s < segs; s += 2) {
                            const pt = pts[s];
                            ctx.beginPath();
                            ctx.arc(pt.sx, pt.sy, 1.65 * pt.scale, 0, Math.PI * 2);
                            ctx.fillStyle = 'rgba(146, 64, 14, 0.65)';
                            ctx.fill();
                        }
                    }
                }
            });
        });

        // 3. Central 3D Bronze-Gold Faceted Star Prism
        const numRays = STATE.preset === 'star' ? 5 : 14;
        const outerR = radius * (STATE.preset === 'star' ? 0.5 : 0.36);
        const innerR = radius * (STATE.preset === 'star' ? 0.21 : 0.14);
        const apexFront = projectPoint(rotatePoint3D(0, 0, drumThickness * 0.5 + 16, STATE.yaw, STATE.pitch), cx, cy, fov);
        const starPoints = [];
        for (let k = 0; k < numRays * 2; k++) {
            const rCur = k % 2 === 0 ? outerR : innerR;
            const ang = (k / (numRays * 2)) * Math.PI * 2 - Math.PI * 0.5;
            const p3 = rotatePoint3D(Math.cos(ang) * rCur, Math.sin(ang) * rCur, drumThickness * 0.5 + 3, STATE.yaw, STATE.pitch);
            starPoints.push(projectPoint(p3, cx, cy, fov));
        }
        for (let k = 0; k < starPoints.length; k++) {
            const pA = starPoints[k];
            const pB = starPoints[(k + 1) % starPoints.length];
            const fz = (pA.z + pB.z + apexFront.z) / 3;
            const lightFacet = k % 2 === 0;
            drawOps.push({
                z: fz,
                draw: () => {
                    ctx.beginPath();
                    ctx.moveTo(apexFront.sx, apexFront.sy);
                    ctx.lineTo(pA.sx, pA.sy);
                    ctx.lineTo(pB.sx, pB.sy);
                    ctx.closePath();
                    ctx.fillStyle = lightFacet ? 'rgba(217, 119, 6, 0.85)' : 'rgba(180, 83, 9, 0.68)';
                    ctx.strokeStyle = 'rgba(255, 251, 235, 0.8)';
                    ctx.lineWidth = 0.75;
                    ctx.fill();
                    ctx.stroke();
                }
            });
        }

        // 4. Pure 3D Sculptural Orbital Satellites (Zero text clutter inside 3D visual)
        const spinPhase = STATE.reducedMotion ? 0.35 : performance.now() * 0.0005;
        for (let orb = 0; orb < 6; orb++) {
            const a = (orb / 6) * Math.PI * 2 + spinPhase;
            const ox = Math.cos(a) * radius * 1.18;
            const oy = Math.sin(a) * radius * 0.52;
            const oz = Math.sin(a * 1.5) * 28 + drumThickness * 0.5;
            const rp = rotatePoint3D(ox, oy, oz, STATE.yaw * 0.65, STATE.pitch * 0.55);
            const pr = projectPoint(rp, cx, cy, fov);
            const sz = 4.5 * pr.scale;
            const isCrimson = orb % 3 === 0;
            drawOps.push({
                z: pr.z + 20,
                draw: () => {
                    ctx.beginPath();
                    ctx.moveTo(pr.sx, pr.sy - sz);
                    ctx.lineTo(pr.sx + sz * 0.78, pr.sy);
                    ctx.lineTo(pr.sx, pr.sy + sz);
                    ctx.lineTo(pr.sx - sz * 0.78, pr.sy);
                    ctx.closePath();
                    ctx.fillStyle = isCrimson ? 'rgba(185, 28, 28, 0.78)' : 'rgba(217, 119, 6, 0.85)';
                    ctx.strokeStyle = 'rgba(255, 251, 235, 0.85)';
                    ctx.lineWidth = 0.8;
                    ctx.fill();
                    ctx.stroke();
                }
            });
        }

        drawOps.sort((a, b) => b.z - a.z);
        for (let i = 0; i < drawOps.length; i++) {
            drawOps[i].draw();
        }
        ctx.restore();
    }

    function renderAmbientFrame(forceStatic) {
        const canvas = STATE.ambCanvas;
        const ctx = STATE.ambCtx;
        if (!canvas || !ctx) return;
        const w = STATE.winW || 1280;
        const h = STATE.winH || 720;
        const dpr = canvas.width / w || 1;
        const pointerFresh = (performance.now() - STATE.pointerMoveAt) < 180;
        if (!forceStatic && !pointerFresh) return;

        ctx.save();
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, w, h);

        if (STATE.cursorX > -500) {
            if (STATE.smoothCursorX < -500) {
                STATE.smoothCursorX = STATE.cursorX;
                STATE.smoothCursorY = STATE.cursorY;
            } else {
                STATE.smoothCursorX += (STATE.cursorX - STATE.smoothCursorX) * 0.22;
                STATE.smoothCursorY += (STATE.cursorY - STATE.smoothCursorY) * 0.22;
            }
            if (STATE.haloEl && !STATE.reducedMotion) {
                STATE.haloEl.style.transform = `translate3d(${(STATE.smoothCursorX - 190).toFixed(1)}px, ${(STATE.smoothCursorY - 190).toFixed(1)}px, 0)`;
            }
        }

        const fov = 520;
        const camYaw = STATE.reducedMotion ? 0 : STATE.cursorNormX * 0.12;
        const camPitch = STATE.reducedMotion ? 0 : STATE.cursorNormY * 0.08;
        const projected = [];

        for (let i = 0; i < STATE.ambientNodes.length; i++) {
            const n = STATE.ambientNodes[i];
            if (!STATE.reducedMotion && pointerFresh) {
                n.x += n.vx;
                n.y += n.vy;
                if (n.x > 740) n.x = -740;
                if (n.x < -740) n.x = 740;
                if (n.y > 480) n.y = -480;
                if (n.y < -480) n.y = 480;
            }
            const rp = rotatePoint3D(n.x, n.y, n.z, camYaw, camPitch);
            const pr = projectPoint(rp, w * 0.5, h * 0.5, fov);
            projected.push({ sx: pr.sx, sy: pr.sy, scale: pr.scale, size: n.size, red: n.red });
        }

        for (let i = 0; i < projected.length; i++) {
            const a = projected[i];
            if (STATE.cursorX > -500 && !STATE.reducedMotion) {
                const cdx = a.sx - STATE.smoothCursorX;
                const cdy = a.sy - STATE.smoothCursorY;
                const cdist = Math.hypot(cdx, cdy);
                if (cdist < 220) {
                    const lineAlpha = (1 - cdist / 220) * 0.18;
                    ctx.beginPath();
                    ctx.moveTo(a.sx, a.sy);
                    ctx.lineTo(STATE.smoothCursorX, STATE.smoothCursorY);
                    ctx.strokeStyle = `rgba(180, 83, 9, ${lineAlpha.toFixed(3)})`;
                    ctx.lineWidth = 0.9;
                    ctx.stroke();
                }
            }
            const dotAlpha = Math.max(0.1, Math.min(0.42, (a.scale - 0.35) * 0.55));
            ctx.beginPath();
            ctx.arc(a.sx, a.sy, a.size * a.scale, 0, Math.PI * 2);
            ctx.fillStyle = a.red ? `rgba(185, 28, 28, ${dotAlpha.toFixed(3)})` : `rgba(146, 64, 14, ${dotAlpha.toFixed(3)})`;
            ctx.fill();
        }
        ctx.restore();
    }

    function beginLiveCanvasAnimation() {
        if (!STATE.isOpen || document.hidden || STATE.rafId || STATE.reducedMotion) return;
        renderAmbientFrame(true);
        STATE.lastTs = performance.now();
        STATE.lastDrawTs = STATE.lastTs;
        const tick = (ts) => {
            if (!STATE.isOpen || document.hidden) {
                STATE.rafId = 0;
                return;
            }
            STATE.rafId = window.requestAnimationFrame(tick);
            const elapsed = ts - STATE.lastDrawTs;
            if (!STATE.dragging && elapsed < 48) return;
            const dt = Math.min(64, Math.max(16, ts - STATE.lastTs));
            STATE.lastTs = ts;
            STATE.lastDrawTs = ts;
            renderAmbientFrame(false);
            renderCanvasFrame(dt);
        };
        STATE.rafId = window.requestAnimationFrame(tick);
    }

    function startLoop() {
        stopLoop();
        STATE.reducedMotion = isReducedMotion();
        measureLayout();
        renderCanvasFrame(16.6);
        if (STATE.reducedMotion) {
            renderAmbientFrame(true);
            return;
        }

        // Start continuous 20fps spin only after pointer/touch interaction or post-TTI idle so initial TBT stays low.
        const wakeAnimation = () => {
            if (STATE.spinTimer) {
                window.clearTimeout(STATE.spinTimer);
                STATE.spinTimer = 0;
            }
            beginLiveCanvasAnimation();
        };
        const root = document.getElementById(ROOT_ID);
        if (root && !root._vn3dWakeBound) {
            root._vn3dWakeBound = true;
            ['pointerdown', 'touchstart', 'wheel'].forEach((evt) => {
                root.addEventListener(evt, wakeAnimation, { once: true, passive: true });
            });
        }
        STATE.spinTimer = window.setTimeout(() => {
            STATE.spinTimer = 0;
            if (typeof window.requestIdleCallback === 'function') {
                window.requestIdleCallback(() => beginLiveCanvasAnimation(), { timeout: 1500 });
            } else {
                beginLiveCanvasAnimation();
            }
        }, 4200);
    }

    function stopLoop() {
        if (STATE.openRafId) {
            window.cancelAnimationFrame(STATE.openRafId);
            STATE.openRafId = 0;
        }
        if (STATE.bindTimer) {
            window.clearTimeout(STATE.bindTimer);
            STATE.bindTimer = 0;
        }
        if (STATE.spinTimer) {
            window.clearTimeout(STATE.spinTimer);
            STATE.spinTimer = 0;
        }
        if (STATE.rafId) {
            window.cancelAnimationFrame(STATE.rafId);
            STATE.rafId = 0;
        }
    }

    function bindInteractions(root) {
        const onRootMove = (e) => {
            const w = STATE.winW || window.innerWidth || 1280;
            const h = STATE.winH || window.innerHeight || 720;
            STATE.cursorX = e.clientX;
            STATE.cursorY = e.clientY;
            STATE.cursorNormX = ((e.clientX / w) - 0.5) * 2;
            STATE.cursorNormY = ((e.clientY / h) - 0.5) * 2;
            STATE.pointerMoveAt = performance.now();
        };
        root.addEventListener('pointermove', onRootMove, { passive: true });

        let resizeTimer = 0;
        window.addEventListener('resize', () => {
            if (!STATE.isOpen) return;
            if (resizeTimer) window.clearTimeout(resizeTimer);
            resizeTimer = window.setTimeout(() => {
                measureLayout();
                renderAmbientFrame(true);
                renderCanvasFrame(16.6);
            }, 120);
        }, { passive: true });
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                stopLoop();
            } else if (STATE.isOpen) {
                startLoop();
            }
        });

        const canvas = document.getElementById('vnPortfolio3dCanvas');
        if (canvas) {
            canvas.addEventListener('pointerdown', (e) => {
                if (e.target && e.target.closest && e.target.closest('button')) return;
                STATE.dragging = true;
                STATE.dragStartX = e.clientX;
                STATE.dragStartY = e.clientY;
                if (canvas.setPointerCapture) canvas.setPointerCapture(e.pointerId);
            });
            canvas.addEventListener('pointermove', (e) => {
                if (!STATE.dragging) return;
                const dx = e.clientX - STATE.dragStartX;
                const dy = e.clientY - STATE.dragStartY;
                STATE.dragStartX = e.clientX;
                STATE.dragStartY = e.clientY;
                STATE.targetYaw += dx * 0.008;
                STATE.targetPitch = Math.max(-0.95, Math.min(0.95, STATE.targetPitch + dy * 0.008));
                if (STATE.reducedMotion) renderCanvasFrame(16.6);
            });
            const endDrag = () => { STATE.dragging = false; };
            canvas.addEventListener('pointerup', endDrag);
            canvas.addEventListener('pointercancel', endDrag);
        }

        const surfaces = root.querySelectorAll('.vn3d-topbar, .vn3d-stage-card, .vn3d-tilt-card, .vn3d-heritage-card, .vn3d-footer-cta');
        surfaces.forEach((surface) => {
            const maxRx = surface.classList.contains('vn3d-topbar') || surface.classList.contains('vn3d-footer-cta') ? 3.5 : 8;
            const maxRy = surface.classList.contains('vn3d-topbar') || surface.classList.contains('vn3d-footer-cta') ? 4.5 : 9;
            const onTiltMove = (e) => {
                const rect = surface.getBoundingClientRect();
                if (!rect.width || !rect.height) return;
                const px = (e.clientX - rect.left) / rect.width;
                const py = (e.clientY - rect.top) / rect.height;
                surface.style.setProperty('--rx', ((0.5 - py) * maxRx).toFixed(2) + 'deg');
                surface.style.setProperty('--ry', ((px - 0.5) * maxRy).toFixed(2) + 'deg');
                surface.style.setProperty('--gx', (px * 100).toFixed(1) + '%');
                surface.style.setProperty('--gy', (py * 100).toFixed(1) + '%');
            };
            const onTiltLeave = () => {
                surface.style.setProperty('--rx', '0deg');
                surface.style.setProperty('--ry', '0deg');
            };
            surface.addEventListener('pointermove', onTiltMove);
            surface.addEventListener('mousemove', onTiltMove);
            surface.addEventListener('pointerleave', onTiltLeave);
            surface.addEventListener('mouseleave', onTiltLeave);
        });

        const supportsScrollDriven = typeof CSS !== 'undefined' &&
            typeof CSS.supports === 'function' &&
            CSS.supports('(animation-timeline: view()) and (animation-range: entry)');
        if (!supportsScrollDriven && !isReducedMotion() && typeof IntersectionObserver === 'function') {
            const targets = root.querySelectorAll('.vn3d-scroll-reveal');
            targets.forEach((el) => {
                el.style.opacity = '0.25';
                el.style.transform = 'translateY(18px)';
                el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            });
            const observer = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                        observer.unobserve(entry.target);
                    }
                });
            }, { root, threshold: 0.12 });
            targets.forEach((el) => observer.observe(el));
        }
    }

    const VnPortfolio3D = {
        init() {
            const root = document.getElementById(ROOT_ID);
            if (!root) return false;
            if (!STATE.mounted) {
                root.innerHTML = buildMarkup();
                initParticles();
                STATE.mounted = true;
            }
            return true;
        },

        setPreset(preset) {
            if (!['drum', 'star', 'dual'].includes(preset)) return;
            STATE.preset = preset;
            if (preset === 'drum') {
                STATE.targetPitch = 0.54;
            } else if (preset === 'star') {
                STATE.targetPitch = 0.22;
            } else {
                STATE.targetPitch = 0.78;
            }
            const root = document.getElementById(ROOT_ID);
            if (root) {
                root.querySelectorAll('[data-vn3d-preset]').forEach((btn) => {
                    btn.classList.toggle('is-active', btn.dataset.vn3dPreset === preset);
                });
            }
            if (STATE.reducedMotion || !STATE.isOpen) {
                renderCanvasFrame(16.6);
            }
        },

        triggerAuth(tab) {
            if (typeof window.openAuthModal === 'function') {
                window.openAuthModal(tab === 'register' ? 'register' : 'login');
            }
        },

        open(opts = {}) {
            if (!this.init()) return;
            const root = document.getElementById(ROOT_ID);
            if (!root) return;

            const nextMode = opts.mode === 'gate' ? 'gate' : 'preview';
            if (STATE.isOpen && STATE.mode === nextMode && !root.classList.contains('hidden')) {
                return;
            }
            STATE.mode = nextMode;
            STATE.isOpen = true;
            root.classList.remove('hidden');
            if (STATE.hasOpenedBefore) {
                root.scrollTop = 0;
            }
            STATE.hasOpenedBefore = true;

            const closeBtn = document.getElementById('vn3dClosePreviewBtn');
            if (closeBtn) {
                closeBtn.classList.remove('hidden');
                const spanEl = closeBtn.querySelector('span');
                if (spanEl) {
                    spanEl.textContent = STATE.mode === 'gate' ? 'Vào học thử →' : 'Vào app →';
                }
            }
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
                    }, 180);
                }
            });
        },

        enterGuestTrial() {
            try {
                sessionStorage.setItem('vn3d_guest_trial_dismissed', '1');
            } catch (e) {}
            this.close();
            if (typeof window.switchTab === 'function') {
                window.switchTab('hom-nay');
            }
            if (typeof window.showToast === 'function') {
                window.showToast('✨ Chế độ Học thử: bạn có thể học mọi bài miễn phí, đăng nhập khi muốn lưu tiến độ!');
            }
        },

        close() {
            const root = document.getElementById(ROOT_ID);
            if (!root) return;
            if (STATE.mode === 'gate') {
                try {
                    sessionStorage.setItem('vn3d_guest_trial_dismissed', '1');
                } catch (e) {}
            }
            STATE.isOpen = false;
            stopLoop();
            root.classList.add('hidden');
            document.body.style.overflow = '';
            if (window.location.hash === '#portfolio-3d') {
                try {
                    history.replaceState(null, '', '#hom-nay');
                } catch (e) {}
            }
        },

        isOpen() {
            return STATE.isOpen;
        },

        getMode() {
            return STATE.mode;
        },

        getPreset() {
            return STATE.preset;
        }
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
