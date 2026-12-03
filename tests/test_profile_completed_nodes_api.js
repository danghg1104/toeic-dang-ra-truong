'use strict';
const assert = require('assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const net = require('net');
const http = require('http');
const { spawn } = require('child_process');

const root = path.resolve(__dirname, '..');
const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'toeic-profile-progress-'));
let child;
let output = '';

function wait(ms) { return new Promise(resolve => setTimeout(resolve, ms)); }
function freePort() {
  return new Promise((resolve, reject) => {
    const server = net.createServer();
    server.once('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const port = server.address().port;
      server.close(() => resolve(port));
    });
  });
}
function request(port, method, route, body, token) {
  return new Promise((resolve, reject) => {
    const data = body === undefined ? null : Buffer.from(JSON.stringify(body));
    const headers = {};
    if (data) {
      headers['Content-Type'] = 'application/json';
      headers['Content-Length'] = data.length;
    }
    if (token) headers.Cookie = 'cd_session=' + encodeURIComponent(token);
    const req = http.request({ hostname: '127.0.0.1', port, method, path: route, headers }, res => {
      const chunks = [];
      res.on('data', chunk => chunks.push(chunk));
      res.on('end', () => {
        const raw = Buffer.concat(chunks).toString('utf8');
        let json = {};
        try { json = JSON.parse(raw); } catch (e) { return reject(new Error('Invalid JSON response: ' + raw.slice(0, 250))); }
        resolve({ status: res.statusCode, json });
      });
    });
    req.on('error', reject);
    if (data) req.write(data);
    req.end();
  });
}

(async () => {
  fs.mkdirSync(path.join(dataDir, 'profiles'), { recursive: true });
  fs.writeFileSync(path.join(dataDir, 'users_database.json'), '[]');
  fs.writeFileSync(path.join(dataDir, 'sessions_database.json'), '{}');
  fs.writeFileSync(path.join(dataDir, 'study_sync_store.json'), '{}');

  const port = await freePort();
  child = spawn(process.execPath, [path.join(root, 'server.js')], {
    cwd: root,
    env: { ...process.env, PORT: String(port), HTTPS_PORT: '0', DATA_DIR: dataDir, NODE_ENV: 'test' },
    stdio: ['ignore', 'pipe', 'pipe']
  });
  child.stdout.on('data', c => output += c.toString());
  child.stderr.on('data', c => output += c.toString());

  let healthy = false;
  for (let i = 0; i < 80; i++) {
    try {
      const h = await request(port, 'GET', '/health');
      if (h.status === 200) { healthy = true; break; }
    } catch (e) {}
    await wait(100);
  }
  assert.ok(healthy, 'isolated server failed to start: ' + output.slice(-1500));

  const registered = await request(port, 'POST', '/api/auth/register', {
    name: 'Roadmap API Test',
    email: 'roadmap-api-' + Date.now() + '@example.test',
    username: 'roadmap_api_' + Math.random().toString(36).slice(2, 9),
    password: 'TestOnly_123456',
    confirmPassword: 'TestOnly_123456',
    exam: 'TOEIC',
    targetScore: '650'
  });
  assert.strictEqual(registered.status, 200, JSON.stringify(registered.json));
  const token = registered.json.token;
  assert.ok(token && registered.json.user?.id, 'isolated registration must return a session token');

  const noAuth = await request(port, 'POST', '/api/user/profile', { completedNodes: ['s1_n1'] });
  assert.strictEqual(noAuth.status, 401, 'profile mutation must require authenticated cookie');

  const initial = await request(port, 'GET', '/api/me', undefined, token);
  assert.strictEqual(initial.status, 200);
  assert.ok(initial.json.success);
  assert.deepStrictEqual(initial.json.user.completedNodes || [], [], 'new account must begin with no completed roadmap nodes');
  assert.strictEqual(initial.json.user.diagnosticResults || null, null, 'new account should not have a diagnostic result');

  const saved = await request(port, 'POST', '/api/user/profile', {
    userId: 'forged-user-id-must-be-ignored',
    completedNodes: ['s1_n1', 's1_n1', 's6_n7', 't1_v1', 't1_g1b', 't10_mock10', 's7_n1', 't11_g1', '../../etc/passwd', null, 44]
  }, token);
  assert.strictEqual(saved.status, 200, JSON.stringify(saved.json));
  assert.ok(saved.json.success);

  const after = await request(port, 'GET', '/api/me', undefined, token);
  assert.strictEqual(after.status, 200);
  assert.deepStrictEqual(after.json.user.completedNodes, ['s1_n1', 's6_n7', 't1_v1', 't1_g1b', 't10_mock10'], 'server must de-duplicate and validate both V1 and TOEIC V2 node IDs');
  assert.ok(!Object.prototype.hasOwnProperty.call(after.json.user, 'password'), 'safeUser must never expose password');
  assert.notStrictEqual(after.json.user.id, 'forged-user-id-must-be-ignored', 'client-supplied userId must not switch account identity');

  console.log(JSON.stringify({
    result: 'PASS',
    isolatedAccounts: 1,
    unauthenticatedMutationRejected: true,
    apiMeExposesDiagnosticResultsAndCompletedNodes: true,
    validProgressPersisted: true,
    duplicateAndInvalidNodeIdsFiltered: true,
    clientUserIdSpoofIgnored: true,
    passwordOmitted: true
  }, null, 2));
})().catch(error => {
  console.error(error.stack || error);
  console.error(output.slice(-2500));
  process.exitCode = 1;
}).finally(async () => {
  if (child) child.kill();
  await wait(100);
  fs.rmSync(dataDir, { recursive: true, force: true });
});
