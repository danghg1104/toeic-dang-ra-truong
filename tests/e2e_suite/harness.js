'use strict';

const http = require('http');
const net = require('net');
const path = require('path');
const fs = require('fs');
const os = require('os');
const { spawn } = require('child_process');

const PROJECT_ROOT = path.resolve(__dirname, '..', '..');

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function getFreePort() {
  return new Promise((resolve, reject) => {
    const s = net.createServer();
    s.once('error', reject);
    s.listen(0, '127.0.0.1', () => {
      const port = s.address().port;
      s.close(() => resolve(port));
    });
  });
}

function httpRequest(port, urlPath, options = {}) {
  return new Promise((resolve, reject) => {
    const method = options.method || 'GET';
    const headers = options.headers || {};
    let bodyBuf = null;

    if (options.body !== undefined && options.body !== null) {
      if (typeof options.body === 'string' || Buffer.isBuffer(options.body)) {
        bodyBuf = Buffer.from(options.body);
      } else {
        bodyBuf = Buffer.from(JSON.stringify(options.body));
        if (!headers['Content-Type']) {
          headers['Content-Type'] = 'application/json';
        }
      }
      headers['Content-Length'] = bodyBuf.length;
    }

    const req = http.request({
      hostname: '127.0.0.1',
      port,
      path: urlPath,
      method,
      headers
    }, res => {
      const chunks = [];
      res.on('data', c => chunks.push(c));
      res.on('end', () => {
        const raw = Buffer.concat(chunks);
        const text = raw.toString('utf8');
        let json = null;
        try {
          json = JSON.parse(text);
        } catch (_) {}
        resolve({
          status: res.statusCode,
          headers: res.headers,
          body: text,
          buffer: raw,
          json
        });
      });
    });

    req.on('error', reject);
    if (bodyBuf) req.write(bodyBuf);
    req.end();
  });
}

let activeServerContext = null;

async function checkPortHealth(port) {
  try {
    const res = await httpRequest(port, '/health');
    return res.status === 200;
  } catch (_) {
    return false;
  }
}

async function findOrStartServer() {
  if (activeServerContext) {
    return activeServerContext;
  }

  // Always spawn an ephemeral test server instance on an isolated free port
  const freePort = await getFreePort();
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'toeic-e2e-'));
  fs.mkdirSync(path.join(tempDir, 'profiles'), { recursive: true });
  fs.writeFileSync(path.join(tempDir, 'users_database.json'), '[]');
  fs.writeFileSync(path.join(tempDir, 'sessions_database.json'), '{}');
  fs.writeFileSync(path.join(tempDir, 'study_sync_store.json'), '{}');

  const serverProcess = spawn(process.execPath, [path.join(PROJECT_ROOT, 'server.js')], {
    cwd: PROJECT_ROOT,
    env: {
      ...process.env,
      PORT: String(freePort),
      HTTPS_PORT: '0',
      DATA_DIR: tempDir,
      NODE_ENV: 'test'
    },
    stdio: ['ignore', 'pipe', 'pipe']
  });

  let serverOutput = '';
  serverProcess.stdout.on('data', c => serverOutput += c.toString());
  serverProcess.stderr.on('data', c => serverOutput += c.toString());

  let healthy = false;
  for (let i = 0; i < 80; i++) {
    if (await checkPortHealth(freePort)) {
      healthy = true;
      break;
    }
    await delay(100);
  }

  if (!healthy) {
    serverProcess.kill('SIGKILL');
    throw new Error('Ephemeral test server failed to start on port ' + freePort + ':\n' + serverOutput.slice(-1500));
  }

  activeServerContext = {
    port: freePort,
    isSpawned: true,
    process: serverProcess,
    baseUrl: `http://127.0.0.1:${freePort}`,
    cleanup: async () => {
      if (serverProcess && !serverProcess.killed) {
        serverProcess.kill('SIGTERM');
        await delay(300);
        if (!serverProcess.killed) serverProcess.kill('SIGKILL');
      }
      try {
        fs.rmSync(tempDir, { recursive: true, force: true });
      } catch (_) {}
    }
  };

  return activeServerContext;
}

class TestReporter {
  constructor(tierName) {
    this.tierName = tierName;
    this.tests = [];
    this.passed = 0;
    this.failed = 0;
    this.startTime = Date.now();
  }

  recordPass(name, duration) {
    this.passed++;
    this.tests.push({ name, status: 'PASS', duration });
    console.log(`  \x1b[32m✔\x1b[0m [PASS] ${name} \x1b[90m(${duration}ms)\x1b[0m`);
  }

  recordFail(name, error, duration) {
    this.failed++;
    this.tests.push({ name, status: 'FAIL', duration, error });
    console.log(`  \x1b[31m✖\x1b[0m [FAIL] ${name} \x1b[90m(${duration}ms)\x1b[0m`);
    console.error(`      \x1b[31m${error.message || error}\x1b[0m`);
    if (error.stack) {
      const lines = error.stack.split('\n').slice(1, 4).map(l => '      \x1b[90m' + l.trim() + '\x1b[0m').join('\n');
      console.error(lines);
    }
  }

  summary() {
    const elapsed = Date.now() - this.startTime;
    return {
      tier: this.tierName,
      total: this.tests.length,
      passed: this.passed,
      failed: this.failed,
      durationMs: elapsed
    };
  }
}

async function stopServer() {
  if (activeServerContext) {
    await activeServerContext.cleanup();
    activeServerContext = null;
  }
}

module.exports = {
  PROJECT_ROOT,
  delay,
  getFreePort,
  httpRequest,
  findOrStartServer,
  stopServer,
  TestReporter
};
