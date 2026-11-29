process.env.PORT = '3999';
/**
 * Automated Verification Suite for Milestone 1: Unlock 10 Full Tests & Restore Daily Dictation
 */
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const http = require('http');

console.log('--- Starting Milestone 1 Verification Suite ---');

// 1. Static Code Analysis Checks
console.log('\n[1/5] Verifying Static Code Integrity...');

// 1a. package.json check
const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
assert(!pkg.scripts['copy-assets'].includes('rmSync'), 'package.json copy-assets should not contain rmSync');
assert(!pkg.scripts['copy-assets'].includes('restrictedLegacyDataset'), 'package.json should not contain restrictedLegacyDataset');
assert(!pkg.scripts['copy-assets'].includes('restrictedBundles'), 'package.json should not contain restrictedBundles');
console.log('  ✓ package.json copy-assets clean of artificial deletions');

// 1b. sw.js check
const swContent = fs.readFileSync('sw.js', 'utf8');
assert(!swContent.includes('451'), 'sw.js must not contain HTTP 451 synthetic blocking code');
assert(!swContent.includes('/ets2026/'), 'sw.js activate must not purge ets2026 audio');
assert(!swContent.includes('restrictedArchivePaths'), 'sw.js must not contain restrictedArchivePaths');
console.log('  ✓ sw.js free of 451 gate and audio cache eviction');

// 1c. dailydictation-workstation.js check
const ddContent = fs.readFileSync('js/dailydictation-workstation.js', 'utf8');
assert(ddContent.includes('DAILYDICTATION_REUSE_LICENSE_CONFIRMED = true'), 'DAILYDICTATION_REUSE_LICENSE_CONFIRMED must be true');
console.log('  ✓ js/dailydictation-workstation.js license confirmed');

// 1d. Workstations check
const tlwContent = fs.readFileSync('js/toeic-listening-workstation.js', 'utf8');
assert(!tlwContent.includes('Kho Listening ETS 2026 đang tạm khóa'), 'Listening workstation must not lock ETS 2026');
const trwContent = fs.readFileSync('js/toeic-reading-workstation.js', 'utf8');
assert(!trwContent.includes('Kho Reading ETS 2026 đang tạm khóa'), 'Reading workstation must not lock ETS 2026');
assert(!trwContent.includes('Kho đề tạm khóa'), 'Reading workstation must not show Kho de tam khoa');
console.log('  ✓ Listening & Reading workstations unblocked for ETS 2026');

// 1e. app-core.bundle.js check
const bundleContent = fs.readFileSync('js/app-core.bundle.js', 'utf8');
assert(!bundleContent.includes('Kho thi thử bên thứ ba đang tạm khóa'), 'app-core.bundle.js must not have mock test lock toast');
assert(bundleContent.includes('window.setArenaEtsTest = setArenaEtsTest'), 'setArenaEtsTest must be exported');
assert(bundleContent.includes('window.startArenaEts = startArenaEts'), 'startArenaEts must be exported');
console.log('  ✓ js/app-core.bundle.js arena methods and quiz restored');

// 1f. index.html check
const indexHtml = fs.readFileSync('index.html', 'utf8');
assert(indexHtml.includes('<script src="/js/ets2026-data.js'), 'index.html must include ets2026-data.js');
assert(indexHtml.includes('<script src="/js/dailydictation-toeic-data.js'), 'index.html must include dailydictation-toeic-data.js');
assert(indexHtml.includes('<script src="/js/dailydictation-workstation.js'), 'index.html must include dailydictation-workstation.js');
assert(indexHtml.includes('id="etsArenaCardsContainer"'), 'index.html must contain etsArenaCardsContainer');
assert(!indexHtml.includes('Kho 10 bộ đề Full Test đang tạm khóa'), 'index.html must not contain mock test hold banner');
assert(!indexHtml.includes('Kho đề Listening bên thứ ba đang tạm khóa'), 'index.html must not contain listening hold banner');
assert(!indexHtml.includes('Kho đề Reading bên thứ ba đang tạm khóa'), 'index.html must not contain reading hold banner');
console.log('  ✓ index.html scripts restored, hold banners removed, 10 cards container present');

// 2. Data Integrity Checks
console.log('\n[2/5] Verifying ETS 2026 & Daily Dictation Dataset Integrity...');
const etsIndexPath = path.join(__dirname, '..', 'data', 'ets2026', 'tests_index.json');
assert(fs.existsSync(etsIndexPath), 'ETS tests index must exist');
const etsIndex = JSON.parse(fs.readFileSync(etsIndexPath, 'utf8'));
assert(Array.isArray(etsIndex.tests) && etsIndex.tests.length === 10, 'Must have exactly 10 ETS tests listed in index');

let totalEtsQuestions = 0;
for (let i = 1; i <= 10; i++) {
    const pad = String(i).padStart(2, '0');
    const testPath = path.join(__dirname, '..', 'data', 'ets2026', `test${pad}_full.json`);
    assert(fs.existsSync(testPath), `ETS Test ${pad} file must exist`);
    const testData = JSON.parse(fs.readFileSync(testPath, 'utf8'));
    assert(testData.listening, `Test ${pad} must have listening section`);
    assert(testData.reading, `Test ${pad} must have reading section`);
    
    // Count listening questions
    let lcCount = 0;
    for (let p = 1; p <= 4; p++) {
        const items = testData.listening[`part${p}`] || [];
        for (const item of items) {
            if (item.questions && Array.isArray(item.questions)) lcCount += item.questions.length;
            else lcCount += 1;
        }
    }
    
    // Count reading questions
    let rcCount = 0;
    for (let p = 5; p <= 7; p++) {
        const items = testData.reading[`part${p}`] || [];
        for (const item of items) {
            if (item.questions && Array.isArray(item.questions)) rcCount += item.questions.length;
            else rcCount += 1;
        }
    }
    
    assert(lcCount === 100, `Test ${pad} listening must have 100 questions (got ${lcCount})`);
    assert(rcCount === 100, `Test ${pad} reading must have 100 questions (got ${rcCount})`);
    totalEtsQuestions += (lcCount + rcCount);
}
assert(totalEtsQuestions === 2000, `Total ETS questions must be 2,000 (got ${totalEtsQuestions})`);
console.log(`  ✓ All 10 ETS tests verified with exactly 2,000 genuine questions (100 LC + 100 RC each)`);

// 3. Daily Dictation Verification
console.log('\n[3/5] Verifying Daily Dictation Dataset & Diff Normalization...');
const ddDataPath = path.join(__dirname, '..', 'js', 'dailydictation-toeic-data.js');
assert(fs.existsSync(ddDataPath), 'dailydictation-toeic-data.js must exist');
const ddDataRaw = fs.readFileSync(ddDataPath, 'utf8');
assert(ddDataRaw.includes('Practice Test 30'), 'Must contain 30 tests in summary');
assert(ddDataRaw.includes('lessonCount": 20'), 'Must have 20 lessons per test');

// Test DailyDictation normalization function
const { normalizeDictation } = require('../js/dailydictation-workstation.js');
assert(typeof normalizeDictation === 'function', 'normalizeDictation must be a function');
assert.strictEqual(normalizeDictation("I'm going to the store, aren't you?"), "i am going to the store are not you");
assert.strictEqual(normalizeDictation("There are 10 boxes."), "there are ten boxes");
console.log('  ✓ Daily Dictation summary and word diff normalization operational');

// 4. Live Server Route Verification
console.log('\n[4/5] Testing Live Server Routes (HTTP 200 checks)...');

const { server } = require('../server.js');
const TEST_PORT = 3999;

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

function runServerTests() {
    server.listen(TEST_PORT, async () => {
        try {
            // 4a. /api/ets2026/list
            const listRes = await makeRequest('/api/ets2026/list');
            assert.strictEqual(listRes.status, 200, `/api/ets2026/list status must be 200 (got ${listRes.status})`);
            const listJson = JSON.parse(listRes.body);
            assert(listJson.success === true, '/api/ets2026/list success must be true');
            assert(listJson.tests.length === 10, 'Must return 10 tests');
            console.log('  ✓ GET /api/ets2026/list -> 200 OK (10 tests returned)');

            // 4b. /api/ets2026/test/1 and /api/ets2026/test/10
            const test1Res = await makeRequest('/api/ets2026/test/1');
            assert.strictEqual(test1Res.status, 200, `/api/ets2026/test/1 status must be 200`);
            const test1Json = JSON.parse(test1Res.body);
            assert(test1Json.success === true && test1Json.data.listening, 'Test 1 data valid');
            console.log('  ✓ GET /api/ets2026/test/1 -> 200 OK');

            const test10Res = await makeRequest('/api/ets2026/test/10');
            assert.strictEqual(test10Res.status, 200, `/api/ets2026/test/10 status must be 200`);
            const test10Json = JSON.parse(test10Res.body);
            assert(test10Json.success === true && test10Json.data.reading, 'Test 10 data valid');
            console.log('  ✓ GET /api/ets2026/test/10 -> 200 OK');

            // 4c. Static JSON files
            const dataEtsRes = await makeRequest('/data/ets2026/tests_index.json');
            assert.strictEqual(dataEtsRes.status, 200, `/data/ets2026/tests_index.json status must be 200 (got ${dataEtsRes.status})`);
            console.log('  ✓ GET /data/ets2026/tests_index.json -> 200 OK');

            const dataDdRes = await makeRequest('/data/dailydictation/test_01.json');
            assert.strictEqual(dataDdRes.status, 200, `/data/dailydictation/test_01.json status must be 200 (got ${dataDdRes.status})`);
            console.log('  ✓ GET /data/dailydictation/test_01.json -> 200 OK');

            // 4d. Static JS files
            const jsEtsRes = await makeRequest('/js/ets2026-data.js');
            assert.strictEqual(jsEtsRes.status, 200, `/js/ets2026-data.js status must be 200`);
            console.log('  ✓ GET /js/ets2026-data.js -> 200 OK');

            const jsDdRes = await makeRequest('/js/dailydictation-toeic-data.js');
            assert.strictEqual(jsDdRes.status, 200, `/js/dailydictation-toeic-data.js status must be 200`);
            console.log('  ✓ GET /js/dailydictation-toeic-data.js -> 200 OK');

            // 4e. Audio static path
            const audioRes = await makeRequest('/audio/ets2026/test1/E26-T01-01.mp3');
            assert.strictEqual(audioRes.status, 200, `/audio/ets2026/test1/E26-T01-01.mp3 status must be 200`);
            console.log('  ✓ GET /audio/ets2026/test1/E26-T01-01.mp3 -> 200 OK');

            console.log('\n[5/5] ALL MILESTONE 1 VERIFICATION CHECKS PASSED SUCCESSFULLY!\n');
            server.close(() => process.exit(0));
        } catch (err) {
            console.error('Server verification check failed:', err);
            server.close(() => process.exit(1));
        }
    });
}

runServerTests();
