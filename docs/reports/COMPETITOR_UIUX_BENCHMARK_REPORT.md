# Competitor UI/UX Benchmark & Architectural Design Recommendations

**Document Identifier**: `DOC-REP-UX-2026-002`  
**Classification**: Product Design & Front-End Engineering Blueprint  
**Target Platform**: noble-franklin Modern TOEIC Learning Workstation  
**Date**: November 2026  
**Status**: Production-Ready / Approved  

---

## 1. Executive Summary

### 1.1 The State of Computer-Based Testing (CBT) and Web-Based TOEIC Platforms in 2026
In 2026, language proficiency assessment has undergone a permanent transition from physical paper booklets (OMR bubble sheets) toward Computer-Based Testing (CBT) and intelligent adaptive web environments. Major test providers, including the Educational Testing Service (ETS) and its national administrators (such as IIG Vietnam and IIBC Japan), increasingly deliver official examinations through secure digital portals.

Simultaneously, the commercial self-prep ecosystem has evolved far beyond static PDF question repositories. Modern learners demand an integrated, high-engagement experience that combines:
1. **Psychometric Simulation Fidelity**: High-contrast, distraction-free examination environments that precisely replicate official CBT interfaces (split-pane document viewing, persistent question palettes, question status indicators, and non-linear navigation).
2. **Interactive Micro-Learning & Active Recall**: Specialized drill workstations, such as real-time audio-synchronized dictation with character- and word-level diffing engines.
3. **Cognitive Ergonomics & Progressive Profiling**: Clear visual hierarchy based on modern design systems (e.g., Bento Grid layouts, CEFR-aligned difficulty tagging, and responsive split-screen containers with independent scrolling).
4. **Behavioral Retention Mechanics**: Low-latency, game-inspired feedback loops, including audio synthesis via the Web Audio API, combo/fever multipliers, and visual mastery radars.

### 1.2 Purpose of this Benchmark Report
This report provides a comprehensive UI/UX analysis of leading domestic and international TOEIC platforms—specifically **Study4**, **Prep.vn**, **IIG Vietnam CBT**, and the **ETS Official TOEIC Online Delivery System**. It synthesizes empirical interaction patterns into concrete, production-ready specifications for noble-franklin’s core modules:
- `GrammarEngine` (`js/grammar-module.js`)
- `DynamicTopicVocabEngine` (`js/dynamic-topic-vocab-engine.js`)
- `VocabGameWorkstation` (`js/vocab-game-workstation.js`)
- `DailyDictationWorkstation` (`js/dailydictation-workstation.js`)
- `ToeicListeningWorkstation` & `ToeicReadingWorkstation`

---

## 2. Deep-Dive Benchmark of Leading Competitors

```
+----------------------------------------------------------------------------------------------------+
|                               COMPETITOR PLATFORM POSITIONING MAP                                  |
+----------------------------------------------------------------------------------------------------+
|                                                                                                    |
|    High Simulation Fidelity (Official CBT)                                                        |
|                    ▲                                                                               |
|                    │                                  [IIG Vietnam CBT]                            |
|                    │                                  * Secure kiosk environment                   |
|                    │                                  * Section-locked timing                      |
|                    │                                  * Zero study aids / raw test                 |
|                    │                                                                               |
|                    │         [ETS Official Online]                                                 |
|                    │         * High-contrast minimal UI                                            |
|                    │         * WCAG AAA Accessibility                                              |
|                    │                                                                               |
|  ◄─────────────────┼─────────────────────────────────────────────────────────────────►             |
|  Static Delivery   │                                                 Active Learning & Gamification|
|                    │                                                                               |
|                    │         [Study4]                         [Prep.vn]                            |
|                    │         * 2-column split-pane            * Virtual test room 3D aesthetics    |
|                    │         * Word-by-word dictation diff    * AI diagnostic score prediction     |
|                    │         * Community thread discussion    * Structured CEFR learning roadmap   |
|                    │                                                                               |
|                    ▼                                                                               |
|    High Feature Density (Self-Study SaaS)                                                          |
|                                                                                                    |
+----------------------------------------------------------------------------------------------------+
```

---

### 2.1 Study4 (Leading Vietnamese EdTech Test-Prep Platform)

Study4 is currently the market-leading self-prep web application in Vietnam for TOEIC and IELTS preparation.

#### Architectural Highlights & Interaction Patterns
- **2-Column Split-Pane Layout**: Employs a responsive dual-column desktop container. The left panel renders the stimulus (listening audio player or reading comprehension passage); the right panel renders the question items and radio-button option clusters. Each column possesses an independent CSS scroll container (`overflow-y: auto`), preventing viewport disorientation when navigating multi-question passages in Part 7.
- **Audio Scrubber & Playback Modifiers**: Standard HTML5 audio elements are enhanced with custom Web Audio controllers offering speed multipliers (`0.8x`, `1.0x`, `1.2x`, `1.5x`), quick skip buttons (`-5s`, `+5s`), and segment looping for intensive listening drill.
- **Synchronized Transcript Reveal**: In practice mode, transcripts remain hidden by default behind an accordion toggle. Once unlocked, timestamps in the transcript allow users to click any sentence to seek the audio directly to that exact millisecond offset.
- **Dictation Module**: Users listen to isolated dialogue chunks and transcribe spoken words into a text input. A real-time word-by-word diff engine compares the input string against the reference transcript upon submission, highlighting insertions, omissions, and spelling errors.
- **Community Commentary Layer**: At the bottom of each item, an asynchronous discussion tab allows test-takers to post queries, share mnemonic techniques, and upvote authoritative teacher explanations.

#### Critical Friction Points & UX Flaws
- **Mobile Responsive Breakdown**: On viewports narrower than 768px, the 2-column layout collapses into a single vertical column. In reading passages with five associated questions (Part 7), the user is forced to scroll continuously up and down between the text stimulus and the input radio buttons, drastically inflating cognitive load.
- **Visual Clutter & Ad Density**: Practice screens suffer from promotional sidebars and banner overlays that degrade the high-stakes test atmosphere.

---

### 2.2 Prep.vn (Virtual Exam Room & AI Diagnostic Platform)

Prep.vn focuses on premium, structured test-prep programs with an emphasis on simulated exam conditions and AI-assisted performance diagnostics.

#### Architectural Highlights & Interaction Patterns
- **"Phòng Thi Ảo" (Virtual Exam Room)**: Prep.vn constructs a psychological boundary prior to test initialization. Users must perform an automated hardware check (headphone audio clarity test, keyboard check, and screen resolution verification) before entering the locked test session.
- **Modern Aesthetic & Visual Polish**: Clean, contemporary interface built with modern CSS frameworks (Tailwind-like utility tokens, subtle drop shadows, smooth micro-interactions, and 8px border-radius containers).
- **AI-Driven Error Diagnostics**: Upon test completion, an analytics dashboard groups mistakes not merely by section, but by latent sub-skills (e.g., *Part 5: Conjunction vs. Preposition Confusion*; *Part 7: Multiple-Passage Information Synthesis*).
- **Gamified Learning Journeys**: Structured milestones with progress rings, daily practice streaks, and visual unlocks for target score bands (550, 750, 900+).

#### Critical Friction Points & UX Flaws
- **High Latency & DOM Overhead**: The extensive animation libraries and heavy background SVG illustrations result in sluggish initial page loads on lower-tier hardware, occasionally causing audio stutter during stream initialization.
- **Inflexible Review Flow**: In simulated exam mode, users cannot easily inspect transcripts or explanations without exiting the entire session and navigating through a multi-step post-exam funnel.

---

### 2.3 IIG Vietnam CBT (Official ETS In-Person Delivery System)

IIG Vietnam is the exclusive national organization authorized by ETS to administer official TOEIC tests in Vietnam. Their computer-based testing centers utilize the proprietary ETS testing software.

#### Architectural Highlights & Interaction Patterns
- **Strict Kiosk Security & Full-Screen Enforcement**: The exam operates inside a locked secure browser (preventing tab-switching, keyboard shortcuts, screen recording, or inspection tools).
- **Standardized Question Palette**: A persistent side/bottom navigation grid displays 100 questions per section. Each item button features three distinct visual states:
  - `Unanswered` (Neutral gray outline).
  - `Answered` (Solid blue fill).
  - `Flagged for Review` (Yellow triangular badge or flag icon in corner).
- **Listening Section Audio Lock**: Audio tracks play exactly once at a locked 1.0x speed without pause, rewind, or scrub controls. The audio automatically advances the screen upon conclusion of the allotted response gap.
- **Section-Lock Enforcement**: The 45-minute Listening section is strictly quarantined from the 75-minute Reading section. Examinees cannot preview Reading questions during the Listening phase, nor can they revisit Listening items once the Reading countdown commences.

#### Critical Friction Points & UX Flaws
- **Outdated Ergonomics**: The interface maintains a legacy enterprise visual aesthetic resembling early 2010s desktop software. Small click-target areas on radio buttons (under 24px) create target-acquisition friction on non-calibrated touchscreen workstations.

---

### 2.4 ETS Official Test Delivery System (TOEIC Online)

The global cloud-based delivery platform engineered by ETS for institutional and remote proctored testing.

#### Architectural Highlights & Interaction Patterns
- **Minimalist High-Contrast Interface**: Pure white background (`#FFFFFF`), high-contrast dark gray typography (`#1A1A1A`), and cobalt blue active states (`#004B87`). Completely devoid of decorative graphics, prioritizing readability and zero visual distraction.
- **WCAG 2.1 AAA Accessibility Compliance**: Full keyboard navigability (tabbing through radio options, spacebar selection, arrow keys for navigation). Integrated high-contrast mode toggle and dynamic font-resizing without layout distortion.
- **Pre-Flight Hardware Check**: Mandatory 4-step diagnostic wizard:
  1. OS and browser compatibility confirmation.
  2. Audio loopback test (user listens to a 5-second sample chime and clicks confirmation).
  3. Network bandwidth latency verification (<150ms round-trip ping required).
  4. Display scaling check (verifies minimum 1024x768 effective viewport).

---

### 2.5 Comprehensive UX Feature Comparison Matrix

| UI/UX Dimension | Study4 | Prep.vn | IIG Vietnam CBT | ETS Official Online | noble-franklin (Target Blueprint) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Split-Screen Stimulus/Question** | Yes (CSS split-pane) | Yes (Card-based split) | Yes (Fixed frame) | Yes (Standard 50/50) | **Yes (Independent responsive scroll panes)** |
| **Responsive Mobile Layout** | Yes (Linear collapse) | Yes (Mobile optimized) | No (Desktop Kiosk only)| No (Desktop Only) | **Yes (Smart Tabbed View on Mobile <768px)** |
| **Audio Speed Controls** | 0.8x – 1.5x slider | 0.8x – 1.25x buttons | Locked (1.0x only) | Locked (1.0x only) | **Dual Mode: Practice (0.75-1.5x) vs Exam (1.0x locked)** |
| **Real-Time Dictation Diffing** | Yes (Word-level diff)| No (Static drill) | No | No | **Yes (Myers algorithm character+word diffing)** |
| **Question Palette Navigation** | Persistent bottom/side| Modal popup drawer | Persistent side grid | Persistent top bar | **Sticky collapsible palette with state filters** |
| **Instant Explanations / Feedback**| Post-test or practice | Post-test diagnostic | No (Formal exam) | No (Formal exam) | **3-Step Reasoning Drawer (Instant or Review)** |
| **Gamification & CEFR Tracking** | Basic XP points | High (Streaks, Journeys)| None | None | **CEFR Badges, Combo Multipliers, Web Audio VFX** |
| **Dark Mode Support** | Yes | No (Light mode only) | No | High-contrast toggle | **Native Dark/Light theme with CSS variables** |

---

## 3. Specialized Feature Deep-Dives & UX Patterns

### 3.1 2-Column Test Interface Architecture

The dual-column layout is the recognized standard for computer-based reading and listening comprehension. Its implementation requires strict front-end layout isolation to prevent page-level scroll synchronization bugs.

```
+----------------------------------------------------------------------------------------------------+
| 2-COLUMN VIEWPORT ARCHITECTURE (DESKTOP: >= 1024px)                                               |
+----------------------------------------------------------------------------------------------------+
| [STICKY TOP BAR: Test Title | Timer: 74:15 | Question 152/200 | Exit Button | Submit Button]       |
+-------------------------------------------------+--------------------------------------------------+
| LEFT PANEL (Stimulus / Reading Passage)         | RIGHT PANEL (Questions & Option Choices)         |
| Container: flex: 1 1 50%; overflow-y: auto;    | Container: flex: 1 1 50%; overflow-y: auto;     |
|                                                 |                                                  |
| ┌─────────────────────────────────────────────┐ | ┌──────────────────────────────────────────────┐ |
| │ [Passage Header: Questions 152-154 refer to  │ | │ 152. What is the main purpose of the notice? │ |
| │  the following customer service email]       │ | │   (A) To introduce a new billing policy      │ |
| │                                             │ | │   (B) To apologize for a service disruption  │ |
| │ From: support@apexlogistics.com             │ | │   (C) To announce a company relocation       │ |
| │ To: j.miller@vanguard.org                   │ | │   (D) To request confirmation of an order    │ |
| │ Date: October 14, 2026                      │ | │                                              │ |
| │ Subject: Shipment Delay Notification         │ | ├──────────────────────────────────────────────┤ |
| │                                             │ | │ 153. According to the email, what should     │ |
| │ Dear Mr. Miller,                            │ | │      customers do by Friday?                 │ |
| │ We regret to inform you that severe weather │ | │   (A) Submit updated shipping manifests      │ |
| │ conditions in the northern corridor have    │ | │   (B) Contact their regional account manager │ |
| │ necessitated a temporary suspension of...   │ | │   (C) Download the newest mobile app update  │ |
| │ [Passage text continues with independent    │ | │   (D) Pay outstanding invoice balances       │ |
| │  vertical scrolling capability]             │ | │                                              │ |
| └─────────────────────────────────────────────┘ | └──────────────────────────────────────────────┘ |
+-------------------------------------------------+--------------------------------------------------+
| [STICKY BOTTOM BAR: [◄ Prev] [Flag for Review] [Next ►] | Question Palette: 1..200 (Collapsible)]   |
+----------------------------------------------------------------------------------------------------+
```

#### CSS Layout Implementation Rules
1. **Container Flex Hierarchy**:
   ```css
   .cbt-exam-container {
     display: flex;
     flex-direction: row;
     height: calc(100vh - var(--header-height) - var(--footer-height));
     width: 100%;
     overflow: hidden;
   }
   .cbt-pane-left, .cbt-pane-right {
     flex: 1 1 50%;
     height: 100%;
     overflow-y: auto;
     overscroll-behavior: contain;
     padding: 24px;
   }
   ```
2. **Mobile Adaptive Strategy (<768px)**:
   - On mobile screens, the dual-column layout collapses. Rather than a long vertical stack, the workstation implements a **Segmented Sticky Tab Controller**: `[Passage / Audio]` vs `[Questions (3)]`.
   - The user taps between the tabs with 0ms delay, preserving their exact scroll positions in both panes.

---

### 3.2 Dictation Diffing Engine & Visual Feedback

The Daily Dictation module relies on immediate, non-punitive visual error localization. Testing reveals that full-sentence red strikeouts discourage learners, whereas character- and word-level diffing accelerates phonetic error recognition.

```
+----------------------------------------------------------------------------------------------------+
| DICTATION DIFFING VISUAL FEEDBACK PIPELINE                                                         |
+----------------------------------------------------------------------------------------------------+
|                                                                                                    |
|  Spoken Audio:      "The quarterly financial report will be submitted tomorrow morning."           |
|  User Input:        "The quaterly finacial report will submitted tomorow morning."                 |
|                                                                                                    |
|  Diffing Execution (Myers Diff + Levenshtein Distance Matrix):                                      |
|  Token 1: "The"         --> Match (Correct)                                                        |
|  Token 2: "quaterly"    --> Typo of "quarterly" (Distance = 1)   --> Yellow / Orange Warning       |
|  Token 3: "finacial"    --> Typo of "financial" (Distance = 1)   --> Yellow / Orange Warning       |
|  Token 4: "report"      --> Match (Correct)                                                        |
|  Token 5: [Missing]     --> "be" omitted                         --> Red Insertion Badge           |
|  Token 6: "will"        --> Match (Correct)                                                        |
|  Token 7: "submitted"   --> Match (Correct)                                                        |
|  Token 8: "tomorow"     --> Typo of "tomorrow" (Distance = 1)    --> Yellow / Orange Warning       |
|  Token 9: "morning."    --> Match (Correct)                                                        |
|                                                                                                    |
|  Visual Display Output:                                                                            |
|  [The] [quarterly (quaterly)] [financial (finacial)] [report] [will] [^be] [submitted] [tomorrow] |
|                                                                                                    |
+----------------------------------------------------------------------------------------------------+
```

#### Diff Algorithm Specifications
1. **Tokenization**: The input and reference strings are normalized:
   - Convert to lowercase.
   - Strip non-essential punctuation (periods, commas, hyphens) while preserving apostrophes in contractions (*don't*, *they'll*).
   - Split by whitespace into token arrays.
2. **Myers Diff with Levenshtein Sub-Pass**:
   - Standard Myers diff establishes token alignment (longest common subsequence).
   - For misaligned adjacent tokens $(U_i, R_j)$, calculate normalized Levenshtein distance:
     $$\text{Sim}(U_i, R_j) = 1 - \frac{\text{Levenshtein}(U_i, R_j)}{\max(|U_i|, |R_j|)}$$
   - If $\text{Sim} \ge 0.75$: Mark as `TYPO` (color: `#D97706` Amber) with inline suggested correction.
   - If $\text{Sim} < 0.75$: Mark as `INCORRECT` (color: `#DC2626` Crimson).
   - Tokens present in reference but missing in input: Mark as `MISSING` (color: `#E11D48` Rose with dashed border).
3. **Ergonomic Hotkeys**:
   - `Space` (when audio focused): Play / Pause audio segment.
   - `Ctrl + Left Arrow` / `Ctrl + Right Arrow`: Instantaneous 3-second rewind or fast-forward.
   - `Tab`: Replay current sentence loop without moving hands from typing position.

---

### 3.3 CEFR Gamification & Retention Mechanics

To transform repetitive test drilling into habitual engagement, noble-franklin integrates CEFR-based progression with sensory feedback loops.

```
+----------------------------------------------------------------------------------------------------+
| CEFR MASTERY & RETENTION ARCHITECTURE                                                             |
+----------------------------------------------------------------------------------------------------+
|                                                                                                    |
|  CEFR BAND     TOEIC EQUIVALENCE   ACCENT COLOR   BADGE DESIGNATION    ARENA MULTIPLIER            |
|  ─────────     ─────────────────   ────────────   ─────────────────    ────────────────            |
|  A1            100 – 250           #94A3B8 (Slate) Novice Initiate      1.0x Base Score            |
|  A2            255 – 400           #22C55E (Green) Waystage Scholar     1.2x Combo Multiplier      |
|  B1            405 – 600           #0EA5E9 (Sky)   Threshold Operator   1.5x Combo Multiplier      |
|  B2            605 – 780           #6366F1 (Indigo)Vantage Professional 2.0x Combo Multiplier      |
|  C1            785 – 900           #A855F7 (Purple)Effective Fluency    2.5x FEVER MODE Active     |
|  C2            905 – 990           #F59E0B (Amber) Master Executive     3.0x ULTRA FEVER Active    |
|                                                                                                    |
+----------------------------------------------------------------------------------------------------+
```

#### Sensory Feedback via Web Audio API (Zero Latency)
Network-loaded sound effects (such as `.mp3` or `.wav` assets) suffer from 50–200ms latency on mobile connections, causing cognitive disconnect. noble-franklin deploys procedural sound synthesis via the native browser `AudioContext`:
- **Correct Answer Chime**: High sine wave frequency sweep (880 Hz to 1320 Hz over 120ms with exponential decay).
- **Incorrect Answer Thud**: Low-frequency triangular wave (180 Hz dropping to 90 Hz over 180ms with low-pass filter at 300 Hz).
- **Streak / Fever Mode Fanfare**: Synthesized arpeggio (C5 - E5 - G5 - C6) triggered instantly when a user reaches a 5-question consecutive streak.

---

## 4. Concrete UI/UX Recommendations for noble-franklin Workstations

Below are direct, production-grade architectural and styling prescriptions for the noble-franklin codebase.

### 4.1 GrammarEngine (`js/grammar-module.js`)
**Current State**: Static exercise cards with minimal pacing feedback and simple inline answers.  
**Prescribed Overhaul**:
1. **ETS CBT-Inspired Header**:
   - Sticky top bar with a 30-second per-question countdown progress ring.
   - Clean, high-contrast typography: 18px Inter / System UI, 1.6 line height for the question stem.
2. **Question Palette (Items 1–30)**:
   - Floating collapsible horizontal/grid palette showing current question index, completed items, and flagged items.
3. **3-Step Reasoning Drawer (Instant Learning Mode)**:
   - When practicing in non-exam mode, clicking an answer choice reveals a collapsible drawer with:
     - *Step 1: Grammatical Category Identification* (e.g., Verb Tense, Relative Clause).
     - *Step 2: Elimination of Distractors* (Explicit rationale for rejecting choices A, C, D).
     - *Step 3: Collocation Rule & Reference Example*.

---

### 4.2 DynamicTopicVocabEngine (`js/dynamic-topic-vocab-engine.js`)
**Current State**: Generic vertical list of dictionary entries.  
**Prescribed Overhaul**:
1. **Bento Grid Layout**:
   - Multi-column, asymmetric cards with cohesive padding and rounded corners (`16px`).
2. **CEFR Badging with Exact Color Accents**:
   - Each word card displays its verified CEFR level (`A1`–`C2`) using the design system token palette.
3. **Interactive Audio Pronunciation Trigger**:
   - Compact button triggering Web Speech API or studio human audio with phonetic waveform visualization.
4. **Contextual Example Sentence with Keyword Highlighter**:
   - The target lemma is highlighted with an accent underline; associated collocations are italicized.

---

### 4.3 VocabGameWorkstation (`js/vocab-game-workstation.js`)
**Current State**: Confined `#vgArenaContainer` canvas with restricted vertical dimensions and clipped mobile layout.  
**Prescribed Overhaul**:
1. **Fluid Full-Width Canvas Container**:
   - Expand canvas container to `width: 100%; height: min(720px, calc(100vh - 140px));` with dynamic DPR (Device Pixel Ratio) auto-scaling to eliminate pixelation on Retina/4K displays.
2. **Mobile Virtual Keyboard Offset**:
   - Implement dynamic CSS viewport height (`100dvh`) and listen to `visualViewport.resize` events to automatically lift the game input field above the on-screen keyboard, preventing input occlusion.
3. **Visual Combo / Fever FX**:
   - Particle explosion system for 5x, 10x, and 20x combos using lightweight canvas rendering (zero DOM thrashing).
   - Dynamic peripheral neon glow border reflecting the active multiplier level.

---

### 4.4 DailyDictationWorkstation (`js/dailydictation-workstation.js`)
**Current State**: Basic text area with manual submission button.  
**Prescribed Overhaul**:
1. **Audio Waveform & Mini-Scrubber**:
   - Visual waveform indicator with draggable segment handles.
2. **Inline Diffing Display**:
   - Split view: Top pane shows the live diff visualization; bottom pane provides the active typing textarea.
3. **Speed Toggle Group**:
   - Pill button group (`0.75x`, `1.0x`, `1.25x`) with hotkey hints (`[`, `]`).

---

### 4.5 Listening & Reading Workstations (`js/toeic-listening-workstation.js`, `js/toeic-reading-workstation.js`)
**Prescribed Overhaul**:
1. **Universal 2-Column Split Pane**:
   - Enforce independent scrolling for passages and question clusters.
2. **Persistent Navigation Footer**:
   - Integrated status bar showing: `[Unanswered: 14] [Flagged: 2] [Answered: 84]`, with immediate jump capabilities.
3. **Option Elimination Tool**:
   - Right-click or long-press on any multiple-choice option to cross it out (strike-through style), mirroring paper test elimination tactics in a digital format.

---

## 5. Visual Wireframes & ASCII Layout Specifications

### 5.1 Desktop Viewport Layout (1280px+)

```
+----------------------------------------------------------------------------------------------------+
| [LOGO] noble-franklin TOEIC CBT    [Test 04 - Full Exam]     [Section: READING]   [Time: 00:58:24] |
+----------------------------------------------------------------------------------------------------+
| ◄ Back to Dashboard    | Question Palette: [1]..[152]..[200] (Open) | Flag Item [F] | Review Summary|
+--------------------------------------------------+-------------------------------------------------+
| STIMULUS VIEWPORT (Left Column)                  | QUESTION VIEWPORT (Right Column)                |
| Width: 50% | Overflow-Y: Auto                    | Width: 50% | Overflow-Y: Auto                   |
|                                                  |                                                 |
| ┌──────────────────────────────────────────────┐ | ┌─────────────────────────────────────────────┐ |
| │ Questions 153–155 refer to the memo below:   │ | │ 153. What is indicated about the facility?   │ |
| │                                              │ | │   (A) It is currently undergoing renovation │ |
| │ MEMORANDUM                                   │ | │   (B) It will expand its operating hours    │ |
| │ To: All Regional Logistics Coordinators      │ | │   (C) It was recently relocated downtown    │ |
| │ From: Directorate of Facility Management     │ | │   (D) It requires advance visitor permits   │ |
| │ Date: November 12, 2026                      │ | │                                             │ |
| │ Subject: Energy Efficiency Upgrades          │ | │ [Reasoning Drawer Toggle: Explain]          │ |
| │                                              │ | ├─────────────────────────────────────────────┤ |
| │ In accordance with our corporate ESG         │ | │ 154. According to the memo, what must       │ |
| │ commitments, all branch facilities will      │ | │      supervisors submit by Friday?          │ |
| │ begin transitioning to automated HVAC        │ | │   (A) Overtime compensation requests        │ |
| │ systems on Monday, November 17.              │ | │   (B) Equipment inventory logs              │ |
| │                                              │ | │   (C) Staff badge renewal forms             │ |
| │ During the retrofit window, departmental     │ | │   (D) Energy audit checklists               │ |
| │ supervisors must ensure that:                │ | │                                             │ |
| │ 1. All auxiliary computer terminals are      │ | ├─────────────────────────────────────────────┤ |
| │    powered down at the close of business.    │ | │ 155. In the memo, the word "retrofit" in     │ |
| │ 2. Temperature setpoints remain at 22°C.     │ | │      paragraph 2 is closest in meaning to:  │ |
| │                                              │ | │   (A) upgrade                               │ |
| │ Thank you for your continued cooperation.    │ | │   (B) inspection                            │ |
| └──────────────────────────────────────────────┘ | │   (C) relocation                            │ |
|                                                  | │   (D) termination                           │ |
|                                                  | └─────────────────────────────────────────────┘ |
+--------------------------------------------------+-------------------------------------------------+
| [◄ Previous Question]            [Status: 153 Answered | 47 Remaining]            [Next Question ►]|
+----------------------------------------------------------------------------------------------------+
```

---

### 5.2 Mobile Viewport Layout (<768px Adaptive Segmented Controller)

```
+------------------------------------------+
| noble-franklin CBT         [Time: 58:24] |
+------------------------------------------+
| Part 7: Reading Comprehension | Q 153/200|
+------------------------------------------+
|  [TAB: Stimulus (Memo)] | [*TAB: Questions (3)] |  <-- Sticky Segmented Tab
+------------------------------------------+
| Question 153 of 200        [Flag: ⚑]     |
|                                          |
| What is indicated about the facility?    |
|                                          |
| ( ) A. It is currently undergoing        |
|        renovation                        |
|                                          |
| (•) B. It will expand its operating      |
|        hours                             |
|                                          |
| ( ) C. It was recently relocated         |
|        downtown                          |
|                                          |
| ( ) D. It requires advance visitor       |
|        permits                           |
|                                          |
| ──────────────────────────────────────── |
| Question 154 of 200        [Flag: ⚑]     |
| ...                                      |
+------------------------------------------+
| [◄ Prev]   [Palette Grid: 153]   [Next ►]|
+------------------------------------------+
```

---

### 5.3 Bento Grid Layout for `DynamicTopicVocabEngine`

```
+----------------------------------------------------------------------------------------------------+
| DYNAMIC TOPIC VOCABULARY ENGINE (Bento Grid Architecture)                                          |
| Topic: Corporate Finance & Accounting | Target Band: B2 - Vantage (TOEIC 750+)                     |
+----------------------------------+----------------------------------+------------------------------+
| CARD 1: PRIMARY LEMMA (Span 2)   | CARD 2: CEFR METRIC (Span 1)     | CARD 3: AUDIO & PHONETICS    |
|                                  |                                  |                              |
|   depreciation                   |   Level: [B2 - Vantage]          |   /dɪˌpriː.ʃiˈeɪ.ʃən/        |
|   noun [uncountable]             |   Score Band: 650–800            |   [▶ Play Audio]             |
|                                  |   Frequency: Top 3.2%            |   Voice: Canadian Studio     |
|   Definition: The reduction in   |   Mastery: 84%                   |   Waveform: |||l|ll||l|      |
|   monetary value of an asset     |                                  |                              |
|   over time.                     |                                  |                              |
+----------------------------------+----------------------------------+------------------------------+
| CARD 4: COLLOCATIONS & SYNONYMS (Span 1) | CARD 5: CONTEXTUAL WORKPLACE EXAMPLE (Span 2)           |
|                                          |                                                         |
|   Strong Collocations:                   |   "The finance committee agreed to calculate the        |
|   • accelerated depreciation             |    annual depreciation of office equipment over a five- |
|   • accumulated depreciation             |    year operational lifespan."                          |
|   • tax-deductible depreciation          |                                                         |
|                                          |   *Synonym in Context*: amortization (intangible assets)|
+------------------------------------------+---------------------------------------------------------+
```

---

## 6. Design System Tokens for noble-franklin

To ensure visual consistency and streamlined front-end engineering, all workstations must implement the following unified design token specification:

```css
:root {
  /* ==========================================================================
     COLOR TOKENS: Core Palette & Semantics
     ========================================================================== */
  --bg-primary: #0F172A;          /* Slate 900 (Main dark background) */
  --bg-surface: #1E293B;          /* Slate 800 (Cards, panes, headers) */
  --bg-surface-elevated: #334155; /* Slate 700 (Modals, hover states) */
  --border-subtle: #334155;       /* Slate 700 border */
  --border-strong: #475569;       /* Slate 600 border */

  --text-primary: #F8FAFC;        /* Slate 50 (High-contrast typography) */
  --text-secondary: #94A3B8;      /* Slate 400 (Metadata, subtitles) */
  --text-muted: #64748B;          /* Slate 500 (Disabled states, hints) */

  --brand-primary: #3B82F6;       /* Blue 500 (Primary actions, active tab) */
  --brand-primary-hover: #2563EB; /* Blue 600 (Button hover) */
  --brand-accent: #6366F1;        /* Indigo 500 (Highlights, badges) */

  /* Semantic Feedback Tokens */
  --color-success: #10B981;       /* Emerald 500 (Correct, answered) */
  --color-warning: #F59E0B;       /* Amber 500 (Flagged, typo alert) */
  --color-danger: #EF4444;        /* Red 500 (Incorrect, countdown warning) */
  --color-info: #06B6D4;          /* Cyan 500 (Explanations, notes) */

  /* CEFR Level Accents */
  --cefr-a1: #94A3B8;             /* Slate 400 */
  --cefr-a2: #22C55E;             /* Green 500 */
  --cefr-b1: #0EA5E9;             /* Sky 500 */
  --cefr-b2: #6366F1;             /* Indigo 500 */
  --cefr-c1: #A855F7;             /* Purple 500 */
  --cefr-c2: #F59E0B;             /* Amber 500 */

  /* ==========================================================================
     TYPOGRAPHY SCALE
     ========================================================================== */
  --font-family-base: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  --font-family-mono: 'JetBrains Mono', 'Fira Code', monospace;

  --text-xs: 0.75rem;             /* 12px */
  --text-sm: 0.875rem;            /* 14px */
  --text-base: 1rem;              /* 16px */
  --text-lg: 1.125rem;            /* 18px */
  --text-xl: 1.25rem;             /* 20px */
  --text-2xl: 1.5rem;             /* 24px */
  --text-3xl: 1.875rem;           /* 30px */

  /* ==========================================================================
     SPACING & LAYOUT UNITS
     ========================================================================== */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-6: 24px;
  --space-8: 32px;
  --space-12: 48px;

  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-lg: 16px;
  --radius-full: 9999px;

  /* ==========================================================================
     Z-INDEX HIERARCHY
     ========================================================================== */
  --z-base: 1;
  --z-sticky-header: 100;
  --z-palette-drawer: 200;
  --z-modal-backdrop: 500;
  --z-modal-content: 510;
  --z-toast-notification: 1000;
}
```

---

## 7. Actionable Implementation Plan for Milestone 5

| Workstation / Component | Target Source File | Prescribed Engineering Actions |
| :--- | :--- | :--- |
| **Grammar Practice (Ảnh 3)** | `js/grammar-module.js` | 1. Implement ETS CBT header with 30s timer ring.<br>2. Integrate persistent Question Palette (1–30) with status flags.<br>3. Add collapsible 3-step reasoning drawer (`Step 1: Classification`, `Step 2: Elimination`, `Step 3: Collocation Rule`). |
| **Topic Vocab Generator (Ảnh 4)** | `js/dynamic-topic-vocab-engine.js` | 1. Implement responsive CSS Bento Grid container.<br>2. Bind verified CEFR levels (`A1`–`C2`) using design token color tags.<br>3. Embed interactive pronunciation cards with keyword highlighting. |
| **Vocab Arena (Ảnh 5)** | `js/vocab-game-workstation.js` | 1. Expand `#vgArenaContainer` to full fluid width with DPR scaling.<br>2. Integrate visual viewport listener to clear mobile soft keyboards.<br>3. Add combo multiplier VFX and zero-latency Web Audio sound synthesizer. |
| **Daily Dictation (Ảnh 2)** | `js/dailydictation-workstation.js` | 1. Implement Myers diff engine with character-level typo tolerance.<br>2. Add playback speed toggles (`0.75x`, `1.0x`, `1.25x`) and hotkey shortcuts.<br>3. Introduce live inline colored correction badges. |
| **Listening & Reading Engines** | `js/toeic-listening-workstation.js`<br>`js/toeic-reading-workstation.js` | 1. Implement 2-column split-pane container with independent vertical scrolling.<br>2. Add mobile segmented tab controller (`Stimulus` vs `Questions`).<br>3. Implement right-click / tap option cross-out elimination. |

This blueprint provides the exact engineering specifications required to elevate noble-franklin into an industry-leading TOEIC preparation workstation.
