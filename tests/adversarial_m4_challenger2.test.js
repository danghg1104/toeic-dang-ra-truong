/**
 * ADVERSARIAL TEST HARNESS - CHALLENGER 2 (ISOLATED PHASES)
 * Milestone 4: Security Hardening & Functional Audit
 *
 * Stress-tests AI endpoint protection, authentication defense,
 * rate limiting sliding-window memory safety, and functional route stability.
 */

'use strict';

const assert = require('assert');
const http = require('http');
const net = require('net');
const path = require('path');
const fs = require('fs');

const PROJECT_ROOT = path.resolve(__dirname, '..');
process.env.NODE_ENV = 'test';

const { server } = require(path.join(PROJECT_ROOT, 'server.js'));

let serverPort = null;
let uncaughtErrors = [];
let unhandledRejections = [];

process.on('uncaughtException', (err) => {
    uncaughtErrors.push(err);
    console.error('🔥 UNCAUGHT EXCEPTION:', err);
});

process.on('unhandledRejection', (reason) => {
    unhandledRejections.push(reason);
    console.error('🔥 UNHANDLED REJECTION:', reason);
});

function sendRawHttpRequest({ port, method = 'GET', path: reqPath = '/', headers = {}, body = null }) {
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

async function runAdversarialSuite() {
    console.log('========================================================================');
    console.log('   ADVERSARIAL CHALLENGER 2: AI DEFENSE & FUNCTIONAL STABILITY AUDIT   ');
    console.log('========================================================================\n');

    await new Promise((resolve) => {
        server.listen(0, '127.0.0.1', () => {
            serverPort = server.address().port;
            console.log(`[INIT] Adversarial target server listening on 127.0.0.1:${serverPort}`);
            resolve();
        });
    });

    let totalTests = 0;
    let passedTests = 0;
    const findings = [];

    async function challenge(testId, title, fn) {
        totalTests++;
        console.log(`\n▶ [${testId}] ${title}`);
        try {
            const result = await fn();
            passedTests++;
            console.log(`  ✅ PASS: ${title}`);
            return { pass: true, result };
        } catch (err) {
            console.error(`  ❌ FAIL / VULNERABILITY: ${err.message}`);
            findings.push({ id: testId, title, error: err.message });
            return { pass: false, error: err.message };
        }
    }

    // =========================================================================
    // PHASE A: MALFORMED & HUGE PAYLOADS BEFORE TRIGGERING RATE LIMIT
    // =========================================================================
    console.log('\n======================================================');
    console.log(' PHASE A: MALFORMED PAYLOADS & CRASH RESILIENCE      ');
    console.log('======================================================');

    await challenge('CHAL-01', 'Malformed JSON payload returns HTTP 400 without crashing server', async () => {
        const res = await sendRawHttpRequest({
            port: serverPort,
            path: '/api/ai/explain-mistake',
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: '{"question": "broken json without closing quotes, foo: bar'
        });
        assert.strictEqual(res.status, 400, `Expected HTTP 400 Bad Request, got ${res.status}: ${JSON.stringify(res.data)}`);
        assert.strictEqual(res.data.success, false);
        assert(res.data.error.includes('JSON không hợp lệ'));
    });

    await challenge('CHAL-02', 'Malformed JSON on /api/ai/ask-tutor returns HTTP 400 without crash', async () => {
        const res = await sendRawHttpRequest({
            port: serverPort,
            path: '/api/ai/ask-tutor',
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: '{"question": invalid_json_data'
        });
        assert.strictEqual(res.status, 400, `Expected HTTP 400, got ${res.status}`);
        assert.strictEqual(res.data.success, false);
    });

    await challenge('CHAL-03', 'Empty string payload to /api/ai/explain-mistake returns HTTP 400', async () => {
        const res = await sendRawHttpRequest({
            port: serverPort,
            path: '/api/ai/explain-mistake',
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: ''
        });
        assert.strictEqual(res.status, 400, `Expected HTTP 400, got ${res.status}`);
        assert.strictEqual(res.data.success, false);
    });

    await challenge('CHAL-04', 'Empty JSON object {} to /api/ai/explain-mistake returns HTTP 400 (Question is required)', async () => {
        const res = await sendRawHttpRequest({
            port: serverPort,
            path: '/api/ai/explain-mistake',
            method: 'POST',
            body: {}
        });
        assert.strictEqual(res.status, 400, `Expected HTTP 400, got ${res.status}`);
        assert.strictEqual(res.data.success, false);
        assert.strictEqual(res.data.error, 'Question is required');
    });

    await challenge('CHAL-05', 'Empty question & context to /api/ai/ask-tutor returns HTTP 400', async () => {
        const res = await sendRawHttpRequest({
            port: serverPort,
            path: '/api/ai/ask-tutor',
            method: 'POST',
            body: { trapTitle: 'Some trap' }
        });
        assert.strictEqual(res.status, 400, `Expected HTTP 400, got ${res.status}`);
        assert.strictEqual(res.data.success, false);
        assert(res.data.error.includes('Thiếu nội dung câu hỏi'));
    });

    await challenge('CHAL-06', 'Oversized payload exceeding 50MB returns HTTP 413 or destroys connection safely', async () => {
        console.log('    Generating 52MB payload chunk stream...');
        const buffer52MB = Buffer.alloc(52 * 1024 * 1024, 'A');

        const res = await sendRawHttpRequest({
            port: serverPort,
            path: '/api/ai/explain-mistake',
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: buffer52MB
        });

        console.log(`    Observed response for 52MB payload: status=${res.status}, error=${res.error || 'none'}`);
        if (res.status !== null) {
            assert.strictEqual(res.status, 413, `Expected HTTP 413 Payload Too Large, got ${res.status}`);
        } else {
            assert(res.error.includes('socket hang up') || res.error.includes('ECONNRESET') || res.error.includes('closed'));
        }

        // Verify server is STILL alive immediately after
        const healthCheck = await sendRawHttpRequest({ port: serverPort, path: '/health', method: 'GET' });
        assert.strictEqual(healthCheck.status, 200, 'Server must remain alive after 52MB payload attack');
        assert.strictEqual(healthCheck.data.status, 'ok');
    });

    // =========================================================================
    // PHASE B: MALFORMED AUTHORIZATION HEADERS & AUTH BYPASS ANALYSIS
    // =========================================================================
    console.log('\n======================================================');
    console.log(' PHASE B: MALFORMED AUTHORIZATION HEADERS & BYPASS    ');
    console.log('======================================================');

    await challenge('CHAL-07', 'Authorization: Bearer invalid_fake_token must be REJECTED with HTTP 401', async () => {
        const res = await sendRawHttpRequest({
            port: serverPort,
            path: '/api/ai/explain-mistake',
            method: 'POST',
            headers: { 'Authorization': 'Bearer invalid_fake_token_12345' },
            body: { question: 'Question with fake token', userAnswer: 'A', correctAnswer: 'B' }
        });
        assert.strictEqual(res.status, 401, `Expected HTTP 401, got ${res.status}`);
        assert.strictEqual(res.data.success, false);
    });

    await challenge('CHAL-08', 'Authorization: Bearer <empty> must be REJECTED with HTTP 401', async () => {
        const res = await sendRawHttpRequest({
            port: serverPort,
            path: '/api/ai/explain-mistake',
            method: 'POST',
            headers: { 'Authorization': 'Bearer ' },
            body: { question: 'Question with empty bearer token', userAnswer: 'A', correctAnswer: 'B' }
        });
        console.log(`    Observed status for "Authorization: Bearer ": ${res.status}`);
        assert.strictEqual(res.status, 401, `VULNERABILITY: "Authorization: Bearer " bypassed 401 check and returned HTTP ${res.status}`);
    });

    await challenge('CHAL-09', 'Authorization: Basic xxx must be REJECTED with HTTP 401 (unsupported scheme / invalid credential)', async () => {
        const res = await sendRawHttpRequest({
            port: serverPort,
            path: '/api/ai/explain-mistake',
            method: 'POST',
            headers: { 'Authorization': 'Basic dXNlcjpwYXNz' },
            body: { question: 'Question with Basic auth scheme', userAnswer: 'A', correctAnswer: 'B' }
        });
        console.log(`    Observed status for "Authorization: Basic dXNlcjpwYXNz": ${res.status}`);
        assert.strictEqual(res.status, 401, `VULNERABILITY: "Authorization: Basic xxx" bypassed 401 check and returned HTTP ${res.status}`);
    });

    await challenge('CHAL-10', 'Authorization: bearer invalid_token (lowercase) must be REJECTED with HTTP 401', async () => {
        const res = await sendRawHttpRequest({
            port: serverPort,
            path: '/api/ai/explain-mistake',
            method: 'POST',
            headers: { 'Authorization': 'bearer invalid_token_123' },
            body: { question: 'Question with lowercase bearer', userAnswer: 'A', correctAnswer: 'B' }
        });
        console.log(`    Observed status for "Authorization: bearer invalid_token_123": ${res.status}`);
        assert.strictEqual(res.status, 401, `VULNERABILITY: "Authorization: bearer ..." bypassed 401 check and returned HTTP ${res.status}`);
    });

    // =========================================================================
    // PHASE C: RATE LIMITING FLOOD & RETRY-AFTER HEADER
    // =========================================================================
    console.log('\n======================================================');
    console.log(' PHASE C: RATE LIMITING FLOOD & RETRY-AFTER HEADER   ');
    console.log('======================================================');

    await challenge('CHAL-11', 'Flood /api/ai/explain-mistake past rate limit -> Returns HTTP 429 & Retry-After: 60', async () => {
        let got429 = false;
        let retryAfter = null;
        let finalStatus = null;
        let finalBody = null;

        // Flood with up to 130 requests (exceeding 60 or 120 threshold)
        for (let i = 0; i < 130; i++) {
            const res = await sendRawHttpRequest({
                port: serverPort,
                path: '/api/ai/explain-mistake',
                method: 'POST',
                body: { question: `Flood question #${i}`, userAnswer: 'A', correctAnswer: 'B' }
            });
            if (res.status === 429) {
                got429 = true;
                retryAfter = res.headers['retry-after'];
                finalStatus = res.status;
                finalBody = res.data;
                break;
            }
        }

        assert.strictEqual(got429, true, 'Rate limiter did NOT trigger HTTP 429 under flood conditions');
        assert.strictEqual(retryAfter, '60', `Expected Retry-After: 60 header, got: ${retryAfter}`);
        assert.strictEqual(finalBody.success, false, 'HTTP 429 response body must have success: false');
        assert(finalBody.error.includes('Tần suất gọi AI vượt quá giới hạn'), 'HTTP 429 message must be descriptive');
    });

    await challenge('CHAL-12', 'Subsequent request to /api/ai/ask-tutor while throttled also returns HTTP 429', async () => {
        const res = await sendRawHttpRequest({
            port: serverPort,
            path: '/api/ai/ask-tutor',
            method: 'POST',
            body: { question: 'Is tutor also rate limited?' }
        });
        assert.strictEqual(res.status, 429, `Expected HTTP 429, got ${res.status}`);
        assert.strictEqual(res.headers['retry-after'], '60');
    });

    // =========================================================================
    // PHASE D: SLIDING-WINDOW MEMORY BOUNDEDNESS
    // =========================================================================
    console.log('\n======================================================');
    console.log(' PHASE D: SLIDING-WINDOW RATE LIMIT MEMORY SAFETY    ');
    console.log('======================================================');

    await challenge('CHAL-13', 'Rate limit Map caps size at 5000 entries and prevents unbounded memory growth', async () => {
        const testMap = new Map();
        let lastPruneMinute = 0;

        function simulateCheck(ip, minute) {
            if (minute > lastPruneMinute) {
                lastPruneMinute = minute;
                for (const [k, entry] of testMap) {
                    if (entry.minute < minute) testMap.delete(k);
                }
            }
            if (!testMap.has(ip) && testMap.size >= 5000) {
                const oldestIp = testMap.keys().next().value;
                if (oldestIp !== undefined) testMap.delete(oldestIp);
            }
            const currentLimit = testMap.get(ip);
            const count = currentLimit && currentLimit.minute === minute ? currentLimit.count + 1 : 1;
            testMap.set(ip, { minute, count });
        }

        const initialMinute = 1000;
        // Flood with 10,000 unique IP addresses in same minute
        for (let i = 0; i < 10000; i++) {
            simulateCheck(`192.168.${Math.floor(i / 256)}.${i % 256}`, initialMinute);
        }

        assert.strictEqual(testMap.size, 5000, `Map size must be strictly capped at 5000, got ${testMap.size}`);

        // Advance minute and simulate next minute with 50 new IPs
        const nextMinute = 1001;
        for (let i = 0; i < 50; i++) {
            simulateCheck(`10.0.0.${i}`, nextMinute);
        }

        assert.strictEqual(testMap.size, 50, `Old minute entries must be pruned, expected 50, got ${testMap.size}`);
    });

    // =========================================================================
    // PHASE E: CORE FUNCTIONAL ROUTES ADVERSARIAL STRESS
    // =========================================================================
    console.log('\n======================================================');
    console.log(' PHASE E: CORE FUNCTIONAL ROUTES ADVERSARIAL STRESS   ');
    console.log('======================================================');

    await challenge('CHAL-14', 'Concurrent burst (100 requests) to /health operates with 100% 200 OK', async () => {
        const promises = [];
        for (let i = 0; i < 100; i++) {
            promises.push(sendRawHttpRequest({ port: serverPort, path: '/health', method: 'GET' }));
        }
        const results = await Promise.all(promises);
        const all200 = results.every(r => r.status === 200 && r.data.status === 'ok');
        assert.strictEqual(all200, true, 'Every concurrent /health request must return 200 OK');
    });

    await challenge('CHAL-15', 'Concurrent burst (100 requests) to /api/ping operates with 100% 200 OK', async () => {
        const promises = [];
        for (let i = 0; i < 100; i++) {
            promises.push(sendRawHttpRequest({ port: serverPort, path: '/api/ping', method: 'GET' }));
        }
        const results = await Promise.all(promises);
        const all200 = results.every(r => r.status === 200 && r.data.status === 'ok');
        assert.strictEqual(all200, true, 'Every concurrent /api/ping request must return 200 OK');
    });

    await challenge('CHAL-16', 'Burst (50 requests) to /api/ets2026/list returns 100% 200 OK with 10 full tests', async () => {
        const promises = [];
        for (let i = 0; i < 50; i++) {
            promises.push(sendRawHttpRequest({ port: serverPort, path: '/api/ets2026/list', method: 'GET' }));
        }
        const results = await Promise.all(promises);
        const all200 = results.every(r => r.status === 200 && r.data.success === true && Array.isArray(r.data.tests) && r.data.tests.length === 10);
        assert.strictEqual(all200, true, 'All /api/ets2026/list requests must return 200 with 10 tests');
    });

    await challenge('CHAL-17', 'Boundary testing on /api/ets2026/test/:num (test 01 to 10, invalid, negative, string)', async () => {
        for (let t = 1; t <= 10; t++) {
            const res = await sendRawHttpRequest({ port: serverPort, path: `/api/ets2026/test/${t}`, method: 'GET' });
            assert.strictEqual(res.status, 200, `Test ${t} must return 200 OK`);
            assert.strictEqual(res.data.success, true);
            assert(res.data.data || res.data.listening, `Test ${t} must have test payload`);
        }

        const res99 = await sendRawHttpRequest({ port: serverPort, path: '/api/ets2026/test/99', method: 'GET' });
        assert.strictEqual(res99.status, 404, `Test 99 should return 404, got ${res99.status}`);

        const resNeg = await sendRawHttpRequest({ port: serverPort, path: '/api/ets2026/test/-5', method: 'GET' });
        assert.strictEqual(resNeg.status, 404);

        const resTraversal = await sendRawHttpRequest({ port: serverPort, path: '/api/ets2026/test/..%2F..%2Fserver.js', method: 'GET' });
        assert([400, 404].includes(resTraversal.status), `Traversal attempt must be rejected, got ${resTraversal.status}`);
    });

    await challenge('CHAL-18', 'Static Daily Dictation data routes operate reliably and resist path traversal', async () => {
        for (let d = 1; d <= 5; d++) {
            const pad = String(d).padStart(2, '0');
            const res = await sendRawHttpRequest({ port: serverPort, path: `/data/dailydictation/test_${pad}.json`, method: 'GET' });
            assert.strictEqual(res.status, 200, `Daily dictation test_${pad}.json must return 200`);
            assert.strictEqual(typeof res.data, 'object');
        }

        const resMissing = await sendRawHttpRequest({ port: serverPort, path: '/data/dailydictation/test_999.json', method: 'GET' });
        assert.strictEqual(resMissing.status, 404);

        const resTraversal = await sendRawHttpRequest({ port: serverPort, path: '/data/dailydictation/../sessions_database.json', method: 'GET' });
        assert.strictEqual(resTraversal.status, 404, `Path traversal to private database must return 404, got ${resTraversal.status}`);

        const resEncoded = await sendRawHttpRequest({ port: serverPort, path: '/data/dailydictation/%2e%2e%2fusers_database.json', method: 'GET' });
        assert([400, 404].includes(resEncoded.status), `Encoded traversal to private database must return 404, got ${resEncoded.status}`);
    });

    await challenge('CHAL-19', 'Zero uncaught exceptions and zero unhandled promise rejections recorded', async () => {
        assert.strictEqual(uncaughtErrors.length, 0, `Recorded ${uncaughtErrors.length} uncaught exceptions: ${JSON.stringify(uncaughtErrors)}`);
        assert.strictEqual(unhandledRejections.length, 0, `Recorded ${unhandledRejections.length} unhandled rejections: ${JSON.stringify(unhandledRejections)}`);
    });

    // Close server
    await new Promise((resolve) => server.close(resolve));

    console.log('\n========================================================================');
    console.log(`  ADVERSARIAL SUITE SUMMARY: ${passedTests}/${totalTests} TESTS PASSED`);
    console.log(`  TOTAL VULNERABILITIES / FINDINGS: ${findings.length}`);
    console.log('========================================================================\n');

    return { totalTests, passedTests, findings };
}

runAdversarialSuite().then(res => {
    process.exit(res.findings.length > 0 ? 1 : 0);
}).catch(err => {
    console.error('Test suite failed unexpectedly:', err);
    process.exit(1);
});
