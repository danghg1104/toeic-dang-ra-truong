const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const https = require('https');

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

// HỆ THỐNG MÃ BẠN BÈ ĐỘC QUYỀN (FRIEND CODE SYSTEM)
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

function createAuthService({
  publicDir,
  profilesDir,
  sessionSchemaVersion,
  getCorsHeaders,
  parseJsonBody,
  pvpArenaServerInstance,
  sqliteStore
}) {
  // QUẢN LÝ PHIÊN (SQLite WAL SESSION STORE & SECURE HTTPONLY COOKIES)
  function createSession(userId, maxAgeMs = 30 * 24 * 3600 * 1000) {
    const token = crypto.randomBytes(32).toString('hex');
    const now = Date.now();
    sqliteStore.setSession(token, {
      userId,
      version: sessionSchemaVersion,
      createdAt: new Date(now).toISOString(),
      expiresAt: now + maxAgeMs
    });
    return token;
  }

  function getSession(token) {
    if (!token) return null;
    const session = sqliteStore.getSession(token);
    if (!session) return null;
    // Invalidate pre-fix sessions because the old public sessions file may have exposed bearer tokens.
    if (session.version !== sessionSchemaVersion) {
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
    sqliteStore.deleteSession(token);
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

  function loadUsersDatabase() {
    try {
      const users = sqliteStore.getAllUsers();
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
    } catch (err) {
      console.warn('Lỗi đọc database người dùng:', err.message);
    }
    return [];
  }

  function saveUsersDatabase(users) {
    try {
      sqliteStore.saveAllUsers(users);
    } catch (err) {
      console.error('Lỗi ghi database người dùng:', err.message);
    }
  }

  function getUserProfilePath(userId) {
    const safeId = String(userId || 'acc-guest').replace(/[^a-zA-Z0-9_-]/g, '_');
    return path.join(profilesDir, `${safeId}.json`);
  }

  // Di chuyển dữ liệu cũ cho chủ web khi đăng nhập (Zero Data Loss)
  function migrateOwnerDataIfEligible(user) {
    const ownerEmail = (process.env.OWNER_EMAIL || '').trim().toLowerCase();
    const userEmail = (user.email || '').trim().toLowerCase();
    if (!ownerEmail || !userEmail || userEmail !== ownerEmail) {
      return;
    }
    const existing = sqliteStore.getProfile(user.id);
    const shouldMigrate = !existing || !existing.learnedVocabItems || existing.learnedVocabItems.length === 0;

    if (shouldMigrate) {
      const candidateIds = ['acc-1792238705599-v6ol', 'acc-dang'];
      for (const cid of candidateIds) {
        const stored = sqliteStore.getProfile(cid);
        if (stored) {
          try {
            const raw = { ...stored, userId: user.id };
            sqliteStore.saveProfile(user.id, raw);
            console.log(`[Migration] Đã di chuyển an toàn hồ sơ cũ từ ${cid} sang tài khoản chủ web ${user.email} (${user.id})`);
            break;
          } catch (e) {
            console.error('[Migration] Lỗi di chuyển dữ liệu:', e.message);
          }
        }
        const legacyPath = path.join(profilesDir, `${cid}.json`);
        if (fs.existsSync(legacyPath)) {
          try {
            const raw = JSON.parse(fs.readFileSync(legacyPath, 'utf8'));
            raw.userId = user.id;
            sqliteStore.saveProfile(user.id, raw);
            console.log(`[Migration] Đã di chuyển an toàn hồ sơ cũ từ ${cid}.json sang tài khoản chủ web ${user.email} (${user.id})`);
            break;
          } catch (e) {
            console.error('[Migration] Lỗi di chuyển dữ liệu:', e.message);
          }
        }
      }
    }
  }

  function loadUserProfile(userId) {
    let profile = null;
    try {
      profile = sqliteStore.getProfile(userId);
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

      sqliteStore.saveProfile(userId, merged);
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

  function handleRoutes(req, res, reqPath) {
    if (reqPath === '/api/me' && req.method === 'GET') {
      const userId = getAuthenticatedUserId(req);

      if (!userId) {
        res.writeHead(200, {
          'Content-Type': 'application/json; charset=UTF-8',
          'Cache-Control': 'no-store, no-cache, must-revalidate, private',
          ...getCorsHeaders(req)
        });
        res.end(JSON.stringify({ success: false, authenticated: false, isGuest: true, user: null }));
        return true;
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
        res.end(JSON.stringify({ success: false, error: 'Tài khoản không tồn tại' }));
        return true;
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
      return true;
    }

    // 0a. Đăng Cáo Thị / Thông báo cập nhật toàn web (POST /api/announcements — chỉ Admin)
    if (reqPath === '/api/announcements' && req.method === 'POST') {
      const authUserId = getAuthenticatedUserId(req);
      if (!authUserId) {
        res.writeHead(401, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ ok: false, error: 'Vui lòng đăng nhập tài khoản Quản trị.' }));
        return true;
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
          return true;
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
            const annPath = path.join(publicDir, 'data', 'announcements.json');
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
      return true;
    }

    // 0b. Cấu hình xác thực công khai cho Frontend (GET /api/auth/config & GET /api/config)
    if ((reqPath === '/api/auth/config' || reqPath === '/api/config') && req.method === 'GET') {
      res.writeHead(200, {
        'Content-Type': 'application/json; charset=UTF-8',
        'Cache-Control': 'no-store, no-cache, must-revalidate',
        ...getCorsHeaders(req)
      });
      res.end(JSON.stringify({
        success: true,
        googleClientId: (process.env.GOOGLE_CLIENT_ID || '').trim()
      }));
      return true;
    }

    // 0b2. Danh sách tài khoản chuyển nhanh an toàn (GET /api/auth/users-list)
    if (reqPath === '/api/auth/users-list' && req.method === 'GET') {
      res.writeHead(200, {
        'Content-Type': 'application/json; charset=UTF-8',
        'Cache-Control': 'no-store, no-cache, must-revalidate',
        ...getCorsHeaders(req)
      });
      // Trả về JSON hợp lệ với danh sách rỗng để bảo vệ quyền riêng tư và triệt tiêu lỗi parse JSON
      res.end(JSON.stringify({
        success: true,
        users: []
      }));
      return true;
    }

    // 0c. Healthcheck trạng thái cấu hình Auth an toàn (GET /api/health/auth)
    if (reqPath === '/api/health/auth' && req.method === 'GET') {
      const rawId = (process.env.GOOGLE_CLIENT_ID || '').trim();
      res.writeHead(200, {
        'Content-Type': 'application/json; charset=UTF-8',
        'Cache-Control': 'no-store, no-cache, must-revalidate',
        ...getCorsHeaders(req)
      });
      res.end(JSON.stringify({
        googleClientIdConfigured: rawId.length > 0,
        length: rawId.length,
        endsWithGoogleusercontent: rawId.endsWith('.apps.googleusercontent.com')
      }));
      return true;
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
      return true;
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
      return true;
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
      return true;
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
      return true;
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
      return true;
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
        sqliteStore.deleteProfile(userId);
        // Xóa file profile cá nhân legacy nếu có
        const profilePath = getUserProfilePath(userId);
        if (fs.existsSync(profilePath)) {
          try { fs.unlinkSync(profilePath); } catch (e) {}
        }
        clearSessionCookie(res, req);
        res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
        return res.end(JSON.stringify({ success: true, message: 'Tài khoản và toàn bộ dữ liệu học tập đã được xóa vĩnh viễn.' }));
      });
      return true;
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
      return true;
    }

    // 1. Tải tiến độ học của người dùng (Bắt buộc xác thực phiên)
    if (reqPath === '/api/user/load-progress' && req.method === 'GET') {
      const userId = getAuthenticatedUserId(req);
      if (!userId) {
        res.writeHead(401, {
          'Content-Type': 'application/json; charset=UTF-8',
          'Cache-Control': 'no-store, no-cache, must-revalidate, private',
          ...getCorsHeaders(req)
        });
        res.end(JSON.stringify({ success: false, error: 'Chưa đăng nhập' }));
        return true;
      }

      const profile = loadUserProfile(userId);
      res.writeHead(200, {
        'Content-Type': 'application/json; charset=UTF-8',
        'Cache-Control': 'no-store, no-cache, must-revalidate, private',
        ...getCorsHeaders(req)
      });
      res.end(JSON.stringify({ success: true, data: profile }));
      return true;
    }

    // 2. Lưu tiến độ học của người dùng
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
        if (dataToSave.targetScore !== undefined || dataToSave.thptTargetScore !== undefined || dataToSave.examDate !== undefined || dataToSave.avatar !== undefined || dataToSave.avatarColor !== undefined || dataToSave.rankTier !== undefined) {
          try {
            const users = loadUsersDatabase();
            const user = users.find(u => u.id === userId);
            if (user) {
              if (dataToSave.targetScore !== undefined) user.targetScore = String(dataToSave.targetScore).trim();
              if (dataToSave.thptTargetScore !== undefined) user.thptTargetScore = String(dataToSave.thptTargetScore).trim();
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
      return true;
    }

    // 2a-2. Cập nhật thông tin hồ sơ & avatar người dùng (POST /api/user/profile)
    if (reqPath === '/api/user/profile' && req.method === 'POST') {
      const VALID_COMPLETED_NODE_RE = /^(?:s[1-6]_n[1-7]|t(?:[1-9]|10)_[a-z0-9_]{2,18})$/;
      const sanitizeCompletedNodes = arr => [...new Set(arr.filter(id => typeof id === 'string' && VALID_COMPLETED_NODE_RE.test(id)))].slice(0, 300);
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
          if (payload.thptTargetScore !== undefined) user.thptTargetScore = String(payload.thptTargetScore).trim();
          if (payload.thptExamDate !== undefined) user.thptExamDate = String(payload.thptExamDate).trim();
          if (payload.examDate !== undefined) user.examDate = String(payload.examDate).trim();
          if (Array.isArray(payload.completedNodes)) {
            user.completedNodes = sanitizeCompletedNodes(payload.completedNodes);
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
            profile.completedNodes = sanitizeCompletedNodes(payload.completedNodes);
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
      return true;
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
      return true;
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
      return true;
    }

    // 2d. Lấy danh sách bạn bè & trạng thái online thực tế (GET /api/user/friends)
    if (reqPath === '/api/user/friends' && req.method === 'GET') {
      const userId = getAuthenticatedUserId(req);
      if (!userId) {
        res.writeHead(401, { 'Content-Type': 'application/json; charset=UTF-8', ...getCorsHeaders(req) });
        res.end(JSON.stringify({ success: false, error: 'Chưa đăng nhập' }));
        return true;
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
      return true;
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
      return true;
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
      return true;
    }

    return false;
  }

  return {
    getSession,
    getAuthenticatedUserId,
    loadUsersDatabase,
    getOrCreateFriendCode,
    loadUserProfile,
    saveUserProfile,
    getVietnamDateString,
    calculateUserStreak,
    handleRoutes
  };
}

module.exports = {
  createAuthService
};
