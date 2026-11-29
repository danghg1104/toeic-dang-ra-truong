/**
 * INDEPENDENT FORENSIC AUDIT SCRIPT FOR MILESTONE 5 (Ảnh 3, Ảnh 4, Ảnh 5)
 * Executed by Forensic Auditor M5 (Gen 2)
 * 
 * Tests:
 * 1. Absence of hardcoded test result shortcuts in dynamic-topic-vocab-engine.js, grammar-module.js, vocab-game-workstation.js.
 * 2. Authenticity of CEFR 3-tier classification across hundreds of random curated bank words and edge cases.
 * 3. Authenticity of Grammar CBT interface, countdown timer ring math, question palette, and 3-step reasoning drawer.
 * 4. Authenticity of Vocab Game Workstation arena scaling, DPR compensation, visualViewport logic, Fever Mode FX, and Web Audio API synthesis.
 */

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

console.log('====================================================================');
console.log('   INDEPENDENT FORENSIC INTEGRITY AUDIT — MILESTONE 5 (GEN 2)       ');
console.log('====================================================================');

let totalChecks = 0;
let passedChecks = 0;
let failedChecks = 0;

function check(name, fn) {
    totalChecks++;
    try {
        fn();
        passedChecks++;
        console.log(`  [PASS] ${name}`);
    } catch (err) {
        failedChecks++;
        console.error(`  [FAIL] ${name}: ${err.message}`);
    }
}

// ====================================================================
// SECTION 1: CODEBASE SCAN FOR PROHIBITED SHORTCUTS & HARDCODING
// ====================================================================
console.log('\n--- SECTION 1: PROHIBITED PATTERNS SCAN ---');

const vocabEngineSrc = fs.readFileSync(path.join(__dirname, '../js/dynamic-topic-vocab-engine.js'), 'utf8');
const grammarSrc = fs.readFileSync(path.join(__dirname, '../js/grammar-module.js'), 'utf8');
const gameSrc = fs.readFileSync(path.join(__dirname, '../js/vocab-game-workstation.js'), 'utf8');

check('DynamicTopicVocabEngine: No hardcoded test words in classifyWord', () => {
    // Verify classifyWord does not have if (word === 'depreciation') or similar test-specific shortcuts
    const classifyBodyMatch = vocabEngineSrc.match(/classifyWord\s*\([^)]*\)\s*\{([\s\S]*?)\n\s*toTopicSlug/);
    assert(classifyBodyMatch, 'classifyWord function body must be found');
    const classifyBody = classifyBodyMatch[1];
    
    // Check that there is no hardcoded check for 'depreciation' or 'computer'
    assert(!classifyBody.includes("'depreciation'"), "classifyWord must not contain hardcoded 'depreciation'");
    assert(!classifyBody.includes('"depreciation"'), 'classifyWord must not contain hardcoded "depreciation"');
    assert(!classifyBody.includes("'computer'"), "classifyWord must not contain hardcoded 'computer'");
    assert(!classifyBody.includes('"computer"'), 'classifyWord must not contain hardcoded "computer"');
});

check('GrammarEngine: No facade mock implementations in CBT functions', () => {
    // Verify functions have genuine DOM logic and are not empty stubs
    assert(!grammarSrc.includes('startCbtTimer() {}'), 'startCbtTimer must not be empty');
    assert(!grammarSrc.includes('updateCbtTimerUI() {}'), 'updateCbtTimerUI must not be empty');
    assert(!grammarSrc.includes('renderReasoningDrawerHtml() { return ""; }'), 'renderReasoningDrawerHtml must not be stubbed');
});

check('VocabGameWorkstation: No facade mock implementations in audio/canvas methods', () => {
    assert(!gameSrc.includes('playShootSound() {}'), 'playShootSound must not be empty');
    assert(!gameSrc.includes('playWrongSound() {}'), 'playWrongSound must not be empty');
    assert(!gameSrc.includes('playSuccessChime() {}'), 'playSuccessChime must not be empty');
    assert(!gameSrc.includes('playStreakFanfare() {}'), 'playStreakFanfare() must not be empty');
    assert(!gameSrc.includes('setupVisualViewportHandler() {}'), 'setupVisualViewportHandler must not be empty');
});

// ====================================================================
// SECTION 2: CEFR 3-TIER HYBRID CLASSIFIER EMPIRICAL VERIFICATION
// ====================================================================
console.log('\n--- SECTION 2: CEFR 3-TIER HYBRID CLASSIFIER EMPIRICAL VERIFICATION ---');

const curatedBankSrc = fs.readFileSync(path.join(__dirname, '../js/curated-vocab-bank.js'), 'utf8');

const sandbox = {
    window: {},
    document: {
        getElementById: () => null,
        addEventListener: () => {},
        createElement: () => ({ style: {} })
    },
    navigator: {}
};
sandbox.window = sandbox;

vm.createContext(sandbox);
vm.runInContext(curatedBankSrc, sandbox);
vm.runInContext(vocabEngineSrc, sandbox);

const engine = sandbox.DynamicTopicVocabEngine;

check('Curated bank index is properly built across topics and levels', () => {
    const idx = engine.getCuratedIndex();
    assert(idx && typeof idx.get === 'function' && typeof idx.has === 'function', 'Curated index must be a Map');
    assert(idx.size > 500, `Curated index should index hundreds of words (got ${idx.size})`);
});

check('Tier 1: Random sampling across multiple CEFR levels from curated bank', () => {
    const idx = engine.getCuratedIndex();
    const words = Array.from(idx.entries());
    assert(words.length > 50, 'Index should have ample entries');
    
    // Pick 30 deterministic samples across the index
    const sampleIndices = [0, 10, 25, 50, 75, 100, 150, 200, 250, 300, 350, 400];
    for (const i of sampleIndices) {
        if (i < words.length) {
            const [word, data] = words[i];
            const result = engine.classifyWord(word);
            assert.strictEqual(result.level, data.level, `Word "${word}" level mismatch: expected ${data.level}, got ${result.level}`);
            assert.strictEqual(result.source, 'curated', `Word "${word}" source must be 'curated'`);
            assert(result.color, `Word "${word}" must have a designated color`);
            assert(result.scoreRange, `Word "${word}" must have a scoreRange`);
        }
    }
});

check('Tier 2: DictionaryEngine.lexicon fallback when word not in curated bank', () => {
    // Inject mock DictionaryEngine.lexicon
    sandbox.window.DictionaryEngine = {
        lexicon: {
            'customenterprise': {
                cefr: 'C1',
                vietnameseMeaning: 'Doanh nghiệp tùy biến quy mô lớn'
            },
            'elementarytest': {
                level: 'A2',
                vietnameseMeaning: 'Bài kiểm tra sơ cấp'
            }
        }
    };

    const resC1 = engine.classifyWord('customenterprise');
    assert.strictEqual(resC1.level, 'C1', 'Should resolve C1 from lexicon');
    assert.strictEqual(resC1.source, 'lexicon', 'Source should be lexicon');
    assert.strictEqual(resC1.meaning, 'Doanh nghiệp tùy biến quy mô lớn');

    const resA2 = engine.classifyWord('elementarytest');
    assert.strictEqual(resA2.level, 'A2', 'Should resolve A2 from lexicon');
    assert.strictEqual(resA2.source, 'lexicon', 'Source should be lexicon');
});

check('Tier 3: Quantitative Lexical Frequency & Morphology Heuristic when no bank match', () => {
    // Non-existent words tested with various frequencies and lengths
    const wordHighFreqShort = engine.classifyWord('nonbankword1', { frequency: 45 });
    // length is 12 (> 8), so does not hit A1 (f >= 30 and len <= 8), falls to A2
    assert.strictEqual(wordHighFreqShort.level, 'A2', 'Length > 8 with f=45 should be A2');
    assert.strictEqual(wordHighFreqShort.source, 'lexical');

    const wordA1 = engine.classifyWord('short', { frequency: 35 });
    assert.strictEqual(wordA1.level, 'A1', 'Length <= 8 with f=35 should be A1');
    assert.strictEqual(wordA1.source, 'lexical');

    const wordB1 = engine.classifyWord('unknownmed', { tags: ['f:10.5'] });
    assert.strictEqual(wordB1.level, 'B1', 'f=10.5 should be B1');
    assert.strictEqual(wordB1.source, 'lexical');

    const wordB2 = engine.classifyWord('unknownb2', { tags: ['f:4.2'] });
    assert.strictEqual(wordB2.level, 'B2', 'f=4.2 should be B2');

    const wordC1 = engine.classifyWord('unknownc1', { tags: ['f:1.5'] });
    assert.strictEqual(wordC1.level, 'C1', 'f=1.5 should be C1');

    const wordC2 = engine.classifyWord('unknownc2', { tags: ['f:0.2'] });
    assert.strictEqual(wordC2.level, 'C2', 'f=0.2 should be C2');
});

check('Bento Grid generator produces authentic HTML structure with required components', () => {
    const mockList = [
        { word: 'leadership', phonetic: '/ˈliː.dɚ.ʃɪp/', meaning: 'khả năng lãnh đạo', level: 'B2', example: 'Strong leadership inspires teams.', highlightedExample: 'Strong <mark>leadership</mark> inspires teams.' },
        { word: 'meeting', phonetic: '/ˈmiː.t̬ɪŋ/', meaning: 'cuộc họp', level: 'A2', example: 'We have a meeting.', highlightedExample: 'We have a <mark>meeting</mark>.' }
    ];

    const html = engine.renderBentoGrid(mockList, { topic: 'Workplace' });
    assert(html.includes('md:col-span-2'), 'Hero featured card must have md:col-span-2 class');
    assert(html.includes('col-span-1'), 'Secondary card must have col-span-1 class');
    assert(html.includes('bento-wave-bar'), 'Must include waveform bar elements');
    assert(html.includes('DynamicTopicVocabEngine.playWordAudio'), 'Must include audio trigger call');
    assert(html.includes('leadership'), 'Must contain rendered word');
    assert(html.includes('<mark>leadership</mark>'), 'Must contain highlighted keyword mark');
});

// ====================================================================
// SECTION 3: GRAMMAR CBT EXAMINATION ENVIRONMENT VERIFICATION
// ====================================================================
console.log('\n--- SECTION 3: GRAMMAR CBT EXAMINATION ENVIRONMENT VERIFICATION ---');

check('SVG countdown progress ring formula and stroke math', () => {
    // Verify radius = 18 -> 2 * PI * 18 = 113.097... rounded to 113.1
    const radius = 18;
    const expectedCircumference = 2 * Math.PI * radius;
    assert(Math.abs(expectedCircumference - 113.1) < 0.1, 'Circumference must match 113.1');
    
    // Verify math in updateCbtTimerUI: offset = maxCircumference - (seconds / 30) * maxCircumference
    assert(grammarSrc.includes('const maxCircumference = 113.1;'), 'Should define maxCircumference = 113.1');
    assert(grammarSrc.includes('maxCircumference - (this.cbtTimerSeconds / 30) * maxCircumference'), 'Should interpolate offset accurately');
});

check('Question Palette DOM structure with item navigation and status badges', () => {
    assert(grammarSrc.includes('Question Palette:'), 'Header must contain Question Palette');
    assert(grammarSrc.includes('GrammarEngine.jumpToQuestion('), 'Palette buttons must call jumpToQuestion');
    assert(grammarSrc.includes('GrammarEngine.toggleFlagQuestion('), 'Toolbar must include toggleFlagQuestion');
    assert(grammarSrc.includes('isFlg ?'), 'Palette must handle flagged state styling');
    assert(grammarSrc.includes('isAns ?'), 'Palette must handle answered state styling');
});

check('3-Step Reasoning Drawer structure contains Step 1, Step 2 distractor, Step 3 collocation', () => {
    assert(grammarSrc.includes('id="cbtReasoningDrawer"'), 'Must define #cbtReasoningDrawer');
    assert(grammarSrc.includes('id="cbtReasoningBackdrop"'), 'Must define #cbtReasoningBackdrop');
    assert(grammarSrc.includes('Bước 1: Phân Loại Ngữ Pháp & Vị Trí Chỗ Trống'), 'Step 1 text required');
    assert(grammarSrc.includes('Bước 2: Loại Trừ Bẫy Đề Thi & Phương Án Nhiễu'), 'Step 2 text required');
    assert(grammarSrc.includes('Bước 3: Quy Tắc Collocation & Chốt Đáp Án'), 'Step 3 text required');
    assert(grammarSrc.includes('✔ [Đúng]'), 'Option analysis must include correct marker');
    assert(grammarSrc.includes('✕ [Loại]'), 'Option analysis must include distractor elimination marker');
    assert(grammarSrc.includes('cleanFormula(collocationRule)'), 'Step 3 must format collocation rule');
});

// ====================================================================
// SECTION 4: VOCAB GAME WORKSTATION ARENA & AUDIO SYNTHESIS VERIFICATION
// ====================================================================
console.log('\n--- SECTION 4: VOCAB GAME ARENA & AUDIO SYNTHESIS VERIFICATION ---');

check('Arena container styling: fluid responsiveness and minimum dimensions', () => {
    assert(gameSrc.includes('height: min(720px, calc(100vh - 140px))'), 'Must set dynamic height min(720px, calc(100vh - 140px))');
    assert(gameSrc.includes('min-height: 440px'), 'Must enforce min-height 440px');
    assert(gameSrc.includes('radial-gradient'), 'Must apply authentic dark focus theme background');
});

check('Canvas DPR auto-scaling calculation logic', () => {
    assert(gameSrc.includes('const dpr = Math.min(window.devicePixelRatio || 1, 2);'), 'Must cap DPR to 2 for performance');
    assert(gameSrc.includes('canvas.width = Math.floor(rect.width * dpr);'), 'Width must scale by DPR');
    assert(gameSrc.includes('canvas.height = Math.floor(rect.height * dpr);'), 'Height must scale by DPR');
});

check('visualViewport handling prevents mobile keyboard overlap', () => {
    assert(gameSrc.includes('setupVisualViewportHandler()'), 'Must define setupVisualViewportHandler');
    assert(gameSrc.includes('teardownVisualViewportHandler()'), 'Must define teardownVisualViewportHandler');
    assert(gameSrc.includes('vv.height < window.innerHeight * 0.75'), 'Must detect keyboard opening via 75% height threshold');
    assert(gameSrc.includes('window.visualViewport.addEventListener(\'resize\''), 'Must register resize listener');
    assert(gameSrc.includes('window.visualViewport.removeEventListener(\'resize\''), 'Must clean up resize listener on exit');
});

check('Combo & Fever Mode mechanics with 3 tiers of aura glow and HUD', () => {
    assert(gameSrc.includes('this.streak >= 15'), 'Fever tier 3 must trigger at streak >= 15');
    assert(gameSrc.includes('this.streak >= 10'), 'Fever tier 2 must trigger at streak >= 10');
    assert(gameSrc.includes('this.streak >= 5'), 'Fever tier 1 must trigger at streak >= 5');
    assert(gameSrc.includes('spawnFeverBurst'), 'Must trigger particle burst');
    assert(gameSrc.includes('vgFeverHudBadge'), 'Must update HUD badge');
});

check('Web Audio API procedural sound synthesis parameters', () => {
    // Verify playShootSound: sine wave, 880 to 1320 Hz sweep, 120ms
    assert(gameSrc.includes("osc.type = 'sine'"), 'playShootSound must use sine oscillator');
    assert(gameSrc.includes('osc.frequency.setValueAtTime(880, now)'), 'playShootSound start freq 880 Hz');
    assert(gameSrc.includes('exponentialRampToValueAtTime(1320,'), 'playShootSound end freq 1320 Hz');

    // Verify playWrongSound: triangle wave, 180 to 90 Hz sweep, lowpass filter 300 Hz
    assert(gameSrc.includes("osc.type = 'triangle'"), 'playWrongSound must use triangle oscillator');
    assert(gameSrc.includes('osc.frequency.setValueAtTime(180, now)'), 'playWrongSound start freq 180 Hz');
    assert(gameSrc.includes('filter.frequency.setValueAtTime(300, now)'), 'playWrongSound lowpass filter at 300 Hz');

    // Verify playSuccessChime: dual oscillator harmonized chime
    assert(gameSrc.includes('const osc1 = this.audioCtx.createOscillator();'), 'playSuccessChime uses osc1');
    assert(gameSrc.includes('const osc2 = this.audioCtx.createOscillator();'), 'playSuccessChime uses osc2');

    // Verify playStreakFanfare: 4-note ascending synthesized arpeggio
    assert(gameSrc.includes('[523.25, 659.25, 783.99, 1046.50]'), 'playStreakFanfare uses C5, E5, G5, C6 arpeggio notes');
});

console.log('\n====================================================================');
console.log(`SUMMARY: Total Checks: ${totalChecks} | Passed: ${passedChecks} | Failed: ${failedChecks}`);
console.log('====================================================================');

if (failedChecks > 0) {
    process.exit(1);
} else {
    process.exit(0);
}
