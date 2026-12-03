const fs = require('fs');
const path = require('path');
const { DatabaseSync } = require('node:sqlite');

function normalizeUserKey(userId) {
  return String(userId || 'acc-guest').replace(/[^a-zA-Z0-9_-]/g, '_');
}

function runTx(db, fn) {
  db.exec('BEGIN IMMEDIATE');
  try {
    const res = fn();
    db.exec('COMMIT');
    return res;
  } catch (err) {
    try { db.exec('ROLLBACK'); } catch (e) {}
    throw err;
  }
}

function createSqliteStore({ dataDir, profilesDir, usersFile, sessionsFile }) {
  fs.mkdirSync(dataDir, { recursive: true });
  const dbPath = path.join(dataDir, 'study_studio.sqlite');
  const db = new DatabaseSync(dbPath);

  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA synchronous = NORMAL;
    PRAGMA busy_timeout = 5000;

    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      email TEXT,
      username TEXT,
      sort_order INTEGER NOT NULL,
      payload TEXT NOT NULL,
      updated_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS sessions (
      token TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      version INTEGER,
      expires_at INTEGER,
      payload TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS profiles (
      user_id TEXT PRIMARY KEY,
      payload TEXT NOT NULL,
      updated_at INTEGER NOT NULL
    );
  `);

  const stmtUsersCount = db.prepare('SELECT COUNT(*) AS cnt FROM users');
  const stmtUsersAll = db.prepare('SELECT payload FROM users ORDER BY sort_order ASC');
  const stmtUsersClear = db.prepare('DELETE FROM users');
  const stmtUsersUpsert = db.prepare(
    'INSERT OR REPLACE INTO users (id, email, username, sort_order, payload, updated_at) VALUES (?, ?, ?, ?, ?, ?)'
  );

  const stmtSessionsCount = db.prepare('SELECT COUNT(*) AS cnt FROM sessions');
  const stmtSessionGet = db.prepare('SELECT payload FROM sessions WHERE token = ?');
  const stmtSessionUpsert = db.prepare(
    'INSERT OR REPLACE INTO sessions (token, user_id, version, expires_at, payload) VALUES (?, ?, ?, ?, ?)'
  );
  const stmtSessionDelete = db.prepare('DELETE FROM sessions WHERE token = ?');

  const stmtProfilesCount = db.prepare('SELECT COUNT(*) AS cnt FROM profiles');
  const stmtProfileGet = db.prepare('SELECT payload FROM profiles WHERE user_id = ?');
  const stmtProfileUpsert = db.prepare(
    'INSERT OR REPLACE INTO profiles (user_id, payload, updated_at) VALUES (?, ?, ?)'
  );
  const stmtProfileDelete = db.prepare('DELETE FROM profiles WHERE user_id = ?');

  function migrateIfNeeded() {
    const now = Date.now();

    // 1. Migrate legacy users_database.json (keeping original file intact as backup)
    if (stmtUsersCount.get().cnt === 0 && usersFile && fs.existsSync(usersFile)) {
      try {
        const users = JSON.parse(fs.readFileSync(usersFile, 'utf8'));
        if (Array.isArray(users) && users.length > 0) {
          runTx(db, () => {
            users.forEach((u, idx) => {
              if (!u || !u.id) return;
              stmtUsersUpsert.run(
                String(u.id),
                String(u.email || '').toLowerCase(),
                String(u.username || '').toLowerCase(),
                idx,
                JSON.stringify(u),
                now
              );
            });
          });
        }
      } catch (err) {
        console.warn('[SQLite Migration] Warning migrating users:', err.message);
      }
    }

    // 2. Migrate legacy sessions_database.json
    if (stmtSessionsCount.get().cnt === 0 && sessionsFile && fs.existsSync(sessionsFile)) {
      try {
        const sessions = JSON.parse(fs.readFileSync(sessionsFile, 'utf8'));
        if (sessions && typeof sessions === 'object') {
          const entries = Object.entries(sessions);
          if (entries.length > 0) {
            runTx(db, () => {
              for (const [token, s] of entries) {
                if (!token || !s || !s.userId) continue;
                stmtSessionUpsert.run(
                  String(token),
                  String(s.userId),
                  Number.isFinite(Number(s.version)) ? Number(s.version) : null,
                  Number.isFinite(Number(s.expiresAt)) ? Number(s.expiresAt) : null,
                  JSON.stringify(s)
                );
              }
            });
          }
        }
      } catch (err) {
        console.warn('[SQLite Migration] Warning migrating sessions:', err.message);
      }
    }

    // 3. Migrate legacy data/profiles/*.json
    if (stmtProfilesCount.get().cnt === 0 && profilesDir && fs.existsSync(profilesDir)) {
      try {
        const files = fs.readdirSync(profilesDir).filter(f => f.endsWith('.json'));
        if (files.length > 0) {
          runTx(db, () => {
            for (const f of files) {
              try {
                const raw = fs.readFileSync(path.join(profilesDir, f), 'utf8');
                const parsed = JSON.parse(raw);
                const baseKey = path.basename(f, '.json');
                const key = normalizeUserKey(parsed?.userId || baseKey);
                stmtProfileUpsert.run(key, JSON.stringify(parsed), now);
              } catch (e) {}
            }
          });
        }
      } catch (err) {
        console.warn('[SQLite Migration] Warning migrating profiles:', err.message);
      }
    }
  }

  migrateIfNeeded();

  function getAllUsers() {
    const rows = stmtUsersAll.all();
    const list = [];
    for (const row of rows) {
      try {
        list.push(JSON.parse(row.payload));
      } catch (e) {}
    }
    return list;
  }

  function saveAllUsers(users) {
    const arr = Array.isArray(users) ? users : [];
    const now = Date.now();
    runTx(db, () => {
      stmtUsersClear.run();
      arr.forEach((u, idx) => {
        if (!u || !u.id) return;
        stmtUsersUpsert.run(
          String(u.id),
          String(u.email || '').toLowerCase(),
          String(u.username || '').toLowerCase(),
          idx,
          JSON.stringify(u),
          now
        );
      });
    });
  }

  function getSession(token) {
    if (!token) return null;
    const row = stmtSessionGet.get(String(token));
    if (!row) return null;
    try {
      return JSON.parse(row.payload);
    } catch (e) {
      return null;
    }
  }

  function setSession(token, sessionObj) {
    if (!token || !sessionObj) return;
    stmtSessionUpsert.run(
      String(token),
      String(sessionObj.userId || ''),
      Number.isFinite(Number(sessionObj.version)) ? Number(sessionObj.version) : null,
      Number.isFinite(Number(sessionObj.expiresAt)) ? Number(sessionObj.expiresAt) : null,
      JSON.stringify(sessionObj)
    );
  }

  function deleteSession(token) {
    if (!token) return;
    stmtSessionDelete.run(String(token));
  }

  function getProfile(userId) {
    const safeKey = normalizeUserKey(userId);
    const row = stmtProfileGet.get(safeKey) || (safeKey !== String(userId) ? stmtProfileGet.get(String(userId)) : null);
    if (!row) return null;
    try {
      return JSON.parse(row.payload);
    } catch (e) {
      return null;
    }
  }

  function saveProfile(userId, profileObj) {
    const safeKey = normalizeUserKey(userId);
    stmtProfileUpsert.run(safeKey, JSON.stringify(profileObj), Date.now());
  }

  function deleteProfile(userId) {
    const safeKey = normalizeUserKey(userId);
    stmtProfileDelete.run(safeKey);
    if (safeKey !== String(userId)) {
      stmtProfileDelete.run(String(userId));
    }
  }

  function getStats() {
    const modeRow = db.prepare('PRAGMA journal_mode').get();
    return {
      dbPath,
      journalMode: modeRow ? String(modeRow.journal_mode || '').toLowerCase() : '',
      usersCount: stmtUsersCount.get().cnt,
      sessionsCount: stmtSessionsCount.get().cnt,
      profilesCount: stmtProfilesCount.get().cnt
    };
  }

  function listBackups(customBackupDir) {
    const targetDir = customBackupDir ? path.resolve(customBackupDir) : path.join(dataDir, 'backups');
    if (!fs.existsSync(targetDir)) return [];
    return fs.readdirSync(targetDir, { withFileTypes: true })
      .filter((entry) => entry.isFile() && /^study_studio_.*\.sqlite$/i.test(entry.name))
      .map((entry) => {
        const fullPath = path.join(targetDir, entry.name);
        const st = fs.statSync(fullPath);
        return { name: entry.name, path: fullPath, size: st.size, mtimeMs: st.mtimeMs };
      })
      .sort((a, b) => (b.name > a.name ? 1 : b.name < a.name ? -1 : b.mtimeMs - a.mtimeMs));
  }

  function createBackup({ keep = 7, backupDir } = {}) {
    const targetDir = backupDir ? path.resolve(backupDir) : path.join(dataDir, 'backups');
    fs.mkdirSync(targetDir, { recursive: true });
    const d = new Date();
    const pad = (n, w = 2) => String(n).padStart(w, '0');
    const stamp = `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}_${pad(d.getHours())}${pad(d.getMinutes())}${pad(d.getSeconds())}_${pad(d.getMilliseconds(), 3)}`;
    let destPath = path.join(targetDir, `study_studio_${stamp}.sqlite`);
    let seq = 1;
    while (fs.existsSync(destPath)) {
      destPath = path.join(targetDir, `study_studio_${stamp}-${seq++}.sqlite`);
    }
    const escapedPath = destPath.replace(/'/g, "''");
    db.exec(`VACUUM INTO '${escapedPath}'`);

    const keepLimit = Math.max(1, Number(keep) || 7);
    const allBackups = listBackups(targetDir);
    let pruned = 0;
    for (let i = keepLimit; i < allBackups.length; i++) {
      try {
        fs.unlinkSync(allBackups[i].path);
        pruned++;
      } catch (e) {}
    }
    return {
      backupPath: destPath,
      totalBackups: Math.min(allBackups.length, keepLimit),
      pruned
    };
  }

  function close() {
    try {
      db.close();
    } catch (e) {}
  }

  return {
    getAllUsers,
    saveAllUsers,
    getSession,
    setSession,
    deleteSession,
    getProfile,
    saveProfile,
    deleteProfile,
    createBackup,
    listBackups,
    getStats,
    close
  };
}

module.exports = {
  createSqliteStore,
  normalizeUserKey
};
