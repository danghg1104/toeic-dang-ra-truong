/**
 * Adversarial Stress-Test Suite for Milestone 1
 * Independently written by Reviewer 2 (reviewer_m1_2)
 */
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const http = require('http');

const { server } = require('../server.js');
const { normalizeDictation } = require('../js/dailydictation-workstation.js');

const TEST_PORT = 4001;

function makeRequest(reqPath) {
    return new Promise((resolve, reject) => {
        const req = http.get(`http://127.0.0.1:${TEST_PORT}${reqPath}`, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, body: data }));
        });
        req.on('error', reject);
        req.setTimeout(5000, () => {
            req.destroy();
            reject(new Error(`Timeout requesting ${reqPath}`));
        });
    });
}

async function runAdversarialSuite() {
    console.log('=== Reviewer 2 Adversarial Stress Testing ===');

    // 1. Stress testing normalizeDictation edge cases
    console.log('\n[A] Stress testing Daily Dictation normalizeDictation...');
    assert.strictEqual(normalizeDictation(''), '', 'Empty string must return empty string');
    assert.strictEqual(normalizeDictation(null), '', 'Null must return empty string');
    assert.strictEqual(normalizeDictation(undefined), '', 'Undefined must return empty string');
    assert.strictEqual(normalizeDictation('   '), '', 'Whitespace-only string must return empty string');
    assert.strictEqual(normalizeDictation('!?,.:;'), '', 'Punctuation-only string must normalize to empty string');
    assert.strictEqual(normalizeDictation("I'm won't can't shouldn't"), 'i am will not cannot should not', 'Contractions expand accurately');
    assert.strictEqual(normalizeDictation('10 and 20'), 'ten and twenty', 'Numbers translate accurately');
    assert.strictEqual(normalizeDictation('HeLLo   WoRLd'), 'hello world', 'Mixed case and multiple spaces normalize');
    console.log('  ✓ normalizeDictation edge cases passed');

    // 2. Validate all 30 Daily Dictation files
    console.log('\n[B] Verifying all 30 Daily Dictation data files in data/dailydictation/...');
    for (let t = 1; t <= 30; t++) {
        const pad = String(t).padStart(2, '0');
        const filePath = path.join(__dirname, '..', 'data', 'dailydictation', `test_${pad}.json`);
        assert(fs.existsSync(filePath), `data/dailydictation/test_${pad}.json must exist`);
        const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
        assert(Array.isArray(data.lessons), `test_${pad}.json must have lessons array`);
        assert.strictEqual(data.lessons.length, 20, `test_${pad}.json must have 20 lessons`);
    }
    console.log('  ✓ All 30 Daily Dictation test files verified (600 lessons total)');

    // 3. Start test server and run live HTTP adversarial checks
    console.log('\n[C] Live server adversarial route checks...');
    await new Promise(resolve => server.listen(TEST_PORT, resolve));

    try {
        // C1. Verify all 10 tests via API
        for (let t = 1; t <= 10; t++) {
            const res = await makeRequest(`/api/ets2026/test/${t}`);
            assert.strictEqual(res.status, 200, `/api/ets2026/test/${t} must return 200`);
            const json = JSON.parse(res.body);
            assert.strictEqual(json.success, true, `Test ${t} success must be true`);
            assert(json.data && json.data.listening && json.data.reading, `Test ${t} must have listening and reading`);
        }
        console.log('  ✓ All 10 tests return HTTP 200 via /api/ets2026/test/:num');

        // C2. Query params slicing (part and section)
        const p1Res = await makeRequest('/api/ets2026/test/1?part=1');
        assert.strictEqual(p1Res.status, 200);
        const p1Json = JSON.parse(p1Res.body);
        assert(Array.isArray(p1Json.data) && p1Json.data.length === 6, 'Test 1 Part 1 must have 6 items');

        const secRes = await makeRequest('/api/ets2026/test/1?section=reading');
        assert.strictEqual(secRes.status, 200);
        const secJson = JSON.parse(secRes.body);
        assert(secJson.data.part5 && secJson.data.part6 && secJson.data.part7, 'Section reading must have part5, 6, 7');
        console.log('  ✓ /api/ets2026/test/1?part=1 and ?section=reading queries work correctly');

        // C3. Non-existent test numbers
        const res99 = await makeRequest('/api/ets2026/test/99');
        assert.strictEqual(res99.status, 404, 'Test 99 must return 404');
        const json99 = JSON.parse(res99.body);
        assert.strictEqual(json99.success, false);
        console.log('  ✓ Non-existent test 99 returns HTTP 404 cleanly');

        // C4. Path traversal attempt on /api/ets2026/test/
        const resTraversal = await makeRequest('/api/ets2026/test/..%2f..%2fpackage.json');
        assert(resTraversal.status === 404 || resTraversal.status === 400, 'Path traversal must be rejected with 404/400');
        assert(!resTraversal.body.includes('"devDependencies"'), 'Must not leak package.json contents');
        console.log('  ✓ Path traversal attack on /api/ets2026/test/ safely prevented');

        // C5. Static access to sensitive files
        const resSessions = await makeRequest('/data/sessions_database.json');
        assert.strictEqual(resSessions.status, 404, 'Static /data/sessions_database.json must return 404');

        const resUsers = await makeRequest('/data/users_database.json');
        assert.strictEqual(resUsers.status, 404, 'Static /data/users_database.json must return 404');

        const resServer = await makeRequest('/server.js');
        assert.strictEqual(resServer.status, 404, 'Static /server.js must return 404');

        const resScripts = await makeRequest('/scripts/build_all_ets2026_tests.py');
        assert.strictEqual(resScripts.status, 404, 'Static /scripts/ must return 404');
        console.log('  ✓ Sensitive and non-public files blocked from static serving');

        // C6. Static access to whitelisted data files
        const resTest01 = await makeRequest('/data/ets2026/test01_full.json');
        assert.strictEqual(resTest01.status, 200, 'Static /data/ets2026/test01_full.json must return 200');

        const resDd01 = await makeRequest('/data/dailydictation/test_01.json');
        assert.strictEqual(resDd01.status, 200, 'Static /data/dailydictation/test_01.json must return 200');

        const resAudio = await makeRequest('/audio/ets2026/test1/E26-T01-01.mp3');
        assert.strictEqual(resAudio.status, 200, 'Audio MP3 must return 200');
        assert.strictEqual(resAudio.headers['content-type'], 'audio/mpeg', 'Audio content-type must be audio/mpeg');
        console.log('  ✓ Whitelisted ets2026/dailydictation data and audio files served with correct MIME types');

        console.log('\n=== ALL ADVERSARIAL STRESS TESTS PASSED ===\n');
        server.close(() => process.exit(0));
    } finally {
        server.close(() => process.exit(0));
    }
}

runAdversarialSuite().catch(err => {
    console.error('Adversarial test error:', err);
    process.exit(1);
});
