// Service Worker cho ứng dụng TOEIC & THPT Việt Nam (Study Studio 2026) - Offline Audio & Dynamic Caching
const CACHE_NAME = 'study-studio-cache-v189-scroll-v12';
const AUDIO_CACHE_NAME = 'study-studio-audio-offline-v4';

const ASSETS_TO_CACHE = [
  '/',
  '/manifest.json',
  '/icon-192.png',
  '/icon-512.png',
  '/favicon.ico',
  '/app.ico',
  '/assets/vn/logo-vietnam-sm.webp?v=vn4',
  '/assets/vn-story-10/c01_gate.webp',
  '/assets/vn-editorial/hero-toeic.webp?v=1',
  '/assets/vn-editorial/home-bridge-bg.webp?v=1',
  '/assets/vn-editorial/cover-nghe.webp?v=1',
  '/assets/vn-editorial/cover-doc.webp?v=1',
  '/assets/vn-editorial/cover-nguphap.webp?v=1',
  '/assets/vn-editorial/cover-tuvung.webp?v=1',
  '/assets/vn-editorial/cover-thithu.webp?v=1',
  '/assets/vn-editorial/cover-cefr.webp?v=1',
  '/assets/vn-editorial/cover-thpt.webp?v=1',
  '/assets/vn-editorial/cover-hsk.webp?v=1',
  '/assets/theme/aqua_vinyl_turntable.png',
  '/assets/theme/genz_retro_camera_sticker.png',
  '/assets/theme/moodboard_starry_clouds.jpg',
  '/assets/theme/moodboard_ocean_waves_ukiyo.jpg',
  '/assets/theme/moodboard_scrapbook_paper.jpg',
  '/assets/theme/moodboard_denim_sashiko.jpg',
  '/assets/theme/vintage_ocean_waves_bg.jpg',
  '/css/app.bundle.css?v=20261201_phase4_v2',
  '/css/app.bundle.min.css?v=20261202_g32',
  '/css/vn-portfolio-3d.css?v=20261230_mag_v1',
  '/css/fonts-icons.local.css?v=20261202_g26',
  '/css/index-inline-theme.min.css?v=20261202_g30',
  '/css/viet-lacquer-theme.css?v=20261230_scroll_v12',
  '/js/vn-portfolio-3d.js?v=20261230_mag_v1',
  '/js/dist/grammar.bundle.js?v=f8b0b6335c',
  '/js/dist/vocab-dict.bundle.js?v=11289f3857',
  '/js/dist/listening-roadmap.bundle.js?v=0d99592828',
  '/js/dist/core-ui.bundle.js?v=fbc5ae459c',
  '/js/dist/app-shell.bundle.js?v=cb5754d46d',
  '/js/local-writing-speaking-grader.js?v=20261205_toeic_sw_c2',
  '/js/speaking-writing-workstation.js?v=20261205_cefr_sw_e3',
  '/js/reading-practice-independent.js?v=20261112_independent3',
  '/js/hsk-segmenter.js?v=20261206_hsk_h4',
  '/js/hsk-stroke-studio.js?v=20261230_scroll_v12',
  '/js/hsk-vocab-grammar-studio.js?v=20261230_scroll_v12',
  '/js/hsk-exam-studio.js?v=20261230_scroll_v12',
  '/data/hsk/meta.json',
  '/data/hsk/hsk0_pinyin.json',
  '/data/hsk/exams_hsk.json',
  '/data/hsk/roadmap_topics.json',
  '/data/hsk/studio_audio_map.json'
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE).catch((err) => {
        console.warn('[SW] Cache prefetch warning:', err);
      });
    })
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map(async (key) => {
      if (key !== CACHE_NAME && key !== AUDIO_CACHE_NAME) {
        await caches.delete(key);
      }
    }));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.endsWith('.wasm')) return;

  // 1. XỬ LÝ AUDIO NGOẠI TUYẾN (Offline Audio Cache)
  // Với bản thu phòng nghe (/audio/listening/kokoro/) và HSK (/audio/hsk/), dùng Network-first để luôn lấy bản mới nhất
  const isAudio = url.pathname.endsWith('.mp3') || url.pathname.endsWith('.wav') || url.pathname.endsWith('.ogg');
  if (isAudio) {
    const isKokoroAudio = url.pathname.includes('/audio/listening/kokoro/') || url.pathname.startsWith('/audio/hsk/');
    event.respondWith(
      caches.open(AUDIO_CACHE_NAME).then(async (audioCache) => {
        if (isKokoroAudio) {
          try {
            const networkResponse = await fetch(event.request, { cache: 'no-cache' });
            if (networkResponse && networkResponse.status === 200) {
              audioCache.put(event.request, networkResponse.clone());
            }
            return networkResponse;
          } catch (e) {
            const cachedFallback = await audioCache.match(event.request);
            return cachedFallback || new Response('Offline audio not available', { status: 503 });
          }
        }
        const cachedResponse = await audioCache.match(event.request);
        if (cachedResponse) {
          // Trả về file đã tải offline ngay lập tức
          return cachedResponse;
        }
        // Chưa lưu offline -> Tải online và tự lưu vào cache để nghe offline lần sau
        return fetch(event.request).then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            audioCache.put(event.request, networkResponse.clone());
          }
          return networkResponse;
        }).catch(async () => {
          return cachedResponse || new Response('Offline audio not available', { status: 503 });
        });
      })
    );
    return;
  }

  // 2. NETWORK-FIRST VỚI CACHE FALLBACK CHO HTML, JS, CSS, MANIFEST, ICONS & TOEIC TEST PACKS
  // Đảm bảo luôn lấy mã nguồn và metadata đề thi mới nhất khi online, và vẫn mở được ứng dụng khi offline
  const isCoreAsset = (
    event.request.headers.get('accept')?.includes('text/html') ||
    url.pathname === '/' ||
    url.pathname.endsWith('.html') ||
    url.pathname.endsWith('.js') ||
    url.pathname.endsWith('.mjs') ||
    url.pathname.endsWith('.css') ||
    url.pathname.startsWith('/assets/toeic_tests/') ||
    url.pathname.startsWith('/data/hsk/') ||
    url.pathname.includes('manifest.json') ||
    url.pathname.includes('icon') ||
    url.pathname.endsWith('.ico')
  );

  if (isCoreAsset) {
    event.respondWith(
      fetch(event.request, { cache: 'no-cache' })
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const resClone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, resClone);
            });
          }
          return networkResponse;
        })
        .catch(async () => {
          // Khi offline, tìm trong cache
          const cached = await caches.match(event.request);
          if (cached) return cached;
          if (event.request.headers.get('accept')?.includes('text/html')) {
            const rootCached = await caches.match('/');
            if (rootCached) return rootCached;
          }
          return new Response('Ứng dụng đang ngoại tuyến (Offline mode).', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
        })
    );
    return;
  }

  // 3. API endpoints (trừ dữ liệu đề ETS tĩnh /api/ets2026/): Không cache để giữ realtime
  if (url.pathname.startsWith('/api/') && !url.pathname.startsWith('/api/ets2026/')) {
    event.respondWith(fetch(event.request));
    return;
  }

  // 4. Các tài nguyên tĩnh khác: Cache-first
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) return cachedResponse;
      return fetch(event.request).then((networkResponse) => {
        if (networkResponse && networkResponse.status === 200) {
          const resClone = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, resClone);
          });
        }
        return networkResponse;
      });
    })
  );
});

self.addEventListener('message', (event) => {
  const data = event.data || {};
  if (data.type !== 'PRECACHE_ETS_TEST') return;
  const num = parseInt(data.testNum, 10);
  if (!num || num < 1 || num > 10) return;
  const jsonUrl = `/data/ets2026/test${String(num).padStart(2, '0')}_full.json`;
  const apiUrl = `/api/ets2026/test/${num}`;
  event.waitUntil((async () => {
    try {
      const appCache = await caches.open(CACHE_NAME);
      const audCache = await caches.open(AUDIO_CACHE_NAME);
      const res = await fetch(jsonUrl);
      if (!res.ok) return;
      await appCache.put(jsonUrl, res.clone());
      const json = await res.json();
      try {
        const apiRes = await fetch(apiUrl);
        if (apiRes && apiRes.ok) await appCache.put(apiUrl, apiRes);
      } catch (e) {}
      const assets = new Map();
      [1, 2, 3, 4].forEach(p => {
        (json?.listening?.['part' + p] || []).forEach(it => {
          if (it.audio_url) assets.set(it.audio_url, true);
          if (it.image) assets.set('/' + String(it.image).replace(/^\/+/, ''), false);
        });
      });
      for (const [assetUrl, isAudio] of assets.entries()) {
        const target = isAudio ? audCache : appCache;
        if (await target.match(assetUrl)) continue;
        try {
          const r = await fetch(assetUrl);
          if (r && r.ok) await target.put(assetUrl, r);
        } catch (e) {}
      }
      event.source?.postMessage?.({ type: 'PRECACHE_ETS_DONE', testNum: num, count: assets.size + 1 });
    } catch (e) {}
  })());
});
