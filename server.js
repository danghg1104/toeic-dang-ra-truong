// Milestone 4: PvP WebSocket Server & AI Explanation Engine
const { setupPvPArenaWebSocket, pvpArenaServerInstance } = require('./lib/pvp-arena-server');
const { explainMistake } = require('./lib/ai-explanation-engine');
const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');
const os = require('os');
const DictionaryPreprocess = require(path.join(__dirname, 'lib', 'dictionary', 'preprocess.js'));
const IPAHelper = require(path.join(__dirname, 'lib', 'dictionary', 'ipa-helper.js'));
const VocabAIService = require(path.join(__dirname, 'lib', 'vocab-ai-service.js'));
const YouTubeLyricsService = require(path.join(__dirname, 'lib', 'youtube-lyrics-service.js'));
const { createCefrMediaService } = require(path.join(__dirname, 'lib', 'cefr-media-service.js'));
const { createHskMediaService } = require(path.join(__dirname, 'lib', 'hsk-media-service.js'));
const { createStaticServer } = require(path.join(__dirname, 'lib', 'static-server.js'));
const { createAuthService } = require(path.join(__dirname, 'lib', 'auth-routes.js'));
const { createSyncService } = require(path.join(__dirname, 'lib', 'sync-routes.js'));
const { createDictionaryService } = require(path.join(__dirname, 'lib', 'dictionary-service.js'));
const { createAiService } = require(path.join(__dirname, 'lib', 'ai-routes.js'));
const { createSqliteStore } = require(path.join(__dirname, 'lib', 'sqlite-store.js'));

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
const SESSION_SCHEMA_VERSION = 2;
const PROFILES_DIR = path.join(DATA_DIR, 'profiles');
const USERS_FILE = path.join(DATA_DIR, 'users_database.json');
const SYNC_FILE = path.join(DATA_DIR, 'study_sync_store.json');
const SESSIONS_FILE = path.join(DATA_DIR, 'sessions_database.json');
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
if (!fs.existsSync(PROFILES_DIR)) fs.mkdirSync(PROFILES_DIR, { recursive: true });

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

const staticServer = createStaticServer({ publicDir: PUBLIC_DIR });
const { isAllowedOrigin, getCorsHeaders } = staticServer;

const cefrMediaService = createCefrMediaService({
  publicDir: PUBLIC_DIR,
  dataDir: DATA_DIR,
  getCorsHeaders: (req) => getCorsHeaders(req)
});

const hskMediaService = createHskMediaService({
  dataDir: DATA_DIR,
  getCorsHeaders: (req) => getCorsHeaders(req)
});

const sqliteStore = createSqliteStore({
  dataDir: DATA_DIR,
  profilesDir: PROFILES_DIR,
  usersFile: USERS_FILE,
  sessionsFile: SESSIONS_FILE
});

const authService = createAuthService({
  publicDir: PUBLIC_DIR,
  profilesDir: PROFILES_DIR,
  usersFile: USERS_FILE,
  sessionsFile: SESSIONS_FILE,
  sessionSchemaVersion: SESSION_SCHEMA_VERSION,
  getCorsHeaders,
  parseJsonBody,
  pvpArenaServerInstance,
  sqliteStore
});

const syncService = createSyncService({
  syncFile: SYNC_FILE,
  getCorsHeaders,
  parseJsonBody,
  getAuthenticatedUserId: authService.getAuthenticatedUserId,
  loadUserProfile: authService.loadUserProfile,
  saveUserProfile: authService.saveUserProfile,
  getVietnamDateString: authService.getVietnamDateString,
  calculateUserStreak: authService.calculateUserStreak
});

const dictionaryService = createDictionaryService({
  dataDir: DATA_DIR,
  getCorsHeaders,
  parseJsonBody,
  DictionaryPreprocess,
  IPAHelper
});

const aiService = createAiService({
  getCorsHeaders,
  parseJsonBody,
  getSession: authService.getSession,
  explainMistake,
  VocabAIService,
  YouTubeLyricsService
});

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

  // Feature routes delegated to modular lib/* services
  if (dictionaryService.handleRoutes(req, res, reqPath, queryParams)) return;
  if (aiService.handleRoutes(req, res, reqPath, queryParams)) return;
  if (authService.handleRoutes(req, res, reqPath)) return;
  if (syncService.handleRoutes(req, res, reqPath)) return;

  // Internal CEFR & HSK listening packs + cached media streams
  if (cefrMediaService.handleCefrMediaRequest(req, res, reqPath)) return;
  if (hskMediaService.handleHskMediaRequest(req, res, reqPath)) return;

  // Static files, privacy pages & SPA fallback -> lib/static-server.js
  staticServer.serveStatic(req, res, reqPath);
}

const server = http.createServer(handleRequest);
setupPvPArenaWebSocket(server, {
  isOriginAllowed: isAllowedOrigin,
  resolveIdentity: request => {
    const userId = authService.getAuthenticatedUserId(request);
    if (!userId) return null;
    const user = authService.loadUsersDatabase().find(item => item.id === userId);
    if (!user) return null;
    const avatar = typeof user.avatar === 'string' && user.avatar.startsWith('/assets/')
      ? user.avatar
      : '/assets/mascot/soi_may_avt.png';
    return {
      userId: user.id,
      username: String(user.name || user.username || 'Chiến Binh TOEIC').slice(0, 48),
      avatar,
      friendCode: authService.getOrCreateFriendCode(user)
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

    // Tự động sao lưu SQLite xoay vòng (VACUUM INTO, giữ tối đa 7 bản gần nhất)
    const ensureRotatingBackup = () => {
      try {
        const existing = sqliteStore.listBackups();
        const latestMs = existing[0] ? existing[0].mtimeMs : 0;
        if (!latestMs || (Date.now() - latestMs) >= 12 * 60 * 60 * 1000) {
          const res = sqliteStore.createBackup({ keep: 7 });
          console.log(`💾 SQLite auto-backup OK: ${path.basename(res.backupPath)} (keeping ${res.totalBackups}/7)`);
        }
      } catch (bkErr) {
        console.warn('⚠️ SQLite auto-backup warning:', bkErr.message);
      }
    };
    ensureRotatingBackup();
    const backupTimer = setInterval(ensureRotatingBackup, 24 * 60 * 60 * 1000);
    if (typeof backupTimer.unref === 'function') backupTimer.unref();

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

// HTTPS SERVER VỚI CHỨNG CHỈ SSL TÙY CHỈNH (LOCAL & MẠNG LAN)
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
  sqliteStore,
  CORE_VI_LEXICON: dictionaryService.CORE_VI_LEXICON,
  handleDictionaryLookup: dictionaryService.handleDictionaryLookup,
  saveAndMergeSyncStore: syncService.saveAndMergeSyncStore,
  loadSyncStore: syncService.loadSyncStore
};
