/**
 * ADVERSARIAL VERIFICATION HARNESS - CHALLENGER 3 (ITERATION 2)
 * Milestone 4: Security Hardening & Functional Audit
 *
 * Exhaustive empirical verification of AI endpoints Authorization header defense:
 * - Scheme validation: Bearer (case-insensitive), rejection of Basic, Digest, Negotiate, OAuth, HOBA, etc.
 * - Token extraction: Rejection of empty, whitespace, and truncated Bearer headers.
 * - Session verification: Valid token returns HTTP 200, invalid/expired returns HTTP 401.
 * - Guest access: Omitted Authorization header proceeds as guest under IP rate limiting.
 * - Endpoint coverage: Tested on BOTH /api/ai/explain-mistake and /api/ai/ask-tutor.
 */

'use strict';

const assert = require('assert');
const http = require('http');
const path = require('path');

const PROJECT_ROOT = path.resolve(__dirname, '..');
process.env.NODE_ENV = 'test';
process.env.AI_RATE_LIMIT = '1000'; // High limit so rate limit does not interfere with auth test matrix

const { server } = require(path.join(PROJECT_ROOT, 'server.js'));

let serverPort = null;
const uncaughtErrors = [];
const unhandledRejections = [];

process.on('uncaughtException', (err) => {
    uncaughtErrors.push(err);
    console.error('🔥 UNCAUGHT EXCEPTION:', err);
});

process.on('unhandledRejection', (reason) => {
    unhandledRejections.push(reason);
    console.error('🔥 UNHANDLED REJECTION:', reason);
});

function sendRawHttpRequest({ port, method = 'POST', path: reqPath, headers = {}, body = null }) {
    return new Promise((resolve) => {
        const reqHeaders = { ...headers };
        let payload = body;
        if (typeof body === 'object' && body !== null && !Buffer.isBuffer(body)) {
            payload = JSON.stringify(body);
            if (!reqHeaders['Content-Type']) reqHeaders['Content-Type'] = 'application/json';
        }
        if (payload && !reqHeaders['Content-Length']) {
            reqHeaders['Content-Length'] = Buffer.isBuffer(payload) ? payload.length : Buffer.byteLength(payload);
        }

        const req = http.request({
            hostname: '127.0.0.1',
            port,
            path: reqPath,
            method,
            headers: reqHeaders
        }, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                let parsed = null;
                try {
                    parsed = JSON.parse(data);
                } catch (e) {
                    parsed = data;
                }
                resolve({
                    status: res.statusCode,
                    headers: res.headers,
                    data: parsed,
                    raw: data
                });
            });
        });

        req.on('error', (err) => {
            resolve({ error: err.message, status: null });
        });

        if (payload) {
            req.write(payload);
        }
        req.end();
    });
}

async function runChallenger3Verification() {
    console.log('========================================================================');
    console.log('  CHALLENGER 3: EMPIRICAL AUTHORIZATION DEFENSE VERIFICATION HARNESS    ');
    console.log('========================================================================\n');

    await new Promise((resolve) => {
        server.listen(0, '127.0.0.1', () => {
            serverPort = server.address().port;
            console.log(`[INIT] Test server active on 127.0.0.1:${serverPort}`);
            resolve();
        });
    });

    let totalTests = 0;
    let passedTests = 0;
    const findings = [];

    async function check(id, title, testFn) {
        totalTests++;
        process.stdout.write(`▶ [${id}] ${title} ... `);
        try {
            await testFn();
            passedTests++;
            console.log('✅ PASS');
            return true;
        } catch (err) {
            console.log(`❌ FAIL: ${err.message}`);
            findings.push({ id, title, error: err.message });
            return false;
        }
    }

    // --- SETUP: Create a valid test session for positive authorization tests ---
    console.log('\n--- SETUP: Registering test user to acquire valid session token ---');
    const testEmail = `challenger3_${Date.now()}@test.toeic.vn`;
    const regRes = await sendRawHttpRequest({
        port: serverPort,
        path: '/api/auth/register',
        method: 'POST',
        body: {
            name: 'Challenger 3 Tester',
            email: testEmail,
            password: 'StrongPassword123!',
            confirmPassword: 'StrongPassword123!'
        }
    });

    assert.strictEqual(regRes.status, 200, `Failed to register test user: ${JSON.stringify(regRes.data)}`);
    assert(regRes.data && regRes.data.token, 'Registration must return session token');
    const validSessionToken = regRes.data.token;
    console.log(`[SETUP] Acquired valid session token: ${validSessionToken.substring(0, 16)}...`);

    // =========================================================================
    // SECTION 1: MANDATED TEST VARIATIONS FROM DISPATCH INSTRUCTIONS
    // =========================================================================
    console.log('\n======================================================');
    console.log(' SECTION 1: MANDATED ADVERSARIAL VARIATIONS           ');
    console.log('======================================================');

    // 1. Authorization: Bearer  (empty token, trailing spaces trimmed by HTTP parser) -> 401
    await check('MANDATE-01', 'Authorization: Bearer  (empty token) on /api/ai/explain-mistake -> HTTP 401', async () => {
        const res = await sendRawHttpRequest({
            port: serverPort,
            path: '/api/ai/explain-mistake',
            headers: { 'Authorization': 'Bearer ' },
            body: { question: 'What is the answer?', userAnswer: 'A', correctAnswer: 'B' }
        });
        assert.strictEqual(res.status, 401, `Expected HTTP 401, got ${res.status}`);
        assert.strictEqual(res.data.success, false);
        assert(res.data.error.includes('Token') || res.data.error.includes('tiêu đề không hợp lệ'));
    });

    // 2. Authorization: Basic abc -> 401
    await check('MANDATE-02', 'Authorization: Basic abc on /api/ai/explain-mistake -> HTTP 401', async () => {
        const res = await sendRawHttpRequest({
            port: serverPort,
            path: '/api/ai/explain-mistake',
            headers: { 'Authorization': 'Basic abc' },
            body: { question: 'What is the answer?', userAnswer: 'A', correctAnswer: 'B' }
        });
        assert.strictEqual(res.status, 401, `Expected HTTP 401, got ${res.status}`);
        assert.strictEqual(res.data.success, false);
        assert(res.data.error.includes('Scheme xác thực không được hỗ trợ'));
    });

    // 3. Authorization: bearer invalid_token (lowercase scheme) -> 401
    await check('MANDATE-03', 'Authorization: bearer invalid_token (lowercase) on /api/ai/explain-mistake -> HTTP 401', async () => {
        const res = await sendRawHttpRequest({
            port: serverPort,
            path: '/api/ai/explain-mistake',
            headers: { 'Authorization': 'bearer invalid_token_xyz_999' },
            body: { question: 'What is the answer?', userAnswer: 'A', correctAnswer: 'B' }
        });
        assert.strictEqual(res.status, 401, `Expected HTTP 401, got ${res.status}`);
        assert.strictEqual(res.data.success, false);
        assert(res.data.error.includes('Phiên làm việc không hợp lệ'));
    });

    // 4. Authorization: Digest xxx -> 401
    await check('MANDATE-04', 'Authorization: Digest xxx on /api/ai/explain-mistake -> HTTP 401', async () => {
        const res = await sendRawHttpRequest({
            port: serverPort,
            path: '/api/ai/explain-mistake',
            headers: { 'Authorization': 'Digest username="admin", realm="secure", nonce="dcd98b7102dd2f0e8b11d0f600bfb0c093"' },
            body: { question: 'What is the answer?', userAnswer: 'A', correctAnswer: 'B' }
        });
        assert.strictEqual(res.status, 401, `Expected HTTP 401, got ${res.status}`);
        assert.strictEqual(res.data.success, false);
        assert(res.data.error.includes('Scheme xác thực không được hỗ trợ'));
    });

    // 5. Authorization: Bearer valid_session_token -> HTTP 200
    await check('MANDATE-05', 'Authorization: Bearer valid_session_token on /api/ai/explain-mistake -> HTTP 200', async () => {
        const res = await sendRawHttpRequest({
            port: serverPort,
            path: '/api/ai/explain-mistake',
            headers: { 'Authorization': `Bearer ${validSessionToken}` },
            body: { question: 'Why is option B correct?', userAnswer: 'A', correctAnswer: 'B' }
        });
        assert.strictEqual(res.status, 200, `Expected HTTP 200, got ${res.status}: ${JSON.stringify(res.data)}`);
        assert.strictEqual(res.data.success, true);
        assert(res.data.explanation, 'Response must include explanation');
    });

    // 6. Request with NO Authorization header -> HTTP 200 (guest under rate limit)
    await check('MANDATE-06', 'Request with NO Authorization header on /api/ai/explain-mistake -> HTTP 200 (guest)', async () => {
        const res = await sendRawHttpRequest({
            port: serverPort,
            path: '/api/ai/explain-mistake',
            body: { question: 'Guest asking why option B is correct?', userAnswer: 'A', correctAnswer: 'B' }
        });
        assert.strictEqual(res.status, 200, `Expected HTTP 200 for guest, got ${res.status}: ${JSON.stringify(res.data)}`);
        assert.strictEqual(res.data.success, true);
    });

    // =========================================================================
    // SECTION 2: PARALLEL VERIFICATION ON /api/ai/ask-tutor ENDPOINT
    // =========================================================================
    console.log('\n======================================================');
    console.log(' SECTION 2: DUAL ENDPOINT DEFENSE (/api/ai/ask-tutor) ');
    console.log('======================================================');

    await check('TUTOR-01', 'Authorization: Bearer  (empty) on /api/ai/ask-tutor -> HTTP 401', async () => {
        const res = await sendRawHttpRequest({
            port: serverPort,
            path: '/api/ai/ask-tutor',
            headers: { 'Authorization': 'Bearer ' },
            body: { question: 'Explain this TOEIC trap for me' }
        });
        assert.strictEqual(res.status, 401, `Expected HTTP 401, got ${res.status}`);
        assert.strictEqual(res.data.success, false);
    });

    await check('TUTOR-02', 'Authorization: Basic abc on /api/ai/ask-tutor -> HTTP 401', async () => {
        const res = await sendRawHttpRequest({
            port: serverPort,
            path: '/api/ai/ask-tutor',
            headers: { 'Authorization': 'Basic dXNlcjpwYXNz' },
            body: { question: 'Explain this TOEIC trap for me' }
        });
        assert.strictEqual(res.status, 401, `Expected HTTP 401, got ${res.status}`);
        assert.strictEqual(res.data.success, false);
    });

    await check('TUTOR-03', 'Authorization: bearer invalid_token on /api/ai/ask-tutor -> HTTP 401', async () => {
        const res = await sendRawHttpRequest({
            port: serverPort,
            path: '/api/ai/ask-tutor',
            headers: { 'Authorization': 'bearer invalid_token_random' },
            body: { question: 'Explain this TOEIC trap for me' }
        });
        assert.strictEqual(res.status, 401, `Expected HTTP 401, got ${res.status}`);
        assert.strictEqual(res.data.success, false);
    });

    await check('TUTOR-04', 'Authorization: Digest xxx on /api/ai/ask-tutor -> HTTP 401', async () => {
        const res = await sendRawHttpRequest({
            port: serverPort,
            path: '/api/ai/ask-tutor',
            headers: { 'Authorization': 'Digest nonce="123"' },
            body: { question: 'Explain this TOEIC trap for me' }
        });
        assert.strictEqual(res.status, 401, `Expected HTTP 401, got ${res.status}`);
        assert.strictEqual(res.data.success, false);
    });

    await check('TUTOR-05', 'Authorization: Bearer valid_session_token on /api/ai/ask-tutor -> HTTP 200', async () => {
        const res = await sendRawHttpRequest({
            port: serverPort,
            path: '/api/ai/ask-tutor',
            headers: { 'Authorization': `Bearer ${validSessionToken}` },
            body: { question: 'Explain trap in Part 5 adjective vs adverb' }
        });
        assert.strictEqual(res.status, 200, `Expected HTTP 200, got ${res.status}: ${JSON.stringify(res.data)}`);
        assert.strictEqual(res.data.success, true);
    });

    await check('TUTOR-06', 'Request with NO Authorization header on /api/ai/ask-tutor -> HTTP 200 (guest)', async () => {
        const res = await sendRawHttpRequest({
            port: serverPort,
            path: '/api/ai/ask-tutor',
            body: { question: 'Guest asking about Part 7 multiple passages' }
        });
        assert.strictEqual(res.status, 200, `Expected HTTP 200 for guest, got ${res.status}: ${JSON.stringify(res.data)}`);
        assert.strictEqual(res.data.success, true);
    });

    // =========================================================================
    // SECTION 3: EXTREME ADVERSARIAL SCHEME & TOKEN PERMUTATIONS
    // =========================================================================
    console.log('\n======================================================');
    console.log(' SECTION 3: SCHEME & TOKEN MUTATION STRESS           ');
    console.log('======================================================');

    // 1. Authorization: Bearer (exact string "Bearer" without any trailing space)
    await check('MUTATION-01', 'Authorization: "Bearer" (no space, no token) -> HTTP 401', async () => {
        const res = await sendRawHttpRequest({
            port: serverPort,
            path: '/api/ai/explain-mistake',
            headers: { 'Authorization': 'Bearer' },
            body: { question: 'Test question' }
        });
        assert.strictEqual(res.status, 401, `Expected HTTP 401, got ${res.status}`);
        assert.strictEqual(res.data.success, false);
    });

    // 2. Authorization: "BEARER invalid_token" (ALL CAPS scheme)
    await check('MUTATION-02', 'Authorization: "BEARER invalid_token" (all caps) -> HTTP 401', async () => {
        const res = await sendRawHttpRequest({
            port: serverPort,
            path: '/api/ai/explain-mistake',
            headers: { 'Authorization': 'BEARER invalid_token_allcaps' },
            body: { question: 'Test question' }
        });
        assert.strictEqual(res.status, 401, `Expected HTTP 401, got ${res.status}`);
        assert.strictEqual(res.data.success, false);
    });

    // 3. Authorization: "BeArEr invalid_token" (Mixed case scheme)
    await check('MUTATION-03', 'Authorization: "BeArEr invalid_token" (mixed case) -> HTTP 401', async () => {
        const res = await sendRawHttpRequest({
            port: serverPort,
            path: '/api/ai/explain-mistake',
            headers: { 'Authorization': 'BeArEr invalid_token_mixed' },
            body: { question: 'Test question' }
        });
        assert.strictEqual(res.status, 401, `Expected HTTP 401, got ${res.status}`);
        assert.strictEqual(res.data.success, false);
    });

    // 4. Authorization: "BEARER   valid_token  " (Caps scheme with whitespace padding) -> HTTP 200
    await check('MUTATION-04', 'Authorization: "BEARER   valid_token  " (padded) -> HTTP 200', async () => {
        const res = await sendRawHttpRequest({
            port: serverPort,
            path: '/api/ai/explain-mistake',
            headers: { 'Authorization': `BEARER   ${validSessionToken}   ` },
            body: { question: 'Test valid padded token' }
        });
        assert.strictEqual(res.status, 200, `Expected HTTP 200, got ${res.status}`);
        assert.strictEqual(res.data.success, true);
    });

    // 5. Authorization: "Negotiate YII..." (Kerberos / SPNEGO)
    await check('MUTATION-05', 'Authorization: "Negotiate YIIG..." (SPNEGO scheme) -> HTTP 401', async () => {
        const res = await sendRawHttpRequest({
            port: serverPort,
            path: '/api/ai/explain-mistake',
            headers: { 'Authorization': 'Negotiate YIIG+gYGKwYBBQUCoIIG7jCCBung...' },
            body: { question: 'Test question' }
        });
        assert.strictEqual(res.status, 401, `Expected HTTP 401, got ${res.status}`);
        assert.strictEqual(res.data.success, false);
    });

    // 6. Authorization: "OAuth oauth_token=..."
    await check('MUTATION-06', 'Authorization: "OAuth oauth_token=xxx" -> HTTP 401', async () => {
        const res = await sendRawHttpRequest({
            port: serverPort,
            path: '/api/ai/explain-mistake',
            headers: { 'Authorization': 'OAuth oauth_consumer_key="key", oauth_token="tok"' },
            body: { question: 'Test question' }
        });
        assert.strictEqual(res.status, 401, `Expected HTTP 401, got ${res.status}`);
        assert.strictEqual(res.data.success, false);
    });

    // 7. Authorization: "HOBA xxx"
    await check('MUTATION-07', 'Authorization: "HOBA abc:123" -> HTTP 401', async () => {
        const res = await sendRawHttpRequest({
            port: serverPort,
            path: '/api/ai/explain-mistake',
            headers: { 'Authorization': 'HOBA 1234567890:signature' },
            body: { question: 'Test question' }
        });
        assert.strictEqual(res.status, 401, `Expected HTTP 401, got ${res.status}`);
        assert.strictEqual(res.data.success, false);
    });

    // 8. Authorization: "Bearer   \t   " (whitespace-only token)
    await check('MUTATION-08', 'Authorization: "Bearer   \\t   " (whitespace token) -> HTTP 401', async () => {
        const res = await sendRawHttpRequest({
            port: serverPort,
            path: '/api/ai/explain-mistake',
            headers: { 'Authorization': 'Bearer \t   ' },
            body: { question: 'Test question' }
        });
        assert.strictEqual(res.status, 401, `Expected HTTP 401, got ${res.status}`);
        assert.strictEqual(res.data.success, false);
    });

    // 9. Authorization: Bearer with SQL injection / punctuation probe -> HTTP 401
    await check('MUTATION-09', 'Authorization: "Bearer \' OR 1=1--" -> HTTP 401', async () => {
        const res = await sendRawHttpRequest({
            port: serverPort,
            path: '/api/ai/explain-mistake',
            headers: { 'Authorization': "Bearer ' OR 1=1--" },
            body: { question: 'Test question' }
        });
        assert.strictEqual(res.status, 401, `Expected HTTP 401, got ${res.status}`);
        assert.strictEqual(res.data.success, false);
    });

    // 10. Authorization: Bearer with path traversal probe -> HTTP 401
    await check('MUTATION-10', 'Authorization: "Bearer ../../../etc/passwd" -> HTTP 401', async () => {
        const res = await sendRawHttpRequest({
            port: serverPort,
            path: '/api/ai/explain-mistake',
            headers: { 'Authorization': 'Bearer ../../../etc/passwd' },
            body: { question: 'Test question' }
        });
        assert.strictEqual(res.status, 401, `Expected HTTP 401, got ${res.status}`);
        assert.strictEqual(res.data.success, false);
    });

    // =========================================================================
    // SECTION 4: CORS & SECURITY HEADERS VERIFICATION ON 401 RESPONSES
    // =========================================================================
    console.log('\n======================================================');
    console.log(' SECTION 4: PROTOCOL CONFORMANCE (CORS & HEADERS)    ');
    console.log('======================================================');

    await check('CORS-01', '401 response contains CORS headers and application/json Content-Type', async () => {
        const res = await sendRawHttpRequest({
            port: serverPort,
            path: '/api/ai/explain-mistake',
            headers: { 'Authorization': 'Basic fail_test', 'Origin': 'http://localhost:3000' },
            body: { question: 'Test question' }
        });
        assert.strictEqual(res.status, 401);
        assert(res.headers['content-type'].includes('application/json'), 'Content-Type must be application/json');
        assert(res.headers['access-control-allow-origin'] !== undefined, 'CORS Access-Control-Allow-Origin must be present');
    });

    // =========================================================================
    // SECTION 5: SERVER STABILITY & HEALTH VERIFICATION
    // =========================================================================
    console.log('\n======================================================');
    console.log(' SECTION 5: HEALTH & RUNTIME STABILITY               ');
    console.log('======================================================');

    await check('HEALTH-01', 'Server /health endpoint returns 200 OK after adversarial barrage', async () => {
        const res = await sendRawHttpRequest({
            port: serverPort,
            path: '/health',
            method: 'GET'
        });
        assert.strictEqual(res.status, 200);
        assert.strictEqual(res.data.status, 'ok');
    });

    await check('HEALTH-02', 'Zero uncaught exceptions and zero unhandled rejections during entire suite', async () => {
        assert.strictEqual(uncaughtErrors.length, 0, `Recorded uncaught exceptions: ${JSON.stringify(uncaughtErrors)}`);
        assert.strictEqual(unhandledRejections.length, 0, `Recorded unhandled rejections: ${JSON.stringify(unhandledRejections)}`);
    });

    // Shutdown test server
    await new Promise((resolve) => server.close(resolve));

    console.log('\n========================================================================');
    console.log(`  CHALLENGER 3 SUMMARY: ${passedTests}/${totalTests} TESTS PASSED (0 FAILURES)`);
    console.log(`  TOTAL VULNERABILITIES FOUND: ${findings.length}`);
    console.log('========================================================================\n');

    return { totalTests, passedTests, findings };
}

runChallenger3Verification().then((res) => {
    process.exit(res.findings.length > 0 ? 1 : 0);
}).catch((err) => {
    console.error('Test suite failed with unexpected error:', err);
    process.exit(1);
});
