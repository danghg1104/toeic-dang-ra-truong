/**
 * Empirical Adversarial Probe & Stress Suite for Milestone 4
 * Author: Challenger 1 (teamwork_challenger)
 * 
 * Verifies:
 *  1. POST /api/auth/reset-password adversarial attack vectors:
 *     - Unauthenticated resets without currentPassword
 *     - Fuzzing currentPassword (empty, null, array, object, boolean, number)
 *     - Parameter pollution (email[], currentPassword[], newPassword[])
 *     - Wrong currentPassword
 *     - Nonexistent users
 *     - IDOR / cross-user reset attempts with active session
 *     - Information disclosure & hash leakage
 *     - Valid authenticated & unauthenticated reset success paths
 *  2. Database integrity of data/sessions_database.json:
 *     - Zero test tokens (test_session_token_12345, session-huynh-dang-test-token, test_auth_session_1792766460904)
 *     - All expiresAt numeric timestamps, zero [object Object]
 *  3. Git tracking & .gitignore rules for sensitive state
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

function sendRequest({ port, path: reqPath, method = 'GET', headers = {}, body = null, rawBody = null }) {
    return new Promise((resolve, reject) => {
        let postData = rawBody;
        if (postData === null) {
            postData = typeof body === 'object' && body !== null ? JSON.stringify(body) : (body || '');
        }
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

async function runAdversarialSuite() {
    console.log('================================================================');
    console.log('  CHALLENGER M4.1: EMPIRICAL ADVERSARIAL AUTH & DB STRESS SUITE');
    console.log('================================================================\n');

    let total = 0;
    let passed = 0;
    const failures = [];

    async function probe(title, fn) {
        total++;
        try {
            await fn();
            passed++;
            console.log(`  ✅ [PASS] ${title}`);
        } catch (err) {
            failures.push({ title, error: err.message });
            console.error(`  ❌ [FAIL] ${title}: ${err.message}`);
        }
    }

    // =========================================================================
    // SECTION 1: EMPIRICAL AUDIT OF DATA/SESSIONS_DATABASE.JSON
    // =========================================================================
    console.log('--- Phase 1: Direct File & State Audit (data/sessions_database.json) ---');

    await probe('1.1 sessions_database.json parses as valid JSON object', async () => {
        const filePath = path.join(PROJECT_ROOT, 'data', 'sessions_database.json');
        assert(fs.existsSync(filePath), 'data/sessions_database.json must exist');
        const content = fs.readFileSync(filePath, 'utf8');
        const db = JSON.parse(content);
        assert(typeof db === 'object' && db !== null, 'Must be valid object');
    });

    await probe('1.2 Blacklisted test tokens are completely absent', async () => {
        const filePath = path.join(PROJECT_ROOT, 'data', 'sessions_database.json');
        const content = fs.readFileSync(filePath, 'utf8');
        const db = JSON.parse(content);

        const blacklisted = [
            'test_session_token_12345',
            'session-huynh-dang-test-token',
            'test_auth_session_1792766460904'
        ];

        for (const token of blacklisted) {
            assert(!db[token], `Forbidden token found in DB: ${token}`);
            assert(!content.includes(token), `Forbidden token substring in raw file: ${token}`);
        }

        const remainingSuspicious = Object.keys(db).filter(k => k.includes('test_session') || k.includes('huynh-dang-test'));
        assert.strictEqual(remainingSuspicious.length, 0, `Suspicious test tokens remain: ${remainingSuspicious.join(', ')}`);
    });

    await probe('1.3 All expiresAt fields are strictly positive numbers (0 [object Object])', async () => {
        const filePath = path.join(PROJECT_ROOT, 'data', 'sessions_database.json');
        const content = fs.readFileSync(filePath, 'utf8');
        assert(!content.includes('[object Object]'), 'Raw sessions_database.json contains corrupted "[object Object]"');

        const db = JSON.parse(content);
        for (const [token, session] of Object.entries(db)) {
            assert.strictEqual(typeof session.expiresAt, 'number', `Token ${token} has non-numeric expiresAt: ${typeof session.expiresAt}`);
            assert(!Number.isNaN(session.expiresAt), `Token ${token} has NaN expiresAt`);
            assert(session.expiresAt > 0, `Token ${token} has non-positive expiresAt: ${session.expiresAt}`);
        }
    });

    await probe('1.4 .gitignore ignores sensitive DBs and credentials', async () => {
        const gitignore = fs.readFileSync(path.join(PROJECT_ROOT, '.gitignore'), 'utf8');
        assert(gitignore.includes('data/sessions_database.json'), 'Missing data/sessions_database.json in .gitignore');
        assert(gitignore.includes('data/users_database.json'), 'Missing data/users_database.json in .gitignore');
        assert(gitignore.includes('data/profiles/'), 'Missing data/profiles/ in .gitignore');
    });

    // =========================================================================
    // SECTION 2: ADVERSARIAL ATTACKS AGAINST POST /api/auth/reset-password
    // =========================================================================
    console.log('\n--- Phase 2: Starting Live Server for Adversarial Probing ---');
    const port = await getFreePort();
    const serverProcess = spawn('node', [SERVER_SCRIPT], {
        cwd: PROJECT_ROOT,
        env: {
            ...process.env,
            PORT: String(port)
        }
    });

    let serverStderr = '';
    serverProcess.stderr.on('data', chunk => { serverStderr += chunk.toString(); });

    let ready = false;
    for (let i = 0; i < 50; i++) {
        try {
            const h = await sendRequest({ port, path: '/health', method: 'GET' });
            if (h.status === 200) { ready = true; break; }
        } catch (e) {}
        await delay(100);
    }
    assert(ready, `Server failed to start on port ${port}. Error: ${serverStderr}`);
    console.log(`Live Server running at http://127.0.0.1:${port}\n`);

    try {
        // Setup two distinct accounts: Victim and Attacker
        const ts = Date.now();
        const victimEmail = `victim_${ts}@example.com`;
        const victimPass = 'VictimSecretPass123!';
        const attackerEmail = `attacker_${ts}@example.com`;
        const attackerPass = 'AttackerPass123!';

        // Register Victim
        const regVictim = await sendRequest({
            port, path: '/api/auth/register', method: 'POST',
            body: { name: 'Victim User', email: victimEmail, password: victimPass, confirmPassword: victimPass }
        });
        assert.strictEqual(regVictim.status, 200, `Victim registration failed: ${JSON.stringify(regVictim.data)}`);
        const victimToken = regVictim.data.token;

        // Register Attacker
        const regAttacker = await sendRequest({
            port, path: '/api/auth/register', method: 'POST',
            body: { name: 'Attacker User', email: attackerEmail, password: attackerPass, confirmPassword: attackerPass }
        });
        assert.strictEqual(regAttacker.status, 200, `Attacker registration failed: ${JSON.stringify(regAttacker.data)}`);
        const attackerToken = regAttacker.data.token;

        console.log('--- Phase 2A: Unauthenticated Attacks on Victim Account ---');

        await probe('2.1 Unauthenticated reset without currentPassword is blocked (HTTP 401)', async () => {
            const res = await sendRequest({
                port, path: '/api/auth/reset-password', method: 'POST',
                body: { email: victimEmail, newPassword: 'NewCompromisedPass123!' }
            });
            assert.strictEqual(res.status, 401, `Expected 401, got ${res.status}`);
            assert.strictEqual(res.data.success, false);
        });

        await probe('2.2 Unauthenticated reset with empty string currentPassword ("") is blocked (HTTP 401)', async () => {
            const res = await sendRequest({
                port, path: '/api/auth/reset-password', method: 'POST',
                body: { email: victimEmail, currentPassword: '', newPassword: 'NewCompromisedPass123!' }
            });
            assert.strictEqual(res.status, 401, `Expected 401, got ${res.status}`);
            assert.strictEqual(res.data.success, false);
        });

        await probe('2.3 Unauthenticated reset with whitespace currentPassword ("   ") is blocked (HTTP 401)', async () => {
            const res = await sendRequest({
                port, path: '/api/auth/reset-password', method: 'POST',
                body: { email: victimEmail, currentPassword: '   ', newPassword: 'NewCompromisedPass123!' }
            });
            assert.strictEqual(res.status, 401, `Expected 401, got ${res.status}`);
            assert.strictEqual(res.data.success, false);
        });

        await probe('2.4 Unauthenticated reset with null currentPassword is blocked (HTTP 401)', async () => {
            const res = await sendRequest({
                port, path: '/api/auth/reset-password', method: 'POST',
                body: { email: victimEmail, currentPassword: null, newPassword: 'NewCompromisedPass123!' }
            });
            assert.strictEqual(res.status, 401, `Expected 401, got ${res.status}`);
            assert.strictEqual(res.data.success, false);
        });

        await probe('2.5 Unauthenticated reset with array currentPassword (["foo"]) is blocked (HTTP 401)', async () => {
            const res = await sendRequest({
                port, path: '/api/auth/reset-password', method: 'POST',
                body: { email: victimEmail, currentPassword: ['foo'], newPassword: 'NewCompromisedPass123!' }
            });
            assert.strictEqual(res.status, 401, `Expected 401, got ${res.status}`);
            assert.strictEqual(res.data.success, false);
        });

        await probe('2.6 Unauthenticated reset with object currentPassword ({ pass: "foo" }) is blocked (HTTP 401)', async () => {
            const res = await sendRequest({
                port, path: '/api/auth/reset-password', method: 'POST',
                body: { email: victimEmail, currentPassword: { pass: 'foo' }, newPassword: 'NewCompromisedPass123!' }
            });
            assert.strictEqual(res.status, 401, `Expected 401, got ${res.status}`);
            assert.strictEqual(res.data.success, false);
        });

        await probe('2.7 Unauthenticated reset with boolean true currentPassword is blocked (HTTP 401)', async () => {
            const res = await sendRequest({
                port, path: '/api/auth/reset-password', method: 'POST',
                body: { email: victimEmail, currentPassword: true, newPassword: 'NewCompromisedPass123!' }
            });
            assert.strictEqual(res.status, 401, `Expected 401, got ${res.status}`);
            assert.strictEqual(res.data.success, false);
        });

        await probe('2.8 Unauthenticated reset with boolean false currentPassword is blocked (HTTP 401)', async () => {
            const res = await sendRequest({
                port, path: '/api/auth/reset-password', method: 'POST',
                body: { email: victimEmail, currentPassword: false, newPassword: 'NewCompromisedPass123!' }
            });
            assert.strictEqual(res.status, 401, `Expected 401, got ${res.status}`);
            assert.strictEqual(res.data.success, false);
        });

        await probe('2.9 Unauthenticated reset with number currentPassword (123456) is blocked (HTTP 401)', async () => {
            const res = await sendRequest({
                port, path: '/api/auth/reset-password', method: 'POST',
                body: { email: victimEmail, currentPassword: 123456, newPassword: 'NewCompromisedPass123!' }
            });
            assert.strictEqual(res.status, 401, `Expected 401, got ${res.status}`);
            assert.strictEqual(res.data.success, false);
        });

        await probe('2.10 Parameter pollution on email (email as array) is safely rejected (HTTP 400)', async () => {
            const res = await sendRequest({
                port, path: '/api/auth/reset-password', method: 'POST',
                body: { email: [victimEmail, 'hacker@attacker.com'], currentPassword: victimPass, newPassword: 'NewCompromisedPass123!' }
            });
            assert(res.status === 400, `Expected HTTP 400 for array email, got ${res.status}`);
            assert.strictEqual(res.data.success, false);
        });

        await probe('2.11 Object injection on email (email as object) is safely rejected (HTTP 400)', async () => {
            const res = await sendRequest({
                port, path: '/api/auth/reset-password', method: 'POST',
                body: { email: { $gt: '' }, currentPassword: victimPass, newPassword: 'NewCompromisedPass123!' }
            });
            assert(res.status === 400, `Expected HTTP 400 for object email, got ${res.status}`);
            assert.strictEqual(res.data.success, false);
        });

        await probe('2.12 Wrong currentPassword with victim email is rejected (HTTP 401)', async () => {
            const res = await sendRequest({
                port, path: '/api/auth/reset-password', method: 'POST',
                body: { email: victimEmail, currentPassword: 'CompletelyIncorrectPassword!', newPassword: 'NewCompromisedPass123!' }
            });
            assert.strictEqual(res.status, 401, `Expected 401, got ${res.status}`);
            assert.strictEqual(res.data.success, false);
            assert(res.data.error.includes('không chính xác') || res.data.error.includes('xác thực'));
        });

        await probe('2.13 Reset targeting nonexistent email returns 404 (no server crash)', async () => {
            const res = await sendRequest({
                port, path: '/api/auth/reset-password', method: 'POST',
                body: { email: 'nonexistent_ghost_user_99999@example.com', currentPassword: 'SomePassword123!', newPassword: 'NewValidPass123!' }
            });
            assert.strictEqual(res.status, 404, `Expected 404, got ${res.status}`);
            assert.strictEqual(res.data.success, false);
            assert(res.data.error.includes('Không tìm thấy tài khoản'));
        });

        await probe('2.14 Empty / null / short newPassword is rejected (HTTP 400)', async () => {
            const tests = ['', '   ', '12345', null, ['arrayPass'], { pass: 'obj' }];
            for (const badPass of tests) {
                const res = await sendRequest({
                    port, path: '/api/auth/reset-password', method: 'POST',
                    body: { email: victimEmail, currentPassword: victimPass, newPassword: badPass }
                });
                assert.strictEqual(res.status, 400, `Bad pass ${JSON.stringify(badPass)} did not return 400, got ${res.status}`);
                assert.strictEqual(res.data.success, false);
            }
        });

        console.log('\n--- Phase 2B: IDOR / Cross-Account Reset Attacks ---');

        await probe('2.15 Attacker session attempting to reset Victim email without victim credentials fails to affect Victim', async () => {
            // Attacker is logged in with attackerToken.
            // Attacker posts to reset-password with email = victimEmail, newPassword = 'HackedVictimPass123!'
            const res = await sendRequest({
                port, path: '/api/auth/reset-password', method: 'POST',
                headers: { 'Authorization': `Bearer ${attackerToken}` },
                body: { email: victimEmail, newPassword: 'HackedVictimPass123!' }
            });

            // If the server resolved targetUser by sessionUserId, it actually reset the Attacker's password, NOT Victim!
            // Let's verify Victim can STILL log in with their original password:
            const victimLogin = await sendRequest({
                port, path: '/api/auth/login', method: 'POST',
                body: { email: victimEmail, password: victimPass }
            });
            assert.strictEqual(victimLogin.status, 200, 'Victim password MUST NOT be compromised by another authenticated user');
            assert.strictEqual(victimLogin.data.success, true);

            // Also verify Victim CANNOT log in with attacker's attempted password
            const badVictimLogin = await sendRequest({
                port, path: '/api/auth/login', method: 'POST',
                body: { email: victimEmail, password: 'HackedVictimPass123!' }
            });
            assert.strictEqual(badVictimLogin.status, 401, 'Victim should NOT be loggable with attacker payload');
        });

        await probe('2.16 Forged / invalid Bearer token falls back to unauthenticated verification (HTTP 401)', async () => {
            const res = await sendRequest({
                port, path: '/api/auth/reset-password', method: 'POST',
                headers: { 'Authorization': 'Bearer totally_fake_forged_session_token_123' },
                body: { email: victimEmail, newPassword: 'NewCompromisedPass123!' }
            });
            assert.strictEqual(res.status, 401, `Expected HTTP 401, got ${res.status}`);
            assert.strictEqual(res.data.success, false);
        });

        console.log('\n--- Phase 2C: Information Leakage & Data Disclosure Audit ---');

        await probe('2.17 Error messages never leak password hashes, salts, or user internal fields', async () => {
            const probePayloads = [
                { email: victimEmail, currentPassword: 'wrong' },
                { email: 'nonexistent@example.com', currentPassword: 'any' },
                { email: '', currentPassword: '' },
                { email: victimEmail, currentPassword: null, newPassword: 'short' }
            ];

            for (const payload of probePayloads) {
                const res = await sendRequest({
                    port, path: '/api/auth/reset-password', method: 'POST',
                    body: { ...payload, newPassword: payload.newPassword || 'ValidPass123!' }
                });
                const raw = res.raw.toLowerCase();
                assert(!raw.includes('scrypt'), 'Response leaks scrypt string');
                assert(!raw.includes('salt'), 'Response leaks salt string');
                assert(!raw.includes('users_database'), 'Response leaks database filename');
                assert(!raw.includes('password_hash'), 'Response leaks password_hash');
                assert(!raw.includes('stack'), 'Response leaks stack trace');
            }
        });

        console.log('\n--- Phase 2D: Authorized Success Paths Verification ---');

        await probe('2.18 Legitimate unauthenticated reset with valid currentPassword succeeds (HTTP 200)', async () => {
            const nextVictimPass = 'VictimUpdatedPass456!';
            const res = await sendRequest({
                port, path: '/api/auth/reset-password', method: 'POST',
                body: { email: victimEmail, currentPassword: victimPass, newPassword: nextVictimPass }
            });
            assert.strictEqual(res.status, 200, `Expected 200, got ${res.status}: ${JSON.stringify(res.data)}`);
            assert.strictEqual(res.data.success, true);

            // Verify login with new password
            const login = await sendRequest({
                port, path: '/api/auth/login', method: 'POST',
                body: { email: victimEmail, password: nextVictimPass }
            });
            assert.strictEqual(login.status, 200);
            assert.strictEqual(login.data.success, true);
        });

        await probe('2.19 Legitimate authenticated reset with active session token succeeds (HTTP 200)', async () => {
            // Login to get fresh session token
            const loginRes = await sendRequest({
                port, path: '/api/auth/login', method: 'POST',
                body: { email: victimEmail, password: 'VictimUpdatedPass456!' }
            });
            const freshToken = loginRes.data.token;
            assert(freshToken, 'Should receive session token');

            const finalVictimPass = 'VictimFinalPass789!';
            const resetRes = await sendRequest({
                port, path: '/api/auth/reset-password', method: 'POST',
                headers: { 'Authorization': `Bearer ${freshToken}` },
                body: { newPassword: finalVictimPass }
            });
            assert.strictEqual(resetRes.status, 200, `Expected 200, got ${resetRes.status}`);
            assert.strictEqual(resetRes.data.success, true);

            // Verify login with final password
            const finalLogin = await sendRequest({
                port, path: '/api/auth/login', method: 'POST',
                body: { email: victimEmail, password: finalVictimPass }
            });
            assert.strictEqual(finalLogin.status, 200);
            assert.strictEqual(finalLogin.data.success, true);
        });

    } finally {
        console.log('\n--- Cleaning Up Live Test Server ---');
        serverProcess.kill('SIGINT');
        await delay(300);
    }

    console.log('\n================================================================');
    console.log(`TOTAL ADVERSARIAL AUTH TESTS: ${total}`);
    console.log(`PASSED: ${passed}`);
    console.log(`FAILED: ${failures.length}`);
    console.log('================================================================');

    if (failures.length > 0) {
        console.error('\nFAILURES SUMMARY:');
        failures.forEach(f => console.error(` - ${f.title}: ${f.error}`));
        process.exit(1);
    } else {
        console.log('\n🎉 ALL ADVERSARIAL ATTACKS SUCCESSFULLY DEFENDED!');
        process.exit(0);
    }
}

runAdversarialSuite().catch(err => {
    console.error('Fatal test error:', err);
    process.exit(1);
});
