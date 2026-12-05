const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const CEFR_MEDIA_ALLOWED_HOSTS = new Set([
  'elllo.org', 'www.elllo.org', 'media.elllo.org',
  'soundgrammar.com', 'www.soundgrammar.com',
  'talkenglish.com', 'www.talkenglish.com',
  'bestmytest.com', 'www.bestmytest.com',
  'dailydictation.com', 'www.dailydictation.com', 'cdn.dailydictation.com',
  'archive.org', 'ia800100.us.archive.org', 'ia600100.us.archive.org'
]);

function isAllowedMediaHost(rawUrl) {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return false;
    const host = parsed.hostname.toLowerCase();
    if (CEFR_MEDIA_ALLOWED_HOSTS.has(host)) return true;
    for (const h of CEFR_MEDIA_ALLOWED_HOSTS) {
      if (host.endsWith('.' + h)) return true;
    }
    return false;
  } catch (e) {
    return false;
  }
}

function stripExternalBrands(str) {
  return String(str || '')
    .replace(/TalkEnglish\s*#?(\d*)\s*·?\s*/gi, 'Hội thoại Thực tế #$1 ')
    .replace(/ELLLO|SoundGrammar|BestMyTest|DailyDictation/gi, 'Studio Nội bộ')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function buildSmartClozeAndKeywords(transcriptLines) {
  const lines = Array.isArray(transcriptLines) ? transcriptLines : [];
  const joined = lines.join(' ');
  const stopWords = new Set(['about', 'there', 'their', 'would', 'could', 'should', 'where', 'which', 'these', 'those', 'hello', 'really', 'going', 'doing', 'today', 'woman', 'conversation', 'first', 'great', 'thanks', 'thank', 'maybe', 'think']);
  const words = joined.toLowerCase().match(/\b[a-z]{5,}\b/g) || [];
  const freq = new Map();
  words.forEach(w => {
    if (!stopWords.has(w)) freq.set(w, (freq.get(w) || 0) + 1);
  });
  const keywords = Array.from(freq.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([w]) => w);

  const clozeItems = [];
  for (let i = 0; i < lines.length && clozeItems.length < 4; i++) {
    const line = String(lines[i] || '').replace(/^(Man|Woman|A|B|Speaker\s*\d*)\s*:\s*/i, '').trim();
    if (!line || /^Conversation\s+\d+$/i.test(line)) continue;
    const targetMatch = line.match(/\b(\d{1,4}(?::\d{2})?|[A-Z][a-z]{3,}|[a-z]{6,})\b/);
    if (targetMatch && targetMatch[1]) {
      const answer = targetMatch[1];
      const prompt = line.replace(new RegExp('\\b' + answer.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b'), '______');
      if (prompt !== line) clozeItems.push({ prompt, answer });
    }
  }
  return { keywords, clozeItems };
}

function createCefrMediaService({ publicDir, dataDir, getCorsHeaders }) {
  const mediaCacheDir = path.join(dataDir, '.media_cache');
  const legacyAudioCacheDir = path.join(publicDir, 'a1-cram', '.audio_cache');
  const corsFn = typeof getCorsHeaders === 'function' ? getCorsHeaders : () => ({});
  if (!fs.existsSync(mediaCacheDir)) fs.mkdirSync(mediaCacheDir, { recursive: true });

  let cefrPacksCache = null;

  function loadCefrPacks() {
    if (cefrPacksCache) return cefrPacksCache;
    const levels = { A1: [], A2: [], B1: [], B2: [], C1: [], C2: [] };
    const trackUrlMap = new Map();
    const a1Dir = path.join(publicDir, 'a1-cram');

    const ingestItem = (levelKey, item, idx, fallbackCategory) => {
      if (!item) return;
      const mp3 = String(item.mp3Url || item.audioUrl || '').trim();
      if (!mp3 || !isAllowedMediaHost(mp3)) return;
      const safeKey = `${levelKey.toLowerCase()}_${String(item.id || idx).replace(/[^a-z0-9_-]/gi, '_')}`;
      trackUrlMap.set(safeKey, mp3);
      const transcript = Array.isArray(item.transcript)
        ? item.transcript.map(stripExternalBrands).filter(Boolean)
        : String(item.transcript || '').split(/\r?\n/).map(stripExternalBrands).filter(Boolean);
      const quiz = Array.isArray(item.quiz) ? item.quiz.map(q => ({
        q: stripExternalBrands(q.q || q.question || ''),
        options: Array.isArray(q.options) ? q.options.map(stripExternalBrands) : [],
        answer: q.answer !== undefined ? q.answer : q.ans
      })) : [];
      const { keywords, clozeItems } = buildSmartClozeAndKeywords(transcript);
      levels[levelKey].push({
        key: safeKey,
        level: levelKey,
        category: stripExternalBrands(item.category || fallbackCategory),
        title: stripExternalBrands(item.title || `Bài nghe ${levelKey} #${idx + 1}`),
        blurb: stripExternalBrands(item.blurb || ''),
        audioUrl: `/api/media/track?key=${encodeURIComponent(safeKey)}`,
        transcript,
        keywords,
        clozeItems,
        quiz
      });
    };

    for (const lvl of ['A1', 'A2', 'B1', 'B2']) {
      const file = path.join(a1Dir, `elllo_${lvl.toLowerCase()}_data.json`);
      if (fs.existsSync(file)) {
        try {
          const parsed = JSON.parse(fs.readFileSync(file, 'utf8'));
          (parsed.lessons || []).forEach((it, idx) => ingestItem(lvl, it, idx, `Hội thoại chuẩn ${lvl}`));
        } catch (e) {}
      }
    }

    const realFile = path.join(a1Dir, 'realistic_listening_data.json');
    if (fs.existsSync(realFile)) {
      try {
        const parsed = JSON.parse(fs.readFileSync(realFile, 'utf8'));
        (parsed.teBasic || []).forEach((it, idx) => ingestItem('A2', it, idx, 'Hội thoại Đời sống (Cơ bản)'));
        (parsed.teInter || []).forEach((it, idx) => ingestItem('B1', it, idx, 'Hội thoại Giao tiếp (Trung cấp)'));
        (parsed.mixer || []).forEach((it, idx) => ingestItem('B2', it, idx, 'Đa giọng Bản xứ (Nâng cao)'));
      } catch (e) {}
    }

    const academicFile = path.join(publicDir, 'data', 'cefr_academic_packs.json');
    if (fs.existsSync(academicFile)) {
      try {
        const parsed = JSON.parse(fs.readFileSync(academicFile, 'utf8'));
        for (const lvl of ['C1', 'C2']) {
          (parsed[lvl] || []).forEach((item, idx) => {
            const transcript = Array.isArray(item.transcript)
              ? item.transcript.map(stripExternalBrands).filter(Boolean)
              : String(item.transcript || '').split(/\r?\n/).map(stripExternalBrands).filter(Boolean);
            const quiz = Array.isArray(item.quiz) ? item.quiz.map(q => ({
              q: stripExternalBrands(q.q || q.question || ''),
              options: Array.isArray(q.options) ? q.options.map(stripExternalBrands) : [],
              answer: q.answer !== undefined ? q.answer : q.ans
            })) : [];
            const { keywords, clozeItems } = buildSmartClozeAndKeywords(transcript);
            levels[lvl].push({
              key: `${lvl.toLowerCase()}_${String(item.id || idx).replace(/[^a-z0-9_-]/gi, '_')}`,
              level: lvl,
              category: stripExternalBrands(item.category || `Học thuật ${lvl}`),
              title: stripExternalBrands(item.title || `Bài nghe ${lvl} #${idx + 1}`),
              blurb: stripExternalBrands(item.blurb || ''),
              audioUrl: '',
              transcript,
              keywords,
              clozeItems,
              quiz
            });
          });
        }
      } catch (e) {}
    }

    const openAudioFile = path.join(publicDir, 'assets', 'cefr', 'open_audio_manifest.json');
    if (fs.existsSync(openAudioFile)) {
      try {
        const parsedOpen = JSON.parse(fs.readFileSync(openAudioFile, 'utf8'));
        (parsedOpen.tracks || []).slice().reverse().forEach((tr) => {
          const lvl = String(tr?.level || '').toUpperCase();
          if (!levels[lvl]) return;
          if (tr.humanRecorded !== true || tr.neuralTts !== false) return;
          if (!/^CC[- ]?BY(?!.*NC)|^CC0/i.test(String(tr.license || '').trim())) return;
          const relAudio = String(tr.audioFile || '').replace(/^\/+/, '');
          const absAudio = path.join(publicDir, relAudio);
          if (!relAudio || !fs.existsSync(absAudio)) return;
          const transcript = Array.isArray(tr.transcript) ? tr.transcript.filter(Boolean) : [String(tr.transcript || '')].filter(Boolean);
          const { keywords, clozeItems } = buildSmartClozeAndKeywords(transcript);
          levels[lvl].unshift({
            key: String(tr.key || ''),
            level: lvl,
            category: `Giọng Người Thật · ${tr.license}`,
            title: String(tr.title || `Open Human Audio ${lvl}`),
            blurb: String(tr.blurb || ''),
            audioUrl: String(tr.audioUrl || `/${relAudio}`),
            transcript,
            keywords,
            clozeItems,
            quiz: [],
            attribution: {
              author: String(tr.author || 'TatoebaContributor'),
              license: String(tr.license || 'CC BY 4.0'),
              url: String(tr.attributionUrl || 'https://tatoeba.org'),
              source: 'Tatoeba'
            }
          });
        });
      } catch (e) {}
    }

    cefrPacksCache = { levels, trackUrlMap };
    return cefrPacksCache;
  }

  function sendFileWithRange(req, res, filePath, contentType) {
    const stat = fs.statSync(filePath);
    const total = stat.size;
    const rangeHeader = req.headers.range;
    const baseHeaders = {
      'Content-Type': contentType || 'audio/mpeg',
      'Accept-Ranges': 'bytes',
      'Cache-Control': 'public, max-age=86400',
      ...corsFn(req)
    };
    if (rangeHeader) {
      const m = /^bytes=(\d*)-(\d*)$/.exec(rangeHeader.trim());
      if (!m) {
        res.writeHead(416, { ...baseHeaders, 'Content-Range': `bytes */${total}` });
        return res.end();
      }
      const start = m[1] ? parseInt(m[1], 10) : Math.max(0, total - parseInt(m[2], 10));
      const end = m[1] && m[2] ? Math.min(parseInt(m[2], 10), total - 1) : total - 1;
      if (start >= total || start > end || Number.isNaN(start) || Number.isNaN(end)) {
        res.writeHead(416, { ...baseHeaders, 'Content-Range': `bytes */${total}` });
        return res.end();
      }
      res.writeHead(206, {
        ...baseHeaders,
        'Content-Range': `bytes ${start}-${end}/${total}`,
        'Content-Length': (end - start) + 1
      });
      fs.createReadStream(filePath, { start, end }).pipe(res);
    } else {
      res.writeHead(200, { ...baseHeaders, 'Content-Length': total });
      fs.createReadStream(filePath).pipe(res);
    }
  }

  function fetchToFileAndServe(req, res, targetUrl, destFile, redirectsLeft = 3) {
    if (!isAllowedMediaHost(targetUrl)) {
      res.writeHead(403, { 'Content-Type': 'application/json; charset=UTF-8', ...corsFn(req) });
      return res.end(JSON.stringify({ success: false, error: 'Media host not allowed' }));
    }
    const client = targetUrl.startsWith('https:') ? https : http;
    const upReq = client.get(targetUrl, { timeout: 15000, headers: { 'User-Agent': 'Mozilla/5.0' } }, upRes => {
      if (upRes.statusCode >= 300 && upRes.statusCode < 400 && upRes.headers.location && redirectsLeft > 0) {
        upRes.resume();
        const nextUrl = new URL(upRes.headers.location, targetUrl).toString();
        return fetchToFileAndServe(req, res, nextUrl, destFile, redirectsLeft - 1);
      }
      if (upRes.statusCode !== 200) {
        upRes.resume();
        res.writeHead(upRes.statusCode || 502, { 'Content-Type': 'text/plain; charset=UTF-8', ...corsFn(req) });
        return res.end('Upstream media error');
      }
      const tmpFile = destFile + '.tmp.' + Date.now();
      const out = fs.createWriteStream(tmpFile);
      upRes.pipe(out);
      out.on('finish', () => {
        try {
          if (!fs.existsSync(mediaCacheDir)) fs.mkdirSync(mediaCacheDir, { recursive: true });
          fs.renameSync(tmpFile, destFile);
          sendFileWithRange(req, res, destFile, upRes.headers['content-type'] || 'audio/mpeg');
        } catch (err) {
          res.writeHead(500, { 'Content-Type': 'text/plain; charset=UTF-8', ...corsFn(req) });
          res.end('Cache write failed');
        }
      });
      out.on('error', () => {
        try { fs.unlinkSync(tmpFile); } catch (e) {}
        res.writeHead(500, { 'Content-Type': 'text/plain; charset=UTF-8', ...corsFn(req) });
        res.end('Cache stream failed');
      });
    });
    upReq.on('timeout', () => { upReq.destroy(); });
    upReq.on('error', () => {
      if (!res.headersSent) {
        res.writeHead(502, { 'Content-Type': 'text/plain; charset=UTF-8', ...corsFn(req) });
        res.end('Media fetch failed');
      }
    });
  }

  function streamCachedOrProxyMedia(req, res, targetUrl) {
    if (!isAllowedMediaHost(targetUrl)) {
      res.writeHead(403, { 'Content-Type': 'application/json; charset=UTF-8', ...corsFn(req) });
      return res.end(JSON.stringify({ success: false, error: 'Host not permitted' }));
    }
    const hash = crypto.createHash('sha1').update(targetUrl).digest('hex');
    const ext = path.extname(new URL(targetUrl).pathname || '') || '.mp3';
    const legacyHit = path.join(legacyAudioCacheDir, `${hash}${ext}`);
    if (fs.existsSync(legacyHit)) {
      return sendFileWithRange(req, res, legacyHit, 'audio/mpeg');
    }
    const cacheHit = path.join(mediaCacheDir, `${hash}${ext}`);
    if (fs.existsSync(cacheHit)) {
      return sendFileWithRange(req, res, cacheHit, 'audio/mpeg');
    }
    fetchToFileAndServe(req, res, targetUrl, cacheHit);
  }

  function handleCefrMediaRequest(req, res, reqPath) {
    if (req.method !== 'GET') return false;

    if (reqPath === '/api/cefr-packs') {
      const reqUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
      const level = String(reqUrl.searchParams.get('level') || 'A1').toUpperCase();
      const { levels } = loadCefrPacks();
      const counts = {
        A1: levels.A1.length,
        A2: levels.A2.length,
        B1: levels.B1.length,
        B2: levels.B2.length,
        C1: levels.C1.length,
        C2: levels.C2.length,
        total: levels.A1.length + levels.A2.length + levels.B1.length + levels.B2.length + levels.C1.length + levels.C2.length
      };
      const tracks = level === 'ALL'
        ? [...levels.A1, ...levels.A2, ...levels.B1, ...levels.B2, ...levels.C1, ...levels.C2]
        : (levels[level] || levels.A1);
      res.writeHead(200, {
        'Content-Type': 'application/json; charset=UTF-8',
        'Cache-Control': 'public, max-age=300',
        ...corsFn(req)
      });
      res.end(JSON.stringify({ success: true, level, counts, tracks }));
      return true;
    }

    if (reqPath === '/api/media/track') {
      const reqUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
      const key = String(reqUrl.searchParams.get('key') || '');
      const { trackUrlMap } = loadCefrPacks();
      const targetUrl = trackUrlMap.get(key);
      if (!targetUrl) {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=UTF-8', ...corsFn(req) });
        res.end('Track not found');
        return true;
      }
      streamCachedOrProxyMedia(req, res, targetUrl);
      return true;
    }

    if (reqPath === '/api/media/proxy') {
      const reqUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
      const targetUrl = String(reqUrl.searchParams.get('url') || '');
      streamCachedOrProxyMedia(req, res, targetUrl);
      return true;
    }

    return false;
  }

  return {
    loadCefrPacks,
    sendFileWithRange,
    streamCachedOrProxyMedia,
    handleCefrMediaRequest
  };
}

module.exports = {
  createCefrMediaService,
  isAllowedMediaHost,
  stripExternalBrands,
  buildSmartClozeAndKeywords
};
