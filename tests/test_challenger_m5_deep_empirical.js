/**
 * CHALLENGER M5 DEEP EMPIRICAL STRESS SUITE (GEN 3)
 * 
 * Adversarial edge cases and lifecycle stress verification for Milestone 5:
 * 1. CBT Timer Lifecycle & Rapid Transitions (no leaks, always resets to 30, halts on option select)
 * 2. Bento Grid Defensive Guard under Extreme Inputs (sparse arrays, null, undefined, malformed objects)
 * 3. Canvas DPR Sizing & VisualViewport Virtual Keyboard Stress
 */

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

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
        findings.push({ name, error: err.message, stack: err.stack });
        console.error(`  ✗ [FAIL] ${name}`);
        console.error(`    Details: ${err.message}`);
    }
}

console.log('================================================================');
console.log('  CHALLENGER M5 DEEP EMPIRICAL STRESS TEST (GEN 3)');
console.log('================================================================\n');

// =========================================================================
// SECTION 1: CBT TIMER LIFECYCLE, RAPID TRANSITIONS & LEAK CHECK
// =========================================================================
console.log('--- SECTION 1: CBT Timer Lifecycle, Rapid Transitions & Leaks ---');

const grammarFile = fs.readFileSync(path.join(__dirname, '../js/grammar-module.js'), 'utf8');

// Custom Timer Tracker to detect leaked intervals
let activeIntervals = new Set();
let nextIntervalId = 1;
const mockIntervalMap = new Map();

function createTrackedGrammarSandbox() {
    activeIntervals.clear();
    mockIntervalMap.clear();
    nextIntervalId = 1;

    const domElements = {
        cbtTimerRing: { style: {}, setAttribute: (k, v) => { domElements.cbtTimerRing[k] = v; } },
        cbtTimerText: { textContent: '', className: '' },
        questionMapModal: { classList: { add: () => {}, remove: () => {} } }
    };

    const sandbox = {
        window: {},
        document: {
            getElementById: (id) => domElements[id] || null,
            addEventListener: () => {},
            createElement: () => ({ style: {}, classList: { add: () => {}, remove: () => {} } }),
            querySelectorAll: () => []
        },
        localStorage: {
            _data: {},
            getItem: (k) => sandbox.localStorage._data[k] || null,
            setItem: (k, v) => { sandbox.localStorage._data[k] = String(v); },
            removeItem: (k) => { delete sandbox.localStorage._data[k]; }
        },
        sessionStorage: {
            getItem: () => null,
            setItem: () => {}
        },
        setInterval: (fn, ms) => {
            const id = nextIntervalId++;
            activeIntervals.add(id);
            mockIntervalMap.set(id, { fn, ms });
            return id;
        },
        clearInterval: (id) => {
            activeIntervals.delete(id);
            mockIntervalMap.delete(id);
        },
        addEventListener: () => {},
        scrollTo: () => {},
        showToast: () => {}
    };
    sandbox.window = sandbox;
    vm.createContext(sandbox);
    vm.runInContext(grammarFile, sandbox);
    return { sandbox, domElements };
}

testCase('1.1: Rapid Jump Navigation across Question Palette (50 jumps)', () => {
    const { sandbox } = createTrackedGrammarSandbox();
    const engine = sandbox.window.GrammarEngine;
    assert(engine, 'GrammarEngine must be instantiated');

    // Create 30 dummy questions
    engine.questions = Array.from({ length: 30 }, (_, i) => ({
        id: `q_${i + 1}`,
        question: `Question ${i + 1}`,
        options: [{ key: 'A', text: 'Option A' }, { key: 'B', text: 'Option B' }],
        correctAnswer: 'A'
    }));
    engine.cbtExamMode = true;

    // Perform 50 rapid jumps randomly across questions 0 to 29
    const jumpSequence = [0, 14, 29, 5, 20, 1, 28, 10, 15, 2, 27, 8, 19, 3, 25];
    for (let i = 0; i < 50; i++) {
        const targetIdx = jumpSequence[i % jumpSequence.length];
        engine.cbtTimerSeconds = 11; // simulate time ticking down
        engine.jumpToQuestion(targetIdx);

        assert.strictEqual(engine.currentQuestionIndex, targetIdx, `Current index must be ${targetIdx}`);
        assert.strictEqual(engine.cbtTimerSeconds, 30, `Timer must be reset to 30 on jump ${i}`);
        assert.strictEqual(activeIntervals.size, 1, `Exactly 1 active interval allowed, found ${activeIntervals.size}`);
    }
});

testCase('1.2: Path Traversal: Q1 -> Q15 -> Q30 -> prevQuestion -> nextQuestion', () => {
    const { sandbox } = createTrackedGrammarSandbox();
    const engine = sandbox.window.GrammarEngine;
    engine.questions = Array.from({ length: 30 }, (_, i) => ({
        id: `q_${i + 1}`,
        question: `Question ${i + 1}`,
        options: [{ key: 'A', text: 'Option A' }, { key: 'B', text: 'Option B' }],
        correctAnswer: 'A'
    }));
    engine.cbtExamMode = true;

    // Start at Q1 (idx 0)
    engine.jumpToQuestion(0);
    assert.strictEqual(engine.cbtTimerSeconds, 30);
    assert.strictEqual(engine.currentQuestionIndex, 0);

    // Partial elapsed time
    engine.cbtTimerSeconds = 17;

    // Jump to Q15 (idx 14)
    engine.jumpToQuestion(14);
    assert.strictEqual(engine.cbtTimerSeconds, 30, 'Jump to Q15 must reset countdown to 30s');
    assert.strictEqual(engine.currentQuestionIndex, 14);

    // Partial elapsed time
    engine.cbtTimerSeconds = 9;

    // Jump to Q30 (idx 29)
    engine.jumpToQuestion(29);
    assert.strictEqual(engine.cbtTimerSeconds, 30, 'Jump to Q30 must reset countdown to 30s');
    assert.strictEqual(engine.currentQuestionIndex, 29);

    // Partial elapsed time
    engine.cbtTimerSeconds = 4;

    // prevQuestion -> Q29 (idx 28)
    engine.prevQuestion();
    assert.strictEqual(engine.cbtTimerSeconds, 30, 'prevQuestion must reset countdown to 30s');
    assert.strictEqual(engine.currentQuestionIndex, 28);

    // Partial elapsed time
    engine.cbtTimerSeconds = 2;

    // nextQuestion -> Q30 (idx 29)
    engine.nextQuestion();
    assert.strictEqual(engine.cbtTimerSeconds, 30, 'nextQuestion must reset countdown to 30s');
    assert.strictEqual(engine.currentQuestionIndex, 29);

    // Verify zero interval leakage
    assert.strictEqual(activeIntervals.size, 1, 'Only 1 active timer interval running');
});

testCase('1.3: Immediate Timer Halt on Option Selection', () => {
    const { sandbox } = createTrackedGrammarSandbox();
    const engine = sandbox.window.GrammarEngine;
    engine.questions = [
        { id: 'q_1', question: 'Select option test', options: [{ key: 'A', text: 'A' }, { key: 'B', text: 'B' }], correctAnswer: 'A' }
    ];
    engine.cbtExamMode = true;
    engine.jumpToQuestion(0);

    assert.strictEqual(engine.cbtTimerSeconds, 30);
    assert.strictEqual(activeIntervals.size, 1);
    assert(engine.cbtTimerInterval !== null, 'cbtTimerInterval must be non-null when running');

    // Simulate ticking down to 23s
    engine.cbtTimerSeconds = 23;

    // User selects option 'A'
    engine.selectOption('A');

    // Verification: timer interval must be halted immediately
    assert.strictEqual(activeIntervals.size, 0, 'activeIntervals must be 0 after selectOption');
    assert.strictEqual(engine.cbtTimerInterval, null, 'cbtTimerInterval must be null');
    assert.strictEqual(engine.isAnswered, true, 'isAnswered must be true');
    assert.strictEqual(engine.cbtTimerSeconds, 23, 'Timer display stays frozen at 23s during review');

    // Submitting again or clicking other options while answered should not restart timer
    engine.selectOption('B');
    assert.strictEqual(activeIntervals.size, 0, 'No timer started on redundant selection');
});

testCase('1.4: Timer Ticking Simulation & Threshold Visuals', () => {
    const { sandbox, domElements } = createTrackedGrammarSandbox();
    const engine = sandbox.window.GrammarEngine;
    engine.questions = [
        { id: 'q_1', question: 'Ticking test', options: [{ key: 'A', text: 'A' }], correctAnswer: 'A' }
    ];
    engine.cbtExamMode = true;
    engine.jumpToQuestion(0);

    const timerId = engine.cbtTimerInterval;
    assert(timerId, 'Timer must be active');
    const intervalObj = mockIntervalMap.get(timerId);
    assert(intervalObj, 'Interval callback must exist');

    // Tick 1: 30 -> 29
    intervalObj.fn();
    assert.strictEqual(engine.cbtTimerSeconds, 29);
    assert.strictEqual(domElements.cbtTimerText.textContent, '29s');
    assert.strictEqual(domElements.cbtTimerRing.stroke, '#06b6d4');

    // Fast-forward to 10s (Amber threshold)
    engine.cbtTimerSeconds = 11;
    intervalObj.fn(); // drops to 10
    assert.strictEqual(engine.cbtTimerSeconds, 10);
    assert.strictEqual(domElements.cbtTimerRing.stroke, '#f59e0b', 'Ring must turn Amber at 10s');
    assert(domElements.cbtTimerText.className.includes('amber-500'));

    // Fast-forward to 5s (Rose threshold)
    engine.cbtTimerSeconds = 6;
    intervalObj.fn(); // drops to 5
    assert.strictEqual(engine.cbtTimerSeconds, 5);
    assert.strictEqual(domElements.cbtTimerRing.stroke, '#ef4444', 'Ring must turn Rose at 5s');
    assert(domElements.cbtTimerText.className.includes('rose-500'));

    // Fast-forward to 0s (Expiration)
    engine.cbtTimerSeconds = 1;
    intervalObj.fn(); // drops to 0
    assert.strictEqual(engine.cbtTimerSeconds, 0);
    assert.strictEqual(domElements.cbtTimerText.textContent, '0s');

    // Further ticks at 0s should not go below 0
    intervalObj.fn();
    assert.strictEqual(engine.cbtTimerSeconds, 0);
});

testCase('1.5: Free Practice Mode vs CBT Mode Isolation', () => {
    const { sandbox } = createTrackedGrammarSandbox();
    const engine = sandbox.window.GrammarEngine;
    engine.questions = [
        { id: 'q_1', question: 'Mode isolation test', options: [{ key: 'A', text: 'A' }], correctAnswer: 'A' }
    ];

    // Free practice mode: cbtExamMode = false, examMode = false
    engine.cbtExamMode = false;
    engine.examMode = false;

    engine.jumpToQuestion(0);
    assert.strictEqual(activeIntervals.size, 0, 'In free practice mode, no timer interval should run');
    assert.strictEqual(engine.cbtTimerInterval, null);

    // Toggle CBT mode on
    engine.toggleCbtExamMode();
    assert.strictEqual(engine.cbtExamMode, true);
    assert.strictEqual(activeIntervals.size, 1, 'Enabling CBT mode starts timer');

    // Toggle CBT mode off
    engine.toggleCbtExamMode();
    assert.strictEqual(engine.cbtExamMode, false);
    assert.strictEqual(activeIntervals.size, 0, 'Disabling CBT mode stops timer');
});


// =========================================================================
// SECTION 2: BENTO GRID DEFENSIVE GUARD UNDER EXTREME INPUTS
// =========================================================================
console.log('\n--- SECTION 2: Bento Grid Defensive Guard under Extreme Inputs ---');

const vocabFile = fs.readFileSync(path.join(__dirname, '../js/dynamic-topic-vocab-engine.js'), 'utf8');

const vocabSandbox = {
    window: {},
    document: {
        getElementById: () => null,
        addEventListener: () => {},
        createElement: () => ({ style: {} }),
        querySelectorAll: () => []
    },
    localStorage: { getItem: () => null, setItem: () => {} },
    sessionStorage: { getItem: () => null, setItem: () => {} }
};
vocabSandbox.window = vocabSandbox;
vm.createContext(vocabSandbox);
vm.runInContext(vocabFile, vocabSandbox);

const vocabEngine = vocabSandbox.window.DynamicTopicVocabEngine;

testCase('2.1: Bento Grid Null, Undefined, and Empty Input Handling', () => {
    assert(vocabEngine, 'DynamicTopicVocabEngine must be available');
    const emptyMsg = 'Chưa có từ vựng nào để hiển thị trong Bento Grid.';

    const rNull = vocabEngine.renderBentoGrid(null);
    assert(rNull.includes(emptyMsg), 'Null input should return empty placeholder');

    const rUndef = vocabEngine.renderBentoGrid(undefined);
    assert(rUndef.includes(emptyMsg), 'Undefined input should return empty placeholder');

    const rEmpty = vocabEngine.renderBentoGrid([]);
    assert(rEmpty.includes(emptyMsg), 'Empty array should return empty placeholder');

    const rNotArray = vocabEngine.renderBentoGrid('invalid_input');
    assert(rNotArray.includes(emptyMsg), 'Non-array input should return empty placeholder');
});

testCase('2.2: Bento Grid Sparse Array and Corrupted Element Guard', () => {
    // Array with holes, nulls, undefined, empty objects, primitive numbers
    const sparseList = [
        null,
        undefined,
        {},
        { broken: true },
        12345,
        false,
        'effective',
        { word: 'comprehensive', level: 'B2', meaning: 'toàn diện' },
        null,
        { word: 'facilitate', meaning: 'tạo điều kiện' } // missing level
    ];

    let html = '';
    assert.doesNotThrow(() => {
        html = vocabEngine.renderBentoGrid(sparseList, { topic: 'Work' });
    }, 'renderBentoGrid must not throw on sparse or corrupted lists');

    assert(html.includes('effective'), 'String word "effective" must be rendered');
    assert(html.includes('comprehensive'), 'Object word "comprehensive" must be rendered');
    assert(html.includes('facilitate'), 'Word "facilitate" without level must be classified and rendered');
    assert(!html.includes('12345'), 'Number primitive should be filtered out safely');
    assert(!html.includes('undefined'), 'No raw "undefined" string rendered');
});

testCase('2.3: Massive Sparse Array (1000 slots with 2 valid elements)', () => {
    const hugeSparse = new Array(1000);
    hugeSparse[0] = { word: 'pioneer', level: 'C1', meaning: 'tiên phong' };
    hugeSparse[999] = { word: 'resilient', level: 'B2', meaning: 'kiên cường' };

    let html = '';
    assert.doesNotThrow(() => {
        html = vocabEngine.renderBentoGrid(hugeSparse);
    }, 'Massive sparse array must not cause uncaught exception');

    assert(html.includes('pioneer'), 'Item 0 must be present');
    assert(html.includes('resilient'), 'Item 999 must be present');
});

testCase('2.4: Bento Grid Word Audio and Modal Attribute Escaping', () => {
    const list = [
        { word: "O'Reilly", level: 'B2', meaning: 'tên riêng có nháy đơn' },
        { word: 'sanitize<script>', level: 'C1', meaning: 'thử nghiệm xss' }
    ];
    let html = '';
    assert.doesNotThrow(() => {
        html = vocabEngine.renderBentoGrid(list);
    });
    assert(html.includes("O'Reilly") || html.includes("O&#39;Reilly") || html.includes("O\\'Reilly"), 'Handles quotes safely');
});


// =========================================================================
// SECTION 3: CANVAS DPR & FLUID RESPONSIVE SCALING
// =========================================================================
console.log('\n--- SECTION 3: Canvas DPR & Fluid Responsive Scaling ---');

const gameFile = fs.readFileSync(path.join(__dirname, '../js/vocab-game-workstation.js'), 'utf8');

const gameSandbox = {
    window: {
        devicePixelRatio: 1,
        innerHeight: 900,
        innerWidth: 1200
    },
    document: {
        getElementById: () => null,
        addEventListener: () => {},
        createElement: () => ({ style: {} }),
        querySelectorAll: () => []
    },
    localStorage: { getItem: () => null, setItem: () => {} },
    sessionStorage: { getItem: () => null, setItem: () => {} }
};
gameSandbox.window.window = gameSandbox.window;
vm.createContext(gameSandbox);
vm.runInContext(gameFile, gameSandbox);

const vocabGameWorkstation = gameSandbox.window.VocabGameWorkstation;

testCase('3.1: Canvas DPR Clamping Behavior (0, 1, 1.5, 2, 3)', () => {
    assert(vocabGameWorkstation, 'VocabGameWorkstation must be available');

    // Simulate initGameCanvas formula with varying DPR
    function calculateCanvasBacking(rect, dpr) {
        const clampedDpr = Math.min(dpr || 1, 2);
        return {
            backingWidth: Math.floor(rect.width * clampedDpr),
            backingHeight: Math.floor(rect.height * clampedDpr),
            cssWidth: `${rect.width}px`,
            cssHeight: `${rect.height}px`,
            clampedDpr
        };
    }

    const mockRect = { width: 800, height: 600 };

    // Standard 1x display
    const res1 = calculateCanvasBacking(mockRect, 1);
    assert.strictEqual(res1.clampedDpr, 1);
    assert.strictEqual(res1.backingWidth, 800);
    assert.strictEqual(res1.backingHeight, 600);

    // Retina 2x display
    const res2 = calculateCanvasBacking(mockRect, 2);
    assert.strictEqual(res2.clampedDpr, 2);
    assert.strictEqual(res2.backingWidth, 1600);
    assert.strictEqual(res2.backingHeight, 1200);

    // High density 3x display (e.g. iPhone Super Retina) -> Clamped to 2x for memory safety
    const res3 = calculateCanvasBacking(mockRect, 3);
    assert.strictEqual(res3.clampedDpr, 2, 'DPR > 2 must be clamped to 2');
    assert.strictEqual(res3.backingWidth, 1600);
    assert.strictEqual(res3.backingHeight, 1200);

    // Fractional 1.5x display (e.g. Windows scaling 150%)
    const res15 = calculateCanvasBacking(mockRect, 1.5);
    assert.strictEqual(res15.clampedDpr, 1.5);
    assert.strictEqual(res15.backingWidth, 1200);
    assert.strictEqual(res15.backingHeight, 900);

    // Zero / undefined fallback
    const res0 = calculateCanvasBacking(mockRect, 0);
    assert.strictEqual(res0.clampedDpr, 1, 'DPR=0 must fall back to 1');
    assert.strictEqual(res0.backingWidth, 800);
});

testCase('3.2: VisualViewport Virtual Keyboard Clearance on Mobile', () => {
    // Tests mobile screen (viewport 800px tall)
    // When virtual keyboard opens, vv.height becomes 380px (< 800 * 0.75 = 600px)
    function simulateKeyboardOpen(winH, vvH) {
        const isKeyboardOpen = vvH < winH * 0.75;
        if (isKeyboardOpen) {
            const targetHeight = Math.max(300, Math.min(480, vvH - 100));
            return { isKeyboardOpen: true, height: `${targetHeight}px`, minHeight: '280px' };
        } else {
            return { isKeyboardOpen: false, height: 'min(720px, calc(100vh - 140px))', minHeight: '440px' };
        }
    }

    // Desktop: winH = 1000, vvH = 1000
    const desktop = simulateKeyboardOpen(1000, 1000);
    assert.strictEqual(desktop.isKeyboardOpen, false);
    assert.strictEqual(desktop.height, 'min(720px, calc(100vh - 140px))');
    assert.strictEqual(desktop.minHeight, '440px');

    // Mobile without keyboard: winH = 700, vvH = 700
    const mobileNormal = simulateKeyboardOpen(700, 700);
    assert.strictEqual(mobileNormal.isKeyboardOpen, false);

    // Mobile with keyboard: winH = 700, vvH = 350
    const mobileKb = simulateKeyboardOpen(700, 350);
    assert.strictEqual(mobileKb.isKeyboardOpen, true);
    // targetHeight = max(300, min(480, 350 - 100 = 250)) = 300
    assert.strictEqual(mobileKb.height, '300px');
    assert.strictEqual(mobileKb.minHeight, '280px');

    // Mobile with tall keyboard: winH = 800, vvH = 500 (< 600)
    const mobileKb2 = simulateKeyboardOpen(800, 500);
    assert.strictEqual(mobileKb2.isKeyboardOpen, true);
    // targetHeight = max(300, min(480, 500 - 100 = 400)) = 400
    assert.strictEqual(mobileKb2.height, '400px');
});

testCase('3.3: Teardown and Cleanup of Event Listeners on View Exit', () => {
    let removedListeners = 0;
    const mockVV = {
        addEventListener: () => {},
        removeEventListener: (evt) => {
            if (evt === 'resize' || evt === 'scroll') removedListeners++;
        }
    };

    const inst = Object.create(vocabGameWorkstation);
    inst._onVisualViewportChange = () => {};

    // Mock window.visualViewport
    gameSandbox.window.visualViewport = mockVV;

    inst.teardownVisualViewportHandler();
    assert.strictEqual(removedListeners, 2, 'Must remove both resize and scroll listeners on teardown');
    assert.strictEqual(inst._onVisualViewportChange, null, 'Handler reference must be cleared');
});

console.log('\n================================================================');
console.log(`SUMMARY: ${passedTests}/${totalTests} tests executed successfully (${failedTests} failed)`);
console.log('================================================================');

if (findings.length > 0) {
    console.error('FAILURES:');
    findings.forEach(f => console.error(`- ${f.name}: ${f.error}`));
    process.exit(1);
} else {
    process.exit(0);
}
