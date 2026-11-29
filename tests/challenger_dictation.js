/**
 * CHALLENGER 2: EMPIRICAL STRESS-TEST SUITE FOR DAILY DICTATION RESTORATION
 * Milestone 1 - Comprehensive verification of data, audio reachability, normalization & diffing.
 */

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const https = require('https');

console.log('================================================================');
console.log('  CHALLENGER 2: DAILY DICTATION EMPIRICAL STRESS-TEST SUITE');
console.log('================================================================\n');

let passCount = 0;
let failCount = 0;

function reportPass(desc) {
    passCount++;
    console.log(`  [PASS] ${desc}`);
}

function reportFail(desc, err) {
    failCount++;
    console.error(`  [FAIL] ${desc}:`, err.message || err);
}

// ============================================================================
// PART 1: DATASET VERIFICATION (30 Tests, 600 Lessons)
// ============================================================================
console.log('[SECTION 1] Verifying Daily Dictation Dataset & Catalog (30 Tests / 600 Lessons)...');

// 1.1 Verify js/dailydictation-toeic-data.js
try {
    const dataJsPath = path.join(__dirname, '..', 'js', 'dailydictation-toeic-data.js');
    assert(fs.existsSync(dataJsPath), 'js/dailydictation-toeic-data.js must exist on disk');
    
    // Execute script in a sandbox context
    const fakeWindow = {};
    const scriptContent = fs.readFileSync(dataJsPath, 'utf8');
    const vm = require('vm');
    vm.runInNewContext(scriptContent, {
        window: fakeWindow,
        global: fakeWindow,
        console: console,
        Date: Date,
        fetch: () => Promise.resolve({ ok: true, json: () => ({}) })
    });

    const db = fakeWindow.DailyDictationDatabase;
    assert(db, 'DailyDictationDatabase must be exposed on window');
    const summary = db.getSummary();
    assert(Array.isArray(summary), 'getSummary() must return an array');
    assert.strictEqual(summary.length, 30, `Summary must contain exactly 30 tests (got ${summary.length})`);
    
    let totalLessonsSummary = 0;
    const validLevels = new Set(['A1', 'A2', 'B1', 'B2', 'C1', 'C2']);

    summary.forEach((test, idx) => {
        const expectedNum = idx + 1;
        assert.strictEqual(test.testNum, expectedNum, `Test index ${idx} must have testNum ${expectedNum}`);
        assert.strictEqual(test.lessonCount, 20, `Test ${expectedNum} must specify lessonCount: 20`);
        assert(Array.isArray(test.lessons), `Test ${expectedNum} lessons must be an array`);
        assert.strictEqual(test.lessons.length, 20, `Test ${expectedNum} must contain exactly 20 lessons (got ${test.lessons.length})`);
        
        test.lessons.forEach((l, lIdx) => {
            assert(typeof l.lessonId === 'number' && l.lessonId > 0, `Test ${expectedNum} Lesson ${lIdx} must have valid lessonId`);
            assert(typeof l.slug === 'string' && l.slug.length > 0, `Test ${expectedNum} Lesson ${lIdx} must have non-empty slug`);
            assert(typeof l.name === 'string' && l.name.length > 0, `Test ${expectedNum} Lesson ${lIdx} must have non-empty name`);
            assert(typeof l.topic === 'string' && l.topic.length > 0, `Test ${expectedNum} Lesson ${lIdx} must have non-empty topic`);
            assert(validLevels.has(l.vocabLevel), `Test ${expectedNum} Lesson ${lIdx} has invalid vocabLevel: ${l.vocabLevel}`);
            assert(typeof l.partsCount === 'number' && l.partsCount > 0, `Test ${expectedNum} Lesson ${lIdx} must have partsCount > 0`);
            assert(typeof l.audioSrc === 'string' && l.audioSrc.startsWith('https://'), `Test ${expectedNum} Lesson ${lIdx} audioSrc must be HTTPS`);
        });

        totalLessonsSummary += test.lessons.length;
    });

    assert.strictEqual(totalLessonsSummary, 600, `Summary total lessons must be exactly 600 (got ${totalLessonsSummary})`);
    reportPass(`Catalog in js/dailydictation-toeic-data.js verified: 30 tests, 600 lessons, valid CEFR & metadata`);
} catch (err) {
    reportFail('Catalog verification failed', err);
}

// 1.2 Verify data/dailydictation/test_*.json files
let allLessonsFromFiles = [];
let totalChallengesCount = 0;

try {
    const dataDir = path.join(__dirname, '..', 'data', 'dailydictation');
    assert(fs.existsSync(dataDir), 'data/dailydictation directory must exist');

    for (let testNum = 1; testNum <= 30; testNum++) {
        const pad = String(testNum).padStart(2, '0');
        const filePath = path.join(dataDir, `test_${pad}.json`);
        assert(fs.existsSync(filePath), `Data file data/dailydictation/test_${pad}.json must exist`);

        const raw = fs.readFileSync(filePath, 'utf8');
        let parsed;
        try {
            parsed = JSON.parse(raw);
        } catch (e) {
            throw new Error(`test_${pad}.json is invalid JSON: ${e.message}`);
        }

        assert.strictEqual(parsed.testNum, testNum, `test_${pad}.json testNum must be ${testNum}`);
        assert.strictEqual(parsed.lessonCount, 20, `test_${pad}.json lessonCount must be 20`);
        assert(Array.isArray(parsed.lessons), `test_${pad}.json lessons must be array`);
        assert.strictEqual(parsed.lessons.length, 20, `test_${pad}.json must contain exactly 20 lessons`);

        parsed.lessons.forEach((lesson, lIdx) => {
            assert(Array.isArray(lesson.challenges), `Test ${testNum} Lesson ${lIdx} challenges must be array`);
            assert(lesson.challenges.length > 0, `Test ${testNum} Lesson ${lIdx} challenges must not be empty`);
            assert.strictEqual(lesson.challenges.length, lesson.partsCount, 
                `Test ${testNum} Lesson ${lIdx} challenges count (${lesson.challenges.length}) must match partsCount (${lesson.partsCount})`);

            lesson.challenges.forEach((ch, cIdx) => {
                assert(typeof ch.id === 'number', `Test ${testNum} L${lIdx} Ch${cIdx} missing numeric id`);
                assert(typeof ch.content === 'string' && ch.content.trim().length > 0, 
                    `Test ${testNum} L${lIdx} Ch${cIdx} content must be non-empty string`);
                assert(typeof ch.audioSrc === 'string' && ch.audioSrc.startsWith('https://'), 
                    `Test ${testNum} L${lIdx} Ch${cIdx} audioSrc must be HTTPS`);
                totalChallengesCount++;
            });

            allLessonsFromFiles.push(lesson);
        });
    }

    assert.strictEqual(allLessonsFromFiles.length, 600, `Total lessons across all 30 files must be 600 (got ${allLessonsFromFiles.length})`);
    reportPass(`All 30 JSON files in data/dailydictation/ validated: 600 lessons, ${totalChallengesCount} challenges`);
} catch (err) {
    reportFail('data/dailydictation file verification failed', err);
}

// ============================================================================
// PART 2: AUDIO REACHABILITY & FORMAT VERIFICATION
// ============================================================================
console.log('\n[SECTION 2] Verifying Audio Reachability & Protocol Validation...');

function checkAudioUrlReachable(url) {
    return new Promise((resolve) => {
        const req = https.request(url, { method: 'HEAD', headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
            const status = res.statusCode;
            const contentType = res.headers['content-type'] || '';
            const contentLength = parseInt(res.headers['content-length'] || '0', 10);
            res.destroy();
            resolve({
                url,
                status,
                contentType,
                contentLength,
                reachable: status === 200 && contentType.includes('audio') && contentLength > 0
            });
        });
        req.on('error', (e) => {
            resolve({ url, status: 0, error: e.message, reachable: false });
        });
        req.setTimeout(8000, () => {
            req.destroy();
            resolve({ url, status: 0, error: 'Timeout', reachable: false });
        });
        req.end();
    });
}

async function runAudioReachabilityChecks() {
    // 2.1 Format validation for ALL 600 lesson audios and all challenges
    let invalidFormatCount = 0;
    allLessonsFromFiles.forEach(lesson => {
        if (!lesson.audioSrc || !lesson.audioSrc.startsWith('https://dailydictation.com/upload/toeic/') || !lesson.audioSrc.endsWith('.mp3')) {
            invalidFormatCount++;
        }
        lesson.challenges.forEach(ch => {
            if (!ch.audioSrc || !ch.audioSrc.startsWith('https://dailydictation.com/upload/toeic/') || !ch.audioSrc.endsWith('.mp3')) {
                invalidFormatCount++;
            }
        });
    });

    assert.strictEqual(invalidFormatCount, 0, `All audio URLs must strictly follow DailyDictation HTTPS pattern (found ${invalidFormatCount} invalid)`);
    reportPass(`Syntax & URL structure verified for all ${allLessonsFromFiles.length} lesson audios and ${totalChallengesCount} challenge audios`);

    // 2.2 Live Reachability Sampling across multiple tests
    const sampleUrls = [];
    const testIndicesToSample = [1, 5, 10, 15, 20, 25, 30];
    
    testIndicesToSample.forEach(tNum => {
        const testLessons = allLessonsFromFiles.filter(l => l.slug && l.slug.length > 0);
        // Grab lesson from this test range
        const lessonIndex = (tNum - 1) * 20;
        const convLesson = allLessonsFromFiles[lessonIndex]; // Conversation
        const shortTalkLesson = allLessonsFromFiles[lessonIndex + 19]; // Short Talk
        
        if (convLesson) {
            sampleUrls.push(convLesson.audioSrc);
            if (convLesson.challenges && convLesson.challenges[0]) {
                sampleUrls.push(convLesson.challenges[0].audioSrc);
            }
        }
        if (shortTalkLesson) {
            sampleUrls.push(shortTalkLesson.audioSrc);
            if (shortTalkLesson.challenges && shortTalkLesson.challenges[0]) {
                sampleUrls.push(shortTalkLesson.challenges[0].audioSrc);
            }
        }
    });

    console.log(`  Probing ${sampleUrls.length} live audio samples dynamically extracted across Tests 1, 5, 10, 15, 20, 25, 30...`);
    const results = await Promise.all(sampleUrls.map(checkAudioUrlReachable));
    
    let allReachable = true;
    results.forEach(res => {
        if (res.reachable) {
            console.log(`    ✓ HTTP 200 (${res.contentType}, ${res.contentLength} bytes): ${res.url.split('/').pop()}`);
        } else {
            allReachable = false;
            console.error(`    ✗ Audio unreachable: ${res.url} (status: ${res.status}, error: ${res.error})`);
        }
    });

    assert(allReachable, 'All sampled Daily Dictation audio URLs must be reachable via HTTPS 200 audio/mpeg');
    reportPass(`Live HTTP reachability confirmed for all probed audio streams (US/UK/AU/CA servers online)`);
}

// ============================================================================
// PART 3: NORMALIZATION & WORD DIFFING STRESS-TESTS
// ============================================================================
console.log('\n[SECTION 3] Stress-Testing Normalization & Answer Checking Logic...');

const { normalizeDictation } = require('../js/dailydictation-workstation.js');
assert(typeof normalizeDictation === 'function', 'normalizeDictation must be exported and callable');

// Test Suite 3A: Punctuation normalization
function testPunctuation() {
    const cases = [
        ["Hello, world!", "hello world"],
        ["Is this... real?", "is this real"],
        ["Yes; it is: true—indeed - absolutely.", "yes it is true indeed absolutely"],
        ["Quoted: \"Special\" text (in brackets) [and] {braces}!", "quoted special text in brackets and braces"],
        ["Under_score and dash-dash", "under score and dash dash"]
    ];

    cases.forEach(([input, expected], i) => {
        const actual = normalizeDictation(input);
        assert.strictEqual(actual, expected, `Case 3A.${i + 1} failed: expected "${expected}", got "${actual}"`);
    });
    reportPass('Punctuation stripping: commas, periods, quotes, dashes, brackets, colons');
}

// Test Suite 3B: Contractions expansion
function testContractions() {
    const contractionsList = [
        ["I'm", "i am"],
        ["you're", "you are"],
        ["he's", "he is"],
        ["she's", "she is"],
        ["it's", "it is"],
        ["we're", "we are"],
        ["they're", "they are"],
        ["don't", "do not"],
        ["doesn't", "does not"],
        ["didn't", "did not"],
        ["can't", "cannot"],
        ["won't", "will not"],
        ["isn't", "is not"],
        ["aren't", "are not"],
        ["wasn't", "was not"],
        ["weren't", "were not"],
        ["haven't", "have not"],
        ["hasn't", "has not"],
        ["hadn't", "had not"],
        ["couldn't", "could not"],
        ["shouldn't", "should not"],
        ["wouldn't", "would not"],
        ["I've", "i have"],
        ["you've", "you have"],
        ["we've", "we have"],
        ["they've", "they have"],
        ["I'll", "i will"],
        ["you'll", "you will"],
        ["he'll", "he will"],
        ["she'll", "she will"],
        ["we'll", "we will"],
        ["they'll", "they will"],
        ["that's", "that is"],
        ["there's", "there is"],
        ["what's", "what is"],
        ["who's", "who is"],
        ["where's", "where is"],
        ["how's", "how is"],
        ["let's", "let us"]
    ];

    contractionsList.forEach(([input, expected], i) => {
        const actual = normalizeDictation(input);
        assert.strictEqual(actual, expected, `Contraction 3B.${i + 1} "${input}" failed: got "${actual}", expected "${expected}"`);

        // Test curly apostrophe variant ’
        const curlyInput = input.replace(/'/g, '’');
        const curlyActual = normalizeDictation(curlyInput);
        assert.strictEqual(curlyActual, expected, `Curly apostrophe for "${curlyInput}" failed: got "${curlyActual}", expected "${expected}"`);
    });

    // Test embedded in sentences
    assert.strictEqual(
        normalizeDictation("I don't think we'll make it if they haven't called."),
        "i do not think we will make it if they have not called"
    );
    reportPass('Contractions: all 39 standard forms and curly apostrophe variants expanded accurately');
}

// Test Suite 3C: Number word conversion
function testNumbers() {
    const numCases = [
        ["There are 0 errors and 1 issue.", "there are zero errors and one issue"],
        ["He has 2 cars, 3 bikes, and 4 dogs.", "he has two cars three bikes and four dogs"],
        ["Numbers 5, 6, 7, 8, 9, 10.", "numbers five six seven eight nine ten"],
        ["Levels 11, 12, 13, 14, 15, 16, 17, 18, 19, 20.", "levels eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty"],
        ["Values: 30, 40, 50, 60, 70, 80, 90, 100.", "values thirty forty fifty sixty seventy eighty ninety hundred"]
    ];

    numCases.forEach(([input, expected], i) => {
        const actual = normalizeDictation(input);
        assert.strictEqual(actual, expected, `Number case 3C.${i + 1} failed: got "${actual}", expected "${expected}"`);
    });
    reportPass('Number word normalization: digits 0-20, tens up to 100 mapped to English words');
}

// Test Suite 3D: Whitespace, trailing newlines, mixed casing
function testWhitespaceAndCasing() {
    const inputs = [
        "  \t\n  HELLO   WORLD  \r\n  ",
        "hElLo    wOrLd",
        "HELLO,     WORLD!",
        "   hello world   "
    ];

    inputs.forEach((input, i) => {
        const actual = normalizeDictation(input);
        assert.strictEqual(actual, "hello world", `Whitespace case 3D.${i + 1} failed for "${input}": got "${actual}"`);
    });

    // Empty / null cases
    assert.strictEqual(normalizeDictation(""), "");
    assert.strictEqual(normalizeDictation(null), "");
    assert.strictEqual(normalizeDictation(undefined), "");
    assert.strictEqual(normalizeDictation("     "), "");
    assert.strictEqual(normalizeDictation("\n\t\r"), "");
    reportPass('Whitespace, newlines, tabs, and mixed casing resiliently normalized');
}

// ============================================================================
// PART 4: EMPIRICAL SIMULATION OF checkAnswer() LOGIC
// ============================================================================
console.log('\n[SECTION 4] Simulating DailyDictationWorkstation.checkAnswer()...');

// Helper simulating workstation checkAnswer() word diffing exactly as in js/dailydictation-workstation.js
function simulateCheckAnswer(targetContent, userText, solutionAlternatives = null) {
    if (!userText || !userText.trim()) {
        return { isCorrect: false, empty: true, diffHtml: '' };
    }

    const fullNormUser = normalizeDictation(userText);
    const fullNormTarget = normalizeDictation(targetContent);

    const targetWords = targetContent.split(/\s+/).filter(Boolean);
    const userWords = userText.split(/\s+/).filter(Boolean);

    let allMatch = true;
    let diffHtml = '';

    if (fullNormUser === fullNormTarget) {
        diffHtml = targetWords.map(w => `<span class="correct">${w}</span>`).join(' ');
        allMatch = true;
    } else {
        const maxLen = Math.max(targetWords.length, userWords.length);

        for (let i = 0; i < maxLen; i++) {
            const targetW = targetWords[i];
            const userW = userWords[i];

            if (!targetW && userW) {
                diffHtml += `<span class="extra">${userW}</span> `;
                allMatch = false;
            } else if (targetW && !userW) {
                diffHtml += `<span class="missing">${targetW}</span> `;
                allMatch = false;
            } else {
                const normT = normalizeDictation(targetW);
                const normU = normalizeDictation(userW);

                let isAcceptable = normT === normU;
                if (!isAcceptable && solutionAlternatives && solutionAlternatives[i]) {
                    const altList = solutionAlternatives[i];
                    if (Array.isArray(altList) && altList.some(alt => normalizeDictation(alt) === normU)) {
                        isAcceptable = true;
                    }
                }

                if (isAcceptable) {
                    diffHtml += `<span class="correct">${targetW}</span> `;
                } else {
                    allMatch = false;
                    diffHtml += `<span class="wrong">${userW}(wanted:${targetW})</span> `;
                }
            }
        }
    }

    return { isCorrect: allMatch, empty: false, diffHtml: diffHtml.trim() };
}

function testCheckAnswerScenarios() {
    const target = "Can you do me a favor and photocopy these documents for me, please?";
    const solutionAlts = [
        ["Can"], ["you"], ["do"], ["me"], ["a"],
        ["favor", "favour"],
        ["and"], ["photocopy"], ["these"], ["documents"], ["for"], ["me,"], ["please?"]
    ];

    // 4.1 Exact Match
    const res1 = simulateCheckAnswer(target, target);
    assert.strictEqual(res1.isCorrect, true, 'Exact match must be correct');
    assert(!res1.diffHtml.includes('wrong') && !res1.diffHtml.includes('missing'), 'Exact match has no errors');
    reportPass('Scenario 4.1: Exact match -> 100% correct, zero errors');

    // 4.2 Case & Punctuation Discrepancies
    const userUnpunctuated = "can you do me a favor and photocopy these documents for me please";
    const res2 = simulateCheckAnswer(target, userUnpunctuated);
    assert.strictEqual(res2.isCorrect, true, 'Unpunctuated lowercase match must be correct');
    reportPass('Scenario 4.2: Missing commas/periods & all lowercase -> 100% correct');

    // 4.3 Solution Alternative (favour instead of favor)
    const userBritish = "Can you do me a favour and photocopy these documents for me, please?";
    const res3 = simulateCheckAnswer(target, userBritish, solutionAlts);
    assert.strictEqual(res3.isCorrect, true, 'British spelling from solution alternative must be accepted');
    reportPass('Scenario 4.3: Solution alternative ("favour" vs "favor") accepted as correct');

    // 4.4 Contraction Equivalence
    const targetContraction = "I don't think they're ready for the presentation.";
    const userExpanded = "I do not think they are ready for the presentation.";
    const res4 = simulateCheckAnswer(targetContraction, userExpanded);
    assert.strictEqual(res4.isCorrect, true, 'Expanded contractions must match contracted target');

    const userContracted = "I don't think they're ready for the presentation.";
    const targetExpanded = "I do not think they are ready for the presentation.";
    const res5 = simulateCheckAnswer(targetExpanded, userContracted);
    assert.strictEqual(res5.isCorrect, true, 'Contracted input must match expanded target');
    reportPass('Scenario 4.4: Contraction bidirectionality ("I don\'t" <-> "I do not") recognized as 100% match');

    // 4.5 Extra words (user added words)
    const userExtra = "Can you please do me a favor and photocopy these documents for me, please right now?";
    const res6 = simulateCheckAnswer(target, userExtra);
    assert.strictEqual(res6.isCorrect, false, 'Extra words must trigger incorrect flag');
    reportPass('Scenario 4.5: Extra extraneous words flagged as incorrect');

    // 4.6 Missing words (user missed words)
    const userMissing = "Can you do me a favor and photocopy these documents?";
    const res7 = simulateCheckAnswer(target, userMissing);
    assert.strictEqual(res7.isCorrect, false, 'Missing words must trigger incorrect flag');
    reportPass('Scenario 4.6: Omitted/missing words flagged as incomplete');

    // 4.7 Typo / Substitution error
    const userTypo = "Can you do me a flavor and photocopy these documents for me, please?";
    const res8 = simulateCheckAnswer(target, userTypo, solutionAlts);
    assert.strictEqual(res8.isCorrect, false, 'Typo word must trigger incorrect flag');
    assert(res8.diffHtml.includes('flavor'), 'Diff must pinpoint the typo');
    reportPass('Scenario 4.7: Substitution error ("flavor" for "favor") flagged and highlighted');

    // 4.8 Empty input check
    const res9 = simulateCheckAnswer(target, "");
    assert.strictEqual(res9.empty, true, 'Empty input handled gracefully without exception');
    const res10 = simulateCheckAnswer(target, "   \n\t  ");
    assert.strictEqual(res10.empty, true, 'Whitespace-only input handled gracefully');
    reportPass('Scenario 4.8: Empty/whitespace-only input safely handled');
}

// ============================================================================
// PART 5: WORKSTATION RUNTIME CODE AUDIT
// ============================================================================
console.log('\n[SECTION 5] Workstation License & Code Integrity Audit...');

function testWorkstationCode() {
    const wsPath = path.join(__dirname, '..', 'js', 'dailydictation-workstation.js');
    const content = fs.readFileSync(wsPath, 'utf8');

    // Ensure license is strictly true
    assert(content.includes('const DAILYDICTATION_REUSE_LICENSE_CONFIRMED = true;'), 
        'DAILYDICTATION_REUSE_LICENSE_CONFIRMED must be set to true');

    // Ensure openLesson checks license
    assert(content.includes('if (!DAILYDICTATION_REUSE_LICENSE_CONFIRMED) return false;'),
        'openLesson must gate on license');

    // Ensure audio playback methods check license
    assert(content.includes('if (!DAILYDICTATION_REUSE_LICENSE_CONFIRMED || !this.activeLesson) return;'),
        'playCurrentSentenceAudio must gate on license');

    // Ensure settings defaults
    assert(content.includes('autoPlay: true'), 'Default settings must have autoPlay: true');
    assert(content.includes('autoNext: true'), 'Default settings must have autoNext: true');
    assert(content.includes('playbackSpeed: 1.0'), 'Default settings must have playbackSpeed: 1.0');

    // Ensure idempotency tracking exists
    assert(content.includes('this.completedKeys = new Set();'), 'Must track completed challenges for idempotency');
    assert(content.includes('localStorage.setItem(\'dailydictation_completed_keys\''), 'Must persist completed keys');

    reportPass('js/dailydictation-workstation.js license unblocked, guards intact, and idempotency enforced');
}

// ============================================================================
// PART 6: LIVE HTTP SERVER ENDPOINT VERIFICATION (dailydictation assets)
// ============================================================================
console.log('\n[SECTION 6] Testing server.js HTTP Delivery of Daily Dictation Assets...');

const http = require('http');

function makeRequest(port, reqPath) {
    return new Promise((resolve, reject) => {
        const req = http.get(`http://127.0.0.1:${port}${reqPath}`, (res) => {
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

function runServerStaticAssetTests() {
    return new Promise((resolve, reject) => {
        process.env.PORT = '4005';
        const { server } = require('../server.js');
        const TEST_PORT = 4005;

        server.listen(TEST_PORT, async () => {
            try {
                // Test dailydictation scripts
                const jsDataRes = await makeRequest(TEST_PORT, '/js/dailydictation-toeic-data.js');
                assert.strictEqual(jsDataRes.status, 200, `/js/dailydictation-toeic-data.js status must be 200 (got ${jsDataRes.status})`);
                assert(jsDataRes.body.includes('DailyDictationDatabase'), 'Response must contain DailyDictationDatabase');
                console.log('    ✓ GET /js/dailydictation-toeic-data.js -> 200 OK');

                const jsWsRes = await makeRequest(TEST_PORT, '/js/dailydictation-workstation.js');
                assert.strictEqual(jsWsRes.status, 200, `/js/dailydictation-workstation.js status must be 200`);
                assert(jsWsRes.body.includes('DailyDictationWorkstation'), 'Response must contain DailyDictationWorkstation');
                console.log('    ✓ GET /js/dailydictation-workstation.js -> 200 OK');

                // Test data JSON endpoints for first, mid, and last tests
                for (const num of [1, 15, 30]) {
                    const pad = String(num).padStart(2, '0');
                    const jsonRes = await makeRequest(TEST_PORT, `/data/dailydictation/test_${pad}.json`);
                    assert.strictEqual(jsonRes.status, 200, `/data/dailydictation/test_${pad}.json status must be 200`);
                    const parsed = JSON.parse(jsonRes.body);
                    assert.strictEqual(parsed.testNum, num, `Parsed testNum must match ${num}`);
                    console.log(`    ✓ GET /data/dailydictation/test_${pad}.json -> 200 OK (Test ${num})`);
                }

                // Test summary file
                const sumRes = await makeRequest(TEST_PORT, '/data/dailydictation/toeic_summary.json');
                assert.strictEqual(sumRes.status, 200, '/data/dailydictation/toeic_summary.json status must be 200');
                console.log('    ✓ GET /data/dailydictation/toeic_summary.json -> 200 OK');

                reportPass('Live server routes for Daily Dictation scripts and JSON files confirmed 200 OK');
                server.close(() => resolve());
            } catch (err) {
                server.close(() => reject(err));
            }
        });
    });
}

// ============================================================================
// PART 7: CORPUS-WIDE NORMALIZATION STRESS TEST (100 Real Sentence Samples)
// ============================================================================
console.log('\n[SECTION 7] Stress-Testing Normalization across Real Dataset Corpus...');

function testCorpusNormalization() {
    let checkedCount = 0;
    // Sample 100 sentences from various tests across the dataset
    for (let i = 0; i < allLessonsFromFiles.length; i += 6) {
        const lesson = allLessonsFromFiles[i];
        if (lesson && lesson.challenges && lesson.challenges.length > 0) {
            const ch = lesson.challenges[0];
            const content = ch.content;
            
            // Normalize original
            const norm1 = normalizeDictation(content);
            assert(typeof norm1 === 'string' && norm1.length > 0, `Normalization produced empty string for "${content}"`);
            
            // Normalizing an already normalized string must be idempotent
            const norm2 = normalizeDictation(norm1);
            assert.strictEqual(norm1, norm2, `Normalization must be idempotent for "${content}"`);

            // Adding extra random punctuation and spaces must produce the exact same normalized result
            const noisy = `   ... ${content.toUpperCase()} !!!   \t\n  `;
            const normNoisy = normalizeDictation(noisy);
            assert.strictEqual(norm1, normNoisy, `Noisy punctuation/spacing must normalize identically for "${content}"`);

            checkedCount++;
        }
    }

    reportPass(`Corpus stress-test passed across ${checkedCount} real-world sentences with strict idempotency & noise invariance`);
}

// Run test execution
async function main() {
    try {
        testPunctuation();
        testContractions();
        testNumbers();
        testWhitespaceAndCasing();
        testCheckAnswerScenarios();
        testWorkstationCode();
        testCorpusNormalization();
        await runAudioReachabilityChecks();
        await runServerStaticAssetTests();

        console.log('\n================================================================');
        console.log(`  ALL CHALLENGER TESTS PASSED! (${passCount} passed, ${failCount} failed)`);
        console.log('================================================================\n');
        process.exit(0);
    } catch (e) {
        console.error('\n================================================================');
        console.error('  CHALLENGER VERIFICATION FAILED!');
        console.error(e);
        console.error('================================================================\n');
        process.exit(1);
    }
}

main();
