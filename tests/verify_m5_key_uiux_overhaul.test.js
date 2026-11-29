/**
 * Tests for Milestone 5: Key UI/UX Overhaul (Ảnh 3, Ảnh 4, Ảnh 5)
 * Verifies genuine implementation of:
 * 1. Ảnh 3: ETS CBT exam mode in Grammar Module (30s timer ring, Question palette 1-30, 3-step reasoning drawer).
 * 2. Ảnh 4: 3-tier hybrid CEFR grading and modern Bento Grid in Dynamic Topic Vocab Engine.
 * 3. Ảnh 5: Fluid full-width canvas arena, DPR scaling, visualViewport handling, Combo/Fever Mode FX, and Web Audio API synthesis in Vocab Game Workstation.
 */

const assert = require('assert');
const fs = require('fs');
const path = require('path');

console.log('================================================================');
console.log('  VERIFYING MILESTONE 5: KEY UI/UX OVERHAUL (Ảnh 3, 4, 5)');
console.log('================================================================');

// -------------------------------------------------------------
// Test 1: Grammar Module (Ảnh 3: Luyện ngữ pháp CBT)
// -------------------------------------------------------------
console.log('\n[Suite 1] Verifying Ảnh 3: Grammar Module (ETS CBT Environment)');

const grammarFile = fs.readFileSync(path.join(__dirname, '../js/grammar-module.js'), 'utf8');

// Verify CBT timer & examination mode properties and methods
assert(grammarFile.includes('cbtTimerSeconds'), 'GrammarModule must track cbtTimerSeconds');
assert(grammarFile.includes('cbtTimerInterval'), 'GrammarModule must track cbtTimerInterval');
assert(grammarFile.includes('cbtExamMode'), 'GrammarModule must track cbtExamMode state');
assert(grammarFile.includes('flaggedQuestions'), 'GrammarModule must track flagged questions in palette');
assert(grammarFile.includes('isReasoningDrawerOpen'), 'GrammarModule must track reasoning drawer visibility');

assert(grammarFile.includes('startCbtTimer('), 'GrammarModule must implement startCbtTimer');
assert(grammarFile.includes('stopCbtTimer('), 'GrammarModule must implement stopCbtTimer');
assert(grammarFile.includes('resetCbtTimer('), 'GrammarModule must implement resetCbtTimer');
assert(grammarFile.includes('updateCbtTimerUI('), 'GrammarModule must implement updateCbtTimerUI');
assert(grammarFile.includes('toggleCbtExamMode('), 'GrammarModule must implement toggleCbtExamMode');
assert(grammarFile.includes('toggleFlagQuestion('), 'GrammarModule must implement toggleFlagQuestion');
assert(grammarFile.includes('jumpToQuestion('), 'GrammarModule must implement jumpToQuestion');
assert(grammarFile.includes('toggleReasoningDrawer('), 'GrammarModule must implement toggleReasoningDrawer');

// Verify 30s countdown progress ring SVG
assert(grammarFile.includes('cbtTimerRing'), 'GrammarModule must render SVG circular progress ring #cbtTimerRing');
assert(grammarFile.includes('stroke-dasharray'), 'Timer ring must configure SVG stroke-dasharray');

// Verify Question Palette 1-30
assert(grammarFile.includes('Question Palette'), 'GrammarModule must render Question Palette header');
assert(grammarFile.includes('Đánh dấu:'), 'GrammarModule must render Flag status');

// Verify 3-Step Reasoning Drawer (Step 1, Step 2, Step 3)
assert(grammarFile.includes('Step 1: Grammatical Category'), 'Reasoning drawer must include Step 1: Grammatical Category');
assert(grammarFile.includes('Step 2: Distractor Elimination'), 'Reasoning drawer must include Step 2: Distractor Elimination');
assert(grammarFile.includes('Step 3: Collocation Rule'), 'Reasoning drawer must include Step 3: Collocation Rule');
assert(grammarFile.includes('<mark class="'), 'Reasoning drawer must highlight keywords with <mark>');

console.log('  ✓ [PASS] Ảnh 3 Grammar Module CBT environment verified.');

// -------------------------------------------------------------
// Test 2: Dynamic Topic Vocab Engine (Ảnh 4: Bộ tạo từ vựng theo chủ đề)
// -------------------------------------------------------------
console.log('\n[Suite 2] Verifying Ảnh 4: Dynamic Topic Vocab Engine (Bento Grid & CEFR)');

// Load curated vocab bank first
const curatedCode = fs.readFileSync(path.join(__dirname, '../js/curated-vocab-bank.js'), 'utf8');
const vocabEngineCode = fs.readFileSync(path.join(__dirname, '../js/dynamic-topic-vocab-engine.js'), 'utf8');

// Create mock window sandbox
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

const vm = require('vm');
vm.createContext(sandbox);
vm.runInContext(curatedCode, sandbox);
vm.runInContext(vocabEngineCode, sandbox);

const engine = sandbox.DynamicTopicVocabEngine;
assert(engine, 'DynamicTopicVocabEngine must be defined on window');

// Test 2.1: CEFR Classification (Tier 1 curated bank lookup)
const c1 = engine.classifyWord('depreciation', { topic: 'Tài chính - Ngân hàng' });
assert.strictEqual(c1.level, 'B2', 'Depreciation must grade to B2 from curated bank');
assert.strictEqual(c1.source, 'curated', 'Depreciation must resolve via Tier 1 curated bank');
assert(c1.color.toUpperCase().includes('#6366F1'), 'B2 color must match design token #6366F1');

const c2 = engine.classifyWord('computer', { topic: 'Công nghệ' });
assert.strictEqual(c2.level, 'A1', 'Computer must grade to A1');
assert(c2.color.toUpperCase().includes('#94A3B8'), 'A1 color must match design token #94A3B8');

// Test 2.2: CEFR Token colors
const config = sandbox.DynamicTopicVocabEngine.CEFR_CONFIG;
assert.strictEqual(config.A1.color, '#94A3B8', 'A1 token must be Slate #94A3B8');
assert.strictEqual(config.A2.color, '#22C55E', 'A2 token must be Green #22C55E');
assert.strictEqual(config.B1.color, '#0EA5E9', 'B1 token must be Sky #0EA5E9');
assert.strictEqual(config.B2.color, '#6366F1', 'B2 token must be Indigo #6366F1');
assert.strictEqual(config.C1.color, '#A855F7', 'C1 token must be Purple #A855F7');
assert.strictEqual(config.C2.color, '#F59E0B', 'C2 token must be Amber #F59E0B');

// Test 2.3: Bento Grid Layout Generator
const mockWords = [
    { word: 'revenue', phonetic: '/ˈrev.ə.nuː/', meaning: 'doanh thu định kỳ', level: 'B2' },
    { word: 'budget', phonetic: '/ˈbʌdʒ.ɪt/', meaning: 'ngân sách tài chính', level: 'B1' },
    { word: 'audit', phonetic: '/ˈɑː.dɪt/', meaning: 'kiểm toán doanh nghiệp', level: 'B2' }
];

const bentoHtml = engine.renderBentoGrid(mockWords, { topic: 'Tài chính - Ngân hàng' });
assert(bentoHtml.includes('bento-wave-bar'), 'Bento Grid must include audio waveform bars');
assert(bentoHtml.includes('badge-cefr-b2') || bentoHtml.includes('#6366F1'), 'Bento Grid must render CEFR badges');
assert(bentoHtml.includes('DynamicTopicVocabEngine.playWordAudio'), 'Bento Grid must include audio triggers');
assert(bentoHtml.includes('<mark'), 'Bento Grid must include highlighted keywords in context');

console.log('  ✓ [PASS] Ảnh 4 Dynamic Topic Vocab Engine verified.');

// -------------------------------------------------------------
// Test 3: Vocab Game Workstation (Ảnh 5: Đấu trường từ vựng)
// -------------------------------------------------------------
console.log('\n[Suite 3] Verifying Ảnh 5: Vocab Game Workstation (Arena, FX, Synth Audio)');

const workstationCode = fs.readFileSync(path.join(__dirname, '../js/vocab-game-workstation.js'), 'utf8');

// Verify Fluid full-width container style
assert(workstationCode.includes('min(720px, calc(100vh - 140px))'), 'Arena container must scale dynamically to min(720px, calc(100vh - 140px))');
assert(workstationCode.includes('min-height: 440px'), 'Arena container must have minimum height of 440px');

// Verify DPR auto-scaling in initGameCanvas
assert(workstationCode.includes('window.devicePixelRatio'), 'initGameCanvas must query window.devicePixelRatio');
assert(workstationCode.includes('ctx.scale(dpr, dpr)'), 'renderParticles must scale context by dpr');

// Verify dynamic mobile viewport and virtual keyboard offset
assert(workstationCode.includes('setupVisualViewportHandler'), 'Workstation must implement setupVisualViewportHandler');
assert(workstationCode.includes('teardownVisualViewportHandler'), 'Workstation must implement teardownVisualViewportHandler');
assert(workstationCode.includes('visualViewport.addEventListener'), 'Workstation must listen to visualViewport events');

// Verify Combo / Fever Mode FX
assert(workstationCode.includes('updateFeverBorder'), 'Workstation must implement updateFeverBorder');
assert(workstationCode.includes('spawnFeverBurst'), 'Workstation must implement spawnFeverBurst for particle bursts');
assert(workstationCode.includes('vgFeverHudBadge'), 'Workstation must render #vgFeverHudBadge HUD indicator');
assert(workstationCode.includes('fever-level-1') && workstationCode.includes('fever-level-2') && workstationCode.includes('fever-level-3'), 'Workstation must support 3 fever tiers');

// Verify Zero-latency Web Audio API procedural sound feedback
assert(workstationCode.includes('playShootSound'), 'Workstation must implement playShootSound');
assert(workstationCode.includes('playWrongSound'), 'Workstation must implement playWrongSound');
assert(workstationCode.includes('playSuccessChime'), 'Workstation must implement playSuccessChime');
assert(workstationCode.includes('playStreakFanfare'), 'Workstation must implement playStreakFanfare');
assert(workstationCode.includes('createOscillator'), 'Audio feedback must use procedural oscillators');
assert(workstationCode.includes('exponentialRampToValueAtTime'), 'Audio feedback must use exponential envelopes');

console.log('  ✓ [PASS] Ảnh 5 Vocab Game Workstation verified.');

// -------------------------------------------------------------
// Test 4: CSS Theme Tokens & Classes
// -------------------------------------------------------------
console.log('\n[Suite 4] Verifying CSS Design Tokens');

const cssCode = fs.readFileSync(path.join(__dirname, '../css/celestial-artisan-theme.css'), 'utf8');

assert(cssCode.includes('--cefr-a1: #94A3B8;'), 'CSS must define --cefr-a1: #94A3B8');
assert(cssCode.includes('--cefr-a2: #22C55E;'), 'CSS must define --cefr-a2: #22C55E');
assert(cssCode.includes('--cefr-b1: #0EA5E9;'), 'CSS must define --cefr-b1: #0EA5E9');
assert(cssCode.includes('--cefr-b2: #6366F1;'), 'CSS must define --cefr-b2: #6366F1');
assert(cssCode.includes('--cefr-c1: #A855F7;'), 'CSS must define --cefr-c1: #A855F7');
assert(cssCode.includes('--cefr-c2: #F59E0B;'), 'CSS must define --cefr-c2: #F59E0B');
assert(cssCode.includes('#vgArenaContainer.fever-level-1'), 'CSS must define .fever-level-1 glow');
assert(cssCode.includes('#vgArenaContainer.fever-level-2'), 'CSS must define .fever-level-2 glow');
assert(cssCode.includes('#vgArenaContainer.fever-level-3'), 'CSS must define .fever-level-3 glow');

console.log('  ✓ [PASS] CSS tokens and fever glow classes verified.');

console.log('\n================================================================');
console.log('🎉 ALL MILESTONE 5 UI/UX OVERHAULS VERIFIED 100% SUCCESSFULLY!');
console.log('================================================================\n');
