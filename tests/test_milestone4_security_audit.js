/**
 * Comprehensive Automated Verification Suite for Milestone 4
 * Security Hardening & Functional Audit
 *
 * Covers:
 *  - Task 1: Fix Critical Password Reset Vulnerability (auth required / current password check / no hash leaks)
 *  - Task 2: Database Sanitization & .gitignore validation
 *  - Task 3: AI Endpoint Security (Rate Limiting HTTP 429 & Auth Validation HTTP 401)
 *  - Task 4: Complete Functional Route & Health Check Audit
 */

'use strict';

const assert = require('assert');
const fs = require('fs');
const http = require('http');
const path = require('path');
const net = require('net');
const { spawn } = require('child_process');

const PROJECT_ROOT = path.resolve(__dirname, '..');
const SERVER_SCRIPT = path.join(PROJECT_ROOT, 'server.js');

function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function getFreePort() {
    return new Promise((resolve, reject) => {
        const srv = net.createServer();
        srv.once('error', reject);
        srv.listen(0, '127.0.0.1', () => {
            const port = srv.address().port;
            srv.close(() => resolve(port));
        });
    });
}

function sendRequest({ port, path: reqPath, method = 'GET', headers = {}, body = null }) {
    return new Promise((resolve, reject) => {
        const postData = typeof body === 'object' && body !== null ? JSON.stringify(body) : (body || '');
        const reqHeaders = { ...headers };
        if (postData && !reqHeaders['Content-Type']) {
            reqHeaders['Content-Type'] = 'application/json';
        }
        if (postData) {
            reqHeaders['Content-Length'] = Buffer.byteLength(postData);
        }

        const req = http.request({
            hostname: '127.0.0.1',
            port,
            path: reqPath,
            method,
            headers: reqHeaders
        }, res => {
            let resBody = '';
            res.on('data', chunk => resBody += chunk);
            res.on('end', () => {
                let parsed = null;
                try {
                    parsed = JSON.parse(resBody);
                } catch (e) {
                    parsed = resBody;
                }
                resolve({
                    status: res.statusCode,
                    headers: res.headers,
                    data: parsed,
                    raw: resBody
                });
            });
        });

        req.on('error', reject);
        if (postData) req.write(postData);
        req.end();
    });
}

async function runTestSuite() {
    console.log('================================================================');
    console.log('  MILESTONE 4: SECURITY HARDENING & FUNCTIONAL AUDIT VERIFICATION');
    console.log('================================================================\n');

    let totalTests = 0;
    let passedTests = 0;
    const failures = [];

    async function test(name, fn) {
        totalTests++;
        try {
            await fn();
            passedTests++;
            console.log(`  ✅ [PASS] ${name}`);
        } catch (err) {
            failures.push({ name, error: err.message, stack: err.stack });
            console.error(`  ❌ [FAIL] ${name}: ${err.message}`);
        }
    }

    // =========================================================================
    // SECTION 1: DATABASE SANITIZATION & .GITIGNORE AUDIT
    // =========================================================================
    console.log('--- 1. Testing Database Sanitization & .gitignore ---');

    await test('1.1 sessions_database.json is valid, well-formed JSON', async () => {
        const dbPath = path.join(PROJECT_ROOT, 'data', 'sessions_database.json');
        assert(fs.existsSync(dbPath), 'data/sessions_database.json must exist');
        const content = fs.readFileSync(dbPath, 'utf8');
        const db = JSON.parse(content);
        assert(typeof db === 'object' && db !== null, 'sessions_database must parse as an object');
    });

    await test('1.2 sessions_database.json contains 0 exposed static or test tokens', async () => {
        const dbPath = path.join(PROJECT_ROOT, 'data', 'sessions_database.json');
        const db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));

        assert(!db['test_session_token_12345'], 'Exposed token test_session_token_12345 must be removed');
        assert(!db['session-huynh-dang-test-token'], 'Exposed token session-huynh-dang-test-token must be removed');
        assert(!db['test_auth_session_1792766460904'], 'Exposed token test_auth_session_1792766460904 must be removed');

        const badKeys = Object.keys(db).filter(k => k.includes('test_session') || k.includes('huynh-dang-test'));
        assert.strictEqual(badKeys.length, 0, `Found leaked test tokens: ${badKeys.join(', ')}`);
    });

    await test('1.3 sessions_database.json corrupted [object Object] timestamp is resolved', async () => {
        const dbPath = path.join(PROJECT_ROOT, 'data', 'sessions_database.json');
        const db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));

        for (const [token, sess] of Object.entries(db)) {
            assert(typeof sess.expiresAt === 'number', `Token ${token} has non-numeric expiresAt: ${sess.expiresAt}`);
            assert(!isNaN(sess.expiresAt), `Token ${token} has NaN expiresAt`);
            assert(!String(sess.expiresAt).includes('[object Object]'), `Corrupted [object Object] found in ${token}`);
        }
    });

    await test('1.4 .gitignore ignores sensitive databases, credentials and state files', async () => {
        const gitignorePath = path.join(PROJECT_ROOT, '.gitignore');
        assert(fs.existsSync(gitignorePath), '.gitignore must exist');
        const content = fs.readFileSync(gitignorePath, 'utf8');

        assert(content.includes('data/sessions_database.json'), '.gitignore must ignore data/sessions_database.json');
        assert(content.includes('data/users_database.json'), '.gitignore must ignore data/users_database.json');
        assert(content.includes('data/profiles/'), '.gitignore must ignore data/profiles/');
        assert(content.includes('*.pem') || content.includes('data/credentials/'), '.gitignore must ignore credentials');
    });

    // =========================================================================
    // START SERVER FOR HTTP & ROUTE AUDIT
    // =========================================================================
    console.log('\n--- Starting Live Server Instance on Dynamic Port ---');
    const port = await getFreePort();
    const serverProcess = spawn('node', [SERVER_SCRIPT], {
        cwd: PROJECT_ROOT,
        env: {
            ...process.env,
            PORT: String(port),
            AI_RATE_LIMIT: '10' // Strict rate limit of 10 for testing rate limiter trigger
        }
    });

    let serverStderr = '';
    serverProcess.stderr.on('data', chunk => { serverStderr += chunk.toString(); });

    // Wait for server ready
    let ready = false;
    for (let i = 0; i < 60; i++) {
        try {
            const h = await sendRequest({ port, path: '/health', method: 'GET' });
            if (h.status === 200 && h.data && h.data.status === 'ok') {
                ready = true;
                break;
            }
        } catch (e) {}
        await delay(100);
    }
    assert(ready, `Server failed to start on port ${port}. Stderr: ${serverStderr}`);
    console.log(`Server started successfully on http://127.0.0.1:${port}\n`);

    try {
        // =========================================================================
        // SECTION 2: AUTH & PASSWORD RESET VULNERABILITY REMEDIATION
        // =========================================================================
        console.log('--- 2. Testing Password Reset Vulnerability Remediation ---');

        // Create a dedicated test account
        const testUserEmail = `audit_test_${Date.now()}@example.com`;
        const testUserPassword = 'initialPassword123';
        const regRes = await sendRequest({
            port,
            path: '/api/auth/register',
            method: 'POST',
            body: {
                name: 'Audit Security Tester',
                email: testUserEmail,
                password: testUserPassword,
                confirmPassword: testUserPassword
            }
        });
        assert.strictEqual(regRes.status, 200, `Registration failed: ${JSON.stringify(regRes.data)}`);
        assert.strictEqual(regRes.data.success, true);
        const testUserToken = regRes.data.token;
        assert(testUserToken, 'Registration must return session token');

        await test('2.1 Arbitrary unauthenticated password reset without credentials is REJECTED (HTTP 401)', async () => {
            const res = await sendRequest({
                port,
                path: '/api/auth/reset-password',
                method: 'POST',
                body: {
                    email: testUserEmail,
                    newPassword: 'HackedPassword999!'
                }
            });
            assert.strictEqual(res.status, 401, `Expected HTTP 401 Unauthorized, got ${res.status}`);
            assert.strictEqual(res.data.success, false);
            assert(res.data.error.includes('xác thực') || res.data.error.includes('mật khẩu'));
        });

        await test('2.2 Unauthenticated password reset with WRONG currentPassword is REJECTED (HTTP 401)', async () => {
            const res = await sendRequest({
                port,
                path: '/api/auth/reset-password',
                method: 'POST',
                body: {
                    email: testUserEmail,
                    currentPassword: 'WrongPasswordGuess!',
                    newPassword: 'HackedPassword999!'
                }
            });
            assert.strictEqual(res.status, 401, `Expected HTTP 401, got ${res.status}`);
            assert.strictEqual(res.data.success, false);
            assert(res.data.error.includes('Mật khẩu hiện tại không chính xác'));
        });

        await test('2.3 Password reset with invalid newPassword (< 6 chars) is REJECTED (HTTP 400)', async () => {
            const res = await sendRequest({
                port,
                path: '/api/auth/reset-password',
                method: 'POST',
                body: {
                    email: testUserEmail,
                    currentPassword: testUserPassword,
                    newPassword: '123'
                }
            });
            assert.strictEqual(res.status, 400, `Expected HTTP 400, got ${res.status}`);
            assert.strictEqual(res.data.success, false);
            assert(res.data.error.includes('6 ký tự'));
        });

        await test('2.4 Unauthenticated password reset with CORRECT currentPassword SUCCEEDS (HTTP 200)', async () => {
            const updatedPassword = 'NewValidSecurePassword456!';
            const res = await sendRequest({
                port,
                path: '/api/auth/reset-password',
                method: 'POST',
                body: {
                    email: testUserEmail,
                    currentPassword: testUserPassword,
                    newPassword: updatedPassword
                }
            });
            if (res.status !== 200) {
                throw new Error(`Expected HTTP 200, got ${res.status}: ${JSON.stringify(res.data)}`);
            }
            assert.strictEqual(res.data.success, true);

            // Verify login with new password succeeds
            const loginRes = await sendRequest({
                port,
                path: '/api/auth/login',
                method: 'POST',
                body: {
                    email: testUserEmail,
                    password: updatedPassword
                }
            });
            assert.strictEqual(loginRes.status, 200);
            assert.strictEqual(loginRes.data.success, true);
        });

        await test('2.5 Authenticated password reset via active session token SUCCEEDS (HTTP 200)', async () => {
            const latestPassword = 'SessionUpdatedPassword789!';
            const res = await sendRequest({
                port,
                path: '/api/auth/reset-password',
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${testUserToken}`
                },
                body: {
                    newPassword: latestPassword
                }
            });
            if (res.status !== 200) {
                throw new Error(`Expected HTTP 200, got ${res.status}: ${JSON.stringify(res.data)}`);
            }
            assert.strictEqual(res.data.success, true);

            // Verify login with latest password
            const loginRes = await sendRequest({
                port,
                path: '/api/auth/login',
                method: 'POST',
                body: {
                    email: testUserEmail,
                    password: latestPassword
                }
            });
            assert.strictEqual(loginRes.status, 200);
            assert.strictEqual(loginRes.data.success, true);
        });

        await test('2.6 Responses NEVER leak password hashes or internal database state', async () => {
            const res = await sendRequest({
                port,
                path: '/api/auth/reset-password',
                method: 'POST',
                body: {
                    email: 'nonexistent_account_audit@example.com',
                    currentPassword: 'any',
                    newPassword: 'ValidPassword123'
                }
            });
            const bodyStr = JSON.stringify(res.data);
            assert(!bodyStr.includes('scrypt'), 'Error response must not mention scrypt');
            assert(!bodyStr.includes('salt'), 'Error response must not leak salt');
            assert(!bodyStr.includes('users_database'), 'Error response must not mention users_database');
        });

        // =========================================================================
        // SECTION 3: AI ENDPOINT SECURITY & RATE LIMITING
        // =========================================================================
        console.log('\n--- 3. Testing AI Endpoints Protection & Rate Limiting ---');

        await test('3.1 AI endpoint /api/ai/explain-mistake with invalid Bearer token is REJECTED (HTTP 401)', async () => {
            const res = await sendRequest({
                port,
                path: '/api/ai/explain-mistake',
                method: 'POST',
                headers: {
                    'Authorization': 'Bearer fake_invalid_bearer_token_12345'
                },
                body: {
                    question: 'Valid question',
                    userAnswer: 'A',
                    correctAnswer: 'B'
                }
            });
            assert.strictEqual(res.status, 401, `Expected HTTP 401, got ${res.status}`);
            assert.strictEqual(res.data.success, false);
            assert(res.data.error.includes('không hợp lệ') || res.data.error.includes('hết hạn'));
        });

        await test('3.2 AI endpoint /api/ai/ask-tutor with invalid Bearer token is REJECTED (HTTP 401)', async () => {
            const res = await sendRequest({
                port,
                path: '/api/ai/ask-tutor',
                method: 'POST',
                headers: {
                    'Authorization': 'Bearer fake_invalid_bearer_token_12345'
                },
                body: {
                    question: 'Tutor help question'
                }
            });
            assert.strictEqual(res.status, 401, `Expected HTTP 401, got ${res.status}`);
            assert.strictEqual(res.data.success, false);
        });

        await test('3.3 AI endpoint rate limiting triggers HTTP 429 when threshold exceeded', async () => {
            // Configured AI_RATE_LIMIT=10 above. Send 12 requests.
            let throttled = false;
            let retryAfterHeader = null;

            for (let i = 0; i < 15; i++) {
                const res = await sendRequest({
                    port,
                    path: '/api/ai/explain-mistake',
                    method: 'POST',
                    body: {
                        question: `Rate limit check question #${i}`,
                        userAnswer: 'A',
                        correctAnswer: 'B',
                        part: 5,
                        trapCategory: 'TRAP-01'
                    }
                });
                if (res.status === 429) {
                    throttled = true;
                    retryAfterHeader = res.headers['retry-after'];
                    assert.strictEqual(res.data.success, false);
                    assert(res.data.error.includes('giới hạn') || res.data.error.includes('quá'));
                    break;
                }
            }

            assert(throttled, 'Expected at least one request to receive HTTP 429 Too Many Requests');
            assert(retryAfterHeader, 'HTTP 429 response must include Retry-After header');
        });

        // =========================================================================
        // SECTION 4: FULL FUNCTIONAL ROUTE AUDIT
        // =========================================================================
        console.log('\n--- 4. Conducting Full Functional Route Audit (Zero Crashes) ---');

        await test('4.1 Health Check / System Status routes operate reliably', async () => {
            const health = await sendRequest({ port, path: '/health', method: 'GET' });
            assert.strictEqual(health.status, 200);
            assert.strictEqual(health.data.status, 'ok');

            const ping = await sendRequest({ port, path: '/api/ping', method: 'GET' });
            assert.strictEqual(ping.status, 200);
            assert.strictEqual(ping.data.status, 'ok');

            const netInfo = await sendRequest({ port, path: '/api/network-info', method: 'GET' });
            assert.strictEqual(netInfo.status, 200);
            assert(netInfo.data.ip || netInfo.data.localUrl, 'Network info must return localUrl/ip');
        });

        await test('4.2 Auth status routes operate reliably', async () => {
            const authConfig = await sendRequest({ port, path: '/api/auth/config', method: 'GET' });
            assert.strictEqual(authConfig.status, 200);
            assert.strictEqual(authConfig.data.success, true);

            const authHealth = await sendRequest({ port, path: '/api/health/auth', method: 'GET' });
            assert.strictEqual(authHealth.status, 200);
            assert(authHealth.data.hasOwnProperty('googleClientIdConfigured'), 'Auth health must return googleClientIdConfigured');

            const meUnauth = await sendRequest({ port, path: '/api/me', method: 'GET' });
            assert.strictEqual(meUnauth.status, 200);
            assert.strictEqual(meUnauth.data.authenticated, false);

            const meAuth = await sendRequest({
                port,
                path: '/api/me',
                method: 'GET',
                headers: { 'Authorization': `Bearer ${testUserToken}` }
            });
            assert.strictEqual(meAuth.status, 200);
            assert.strictEqual(meAuth.data.success, true);
            assert.strictEqual(meAuth.data.user.email, testUserEmail);
        });

        await test('4.3 ETS 2026 routes operate reliably', async () => {
            const listRes = await sendRequest({ port, path: '/api/ets2026/list', method: 'GET' });
            assert.strictEqual(listRes.status, 200);
            assert.strictEqual(listRes.data.success, true);

            const test1Res = await sendRequest({ port, path: '/api/ets2026/test/1', method: 'GET' });
            assert.strictEqual(test1Res.status, 200);
            assert.strictEqual(test1Res.data.success, true);

            const part5Res = await sendRequest({ port, path: '/api/ets2026/test/1?part=5', method: 'GET' });
            assert.strictEqual(part5Res.status, 200);
            assert.strictEqual(part5Res.data.success, true);
            assert(Array.isArray(part5Res.data.data), 'Part 5 data must be an array');

            const invalidTest = await sendRequest({ port, path: '/api/ets2026/test/999', method: 'GET' });
            assert.strictEqual(invalidTest.status, 404);
            assert.strictEqual(invalidTest.data.success, false);
        });

        await test('4.4 Daily Dictation static data assets operate reliably', async () => {
            const test01 = await sendRequest({ port, path: '/data/dailydictation/test_01.json', method: 'GET' });
            assert.strictEqual(test01.status, 200);
            assert(test01.data.lessons || test01.data.test_id || Array.isArray(test01.data), 'Dictation JSON must be valid');

            const workstationJs = await sendRequest({ port, path: '/js/dailydictation-workstation.js', method: 'GET' });
            assert.strictEqual(workstationJs.status, 200);
            assert(workstationJs.raw.includes('DailyDictation'), 'Workstation script must be served');
        });

        await test('4.5 Dictionary and vocabulary lookup routes operate reliably', async () => {
            const lookup = await sendRequest({ port, path: '/api/dictionary/lookup?word=inspire', method: 'GET' });
            assert.strictEqual(lookup.status, 200);
            assert.strictEqual(lookup.data.success, true);
        });

    } finally {
        console.log('\n--- Stopping Server Instance ---');
        serverProcess.kill('SIGTERM');
        await delay(300);
    }

    console.log('\n================================================================');
    console.log(`TOTAL AUDIT VERIFICATION TESTS: ${totalTests}`);
    console.log(`PASSED: ${passedTests}`);
    console.log(`FAILED: ${failures.length}`);
    console.log('================================================================\n');

    if (failures.length > 0) {
        console.error('FAILURES SUMMARY:');
        failures.forEach((f, idx) => {
            console.error(`  ${idx + 1}. [${f.name}] -> ${f.error}`);
        });
        process.exit(1);
    } else {
        console.log('🎉 ALL MILESTONE 4 AUDIT TESTS PASSED WITH 100% SUCCESS!\n');
    }
}

if (require.main === module) {
    runTestSuite().catch(err => {
        console.error('Fatal test error:', err);
        process.exit(1);
    });
}

module.exports = { runTestSuite };
