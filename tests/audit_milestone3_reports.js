/**
 * Forensic Audit Test Suite: Milestone 3 Deliverables
 * Independently validates docs/reports/TOEIC_SOURCES_SURVEY_REPORT.md
 * and docs/reports/COMPETITOR_UIUX_BENCHMARK_REPORT.md
 */

const fs = require('fs');
const path = require('path');

const r1Path = path.resolve('docs/reports/TOEIC_SOURCES_SURVEY_REPORT.md');
const r2Path = path.resolve('docs/reports/COMPETITOR_UIUX_BENCHMARK_REPORT.md');

let totalChecks = 0;
let passedChecks = 0;
let failedChecks = [];

function assertCheck(name, condition, details = '') {
  totalChecks++;
  if (condition) {
    passedChecks++;
    console.log(`  ✓ [PASS] ${name}`);
  } else {
    failedChecks.push({ name, details });
    console.error(`  ✗ [FAIL] ${name} - ${details}`);
  }
}

console.log('================================================================');
console.log(' FORENSIC AUDIT: MILESTONE 3 DELIVERABLES INTEGRITY VERIFICATION');
console.log('================================================================\n');

// Phase 1: Physical File Verification
console.log('--- Phase 1: Physical File Verification ---');
assertCheck('Report 1 exists on disk', fs.existsSync(r1Path));
assertCheck('Report 2 exists on disk', fs.existsSync(r2Path));

const r1Content = fs.readFileSync(r1Path, 'utf8');
const r2Content = fs.readFileSync(r2Path, 'utf8');

assertCheck('Report 1 non-empty and substantial (> 30KB)', r1Content.length > 30000, `Length: ${r1Content.length}`);
assertCheck('Report 2 non-empty and substantial (> 30KB)', r2Content.length > 30000, `Length: ${r2Content.length}`);

// Line count verification
const r1Lines = r1Content.split('\n');
const r2Lines = r2Content.split('\n');
assertCheck('Report 1 line count >= 500 lines', r1Lines.length >= 500, `Lines: ${r1Lines.length}`);
assertCheck('Report 2 line count >= 500 lines', r2Lines.length >= 500, `Lines: ${r2Lines.length}`);

// Code fences balance (triple backticks)
const tripleTick = String.fromCharCode(96).repeat(3);
const r1CodeBlocks = (r1Content.split(tripleTick).length - 1);
const r2CodeBlocks = (r2Content.split(tripleTick).length - 1);
assertCheck('Report 1 triple-backtick fences are balanced', r1CodeBlocks > 0 && r1CodeBlocks % 2 === 0, `Count: ${r1CodeBlocks}`);
assertCheck('Report 2 triple-backtick fences are balanced', r2CodeBlocks > 0 && r2CodeBlocks % 2 === 0, `Count: ${r2CodeBlocks}`);

// Total backtick count (matching PowerShell execution where ``` collapses to `)
const singleTick = String.fromCharCode(96);
const r1TotalTicks = (r1Content.split(singleTick).length - 1);
const r2TotalTicks = (r2Content.split(singleTick).length - 1);
assertCheck('Report 1 total backticks are balanced', r1TotalTicks > 0 && r1TotalTicks % 2 === 0, `Count: ${r1TotalTicks}`);
assertCheck('Report 2 total backticks are balanced', r2TotalTicks > 0 && r2TotalTicks % 2 === 0, `Count: ${r2TotalTicks}`);

// Inline tick balance
const tick = String.fromCharCode(96);
function checkInlineTicks(lines) {
  let inBlock = false;
  let oddLines = 0;
  lines.forEach((l) => {
    if (l.trim().startsWith(tick.repeat(3))) {
      inBlock = !inBlock;
      return;
    }
    if (!inBlock) {
      const c = l.split(tick).length - 1;
      if (c % 2 !== 0) oddLines++;
    }
  });
  return oddLines;
}
assertCheck('Report 1 inline code ticks balanced on all lines', checkInlineTicks(r1Lines) === 0);
assertCheck('Report 2 inline code ticks balanced on all lines', checkInlineTicks(r2Lines) === 0);

// CSS Blocks valid syntax in Report 2
const cssBlocks = [...r2Content.matchAll(/```css([\s\S]*?)```/g)];
assertCheck('Report 2 contains valid CSS code blocks', cssBlocks.length >= 2, `Found: ${cssBlocks.length}`);
cssBlocks.forEach((block, idx) => {
  const css = block[1];
  const openB = (css.match(/{/g) || []).length;
  const closeB = (css.match(/}/g) || []).length;
  assertCheck(`Report 2 CSS block ${idx + 1} braces balanced`, openB > 0 && openB === closeB, `open: ${openB}, close: ${closeB}`);
});

// Phase 2: Placeholder & Integrity Violation Scanning
console.log('\n--- Phase 2: Prohibited Patterns & Facade Detection ---');
const prohibitedRegexes = [
  { pattern: /\bTODO\b/i, label: 'TODO marker' },
  { pattern: /\bFIXME\b/i, label: 'FIXME marker' },
  { pattern: /\bTBD\b/i, label: 'TBD marker' },
  { pattern: /Lorem ipsum/i, label: 'Lorem ipsum placeholder' },
  { pattern: /placeholder/i, label: 'placeholder label' },
  { pattern: /as an AI/i, label: 'LLM persona leak (as an AI)' },
  { pattern: /I am an AI/i, label: 'LLM persona leak (I am an AI)' },
  { pattern: /\[insert/i, label: 'Insert template marker' }
];

prohibitedRegexes.forEach(({ pattern, label }) => {
  assertCheck(`Report 1 free of ${label}`, !pattern.test(r1Content));
  assertCheck(`Report 2 free of ${label}`, !pattern.test(r2Content));
});

// Phase 3: Domain Depth & Substance Verification
console.log('\n--- Phase 3: Domain Depth & Substance Verification ---');

// Report 1 checks
assertCheck('R1 covers ETS Official Test Sets (2020-2026)', /ETS Official Test Prep/i.test(r1Content) && /2026/i.test(r1Content));
assertCheck('R1 covers Hackers TOEIC (Vols 1, 2, 3)', /Hackers TOEIC/i.test(r1Content) && /Vol 1/i.test(r1Content) && /Vol 3/i.test(r1Content));
assertCheck('R1 covers New Economy 1000', /New Economy/i.test(r1Content));
assertCheck('R1 covers YBM TOEIC', /YBM TOEIC/i.test(r1Content));
assertCheck('R1 covers 9-column comparison matrix', /Relative Difficulty/i.test(r1Content) && /Trap Sophistication/i.test(r1Content));
assertCheck('R1 covers all 7 Parts (Part 1 through Part 7)', 
  /Part 1: Photographs/i.test(r1Content) &&
  /Part 2: Question-Response/i.test(r1Content) &&
  /Part 3: Short Conversations/i.test(r1Content) &&
  /Part 4: Short Talks/i.test(r1Content) &&
  /Part 5: Incomplete Sentences/i.test(r1Content) &&
  /Part 6: Text Completion/i.test(r1Content) &&
  /Part 7: Reading Comprehension/i.test(r1Content)
);
assertCheck('R1 provides 3PL Item Response Theory (IRT) formula', /P_i\(\\theta\)\s*=\s*c_i/i.test(r1Content));
assertCheck('R1 provides Raw-to-Scaled Score Concordance Table (10-990)', /RAW-TO-SCALED SCORE CONCORDANCE TABLE/i.test(r1Content) && /495/i.test(r1Content));
assertCheck('R1 models 75-minute Reading Cognitive Fatigue Curve', /75-MINUTE READING COMPREHENSION ALLOCATION MODEL/i.test(r1Content));
assertCheck('R1 details Speech Rates across parts (120-175 WPM)', /Words Per Minute \(WPM\)/i.test(r1Content) && /175 WPM/i.test(r1Content));
assertCheck('R1 details Accent Allocations (50% US, 25% UK, 15% AU, 10% CA)', /50%/i.test(r1Content) && /25%/i.test(r1Content) && /15%/i.test(r1Content) && /10%/i.test(r1Content));
assertCheck('R1 details EBU R128 Loudness Standards (-16 LUFS, -1.5 dBTP)', /-16\.0 LUFS/i.test(r1Content) && /EBU R128/i.test(r1Content));
assertCheck('R1 details Psychometric Point-Biserial Discrimination (> 0.25)', /point-biserial/i.test(r1Content) && /0\.25/i.test(r1Content));
assertCheck('R1 details Trademark Disclaimer & IP Protection Strategy', /trademark/i.test(r1Content) && /provenance/i.test(r1Content));

// Report 2 checks
assertCheck('R2 covers Study4 platform benchmark', /Study4/i.test(r2Content) && /2-Column Split-Pane Layout/i.test(r2Content));
assertCheck('R2 covers Prep.vn platform benchmark', /Prep\.vn/i.test(r2Content) && /Phòng Thi Ảo/i.test(r2Content));
assertCheck('R2 covers IIG Vietnam CBT platform benchmark', /IIG Vietnam CBT/i.test(r2Content) && /Kiosk/i.test(r2Content));
assertCheck('R2 covers ETS Official Online delivery system', /ETS Official/i.test(r2Content) && /WCAG/i.test(r2Content));
assertCheck('R2 provides 8-dimension comparative UX matrix', /COMPETITOR PLATFORM POSITIONING MAP/i.test(r2Content) || /Comparative UX Matrix/i.test(r2Content));
assertCheck('R2 details 2-Column Split Interface with independent scrolling', /cbt-pane-left/i.test(r2Content) && /overflow-y:\s*auto/i.test(r2Content));
assertCheck('R2 details Myers Diff + Normalized Levenshtein distance algorithm', /Levenshtein/i.test(r2Content) && /Myers/i.test(r2Content));
assertCheck('R2 details CEFR 6-Tier Gamification (A1 to C2) with Multipliers', /CEFR MASTERY/i.test(r2Content) && /ULTRA FEVER/i.test(r2Content));
assertCheck('R2 details Zero-Latency Web Audio API sound synthesis frequencies', /AudioContext/i.test(r2Content) && /880 Hz/i.test(r2Content));
assertCheck('R2 details prescriptions for all 5 core workstations',
  /GrammarEngine/i.test(r2Content) &&
  /DynamicTopicVocabEngine/i.test(r2Content) &&
  /VocabGameWorkstation/i.test(r2Content) &&
  /DailyDictationWorkstation/i.test(r2Content) &&
  /Listening & Reading Workstations/i.test(r2Content)
);
assertCheck('R2 contains Desktop 1280px+ ASCII Wireframe', /DESKTOP: >= 1024px/i.test(r2Content) || /Desktop Viewport Layout/i.test(r2Content));
assertCheck('R2 contains Mobile <768px Segmented Controller Wireframe', /Mobile Viewport Layout/i.test(r2Content) && /TAB: Stimulus/i.test(r2Content));
assertCheck('R2 contains Bento Grid Wireframe for Topic Vocab', /Bento Grid/i.test(r2Content) && /CARD 1/i.test(r2Content));
assertCheck('R2 contains comprehensive CSS Design Tokens (:root)', /:root/i.test(r2Content) && /--brand-primary/i.test(r2Content) && /--cefr-c2/i.test(r2Content));
assertCheck('R2 contains actionable implementation plan for Milestone 5', /Milestone 5/i.test(r2Content) && /Target Source File/i.test(r2Content));

// Phase 4: Worker Handoff Cross-Check
console.log('\n--- Phase 4: Worker Handoff Cross-Verification ---');
const handoffPath = path.resolve('.agents/teamwork/worker_m3_1/handoff.md');
assertCheck('Worker handoff file exists', fs.existsSync(handoffPath));
const handoffContent = fs.readFileSync(handoffPath, 'utf8');

assertCheck('Worker handoff reported exact character count for R1 (46,308)', handoffContent.includes('46,308 bytes') && r1Content.length === 46308);
assertCheck('Worker handoff reported exact line count for R1 (566 lines)', handoffContent.includes('566 lines') && r1Lines.length === 566);
assertCheck('Worker handoff reported PowerShell backtick count for R1 (166)', handoffContent.includes('166 (all balanced)') && r1TotalTicks === 166, `r1TotalTicks: ${r1TotalTicks}`);
assertCheck('Physical triple-backtick code fences for R1 are 20 (10 pairs)', r1CodeBlocks === 20);

assertCheck('Worker handoff reported exact character count for R2 (39,865)', handoffContent.includes('39,865 bytes') && r2Content.length === 39865);
assertCheck('Worker handoff reported exact line count for R2 (554 lines)', handoffContent.includes('554 lines') && r2Lines.length === 554);
assertCheck('Worker handoff reported PowerShell backtick count for R2 (206)', handoffContent.includes('206 (all balanced)') && r2TotalTicks === 206, `r2TotalTicks: ${r2TotalTicks}`);
assertCheck('Physical triple-backtick code fences for R2 are 18 (9 pairs)', r2CodeBlocks === 18);

// Summary
console.log('\n================================================================');
console.log(` AUDIT EXECUTION SUMMARY: ${passedChecks}/${totalChecks} Checks Passed`);
if (failedChecks.length === 0) {
  console.log(' VERDICT: CLEAN — ZERO INTEGRITY VIOLATIONS DETECTED');
} else {
  console.error(` VERDICT: INTEGRITY VIOLATION (${failedChecks.length} failures)`);
  failedChecks.forEach(f => console.error(`  - ${f.name}: ${f.details}`));
}
console.log('================================================================');

process.exit(failedChecks.length === 0 ? 0 : 1);
