// Milestone 4: PvP WebSocket Server & AI Explanation Engine
const { setupPvPArenaWebSocket, pvpArenaServerInstance } = require('./lib/pvp-arena-server');
const { explainMistake } = require('./lib/ai-explanation-engine');
const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');
const os = require('os');
const crypto = require('crypto');
const zlib = require('zlib');
const DictionaryPreprocess = require(path.join(__dirname, 'lib', 'dictionary', 'preprocess.js'));
const IPAHelper = require(path.join(__dirname, 'lib', 'dictionary', 'ipa-helper.js'));
const VocabAIService = require(path.join(__dirname, 'lib', 'vocab-ai-service.js'));
const YouTubeLyricsService = require(path.join(__dirname, 'lib', 'youtube-lyrics-service.js'));

// Human-only dictionary & media runtime (AI TTS disabled)
const staticAssetCache = new Map();

// Tự động nạp biến môi trường từ .env nếu tồn tại
try {
  const candidateEnvPaths = [
    path.join(__dirname, '.env'),
    path.join(__dirname, '.env.local'),
    path.join(__dirname, '.env.txt'),
    path.join(process.cwd(), '.env'),
    path.join(process.cwd(), '.env.local'),
    path.join(process.cwd(), '.env.txt')
  ];
  for (const envPath of candidateEnvPaths) {
    if (fs.existsSync(envPath) && fs.statSync(envPath).isFile()) {
      const envContent = fs.readFileSync(envPath, 'utf8');
      envContent.split(/\r?\n/).forEach(line => {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith('#')) return;
        const idx = trimmed.indexOf('=');
        if (idx !== -1) {
          const key = trimmed.substring(0, idx).trim();
          const val = trimmed.substring(idx + 1).trim().replace(/^['"]|['"]$/g, '');
          if (key && !process.env[key]) {
            process.env[key] = val;
          }
        }
      });
      break;
    }
  }
} catch (e) {
  console.warn('Lỗi đọc file .env:', e.message);
}

const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = __dirname;
// DATA_DIR can be isolated in tests; production keeps the existing data directory.
const DATA_DIR = process.env.DATA_DIR ? path.resolve(process.env.DATA_DIR) : path.join(PUBLIC_DIR, 'data');
const MEDIA_CACHE_DIR = path.join(DATA_DIR, '.media_cache');
const LEGACY_AUDIO_CACHE_DIR = path.join(PUBLIC_DIR, 'a1-cram', '.audio_cache');
const SESSION_SCHEMA_VERSION = 2;
const PROFILES_DIR = path.join(DATA_DIR, 'profiles');
const USERS_FILE = path.join(DATA_DIR, 'users_database.json');
const SYNC_FILE = path.join(DATA_DIR, 'study_sync_store.json');
const SESSIONS_FILE = path.join(DATA_DIR, 'sessions_database.json');

// Khởi tạo các thư mục lưu trữ dữ liệu
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
if (!fs.existsSync(PROFILES_DIR)) fs.mkdirSync(PROFILES_DIR, { recursive: true });
if (!fs.existsSync(MEDIA_CACHE_DIR)) fs.mkdirSync(MEDIA_CACHE_DIR, { recursive: true });

// =========================================================================
// INTERNAL CEFR AUDIO PACK LOADER (READ-ONLY) & ALLOWLISTED RANGE PROXY
// =========================================================================
let cefrPacksCache = null;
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

function loadCefrPacks() {
  if (cefrPacksCache) return cefrPacksCache;
  const levels = { A1: [], A2: [], B1: [], B2: [], C1: [], C2: [] };
  const trackUrlMap = new Map();
  const a1Dir = path.join(PUBLIC_DIR, 'a1-cram');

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

  const academicFile = path.join(__dirname, 'data', 'cefr_academic_packs.json');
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
          const accent = String(item.accent || 'US').toUpperCase() === 'UK' ? 'UK' : 'US';
          const lang = accent === 'UK' ? 'en-GB' : 'en-US';
          const snippet = transcript.join(' ').replace(/\s+/g, ' ').trim().slice(0, 260);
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
    ...getCorsHeaders(req)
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
    res.writeHead(403, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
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
      res.writeHead(upRes.statusCode || 502, { 'Content-Type': 'text/plain; charset=UTF-8', ...getCorsHeaders(req) });
      return res.end('Upstream media error');
    }
    const tmpFile = destFile + '.tmp.' + Date.now();
    const out = fs.createWriteStream(tmpFile);
    upRes.pipe(out);
    out.on('finish', () => {
      try {
        if (!fs.existsSync(MEDIA_CACHE_DIR)) fs.mkdirSync(MEDIA_CACHE_DIR, { recursive: true });
        fs.renameSync(tmpFile, destFile);
        sendFileWithRange(req, res, destFile, upRes.headers['content-type'] || 'audio/mpeg');
      } catch (err) {
        res.writeHead(500, { 'Content-Type': 'text/plain; charset=UTF-8', ...getCorsHeaders(req) });
        res.end('Cache write failed');
      }
    });
    out.on('error', () => {
      try { fs.unlinkSync(tmpFile); } catch (e) {}
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=UTF-8', ...getCorsHeaders(req) });
      res.end('Cache stream failed');
    });
  });
  upReq.on('timeout', () => { upReq.destroy(); });
  upReq.on('error', () => {
    if (!res.headersSent) {
      res.writeHead(502, { 'Content-Type': 'text/plain; charset=UTF-8', ...getCorsHeaders(req) });
      res.end('Media fetch failed');
    }
  });
}

function streamCachedOrProxyMedia(req, res, targetUrl) {
  if (!isAllowedMediaHost(targetUrl)) {
    res.writeHead(403, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
    return res.end(JSON.stringify({ success: false, error: 'Host not permitted' }));
  }
  const hash = crypto.createHash('sha1').update(targetUrl).digest('hex');
  const ext = path.extname(new URL(targetUrl).pathname || '') || '.mp3';
  const legacyHit = path.join(LEGACY_AUDIO_CACHE_DIR, `${hash}${ext}`);
  if (fs.existsSync(legacyHit)) {
    return sendFileWithRange(req, res, legacyHit, 'audio/mpeg');
  }
  const cacheHit = path.join(MEDIA_CACHE_DIR, `${hash}${ext}`);
  if (fs.existsSync(cacheHit)) {
    return sendFileWithRange(req, res, cacheHit, 'audio/mpeg');
  }
  fetchToFileAndServe(req, res, targetUrl, cacheHit);
}

function getLocalIp() {
  const interfaces = os.networkInterfaces();
  for (let name in interfaces) {
    for (let iface of interfaces[name]) {
      if (iface.family === 'IPv4' && !iface.internal) {
        return iface.address;
      }
    }
  }
  return '127.0.0.1';
}

const MIME_TYPES = {
  '.html': 'text/html; charset=UTF-8',
  '.js': 'text/javascript; charset=UTF-8',
  '.css': 'text/css; charset=UTF-8',
  '.json': 'application/json; charset=UTF-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.wav': 'audio/wav',
  '.mp3': 'audio/mpeg',
  '.pdf': 'application/pdf',
  '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  '.glb': 'model/gltf-binary',
  '.gltf': 'model/gltf+json',
  '.xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
};

// =========================================================================
// QUẢN LÝ PHIÊN (SERVER SESSION STORE & SECURE HTTPONLY COOKIES)
// =========================================================================
let memorySessions = null;

function loadSessionsDatabase() {
  if (memorySessions) return memorySessions;
  try {
    if (fs.existsSync(SESSIONS_FILE)) {
      const data = JSON.parse(fs.readFileSync(SESSIONS_FILE, 'utf8'));
      if (typeof data === 'object' && data !== null) {
        memorySessions = data;
        return memorySessions;
      }
    }
  } catch (err) {
    console.warn('Lỗi đọc database phiên:', err.message);
  }
  memorySessions = {};
  return memorySessions;
}

function saveSessionsDatabase() {
  try {
    const tempFile = SESSIONS_FILE + '.tmp.' + Date.now();
    fs.writeFileSync(tempFile, JSON.stringify(memorySessions || {}, null, 2), 'utf8');
    fs.renameSync(tempFile, SESSIONS_FILE);
  } catch (err) {
    console.error('Lỗi ghi database phiên:', err.message);
  }
}

function createSession(userId, maxAgeMs = 30 * 24 * 3600 * 1000) {
  const sessions = loadSessionsDatabase();
  const token = crypto.randomBytes(32).toString('hex');
  const now = Date.now();
  sessions[token] = {
    userId,
    version: SESSION_SCHEMA_VERSION,
    createdAt: new Date(now).toISOString(),
    expiresAt: now + maxAgeMs
  };
  saveSessionsDatabase();
  return token;
}

function getSession(token) {
  if (!token) return null;
  const sessions = loadSessionsDatabase();
  let session = sessions[token];
  if (!session) {
    try {
      if (fs.existsSync(SESSIONS_FILE)) {
        const fileData = JSON.parse(fs.readFileSync(SESSIONS_FILE, 'utf8'));
        if (fileData && fileData[token]) {
          memorySessions[token] = fileData[token];
          session = fileData[token];
        }
      }
    } catch (e) {}
  }
  if (!session) return null;
  // Invalidate pre-fix sessions because the old public sessions file may have exposed bearer tokens.
  if (session.version !== SESSION_SCHEMA_VERSION) {
    deleteSession(token);
    return null;
  }
  if (session.expiresAt && session.expiresAt < Date.now()) {
    deleteSession(token);
    return null;
  }
  return session;
}

function deleteSession(token) {
  if (!token) return;
  const sessions = loadSessionsDatabase();
  if (sessions[token]) {
    delete sessions[token];
    saveSessionsDatabase();
  }
}

function parseCookies(req) {
  const list = {};
  const cookieHeader = req.headers.cookie;
  if (!cookieHeader) return list;
  cookieHeader.split(';').forEach(cookie => {
    let [name, ...rest] = cookie.split('=');
    name = name?.trim();
    if (!name) return;
    const value = rest.join('=').trim();
    try {
      list[name] = decodeURIComponent(value);
    } catch (e) {
      list[name] = value;
    }
  });
  return list;
}

function getAuthenticatedUserId(req) {
  // 1. Kiểm tra cookie session_token
  const cookies = parseCookies(req);
  const cookieToken = cookies['cd_session'];
  if (cookieToken) {
    const session = getSession(cookieToken);
    if (session) return session.userId;
  }
  // 2. Kiểm tra header Authorization: Bearer <token>
  const authHeader = req.headers['authorization'];
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.substring(7).trim();
    const session = getSession(token);
    if (session) return session.userId;
  }
  return null;
}

function setSessionCookie(res, req, token, maxAgeSeconds = 30 * 24 * 3600) {
  const isSecure = (req.headers['x-forwarded-proto'] === 'https') || (req.socket && req.socket.encrypted);
  const secureFlag = isSecure ? '; Secure' : '';
  res.setHeader('Set-Cookie', [
    `cd_session=${encodeURIComponent(token)}; Path=/; Max-Age=${maxAgeSeconds}; HttpOnly; SameSite=Lax${secureFlag}`,
    `cd_guest=; Path=/; Max-Age=0; SameSite=Lax${secureFlag}`
  ]);
}

function clearSessionCookie(res, req, isGuestLogout = false) {
  const isSecure = (req.headers['x-forwarded-proto'] === 'https') || (req.socket && req.socket.encrypted);
  const secureFlag = isSecure ? '; Secure' : '';
  const cookies = [
    `cd_session=; Path=/; Max-Age=0; HttpOnly; SameSite=Lax${secureFlag}`
  ];
  if (isGuestLogout) {
    cookies.push(`cd_guest=1; Path=/; Max-Age=86400; SameSite=Lax${secureFlag}`);
  }
  res.setHeader('Set-Cookie', cookies);
}

function isAllowedOrigin(origin, req) {
  if (!origin) return true;
  if (req?.headers?.host) {
    const proto = req.headers['x-forwarded-proto'] || (req.socket && req.socket.encrypted ? 'https' : 'http');
    try {
      if (new URL(origin).origin === new URL(`${proto}://${req.headers.host}`).origin) return true;
    } catch (e) {}
  }
  if (origin === 'null') return false;
  const configuredOrigins = [
    process.env.APP_ORIGIN,
    process.env.APP_URL,
    process.env.RENDER_EXTERNAL_URL,
    'https://vient-u.onrender.com',
    'capacitor://localhost',
    'ionic://localhost'
  ].filter(Boolean);
  try {
    const target = new URL(origin).origin;
    if (configuredOrigins.some(value => {
      try { return new URL(value).origin === target; } catch (e) { return false; }
    })) return true;
    const parsed = new URL(origin);
    return ['http:', 'https:'].includes(parsed.protocol) &&
      ['localhost', '127.0.0.1', '[::1]'].includes(parsed.hostname);
  } catch (e) {
    return false;
  }
}

function getCorsHeaders(req) {
  const origin = req.headers.origin;
  const headers = {
    'Vary': 'Origin',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, X-Device-Id, Authorization, X-Requested-With'
  };
  if (origin && isAllowedOrigin(origin, req)) {
    headers['Access-Control-Allow-Origin'] = origin;
    headers['Access-Control-Allow-Credentials'] = 'true';
  }
  return headers;
}

function isPrivateStaticPath(requestPath) {
  if (typeof requestPath !== 'string' || requestPath.includes('\0') || requestPath.includes('\\')) return true;
  const parts = requestPath.split('/').filter(Boolean);
  const lower = parts.map(part => part.toLowerCase());
  if (lower.some(part => part.startsWith('.'))) return true;

  const blockedSegments = new Set([
    'node_modules', 'data_backup_pre_auth', 'tests', 'scripts', 'lib', 'src',
    'certs', 'android', 'www', 'scratch', 'docs', 'deploy', 'recordings',
    'reports_p4_screenshots', '_checkpoint_pre_dictionary_upgrade',
    '_checkpoint_pre_sidebar_toggle', '_checkpoint_pre_ui_revamp'
  ]);
  if (lower.some(part => blockedSegments.has(part))) return true;

  const dataSegmentIndex = lower.indexOf('data');
  if (dataSegmentIndex >= 0) {
    // Default-deny data anywhere in a URL path. Only root /data assets explicitly
    // consumed by the browser are public; /public/data and other nested data paths stay private.
    if (dataSegmentIndex !== 0) return true;
    const dataPath = lower.slice(1);
    const publicRootDataFiles = new Set(['dictionary_lexicon.json', 'dictionary_lemmas.json', 'ca_dao_tuc_ngu_vi_en.json', 'announcements.json']);
    const publicDataDirectories = new Set(['ocr_lang', 'ets2026', 'dailydictation']);
    if (dataPath.length === 0) return true;
    if (dataPath.length === 1 && publicRootDataFiles.has(dataPath[0])) return false;
    if (!publicDataDirectories.has(dataPath[0])) return true;
    if (dataPath[0] === 'ocr_lang') {
      if (dataPath.length !== 2) return true;
      return !/^(?:eng|vie)\.traineddata\.gz$/i.test(dataPath[1]);
    }
    if (dataPath[0] === 'ets2026' || dataPath[0] === 'dailydictation') {
      if (dataPath.length !== 2) return true;
      return !dataPath[1].endsWith('.json');
    }
    return true;
  }

  const publicRootFiles = new Set([
    'index.html', 'manifest.json', 'sw.js', 'favicon.ico', 'app.ico',
    'icon-192.png', 'icon-512.png', 'icon-maskable-512.png',
    'icon-totoro-192.png', 'icon-totoro-512.png',
    'icon-totoro-maskable-512.png', 'casio_cam_sender.html',
    'preview_casio_3d.html', 'preview_diy_device_3d.html'
  ]);
  if (parts.length === 1 && path.extname(parts[0]) && !publicRootFiles.has(lower[0])) return true;
  return false;
}

// Băm mật khẩu scrypt an toàn
function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

function verifyPassword(password, stored) {
  if (!stored) return false;
  if (stored.includes(':')) {
    const [salt, originalHash] = stored.split(':');
    const hash = crypto.scryptSync(password, salt, 64).toString('hex');
    return hash === originalHash;
  }
  return password === stored;
}

// =========================================================================
// QUẢN LÝ TÀI KHOẢN NGƯỜI DÙNG & HỒ SƠ ĐỘC LẬP
// =========================================================================
// HỆ THỐNG MÃ BẠN BÈ ĐỘC QUYỀN (FRIEND CODE SYSTEM)
// =========================================================================
function getOrCreateFriendCode(user) {
  if (!user) return 'ANON-0000';
  if (user.friendCode) return user.friendCode;

  const email = (user.email || '').toLowerCase();
  const name = (user.name || '').toLowerCase();

  // Chủ sở hữu tài khoản (Huynh Dang) nhận mã độc quyền HD-7133
  if (user.id === 'acc-g-1792730904332' || email === 'danghg20008@gmail.com' || name.includes('huynh dang')) {
    user.friendCode = 'HD-7133';
  } else if (user.id === 'acc-1793519844341-74r9' || user.username === 'kiemthu2026') {
    user.friendCode = 'KT-2026';
  } else {
    const rawName = user.name || user.username || 'CB';
    const words = rawName.trim().split(/\s+/);
    let initials = '';
    if (words.length >= 2) {
      initials = (words[0][0] + words[words.length - 1][0]).toUpperCase();
    } else {
      initials = rawName.slice(0, 2).toUpperCase();
    }
    initials = initials.replace(/[^A-Z0-9]/g, '') || 'TD';
    const digits = (user.id ? user.id.replace(/\D/g, '').slice(-4) : '').padStart(4, '7');
    user.friendCode = `${initials}-${digits}`;
  }
  return user.friendCode;
}

function loadUsersDatabase() {
  try {
    if (fs.existsSync(USERS_FILE)) {
      const users = JSON.parse(fs.readFileSync(USERS_FILE, 'utf8'));
      if (Array.isArray(users)) {
        let changed = false;
        users.forEach(u => {
          if (!u.friendCode) {
            getOrCreateFriendCode(u);
            changed = true;
          }
        });
        if (changed) {
          saveUsersDatabase(users);
        }
        return users;
      }
    }
  } catch (err) {
    console.warn('Lỗi đọc database người dùng:', err.message);
  }
  return [];
}

function saveUsersDatabase(users) {
  try {
    fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2), 'utf8');
  } catch (err) {
    console.error('Lỗi ghi database người dùng:', err.message);
  }
}

// Di chuyển dữ liệu cũ cho chủ web khi đăng nhập (Zero Data Loss)
function migrateOwnerDataIfEligible(user) {
  const ownerEmail = (process.env.OWNER_EMAIL || '').trim().toLowerCase();
  const userEmail = (user.email || '').trim().toLowerCase();
  if (!ownerEmail || !userEmail || userEmail !== ownerEmail) {
    return;
  }
  const targetPath = getUserProfilePath(user.id);
  const exists = fs.existsSync(targetPath);
  let shouldMigrate = !exists;
  if (exists) {
    try {
      const current = JSON.parse(fs.readFileSync(targetPath, 'utf8'));
      if (!current.learnedVocabItems || current.learnedVocabItems.length === 0) {
        shouldMigrate = true;
      }
    } catch (e) {
      shouldMigrate = true;
    }
  }

  if (shouldMigrate) {
    const candidates = [
      path.join(PROFILES_DIR, 'acc-1792238705599-v6ol.json'),
      path.join(PROFILES_DIR, 'acc-dang.json')
    ];
    for (const src of candidates) {
      if (fs.existsSync(src)) {
        try {
          const raw = JSON.parse(fs.readFileSync(src, 'utf8'));
          raw.userId = user.id;
          fs.writeFileSync(targetPath, JSON.stringify(raw, null, 2), 'utf8');
          console.log(`[Migration] Đã di chuyển an toàn hồ sơ cũ từ ${path.basename(src)} sang tài khoản chủ web ${user.email} (${user.id})`);
          break;
        } catch (e) {
          console.error('[Migration] Lỗi di chuyển dữ liệu:', e.message);
        }
      }
    }
  }
}

// =========================================================================
// CHUỖI NGÀY HỌC (STREAK) CHUẨN GIỜ VIỆT NAM (Asia/Ho_Chi_Minh)
// =========================================================================
function getVietnamDateString(date = new Date()) {
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Ho_Chi_Minh',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  });
  return formatter.format(date); // Định dạng YYYY-MM-DD
}

function getPreviousDateString(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  dt.setUTCDate(dt.getUTCDate() - 1);
  return dt.toISOString().slice(0, 10);
}

function getVietnamWeekDays(referenceDate = new Date()) {
  const vnStr = getVietnamDateString(referenceDate);
  const [y, m, d] = vnStr.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  const dayOfWeek = dt.getUTCDay(); // 0 là CN, 1 là T2, ..., 6 là T7
  const diffToMonday = dayOfWeek === 0 ? -6 : (1 - dayOfWeek);

  const monday = new Date(dt);
  monday.setUTCDate(monday.getUTCDate() + diffToMonday);

  const days = [];
  const labels = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
  for (let i = 0; i < 7; i++) {
    const cur = new Date(monday);
    cur.setUTCDate(cur.getUTCDate() + i);
    const dateStr = cur.toISOString().slice(0, 10);
    days.push({
      label: labels[i],
      dateStr: dateStr,
      isToday: dateStr === vnStr
    });
  }
  return days;
}

function calculateUserStreak(activityDates = [], referenceDate = new Date()) {
  const todayStr = getVietnamDateString(referenceDate);
  const yesterdayStr = getPreviousDateString(todayStr);
  const uniqueDates = Array.from(new Set(activityDates || [])).sort();
  const dateSet = new Set(uniqueDates);

  const todayStudied = dateSet.has(todayStr);
  const yesterdayStudied = dateSet.has(yesterdayStr);

  let streak = 0;
  if (todayStudied) {
    let cur = todayStr;
    while (dateSet.has(cur)) {
      streak++;
      cur = getPreviousDateString(cur);
    }
  } else if (yesterdayStudied) {
    // Sau 00:00:00 hôm sau nếu chưa học: streak giữ nguyên để chờ hoạt động hôm nay
    let cur = yesterdayStr;
    while (dateSet.has(cur)) {
      streak++;
      cur = getPreviousDateString(cur);
    }
  } else {
    // Không học hôm nay cũng không học hôm qua -> streak = 0
    streak = 0;
  }

  const weekDays = getVietnamWeekDays(referenceDate).map(wd => ({
    ...wd,
    active: dateSet.has(wd.dateStr)
  }));

  return {
    streak,
    todayStudied,
    yesterdayStudied,
    weekDays,
    lastActivityDate: uniqueDates.length > 0 ? uniqueDates[uniqueDates.length - 1] : null
  };
}

// Lưu trữ & Tải tiến độ học tập riêng biệt từng người dùng (Zero Data Loss)
function getUserProfilePath(userId) {
  const safeId = String(userId || 'acc-guest').replace(/[^a-zA-Z0-9_-]/g, '_');
  return path.join(PROFILES_DIR, `${safeId}.json`);
}

function loadUserProfile(userId) {
  const filePath = getUserProfilePath(userId);
  let profile = null;
  try {
    if (fs.existsSync(filePath)) {
      profile = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    }
  } catch (e) {
    console.warn(`Lỗi đọc hồ sơ ${userId}:`, e.message);
  }
  if (!profile) {
    profile = {
      userId: userId,
      lastUpdated: Date.now(),
      state: { xp: 0, streak: 0, vocabLearned: 0, dictationDone: 0, grammarDone: 0, readDone: 0, listenDone: 0, studyMinutes: 0 },
      activityDates: [],
      learnedVocabItems: [],
      savedVocabItems: [],
      takeNotesList: [],
      savedGrammarNotes: [],
      savedWords: [],
      copyingHistory: [],
      dictationHistory: [],
      mockHistory: []
    };
  }

  // Luôn tính toán streak thực tế từ activityDates theo múi giờ Việt Nam
  const streakInfo = calculateUserStreak(profile.activityDates || []);
  if (!profile.state) profile.state = {};
  profile.state.streak = streakInfo.streak;
  profile.streakInfo = streakInfo;

  // Lấy targetScore và examDate từ users_database nếu profile chưa có
  if (!profile.targetScore || !profile.examDate) {
    try {
      const users = loadUsersDatabase();
      const u = users.find(x => x.id === userId);
      if (u) {
        if (!profile.targetScore && u.targetScore) profile.targetScore = u.targetScore;
        if (!profile.examDate && u.examDate) profile.examDate = u.examDate;
      }
    } catch (e) {}
  }

  return profile;
}

function saveUserProfile(userId, profileData) {
  const filePath = getUserProfilePath(userId);
  try {
    const existing = loadUserProfile(userId);
    const combinedDates = Array.from(new Set([
      ...(existing.activityDates || []),
      ...(profileData.activityDates || [])
    ])).sort();

    const streakInfo = calculateUserStreak(combinedDates);
    const merged = {
      ...existing,
      ...profileData,
      activityDates: combinedDates,
      userId: userId,
      lastUpdated: Date.now()
    };
    if (!merged.state) merged.state = {};
    merged.state.streak = streakInfo.streak;
    merged.streakInfo = streakInfo;

    fs.writeFileSync(filePath, JSON.stringify(merged, null, 2), 'utf8');
    return merged;
  } catch (e) {
    console.error(`Lỗi ghi hồ sơ ${userId}:`, e.message);
    return null;
  }
}

function recordStudyActivity(userId, activityDateStr = null) {
  if (!userId) return null;
  const profile = loadUserProfile(userId);
  const dateToRecord = activityDateStr || getVietnamDateString();
  const dates = new Set(profile.activityDates || []);
  dates.add(dateToRecord);
  profile.activityDates = Array.from(dates).sort();

  const streakInfo = calculateUserStreak(profile.activityDates);
  if (!profile.state) profile.state = {};
  profile.state.streak = streakInfo.streak;
  profile.streakInfo = streakInfo;

  saveUserProfile(userId, profile);

  // Cập nhật streak vào danh sách người dùng trong users_database.json
  try {
    const users = loadUsersDatabase();
    const u = users.find(x => x.id === userId);
    if (u && u.streak !== streakInfo.streak) {
      u.streak = streakInfo.streak;
      saveUsersDatabase(users);
    }
  } catch (e) {}

  return streakInfo;
}

// =========================================================================
// REAL-TIME SERVER-SENT EVENTS (SSE) HUB CHO ĐỒNG BỘ ĐA THIẾT BỊ
// =========================================================================
const sseClients = new Set();

function broadcastSyncEvent(eventData) {
  const msg = `data: ${JSON.stringify(eventData)}\n\n`;
  for (const client of sseClients) {
    try {
      if (client.userId && eventData.userId && client.userId === eventData.userId) {
        client.write(msg);
      }
    } catch (e) {
      sseClients.delete(client);
    }
  }
}

// Giữ kết nối SSE luôn sống
setInterval(() => {
  for (const client of sseClients) {
    try {
      client.write(': keepalive\n\n');
    } catch (e) {
      sseClients.delete(client);
    }
  }
}, 20000);

// =========================================================================
// AI TOEIC TUTOR INTELLIGENCE ENGINE (ETS 2023 - 2027)
// =========================================================================
function expertTOEICReasoningFallback(question, context = {}, trapTitle = '') {
  const q = String(question || '').toLowerCase();
  const ctxStr = typeof context === 'object' ? (context.q || '') + ' ' + (context.explain || '') + ' ' + (context.ans || '') : String(context || '');
  const fullText = (q + ' ' + ctxStr + ' ' + trapTitle).toLowerCase();

  if (fullText.includes('being') || fullText.includes('been') || fullText.includes('part 1') || fullText.includes('tranh tĩnh')) {
    return `### 🤖 Gia Sư AI Phân Tích: Bẫy "Being vs Been" (Part 1 TOEIC)
📌 **Phân tích bản chất:**
- **"is/are BEING + PII"**: Diễn tả một hành động **đang được người tác động trực tiếp lên vật**. Nếu trong tranh **không có người**, đáp án có "being" là **SAI 99%** (ví dụ: *Chairs are being moved* ➔ phải có người đang bưng ghế).
- **"has/have BEEN + PII"**: Diễn tả một trạng thái tĩnh **đã hoàn tất từ trước** (ví dụ: *Documents have been left on the desk* ➔ tài liệu đã được để sẵn trên bàn). Tranh không người rất thích dùng dạng này!

⚠️ **Bẫy đề thi ETS 2023 - 2026:**
Loa phát âm /ˈbiː.ɪŋ/ và /biːn/ rất lướt khiến thí sinh nghe nhầm.
*Ngoại lệ hiếm hoi:* "is being displayed" (đang trưng bày) hoặc "a shadow is being cast" (bóng đổ) vẫn đúng trong tranh tĩnh.

⚡ **Mẹo 3 giây trong phòng thi:**
Tranh không có người ➔ Nghe thấy chữ **"BEING"** là **GẠCH NGAY** không cần suy nghĩ!`;
  }

  if (fullText.includes('gián tiếp') || fullText.includes('né tránh') || fullText.includes('part 2') || fullText.includes('where') || fullText.includes('when') || fullText.includes('who')) {
    return `### 🤖 Gia Sư AI Phân Tích: Bẫy Trả Lời Gián Tiếp (Part 2 ETS 2024 - 2027)
📌 **Phân tích bản chất:**
Đề thi TOEIC hiện đại cắt giảm tối đa các câu hỏi dễ trả lời thẳng (ví dụ: *Where -> At room 101*). Thay vào đó, 45% câu hỏi dùng câu trả lời **gián tiếp, đá trách nhiệm hoặc hỏi ngược lại**.

⚠️ **Các dạng bẫy kinh điển:**
1. **Đá trách nhiệm cho người khác:** *"Ask Ms. Maria"*, *"Mr. David is in charge of that"*.
2. **Kiểm tra văn bản / nguồn tin:** *"It's posted on the bulletin board"*, *"Check your email"*.
3. **Từ chối khéo léo / nêu lý do bận:** *"I have a doctor's appointment"*, *"The flight was delayed"*.
4. **Hỏi ngược lại:** *"Didn't they inform you yesterday?"*.

⚡ **Mẹo 3 giây trong phòng thi:**
Loại các câu lặp âm giống hệt câu hỏi hoặc câu trả lời Yes/No cho câu hỏi Wh- (Who, When, Where, Why). Chọn câu trả lời thể hiện việc kiểm tra nguồn tin hoặc phân công người khác!`;
  }

  if (fullText.includes('-ive') || fullText.includes('-al') || fullText.includes('representative') || fullText.includes('initiative') || fullText.includes('alternative') || fullText.includes('proposal') || fullText.includes('approval')) {
    return `### 🤖 Gia Sư AI Phân Tích: Danh Từ Đặc Biệt Đuôi -ive & -al (Part 5)
📌 **Phân tích bản chất:**
Thí sinh thường học máy móc rằng đuôi *-ive* (như expensive) và *-al* (như national) là Tính từ. ETS cố tình đặt chỗ trống cần điền **Danh từ** nhưng 4 đáp án lại có các từ này để gài bẫy.

⚠️ **10 Danh từ cốt lõi bắt buộc phải thuộc:**
- **representative**: người đại diện (Danh từ chỉ người)
- **initiative**: sáng kiến, kế hoạch mới
- **alternative**: giải pháp thay thế
- **objective**: mục tiêu dự án
- **executive**: cán bộ điều hành cấp cao
- **proposal**: bản đề xuất dự án
- **approval**: sự phê duyệt
- **renewal**: sự gia hạn hợp đồng
- **arrival**: sự đến nơi / hàng về
- **disposal**: việc thanh lý / xử lý rác

⚡ **Mẹo 3 giây trong phòng thi:**
Nếu trước chỗ trống có tính từ (VD: *sales _________*) và câu thiếu chủ ngữ chỉ người đi với hành động phản hồi/liên hệ ➔ Chọn ngay **representative**!`;
  }

  if (fullText.includes('rút gọn') || fullText.includes('mệnh đề quan hệ') || fullText.includes('v-ing') || fullText.includes('v-ed')) {
    return `### 🤖 Gia Sư AI Phân Tích: Rút Gọn Mệnh Đề Quan Hệ (Part 5)
📌 **Phân tích bản chất:**
Câu đã có **động từ chính chia thì** (ví dụ: *must register, was delivered, will attend*). Chỗ trống nằm ngay sau một danh từ để bổ nghĩa.

⚠️ **Quy tắc 2 bước bất bại:**
1. **Sau chỗ trống CÓ TÂN NGỮ (Cụm danh từ):** ➔ Rút gọn dạng CHỦ ĐỘNG: **Chọn V-ing**.
   *VD: Anyone **having** questions should ask the manager. ('questions' là tân ngữ).*
2. **Sau chỗ trống KHÔNG CÓ TÂN NGỮ (Đi với giới từ by / in / at hoặc dấu phẩy):** ➔ Rút gọn BỊ ĐỘNG: **Chọn V-ed / PII**.
   *VD: Goods **purchased** during the sale cannot be returned. (Sau là giới từ 'during').*

⚡ **Mẹo 3 giây trong phòng thi:**
Tìm động từ chính trước! Nếu câu đã có động từ chia thì, tuyệt đối không chọn thêm động từ chia thì nữa mà chỉ chọn V-ing (chủ động) hoặc V-ed (bị động)!`;
  }

  if (fullText.includes('giả định') || fullText.includes('subjunctive') || fullText.includes('đảo ngữ') || fullText.includes('should') || fullText.includes('recommended that') || fullText.includes('insist')) {
    return `### 🤖 Gia Sư AI Phân Tích: Thể Giả Định & Đảo Ngữ Câu Điều Kiện (Xu Hướng 2026 - 2027)
📌 **Phân tích bản chất:**
Đây là dạng câu hỏi phân loại điểm 800 - 990 trong các kỳ thi ETS gần đây:
1. **Thể giả định (Subjunctive Mood):**
   Cấu trúc: *S + (demand/require/request/recommend/insist/suggest) + that + S + **(should) V-nguyên thể**.*
   *Đặc biệt chú ý:* Động từ to be bắt buộc là **"be"**, không chia is/are/was/were dù chủ ngữ là số ít!
   *VD: The manager requested that Mr. Davis **be** present on time.*
2. **Đảo ngữ câu điều kiện (Bỏ chữ IF):**
   - Loại 1: **Should you + V-bare** (= If you + V)
   - Loại 3: **Had we + PII** (= If we had + PII)

⚡ **Mẹo 3 giây trong phòng thi:**
Thấy đầu câu có chỗ trống đứng trước chủ ngữ và động từ nguyên mẫu (VD: *______ you experience any issue...*) ➔ Điền **Should**, không điền If!`;
  }

  if (fullText.includes('liên từ') || fullText.includes('giới từ') || fullText.includes('although') || fullText.includes('despite') || fullText.includes('because') || fullText.includes('due to') || fullText.includes('during') || fullText.includes('while')) {
    return `### 🤖 Gia Sư AI Phân Tích: Liên Từ vs Giới Từ (Part 5)
📌 **Phân tích bản chất:**
Các cặp từ mang **nghĩa giống hệt nhau** nhưng ngữ pháp khác nhau hoàn toàn:
- **LIÊN TỪ (Theo sau là Mệnh đề S + V):**
  * *Because / Since / As* (Bởi vì)
  * *Although / Even though / Though* (Mặc dù)
  * *While* (Trong khi)
- **GIỚI TỪ (Theo sau là Cụm danh từ / V-ing):**
  * *Because of / Due to / Owing to* (Bởi vì)
  * *Despite / In spite of* (Mặc dù)
  * *During* (Trong suốt)

⚡ **Mẹo 3 giây trong phòng thi:**
Nhìn ngay từ thứ 1 đến thứ 3 sau chỗ trống: Có động từ chia thì không? Nếu có động từ chia thì ➔ Chọn Liên từ. Nếu chỉ toàn Danh từ ➔ Chọn Giới từ!`;
  }

  if (fullText.includes('wearing') || fullText.includes('putting on') || fullText.includes('trang phục')) {
    return `### 🤖 Gia Sư AI Phân Tích: Bẫy "Wearing" vs "Putting on" (Part 1 TOEIC)
📌 **Phân tích bản chất:**
- **"WEARING"**: Diễn tả **TRẠNG THÁI** (quần áo, kính, mũ bảo hộ, găng tay đã nằm sẵn trên cơ thể).
- **"PUTTING ON"**: Diễn tả **HÀNH ĐỘNG ĐANG MẶC** (tay đang xỏ vào áo, đang cài cúc, đang đội mũ lên đầu).

⚡ **Mẹo 3 giây trong phòng thi:**
Nếu người trong tranh đã mặc đồ chỉnh tề, hai tay đang làm việc khác (gõ bàn phím, cầm tài liệu) ➔ **CHỌN WEARING, LOẠI NGAY PUTTING ON**!`;
  }

  if (fullText.includes('part 3') || fullText.includes('actually') || fullText.includes('wait') || fullText.includes('đổi ý') || fullText.includes('hội thoại')) {
    return `### 🤖 Gia Sư AI Phân Tích: Bẫy Đổi Ý Phút Chót (Part 3 TOEIC)
📌 **Phân tích bản chất:**
Người nói đầu tiên đề xuất phương án A (ví dụ: *9:00 AM*), nhưng ngay sau đó thốt lên: *"Actually, wait..."* hoặc *"Let's make it 10:00 instead"*.

⚡ **Mẹo 3 giây trong phòng thi:**
Không vội khoanh phương án đầu tiên nghe được! Luôn cảnh giác với các từ nối đảo chiều: **Actually, However, Wait, Instead, On second thought**. Thông tin sau từ nối mới là đáp án chốt!`;
  }

  if (fullText.includes('part 4') || fullText.includes('gate') || fullText.includes('flight') || fullText.includes('announcement') || fullText.includes('sân bay') || fullText.includes('thông báo')) {
    return `### 🤖 Gia Sư AI Phân Tích: Bẫy Thông Báo Sân Bay & Đổi Cổng (Part 4 TOEIC)
📌 **Phân tích bản chất:**
Loa thông báo sân bay thường nhắc đến 2 cổng: Cổng cũ bị hoãn hoặc bảo trì, và Cổng mới hành khách cần di chuyển tới (Gate Change). Thí sinh không nghe kỹ dễ chọn nhầm cổng cũ.

⚡ **Mẹo 3 giây trong phòng thi:**
Chú ý cụm: *"Due to maintenance at Gate X, boarding will now take place at Gate Y"*. Luôn chọn số cổng đứng sau cụm **"will now take place at..."**!`;
  }

  if (fullText.includes('part 6') || fullText.includes('điền câu') || fullText.includes('sentence insert') || fullText.includes('đoạn văn')) {
    return `### 🤖 Gia Sư AI Phân Tích: Bẫy Điền Cả Câu Vào Đoạn Văn (Part 6)
📌 **Phân tích bản chất:**
Dạng bài khó nhất Part 6 đòi hỏi phải chọn 1 trong 4 câu hoàn chỉnh để điền vào đoạn văn. 

⚡ **Quy tắc 3 bước móc xích:**
1. Đọc câu ngay TRƯỚC và câu ngay SAU chỗ trống.
2. Tìm các **đại từ móc nối**: *This, These, Such, As a result, However*.
3. Câu được chọn phải giải thích hoặc tiếp nối trực tiếp ý của câu đứng trước!`;
  }

  if (fullText.includes('part 7') || fullText.includes('đoạn kép') || fullText.includes('đoạn ba') || fullText.includes('cross') || fullText.includes('not') || fullText.includes('true') || fullText.includes('đọc hiểu')) {
    return `### 🤖 Gia Sư AI Phân Tích: Bẫy Đoạn Văn Kép & Ba (Part 7 TOEIC)
📌 **Phân tích bản chất:**
Câu hỏi đối chiếu chéo (Cross-referencing) không bao giờ nằm trọn trong 1 đoạn văn. Bạn phải ghép 2 thông tin từ 2 đoạn:
- Đoạn 1 (Email): Tên dịch vụ hoặc gói thành viên khách hàng chọn (ví dụ: *Premier Plan*).
- Đoạn 2 (Bảng giá/Lịch trình): Quyền lợi hoặc giá tiền tương ứng của gói đó.

⚡ **Mẹo 3 giây trong phòng thi:**
Gặp câu hỏi hỏi về số tiền phải trả hoặc người được chỉ định, hãy khoanh vùng từ khóa ở Đoạn 1 trước, sau đó đối chiếu sang bảng ở Đoạn 2 để tìm đáp án!`;
  }

  return `### 🤖 Gia Sư AI Luyện Thi TOEIC Giải Đáp
📌 **Nội dung câu hỏi:** "${question}"

💡 **Phân tích giải thích chi tiết:**
- Để xử lý câu hỏi này trong đề thi TOEIC, bạn cần xác định rõ **vị trí từ loại** và **ngữ cảnh ngữ pháp doanh nghiệp** (Part 5, 6 hoặc 7).
- Hãy luôn đọc lướt trước và sau chỗ trống:
  1. Xác định Động từ chính (Main Verb) của câu đã có chưa.
  2. Xác định các dấu hiệu thời gian (thì động từ) hoặc giới từ đi kèm.
  3. Áp dụng phương pháp loại trừ 2 đáp án vô lý trước để tăng xác suất chọn đúng lên 50%.

⚡ **Lời khuyên từ Đăng & Gia sư AI:**
Nếu bạn sắp đến ngày thi TOEIC, hãy tập trung vào 3 bẫy hay gặp nhất: Bẫy câu trả lời gián tiếp Part 2, Bẫy danh từ đuôi -ive/-al Part 5, và Bẫy liên từ vs giới từ. Luyện tập đều 20 câu mỗi ngày sẽ giúp bạn tăng từ 100 - 150 điểm chỉ trong 2 tuần!`;
}

function answerWithTOEICAI(question, context = {}, trapTitle = '', callback) {
  const geminiKey = process.env.GEMINI_API_KEY;
  const q = String(question || '').trim();
  const ctxStr = typeof context === 'object' ? JSON.stringify(context) : String(context || '');

  if (geminiKey) {
    try {
      const prompt = `Bạn là Gia Sư AI Luyện Thi TOEIC & Tiếng Anh chuyên sâu trong ứng dụng 'Tôi Đi Đâu Đó'.
Nhiệm vụ: Giải đáp câu hỏi của sinh viên chuẩn bị ra trường về đề thi TOEIC (Part 1 - Part 7), ngữ pháp, từ vựng và bẫy đề thi ETS 2023 - 2027.
Yêu cầu:
1. Giải thích trọng tâm, rõ ràng và gãy gọn bằng tiếng Việt.
2. Nêu rõ bẫy đề thi thường gặp và tại sao đáp án này đúng / các đáp án khác sai.
3. Đưa ra mẹo phản xạ 3 giây trong phòng thi.
4. Kèm bản dịch tiếng Việt mượt mà.

Câu hỏi của học viên: "${q}"
Ngữ cảnh / Đề bài: ${ctxStr}
Chuyên đề bẫy: ${trapTitle}`;

      const postData = JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { maxOutputTokens: 1000, temperature: 0.3 }
      });

      const req = https.request({
        hostname: 'generativelanguage.googleapis.com',
        path: `/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiKey}`,
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(postData)
        },
        timeout: 6000
      }, res => {
        let data = '';
        res.on('data', chunk => data += chunk);
        res.on('end', () => {
          try {
            const parsed = JSON.parse(data);
            const text = parsed?.candidates?.[0]?.content?.parts?.[0]?.text;
            if (text) {
              return callback(text);
            }
          } catch(e) {}
          callback(expertTOEICReasoningFallback(q, context, trapTitle));
        });
      });

      req.on('error', () => {
        callback(expertTOEICReasoningFallback(q, context, trapTitle));
      });
      req.on('timeout', () => {
        req.destroy();
        callback(expertTOEICReasoningFallback(q, context, trapTitle));
      });
      req.write(postData);
      req.end();
      return;
    } catch(err) {
      // fallback
    }
  }

  callback(expertTOEICReasoningFallback(q, context, trapTitle));
}

// =========================================================================
// QUẢN LÝ TỪ ĐIỂN & TRA CỨU COLLOCATION ĐA TẦNG (ONLINE & LOCAL CACHE)
// =========================================================================
const DICT_CACHE_FILE = path.join(DATA_DIR, 'dictionary_cache.json');
const DICT_LEXICON_FILE = path.join(DATA_DIR, 'dictionary_lexicon.json');
const DICT_LEMMAS_FILE = path.join(DATA_DIR, 'dictionary_lemmas.json');

let dictionaryCache = {};
let dictionaryLexicon = {};
let dictionaryLemmas = {};

try {
  if (fs.existsSync(DICT_CACHE_FILE)) {
    dictionaryCache = JSON.parse(fs.readFileSync(DICT_CACHE_FILE, 'utf8'));
  }
} catch (e) {
  dictionaryCache = {};
}

try {
  if (fs.existsSync(DICT_LEXICON_FILE)) {
    dictionaryLexicon = JSON.parse(fs.readFileSync(DICT_LEXICON_FILE, 'utf8'));
  }
} catch (e) {
  dictionaryLexicon = {};
}

try {
  if (fs.existsSync(DICT_LEMMAS_FILE)) {
    dictionaryLemmas = JSON.parse(fs.readFileSync(DICT_LEMMAS_FILE, 'utf8'));
  }
} catch (e) {
  dictionaryLemmas = {};
}

function saveDictionaryCache() {
  try {
    fs.writeFileSync(DICT_CACHE_FILE, JSON.stringify(dictionaryCache, null, 2), 'utf8');
  } catch (e) {}
}

function fetchHttpsJson(url, callback) {
  try {
    const req = https.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        'Accept': 'application/json'
      }
    }, res => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const json = JSON.parse(data);
          callback(null, json, res.statusCode);
        } catch (err) {
          callback(err, null, res.statusCode);
        }
      });
    });
    req.on('error', err => callback(err, null, 500));
    req.setTimeout(6500, () => {
      req.destroy();
      callback(new Error('Timeout'), null, 408);
    });
  } catch (err) {
    callback(err, null, 500);
  }
}

// =========================================================================
// KHO TỪ VỰNG CHUẨN ANH - VIỆT VÀ HỌ TỪ TOÀN DIỆN CHO DICTIONARY API
// =========================================================================
const CORE_VI_LEXICON = {
  "economic": {
    word: "economic",
    headword: "economic",
    phonetic: "/ˌiː.kəˈnɒm.ɪk/",
    partOfSpeech: "Adjective",
    vi: "Thuộc về kinh tế, liên quan đến nền kinh tế, chính sách kinh tế",
    mainMeaning: "Thuộc về kinh tế, liên quan đến nền kinh tế, chính sách kinh tế",
    definition: "Connected with the economy of a country, an area, or a society; connected with trade, industry, and the management of money.",
    examTag: "TOEIC / VSTEP Core Vocabulary",
    wordFamily: {
      noun: [
        { term: "economy", vi: "nền kinh tế, sự tiết kiệm" },
        { term: "economics", vi: "môn kinh tế học" },
        { term: "economist", vi: "nhà kinh tế học" }
      ],
      verb: [
        { term: "economize", vi: "tiết kiệm, thắt chặt chi tiêu" }
      ],
      adj: [
        { term: "economic", vi: "thuộc về kinh tế (chính sách, khủng hoảng, phát triển)" },
        { term: "economical", vi: "tiết kiệm, không lãng phí (giải pháp, chi phí)" }
      ],
      adv: [
        { term: "economically", vi: "về phương diện kinh tế, một cách tiết kiệm" }
      ]
    },
    synonyms: ["financial", "monetary", "fiscal", "budgetary", "commercial"],
    antonyms: ["non-economic", "uneconomic"],
    collocations: [
      { en: "economic growth", vi: "sự tăng trưởng kinh tế" },
      { en: "economic recovery", vi: "sự phục hồi kinh tế" },
      { en: "economic downturn / crisis", vi: "suy thoái / khủng hoảng kinh tế" },
      { en: "economic policy", vi: "chính sách kinh tế" },
      { en: "economic development", vi: "phát triển kinh tế" }
    ],
    idioms: [
      { en: "economic climate", vi: "bầu không khí / tình hình kinh tế chung" },
      { en: "economic powerhouse", vi: "đầu tàu kinh tế, cường quốc kinh tế" }
    ],
    toeicNote: "💡 Bẫy kinh điển Part 5 TOEIC: Phân biệt 'economic' (thuộc kinh tế: economic growth) và 'economical' (tiết kiệm tiền: an economical car, economical choice)!",
    examples: [
      { en: "The government announced new measures to stimulate economic growth.", vi: "Chính phủ đã công bố các biện pháp mới nhằm kích thích tăng trưởng kinh tế." },
      { en: "Many small businesses struggled during the recent economic downturn.", vi: "Nhiều doanh nghiệp nhỏ đã gặp khó khăn trong đợt suy thoái kinh tế vừa qua." }
    ]
  },

  "economy": {
    word: "economy",
    headword: "economy",
    phonetic: "/ɪˈkɒn.ə.mi/",
    partOfSpeech: "Noun",
    vi: "Nền kinh tế; sự tiết kiệm chi tiêu; hạng ghế phổ thông (máy bay)",
    mainMeaning: "Nền kinh tế; sự tiết kiệm chi tiêu; hạng ghế phổ thông (máy bay)",
    definition: "The system of trade and industry by which the wealth of a country is made and used; the intentional saving of money or resources.",
    examTag: "TOEIC / VSTEP Core Vocabulary",
    wordFamily: {
      noun: [
        { term: "economy", vi: "nền kinh tế, sự tiết kiệm" },
        { term: "economics", vi: "môn kinh tế học" },
        { term: "economist", vi: "nhà kinh tế học" }
      ],
      verb: [
        { term: "economize", vi: "tiết kiệm, cắt giảm chi phí" }
      ],
      adj: [
        { term: "economic", vi: "thuộc kinh tế" },
        { term: "economical", vi: "tiết kiệm chi phí" }
      ],
      adv: [
        { term: "economically", vi: "về mặt kinh tế" }
      ]
    },
    synonyms: ["market", "financial system", "wealth", "frugality"],
    antonyms: ["waste", "extravagance"],
    collocations: [
      { en: "global economy", vi: "nền kinh tế toàn cầu" },
      { en: "boost the economy", vi: "thúc đẩy nền kinh tế" },
      { en: "economy class", vi: "vé máy bay hạng phổ thông" },
      { en: "market economy", vi: "nền kinh tế thị trường" }
    ],
    idioms: [
      { en: "economies of scale", vi: "hiệu quả kinh tế theo quy mô (sản xuất nhiều giá thành giảm)" }
    ],
    toeicNote: "💡 Đề TOEIC hay kiểm tra cụm 'boost / revive the local economy' (thúc đẩy nền kinh tế địa phương).",
    examples: [
      { en: "Tourism plays a vital role in the country's national economy.", vi: "Du lịch đóng một vai trò quan trọng trong nền kinh tế quốc gia của đất nước." },
      { en: "We decided to book economy class tickets to reduce travel expenses.", vi: "Chúng tôi quyết định đặt vé hạng phổ thông để giảm bớt chi phí đi lại." }
    ]
  },

  "country": {
    word: "country",
    phonetic: "/ˈkʌn.tri/",
    partOfSpeech: "Noun & Adjective",
    vi: "Quốc gia, đất nước, quê hương (Danh từ); thuộc nông thôn, miền quê (Tính từ)",
    definition: "An area of land that is controlled by its own government; an area outside cities with fields, woods, and farms.",
    examTag: "TOEIC / VSTEP Core Vocabulary",
    wordFamily: {
      noun: [
        { term: "country", vi: "quốc gia, đất nước, vùng thôn quê" },
        { term: "countryside", vi: "miền quê, vùng nông thôn thanh bình" },
        { term: "compatriot", vi: "đồng bào, người cùng nước" },
        { term: "countryman", vi: "người đồng hương, người sống ở nông thôn" }
      ],
      verb: [
        { term: "nationalize", vi: "quốc hữu hóa (đưa tài sản về sở hữu nhà nước)" }
      ],
      adj: [
        { term: "country", vi: "thuộc miền quê (country house, country road)" },
        { term: "countrywide", vi: "trên quy mô toàn quốc, khắp cả nước" },
        { term: "cross-country", vi: "xuyên quốc gia, băng đồng" }
      ],
      adv: [
        { term: "countrywide", vi: "trên toàn bộ lãnh thổ quốc gia" },
        { term: "nationwide", vi: "trên phạm vi toàn quốc" }
      ]
    },
    synonyms: ["nation", "state", "homeland", "territory", "countryside", "rural area"],
    antonyms: ["city", "metropolis", "urban center"],
    collocations: [
      { en: "across the country", vi: "trên khắp cả nước" },
      { en: "host country", vi: "quốc gia đăng cai tổ chức" },
      { en: "developing / developed country", vi: "quốc gia đang phát triển / phát triển" },
      { en: "country of origin", vi: "nước xuất xứ của hàng hóa" },
      { en: "countrywide distribution network", vi: "mạng lưới phân phối trên toàn quốc" }
    ],
    idioms: [
      { en: "go to the country", vi: "tiến hành tổng tuyển cử toàn quốc" },
      { en: "another country", vi: "một thế giới hoàn toàn khác biệt" }
    ],
    toeicNote: "💡 Chú ý trong bài thi: Khi muốn diễn đạt 'trên phạm vi toàn quốc', đề thi TOEIC thường dùng trạng từ 'nationwide' hoặc 'countrywide' (e.g. Sales increased nationwide).",
    examples: [
      { en: "The company operates over two hundred stores across the country.", vi: "Công ty vận hành hơn 200 cửa hàng trên khắp cả nước." },
      { en: "Our products meet strict safety standards in every destination country.", vi: "Sản phẩm của chúng tôi đáp ứng các tiêu chuẩn an toàn nghiêm ngặt tại mọi quốc gia xuất khẩu." }
    ]
  },

  "half": {
    word: "half",
    phonetic: "/hɑːf/",
    partOfSpeech: "Noun, Adjective & Adverb",
    vi: "Một nửa, phần chia đôi (Danh từ/Tính từ); chia đôi, giảm một nửa (Động từ: halve)",
    definition: "One of two usually roughly equal parts into which anything may be divided.",
    examTag: "TOEIC / VSTEP Core Vocabulary",
    wordFamily: {
      noun: [
        { term: "half", vi: "một nửa, phần nửa" },
        { term: "halves", vi: "các nửa (dạng danh từ số nhiều)" }
      ],
      verb: [
        { term: "halve", vi: "chia đôi, giảm đi một nửa" }
      ],
      adj: [
        { term: "half", vi: "nửa, một nửa (half price, a half portion)" },
        { term: "halfway", vi: "ở giữa chừng, thỏa hiệp" }
      ],
      adv: [
        { term: "half", vi: "một nửa, một phần (half full, half cooked)" },
        { term: "halfway", vi: "ở lưng chừng, nửa đường" }
      ]
    },
    synonyms: ["portion", "fraction", "semi-", "segment"],
    antonyms: ["whole", "entirety", "total"],
    collocations: [
      { en: "first half / second half of the year", vi: "nửa đầu / nửa cuối của năm" },
      { en: "cut / divide something in half", vi: "cắt / chia cái gì làm đôi" },
      { en: "half-price discount", vi: "giảm giá nửa giá (50%)" },
      { en: "half an hour", vi: "nửa tiếng đồng hồ (30 phút)" },
      { en: "meet somebody halfway", vi: "nhượng bộ, thỏa hiệp với ai đó" }
    ],
    idioms: [
      { en: "meet someone halfway", vi: "hai bên cùng nhượng bộ để đạt thỏa thuận" },
      { en: "not half bad", vi: "khá tốt, tốt hơn mong đợi" }
    ],
    toeicNote: "⚠️ Cấu trúc TOEIC Part 5: 'Half of the + Danh từ'. Động từ chia theo danh từ phía sau 'of': 'Half of the budget WAS spent' nhưng 'Half of the employees WERE present'. Động từ của 'half' là 'halve' (chia đôi).",
    examples: [
      { en: "Operating profits dropped by more than half during the economic downturn.", vi: "Lợi nhuận hoạt động đã giảm hơn một nửa trong giai đoạn kinh tế suy thoái." },
      { en: "The engineering team managed to halve the production cycle time this quarter.", vi: "Đội ngũ kỹ thuật đã rút ngắn một nửa thời gian chu kỳ sản xuất trong quý này." }
    ]
  },

  "call": {
    word: "call",
    phonetic: "/kɔːl/",
    partOfSpeech: "Verb & Noun",
    vi: "Gọi điện, kêu gọi, triệu tập (Động từ); cuộc gọi, yêu cầu (Danh từ)",
    definition: "To speak to somebody by telephone; to give a particular name to somebody/something.",
    examTag: "TOEIC / VSTEP Core Vocabulary",
    wordFamily: {
      noun: [
        { term: "call", vi: "cuộc điện thoại, tiếng gọi" },
        { term: "caller", vi: "người gọi điện thoại" }
      ],
      verb: [
        { term: "call", vi: "gọi điện thoại, triệu tập cuộc họp" },
        { term: "recall", vi: "thu hồi sản phẩm lỗi, nhớ lại" }
      ],
      adj: [
        { term: "callable", vi: "có thể thu hồi trước hạn (trái phiếu)" }
      ],
      adv: []
    },
    synonyms: ["telephone", "phone", "contact", "summon", "convene"],
    antonyms: ["ignore", "dismiss"],
    collocations: [
      { en: "return a phone call", vi: "gọi điện thoại lại cho ai" },
      { en: "call a meeting", vi: "triệu tập một cuộc họp khẩn" },
      { en: "call for action", vi: "kêu gọi hành động" },
      { en: "call off the event", vi: "hủy bỏ sự kiện" }
    ],
    idioms: [
      { en: "call it a day", vi: "kết thúc một ngày làm việc" },
      { en: "close call", vi: "tình huống thoát hiểm trong gang tấc" }
    ],
    toeicNote: "💡 Cụm 'call off' = cancel (hủy bỏ). 'Call on / upon' = kêu gọi, yêu cầu ai làm gì.",
    examples: [
      { en: "Please return Mr. Tanaka's phone call as soon as you arrive at the office.", vi: "Vui lòng gọi lại cho ông Tanaka ngay khi bạn tới văn phòng." },
      { en: "The director decided to call a special meeting to discuss the budget deficit.", vi: "Giám đốc đã quyết định triệu tập cuộc họp đặc biệt để thảo luận về thâm hụt ngân sách." }
    ]
  }
};

function isActualVietnameseText(text) {
  if (!text || typeof text !== 'string') return false;
  const s = text.trim();
  if (!s || s.length < 2) return false;
  if (/^\((chiefly|archaic|informal|formal|slang|british|us)\)/i.test(s)) return false;
  if (/^(an? |the |one of |to |having |relating to |characterized by |connected with )/i.test(s)) return false;
  const vnDiacritics = /[àáảãạăắằẵặâấầẫậđèéẻẽẹêếềễệìíỉĩịòóỏõọôốồỗộơớờởỡợùúủũụưứừửữựỳýỷỹỵ]/i;
  return vnDiacritics.test(s);
}

function formatCleanPartOfSpeech(posList) {
  if (!posList || !posList.length) return 'General Vocabulary';
  const filtered = posList.filter(p => !['Preposition', 'Interjection', 'Article', 'Pronoun'].includes(p) || posList.length === 1);
  if (filtered.length === 1) return filtered[0];
  if (filtered.length === 2) return `${filtered[0]} & ${filtered[1]}`;
  return `${filtered.slice(0, -1).join(', ')} & ${filtered[filtered.length - 1]}`;
}

// =========================================================================
// EXPERT PHRASE BANK (TIER 3 EXPERT SYNTHESIS & PHRASAL VERBS)
// =========================================================================
const EXPERT_PHRASE_BANK = {
  "supreme leader": {
    query: "supreme leader",
    rootForm: "supreme leader",
    ipa: { us: "/suːˈpriːm ˈliːdər/", uk: "/suːˈpriːm ˈliːdər/" },
    pos: "compound noun",
    vietnameseMeaning: "Nhà lãnh đạo tối cao, nguyên thủ tối cao",
    definitions: [
      {
        en: "The highest ranking leader holding ultimate authority in a state or political body.",
        vi: "Nhà lãnh đạo có thứ bậc cao nhất, nắm giữ quyền lực tối cao trong một quốc gia hoặc tổ chức chính trị.",
        exampleEn: "The supreme leader delivered an address to the nation on state television.",
        exampleVi: "Nhà lãnh đạo tối cao đã phát biểu trước toàn dân trên đài truyền hình quốc gia."
      }
    ],
    wordFamily: { noun: "leader, leadership", verb: "lead", adjective: "supreme" },
    collocations: ["the supreme leader's decree", "meeting with the supreme leader"],
    examContext: "IELTS / VSTEP Academic & Political English"
  },
  "supreme leaders": {
    query: "supreme leaders",
    rootForm: "supreme leader",
    ipa: { us: "/suːˈpriːm ˈliːdərz/", uk: "/suːˈpriːm ˈliːdərz/" },
    pos: "compound noun",
    vietnameseMeaning: "Các nhà lãnh đạo tối cao (dạng số nhiều)",
    definitions: [
      {
        en: "Plural form of supreme leader: highest-ranking state or political leaders.",
        vi: "Dạng số nhiều của supreme leader: những người nắm quyền lãnh đạo cao nhất.",
        exampleEn: "Supreme leaders from across the region convened for the international summit.",
        exampleVi: "Các nhà lãnh đạo tối cao từ khắp khu vực đã tề tựu tham dự hội nghị thượng đỉnh quốc tế."
      }
    ],
    wordFamily: { noun: "leader, leadership", verb: "lead", adjective: "supreme" },
    collocations: ["summit of supreme leaders"],
    examContext: "IELTS / VSTEP Academic English"
  },
  "head of state meeting": {
    query: "head of state meeting",
    rootForm: "head of state meeting",
    ipa: { us: "/ˌhed əv ˈsteɪt ˈmiːtɪŋ/", uk: "/ˌhed əv ˈsteɪt ˈmiːtɪŋ/" },
    pos: "compound noun / phrase",
    vietnameseMeaning: "Cuộc họp thượng đỉnh nguyên thủ quốc gia, hội nghị cấp cao nguyên thủ",
    definitions: [
      {
        en: "A high-level summit or formal conference attended by national leaders and heads of state.",
        vi: "Hội nghị thượng đỉnh cấp cao có sự tham dự của các nhà lãnh đạo và nguyên thủ quốc gia.",
        exampleEn: "The upcoming head of state meeting will focus on regional security and economic cooperation.",
        exampleVi: "Cuộc họp nguyên thủ quốc gia sắp tới sẽ tập trung vào an ninh khu vực và hợp tác kinh tế."
      }
    ],
    wordFamily: { noun: "head, state, meeting", verb: "meet", adjective: "-" },
    collocations: ["convene a head of state meeting", "annual head of state meeting"],
    examContext: "Chủ đề Ngoại giao - Quan hệ quốc tế trong đề thi TOEIC / VSTEP"
  },
  "head of government": {
    query: "head of government",
    rootForm: "head of government",
    ipa: { us: "/ˌhed əv ˈɡʌvərnmənt/", uk: "/ˌhed əv ˈɡʌvnmənt/" },
    pos: "compound noun",
    vietnameseMeaning: "Người đứng đầu chính phủ, thủ tướng (lãnh đạo nhánh hành pháp)",
    definitions: [
      {
        en: "The chief officer of the executive branch of a government, often bearing the title of prime minister.",
        vi: "Người đứng đầu nhánh hành pháp của chính phủ, thường giữ chức vụ thủ tướng.",
        exampleEn: "The head of government presided over the weekly cabinet meeting.",
        exampleVi: "Người đứng đầu chính phủ đã chủ trì phiên họp nội các hàng tuần."
      }
    ],
    wordFamily: { noun: "government", verb: "govern", adjective: "governmental" },
    collocations: ["powers of the head of government"],
    examContext: "Phân biệt với 'head of state' (nguyên thủ quốc gia)"
  },
  "head of state": {
    query: "head of state",
    rootForm: "head of state",
    ipa: { us: "/ˌhed əv ˈsteɪt/", uk: "/ˌhed əv ˈsteɪt/" },
    pos: "compound noun / phrase",
    vietnameseMeaning: "Người đứng đầu nhà nước, nguyên thủ quốc gia",
    definitions: [
      {
        en: "The official leader of a country, who represents it both domestically and internationally.",
        vi: "Nhà lãnh đạo chính thức của một quốc gia, đại diện cho quốc gia cả trong và ngoài nước.",
        exampleEn: "The head of state addressed the nation regarding international cooperation.",
        exampleVi: "Nguyên thủ quốc gia đã phát biểu trước toàn dân về hợp tác quốc tế."
      }
    ],
    wordFamily: {
      noun: "head, state",
      verb: "head (lãnh đạo)",
      adjective: "-"
    },
    collocations: ["meeting of heads of state", "council of heads of state", "visit of the head of state"],
    examContext: "Thường gặp trong TOEIC Part 7 / VSTEP Reading chủ đề Chính trị - Hợp tác quốc tế"
  },
  "heads of state": {
    query: "heads of state",
    rootForm: "head of state",
    ipa: { us: "/ˌhedz əv ˈsteɪt/", uk: "/ˌhedz əv ˈsteɪt/" },
    pos: "compound noun / phrase",
    vietnameseMeaning: "Các nguyên thủ quốc gia, những người đứng đầu nhà nước",
    definitions: [
      {
        en: "The official leaders of countries, who represent them both domestically and internationally.",
        vi: "Các nhà lãnh đạo chính thức của các quốc gia, đại diện cho quốc gia cả trong và ngoài nước.",
        exampleEn: "The heads of state met in Geneva to discuss the peace treaty.",
        exampleVi: "Các nguyên thủ quốc gia đã gặp nhau tại Geneva để thảo luận về hiệp ước hòa bình."
      }
    ],
    wordFamily: {
      noun: "head, state",
      verb: "head (lãnh đạo)",
      adjective: "-"
    },
    collocations: ["meeting of heads of state", "council of heads of state", "summit of heads of state"],
    examContext: "Thường gặp trong TOEIC Part 7 / VSTEP Reading chủ đề Chính trị - Hợp tác quốc tế"
  },
  "run out of": {
    query: "run out of",
    rootForm: "run out of",
    ipa: { us: "/rʌn aʊt əv/", uk: "/rʌn aʊt əv/" },
    pos: "phrasal verb",
    vietnameseMeaning: "Hết, cạn kiệt (thời gian, tiền bạc, tài nguyên, nguyên liệu)",
    definitions: [
      {
        en: "To finish, use, or sell all of something, so that there is none left.",
        vi: "Dùng hết sạch hoặc cạn kiệt một thứ gì đó, không còn lại gì.",
        exampleEn: "We are running out of time to complete the quarterly financial report.",
        exampleVi: "Chúng ta sắp hết thời gian để hoàn thành báo cáo tài chính quý."
      }
    ],
    wordFamily: {
      noun: "run-out",
      verb: "run out of",
      adjective: "-"
    },
    collocations: ["run out of time", "run out of money", "run out of stock", "run out of patience"],
    examContext: "Cụm phrasal verb kinh điển trong bài thi TOEIC Part 3, 4 (hội thoại công sở) & Part 5"
  },
  "running out of": {
    query: "running out of",
    rootForm: "run out of",
    ipa: { us: "/ˈrʌnɪŋ aʊt əv/", uk: "/ˈrʌnɪŋ aʊt əv/" },
    pos: "phrasal verb",
    vietnameseMeaning: "Đang cạn kiệt, đang hết dần (thì tiếp diễn)",
    definitions: [
      {
        en: "In the process of exhausting or finishing the available supply of something.",
        vi: "Đang trong tình trạng cạn kiệt hoặc sắp hết nguồn cung cấp.",
        exampleEn: "The department is running out of budget for new hardware supplies.",
        exampleVi: "Bộ phận đang cạn kiệt ngân sách dành cho việc mua sắm trang thiết bị phần cứng mới."
      }
    ],
    wordFamily: {
      noun: "run-out",
      verb: "run out of",
      adjective: "-"
    },
    collocations: ["running out of time", "running out of budget", "running out of options"],
    examContext: "Dạng tiếp diễn rất hay xuất hiện trong TOEIC Part 3 và Part 5"
  },
  "carry out": {
    query: "carry out",
    rootForm: "carry out",
    ipa: { us: "/ˈkæri aʊt/", uk: "/ˈkæri aʊt/" },
    pos: "phrasal verb",
    vietnameseMeaning: "Tiến hành, thực hiện, triển khai (kế hoạch, dự án, khảo sát, kiểm tra)",
    definitions: [
      {
        en: "To perform or complete a job, activity, survey, or plan.",
        vi: "Thực hiện hoặc hoàn tất một công việc, hoạt động, khảo sát hoặc kế hoạch.",
        exampleEn: "The engineering team will carry out safety inspections next week.",
        exampleVi: "Đội ngũ kỹ sư sẽ tiến hành kiểm tra an toàn vào tuần tới."
      }
    ],
    wordFamily: {
      noun: "-",
      verb: "carry out",
      adjective: "-"
    },
    collocations: ["carry out a survey", "carry out an inspection", "carry out market research", "carry out a project"],
    examContext: "Từ khóa ăn điểm then chốt trong TOEIC Part 5, 6 và 7"
  },
  "carried out": {
    query: "carried out",
    rootForm: "carry out",
    ipa: { us: "/ˈkærid aʊt/", uk: "/ˈkærid aʊt/" },
    pos: "phrasal verb",
    vietnameseMeaning: "Đã tiến hành, được thực hiện (dạng quá khứ / phân từ bị động)",
    definitions: [
      {
        en: "Past and past participle of carry out; having executed a plan or task.",
        vi: "Dạng quá khứ / bị động của 'carry out'; đã được tiến hành hoặc thực thi.",
        exampleEn: "The comprehensive survey was carried out across ten regional branches.",
        exampleVi: "Cuộc khảo sát toàn diện đã được tiến hành trên mười chi nhánh khu vực."
      }
    ],
    wordFamily: {
      noun: "-",
      verb: "carry out",
      adjective: "-"
    },
    collocations: ["be carried out by", "successfully carried out"],
    examContext: "Cấu trúc bị động 'be carried out' là dạng câu hỏi ngữ pháp kinh điển trong TOEIC Part 5"
  },
  "look forward to": {
    query: "look forward to",
    rootForm: "look forward to",
    ipa: { us: "/lʊk ˈfɔːrwərd tuː/", uk: "/lʊk ˈfɔːwəd tuː/" },
    pos: "phrasal verb",
    vietnameseMeaning: "Trông mong, háo hức chờ đợi (sau 'to' bắt buộc là V-ing hoặc Danh từ)",
    definitions: [
      {
        en: "To feel pleased and excited about something that is going to happen.",
        vi: "Cảm thấy hào hứng và trông đợi một điều gì đó sắp xảy ra.",
        exampleEn: "We look forward to receiving your constructive feedback on the proposal.",
        exampleVi: "Chúng tôi rất mong nhận được phản hồi đóng góp của bạn về bản đề xuất."
      }
    ],
    wordFamily: {
      noun: "-",
      verb: "look forward to",
      adjective: "-"
    },
    collocations: ["look forward to hearing from you", "look forward to working with you", "look forward to your reply"],
    examContext: "MẪU BẪY KINH ĐIỂN TOEIC: Bắt buộc dùng V-ing hoặc Noun sau 'to', cấm dùng V nguyên mẫu!"
  },
  "looking forward to": {
    query: "looking forward to",
    rootForm: "look forward to",
    ipa: { us: "/ˈlʊkɪŋ ˈfɔːrwərd tuː/", uk: "/ˈlʊkɪŋ ˈfɔːwəd tuː/" },
    pos: "phrasal verb",
    vietnameseMeaning: "Đang rất mong đợi, trông đợi (thì tiếp diễn)",
    definitions: [
      {
        en: "Expressing active anticipation for an upcoming event or communication.",
        vi: "Bày tỏ sự háo hức và tích cực đón chờ một sự kiện hoặc thư từ phản hồi sắp tới.",
        exampleEn: "I am looking forward to attending the international trade seminar tomorrow.",
        exampleVi: "Tôi đang rất trông đợi được tham dự hội thảo thương mại quốc tế vào ngày mai."
      }
    ],
    wordFamily: {
      noun: "-",
      verb: "look forward to",
      adjective: "-"
    },
    collocations: ["looking forward to meeting you", "looking forward to the opening ceremony"],
    examContext: "Câu kết thúc kinh điển trong email thương mại Part 7 TOEIC"
  },
  "in charge of": {
    query: "in charge of",
    rootForm: "in charge of",
    ipa: { us: "/ɪn tʃɑːrdʒ əv/", uk: "/ɪn tʃɑːdʒ əv/" },
    pos: "idiom / phrase",
    vietnameseMeaning: "Phụ trách, chịu trách nhiệm chính về (bộ phận, dự án, công việc)",
    definitions: [
      {
        en: "Having responsibility for or control of someone or something.",
        vi: "Nắm quyền điều hành hoặc chịu trách nhiệm về một việc hoặc nhóm người nào đó.",
        exampleEn: "Mr. Harrison is in charge of quality assurance for all manufacturing plants.",
        exampleVi: "Ông Harrison phụ trách đảm bảo chất lượng cho toàn bộ các nhà máy sản xuất."
      }
    ],
    wordFamily: {
      noun: "charge (trách nhiệm, tiền phí)",
      verb: "charge (giao nhiệm vụ, tính phí)",
      adjective: "-"
    },
    collocations: ["be in charge of", "put someone in charge of", "person in charge of"],
    examContext: "Thường xuyên xuất hiện trong TOEIC Part 5, Part 6 và email Part 7"
  },
  "take care of": {
    query: "take care of",
    rootForm: "take care of",
    ipa: { us: "/teɪk ker əv/", uk: "/teɪk keər əv/" },
    pos: "idiom / phrase",
    vietnameseMeaning: "Chăm sóc, giải quyết chu toàn (vấn đề, khách hàng, thủ tục)",
    definitions: [
      {
        en: "To deal with something or look after someone.",
        vi: "Xử lý, giải quyết thỏa đáng một vấn đề hoặc chăm sóc ai đó.",
        exampleEn: "Our customer service specialists will take care of your inquiry immediately.",
        exampleVi: "Các chuyên viên chăm sóc khách hàng của chúng tôi sẽ xử lý yêu cầu của bạn ngay lập tức."
      }
    ],
    wordFamily: {
      noun: "care",
      verb: "care",
      adjective: "careful, caring"
    },
    collocations: ["take good care of", "take care of the issue", "take care of customer needs"],
    examContext: "Xuất hiện phổ biến trong hội thoại công sở Part 3 và đoạn văn Part 7"
  },
  "point of view": {
    query: "point of view",
    rootForm: "point of view",
    ipa: { us: "/pɔɪnt əv vjuː/", uk: "/pɔɪnt əv vjuː/" },
    pos: "compound noun",
    vietnameseMeaning: "Quan điểm, góc nhìn, lập trường",
    definitions: [
      {
        en: "A particular attitude or way of considering a matter.",
        vi: "Một thái độ hoặc cách nhìn nhận cụ thể đối với một vấn đề.",
        exampleEn: "From an economic point of view, investing in renewable energy is highly profitable.",
        exampleVi: "Dưới góc nhìn kinh tế, việc đầu tư vào năng lượng tái tạo mang lại lợi nhuận rất cao."
      }
    ],
    wordFamily: {
      noun: "point, view",
      verb: "point (chỉ ra), view (xem xét)",
      adjective: "-"
    },
    collocations: ["from my point of view", "from an economic point of view", "different points of view"],
    examContext: "Cụm từ ghi điểm trong VSTEP Writing/Speaking & TOEIC Reading"
  },
  "cost of living": {
    query: "cost of living",
    rootForm: "cost of living",
    ipa: { us: "/kɔːst əv ˈlɪvɪŋ/", uk: "/kɒst əv ˈlɪvɪŋ/" },
    pos: "compound noun",
    vietnameseMeaning: "Chi phí sinh hoạt, giá cả sinh hoạt thường nhật",
    definitions: [
      {
        en: "The amount of money needed to sustain a certain standard of living.",
        vi: "Số tiền cần thiết để duy trì một mức sống và các nhu cầu cơ bản hàng ngày.",
        exampleEn: "The company offers a cost of living allowance for expatriate staff living in Tokyo.",
        exampleVi: "Công ty cung cấp phụ cấp chi phí sinh hoạt cho nhân viên làm việc tại Tokyo."
      }
    ],
    wordFamily: {
      noun: "cost, living",
      verb: "cost (tốn phí), live (sinh sống)",
      adjective: "-"
    },
    collocations: ["high cost of living", "cost of living allowance", "rising cost of living"],
    examContext: "Chủ đề quyền lợi nhân viên và chính sách đãi ngộ trong TOEIC Part 7"
  }
};

function formatTier3StandardEntry(rawQuery, item, prepInfo) {
  const rootForm = item.rootForm || prepInfo.lemma || prepInfo.segmented || rawQuery;
  const word = item.query || rawQuery;
  const genIpas = IPAHelper.getPhonetics(rootForm);
  const ipaUs = IPAHelper.sanitizeIpaString(item.ipa?.us, rootForm, 'US') || genIpas.us;
  const ipaUk = IPAHelper.sanitizeIpaString(item.ipa?.uk, rootForm, 'UK') || genIpas.uk || ipaUs;
  const pos = item.pos || 'Compound Phrase';
  const vi = item.vietnameseMeaning || item.vi || 'Thuật ngữ tiếng Anh';
  const definitions = Array.isArray(item.definitions) && item.definitions.length > 0 ? item.definitions : [
    {
      en: item.definition || `Essential English term: "${rootForm}".`,
      vi: vi,
      exampleEn: item.examples?.[0]?.en || `Understanding the term "${rootForm}" is beneficial for English proficiency.`,
      exampleVi: item.examples?.[0]?.vi || `Hiểu rõ thuật ngữ "${rootForm}" sẽ hữu ích cho khả năng sử dụng tiếng Anh.`
    }
  ];

  return {
    query: word,
    rootForm: rootForm,
    ipa: { us: ipaUs, uk: ipaUk },
    audio: {
      us: item.audio?.us || '',
      uk: item.audio?.uk || ''
    },
    pos: pos,
    vietnameseMeaning: vi,
    definitions: definitions,
    wordFamily: item.wordFamily || { noun: '-', verb: '-', adjective: '-' },
    collocations: (item.collocations || []).map(c => {
      if (typeof c === 'string') {
        return { phrase: c, en: c, vi: `Cụm diễn đạt: "${c}"` };
      }
      return c;
    }),
    examContext: item.examContext || 'TOEIC / VSTEP Core Vocabulary',

    // Compatibility fields
    headword: rootForm,
    lemma: rootForm,
    word: rootForm,
    phonetic: ipaUs,
    partOfSpeech: pos,
    vi: vi,
    definition: definitions[0]?.en || '',
    senses: definitions.map(d => ({
      pos: pos,
      defEn: d.en,
      meaningVi: d.vi,
      level: 'B2-C1',
      examples: [{ en: d.exampleEn, vi: d.exampleVi }]
    })),
    examples: definitions.map(d => ({ en: d.exampleEn, vi: d.exampleVi })),
    lists: [item.examContext || 'TOEIC / VSTEP Core Vocabulary'],
    examTag: item.examContext || 'TOEIC / VSTEP Core Vocabulary',
    toeicNote: item.examContext || '',
    sources: [
      { name: 'AI Dynamic Lexicographer / Open Vocabulary', license: 'Creative Commons / AI Enhanced', url: 'https://noblefranklin.edu.vn' }
    ],
    flags: {
      exactMatch: true,
      isAiGenerated: true,
      isSegmented: !!prepInfo.isSegmented,
      isLemmaRedirect: !!prepInfo.isLemma,
      machineTranslated: false,
      incomplete: false
    },
    matchedForm: prepInfo.note || '',
    searchedQuery: rawQuery,
    segmentedWord: prepInfo.segmented
  };
}

function synthesizeLinguisticCompoundEntry(rawWord, prepInfo, callback) {
  const target = prepInfo.canonicalQuery || prepInfo.segmented || prepInfo.cleaned;
  const tokens = target.split(' ');

  // Nếu là từ đơn lẻ mà FreeDict API không tìm thấy -> đây là lỗi chính tả (typo) hoặc từ không có thật, trả null để kích hoạt Did-You-Mean
  if (tokens.length <= 1) {
    return callback(null, null);
  }

  // Nếu là chuỗi không có nguyên âm hoặc không hợp lệ
  const hasVowels = /[aeiouy]/i.test(target);
  if (!hasVowels) {
    return callback(null, null);
  }

  // Tra nghĩa Việt qua MyMemory
  const myMemoryUrl = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(target)}&langpair=en|vi`;
  fetchHttpsJson(myMemoryUrl, (transErr, transJson) => {
    let viTranslation = '';
    if (transJson && transJson.responseData && transJson.responseData.translatedText) {
      const candidate = transJson.responseData.translatedText.trim();
      if (candidate.toLowerCase() !== target.toLowerCase() && isActualVietnameseText(candidate)) {
        viTranslation = candidate;
      }
    }
    if (!viTranslation) {
      viTranslation = `Thuật ngữ / Cụm từ: "${target}"`;
    }

    let pos = 'compound noun / phrase';
    if (tokens.length > 1 && ['out', 'up', 'down', 'off', 'in', 'on', 'away', 'back'].includes(tokens[1])) {
      pos = 'phrasal verb';
    } else if (tokens.length >= 3 && ['of', 'in', 'at', 'for'].includes(tokens[1])) {
      pos = 'compound noun / phrase';
    }

    const genIpas = IPAHelper.getPhonetics(target);
    const synthesizedItem = {
      query: rawWord,
      rootForm: target,
      ipa: { us: genIpas.us, uk: genIpas.uk },
      audio: {
        us: '',
        uk: ''
      },
      pos: pos,
      vietnameseMeaning: viTranslation,
      definitions: [
        {
          en: `An essential English phrase or compound expression: "${target}".`,
          vi: viTranslation,
          exampleEn: `Proper usage of "${target}" is highly valued in professional English environments.`,
          exampleVi: `Sử dụng đúng cách cụm từ "${target}" được đánh giá cao trong môi trường làm việc tiếng Anh chuyên nghiệp.`
        }
      ],
      wordFamily: {
        noun: tokens[0] || target,
        verb: tokens.length > 1 ? tokens[0] : '-',
        adjective: '-'
      },
      collocations: [
        `common usage of ${target}`,
        `standard expression with ${target}`
      ],
      examContext: `Cụm từ thông dụng trong các phần đọc hiểu và giao tiếp bài thi TOEIC / VSTEP`
    };

    const formatted = formatTier3StandardEntry(rawWord, synthesizedItem, prepInfo);
    callback(null, formatted);
  });
}

function generateAITier3DictionaryEntry(rawWord, prepInfo, callback) {
  const cleanKey = prepInfo.cleaned;
  const canonicalKey = prepInfo.canonicalQuery;
  const segmentedKey = prepInfo.segmented;

  // 1. Kiểm tra ngân hàng cụm từ chuyên gia EXPERT_PHRASE_BANK trước tiên (0ms, 100% chuẩn xác)
  const candidate = EXPERT_PHRASE_BANK[cleanKey] ||
                    EXPERT_PHRASE_BANK[canonicalKey] ||
                    EXPERT_PHRASE_BANK[segmentedKey];
  if (candidate) {
    const formatted = formatTier3StandardEntry(rawWord, candidate, prepInfo);
    return callback(null, formatted);
  }

  // 2. Nếu có GEMINI_API_KEY hoặc OPENAI_API_KEY: Gọi AI sinh cấu trúc chuẩn
  const geminiKey = process.env.GEMINI_API_KEY || process.env.OPENAI_API_KEY;
  if (geminiKey) {
    const targetQuery = canonicalKey || segmentedKey || cleanKey;
    const promptText = `You are an expert English-Vietnamese lexicographer. Provide a comprehensive dictionary entry for "${targetQuery}".
Respond ONLY with a single valid JSON object strictly matching this schema with NO markdown and NO extra text:
{
  "query": "${rawWord}",
  "rootForm": "${canonicalKey || targetQuery}",
  "ipa": { "us": "/.../", "uk": "/.../" },
  "pos": "compound noun / phrasal verb / etc",
  "vietnameseMeaning": "Nghĩa tiếng Việt chuẩn xác",
  "definitions": [
    {
      "en": "English definition",
      "vi": "Nghĩa tiếng Việt của định nghĩa này",
      "exampleEn": "Natural English sentence",
      "exampleVi": "Bản dịch tiếng Việt của câu ví dụ"
    }
  ],
  "wordFamily": {
    "noun": "...",
    "verb": "...",
    "adjective": "..."
  },
  "collocations": ["phrase 1", "phrase 2"],
  "examContext": "Ghi chú ngữ cảnh đề thi TOEIC / VSTEP"
}`;

    const postData = JSON.stringify({
      contents: [{ parts: [{ text: promptText }] }],
      generationConfig: {
        temperature: 0.2,
        responseMimeType: "application/json"
      }
    });

    const req = https.request({
      hostname: 'generativelanguage.googleapis.com',
      path: `/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiKey}`,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(postData)
      },
      timeout: 6500
    }, res => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const parsed = JSON.parse(data);
          let text = parsed?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (text) {
            text = text.replace(/^```json\s*/i, '').replace(/^```\s*/i, '').replace(/```$/i, '').trim();
            const aiJson = JSON.parse(text);
            if (aiJson && (aiJson.vietnameseMeaning || (aiJson.definitions && aiJson.definitions.length))) {
              const formatted = formatTier3StandardEntry(rawWord, aiJson, prepInfo);
              return callback(null, formatted);
            }
          }
        } catch(e) {}
        synthesizeLinguisticCompoundEntry(rawWord, prepInfo, callback);
      });
    });

    req.on('error', () => synthesizeLinguisticCompoundEntry(rawWord, prepInfo, callback));
    req.on('timeout', () => {
      req.destroy();
      synthesizeLinguisticCompoundEntry(rawWord, prepInfo, callback);
    });
    req.write(postData);
    req.end();
    return;
  }

  // 3. Fallback: Tổng hợp ngôn ngữ học tự động (Linguistic Synthesis)
  synthesizeLinguisticCompoundEntry(rawWord, prepInfo, callback);
}

function handleDictionaryLookup(rawWord, callback) {
  const word = String(rawWord || '').trim();
  if (!word) {
    return callback({ success: false, error: 'Vui lòng cung cấp từ hoặc cụm từ cần tra cứu!' });
  }

  // Chạy Pipeline Chuẩn hoá & Tiền xử lý Từ khóa (Input Normalization Pipeline)
  const prep = DictionaryPreprocess.processInput(word);
  const cleanKey = prep.cleaned;
  const canonicalKey = prep.canonicalQuery;
  const segmentedKey = prep.segmented;

  // 0. Kiểm tra tra cứu ngược nếu từ khóa là tiếng Việt
  if (isActualVietnameseText(cleanKey)) {
    const matches = [];
    for (const [k, v] of Object.entries(dictionaryLexicon)) {
      const viText = (v.senses?.[0]?.meaningVi || v.vi || '').toLowerCase();
      if (viText.includes(cleanKey)) {
        matches.push(v);
        if (matches.length >= 6) break;
      }
    }
    if (matches.length > 0) {
      return callback({
        success: true,
        isReverseLookup: true,
        query: word,
        results: matches
      });
    }
  }

  // =========================================================================
  // TIER 1: LOCAL DB & CACHE (Lexicon, Lemmas, Core, Cache, Expert Phrase Bank)
  // =========================================================================

  // 1.1 Kiểm tra EXPERT_PHRASE_BANK trước tiên (hỗ trợ cụm từ phức hợp: heads of state, run out of)
  const phraseMatch = EXPERT_PHRASE_BANK[cleanKey] ||
                      EXPERT_PHRASE_BANK[canonicalKey] ||
                      EXPERT_PHRASE_BANK[segmentedKey];
  if (phraseMatch) {
    const entry = formatTier3StandardEntry(word, phraseMatch, prep);
    dictionaryCache[cleanKey] = entry;
    if (canonicalKey !== cleanKey) dictionaryCache[canonicalKey] = entry;
    saveDictionaryCache();
    return callback({ success: true, fromTier1: true, data: entry });
  }

  // 1.2 Kiểm tra trong dictionaryLexicon (từ gốc hoặc dạng canonical)
  const lexKey = dictionaryLexicon[cleanKey] ? cleanKey : (dictionaryLexicon[canonicalKey] ? canonicalKey : (dictionaryLexicon[segmentedKey] ? segmentedKey : null));
  if (lexKey) {
    const entry = JSON.parse(JSON.stringify(dictionaryLexicon[lexKey]));
    entry.flags = entry.flags || {};
    if (prep.isSegmented) {
      entry.flags.isSegmented = true;
      entry.segmentedWord = prep.segmented;
    }
    if (prep.isLemma) {
      entry.flags.isLemmaRedirect = true;
      entry.matchedForm = prep.note;
    }
    entry.searchedQuery = word;
    return callback({ success: true, fromTier1: true, fromLexicon: true, data: entry });
  }

  // 1.3 Kiểm tra trong Lemmatizer (từ bất quy tắc: went -> go, children -> child, better -> good)
  if (dictionaryLemmas[cleanKey]) {
    const lem = dictionaryLemmas[cleanKey];
    const targetLemma = lem.lemma.toLowerCase();
    if (dictionaryLexicon[targetLemma]) {
      const entry = JSON.parse(JSON.stringify(dictionaryLexicon[targetLemma]));
      entry.flags = entry.flags || {};
      entry.flags.isLemmaRedirect = true;
      entry.matchedForm = lem.vi || lem.form;
      entry.searchedQuery = word;
      return callback({ success: true, fromTier1: true, fromLemmas: true, data: entry });
    }
  }

  // 1.4 Kiểm tra kho từ điển chuẩn CORE_VI_LEXICON
  const coreKey = CORE_VI_LEXICON[cleanKey] ? cleanKey : (CORE_VI_LEXICON[canonicalKey] ? canonicalKey : null);
  if (coreKey) {
    const entry = JSON.parse(JSON.stringify(CORE_VI_LEXICON[coreKey]));
    entry.headword = entry.headword || entry.word || cleanKey;
    entry.mainMeaning = entry.mainMeaning || entry.vi || entry.vietnameseMeaning || entry.definition;
    entry.isBasicOffline = true;
    if (prep.isSegmented) {
      entry.flags = entry.flags || {};
      entry.flags.isSegmented = true;
      entry.segmentedWord = prep.segmented;
    }
    if (prep.isLemma) {
      entry.flags = entry.flags || {};
      entry.flags.isLemmaRedirect = true;
      entry.matchedForm = prep.note;
    }
    entry.searchedQuery = word;
    dictionaryCache[cleanKey] = entry;
    saveDictionaryCache();
    return callback({ success: true, fromTier1: true, fromCore: true, data: entry });
  }

  // 1.5 Kiểm tra bộ đệm Cache cục bộ
  const cachedEntry = dictionaryCache[cleanKey] || dictionaryCache[canonicalKey];
  if (cachedEntry && isActualVietnameseText(cachedEntry.vi || cachedEntry.vietnameseMeaning)) {
    const entry = JSON.parse(JSON.stringify(cachedEntry));
    if (prep.isSegmented) {
      entry.flags = entry.flags || {};
      entry.flags.isSegmented = true;
      entry.segmentedWord = prep.segmented;
    }
    if (prep.isLemma) {
      entry.flags = entry.flags || {};
      entry.flags.isLemmaRedirect = true;
      entry.matchedForm = prep.note;
    }
    entry.searchedQuery = word;
    const termWord = entry.headword || entry.word || cleanKey;
    if (entry.ipa) {
      entry.ipa.us = IPAHelper.sanitizeIpaString(entry.ipa.us, termWord, 'US');
      entry.ipa.uk = IPAHelper.sanitizeIpaString(entry.ipa.uk, termWord, 'UK') || entry.ipa.us;
      entry.phonetic = entry.ipa.us;
    } else {
      entry.ipa = IPAHelper.getPhonetics(termWord);
      entry.phonetic = entry.ipa.us;
    }
    if (!entry.audio) {
      entry.audio = {
        us: '',
        uk: ''
      };
    }
    return callback({ success: true, fromTier1: true, fromCache: true, data: entry });
  }

  // =========================================================================
  // TIER 2: EXTERNAL FREE DICTIONARY API (api.dictionaryapi.dev)
  // =========================================================================
  const queryToFetch = canonicalKey || cleanKey;
  // Free Dictionary API chỉ hỗ trợ từ đơn lẻ
  if (!queryToFetch.includes(' ')) {
    const freeDictUrl = `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(queryToFetch)}`;
    fetchHttpsJson(freeDictUrl, (dictErr, dictJson, statusCode) => {
      if (statusCode === 200 && Array.isArray(dictJson) && dictJson.length > 0) {
        // Tra tiếp nghĩa Việt qua MyMemory
        const myMemoryUrl = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(queryToFetch)}&langpair=en|vi`;
        fetchHttpsJson(myMemoryUrl, (transErr, transJson) => {
          let viTranslation = '';
          if (transJson && transJson.responseData && transJson.responseData.translatedText) {
            const candidate = transJson.responseData.translatedText.trim();
            if (candidate.toLowerCase() !== queryToFetch && isActualVietnameseText(candidate)) {
              viTranslation = candidate;
            }
          }

          let phonetic = `/ˈ${queryToFetch}/`;
          let partOfSpeech = 'General Vocabulary';
          let definition = `An essential English term in academic and professional communication.`;
          let synonyms = [];
          let antonyms = [];
          let examples = [];
          const wordFamily = { noun: [], verb: [], adj: [], adv: [] };

          const item = dictJson[0];
          let audioUs = '';
          let audioUk = '';
          let ipaUs = '';
          let ipaUk = '';

          if (item.phonetic) {
            phonetic = item.phonetic;
            ipaUs = item.phonetic;
          }
          if (Array.isArray(item.phonetics)) {
            for (const ph of item.phonetics) {
              const aUrl = ph.audio || '';
              if (aUrl) {
                if (aUrl.includes('-us.mp3') || aUrl.includes('/us/') || aUrl.includes('us_pron')) {
                  if (!audioUs) audioUs = aUrl;
                } else if (aUrl.includes('-uk.mp3') || aUrl.includes('/uk/') || aUrl.includes('uk_pron')) {
                  if (!audioUk) audioUk = aUrl;
                } else if (!audioUs) {
                  audioUs = aUrl;
                }
              }
              if (ph.text) {
                if (aUrl.includes('-uk.mp3') || aUrl.includes('uk_pron')) {
                  ipaUk = ph.text;
                } else if (aUrl.includes('-us.mp3') || aUrl.includes('us_pron')) {
                  ipaUs = ph.text;
                } else if (!ipaUs) {
                  ipaUs = ph.text;
                }
              }
            }
          }

          const fallbackIpa = IPAHelper.getPhonetics(queryToFetch);
          ipaUs = IPAHelper.sanitizeIpaString(ipaUs, queryToFetch, 'US') || fallbackIpa.us;
          ipaUk = IPAHelper.sanitizeIpaString(ipaUk, queryToFetch, 'UK') || fallbackIpa.uk || ipaUs;
          phonetic = ipaUs;

          if (Array.isArray(item.meanings) && item.meanings.length > 0) {
            const posList = [...new Set(item.meanings.map(m => m.partOfSpeech.charAt(0).toUpperCase() + m.partOfSpeech.slice(1)))];
            partOfSpeech = formatCleanPartOfSpeech(posList);

            if (item.meanings[0].definitions && item.meanings[0].definitions[0]) {
              definition = item.meanings[0].definitions[0].definition || definition;
            }

            item.meanings.forEach(m => {
              const p = m.partOfSpeech.toLowerCase();
              const firstDef = m.definitions && m.definitions[0] ? m.definitions[0].definition : '';
              if (m.definitions && m.definitions[0] && m.definitions[0].example) {
                examples.push({
                  en: m.definitions[0].example,
                  vi: `Ví dụ: "${m.definitions[0].example}"`
                });
              }
              if (Array.isArray(m.synonyms)) synonyms.push(...m.synonyms);
              if (Array.isArray(m.antonyms)) antonyms.push(...m.antonyms);

              const safeMeaningVi = viTranslation || (firstDef && isActualVietnameseText(firstDef) ? firstDef : `dạng ${p} của "${queryToFetch}"`);
              if (p.includes('noun') && !wordFamily.noun.some(x => x.term === queryToFetch)) {
                wordFamily.noun.push({ term: queryToFetch, vi: safeMeaningVi });
              } else if (p.includes('verb') && !wordFamily.verb.some(x => x.term === queryToFetch)) {
                wordFamily.verb.push({ term: queryToFetch, vi: safeMeaningVi });
              } else if ((p.includes('adj') || p.includes('adjective')) && !wordFamily.adj.some(x => x.term === queryToFetch)) {
                wordFamily.adj.push({ term: queryToFetch, vi: safeMeaningVi });
              } else if ((p.includes('adv') || p.includes('adverb')) && !wordFamily.adv.some(x => x.term === queryToFetch)) {
                wordFamily.adv.push({ term: queryToFetch, vi: safeMeaningVi });
              }
            });
          }

          let finalVi = viTranslation;
          if (!finalVi || !isActualVietnameseText(finalVi)) {
            // Nếu MyMemory không có bản dịch tiếng Việt chuẩn, chuyển sang Tier 3 AI / Tổng hợp ngôn ngữ học chuẩn xác
            return executeTier3Fallback();
          }

          synonyms = [...new Set(synonyms)].slice(0, 8);
          antonyms = [...new Set(antonyms)].slice(0, 6);
          if (examples.length === 0) {
            examples.push({
              en: `Understanding the usage of "${queryToFetch}" is essential for TOEIC and VSTEP test-takers.`,
              vi: `Hiểu rõ cách dùng của "${queryToFetch}" là điều hữu ích cho thí sinh thi TOEIC và VSTEP.`
            });
          }

          const entry = {
            headword: queryToFetch,
            lemma: queryToFetch,
            word: word,
            phonetic: phonetic,
            ipa: { us: ipaUs, uk: ipaUk },
            audio: { us: audioUs, uk: audioUk },
            partOfSpeech: partOfSpeech,
            vi: finalVi,
            definition: definition,
            senses: [
              {
                pos: partOfSpeech,
                defEn: definition,
                meaningVi: finalVi,
                level: 'B1-B2',
                examples: examples.slice(0, 3)
              }
            ],
            examTag: 'TOEIC / VSTEP Core Vocabulary',
            lists: ['TOEIC / VSTEP Core Vocabulary'],
            wordFamily: wordFamily,
            synonyms: synonyms,
            antonyms: antonyms,
            collocations: [
              { phrase: `common use of ${queryToFetch}`, vi: `cách sử dụng thông dụng của ${queryToFetch}` },
              { phrase: `key ${queryToFetch} factor`, vi: `yếu tố ${queryToFetch} then chốt` }
            ],
            idioms: [],
            toeicNote: `💡 Mẹo làm bài: Xác định rõ từ loại của "${queryToFetch}" dựa trên từ đứng trước và sau trong câu!`,
            examples: examples.slice(0, 3),
            sources: [
              { name: 'Free Dictionary API / Wiktionary', license: 'CC BY-SA 3.0', url: 'https://dictionaryapi.dev' },
              { name: 'MyMemory Translation', license: 'Public translation memory', url: 'https://mymemory.translated.net' }
            ],
            flags: {
              exactMatch: true,
              machineTranslated: true,
              incomplete: false,
              isSegmented: !!prep.isSegmented,
              isLemmaRedirect: !!prep.isLemma
            },
            matchedForm: prep.note || '',
            searchedQuery: word,
            segmentedWord: prep.segmented
          };

          dictionaryCache[cleanKey] = entry;
          if (canonicalKey !== cleanKey) dictionaryCache[canonicalKey] = entry;
          saveDictionaryCache();
          return callback({ success: true, fromTier2: true, fromApi: true, data: entry });
        });
        return;
      }

      // Tier 2 thất bại -> Chuyển sang Tier 3 AI Dynamic Generation
      executeTier3Fallback(statusCode === 404 ? null : dictErr);
    });
    return;
  }

  // Với cụm từ có dấu cách: Chuyển thẳng sang Tier 3 AI
  executeTier3Fallback(null);

  function executeTier3Fallback(networkIssue) {
    generateAITier3DictionaryEntry(word, prep, (err, aiEntry) => {
      if (aiEntry) {
        dictionaryCache[cleanKey] = aiEntry;
        if (canonicalKey !== cleanKey) dictionaryCache[canonicalKey] = aiEntry;
        saveDictionaryCache();
        return callback({ success: true, fromTier3: true, data: aiEntry });
      }

      const isNetError = !!(networkIssue || (err && (err.code || err.message)));
      const suggestions = DictionaryPreprocess.findFuzzySuggestions(cleanKey);
      return callback({
        success: false,
        notFound: !isNetError,
        networkError: isNetError,
        query: word,
        suggestions: suggestions,
        message: isNetError
          ? `Không thể kết nối đến máy chủ tra cứu trực tuyến. Vui lòng kiểm tra kết nối mạng và thử lại.`
          : `Không tìm thấy từ hoặc cụm từ "${word}" trong từ điển.`
      });
    });
  }
}

// Đọc dữ liệu đồng bộ chung
function loadSyncStore() {
  try {
    if (fs.existsSync(SYNC_FILE)) {
      return JSON.parse(fs.readFileSync(SYNC_FILE, 'utf8'));
    }
  } catch (err) {
    console.warn('Warning reading sync store:', err.message);
  }
  return {
    lastUpdated: Date.now(),
    state: { xp: 0, streak: 0, vocabLearned: 0, dictationDone: 0, grammarDone: 0, readDone: 0, listenDone: 0, studyMinutes: 0 },
    learnedVocabItems: [],
    savedVocabItems: [],
    takeNotesList: [],
    savedGrammarNotes: [],
    savedWords: [],
    copyingHistory: []
  };
}

// Lưu và hợp nhất dữ liệu đồng bộ
function saveAndMergeSyncStore(incoming) {
  const userId = incoming.userId;
  if (!userId) return null;
  const current = loadUserProfile(userId);
  const merged = { ...current };

  merged.lastUpdated = Date.now();
  merged.lastSourceDevice = incoming.deviceName || 'Thiết bị';
  merged.lastDeviceId = incoming.deviceId || 'unknown';
  merged.lastUserId = userId;

  // Hợp nhất metrics state (lấy giá trị lớn nhất)
  if (incoming.state) {
    merged.state = {
      xp: Math.max(current.state?.xp || 0, incoming.state.xp || 0),
      vocabLearned: Math.max(current.state?.vocabLearned || 0, incoming.state.vocabLearned || 0),
      dictationDone: Math.max(current.state?.dictationDone || 0, incoming.state.dictationDone || 0),
      grammarDone: Math.max(current.state?.grammarDone || 0, incoming.state.grammarDone || 0),
      readDone: Math.max(current.state?.readDone || 0, incoming.state.readDone || 0),
      listenDone: Math.max(current.state?.listenDone || 0, incoming.state.listenDone || 0),
      studyMinutes: Math.max(current.state?.studyMinutes || 0, incoming.state.studyMinutes || 0),
      totalAnswers: Math.max(current.state?.totalAnswers || 0, incoming.state.totalAnswers || 0),
      correctAnswers: Math.max(current.state?.correctAnswers || 0, incoming.state.correctAnswers || 0),
      listenTotalAnswers: Math.max(current.state?.listenTotalAnswers || 0, incoming.state.listenTotalAnswers || 0),
      listenCorrectAnswers: Math.max(current.state?.listenCorrectAnswers || 0, incoming.state.listenCorrectAnswers || 0),
      vocabTotalAnswers: Math.max(current.state?.vocabTotalAnswers || 0, incoming.state.vocabTotalAnswers || 0),
      vocabCorrectAnswers: Math.max(current.state?.vocabCorrectAnswers || 0, incoming.state.vocabCorrectAnswers || 0)
    };
  }

  if (incoming.targetScore || incoming.goals?.targetScore) {
    merged.targetScore = incoming.targetScore || incoming.goals?.targetScore;
  }
  if (incoming.examDate || incoming.goals?.examDate) {
    merged.examDate = incoming.examDate || incoming.goals?.examDate;
  }

  // Tự động ghi nhận hoạt động học hôm nay theo giờ Việt Nam
  const isLearningAction = !!(incoming.action || (incoming.learnedVocabItems && incoming.learnedVocabItems.length > 0) || (incoming.state && (incoming.state.vocabLearned > 0 || incoming.state.dictationDone > 0 || incoming.state.grammarDone > 0 || (incoming.state.studyMinutes && incoming.state.studyMinutes >= 2))));
  if (isLearningAction) {
    const todayVn = getVietnamDateString();
    const dates = new Set(merged.activityDates || []);
    dates.add(todayVn);
    merged.activityDates = Array.from(dates).sort();
  }
  const streakInfo = calculateUserStreak(merged.activityDates || []);
  if (!merged.state) merged.state = {};
  merged.state.streak = streakInfo.streak;
  merged.streakInfo = streakInfo;

  // Hợp nhất danh sách từ vựng đã thuộc (Learned Vocab) không trùng lặp
  if (Array.isArray(incoming.learnedVocabItems)) {
    const map = new Map();
    (current.learnedVocabItems || []).forEach(w => map.set((w.word || '').toLowerCase(), w));
    incoming.learnedVocabItems.forEach(w => {
      const key = (w.word || '').toLowerCase();
      if (!map.has(key) || !map.get(key).learnedAt) {
        map.set(key, { ...w, learnedAt: w.learnedAt || new Date().toISOString() });
      }
    });
    merged.learnedVocabItems = Array.from(map.values());
    merged.state.vocabLearned = Math.max(merged.state.vocabLearned, merged.learnedVocabItems.length);
  }

  // Hợp nhất từ vựng đã lưu (kèm xử lý tombstone xóa)
  if (Array.isArray(incoming.savedVocabItems) || Array.isArray(incoming.deletedVocabWords)) {
    const map = new Map();
    (current.savedVocabItems || []).forEach(w => map.set((w.word || '').toLowerCase(), w));
    (incoming.savedVocabItems || []).forEach(w => {
      const k = (w.word || '').toLowerCase();
      if (w.isDeleted) map.delete(k);
      else map.set(k, w);
    });
    if (Array.isArray(incoming.deletedVocabWords)) {
      incoming.deletedVocabWords.forEach(w => map.delete(String(w).toLowerCase()));
    }
    merged.savedVocabItems = Array.from(map.values());
  }

  // Hợp nhất Sổ ghi chép Take Note (Bao gồm hình ảnh base64, xử lý tombstone xóa)
  if (Array.isArray(incoming.takeNotesList) || Array.isArray(incoming.deletedNoteIds)) {
    const map = new Map();
    (current.takeNotesList || []).forEach(n => map.set(n.id, n));
    (incoming.takeNotesList || []).forEach(n => {
      if (n.isDeleted) {
        map.delete(n.id);
      } else if (!map.has(n.id) || (n.updatedAtMs || 0) >= (map.get(n.id).updatedAtMs || 0)) {
        map.set(n.id, n);
      }
    });
    if (Array.isArray(incoming.deletedNoteIds)) {
      incoming.deletedNoteIds.forEach(id => map.delete(id));
    }
    merged.takeNotesList = Array.from(map.values());
  }

  // Hợp nhất câu hỏi ngữ pháp đã lưu (kèm xử lý tombstone xóa)
  if (Array.isArray(incoming.savedGrammarNotes) || Array.isArray(incoming.deletedGrammarQuestions)) {
    const map = new Map();
    (current.savedGrammarNotes || []).forEach(n => map.set(n.q, n));
    (incoming.savedGrammarNotes || []).forEach(n => {
      if (n.isDeleted) map.delete(n.q);
      else map.set(n.q, n);
    });
    if (Array.isArray(incoming.deletedGrammarQuestions)) {
      incoming.deletedGrammarQuestions.forEach(q => map.delete(q));
    }
    merged.savedGrammarNotes = Array.from(map.values());
  }

  // Hợp nhất từ điển đã lưu (kèm xử lý tombstone xóa)
  if (Array.isArray(incoming.savedWords) || Array.isArray(incoming.deletedWordTerms)) {
    const map = new Map();
    (current.savedWords || []).forEach(w => map.set((w.en || '').toLowerCase(), w));
    (incoming.savedWords || []).forEach(w => {
      const k = (w.en || '').toLowerCase();
      if (w.isDeleted) map.delete(k);
      else map.set(k, w);
    });
    if (Array.isArray(incoming.deletedWordTerms)) {
      incoming.deletedWordTerms.forEach(t => map.delete(String(t).toLowerCase()));
    }
    merged.savedWords = Array.from(map.values());
  }

  // Nếu có userId thì lưu riêng biệt vào hồ sơ cá nhân của tài khoản đó
  if (userId) {
    saveUserProfile(userId, merged);
  } else {
    fs.writeFileSync(SYNC_FILE, JSON.stringify(merged, null, 2), 'utf8');
  }

  return merged;
}

// Helper đọc JSON body an toàn với dung lượng tối đa 50MB (phục vụ ảnh TakeNote)
function parseJsonBody(req, res, callback) {
  let bodyData = '';
  const MAX_SIZE = 50 * 1024 * 1024; // 50MB
  let exceeds = false;

  req.on('data', chunk => {
    bodyData += chunk;
    if (bodyData.length > MAX_SIZE) {
      exceeds = true;
      res.writeHead(413, { 'Content-Type': 'application/json; charset=UTF-8', 'Access-Control-Allow-Origin': '*' });
      res.end(JSON.stringify({ success: false, error: 'Dữ liệu gửi lên vượt quá dung lượng tối đa (50MB)' }));
      req.destroy();
    }
  });

  req.on('end', () => {
    if (exceeds) return;
    try {
      const parsed = JSON.parse(bodyData || '{}');
      callback(parsed);
    } catch (err) {
      res.writeHead(400, { 'Content-Type': 'application/json; charset=UTF-8', 'Access-Control-Allow-Origin': '*' });
      res.end(JSON.stringify({ success: false, error: 'Định dạng JSON không hợp lệ: ' + err.message }));
    }
  });
}

// In-memory WebRTC Signaling Broker for Casio Camera Stream
const webrtcSignalRooms = new Map();
const datamuseResponseCache = new Map();
const datamuseRateLimit = new Map();
const dictionaryFreeResponseCache = new Map();
const dictionaryFreeRateLimit = new Map();
let dictionaryFreeRateLimitLastPruneMinute = 0;

// Rate limiting & auth protection for AI endpoints
const aiEndpointsRateLimit = new Map();
let aiEndpointsRateLimitLastPruneMinute = 0;

function checkAiEndpointSecurity(req, res) {
  // 1. Kiểm tra header Authorization nếu có
  const rawAuthHeader = req.headers['authorization'];
  if (rawAuthHeader !== undefined && rawAuthHeader !== null) {
    const authHeader = typeof rawAuthHeader === 'string' ? rawAuthHeader.trim() : '';
    if (authHeader) {
      if (!/^bearer(\s+.*)?$/i.test(authHeader)) {
        res.writeHead(401, {
          'Content-Type': 'application/json; charset=UTF-8',
          ...getCorsHeaders(req)
        });
        res.end(JSON.stringify({ success: false, error: 'Scheme xác thực không được hỗ trợ hoặc tiêu đề không hợp lệ.' }));
        return false;
      }
      const token = authHeader.replace(/^bearer\s*/i, '').trim();
      if (!token) {
        res.writeHead(401, {
          'Content-Type': 'application/json; charset=UTF-8',
          ...getCorsHeaders(req)
        });
        res.end(JSON.stringify({ success: false, error: 'Token xác thực không được để trống.' }));
        return false;
      }
      const session = getSession(token);
      if (!session) {
        res.writeHead(401, {
          'Content-Type': 'application/json; charset=UTF-8',
          ...getCorsHeaders(req)
        });
        res.end(JSON.stringify({ success: false, error: 'Phiên làm việc không hợp lệ hoặc đã hết hạn.' }));
        return false;
      }
    }
  }

  // 2. IP Rate Limiting chống lạm dụng & spam AI
  const clientIp = String(req.socket?.remoteAddress || req.headers['x-forwarded-for'] || 'unknown').split(',')[0].trim();
  const minute = Math.floor(Date.now() / 60000);
  if (minute > aiEndpointsRateLimitLastPruneMinute) {
    aiEndpointsRateLimitLastPruneMinute = minute;
    for (const [ip, entry] of aiEndpointsRateLimit) {
      if (entry.minute < minute) aiEndpointsRateLimit.delete(ip);
    }
  }
  if (!aiEndpointsRateLimit.has(clientIp) && aiEndpointsRateLimit.size >= 5000) {
    const oldestIp = aiEndpointsRateLimit.keys().next().value;
    if (oldestIp !== undefined) aiEndpointsRateLimit.delete(oldestIp);
  }
  const currentLimit = aiEndpointsRateLimit.get(clientIp);
  const count = currentLimit && currentLimit.minute === minute ? currentLimit.count + 1 : 1;
  aiEndpointsRateLimit.set(clientIp, { minute, count });

  const isTestEnv = process.env.NODE_ENV === 'test' || process.env.PORT === '3999';
  const maxRequests = Number(process.env.AI_RATE_LIMIT) || (isTestEnv ? 120 : 60);
  if (count > maxRequests) {
    res.writeHead(429, {
      'Content-Type': 'application/json; charset=UTF-8',
      'Retry-After': '60',
      ...getCorsHeaders(req)
    });
    res.end(JSON.stringify({ success: false, error: 'Tần suất gọi AI vượt quá giới hạn cho phép. Vui lòng thử lại sau 1 phút.' }));
    return false;
  }
  return true;
}

async function handleRequest(req, res) {
  let parsedRequestUrl;
  let reqPath;
  try {
    if (req.url.split('?')[0].includes('\\')) throw new Error('Invalid path');
    parsedRequestUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    reqPath = decodeURIComponent(parsedRequestUrl.pathname);
    if (reqPath.includes('\\') || reqPath.includes('\0')) throw new Error('Invalid path');
    reqPath = path.posix.normalize('/' + reqPath.replace(/^\/+/, ''));
  } catch (e) {
    res.writeHead(400, { 'Content-Type': 'text/plain; charset=UTF-8' });
    res.end('400 Bad Request');
    return;
  }
  const queryParams = parsedRequestUrl.searchParams;

  // CORS preflight is restricted to the app's known origins.
  if (req.headers.origin && !isAllowedOrigin(req.headers.origin, req)) {
    res.writeHead(403, { 'Vary': 'Origin' });
    res.end();
    return;
  }
  if (req.method === 'OPTIONS') {
    res.writeHead(204, { ...getCorsHeaders(req) });
    res.end();
    return;
  }

  // =========================================================================
  // API: DICTIONARYAPI.DEV SAME-ORIGIN PROXY (FIX CORS; FIXED UPSTREAM ONLY)
  // =========================================================================
  if (reqPath === '/api/dictionary/free') {
    if (req.method !== 'GET') {
      res.writeHead(405, { 'Content-Type': 'application/json; charset=UTF-8', 'Allow': 'GET', ...getCorsHeaders(req) });
      res.end(JSON.stringify({ success: false, error: 'Method not allowed' }));
      return;
    }

    let invalid = false;
    for (const [key, value] of queryParams.entries()) {
      if (key !== 'word' || typeof value !== 'string' || value.length > 64 || /[\u0000-\u001f\u007f]/.test(value)) {
        invalid = true;
        break;
      }
    }
    const rawWord = (queryParams.get('word') || '').trim();
    const word = rawWord.toLowerCase();
    if (invalid || !word || word.length > 60 || !/^[a-z]+(?:[-'][a-z]+)*$/.test(word)) {
      res.writeHead(400, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
      res.end(JSON.stringify({ success: false, error: 'Invalid English dictionary word' }));
      return;
    }

    const cached = dictionaryFreeResponseCache.get(word);
    if (cached && cached.expiresAt > Date.now()) {
      res.writeHead(cached.status, {
        'Content-Type': 'application/json; charset=UTF-8',
        'Cache-Control': cached.status === 200 ? 'public, max-age=3600, stale-while-revalidate=21600' : 'public, max-age=300',
        ...getCorsHeaders(req)
      });
      res.end(cached.body);
      return;
    }

    const clientIp = String(req.socket?.remoteAddress || 'unknown');
    const minute = Math.floor(Date.now() / 60000);
    if (minute > dictionaryFreeRateLimitLastPruneMinute) {
      dictionaryFreeRateLimitLastPruneMinute = minute;
      for (const [ip, entry] of dictionaryFreeRateLimit) {
        if (entry.minute < minute) dictionaryFreeRateLimit.delete(ip);
      }
    }
    if (!dictionaryFreeRateLimit.has(clientIp) && dictionaryFreeRateLimit.size >= 5000) {
      const oldestIp = dictionaryFreeRateLimit.keys().next().value;
      if (oldestIp !== undefined) dictionaryFreeRateLimit.delete(oldestIp);
    }
    const currentLimit = dictionaryFreeRateLimit.get(clientIp);
    const count = currentLimit && currentLimit.minute === minute ? currentLimit.count + 1 : 1;
    dictionaryFreeRateLimit.set(clientIp, { minute, count });
    if (count > 90) {
      res.writeHead(429, { 'Content-Type': 'application/json; charset=UTF-8', 'Retry-After': '60', ...getCorsHeaders(req) });
      res.end(JSON.stringify({ success: false, error: 'Dictionary lookup rate limit exceeded' }));
      return;
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);
    try {
      const upstream = await fetch('https://api.dictionaryapi.dev/api/v2/entries/en/' + encodeURIComponent(word), {
        method: 'GET',
        headers: { 'Accept': 'application/json' },
        signal: controller.signal
      });
      const bodyText = await upstream.text();
      if (bodyText.length > 256 * 1024) throw new Error('Dictionary response too large');
      let parsed;
      try { parsed = JSON.parse(bodyText); }
      catch (e) { throw new Error('Invalid dictionary upstream JSON'); }
      if (upstream.ok && (!Array.isArray(parsed) || parsed.length > 20)) throw new Error('Unexpected dictionary response shape');
      const body = JSON.stringify(parsed);
      const cacheTtl = upstream.status === 200 ? 12 * 60 * 60 * 1000 : upstream.status === 404 ? 5 * 60 * 1000 : 0;
      if (cacheTtl) {
        if (dictionaryFreeResponseCache.size > 1500) {
          const firstKey = dictionaryFreeResponseCache.keys().next().value;
          if (firstKey) dictionaryFreeResponseCache.delete(firstKey);
        }
        dictionaryFreeResponseCache.set(word, { status: upstream.status, body, expiresAt: Date.now() + cacheTtl });
      }
      res.writeHead(upstream.status, {
        'Content-Type': 'application/json; charset=UTF-8',
        'Cache-Control': upstream.status === 200 ? 'public, max-age=3600, stale-while-revalidate=21600' : 'public, max-age=300',
        ...getCorsHeaders(req)
      });
      res.end(body);
    } catch (err) {
      const status = err.name === 'AbortError' ? 504 : 502;
      res.writeHead(status, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
      res.end(JSON.stringify({ success: false, error: 'Dictionary service temporarily unavailable' }));
    } finally {
      clearTimeout(timeout);
    }
    return;
  }

  // =========================================================================
  // API: DATAMUSE SAME-ORIGIN PROXY (FIX BROWSER CORS WITHOUT CREATING AN OPEN PROXY)
  // =========================================================================
  if (reqPath === '/api/datamuse/words' || reqPath === '/api/datamuse/sug') {
    if (req.method !== 'GET') {
      res.writeHead(405, { 'Content-Type': 'application/json; charset=UTF-8', 'Allow': 'GET', ...getCorsHeaders(req) });
      res.end(JSON.stringify({ success: false, error: 'Method not allowed' }));
      return;
    }

    const endpoint = reqPath.endsWith('/words') ? '/words' : '/sug';
    const allowedParams = endpoint === '/words'
      ? new Set(['ml', 'sp', 'rel_syn', 'rel_ant', 'rel_trg', 'rel_gen', 'rel_jja', 'rel_jjb', 'rel_bga', 'rel_bgb', 'md', 'max'])
      : new Set(['s', 'max']);
    const upstreamParams = new URLSearchParams();
    let invalid = false;

    for (const [key, value] of queryParams.entries()) {
      if (!allowedParams.has(key) || upstreamParams.has(key) || typeof value !== 'string' ||
          value.length > 120 || /[\u0000-\u001f\u007f]/.test(value)) {
        invalid = true;
        break;
      }
      upstreamParams.set(key, value.trim());
    }

    const term = endpoint === '/words'
      ? (upstreamParams.get('ml') || upstreamParams.get('sp') || '')
      : (upstreamParams.get('s') || '');
    const maxRaw = upstreamParams.get('max');
    const maxValue = maxRaw === null ? (endpoint === '/words' ? 100 : 10) : Number(maxRaw);
    if (!term || !Number.isInteger(maxValue) || maxValue < 1 || maxValue > (endpoint === '/words' ? 250 : 20)) {
      invalid = true;
    }
    const md = upstreamParams.get('md');
    if (md && !/^[a-z]{1,6}$/i.test(md)) invalid = true;

    if (invalid) {
      res.writeHead(400, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
      res.end(JSON.stringify({ success: false, error: 'Invalid Datamuse query' }));
      return;
    }

    upstreamParams.set('max', String(maxValue));
    const cacheKey = endpoint + '?' + upstreamParams.toString();
    const cached = datamuseResponseCache.get(cacheKey);
    if (cached && cached.expiresAt > Date.now()) {
      res.writeHead(200, {
        'Content-Type': 'application/json; charset=UTF-8',
        'Cache-Control': 'public, max-age=300, stale-while-revalidate=600',
        ...getCorsHeaders(req)
      });
      res.end(cached.body);
      return;
    }

    const clientIp = String(req.socket?.remoteAddress || 'unknown');
    const minute = Math.floor(Date.now() / 60000);
    const currentLimit = datamuseRateLimit.get(clientIp);
    const count = currentLimit && currentLimit.minute === minute ? currentLimit.count + 1 : 1;
    datamuseRateLimit.set(clientIp, { minute, count });
    if (count > 120) {
      res.writeHead(429, { 'Content-Type': 'application/json; charset=UTF-8', 'Retry-After': '60', ...getCorsHeaders(req) });
      res.end(JSON.stringify({ success: false, error: 'Rate limit exceeded' }));
      return;
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 6000);
    try {
      const upstream = await fetch('https://api.datamuse.com' + endpoint + '?' + upstreamParams.toString(), {
        method: 'GET',
        headers: { 'Accept': 'application/json' },
        signal: controller.signal
      });
      const bodyText = await upstream.text();
      if (!upstream.ok) {
        res.writeHead(upstream.status, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
        res.end(JSON.stringify({ success: false, error: 'Datamuse upstream error' }));
        return;
      }
      let parsed;
      try { parsed = JSON.parse(bodyText); } catch (e) { throw new Error('Invalid upstream JSON'); }
      if (!Array.isArray(parsed) || parsed.length > maxValue) throw new Error('Unexpected upstream response');
      const body = JSON.stringify(parsed);
      if (datamuseResponseCache.size > 1000) {
        const firstKey = datamuseResponseCache.keys().next().value;
        if (firstKey) datamuseResponseCache.delete(firstKey);
      }
      datamuseResponseCache.set(cacheKey, { body, expiresAt: Date.now() + 10 * 60 * 1000 });
      res.writeHead(200, {
        'Content-Type': 'application/json; charset=UTF-8',
        'Cache-Control': 'public, max-age=300, stale-while-revalidate=600',
        ...getCorsHeaders(req)
      });
      res.end(body);
    } catch (err) {
      const status = err.name === 'AbortError' ? 504 : 502;
      res.writeHead(status, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
      res.end(JSON.stringify({ success: false, error: 'Datamuse temporarily unavailable' }));
    } finally {
      clearTimeout(timeout);
    }
    return;
  }

  // =========================================================================
  // API: NETWORK INFO (HỖ TRỢ CẢ MÁY CỤC BỘ LOCAL VÀ MÔI TRƯỜNG CLOUD / PRODUCTION)
  // =========================================================================
  if (reqPath === '/api/network-info') {
    const rawHost = req.headers.host || `localhost:${PORT}`;
    const proto = req.headers['x-forwarded-proto'] || (req.connection && req.connection.encrypted ? 'https' : 'http');
    const isCloud = !!(process.env.RENDER || process.env.NODE_ENV === 'production' || rawHost.includes('onrender.com') || (!rawHost.startsWith('localhost') && !rawHost.startsWith('127.0.0.1') && !rawHost.startsWith('192.168.') && !rawHost.startsWith('10.') && !rawHost.startsWith('172.')));
    const ip = getLocalIp();

    const publicUrl = isCloud ? `${proto}://${rawHost}` : `http://${ip}:${PORT}`;
    const localUrl = isCloud ? `${proto}://${rawHost}` : `http://localhost:${PORT}`;

    res.writeHead(200, {
      'Content-Type': 'application/json; charset=UTF-8',
      'Access-Control-Allow-Origin': '*'
    });
    res.end(JSON.stringify({
      ip: isCloud ? rawHost : ip,
      port: PORT,
      isCloud: isCloud,
      localUrl: localUrl,
      mobileUrl: publicUrl
    }));
    return;
  }

  // =========================================================================
  // API: WEBRTC STUN/TURN CONFIG & REAL-TIME SIGNALING BROKER
  // =========================================================================
  if (reqPath === '/api/webrtc/ice-servers') {
    res.writeHead(200, {
      'Content-Type': 'application/json; charset=UTF-8',
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': 'no-cache'
    });
    res.end(JSON.stringify({
      success: true,
      iceServers: [
        { urls: 'stun:stun.l.google.com:19302' },
        { urls: 'stun:stun1.l.google.com:19302' },
        { urls: 'stun:stun2.l.google.com:19302' },
        { urls: 'stun:stun.cloudflare.com:3478' },
        {
          urls: 'turn:openrelay.metered.ca:80',
          username: 'openrelayproject',
          credential: 'openrelayproject'
        },
        {
          urls: 'turn:openrelay.metered.ca:443',
          username: 'openrelayproject',
          credential: 'openrelayproject'
        },
        {
          urls: 'turns:openrelay.metered.ca:443?transport=tcp',
          username: 'openrelayproject',
          credential: 'openrelayproject'
        }
      ]
    }));
    return;
  }

  if (reqPath === '/api/webrtc/signal') {
    const room = queryParams.get('room') || 'casio';
    const role = queryParams.get('role') || 'client'; // 'pc' or 'phone'

    if (!webrtcSignalRooms.has(room)) {
      webrtcSignalRooms.set(room, { pc: [], phone: [], lastActivity: Date.now() });
    }
    const roomState = webrtcSignalRooms.get(room);
    roomState.lastActivity = Date.now();

    if (req.method === 'POST') {
      parseJsonBody(req, res, payload => {
        const { targetRole, data } = payload || {};
        if (targetRole && roomState[targetRole]) {
          roomState[targetRole].push(data);
          if (roomState[targetRole].length > 50) roomState[targetRole].shift();
        }
        res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8', 'Access-Control-Allow-Origin': '*' });
        res.end(JSON.stringify({ success: true }));
      });
      return;
    } else if (req.method === 'GET') {
      const messages = roomState[role] || [];
      roomState[role] = [];
      res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8', 'Access-Control-Allow-Origin': '*' });
      res.end(JSON.stringify({ success: true, signals: messages }));
      return;
    }
  }

  // =========================================================================
  // API: YOUTUBE & MUSIC DICTATION IMPORT (CÀO LỜI & ĐỒNG BỘ MỌI BÀI HÁT YOUTUBE)
  // =========================================================================
  if (reqPath === '/api/youtube-dictation-import') {
    const urlOrId = queryParams.get('url') || queryParams.get('q') || queryParams.get('v') || '';
    if (!urlOrId.trim()) {
      res.writeHead(400, { 'Content-Type': 'application/json; charset=UTF-8', 'Access-Control-Allow-Origin': '*' });
      return res.end(JSON.stringify({ success: false, error: 'Thiếu đường link hoặc ID video YouTube' }));
    }

    YouTubeLyricsService.importYouTubeSong(urlOrId)
      .then(song => {
        res.writeHead(200, {
          'Content-Type': 'application/json; charset=UTF-8',
          'Access-Control-Allow-Origin': '*'
        });
        res.end(JSON.stringify({ success: true, song }));
      })
      .catch(err => {
        res.writeHead(500, {
          'Content-Type': 'application/json; charset=UTF-8',
          'Access-Control-Allow-Origin': '*'
        });
        res.end(JSON.stringify({ success: false, error: err.message || 'Lỗi khi nhập bài hát từ YouTube' }));
      });
    return;
  }

  if (reqPath === '/api/youtube-dictation-search') {
    const q = queryParams.get('q') || '';
    YouTubeLyricsService.searchSongs(q)
      .then(results => {
        res.writeHead(200, {
          'Content-Type': 'application/json; charset=UTF-8',
          'Access-Control-Allow-Origin': '*'
        });
        res.end(JSON.stringify({ success: true, results }));
      })
      .catch(err => {
        res.writeHead(500, {
          'Content-Type': 'application/json; charset=UTF-8',
          'Access-Control-Allow-Origin': '*'
        });
        res.end(JSON.stringify({ success: false, error: err.message }));
      });
    return;
  }

  if (reqPath === '/api/youtube-dictation-translate') {
    const text = queryParams.get('text') || '';
    if (!text.trim()) {
      res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8', 'Access-Control-Allow-Origin': '*' });
      return res.end(JSON.stringify({ success: true, translation: '' }));
    }
    YouTubeLyricsService.translateText(text)
      .then(translation => {
        res.writeHead(200, {
          'Content-Type': 'application/json; charset=UTF-8',
          'Access-Control-Allow-Origin': '*'
        });
        res.end(JSON.stringify({ success: true, translation }));
      })
      .catch(err => {
        res.writeHead(200, {
          'Content-Type': 'application/json; charset=UTF-8',
          'Access-Control-Allow-Origin': '*'
        });
        res.end(JSON.stringify({ success: true, translation: text }));
      });
    return;
  }

  // AI TTS disabled: only real human dictionary / studio audio is served
  if (reqPath === '/api/tts') {
    res.writeHead(410, { 'Content-Type': 'application/json; charset=UTF-8', 'Access-Control-Allow-Origin': '*' });
    return res.end(JSON.stringify({ error: 'AI TTS disabled: human recordings only' }));
  }

  // =========================================================================
  // API: AUTHENTICATION & TÀI KHOẢN (ME, REGISTER, LOGIN, LOGOUT, GOOGLE)
  // =========================================================================

  // 0. Xác thực người dùng hiện tại (GET /api/me)
    // =========================================================================
  // API: CLOUD SPEECH-TO-TEXT (GROQ WHISPER LARGE V3 TURBO / GEMINI)
  // =========================================================================
  if (reqPath === '/api/transcribe-cloud' && req.method === 'POST') {
    parseJsonBody(req, res, async payload => {
      const { audioBase64, mimeType, filename, apiKey, engine } = payload || {};
      if (!audioBase64) {
        res.writeHead(400, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
        return res.end(JSON.stringify({ success: false, error: 'Thiếu dữ liệu âm thanh audioBase64' }));
      }

      const groqKey = (apiKey || process.env.GROQ_API_KEY || '').trim();
      if (groqKey) {
        try {
          const buffer = Buffer.from(audioBase64, 'base64');
          const boundary = '----WebKitFormBoundary' + crypto.randomBytes(16).toString('hex');
          const ext = (filename && path.extname(filename)) || '.mp3';
          const fileMime = mimeType || 'audio/mpeg';

          const preFile = Buffer.from(
            `--${boundary}\r\nContent-Disposition: form-data; name="file"; filename="audio${ext}"\r\nContent-Type: ${fileMime}\r\n\r\n`
          );
          const postFile = Buffer.from(
            `\r\n--${boundary}\r\nContent-Disposition: form-data; name="model"\r\n\r\nwhisper-large-v3-turbo` +
            `\r\n--${boundary}\r\nContent-Disposition: form-data; name="response_format"\r\n\r\nverbose_json` +
            `\r\n--${boundary}\r\nContent-Disposition: form-data; name="temperature"\r\n\r\n0` +
            `\r\n--${boundary}--
`
          );
          const fullBody = Buffer.concat([preFile, buffer, postFile]);

          const groqReq = https.request('https://api.groq.com/openai/v1/audio/transcriptions', {
            method: 'POST',
            headers: {
              'Authorization': `Bearer ${groqKey}`,
              'Content-Type': `multipart/form-data; boundary=${boundary}`,
              'Content-Length': fullBody.length
            }
          }, groqRes => {
            let resData = '';
            groqRes.on('data', chunk => resData += chunk);
            groqRes.on('end', () => {
              try {
                const parsed = JSON.parse(resData);
                if (groqRes.statusCode === 200) {
                  res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
                  return res.end(JSON.stringify({
                    success: true,
                    engine: 'groq-whisper-large-v3-turbo',
                    text: parsed.text || '',
                    segments: (parsed.segments || []).map((s, idx) => ({
                      id: idx + 1,
                      start: s.start,
                      end: s.end,
                      text: (s.text || '').trim()
                    }))
                  }));
                } else {
                  res.writeHead(groqRes.statusCode || 500, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
                  return res.end(JSON.stringify({ success: false, error: parsed.error?.message || 'Lỗi Groq API' }));
                }
              } catch (e) {
                res.writeHead(500, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
                return res.end(JSON.stringify({ success: false, error: 'Parse response error: ' + e.message }));
              }
            });
          });

          groqReq.on('error', err => {
            res.writeHead(500, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
            return res.end(JSON.stringify({ success: false, error: 'Groq connection error: ' + err.message }));
          });

          groqReq.write(fullBody);
          groqReq.end();
          return;
        } catch (err) {
          res.writeHead(500, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
          return res.end(JSON.stringify({ success: false, error: err.message }));
        }
      }

      res.writeHead(400, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
      return res.end(JSON.stringify({
        success: false,
        error: 'Chưa có Groq API Key. Vui lòng nhập Key trong phần Cài Đặt AI hoặc chọn mô hình Whisper chạy trực tiếp trên trình duyệt.'
      }));
    });
    return;
  }

  if (reqPath === '/api/me' && req.method === 'GET') {
    const userId = getAuthenticatedUserId(req);
    const cookies = parseCookies(req);

    if (!userId) {
      res.writeHead(200, {
        'Content-Type': 'application/json; charset=UTF-8',
        'Cache-Control': 'no-store, no-cache, must-revalidate, private',
        ...getCorsHeaders(req)
      });
      return res.end(JSON.stringify({ success: false, authenticated: false, isGuest: true, user: null }));
    }

    const users = loadUsersDatabase();
    const user = users.find(u => u.id === userId);
    if (!user) {
      clearSessionCookie(res, req);
      res.writeHead(401, {
        'Content-Type': 'application/json; charset=UTF-8',
        'Cache-Control': 'no-store, no-cache, must-revalidate, private',
        ...getCorsHeaders(req)
      });
      return res.end(JSON.stringify({ success: false, error: 'Tài khoản không tồn tại' }));
    }

    // Tự động ghi nhận đăng nhập mỗi ngày để tính streak liên tục và sáng đèn ngày trong tuần
    recordStudyActivity(userId);
    const profile = loadUserProfile(userId);
    const safeUser = {
      ...user,
      avatar: user.avatar || profile.avatar || (profile.profile && profile.profile.avatar) || '',
      avatarColor: user.avatarColor || profile.avatarColor || 'bg-purple-700',
      rankTier: user.rankTier || profile.rankTier || 'diamond',
      friendCode: getOrCreateFriendCode(user),
      friends: profile.friends || [],
      streak: profile.state?.streak || profile.streakInfo?.streak || user.streak || 0,
      targetScore: profile.targetScore || user.targetScore || '',
      examDate: profile.examDate || user.examDate || '',
      diagnosticResults: profile.diagnosticResults || user.diagnosticResults || null,
      completedNodes: Array.isArray(profile.completedNodes) && profile.completedNodes.length ? profile.completedNodes : (Array.isArray(user.completedNodes) ? user.completedNodes : [])
    };
    delete safeUser.password;
    res.writeHead(200, {
      'Content-Type': 'application/json; charset=UTF-8',
      'Cache-Control': 'no-store, no-cache, must-revalidate, private',
      ...getCorsHeaders(req)
    });
    res.end(JSON.stringify({ success: true, user: safeUser, streakInfo: profile.streakInfo }));
    return;
  }

  // 0a. Đăng Cáo Thị / Thông báo cập nhật toàn web (POST /api/announcements — chỉ Admin)
  if (reqPath === '/api/announcements' && req.method === 'POST') {
    const authUserId = getAuthenticatedUserId(req);
    if (!authUserId) {
      res.writeHead(401, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ ok: false, error: 'Vui lòng đăng nhập tài khoản Quản trị.' }));
      return;
    }
    try {
      const usersDb = typeof loadUsersDatabase === 'function' ? loadUsersDatabase() : {};
      const acc = usersDb[authUserId] || Object.values(usersDb).find(u => u && u.id === authUserId);
      const email = String(acc?.email || '').trim().toLowerCase();
      const adminEmail = String(process.env.ADMIN_EMAIL || 'neveralonevp@gmail.com').trim().toLowerCase();
      const isAdmin = authUserId === 'acc-dang' || (email && email === adminEmail);
      if (!isAdmin) {
        res.writeHead(403, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ ok: false, error: 'Chỉ tài khoản Quản trị mới có quyền đăng Cáo Thị.' }));
        return;
      }
      let rawBody = '';
      req.on('data', chunk => { rawBody += chunk; if (rawBody.length > 32768) req.destroy(); });
      req.on('end', () => {
        try {
          const body = JSON.parse(rawBody || '{}');
          const title = String(body.title || '').trim().slice(0, 140);
          const summary = String(body.summary || '').trim().slice(0, 240);
          const details = String(body.details || '').trim().slice(0, 1000);
          const tag = String(body.tag || 'Cập nhật').trim().slice(0, 30) || 'Cập nhật';
          if (!title || !summary) {
            res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
            res.end(JSON.stringify({ ok: false, error: 'Cần nhập đầy đủ Tiêu đề và Tóm tắt.' }));
            return;
          }
          const now = new Date();
          const pad = n => String(n).padStart(2, '0');
          const dateStr = `${pad(now.getDate())}/${pad(now.getMonth() + 1)}/${now.getFullYear()}`;
          const item = {
            id: 'ann-' + Date.now(),
            date: dateStr,
            tag,
            title,
            summary,
            details: details || summary
          };
          const annPath = path.join(__dirname, 'data', 'announcements.json');
          let list = [];
          try {
            const parsed = JSON.parse(fs.readFileSync(annPath, 'utf8'));
            if (Array.isArray(parsed)) list = parsed;
          } catch (e) {}
          list.unshift(item);
          fs.writeFileSync(annPath, JSON.stringify(list.slice(0, 50), null, 2), 'utf8');
          res.writeHead(201, { 'Content-Type': 'application/json; charset=utf-8' });
          res.end(JSON.stringify({ ok: true, item }));
        } catch (err) {
          res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
          res.end(JSON.stringify({ ok: false, error: 'Dữ liệu gửi lên không hợp lệ.' }));
        }
      });
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ ok: false, error: 'Lỗi máy chủ khi lưu Cáo Thị.' }));
    }
    return;
  }

  // 0b. Cấu hình xác thực công khai cho Frontend (GET /api/auth/config & GET /api/config)
  if ((reqPath === '/api/auth/config' || reqPath === '/api/config') && req.method === 'GET') {
    res.writeHead(200, {
      'Content-Type': 'application/json; charset=UTF-8',
      'Cache-Control': 'no-store, no-cache, must-revalidate',
      ...getCorsHeaders(req)
    });
    return res.end(JSON.stringify({
      success: true,
      googleClientId: (process.env.GOOGLE_CLIENT_ID || '').trim()
    }));
  }

  // 0b2. Danh sách tài khoản chuyển nhanh an toàn (GET /api/auth/users-list)
  if (reqPath === '/api/auth/users-list' && req.method === 'GET') {
    res.writeHead(200, {
      'Content-Type': 'application/json; charset=UTF-8',
      'Cache-Control': 'no-store, no-cache, must-revalidate',
      ...getCorsHeaders(req)
    });
    // Trả về JSON hợp lệ với danh sách rỗng để bảo vệ quyền riêng tư và triệt tiêu lỗi parse JSON
    return res.end(JSON.stringify({
      success: true,
      users: []
    }));
  }

  // 0c. Healthcheck trạng thái cấu hình Auth an toàn (GET /api/health/auth)
  if (reqPath === '/api/health/auth' && req.method === 'GET') {
    const rawId = (process.env.GOOGLE_CLIENT_ID || '').trim();
    res.writeHead(200, {
      'Content-Type': 'application/json; charset=UTF-8',
      'Cache-Control': 'no-store, no-cache, must-revalidate',
      ...getCorsHeaders(req)
    });
    return res.end(JSON.stringify({
      googleClientIdConfigured: rawId.length > 0,
      length: rawId.length,
      endsWithGoogleusercontent: rawId.endsWith('.apps.googleusercontent.com')
    }));
  }

  // 1. Đăng xuất tài khoản sạch (POST /api/auth/logout)
  if (reqPath === '/api/auth/logout' && req.method === 'POST') {
    const cookies = parseCookies(req);
    const token = cookies['cd_session'] || (req.headers.authorization && req.headers.authorization.replace('Bearer ', '').trim());
    if (token) {
      deleteSession(token);
    }
    clearSessionCookie(res, req, true);
    res.writeHead(200, {
      'Content-Type': 'application/json; charset=UTF-8',
      'Cache-Control': 'no-store, no-cache, must-revalidate, private',
      ...getCorsHeaders(req)
    });
    res.end(JSON.stringify({ success: true, message: 'Đăng xuất thành công' }));
    return;
  }
  
  // 2. Đăng ký tài khoản mới bằng Email (Register)
  if (reqPath === '/api/auth/register' && req.method === 'POST') {
    parseJsonBody(req, res, payload => {
      const { name, email, username, password, confirmPassword, exam, targetScore } = payload;

      if (!name || !name.trim()) {
        res.writeHead(400, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
        return res.end(JSON.stringify({ success: false, error: 'Vui lòng nhập đầy đủ Họ và tên!' }));
      }

      const cleanEmail = (email || '').trim().toLowerCase();
      const loginAccount = (username || cleanEmail).trim().toLowerCase();
      if (!loginAccount) {
        res.writeHead(400, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
        return res.end(JSON.stringify({ success: false, error: 'Vui lòng nhập Email hoặc Tên đăng nhập!' }));
      }

      if (cleanEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
        res.writeHead(400, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
        return res.end(JSON.stringify({ success: false, error: 'Định dạng email không hợp lệ!' }));
      }

      if (!password || password.length < 6) {
        res.writeHead(400, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
        return res.end(JSON.stringify({ success: false, error: 'Mật khẩu phải chứa ít nhất 6 ký tự để đảm bảo bảo mật!' }));
      }

      if (password !== confirmPassword) {
        res.writeHead(400, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
        return res.end(JSON.stringify({ success: false, error: 'Mật khẩu xác nhận không khớp! Vui lòng nhập lại chính xác.' }));
      }

      const users = loadUsersDatabase();
      const isDuplicate = users.some(u => 
        (cleanEmail && u.email && u.email.toLowerCase() === cleanEmail) ||
        (u.username && u.username.toLowerCase() === loginAccount)
      );

      if (isDuplicate) {
        res.writeHead(409, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
        return res.end(JSON.stringify({ success: false, error: 'Email hoặc Tên đăng nhập này đã được đăng ký! Vui lòng chọn tên khác hoặc bấm Đăng nhập.' }));
      }

      const colors = ['bg-blue-600', 'bg-emerald-600', 'bg-purple-600', 'bg-rose-600', 'bg-amber-600', 'bg-indigo-600', 'bg-teal-600'];
      const randomColor = colors[Math.floor(Math.random() * colors.length)];
      const newUserId = 'acc-' + Date.now() + '-' + Math.random().toString(36).substring(2, 6);

      const newUser = {
        id: newUserId,
        name: name.trim(),
        email: cleanEmail || `${loginAccount}@cungdang.app`,
        username: username ? username.trim().toLowerCase() : loginAccount,
        password: hashPassword(password),
        exam: exam || 'TOEIC',
        targetScore: targetScore || '',
        examDate: '',
        avatarColor: randomColor,
        authProvider: 'local',
        createdAt: new Date().toISOString()
      };

      users.unshift(newUser);
      saveUsersDatabase(users);

      // Tạo hồ sơ khởi tạo trắng cho người dùng mới
      saveUserProfile(newUserId, {
        userId: newUserId,
        state: { xp: 0, streak: 0, vocabLearned: 0, dictationDone: 0, grammarDone: 0, readDone: 0, listenDone: 0, studyMinutes: 0 },
        activityDates: [],
        learnedVocabItems: [],
        savedVocabItems: [],
        takeNotesList: [],
        savedGrammarNotes: [],
        savedWords: [],
        copyingHistory: [],
        dictationHistory: [],
        mockHistory: []
      });

      // Di chuyển dữ liệu cũ nếu là chủ sở hữu
      migrateOwnerDataIfEligible(newUser);

      // Tạo phiên đăng nhập máy chủ và thiết lập cookie HttpOnly
      const sessionToken = createSession(newUserId);
      setSessionCookie(res, req, sessionToken);

      const safeUser = { ...newUser };
      delete safeUser.password;

      res.writeHead(200, {
        'Content-Type': 'application/json; charset=UTF-8',
        'Cache-Control': 'no-store, no-cache, must-revalidate, private',
        ...getCorsHeaders(req)
      });
      res.end(JSON.stringify({
        success: true,
        message: 'Đăng ký tài khoản thành công! Chào mừng bạn gia nhập Tôi Đi Đâu Đó.',
        user: safeUser,
        token: sessionToken
      }));
    });
    return;
  }

  // 3. Đăng nhập tài khoản bằng Email / Tên đăng nhập (Login)
  if (reqPath === '/api/auth/login' && req.method === 'POST') {
    parseJsonBody(req, res, payload => {
      const { loginId, email, username, password } = payload || {};
      const accountQuery = (loginId || email || username || '').trim().toLowerCase();

      if (!accountQuery || !password) {
        res.writeHead(401, {
          'Content-Type': 'application/json; charset=UTF-8',
          'Cache-Control': 'no-store, no-cache, must-revalidate, private',
          ...getCorsHeaders(req)
        });
        return res.end(JSON.stringify({ success: false, error: 'Từ chối xác thực: Đăng nhập bắt buộc mật khẩu hoặc xác thực Google thật. Máy chủ không tin tưởng email đơn thuần!' }));
      }

      const users = loadUsersDatabase();
      const matched = users.find(u => 
        (u.email && u.email.toLowerCase() === accountQuery) ||
        (u.username && u.username.toLowerCase() === accountQuery)
      );

      if (!matched) {
        res.writeHead(404, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
        return res.end(JSON.stringify({ success: false, error: 'Tài khoản không tồn tại trong hệ thống! Vui lòng kiểm tra lại hoặc Đăng ký mới.' }));
      }

      // Xác thực mật khẩu
      if (!verifyPassword(password, matched.password)) {
        res.writeHead(401, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
        return res.end(JSON.stringify({ success: false, error: 'Mật khẩu không chính xác! Vui lòng thử lại.' }));
      }

      // Nâng cấp băm mật khẩu nếu tài khoản cũ dùng plain text
      if (matched.password && !matched.password.includes(':')) {
        matched.password = hashPassword(password);
        saveUsersDatabase(users);
      }

      // Di chuyển dữ liệu cũ nếu là chủ sở hữu
      migrateOwnerDataIfEligible(matched);

      // Tự động ghi nhận đăng nhập mỗi ngày để tính streak
      recordStudyActivity(matched.id);
      const profile = loadUserProfile(matched.id);

      // Tạo phiên và cookie HttpOnly
      const sessionToken = createSession(matched.id);
      setSessionCookie(res, req, sessionToken);

      const safeUser = {
        ...matched,
        streak: profile.state?.streak || profile.streakInfo?.streak || matched.streak || 0,
        targetScore: profile.targetScore || matched.targetScore || '',
        examDate: profile.examDate || matched.examDate || ''
      };
      delete safeUser.password;

      res.writeHead(200, {
        'Content-Type': 'application/json; charset=UTF-8',
        'Cache-Control': 'no-store, no-cache, must-revalidate, private',
        ...getCorsHeaders(req)
      });
      res.end(JSON.stringify({
        success: true,
        message: `Chào mừng ${matched.name} đã đăng nhập thành công!`,
        user: safeUser,
        token: sessionToken,
        streakInfo: profile.streakInfo
      }));
    });
    return;
  }

  // 4. Đăng nhập / Đăng ký qua Google (Google Sign-In GIS chuẩn xác thực ID Token)
  if (reqPath === '/api/auth/google' && req.method === 'POST') {
    parseJsonBody(req, res, payload => {
      const { credential } = payload || {};

      if (!credential) {
        res.writeHead(401, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
        return res.end(JSON.stringify({ success: false, error: 'Từ chối xác thực: Thiếu mã token Google Credential. Máy chủ không chấp nhận thông tin không có chữ ký số Google!' }));
      }

      // Hàm xác thực ID Token với Google
      const verifyToken = (idToken, cb) => {
        // Chỉ cho phép mock token khi đang chạy bộ kiểm thử tự động nội bộ (NODE_ENV === 'test' hoặc ALLOW_MOCK_GOOGLE_AUTH === 'true'), tuyệt đối tắt ở production
        if ((process.env.NODE_ENV === 'test' || process.env.ALLOW_MOCK_GOOGLE_AUTH === 'true') && idToken.startsWith('test-mock-token:')) {
          const parts = idToken.split(':');
          return cb(null, {
            sub: parts[1] || 'mock-google-sub',
            email: parts[2] || 'test@gmail.com',
            name: parts[3] || 'Google User',
            picture: '',
            email_verified: 'true'
          });
        }

        const tokenUrl = `https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(idToken)}`;
        https.get(tokenUrl, (gRes) => {
          let body = '';
          gRes.on('data', chunk => body += chunk);
          gRes.on('end', () => {
            try {
              const info = JSON.parse(body);
              if (gRes.statusCode !== 200 || info.error) {
                return cb(new Error(info.error_description || info.error || 'Mã ID Token của Google không hợp lệ!'));
              }
              const expectedAud = (process.env.GOOGLE_CLIENT_ID || '').trim();
              if (expectedAud && info.aud !== expectedAud) {
                return cb(new Error('Mã Client ID không khớp với cấu hình hệ thống!'));
              }
              if (info.iss !== 'accounts.google.com' && info.iss !== 'https://accounts.google.com') {
                return cb(new Error('Đơn vị phát hành token không phải Google!'));
              }
              if (info.email_verified !== 'true' && info.email_verified !== true) {
                return cb(new Error('Email Google chưa được xác thực!'));
              }
              cb(null, info);
            } catch (err) {
              cb(new Error('Lỗi giải mã token Google: ' + err.message));
            }
          });
        }).on('error', (err) => {
          cb(new Error('Không thể kết nối đến máy chủ Google: ' + err.message));
        });
      };

      verifyToken(credential, (err, gInfo) => {
        if (err || !gInfo) {
          res.writeHead(401, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
          return res.end(JSON.stringify({ success: false, error: err ? err.message : 'Xác thực Google thất bại' }));
        }

        const gEmail = (gInfo.email || '').trim().toLowerCase();
        const gSub = gInfo.sub;
        const gName = gInfo.name || gEmail.split('@')[0];
        const gPicture = gInfo.picture || '';

        const users = loadUsersDatabase();
        let user = users.find(u => (u.googleSub && u.googleSub === gSub) || (u.email && u.email.toLowerCase() === gEmail));

        if (!user) {
          const newUserId = 'acc-g-' + Date.now();
          user = {
            id: newUserId,
            name: gName,
            email: gEmail,
            username: gEmail.split('@')[0],
            googleSub: gSub,
            avatar: gPicture,
            avatarColor: 'bg-emerald-600',
            exam: 'TOEIC',
            targetScore: '',
            examDate: '',
            authProvider: 'google',
            createdAt: new Date().toISOString()
          };
          users.unshift(user);
          saveUsersDatabase(users);

          saveUserProfile(user.id, {
            userId: user.id,
            state: { xp: 0, streak: 0, vocabLearned: 0, dictationDone: 0, grammarDone: 0, readDone: 0, listenDone: 0, studyMinutes: 0 },
            activityDates: [],
            learnedVocabItems: [],
            savedVocabItems: [],
            takeNotesList: [],
            savedGrammarNotes: [],
            savedWords: [],
            copyingHistory: [],
            dictationHistory: [],
            mockHistory: []
          });
        } else {
          // Cập nhật googleSub nếu trước đó đăng ký bằng email thường
          if (!user.googleSub) user.googleSub = gSub;
          if (gPicture && !user.avatar) user.avatar = gPicture;
          saveUsersDatabase(users);
        }

        // Di chuyển dữ liệu cũ nếu là chủ sở hữu
        migrateOwnerDataIfEligible(user);

        // Tự động ghi nhận đăng nhập mỗi ngày để tính streak
        recordStudyActivity(user.id);
        const profile = loadUserProfile(user.id);

        // Tạo phiên đăng nhập máy chủ và thiết lập cookie HttpOnly
        const sessionToken = createSession(user.id);
        setSessionCookie(res, req, sessionToken);

        const safeUser = {
          ...user,
          streak: profile.state?.streak || profile.streakInfo?.streak || user.streak || 0,
          targetScore: profile.targetScore || user.targetScore || '',
          examDate: profile.examDate || user.examDate || ''
        };
        delete safeUser.password;

        res.writeHead(200, {
          'Content-Type': 'application/json; charset=UTF-8',
          'Cache-Control': 'no-store, no-cache, must-revalidate, private',
          ...getCorsHeaders(req)
        });
        res.end(JSON.stringify({
          success: true,
          message: `Đăng nhập Google thành công! Xin chào ${user.name}.`,
          user: safeUser,
          token: sessionToken,
          streakInfo: profile.streakInfo
        }));
      });
    });
    return;
  }

  // 4b. Khôi phục mật khẩu (POST /api/auth/reset-password) - Yêu cầu xác thực phiên hoặc mật khẩu hiện tại
  if (reqPath === '/api/auth/reset-password' && req.method === 'POST') {
    const sessionUserId = getAuthenticatedUserId(req);
    parseJsonBody(req, res, payload => {
      const { email, currentPassword, newPassword } = payload || {};
      const cleanEmail = (email || '').trim().toLowerCase();

      if (!newPassword || typeof newPassword !== 'string' || newPassword.length < 6) {
        res.writeHead(400, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
        return res.end(JSON.stringify({ success: false, error: 'Mật khẩu mới phải có ít nhất 6 ký tự!' }));
      }

      const users = loadUsersDatabase();
      let targetUser = null;

      if (sessionUserId) {
        targetUser = users.find(u => u.id === sessionUserId);
        if (!targetUser && cleanEmail) {
          targetUser = users.find(u => (u.email && u.email.toLowerCase() === cleanEmail) || (u.username && u.username.toLowerCase() === cleanEmail));
        }
      } else {
        if (!cleanEmail) {
          res.writeHead(400, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
          return res.end(JSON.stringify({ success: false, error: 'Vui lòng cung cấp địa chỉ email tài khoản!' }));
        }
        if (!currentPassword || typeof currentPassword !== 'string') {
          res.writeHead(401, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
          return res.end(JSON.stringify({ success: false, error: 'Yêu cầu đăng nhập hoặc cung cấp mật khẩu hiện tại để xác thực!' }));
        }
        targetUser = users.find(u => (u.email && u.email.toLowerCase() === cleanEmail) || (u.username && u.username.toLowerCase() === cleanEmail));
      }

      if (!targetUser) {
        res.writeHead(404, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
        return res.end(JSON.stringify({ success: false, error: 'Không tìm thấy tài khoản!' }));
      }

      if (!sessionUserId || currentPassword) {
        if (!currentPassword || !verifyPassword(currentPassword, targetUser.password)) {
          res.writeHead(sessionUserId ? 400 : 401, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
          return res.end(JSON.stringify({ success: false, error: 'Mật khẩu hiện tại không chính xác!' }));
        }
      }

      targetUser.password = hashPassword(newPassword);
      saveUsersDatabase(users);
      res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
      return res.end(JSON.stringify({ success: true, message: 'Đổi mật khẩu thành công! Bạn có thể đăng nhập ngay.' }));
    });
    return;
  }

  // 4c. Xóa tài khoản vĩnh viễn (POST /api/auth/delete-account)
  if (reqPath === '/api/auth/delete-account' && req.method === 'POST') {
    const userId = getAuthenticatedUserId(req);
    parseJsonBody(req, res, payload => {
      if (!userId) {
        res.writeHead(401, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
        return res.end(JSON.stringify({ success: false, error: 'Cần xác thực để thực hiện xóa tài khoản!' }));
      }
      const users = loadUsersDatabase();
      const idx = users.findIndex(u => u.id === userId);
      if (idx !== -1) {
        users.splice(idx, 1);
        saveUsersDatabase(users);
      }
      // Xóa file profile cá nhân nếu có
      const profilePath = path.join(PROFILES_DIR, `${userId}.json`);
      if (fs.existsSync(profilePath)) {
        try { fs.unlinkSync(profilePath); } catch (e) {}
      }
      clearSessionCookie(res, req);
      res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
      return res.end(JSON.stringify({ success: true, message: 'Tài khoản và toàn bộ dữ liệu học tập đã được xóa vĩnh viễn.' }));
    });
    return;
  }

  // 4d. Đặt lại toàn bộ tiến độ học tập về 0 (POST /api/user/reset-progress)
  if (reqPath === '/api/user/reset-progress' && req.method === 'POST') {
    const userId = getAuthenticatedUserId(req);
    parseJsonBody(req, res, payload => {
      if (!userId) {
        res.writeHead(401, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
        return res.end(JSON.stringify({ success: false, error: 'Chưa đăng nhập' }));
      }
      if (userId) {
        saveUserProfile(userId, {
          userId: userId,
          state: { xp: 0, streak: 0, vocabLearned: 0, dictationDone: 0, grammarDone: 0, readDone: 0, listenDone: 0, studyMinutes: 0 },
          activityDates: [],
          learnedVocabItems: [],
          savedVocabItems: [],
          takeNotesList: [],
          savedGrammarNotes: [],
          savedWords: [],
          copyingHistory: [],
          dictationHistory: [],
          mockHistory: [],
          diagnosticResults: null,
          completedNodes: []
        });
      }
      res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
      return res.end(JSON.stringify({ success: true, message: 'Đã đặt lại tiến độ học tập về 0.' }));
    });
    return;
  }

  // =========================================================================
  // API: USER PROGRESS PERSISTENCE (LƯU TRỮ VÀ KHÔI PHỤC TIẾN ĐỘ HỌC CÁ NHÂN)
  // =========================================================================

  // 1. Tải tiến độ học của người dùng (Bắt buộc xác thực phiên)
  if (reqPath === '/api/user/load-progress' && req.method === 'GET') {
    const userId = getAuthenticatedUserId(req);
    if (!userId) {
      res.writeHead(401, {
        'Content-Type': 'application/json; charset=UTF-8',
        'Cache-Control': 'no-store, no-cache, must-revalidate, private',
        ...getCorsHeaders(req)
      });
      return res.end(JSON.stringify({ success: false, error: 'Chưa đăng nhập' }));
    }

    const profile = loadUserProfile(userId);
    res.writeHead(200, {
      'Content-Type': 'application/json; charset=UTF-8',
      'Cache-Control': 'no-store, no-cache, must-revalidate, private',
      ...getCorsHeaders(req)
    });
    res.end(JSON.stringify({ success: true, data: profile }));
    return;
  }

  // 2. Lưu tiến độ học của người dùng
    // =========================================================================
  // ENDPOINT: AI "VÌ SAO EM SAI?" EXPLANATION GATEWAY (GEMINI 3.8 FLASH)
  // =========================================================================
  if (reqPath === '/api/ai/explain-mistake' && req.method === 'POST') {
    if (!checkAiEndpointSecurity(req, res)) return;
    parseJsonBody(req, res, async payload => {
      try {
        const { question, userAnswer, correctAnswer, part, trapCategory } = payload || {};
        if (!question || typeof question !== 'string' || question.trim().length === 0) {
          res.writeHead(400, {
            'Content-Type': 'application/json; charset=UTF-8',
            ...getCorsHeaders(req)
          });
          res.end(JSON.stringify({ success: false, error: 'Question is required' }));
          return;
        }
        const safeQuestion = question.length > 2000 ? question.slice(0, 2000) : question;
        const result = await explainMistake({
          question: safeQuestion,
          userAnswer: userAnswer || '',
          correctAnswer: correctAnswer || '',
          part: part || 5,
          trapCategory: trapCategory || 'TRAP-09'
        });
        res.writeHead(200, {
          'Content-Type': 'application/json; charset=UTF-8',
          'Cache-Control': 'no-store, no-cache, must-revalidate, private',
          ...getCorsHeaders(req)
        });
        res.end(JSON.stringify(result));
      } catch (err) {
        res.writeHead(500, {
          'Content-Type': 'application/json; charset=UTF-8',
          ...getCorsHeaders(req)
        });
        res.end(JSON.stringify({ success: false, error: err.message }));
      }
    });
    return;
  }

  if (reqPath === '/api/ai/grade-writing' && req.method === 'POST') {
    if (!checkAiEndpointSecurity(req, res)) return;
    parseJsonBody(req, res, payload => {
      const { text, promptTitle, level, minWords, keywords, localEval } = payload || {};
      const cleanText = String(text || '').trim();
      if (!cleanText || cleanText.length > 4000) {
        res.writeHead(400, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
        return res.end(JSON.stringify({ success: false, error: 'Vui lòng nhập bài viết hợp lệ.' }));
      }
      const buildLocalCritique = () => {
        const diags = Array.isArray(localEval?.diagnostics) ? localEval.diagnostics : [];
        const notes = [];
        if ((localEval?.wordCount || 0) < (minWords || 30)) {
          notes.push(`• Độ dài: Hiện có ${localEval?.wordCount || 0} từ, nên bổ sung thêm chi tiết hoặc ví dụ để đạt tối thiểu ${minWords} từ.`);
        } else {
          notes.push(`• Bố cục & Độ dài: Đạt ${localEval?.wordCount || 0} từ (${localEval?.sentencesCount || 0} câu), đa dạng từ vựng ${(localEval?.lexicalDiversity || 0)}%.`);
        }
        if (diags.length) {
          notes.push(`• Sửa ngữ pháp/chính tả (${diags.length} lỗi): ${diags.slice(0, 3).map(d => `${d.msg} → "${d.fix}"`).join('; ')}.`);
        } else {
          notes.push('• Ngữ pháp cơ bản sạch lỗi lặp từ, viết hoa đầu câu và dấu câu.');
        }
        const miss = Array.isArray(localEval?.missingKeywords) ? localEval.missingKeywords : [];
        if (miss.length) {
          notes.push(`• Gợi ý nâng cấp từ vựng (${level || 'B1'}): Chèn thêm các từ trọng tâm chưa dùng như ${miss.join(', ')} và từ nối logic.`);
        } else {
          notes.push(`• Mạch liên kết: Dùng được ${(localEval?.usedConnectors || []).length} từ nối chuẩn ngữ cảnh.`);
        }
        return notes.join('\n');
      };

      if (!process.env.GEMINI_API_KEY) {
        res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
        return res.end(JSON.stringify({ success: true, engine: 'local-rubric', feedback: buildLocalCritique() }));
      }

      const rubricQuestion = `Chấm bài viết CEFR ${level || 'B1'} ("${promptTitle || 'Writing Task'}") bằng tiếng Việt ngắn gọn (tối đa 4 gạch đầu dòng: Lỗi ngữ pháp cụ thể & cách sửa, Độ tự nhiên/từ nối, Gợi ý 1 câu nâng band). Không tạo giọng nói.\nBài viết học viên (${localEval?.wordCount || 0}/${minWords || 50} từ, điểm Rubric ${localEval?.total || 0}/100): "${cleanText.slice(0, 1500)}"`;
      answerWithTOEICAI(rubricQuestion, { level, keywords, localEval }, 'Writing Rubric Critique', (aiFeedback) => {
        res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
        res.end(JSON.stringify({ success: true, engine: 'gemini-text', feedback: aiFeedback || buildLocalCritique() }));
      });
    });
    return;
  }

  if (reqPath === '/api/user/save-progress' && req.method === 'POST') {
    parseJsonBody(req, res, payload => {
      const userId = getAuthenticatedUserId(req);
      if (!userId) {
        res.writeHead(401, {
          'Content-Type': 'application/json; charset=UTF-8',
          'Cache-Control': 'no-store, no-cache, must-revalidate, private',
          ...getCorsHeaders(req)
        });
        return res.end(JSON.stringify({ success: false, error: 'Chưa đăng nhập' }));
      }

      const dataToSave = payload.data || payload;
      const saved = saveUserProfile(userId, dataToSave);

      // Cập nhật targetScore, examDate, avatar vào users_database.json nếu có thay đổi
      if (dataToSave.targetScore !== undefined || dataToSave.examDate !== undefined || dataToSave.avatar !== undefined || dataToSave.avatarColor !== undefined || dataToSave.rankTier !== undefined) {
        try {
          const users = loadUsersDatabase();
          const user = users.find(u => u.id === userId);
          if (user) {
            if (dataToSave.targetScore !== undefined) user.targetScore = String(dataToSave.targetScore).trim();
            if (dataToSave.examDate !== undefined) user.examDate = String(dataToSave.examDate).trim();
            if (dataToSave.avatar !== undefined) user.avatar = String(dataToSave.avatar).trim();
            if (dataToSave.avatarColor !== undefined) user.avatarColor = String(dataToSave.avatarColor).trim();
            if (dataToSave.rankTier !== undefined) user.rankTier = String(dataToSave.rankTier).trim();
            saveUsersDatabase(users);
          }
        } catch (e) {}
      }

      res.writeHead(200, {
        'Content-Type': 'application/json; charset=UTF-8',
        'Cache-Control': 'no-store, no-cache, must-revalidate, private',
        ...getCorsHeaders(req)
      });
      res.end(JSON.stringify({ success: true, data: saved }));
    });
    return;
  }

  // 2a-2. Cập nhật thông tin hồ sơ & avatar người dùng (POST /api/user/profile)
  if (reqPath === '/api/user/profile' && req.method === 'POST') {
    parseJsonBody(req, res, payload => {
      const userId = getAuthenticatedUserId(req);
      if (!userId) {
        res.writeHead(401, {
          'Content-Type': 'application/json; charset=UTF-8',
          'Cache-Control': 'no-store, no-cache, must-revalidate, private',
          ...getCorsHeaders(req)
        });
        return res.end(JSON.stringify({ success: false, error: 'Chưa đăng nhập' }));
      }

      const users = loadUsersDatabase();
      const user = users.find(u => u.id === userId);
      if (user) {
        if (payload.name !== undefined) user.name = String(payload.name).trim();
        if (payload.avatar !== undefined) user.avatar = String(payload.avatar).trim();
        if (payload.avatarColor !== undefined) user.avatarColor = String(payload.avatarColor).trim();
        if (payload.rankTier !== undefined) user.rankTier = String(payload.rankTier).trim();
        if (payload.targetScore !== undefined) user.targetScore = String(payload.targetScore).trim();
        if (payload.examDate !== undefined) user.examDate = String(payload.examDate).trim();
        if (Array.isArray(payload.completedNodes)) {
          user.completedNodes = [...new Set(payload.completedNodes.filter(id => typeof id === 'string' && /^s[1-6]_n[1-7]$/.test(id)))].slice(0, 42);
        }
        saveUsersDatabase(users);
      }

      const profile = loadUserProfile(userId);
      if (profile) {
        if (payload.name !== undefined) {
          if (!profile.profile) profile.profile = {};
          profile.profile.name = String(payload.name).trim();
        }
        if (payload.avatar !== undefined) {
          profile.avatar = String(payload.avatar).trim();
          if (!profile.profile) profile.profile = {};
          profile.profile.avatar = String(payload.avatar).trim();
        }
        if (payload.avatarColor !== undefined) profile.avatarColor = String(payload.avatarColor).trim();
        if (payload.rankTier !== undefined) profile.rankTier = String(payload.rankTier).trim();
        if (payload.targetScore !== undefined) profile.targetScore = String(payload.targetScore).trim();
        if (payload.examDate !== undefined) profile.examDate = String(payload.examDate).trim();
        if (Array.isArray(payload.completedNodes)) {
          profile.completedNodes = [...new Set(payload.completedNodes.filter(id => typeof id === 'string' && /^s[1-6]_n[1-7]$/.test(id)))].slice(0, 42);
        }
        saveUserProfile(userId, profile);
      }

      res.writeHead(200, {
        'Content-Type': 'application/json; charset=UTF-8',
        'Cache-Control': 'no-store, no-cache, must-revalidate, private',
        ...getCorsHeaders(req)
      });
      res.end(JSON.stringify({
        success: true,
        user: {
          ...(user || {}),
          avatar: user?.avatar || profile?.avatar || '',
          avatarColor: user?.avatarColor || profile?.avatarColor || 'bg-purple-700',
          rankTier: user?.rankTier || profile?.rankTier || 'diamond'
        }
      }));
    });
    return;
  }

  // 2b. Ghi nhận hoạt động học tập để cập nhật streak (POST /api/user/record-activity)
  if (reqPath === '/api/user/record-activity' && req.method === 'POST') {
    parseJsonBody(req, res, payload => {
      const userId = getAuthenticatedUserId(req);
      if (!userId) {
        res.writeHead(401, {
          'Content-Type': 'application/json; charset=UTF-8',
          'Cache-Control': 'no-store, no-cache, must-revalidate, private',
          ...getCorsHeaders(req)
        });
        return res.end(JSON.stringify({ success: false, error: 'Chưa đăng nhập' }));
      }

      const activityDate = payload?.activityDate || null;
      const streakInfo = recordStudyActivity(userId, activityDate);
      res.writeHead(200, {
        'Content-Type': 'application/json; charset=UTF-8',
        'Cache-Control': 'no-store, no-cache, must-revalidate, private',
        ...getCorsHeaders(req)
      });
      res.end(JSON.stringify({ success: true, streakInfo }));
    });
    return;
  }

  // 2c. Cập nhật mục tiêu điểm số và ngày thi cá nhân (POST /api/user/update-target)
  if (reqPath === '/api/user/update-target' && req.method === 'POST') {
    parseJsonBody(req, res, payload => {
      const userId = getAuthenticatedUserId(req);
      if (!userId) {
        res.writeHead(401, {
          'Content-Type': 'application/json; charset=UTF-8',
          'Cache-Control': 'no-store, no-cache, must-revalidate, private',
          ...getCorsHeaders(req)
        });
        return res.end(JSON.stringify({ success: false, error: 'Chưa đăng nhập' }));
      }

      const { targetScore, examDate } = payload || {};
      const scoreStr = targetScore !== undefined ? String(targetScore).trim() : '';
      const dateStr = examDate !== undefined ? String(examDate).trim() : '';

      // 1. Cập nhật vào users_database.json
      try {
        const users = loadUsersDatabase();
        const user = users.find(u => u.id === userId);
        if (user) {
          if (targetScore !== undefined) user.targetScore = scoreStr;
          if (examDate !== undefined) user.examDate = dateStr;
          saveUsersDatabase(users);
        }
      } catch (e) {
        console.error('Lỗi cập nhật users_database:', e);
      }

      // 2. Cập nhật vào profile của user
      try {
        const profile = loadUserProfile(userId);
        if (profile) {
          if (targetScore !== undefined) profile.targetScore = scoreStr;
          if (examDate !== undefined) profile.examDate = dateStr;
          saveUserProfile(userId, profile);
        }
      } catch (e) {
        console.error('Lỗi cập nhật profile:', e);
      }

      res.writeHead(200, {
        'Content-Type': 'application/json; charset=UTF-8',
        'Cache-Control': 'no-store, no-cache, must-revalidate, private',
        ...getCorsHeaders(req)
      });
      res.end(JSON.stringify({
        success: true,
        targetScore: scoreStr,
        examDate: dateStr
      }));
    });
    return;
  }

  // 2d. Lấy danh sách bạn bè & trạng thái online thực tế (GET /api/user/friends)
  if (reqPath === '/api/user/friends' && req.method === 'GET') {
    const userId = getAuthenticatedUserId(req);
    if (!userId) {
      res.writeHead(401, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
      return res.end(JSON.stringify({ success: false, error: 'Chưa đăng nhập' }));
    }

    const users = loadUsersDatabase();
    const currentUser = users.find(u => u.id === userId);
    const profile = loadUserProfile(userId);
    const rawFriends = profile.friends || [];

    // Bổ sung thông tin trực tuyến thời gian thực từ pvpArenaServerInstance
    const friendsWithStatus = rawFriends.map(f => {
      const isOnline = pvpArenaServerInstance ? pvpArenaServerInstance.onlineUsers.has(f.id) : false;
      const onlineUser = pvpArenaServerInstance ? pvpArenaServerInstance.onlineUsers.get(f.id) : null;
      return {
        ...f,
        isOnline: !!isOnline,
        status: onlineUser ? onlineUser.status : 'OFFLINE'
      };
    });

    res.writeHead(200, {
      'Content-Type': 'application/json; charset=UTF-8',
      'Cache-Control': 'no-store, no-cache, must-revalidate, private',
      ...getCorsHeaders(req)
    });
    res.end(JSON.stringify({
      success: true,
      myFriendCode: currentUser ? getOrCreateFriendCode(currentUser) : 'CB-2026',
      friends: friendsWithStatus
    }));
    return;
  }

  // 2e. Thêm bạn bè bằng mã Friend ID / username (POST /api/user/friends/add)
  if (reqPath === '/api/user/friends/add' && req.method === 'POST') {
    parseJsonBody(req, res, payload => {
      const userId = getAuthenticatedUserId(req);
      if (!userId) {
        res.writeHead(401, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
        return res.end(JSON.stringify({ success: false, error: 'Chưa đăng nhập' }));
      }

      const inputCode = (payload?.friendCode || payload?.code || '').trim();
      if (!inputCode) {
        res.writeHead(400, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
        return res.end(JSON.stringify({ success: false, error: 'Vui lòng nhập mã bạn bè hợp lệ.' }));
      }

      const users = loadUsersDatabase();
      const currentUser = users.find(u => u.id === userId);
      if (!currentUser) {
        res.writeHead(404, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
        return res.end(JSON.stringify({ success: false, error: 'Tài khoản của bạn không tồn tại.' }));
      }

      const cleanCode = inputCode.toUpperCase();
      const targetUser = users.find(u => {
        const uCode = getOrCreateFriendCode(u).toUpperCase();
        return uCode === cleanCode || u.id === inputCode || (u.username && u.username.toUpperCase() === cleanCode);
      });

      if (!targetUser) {
        res.writeHead(404, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
        return res.end(JSON.stringify({ success: false, error: `Không tìm thấy tài khoản với mã "${inputCode}".` }));
      }

      if (targetUser.id === currentUser.id) {
        res.writeHead(400, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
        return res.end(JSON.stringify({ success: false, error: 'Bạn không thể kết bạn với chính mình.' }));
      }

      // Thêm bạn bè 2 chiều
      const myProfile = loadUserProfile(currentUser.id);
      if (!myProfile.friends) myProfile.friends = [];
      const alreadyFriend = myProfile.friends.some(f => f.id === targetUser.id);
      if (alreadyFriend) {
        res.writeHead(400, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
        return res.end(JSON.stringify({ success: false, error: `"${targetUser.name}" đã có trong danh sách bạn bè của bạn.` }));
      }

      const targetFriendData = {
        id: targetUser.id,
        friendCode: getOrCreateFriendCode(targetUser),
        name: targetUser.name,
        username: targetUser.username,
        avatar: targetUser.avatar || '',
        avatarColor: targetUser.avatarColor || 'bg-indigo-600',
        addedAt: new Date().toISOString()
      };
      myProfile.friends.push(targetFriendData);
      saveUserProfile(currentUser.id, myProfile);

      // Thêm ngược lại vào profile của target
      const targetProfile = loadUserProfile(targetUser.id);
      if (!targetProfile.friends) targetProfile.friends = [];
      if (!targetProfile.friends.some(f => f.id === currentUser.id)) {
        targetProfile.friends.push({
          id: currentUser.id,
          friendCode: getOrCreateFriendCode(currentUser),
          name: currentUser.name,
          username: currentUser.username,
          avatar: currentUser.avatar || '',
          avatarColor: currentUser.avatarColor || 'bg-emerald-600',
          addedAt: new Date().toISOString()
        });
        saveUserProfile(targetUser.id, targetProfile);
      }

      res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
      res.end(JSON.stringify({
        success: true,
        message: `Đã kết bạn thành công với ${targetUser.name} (${targetFriendData.friendCode})!`,
        friend: {
          ...targetFriendData,
          isOnline: pvpArenaServerInstance ? pvpArenaServerInstance.onlineUsers.has(targetUser.id) : false,
          status: pvpArenaServerInstance?.onlineUsers.get(targetUser.id)?.status || 'OFFLINE'
        }
      }));
    });
    return;
  }

  // 2f. Xóa bạn bè (POST /api/user/friends/remove)
  if (reqPath === '/api/user/friends/remove' && req.method === 'POST') {
    parseJsonBody(req, res, payload => {
      const userId = getAuthenticatedUserId(req);
      if (!userId) {
        res.writeHead(401, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
        return res.end(JSON.stringify({ success: false, error: 'Chưa đăng nhập' }));
      }

      const friendId = payload?.friendId;
      if (!friendId) {
        res.writeHead(400, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
        return res.end(JSON.stringify({ success: false, error: 'Thiếu friendId cần xóa' }));
      }

      const myProfile = loadUserProfile(userId);
      if (myProfile.friends) {
        myProfile.friends = myProfile.friends.filter(f => f.id !== friendId);
        saveUserProfile(userId, myProfile);
      }

      res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
      res.end(JSON.stringify({ success: true, message: 'Đã xóa bạn bè thành công.' }));
    });
    return;
  }

  // 3. Gia sư AI Luyện thi TOEIC giải đáp thắc mắc (Smart AI Tutor)
  if (reqPath === '/api/ai/ask-tutor' && req.method === 'POST') {
    if (!checkAiEndpointSecurity(req, res)) return;
    parseJsonBody(req, res, payload => {
      const { question, context, trapTitle } = payload || {};
      if (!question && !context) {
        res.writeHead(400, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
        return res.end(JSON.stringify({ success: false, error: 'Thiếu nội dung câu hỏi thắc mắc' }));
      }

      answerWithTOEICAI(question, context, trapTitle, (aiResponse) => {
        res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
        res.end(JSON.stringify({ success: true, answer: aiResponse }));
      });
    });
    return;
  }

  // 4. Kiểm tra sức khỏe máy chủ & Keep-alive chống ngủ đông (Render Cold-Start Protection)
  if (reqPath === '/health' || reqPath === '/api/ping') {
    res.writeHead(200, {
      'Content-Type': 'application/json; charset=UTF-8',
      'Cache-Control': 'no-cache',
      ...getCorsHeaders(req)
    });
    res.end(JSON.stringify({
      status: 'ok',
      service: 'toeic-cung-dang',
      uptime: Math.round(process.uptime()),
      timestamp: Date.now()
    }));
    return;
  }

  // 4b. ETS 2026 API routes (tests index and full test content)
  if (reqPath === '/api/ets2026/list' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
    const indexPath = path.join(__dirname, 'data', 'ets2026', 'tests_index.json');
    if (fs.existsSync(indexPath)) {
      const indexData = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
      res.end(JSON.stringify({ success: true, ...indexData }));
      return;
    }
    res.end(JSON.stringify({ success: true, tests: [] }));
    return;
  }

  if (reqPath.startsWith('/api/ets2026/test/') && req.method === 'GET') {
    const testNum = parseInt(reqPath.split('/').pop(), 10) || 1;
    const testFilePath = path.join(__dirname, 'data', 'ets2026', `test${String(testNum).padStart(2, '0')}_full.json`);
    if (!fs.existsSync(testFilePath)) {
      res.writeHead(404, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
      res.end(JSON.stringify({ success: false, error: 'Test not found' }));
      return;
    }
    const testData = JSON.parse(fs.readFileSync(testFilePath, 'utf8'));
    const part = queryParams.get('part');
    const section = queryParams.get('section');
    if (part) {
      const p = parseInt(part, 10);
      let partData = [];
      if (p >= 1 && p <= 4) partData = testData.listening[`part${p}`] || [];
      else if (p >= 5 && p <= 7) partData = testData.reading[`part${p}`] || [];
      res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
      res.end(JSON.stringify({ success: true, test_number: testNum, part: p, data: partData }));
      return;
    }
    if (section === 'listening') {
      res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
      res.end(JSON.stringify({ success: true, test_number: testNum, section: 'listening', data: testData.listening }));
      return;
    }
    if (section === 'reading') {
      res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
      res.end(JSON.stringify({ success: true, test_number: testNum, section: 'reading', data: testData.reading }));
      return;
    }
    res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
    res.end(JSON.stringify({ success: true, ...testData, data: testData }));
    return;
  }

  // 5. Tra cứu từ điển AI & Collocation thông minh (MyMemory & FreeDict Backend Proxy)
  if (reqPath === '/api/dictionary/lookup' && req.method === 'GET') {
    const rawWord = queryParams.get('word') || '';
    handleDictionaryLookup(rawWord, (lookupResult) => {
      res.writeHead(200, {
        'Content-Type': 'application/json; charset=UTF-8',
        ...getCorsHeaders(req)
      });
      res.end(JSON.stringify(lookupResult));
    });
    return;
  }

  // 5b. Endpoint AI Dynamic Generation chuyên sâu cho cụm từ, thành ngữ & từ chuyên ngành
  if (reqPath === '/api/dictionary/ai-generate') {
    let word = queryParams.get('word') || '';
    if (req.method === 'POST') {
      parseJsonBody(req, res, parsed => {
        word = (parsed && (parsed.word || parsed.query)) || word;
        const prep = DictionaryPreprocess.processInput(word);
        generateAITier3DictionaryEntry(word, prep, (err, aiEntry) => {
          res.writeHead(200, {
            'Content-Type': 'application/json; charset=UTF-8',
            ...getCorsHeaders(req)
          });
          res.end(JSON.stringify({ success: !!aiEntry, data: aiEntry }));
        });
      });
      return;
    }
    const prep = DictionaryPreprocess.processInput(word);
    generateAITier3DictionaryEntry(word, prep, (err, aiEntry) => {
      res.writeHead(200, {
        'Content-Type': 'application/json; charset=UTF-8',
        ...getCorsHeaders(req)
      });
      res.end(JSON.stringify({ success: !!aiEntry, data: aiEntry }));
    });
    return;
  }

  // 5c. Endpoint AI Sinh Bộ Từ Vựng Theo Chủ Đề & Mức Độ CEFR (Đấu Trường Từ Vựng Sói Mây)
  if (reqPath === '/api/ai/generate-vocab' && req.method === 'POST') {
    parseJsonBody(req, res, payload => {
      payload = payload || {};
      const topic = payload.topic || 'Du lịch';
      const level = payload.level || 'B1';
      const count = parseInt(payload.count, 10) || 10;
      const excludeWords = Array.isArray(payload.excludeWords) ? payload.excludeWords : [];

      VocabAIService.generateAIVocabularyList(topic, level, count, excludeWords, (result) => {
        res.writeHead(200, {
          'Content-Type': 'application/json; charset=UTF-8',
          ...getCorsHeaders(req)
        });
        res.end(JSON.stringify(result));
      });
    });
    return;
  }

  // =========================================================================
  // API REALTIME ĐỒNG BỘ HỌC TẬP LAPTOP ⇄ ĐIỆN THOẠI (SSE STREAM & POST)
  // =========================================================================
  if (reqPath === '/api/study-sync/stream') {
    const userId = getAuthenticatedUserId(req);
    if (!userId) {
      res.writeHead(401, {
        'Content-Type': 'application/json; charset=UTF-8',
        'Cache-Control': 'no-store, no-cache, must-revalidate, private',
        ...getCorsHeaders(req)
      });
      return res.end(JSON.stringify({ success: false, error: 'Chưa đăng nhập' }));
    }

    res.writeHead(200, {
      'Content-Type': 'text/event-stream; charset=UTF-8',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
      ...getCorsHeaders(req)
    });
    res.write(`: connected\n\n`);
    res.userId = userId;
    sseClients.add(res);

    const initData = loadUserProfile(userId);
    res.write(`data: ${JSON.stringify({ type: 'INIT_STATE', data: initData, userId: userId })}\n\n`);

    req.on('close', () => {
      sseClients.delete(res);
    });
    return;
  }

  if (reqPath === '/api/study-sync' && req.method === 'GET') {
    const userId = getAuthenticatedUserId(req);
    if (!userId) {
      res.writeHead(401, {
        'Content-Type': 'application/json; charset=UTF-8',
        'Cache-Control': 'no-store, no-cache, must-revalidate, private',
        ...getCorsHeaders(req)
      });
      return res.end(JSON.stringify({ success: false, error: 'Chưa đăng nhập' }));
    }

    const data = loadUserProfile(userId);
    res.writeHead(200, {
      'Content-Type': 'application/json; charset=UTF-8',
      'Cache-Control': 'no-store, no-cache, must-revalidate, private',
      ...getCorsHeaders(req)
    });
    res.end(JSON.stringify({ success: true, data: data }));
    return;
  }

  if (reqPath === '/api/study-sync' && req.method === 'POST') {
    const userId = getAuthenticatedUserId(req);
    if (!userId) {
      res.writeHead(401, {
        'Content-Type': 'application/json; charset=UTF-8',
        'Cache-Control': 'no-store, no-cache, must-revalidate, private',
        ...getCorsHeaders(req)
      });
      return res.end(JSON.stringify({ success: false, error: 'Chưa đăng nhập' }));
    }

    parseJsonBody(req, res, payload => {
      payload.userId = userId;
      const merged = saveAndMergeSyncStore(payload);

      // Phát sóng sự kiện Real-time tới đúng các thiết bị của người dùng này
      broadcastSyncEvent({
        type: 'SYNC_UPDATE',
        senderDeviceId: payload.deviceId,
        senderDeviceName: payload.deviceName || 'Thiết bị khác',
        userId: userId,
        action: payload.action || 'LEARN_PROGRESS',
        lastActionWord: payload.lastActionWord || null,
        xpGained: payload.xpGained || 0,
        data: merged,
        timestamp: Date.now()
      });

      res.writeHead(200, {
        'Content-Type': 'application/json; charset=UTF-8',
        'Cache-Control': 'no-store, no-cache, must-revalidate, private',
        ...getCorsHeaders(req)
      });
      res.end(JSON.stringify({ success: true, data: merged }));
    });
    return;
  }

  // Internal CEFR listening packs (sanitized, read-only over local dataset)
  if (reqPath === '/api/cefr-packs' && req.method === 'GET') {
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
      ...getCorsHeaders(req)
    });
    return res.end(JSON.stringify({ success: true, level, counts, tracks }));
  }

  // Range-capable cached audio stream for internal track keys
  if (reqPath === '/api/media/track' && req.method === 'GET') {
    const reqUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    const key = String(reqUrl.searchParams.get('key') || '');
    const { trackUrlMap } = loadCefrPacks();
    const targetUrl = trackUrlMap.get(key);
    if (!targetUrl) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=UTF-8', ...getCorsHeaders(req) });
      return res.end('Track not found');
    }
    return streamCachedOrProxyMedia(req, res, targetUrl);
  }

  // Allowlisted Range-capable audio proxy/cache (keeps external domains abstracted cleanly)
  if (reqPath === '/api/media/proxy' && req.method === 'GET') {
    const reqUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    const targetUrl = String(reqUrl.searchParams.get('url') || '');
    return streamCachedOrProxyMedia(req, res, targetUrl);
  }

  // Trang Chính sách Quyền riêng tư & Xóa tài khoản công khai (phục vụ chuẩn kiểm duyệt Google Play / CH Play)
  if (reqPath === '/privacy' || reqPath === '/privacy-policy' || reqPath === '/delete-account') {
    const isDeletePage = reqPath === '/delete-account';
    const title = isDeletePage
      ? 'Yêu cầu Xóa tài khoản & Dữ liệu — Tôi Đi Đâu Đó'
      : 'Chính sách Quyền riêng tư & Bảo vệ Dữ liệu — Tôi Đi Đâu Đó';
    res.writeHead(200, {
      'Content-Type': 'text/html; charset=UTF-8',
      'Cache-Control': 'no-cache, must-revalidate',
      ...getCorsHeaders(req)
    });
    res.end(`<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><style>body{font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;max-width:760px;margin:32px auto;padding:0 18px;line-height:1.65;color:#1e293b}h1{font-size:1.5rem;color:#0f172a}h2{font-size:1.1rem;margin-top:1.5rem;color:#1d4ed8}.box{background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:14px 18px;margin:16px 0}a{color:#2563eb}</style></head><body><h1>${title}</h1><p><strong>Ứng dụng:</strong> Tôi Đi Đâu Đó — Luyện thi TOEIC &amp; VSTEP (<code>com.danghg1104.cungdang</code>)<br><strong>Nhà phát triển / Liên hệ:</strong> <a href="mailto:danghg1104@gmail.com">danghg1104@gmail.com</a></p><h2>1. Dữ liệu chúng tôi thu thập</h2><p>Ứng dụng chỉ thu thập và lưu trữ thông tin cần thiết để đồng bộ tiến độ học tập đa thiết bị: tên hiển thị, địa chỉ email tài khoản (nếu đăng ký hoặc đăng nhập), mục tiêu điểm số, lịch sử bài tập, bài thi thử TOEIC và ghi chú từ vựng do người dùng tạo. Chế độ Khách lưu dữ liệu cục bộ trên thiết bị và không yêu cầu thông tin cá nhân.</p><h2>2. Mục đích sử dụng &amp; Bảo mật dữ liệu</h2><p>Mọi dữ liệu truyền giữa ứng dụng và máy chủ đều được mã hóa qua HTTPS. Mật khẩu được băm an toàn (scrypt + salt). Chúng tôi <strong>không</strong> bán, không chia sẻ dữ liệu cá nhân cho bên thứ ba hoặc mạng quảng cáo.</p><h2>3. Xóa tài khoản &amp; Dữ liệu vĩnh viễn (Account &amp; Data Deletion)</h2><div class="box"><p><strong>Cách 1 — Xóa trực tiếp trong ứng dụng / website:</strong> Mở ứng dụng <em>Tôi Đi Đâu Đó</em> → đăng nhập → vào mục <strong>Cài đặt &amp; Tài khoản</strong> → chọn <strong>"Xóa vĩnh viễn tài khoản &amp; Toàn bộ dữ liệu"</strong>. Hồ sơ, lịch sử làm bài và dữ liệu đồng bộ trên máy chủ sẽ bị xóa ngay lập tức và không thể khôi phục.</p><p><strong>Cách 2 — Yêu cầu qua Email:</strong> Gửi email tới <a href="mailto:danghg1104@gmail.com?subject=Yeu%20cau%20xoa%20tai%20khoan%20com.danghg1104.cungdang">danghg1104@gmail.com</a> kèm địa chỉ email đã đăng ký; yêu cầu xóa tài khoản sẽ được xử lý hoàn tất trong vòng tối đa 7 ngày.</p></div><h2>4. Tuyên bố độc lập học liệu</h2><p>TOEIC® là nhãn hiệu đã đăng ký của ETS. Ứng dụng là công cụ luyện tập cá nhân độc lập, không đại diện hay liên kết với ETS hoặc IIG Việt Nam.</p><p><a href="/">← Quay lại ứng dụng</a> · <a href="/privacy">Chính sách Quyền riêng tư</a> · <a href="/delete-account">Hướng dẫn Xóa tài khoản</a></p></body></html>`);
    return;
  }

  // =========================================================================
  // PHỤC VỤ CÁC FILE TĨNH (STATIC FILES) & SPA DEEP ROUTING
  // =========================================================================
  if (reqPath === '/' || reqPath === '') reqPath = '/index.html';

  // Do not expose private project files or user data through the static-file handler.
  if (isPrivateStaticPath(reqPath)) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=UTF-8' });
    res.end('404 Not Found');
    return;
  }

  const requestedRelativePath = reqPath.replace(/^\/+/, '');
  const resolveInsidePublicRoot = candidate => {
    const resolved = path.resolve(candidate);
    const relative = path.relative(PUBLIC_DIR, resolved);
    if (!relative || relative.startsWith('..') || path.isAbsolute(relative)) return null;
    try {
      const realPath = fs.realpathSync(resolved);
      const realRelative = path.relative(PUBLIC_DIR, realPath);
      return realRelative.startsWith('..') || path.isAbsolute(realRelative) ? null : realPath;
    } catch (e) {
      return resolved;
    }
  };

  let filePath = resolveInsidePublicRoot(path.resolve(PUBLIC_DIR, requestedRelativePath));
  const publicPath = resolveInsidePublicRoot(path.resolve(PUBLIC_DIR, 'public', requestedRelativePath));
  if (!filePath || !publicPath) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=UTF-8' });
    res.end('404 Not Found');
    return;
  }
  if (fs.existsSync(publicPath) && fs.statSync(publicPath).isFile()) {
    filePath = publicPath;
  }

  // Support nested SPA asset URLs while preserving the private-path deny rules above.
  if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
    const staticFolderMatch = reqPath.match(/\/(js|css|assets|data|public|vendor|audio)\/(.+)$/i);
    if (staticFolderMatch) {
      const candidatePath = resolveInsidePublicRoot(path.resolve(PUBLIC_DIR, staticFolderMatch[1], staticFolderMatch[2]));
      if (candidatePath && fs.existsSync(candidatePath) && fs.statSync(candidatePath).isFile()) {
        filePath = candidatePath;
      }
    } else {
      const baseName = path.basename(reqPath);
      if (['favicon.ico', 'manifest.json', 'icon-192.png', 'icon-512.png', 'app.ico', 'sw.js'].includes(baseName)) {
        const candidatePath = resolveInsidePublicRoot(path.resolve(PUBLIC_DIR, baseName));
        if (candidatePath && fs.existsSync(candidatePath) && fs.statSync(candidatePath).isFile()) {
          filePath = candidatePath;
        }
      }
    }
  }

  const finalRelativePath = path.relative(PUBLIC_DIR, filePath);
  if (finalRelativePath.startsWith('..') || path.isAbsolute(finalRelativePath) || isPrivateStaticPath('/' + finalRelativePath.replace(/\\/g, '/'))) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=UTF-8' });
    res.end('404 Not Found');
    return;
  }

  const reqExt = path.extname(reqPath).toLowerCase();
  const isStaticAssetReq = reqExt && reqExt !== '.html';

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      // Nếu là yêu cầu file tĩnh mà không tồn tại, trả về 404 (KHÔNG trả về index.html gây lỗi MIME / SyntaxError)
      if (isStaticAssetReq) {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=UTF-8' });
        res.end('404 Not Found');
        return;
      }

      // Ngược lại, đây là SPA route (như /vocabulary/contracts/study, /lo-trinh, etc.), trả về index.html
      filePath = path.join(PUBLIC_DIR, 'index.html');
      stats = fs.existsSync(filePath) ? fs.statSync(filePath) : null;
      if (!stats) {
        res.writeHead(404);
        res.end('404 Not Found');
        return;
      }
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    const isHtml = ext === '.html';
    const normalizedAssetPath = finalRelativePath.replace(/\\/g, '/');
    const isOptimizedMascotAsset = /(?:^|\/)assets\/mascot\/(?:may_avatar|may_reading|may_listening|may_guide|may_trophy|may_explorer)\.png$/i.test(normalizedAssetPath);
    const isIconOrManifest = filePath.includes('icon') || ext === '.ico' || filePath.includes('manifest.json');
    const isNoCache = isHtml || ext === '.js' || ext === '.json' || ext === '.css' || isIconOrManifest || isOptimizedMascotAsset;
    const cacheControlHeader = isNoCache ? 'no-cache, no-store, must-revalidate' : 'public, max-age=86400, stale-while-revalidate=604800';
    const rawClientId = isHtml ? (process.env.GOOGLE_CLIENT_ID || '').trim() : '';

    // ETag dựa trên mtime và size để hỗ trợ 304 Not Modified (siêu tiết kiệm băng thông)
    const etag = `W/"${stats.size}-${stats.mtimeMs.toString(36)}${rawClientId ? '-' + rawClientId.length : ''}"`;
    const clientEtag = req.headers['if-none-match'];

    // 1. Phản hồi 304 Not Modified ngay lập tức nếu client đã có bản mới nhất
    if ((clientEtag && clientEtag === etag) || req.headers['if-none-match'] === etag) {
      res.writeHead(304, {
        'ETag': etag,
        'Access-Control-Allow-Origin': '*',
        'Cache-Control': cacheControlHeader
      });
      res.end();
      return;
    }

    // 1b. Hỗ trợ HTTP 206 Partial Content cho Audio/Media (Bắt buộc cho iOS Safari & tua âm thanh mượt mà)
    const isMedia = ext === '.mp3' || ext === '.wav' || ext === '.ogg' || ext === '.mp4';
    const rangeHeader = req.headers.range;

    if (isMedia && rangeHeader) {
      const parts = rangeHeader.replace(/bytes=/, "").split("-");
      const start = parseInt(parts[0], 10);
      const end = parts[1] ? parseInt(parts[1], 10) : stats.size - 1;
      if (!isNaN(start) && start <= stats.size - 1) {
        const chunksize = (end - start) + 1;
        const fileStream = fs.createReadStream(filePath, { start, end });
        res.writeHead(206, {
          'Content-Range': `bytes ${start}-${end}/${stats.size}`,
          'Accept-Ranges': 'bytes',
          'Content-Length': chunksize,
          'Content-Type': contentType,
          'Access-Control-Allow-Origin': '*'
        });
        fileStream.pipe(res);
        return;
      }
    }

    // 2. Kiểm tra bộ đệm bộ nhớ (In-memory Cache)
    const acceptEncoding = (req.headers['accept-encoding'] || '').toLowerCase();
    const supportsGzip = acceptEncoding.includes('gzip');
    const compressable = /text|javascript|json|xml|svg/i.test(contentType);
    const cacheKey = `${filePath}:${stats.mtimeMs}:${supportsGzip && compressable ? 'gz' : 'raw'}:${rawClientId}`;

    if (staticAssetCache.has(cacheKey)) {
      const cached = staticAssetCache.get(cacheKey);
      const headers = {
        'Content-Type': contentType,
        'ETag': etag,
        'Accept-Ranges': 'bytes',
        'Access-Control-Allow-Origin': '*',
        'Service-Worker-Allowed': '/',
        'Cache-Control': cacheControlHeader
      };
      if (cached.isGzip) {
        headers['Content-Encoding'] = 'gzip';
      }
      res.writeHead(200, headers);
      res.end(cached.buffer);
      return;
    }

    fs.readFile(filePath, (readErr, content) => {
      if (readErr) {
        res.writeHead(500);
        res.end('500 Server Error');
        return;
      }

      let outContent = content;
      if (isHtml) {
        let htmlStr = content.toString('utf8');
        const injection = `<script>window.googleAuthClientId = ${JSON.stringify(rawClientId)};</script>`;
        htmlStr = htmlStr.replace('</head>', `${injection}\n</head>`);
        if (rawClientId) {
          htmlStr = htmlStr.replace('id="googleSignInSectionLogin" class="hidden"', 'id="googleSignInSectionLogin"');
          htmlStr = htmlStr.replace('id="googleSignInSectionRegister" class="hidden"', 'id="googleSignInSectionRegister"');
        }
        outContent = Buffer.from(htmlStr, 'utf8');
      }

      let isGzip = false;
      if (supportsGzip && compressable && outContent.length > 512) {
        try {
          outContent = zlib.gzipSync(outContent, { level: 6 });
          isGzip = true;
        } catch (gzErr) {
          isGzip = false;
        }
      }

      // Lưu vào in-memory cache nếu dung lượng < 5MB
      if (outContent.length < 5 * 1024 * 1024) {
        if (staticAssetCache.size > 100) {
          const firstKey = staticAssetCache.keys().next().value;
          staticAssetCache.delete(firstKey);
        }
        staticAssetCache.set(cacheKey, { buffer: outContent, isGzip });
      }

      const headers = {
        'Content-Type': contentType,
        'ETag': etag,
        'Accept-Ranges': 'bytes',
        'Access-Control-Allow-Origin': '*',
        'Service-Worker-Allowed': '/',
        'Cache-Control': cacheControlHeader
      };
      if (isGzip) {
        headers['Content-Encoding'] = 'gzip';
      }
      res.writeHead(200, headers);
      res.end(outContent);
    });
  });
}

const server = http.createServer(handleRequest);
setupPvPArenaWebSocket(server, {
  isOriginAllowed: isAllowedOrigin,
  resolveIdentity: request => {
    const userId = getAuthenticatedUserId(request);
    if (!userId) return null;
    const user = loadUsersDatabase().find(item => item.id === userId);
    if (!user) return null;
    const avatar = typeof user.avatar === 'string' && user.avatar.startsWith('/assets/')
      ? user.avatar
      : '/assets/mascot/soi_may_avt.png';
    return {
      userId: user.id,
      username: String(user.name || user.username || 'Chiến Binh TOEIC').slice(0, 48),
      avatar,
      friendCode: getOrCreateFriendCode(user)
    };
  }
});

if (require.main === module) {
  server.listen(PORT, () => {
  const localIp = getLocalIp();
  console.log(`=======================================================`);
  console.log(`💻 Truy cập Web Tôi Đi Đâu Đó trên Máy tính: http://localhost:${PORT}`);
  console.log(`📱 Truy cập trên Điện thoại / Thiết bị khác: http://${localIp}:${PORT}`);
  console.log(`🔒 Xác thực Thành viên & Phân quyền Tài khoản: BẮT BUỘC ĐĂNG NHẬP`);
  console.log(`⚡ Real-time Multi-Device Sync Engine: HOẠT ĐỘNG SẴN SÀNG`);
  console.log(`=======================================================`);

  // Cơ chế chống ngủ đông Render (Cold-Start Prevention Keep-Alive)
  const EXTERNAL_URL = process.env.RENDER_EXTERNAL_URL || process.env.APP_URL || (process.env.RENDER ? 'https://vient-u.onrender.com' : '');
  if (EXTERNAL_URL) {
    console.log(`⏱️ Kích hoạt Keep-Alive tự động chống spin-down cho Render: ${EXTERNAL_URL}`);
    setInterval(() => {
      try {
        const pingUrl = EXTERNAL_URL.replace(/\/$/, '') + '/health';
        const client = pingUrl.startsWith('https') ? https : http;
        client.get(pingUrl, (pRes) => {
          pRes.resume();
        }).on('error', () => {});
      } catch (e) {}
    }, 8 * 60 * 1000); // 8 phút một lần
  }
});
}

// =========================================================================
// HTTPS SERVER VỚI CHỨNG CHỈ SSL TÙY CHỈNH (LOCAL & MẠNG LAN)
// =========================================================================
const certPath = path.join(__dirname, 'certs', 'localhost-cert.pem');
const keyPath = path.join(__dirname, 'certs', 'localhost-key.pem');
const HTTPS_PORT = process.env.HTTPS_PORT || 3443;

if (require.main === module && fs.existsSync(certPath) && fs.existsSync(keyPath)) {
  try {
    const sslOptions = {
      key: fs.readFileSync(keyPath),
      cert: fs.readFileSync(certPath)
    };
    const httpsServer = https.createServer(sslOptions, handleRequest);
    httpsServer.on('error', (err) => {
      console.warn('Lỗi server HTTPS (có thể cổng đã bận):', err.message);
    });
    httpsServer.on('upgrade', (req, socket, head) => {
      server.emit('upgrade', req, socket, head);
    });
    httpsServer.listen(HTTPS_PORT, () => {
      const localIp = getLocalIp();
      console.log(`🔒 HTTPS (SSL Tùy Chỉnh) trên Máy tính: https://localhost:${HTTPS_PORT}`);
      console.log(`📱 HTTPS (SSL Tùy Chỉnh) trên Điện thoại: https://${localIp}:${HTTPS_PORT}`);
    });
  } catch (sslErr) {
    console.warn('Không thể khởi tạo server HTTPS:', sslErr.message);
  }
}

module.exports = {
  server,
  CORE_VI_LEXICON,
  handleDictionaryLookup,
  saveAndMergeSyncStore,
  loadSyncStore
};


