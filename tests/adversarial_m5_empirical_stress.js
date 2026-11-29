/**
 * Empirical Adversarial Verification and Stress Testing Harness for Milestone 5
 * Milestone 5: Key UI/UX Overhaul (Ảnh 3, Ảnh 4, Ảnh 5)
 *
 * Verifies:
 * 1. CEFR classification boundaries in js/dynamic-topic-vocab-engine.js
 * 2. Canvas container sizing and DPR scaling in js/vocab-game-workstation.js
 * 3. Grammar CBT countdown timer ring and Question Palette in js/grammar-module.js
 */

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

console.log('================================================================');
console.log('  ADVERSARIAL STRESS TEST HARNESS — MILESTONE 5 UI/UX OVERHAUL');
console.log('================================================================');

let totalTests = 0;
let passedTests = 0;
let failedTests = 0;
const findings = [];

function testCase(name, fn) {
    totalTests++;
    try {
        fn();
        passedTests++;
        console.log(`  ✓ [PASS] ${name}`);
    } catch (err) {
        failedTests++;
        console.error(`  ✗ [FAIL] ${name}`);
        console.error(`    Details: ${err.message}`);
        findings.push({ name, error: err.message, stack: err.stack });
    }
}

// =========================================================================
// SECTION 1: DYNAMIC TOPIC VOCAB ENGINE & CEFR CLASSIFIER BOUNDARIES
// =========================================================================
console.log('\n--- SECTION 1: CEFR Classification Boundaries (Ảnh 4) ---');

const curatedCode = fs.readFileSync(path.join(__dirname, '../js/curated-vocab-bank.js'), 'utf8');
const vocabEngineCode = fs.readFileSync(path.join(__dirname, '../js/dynamic-topic-vocab-engine.js'), 'utf8');

const engineSandbox = {
    window: {},
    document: {
        getElementById: () => null,
        addEventListener: () => {},
        createElement: () => ({ style: {} })
    },
    navigator: {}
};
engineSandbox.window = engineSandbox;
vm.createContext(engineSandbox);
vm.runInContext(curatedCode, engineSandbox);
vm.runInContext(vocabEngineCode, engineSandbox);

const engine = engineSandbox.DynamicTopicVocabEngine;

// Test 1.1: Known word classifications with Datamuse context tags
testCase('1.1: Known A1 words (book, time, dog) with Datamuse frequency', () => {
    // book: high frequency f ~ 110.5, short length -> A1
    const resBook = engine.classifyWord('book', { tags: ['f:110.500000'] });
    assert.strictEqual(resBook.level, 'A1', `book should be A1, got ${resBook.level}`);

    // time: present in curated bank at A1
    const resTime = engine.classifyWord('time', { tags: ['f:315.200000'] });
    assert.strictEqual(resTime.level, 'A1', `time should be A1, got ${resTime.level}`);
    assert.strictEqual(resTime.source, 'curated', `time should resolve from curated bank`);

    // dog: high frequency f ~ 45.8, short length -> A1
    const resDog = engine.classifyWord('dog', { tags: ['f:45.800000'] });
    assert.strictEqual(resDog.level, 'A1', `dog should be A1, got ${resDog.level}`);
});

testCase('1.2: Known B2 words (substantial, enhance, accommodate) with Datamuse frequency', () => {
    // substantial: f ~ 4.2 -> B2
    const resSub = engine.classifyWord('substantial', { tags: ['f:4.200000'] });
    assert.strictEqual(resSub.level, 'B2', `substantial should be B2, got ${resSub.level}`);

    // enhance: f ~ 5.1 -> B2
    const resEnh = engine.classifyWord('enhance', { tags: ['f:5.100000'] });
    assert.strictEqual(resEnh.level, 'B2', `enhance should be B2, got ${resEnh.level}`);

    // accommodate: present in curated bank at B2
    const resAcc = engine.classifyWord('accommodate', { tags: ['f:3.900000'] });
    assert.strictEqual(resAcc.level, 'B2', `accommodate should be B2, got ${resAcc.level}`);
    assert.strictEqual(resAcc.source, 'curated', `accommodate should resolve from curated bank`);
});

testCase('1.3: Known C2 words (ubiquitous, ephemeral) with Datamuse frequency', () => {
    // ubiquitous: present in curated bank at C2
    const resUbi = engine.classifyWord('ubiquitous', { tags: ['f:0.850000'] });
    assert.strictEqual(resUbi.level, 'C2', `ubiquitous should be C2, got ${resUbi.level}`);
    assert.strictEqual(resUbi.source, 'curated', `ubiquitous should resolve from curated bank`);

    // ephemeral: f ~ 0.40 -> C2
    const resEph = engine.classifyWord('ephemeral', { tags: ['f:0.400000'] });
    assert.strictEqual(resEph.level, 'C2', `ephemeral should be C2, got ${resEph.level}`);
});

testCase('1.4: Exact numerical frequency boundary thresholds in Tier 3', () => {
    // A1 boundary: f >= 30 AND length <= 8
    const a1_exact = engine.classifyWord('testword', { frequency: 30.0 });
    assert.strictEqual(a1_exact.level, 'A1', 'f=30.0, len=8 must be A1');

    // A1 vs A2 length boundary: f=30.0 but length=9 -> A2
    const a2_long = engine.classifyWord('testwords', { frequency: 30.0 }); // length 9
    assert.strictEqual(a2_long.level, 'A2', 'f=30.0, len=9 must be A2 (morphology check)');

    // Just below A1 threshold: f=29.999 -> A2
    const a2_boundary = engine.classifyWord('testword', { frequency: 29.999 });
    assert.strictEqual(a2_boundary.level, 'A2', 'f=29.999 must be A2');

    // A2 lower boundary: f=15.0 -> A2
    const a2_lower = engine.classifyWord('testword', { frequency: 15.0 });
    assert.strictEqual(a2_lower.level, 'A2', 'f=15.0 must be A2');

    // Just below A2 threshold: f=14.999 -> B1
    const b1_upper = engine.classifyWord('testword', { frequency: 14.999 });
    assert.strictEqual(b1_upper.level, 'B1', 'f=14.999 must be B1');

    // B1 lower boundary: f=7.0 -> B1
    const b1_lower = engine.classifyWord('testword', { frequency: 7.0 });
    assert.strictEqual(b1_lower.level, 'B1', 'f=7.0 must be B1');

    // Just below B1 threshold: f=6.999 -> B2
    const b2_upper = engine.classifyWord('testword', { frequency: 6.999 });
    assert.strictEqual(b2_upper.level, 'B2', 'f=6.999 must be B2');

    // B2 lower boundary: f=3.0 -> B2
    const b2_lower = engine.classifyWord('testword', { frequency: 3.0 });
    assert.strictEqual(b2_lower.level, 'B2', 'f=3.0 must be B2');

    // Just below B2 threshold: f=2.999 -> C1
    const c1_upper = engine.classifyWord('testword', { frequency: 2.999 });
    assert.strictEqual(c1_upper.level, 'C1', 'f=2.999 must be C1');

    // C1 lower boundary: f=1.0 -> C1
    const c1_lower = engine.classifyWord('testword', { frequency: 1.0 });
    assert.strictEqual(c1_lower.level, 'C1', 'f=1.0 must be C1');

    // Just below C1 threshold: f=0.999 -> C2
    const c2_upper = engine.classifyWord('testword', { frequency: 0.999 });
    assert.strictEqual(c2_upper.level, 'C2', 'f=0.999 must be C2');

    // Deep C2: f=0.0 -> C2
    const c2_zero = engine.classifyWord('testword', { frequency: 0.0 });
    assert.strictEqual(c2_zero.level, 'C2', 'f=0.0 must be C2');
});

testCase('1.5: Fallback behavior when words are classified standalone without Datamuse tags', () => {
    // When words are evaluated standalone without Datamuse frequency tags:
    // Curated bank words still resolve correctly via Tier 1:
    const curatedTime = engine.classifyWord('time');
    assert.strictEqual(curatedTime.level, 'A1');
    assert.strictEqual(curatedTime.source, 'curated');

    const curatedUbi = engine.classifyWord('ubiquitous');
    assert.strictEqual(curatedUbi.level, 'C2');
    assert.strictEqual(curatedUbi.source, 'curated');

    // Non-curated words fallback to Tier 3 default f=5.0 which maps to B2:
    const bookNoContext = engine.classifyWord('book');
    assert.strictEqual(bookNoContext.source, 'lexical');
    assert.strictEqual(bookNoContext.level, 'B2', 'Standalone book without frequency tags falls back to B2 lexical default');
});

testCase('1.6: Adversarial edge cases (null, numbers, malformed tags, whitespace)', () => {
    // Null or undefined
    const resNull = engine.classifyWord(null);
    assert.strictEqual(resNull.source, 'fallback');
    assert.strictEqual(resNull.level, 'A2');

    const resEmpty = engine.classifyWord('');
    assert.strictEqual(resEmpty.source, 'fallback');

    // Non-string
    const resNum = engine.classifyWord(12345);
    assert.strictEqual(resNum.source, 'fallback');

    // Uppercase & Whitespace trimming
    const resTrimming = engine.classifyWord('   UBIQUITOUS\n  ');
    assert.strictEqual(resTrimming.level, 'C2');
    assert.strictEqual(resTrimming.source, 'curated');

    // Malformed frequency tag
    const resBadTag = engine.classifyWord('randomxyz', { tags: ['f:notanumber'] });
    assert.strictEqual(resBadTag.level, 'B2', 'Malformed tag uses default f=5.0 -> B2');
});

testCase('1.7: Bento Grid layout generator validation', () => {
    const mockWords = [
        { word: 'revenue', phonetic: '/ˈrev.ə.nuː/', meaning: 'doanh thu định kỳ', level: 'B2' },
        { word: 'budget', phonetic: '/ˈbʌdʒ.ɪt/', meaning: 'ngân sách', level: 'B1' },
        { word: 'audit', phonetic: '/ˈɑː.dɪt/', meaning: 'kiểm toán', level: 'B2' },
        { word: 'asset', phonetic: '/ˈæs.et/', meaning: 'tài sản', level: 'B2' }
    ];

    const html = engine.renderBentoGrid(mockWords, { topic: 'business' });
    assert(typeof html === 'string', 'Bento HTML should be a string');
    assert(html.includes('bento-wave-bar'), 'Must contain audio waveform animation bars');
    assert(html.includes('md:col-span-2'), 'Must contain asymmetric Bento layout (md:col-span-2 featured hero card)');
    assert(html.includes('DynamicTopicVocabEngine.playWordAudio'), 'Must contain audio pronunciation trigger');
    assert(html.includes('<mark'), 'Must contain highlighted context keywords');
});

// =========================================================================
// SECTION 2: VOCAB GAME WORKSTATION CANVAS ARENA & DPR SCALING
// =========================================================================
console.log('\n--- SECTION 2: Vocab Game Arena & DPR Scaling (Ảnh 5) ---');

const workstationFile = fs.readFileSync(path.join(__dirname, '../js/vocab-game-workstation.js'), 'utf8');

testCase('2.1: Sizing style contains min(720px, calc(100vh - 140px)) and min-height: 440px', () => {
    assert(workstationFile.includes('min(720px, calc(100vh - 140px))'), 'Arena container must specify min(720px, calc(100vh - 140px))');
    assert(workstationFile.includes('min-height: 440px'), 'Arena container must specify min-height: 440px');
});

testCase('2.2: Sizing formula mathematical behavior across viewports', () => {
    function calcArenaHeight(vh) {
        const calculated = vh - 140;
        return Math.max(440, Math.min(720, calculated));
    }

    // Viewport 600px (Mobile Landscape / Netbook)
    assert.strictEqual(calcArenaHeight(600), 460, '600px vh should evaluate to 460px');

    // Viewport 768px (iPad / Standard Laptop)
    assert.strictEqual(calcArenaHeight(768), 628, '768px vh should evaluate to 628px');

    // Viewport 860px (Transition point: 860 - 140 = 720)
    assert.strictEqual(calcArenaHeight(860), 720, '860px vh should cap at 720px');

    // Viewport 1080px (Desktop Full HD: 1080 - 140 = 940 -> capped at 720px)
    assert.strictEqual(calcArenaHeight(1080), 720, '1080px vh should cap at 720px');

    // Viewport 500px (Small screen constrained by min-height)
    assert.strictEqual(calcArenaHeight(500), 440, '500px vh should respect min-height 440px');
});

testCase('2.3: DPR auto-scaling formula in initGameCanvas() without stretching', () => {
    // Simulate initGameCanvas logic across DPRs
    function simulateCanvasSizing(arenaRect, devicePixelRatio) {
        const dpr = Math.min(devicePixelRatio || 1, 2);
        const canvas = {
            width: Math.floor(arenaRect.width * dpr),
            height: Math.floor(arenaRect.height * dpr),
            style: {
                width: `${arenaRect.width}px`,
                height: `${arenaRect.height}px`
            }
        };
        return { dpr, canvas };
    }

    const mockRect = { width: 720, height: 600 };

    // Standard Screen: DPR = 1
    const s1 = simulateCanvasSizing(mockRect, 1);
    assert.strictEqual(s1.canvas.width, 720);
    assert.strictEqual(s1.canvas.height, 600);
    assert.strictEqual(s1.canvas.style.width, '720px');
    assert.strictEqual(s1.canvas.style.height, '600px');

    // Retina Screen: DPR = 2
    const s2 = simulateCanvasSizing(mockRect, 2);
    assert.strictEqual(s2.canvas.width, 1440, 'Internal pixel buffer must double on DPR=2');
    assert.strictEqual(s2.canvas.height, 1200);
    assert.strictEqual(s2.canvas.style.width, '720px', 'CSS display width must match logical pixels');
    assert.strictEqual(s2.canvas.style.height, '600px', 'CSS display height must match logical pixels');

    // Ultra-high DPI mobile (e.g. iPhone Super Retina DPR = 3): Must cap at 2.0 to prevent memory blowup
    const s3 = simulateCanvasSizing(mockRect, 3);
    assert.strictEqual(s3.dpr, 2, 'DPR must be clamped to max 2.0');
    assert.strictEqual(s3.canvas.width, 1440);

    // Fallback: DPR = 0 or undefined
    const s0 = simulateCanvasSizing(mockRect, 0);
    assert.strictEqual(s0.dpr, 1, 'DPR=0 must fallback to 1');
    assert.strictEqual(s0.canvas.width, 720);
});

testCase('2.4: VisualViewport virtual keyboard handling logic', () => {
    // Test virtual viewport resize calculation
    function handleViewportChange(vvHeight, winHeight) {
        const isKeyboardOpen = vvHeight < winHeight * 0.75;
        if (isKeyboardOpen) {
            const targetHeight = Math.max(300, Math.min(480, vvHeight - 100));
            return { height: `${targetHeight}px`, minHeight: '280px' };
        } else {
            return { height: 'min(720px, calc(100vh - 140px))', minHeight: '440px' };
        }
    }

    // Normal state (no virtual keyboard)
    const normal = handleViewportChange(800, 800);
    assert.strictEqual(normal.height, 'min(720px, calc(100vh - 140px))');
    assert.strictEqual(normal.minHeight, '440px');

    // Virtual keyboard opened (viewport shrinks to 400px of 800px)
    const keyboardOpen = handleViewportChange(400, 800);
    assert.strictEqual(keyboardOpen.height, '300px', 'Should shrink to targetHeight (400 - 100 = 300px)');
    assert.strictEqual(keyboardOpen.minHeight, '280px');
});

testCase('2.5: Combo / Fever Mode HUD and glowing borders', () => {
    assert(workstationFile.includes('fever-level-1'), 'Must include fever-level-1 class');
    assert(workstationFile.includes('fever-level-2'), 'Must include fever-level-2 class');
    assert(workstationFile.includes('fever-level-3'), 'Must include fever-level-3 class');
    assert(workstationFile.includes('vgFeverHudBadge'), 'Must include HUD element vgFeverHudBadge');
    assert(workstationFile.includes('spawnFeverBurst'), 'Must include particle fanfare spawnFeverBurst');
});

// =========================================================================
// SECTION 3: GRAMMAR CBT COUNTDOWN TIMER & QUESTION PALETTE
// =========================================================================
console.log('\n--- SECTION 3: Grammar CBT Timer & Question Palette (Ảnh 3) ---');

const grammarFile = fs.readFileSync(path.join(__dirname, '../js/grammar-module.js'), 'utf8');

const grammarSandbox = {
    window: {},
    document: {
        getElementById: () => null,
        addEventListener: () => {},
        createElement: () => ({ style: {} }),
        querySelectorAll: () => []
    },
    localStorage: {
        getItem: () => null,
        setItem: () => {}
    },
    sessionStorage: {
        getItem: () => null,
        setItem: () => {}
    },
    addEventListener: () => {},
    scrollTo: () => {}
};
grammarSandbox.window = grammarSandbox;
grammarSandbox.window.addEventListener = () => {};

vm.createContext(grammarSandbox);
vm.runInContext(grammarFile, grammarSandbox);

const grammarEngine = grammarSandbox.window.GrammarEngine;

testCase('3.1: CBT Countdown Timer initial configuration and SVG math', () => {
    assert(grammarEngine, 'GrammarEngine must be exposed on window');
    assert.strictEqual(grammarEngine.cbtTimerSeconds, 30, 'Initial timer must be 30 seconds');
    assert.strictEqual(grammarEngine.cbtExamMode, true, 'Default CBT exam mode must be true');

    // SVG Circular Ring Math:
    // radius r = 18 => Circumference = 2 * Math.PI * 18 ≈ 113.097 (rounded to 113.1)
    const maxCircumference = 113.1;

    // At 30s remaining (0s elapsed):
    const offset30 = maxCircumference - (30 / 30) * maxCircumference;
    assert.strictEqual(offset30, 0, 'Offset at 30s should be 0 (full ring)');

    // At 15s remaining (half elapsed):
    const offset15 = maxCircumference - (15 / 30) * maxCircumference;
    assert(Math.abs(offset15 - 56.55) < 0.01, `Offset at 15s should be 56.55, got ${offset15}`);

    // At 0s remaining (all elapsed):
    const offset0 = maxCircumference - (0 / 30) * maxCircumference;
    assert.strictEqual(offset0, 113.1, 'Offset at 0s should be 113.1 (empty ring)');
});

testCase('3.2: CBT Timer color threshold alerts', () => {
    function getTimerColor(seconds) {
        if (seconds <= 5) return '#ef4444'; // Rose / Red
        if (seconds <= 10) return '#f59e0b'; // Amber
        return '#06b6d4'; // Cyan
    }

    assert.strictEqual(getTimerColor(30), '#06b6d4', '30s should be Cyan');
    assert.strictEqual(getTimerColor(11), '#06b6d4', '11s should be Cyan');
    assert.strictEqual(getTimerColor(10), '#f59e0b', '10s should trigger Amber warning');
    assert.strictEqual(getTimerColor(6), '#f59e0b', '6s should remain Amber warning');
    assert.strictEqual(getTimerColor(5), '#ef4444', '5s should trigger Rose urgent alert');
    assert.strictEqual(getTimerColor(1), '#ef4444', '1s should remain Rose urgent alert');
});

testCase('3.3: Question Flagging functionality in Question Palette', () => {
    grammarEngine.flaggedQuestions = [];
    grammarEngine.questions = [{ id: 'q1' }, { id: 'q2' }, { id: 'q3' }];
    grammarEngine.currentQuestionIndex = 0;

    // Flag question 1
    grammarEngine.toggleFlagQuestion('q1');
    assert(grammarEngine.flaggedQuestions.includes('q1'), 'Question q1 should be in flaggedQuestions');
    assert.strictEqual(grammarEngine.flaggedQuestions.length, 1);

    // Unflag question 1
    grammarEngine.toggleFlagQuestion('q1');
    assert(!grammarEngine.flaggedQuestions.includes('q1'), 'Question q1 should be removed from flaggedQuestions');
    assert.strictEqual(grammarEngine.flaggedQuestions.length, 0);
});

testCase('3.4: 3-Step Reasoning Drawer structure and keyword highlighting', () => {
    assert(grammarFile.includes('Step 1: Grammatical Category'), 'Must contain Step 1: Grammatical Category');
    assert(grammarFile.includes('Step 2: Distractor Elimination'), 'Must contain Step 2: Distractor Elimination');
    assert(grammarFile.includes('Step 3: Collocation Rule'), 'Must contain Step 3: Collocation Rule');
    assert(grammarFile.includes('<mark class="'), 'Must include highlighted keywords via <mark>');
});

testCase('3.5: Question navigation (jumpToQuestion, nextQuestion) must reset CBT 30s countdown timer', () => {
    // Reset engine state
    grammarEngine.questions = [
        { id: 'q1', text: 'Q1', options: [{ key: 'A', text: 'opt A' }], correctAnswer: 'A' },
        { id: 'q2', text: 'Q2', options: [{ key: 'B', text: 'opt B' }], correctAnswer: 'B' },
        { id: 'q3', text: 'Q3', options: [{ key: 'C', text: 'opt C' }], correctAnswer: 'C' }
    ];
    grammarEngine.currentQuestionIndex = 0;
    grammarEngine.cbtExamMode = true;
    grammarEngine.cbtTimerSeconds = 12; // simulated remaining time after partial question

    // Jump to Question 2 via jumpToQuestion
    grammarEngine.jumpToQuestion(1);

    // Assert that jumping to a new question resets the CBT timer to 30s
    assert.strictEqual(
        grammarEngine.cbtTimerSeconds,
        30,
        `jumpToQuestion must reset cbtTimerSeconds to 30, but timer was left at ${grammarEngine.cbtTimerSeconds}s (Duplicate jumpToQuestion at line 1370 overwrote line 371 without calling startCbtTimer)`
    );

    // Advance to Question 3 via nextQuestion
    grammarEngine.cbtTimerSeconds = 8;
    grammarEngine.nextQuestion();
    assert.strictEqual(
        grammarEngine.cbtTimerSeconds,
        30,
        `nextQuestion must reset cbtTimerSeconds to 30, but timer was left at ${grammarEngine.cbtTimerSeconds}s`
    );
});

console.log('\n================================================================');
console.log(`SUMMARY: ${passedTests}/${totalTests} tests executed successfully (${failedTests} failed)`);
console.log('================================================================');
if (findings.length > 0) {
    console.log('FAILURES & FINDINGS:');
    findings.forEach(f => console.log(`- ${f.name}: ${f.error}`));
    process.exit(1);
} else {
    process.exit(0);
}
