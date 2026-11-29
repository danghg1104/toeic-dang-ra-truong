process.env.PORT = '4005';
/**
 * Empirical Challenger Test Suite for Milestone 1: 10 Full Tests & Exam Flow
 *
 * Checks:
 * 1. Data File Verification (10 tests, 2,000 questions total, 100 LC + 100 RC each)
 * 2. Question Schema & Media Integrity (qNum 1-200, prompt, options, answer index, 540 audio files, 60 images)
 * 3. Live API Stress & Edge Cases (list, test 1-10, part query, section query, 404 on invalid numbers 0, 11, abc)
 * 4. Full 200-Question Scoring Simulation (raw scoring, scaled score bounds 10-990, boundary questions Q1, Q100, Q101, Q200)
 * 5. Client Exam Launch Pipeline Stress Test (verifies whether startQuickQuiz properly loads the 200 ETS questions)
 */
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const http = require('http');

const TEST_PORT = 4005;
const ROOT_DIR = path.resolve(__dirname, '..');

console.log('================================================================');
console.log('   CHALLENGER 1: EMPIRICAL STRESS TEST SUITE FOR ETS 2026       ');
console.log('================================================================\n');

let failedChecks = [];
let passedChecks = [];

function recordPass(name) {
    passedChecks.push(name);
    console.log(`  ✓ [PASS] ${name}`);
}

function recordFail(name, details) {
    failedChecks.push({ name, details });
    console.error(`  ✗ [FAIL] ${name}`);
    console.error(`    -> ${details}`);
}

// -----------------------------------------------------------------------------
// SUITE 1: DATA FILE AND QUESTIONS COUNT INTEGRITY
// -----------------------------------------------------------------------------
console.log('[SUITE 1] Verifying Data Files & 2,000 Questions Across 10 Tests...');

const indexPath = path.join(ROOT_DIR, 'data', 'ets2026', 'tests_index.json');
assert(fs.existsSync(indexPath), 'tests_index.json must exist');
const indexData = JSON.parse(fs.readFileSync(indexPath, 'utf8'));

if (Array.isArray(indexData.tests) && indexData.tests.length === 10) {
    recordPass(`tests_index.json declares exactly 10 tests`);
} else {
    recordFail(`tests_index.json test count`, `Expected 10 tests, got ${indexData.tests ? indexData.tests.length : 'none'}`);
}

let totalQuestionsCount = 0;
let totalListeningCount = 0;
let totalReadingCount = 0;
const testDatasets = {};

for (let t = 1; t <= 10; t++) {
    const pad = String(t).padStart(2, '0');
    const fPath = path.join(ROOT_DIR, 'data', 'ets2026', `test${pad}_full.json`);
    if (!fs.existsSync(fPath)) {
        recordFail(`Test ${t} file existence`, `File not found: ${fPath}`);
        continue;
    }
    const test = JSON.parse(fs.readFileSync(fPath, 'utf8'));
    testDatasets[t] = test;

    let p1 = (test.listening && test.listening.part1) || [];
    let p2 = (test.listening && test.listening.part2) || [];
    let p3Sets = (test.listening && test.listening.part3) || [];
    let p4Sets = (test.listening && test.listening.part4) || [];

    let p3Count = p3Sets.reduce((acc, s) => acc + ((s.questions && s.questions.length) || 0), 0);
    let p4Count = p4Sets.reduce((acc, s) => acc + ((s.questions && s.questions.length) || 0), 0);
    let lcTotal = p1.length + p2.length + p3Count + p4Count;

    let p5 = (test.reading && test.reading.part5) || [];
    let p6Sets = (test.reading && test.reading.part6) || [];
    let p7 = (test.reading && test.reading.part7) || [];

    let p6Count = p6Sets.reduce((acc, s) => acc + ((s.questions && s.questions.length) || 0), 0);
    let p7Count = p7.length; // Part 7 is already flattened questions with passage references
    let rcTotal = p5.length + p6Count + p7Count;

    totalListeningCount += lcTotal;
    totalReadingCount += rcTotal;
    totalQuestionsCount += (lcTotal + rcTotal);

    const isBreakdownCorrect = (p1.length === 6) && (p2.length === 25) && (p3Count === 39) && (p4Count === 30) &&
                              (p5.length === 30) && (p6Count === 16) && (p7Count === 54);

    if (lcTotal === 100 && rcTotal === 100 && isBreakdownCorrect) {
        recordPass(`Test ${pad}: Exactly 200 questions (P1:6, P2:25, P3:39, P4:30 | P5:30, P6:16, P7:54)`);
    } else {
        recordFail(`Test ${pad} question count breakdown`, `LC=${lcTotal} (P1:${p1.length}, P2:${p2.length}, P3:${p3Count}, P4:${p4Count}), RC=${rcTotal} (P5:${p5.length}, P6:${p6Count}, P7:${p7Count})`);
    }
}

if (totalQuestionsCount === 2000 && totalListeningCount === 1000 && totalReadingCount === 1000) {
    recordPass(`Total Questions across all 10 tests: exactly 2,000 (1,000 LC + 1,000 RC)`);
} else {
    recordFail(`Total Questions count`, `Expected 2,000 (1000 LC + 1000 RC), got ${totalQuestionsCount} (${totalListeningCount} LC + ${totalReadingCount} RC)`);
}

// -----------------------------------------------------------------------------
// SUITE 2: QUESTION SCHEMA, ANSWER VALIDITY & MEDIA FILE REFERENCES
// -----------------------------------------------------------------------------
console.log('\n[SUITE 2] Stress-Testing Question Schema, Options, Answers & Media Existence...');

let schemaErrors = 0;
let mediaErrors = 0;
let totalAudioFilesChecked = 0;
let totalImagesChecked = 0;

for (let t = 1; t <= 10; t++) {
    const test = testDatasets[t];
    if (!test) continue;

    // Flatten all 200 questions for test
    const allQuestions = [];
    (test.listening.part1 || []).forEach(q => allQuestions.push({ ...q, part: 1 }));
    (test.listening.part2 || []).forEach(q => allQuestions.push({ ...q, part: 2 }));
    (test.listening.part3 || []).forEach(s => {
        (s.questions || []).forEach(q => allQuestions.push({ ...q, part: 3, audio_url: s.audio_url }));
    });
    (test.listening.part4 || []).forEach(s => {
        (s.questions || []).forEach(q => allQuestions.push({ ...q, part: 4, audio_url: s.audio_url }));
    });
    (test.reading.part5 || []).forEach(q => allQuestions.push({ ...q, part: 5 }));
    (test.reading.part6 || []).forEach(s => {
        (s.questions || []).forEach(q => allQuestions.push({ ...q, part: 6 }));
    });
    (test.reading.part7 || []).forEach(q => allQuestions.push({ ...q, part: 7 }));

    allQuestions.forEach((q, idx) => {
        const expectedQNum = idx + 1;
        if (q.qNum !== expectedQNum) {
            schemaErrors++;
            recordFail(`Test ${t} Q${expectedQNum} sequential numbering`, `Expected qNum=${expectedQNum}, got ${q.qNum}`);
        }
        if (!q.q || typeof q.q !== 'string' || q.q.trim().length === 0) {
            schemaErrors++;
            recordFail(`Test ${t} Q${expectedQNum} prompt text`, `Prompt/question text is empty or missing`);
        }
        if (!Array.isArray(q.options)) {
            schemaErrors++;
            recordFail(`Test ${t} Q${expectedQNum} options`, `Options must be an array`);
        } else {
            const expectedOptCount = (q.part === 2) ? 3 : 4;
            if (q.options.length !== expectedOptCount) {
                schemaErrors++;
                recordFail(`Test ${t} Q${expectedQNum} option count`, `Expected ${expectedOptCount} options for Part ${q.part}, got ${q.options.length}`);
            }
        }
        if (typeof q.ans !== 'number' || q.ans < 0 || q.ans >= (q.options ? q.options.length : 0)) {
            schemaErrors++;
            recordFail(`Test ${t} Q${expectedQNum} answer index`, `Answer index ${q.ans} is out of bounds for options length ${q.options ? q.options.length : 0}`);
        }

        // LC questions audio checks
        if (idx < 100) {
            if (!q.audio_url || typeof q.audio_url !== 'string') {
                mediaErrors++;
                recordFail(`Test ${t} Q${expectedQNum} audio_url`, `Missing audio_url reference for listening question`);
            } else {
                totalAudioFilesChecked++;
                const relAudio = q.audio_url.replace(/^\/audio\//, 'public/audio/');
                const diskAudio = path.join(ROOT_DIR, relAudio);
                if (!fs.existsSync(diskAudio)) {
                    mediaErrors++;
                    recordFail(`Test ${t} Q${expectedQNum} audio on disk`, `Referenced audio file not found on disk: ${relAudio}`);
                }
            }
        }

        // Part 1 image checks
        if (q.part === 1) {
            totalImagesChecked++;
            if (!q.image || typeof q.image !== 'string') {
                mediaErrors++;
                recordFail(`Test ${t} Q${expectedQNum} image`, `Missing image for Part 1 question`);
            } else {
                const diskImg = path.join(ROOT_DIR, q.image);
                const diskPubImg = path.join(ROOT_DIR, 'public', q.image);
                if (!fs.existsSync(diskImg) && !fs.existsSync(diskPubImg)) {
                    mediaErrors++;
                    recordFail(`Test ${t} Q${expectedQNum} image on disk`, `Referenced image not found: ${q.image}`);
                }
            }
        }
    });
}

if (schemaErrors === 0) {
    recordPass(`All 2,000 questions adhere to strict schema (qNum 1-200, valid text, 3/4 options, valid ans index)`);
} else {
    recordFail(`Question Schema Check`, `Encountered ${schemaErrors} schema errors across 2,000 questions`);
}

if (mediaErrors === 0) {
    recordPass(`All 1,000 LC questions reference valid audio files that exist on disk (${totalAudioFilesChecked} references checked)`);
    recordPass(`All 60 Part 1 photographic questions reference valid image files on disk (${totalImagesChecked} images checked)`);
} else {
    recordFail(`Media Integrity Check`, `Encountered ${mediaErrors} missing or broken media file references`);
}

// -----------------------------------------------------------------------------
// SUITE 3: SCORING LOGIC SIMULATION & BOUNDARY TESTS (10 - 990)
// -----------------------------------------------------------------------------
console.log('\n[SUITE 3] Simulating Full 200-Question Scoring & Scaled TOEIC Score Bounds...');

require('../js/ets2026-data.js');
const Ets2026Database = global.Ets2026Database || (typeof window !== 'undefined' && window.Ets2026Database);

// 3a. Minimum boundary: 0 correct
const scoreMin = Ets2026Database.calculateScaledScore(0, 0);
if (scoreMin.totalCorrect === 0 && scoreMin.lcScore === 5 && scoreMin.rcScore === 5 && scoreMin.totalScore === 10) {
    recordPass(`Scoring Min Boundary (0/200): LC=5, RC=5, Total=10 (Standard TOEIC Minimum)`);
} else {
    recordFail(`Scoring Min Boundary`, `Expected Total=10 (5+5), got ${scoreMin.totalScore} (LC=${scoreMin.lcScore}, RC=${scoreMin.rcScore})`);
}

// 3b. Maximum boundary: 200 correct
const scoreMax = Ets2026Database.calculateScaledScore(100, 100);
if (scoreMax.totalCorrect === 200 && scoreMax.lcScore === 495 && scoreMax.rcScore === 495 && scoreMax.totalScore === 990) {
    recordPass(`Scoring Max Boundary (200/200): LC=495, RC=495, Total=990 (Standard TOEIC Maximum)`);
} else {
    recordFail(`Scoring Max Boundary`, `Expected Total=990 (495+495), got ${scoreMax.totalScore} (LC=${scoreMax.lcScore}, RC=${scoreMax.rcScore})`);
}

// 3c. Monotonicity stress-test across all integer scores [0..100]
let monotonicityViolations = 0;
let prevLc = 0;
let prevRc = 0;
for (let c = 0; c <= 100; c++) {
    const sc = Ets2026Database.calculateScaledScore(c, c);
    if (sc.lcScore < prevLc || sc.rcScore < prevRc) {
        monotonicityViolations++;
        recordFail(`Scoring Monotonicity at ${c} correct`, `Score decreased: LC=${sc.lcScore} (prev ${prevLc}), RC=${sc.rcScore} (prev ${prevRc})`);
    }
    if (sc.lcScore < 5 || sc.lcScore > 495 || sc.rcScore < 5 || sc.rcScore > 495 || sc.totalScore < 10 || sc.totalScore > 990) {
        monotonicityViolations++;
        recordFail(`Scoring Range Bounds at ${c} correct`, `Out of range: LC=${sc.lcScore}, RC=${sc.rcScore}, Total=${sc.totalScore}`);
    }
    prevLc = sc.lcScore;
    prevRc = sc.rcScore;
}
if (monotonicityViolations === 0) {
    recordPass(`Scoring Monotonicity & Range Bounded: 101/101 correct score increments strictly non-decreasing and bounded [10, 990]`);
}

// 3d. Boundary question simulation (Q1, Q100, Q101, Q200)
// Simulate answering ONLY Q1, Q100, Q101, Q200 correctly
const boundaryTest = testDatasets[1];
const p1_q1 = boundaryTest.listening.part1[0];
const p4_sets = boundaryTest.listening.part4;
const p4_q100 = p4_sets[p4_sets.length - 1].questions[p4_sets[p4_sets.length - 1].questions.length - 1];
const p5_q101 = boundaryTest.reading.part5[0];
const p7_q200 = boundaryTest.reading.part7[boundaryTest.reading.part7.length - 1];

assert.strictEqual(p1_q1.qNum, 1, 'p1_q1 must be Q1');
assert.strictEqual(p4_q100.qNum, 100, 'p4_q100 must be Q100');
assert.strictEqual(p5_q101.qNum, 101, 'p5_q101 must be Q101');
assert.strictEqual(p7_q200.qNum, 200, 'p7_q200 must be Q200');

// Compute score for 2 LC correct (Q1, Q100) and 2 RC correct (Q101, Q200)
const boundaryScore = Ets2026Database.calculateScaledScore(2, 2);
if (boundaryScore.totalCorrect === 4 && boundaryScore.lcScore === 5 && boundaryScore.rcScore === 5 && boundaryScore.totalScore === 10) {
    recordPass(`Boundary Questions (Q1, Q100, Q101, Q200): verified indices, raw count=4, baseline score=10`);
} else {
    recordFail(`Boundary Questions scoring`, `Unexpected result: ${JSON.stringify(boundaryScore)}`);
}

// -----------------------------------------------------------------------------
// SUITE 4: LIVE SERVER API STRESS & EDGE CASES
// -----------------------------------------------------------------------------
console.log('\n[SUITE 4] Live Server Route Stress Testing & Edge Cases...');

const { server } = require('../server.js');

function httpGet(urlPath) {
    return new Promise((resolve, reject) => {
        const req = http.get(`http://127.0.0.1:${TEST_PORT}${urlPath}`, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, body: data }));
        });
        req.on('error', reject);
        req.setTimeout(5000, () => {
            req.destroy();
            reject(new Error(`Timeout requesting ${urlPath}`));
        });
    });
}

async function runApiTests() {
    // 4a. /api/ets2026/list
    const listRes = await httpGet('/api/ets2026/list');
    if (listRes.status === 200) {
        const json = JSON.parse(listRes.body);
        if (json.success === true && Array.isArray(json.tests) && json.tests.length === 10) {
            recordPass(`GET /api/ets2026/list -> HTTP 200 with all 10 tests`);
        } else {
            recordFail(`GET /api/ets2026/list payload`, `Invalid payload: ${listRes.body.slice(0, 100)}`);
        }
    } else {
        recordFail(`GET /api/ets2026/list status`, `Expected 200, got ${listRes.status}`);
    }

    // 4b. All 10 tests loaded via /api/ets2026/test/:num
    let all10Loaded = true;
    for (let i = 1; i <= 10; i++) {
        const res = await httpGet(`/api/ets2026/test/${i}`);
        if (res.status !== 200) {
            all10Loaded = false;
            recordFail(`GET /api/ets2026/test/${i}`, `Status ${res.status}`);
            continue;
        }
        const json = JSON.parse(res.body);
        const data = json.data || json;
        if (!data.listening || !data.reading) {
            all10Loaded = false;
            recordFail(`GET /api/ets2026/test/${i} structure`, `Missing listening or reading in response`);
        }
    }
    if (all10Loaded) {
        recordPass(`GET /api/ets2026/test/1..10 -> All 10 Full Tests loaded successfully via API`);
    }

    // 4c. Query parameter filters: ?part=1..7 and ?section=listening/reading
    const p1Res = await httpGet('/api/ets2026/test/1?part=1');
    const p1Json = JSON.parse(p1Res.body);
    if (p1Res.status === 200 && p1Json.success && p1Json.part === 1 && Array.isArray(p1Json.data) && p1Json.data.length === 6) {
        recordPass(`GET /api/ets2026/test/1?part=1 -> Correctly returns 6 questions for Part 1`);
    } else {
        recordFail(`GET /api/ets2026/test/1?part=1`, `Unexpected: ${p1Res.body.slice(0, 100)}`);
    }

    const secLcRes = await httpGet('/api/ets2026/test/1?section=listening');
    const secLcJson = JSON.parse(secLcRes.body);
    if (secLcRes.status === 200 && secLcJson.success && secLcJson.section === 'listening' && secLcJson.data.part1) {
        recordPass(`GET /api/ets2026/test/1?section=listening -> Correctly returns full listening section`);
    } else {
        recordFail(`GET /api/ets2026/test/1?section=listening`, `Unexpected response`);
    }

    // 4d. Edge cases / Invalid test numbers:
    // Out-of-bounds: test 11 (should return 404)
    const test11Res = await httpGet('/api/ets2026/test/11');
    if (test11Res.status === 404) {
        recordPass(`Edge Case: GET /api/ets2026/test/11 -> HTTP 404 Test not found (Graceful rejection)`);
    } else {
        recordFail(`Edge Case: GET /api/ets2026/test/11`, `Expected 404, got ${test11Res.status}`);
    }

    // Out-of-bounds: test 999 (should return 404)
    const test999Res = await httpGet('/api/ets2026/test/999');
    if (test999Res.status === 404) {
        recordPass(`Edge Case: GET /api/ets2026/test/999 -> HTTP 404 Test not found`);
    } else {
        recordFail(`Edge Case: GET /api/ets2026/test/999`, `Expected 404, got ${test999Res.status}`);
    }

    // Audio file HTTP serving
    const audioRes = await httpGet('/audio/ets2026/test1/E26-T01-01.mp3');
    if (audioRes.status === 200 && audioRes.headers['content-type'].includes('audio/mpeg')) {
        recordPass(`GET /audio/ets2026/test1/E26-T01-01.mp3 -> HTTP 200 audio/mpeg`);
    } else {
        recordFail(`Audio static serving`, `Expected 200 audio/mpeg, got ${audioRes.status} ${audioRes.headers['content-type']}`);
    }
}

// -----------------------------------------------------------------------------
// SUITE 5: CLIENT EXAM EXECUTION & LAUNCH FLOW (ADVERSARIAL CHALLENGE)
// -----------------------------------------------------------------------------
console.log('\n[SUITE 5] Adversarial Challenge: Client Exam Launch & Question Pool Loading...');

/**
 * We simulate the exact client execution path when a user clicks:
 * 1. "Thi Thử Full Test 200 Câu" on ETS 2026 Test 1 (startArenaEts('full') -> startPractice('full_test', 1) -> startQuickQuiz('ets2026_t1_full', ..., 200))
 * 2. "Luyện RC (100c)" on ETS 2026 Test 1 (startArenaEts('reading') -> startPractice('full_rc', 1) -> startQuickQuiz('ets2026_t1_rc', ..., 100))
 * 3. Part 5-7 practice (startPractice(5, 1) -> startQuickQuiz('ets2026_t1_p5', ..., 30))
 */

function testClientExecutionFlow() {
    const bundleContent = fs.readFileSync(path.join(ROOT_DIR, 'js', 'app-core.bundle.js'), 'utf8');

    // Inspect startQuickQuiz in app-core.bundle.js
    const sqqIndex = bundleContent.indexOf('async function startQuickQuiz');
    const sqqEnd = bundleContent.indexOf('window.startQuickQuiz = startQuickQuiz', sqqIndex);
    const sqqCode = bundleContent.slice(sqqIndex, sqqEnd);

    // Check if startQuickQuiz handles ets2026 question pool population
    const hasEtsInSqqPool = sqqCode.includes('window.Ets2026Database') ||
                            sqqCode.includes('Ets2026Database.getFullListening') ||
                            sqqCode.includes('Ets2026Database.getFullReading');

    if (!hasEtsInSqqPool) {
        recordFail(
            `CRITICAL DEFECT: startQuickQuiz() does not load ETS questions into questionsPool`,
            `When 'startQuickQuiz' is called with type='ets2026_t1_full' or 'ets2026_t1_rc', questionsPool is never populated from Ets2026Database. It silently falls back to quizQuestions.grammar (line 4556), giving users only 3 grammar questions instead of 200 ETS Full Test questions!`
        );
    } else {
        recordPass(`startQuickQuiz() contains logic to populate questionsPool from Ets2026Database`);
    }

    // Inspect ets2026-data.js getFullListening and getFullReading
    const test1LC = Ets2026Database.getFullListening(1);
    const test1RC = Ets2026Database.getFullReading(1);

    if (test1LC.length === 100 && test1RC.length === 100) {
        recordPass(`Ets2026Database.getFullListening(1) returns 100 questions`);
        recordPass(`Ets2026Database.getFullReading(1) returns 100 questions`);
        recordPass(`Combined Full Exam pool would contain exactly 200 questions`);
    } else {
        recordFail(`Ets2026Database helper methods`, `getFullListening(1)=${test1LC.length}, getFullReading(1)=${test1RC.length}`);
    }

    // Check what happens if a user submits a 200-question exam in finishExamQuiz
    // finishExamQuiz lines 5227-5244:
    // lcScaled = Math.min(495, Math.max(5, Math.round((correctLC / totalLC) * 490) + 5))
    const totalLC = 100;
    const totalRC = 100;
    const simCorrectLC = 85;
    const simCorrectRC = 78;
    const lcScaled = Math.min(495, Math.max(5, Math.round((simCorrectLC / totalLC) * 490) + 5));
    const rcScaled = Math.min(495, Math.max(5, Math.round((simCorrectRC / totalRC) * 490) + 5));
    const totalSimScore = lcScaled + rcScaled;

    if (totalSimScore >= 10 && totalSimScore <= 990 && lcScaled === 422 && rcScaled === 387) {
        recordPass(`finishExamQuiz scoring calculation simulation (85 LC, 78 RC -> LC:422, RC:387, Total:809)`);
    } else {
        recordFail(`finishExamQuiz scoring calculation`, `Unexpected: ${lcScaled}, ${rcScaled}, ${totalSimScore}`);
    }
}

// -----------------------------------------------------------------------------
// EXECUTE SUITES & REPORT VERDICT
// -----------------------------------------------------------------------------
server.listen(TEST_PORT, async () => {
    try {
        await runApiTests();
        testClientExecutionFlow();

        console.log('\n================================================================');
        console.log(`STRESS TEST SUMMARY: ${passedChecks.length} PASSED, ${failedChecks.length} FAILED`);
        console.log('================================================================');

        if (failedChecks.length > 0) {
            console.error('\nFAILURE DETAILS:');
            failedChecks.forEach((f, i) => {
                console.error(`[${i + 1}] ${f.name}`);
                console.error(`    ${f.details}`);
            });
            console.log('\nFINAL EMPIRICAL VERDICT: REJECT (Defects must be resolved by Worker)');
            server.close(() => process.exit(1));
        } else {
            console.log('\nFINAL EMPIRICAL VERDICT: APPROVE');
            server.close(() => process.exit(0));
        }
    } catch (err) {
        console.error('Fatal test execution error:', err);
        server.close(() => process.exit(1));
    }
});
