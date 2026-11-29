# Architectural Synthesis & UI/UX Standardization Blueprint: Elevating Grammar CBT (Part 8) & Dynamic CEFR Vocab Generator (Part 9)

**Document Identifier**: `DOC-REP-SYNTH-2026-003`  
**Classification**: Product Design, Educational Architecture & Front-End Engineering Synthesis  
**Target Platform**: noble-franklin TOEIC Learning Ecosystem  
**Date**: November 2026  
**Status**: Strategic Advisory Report (Synthesis & Research Specification — No Code Executed)  
**Author**: Antigravity Technical Architecture Team  

---

## 1. Executive Summary & Synthesis Rationale

### 1.1 Context & Strategic Mandate
In prior platform engineering milestones, two comprehensive research baselines were established:
1. **`DOC-REP-TOEIC-2026-001` (TOEIC Sources Survey Report - Part 2)**: An exhaustive pedagogical and psychometric audit across official ETS test banks (ETS 2020–2026), Hackers TOEIC (Vols 1–3), New Economy, and YBM, defining item difficulty distributions, distractor typologies, and accent varieties.
2. **`DOC-REP-UX-2026-002` (Competitor UI/UX Benchmark Report - Part 4)**: An empirical analysis of industry leaders (Study4, Prep.vn, IIG Vietnam CBT, and ETS Online Delivery), formulating cognitive ergonomic standards, split-pane mechanics, audio synchronization, and visual design token systems.

The current mandate requires synthesizing these two empirical foundations into a **definitive UI/UX redesign and platform standardization blueprint** for:
- **Part 8: Grammar CBT Examination & Drill Engine** (`GrammarEngine` / `js/grammar-module.js`)
- **Part 9: Dynamic CEFR Vocab Generator & Multi-Tab Study Studio** (`DynamicTopicVocabEngine` / `js/dynamic-topic-vocab-engine.js` & `VocabularyEngine` / `js/vocabulary-module.js`)

The overarching objective is to eliminate existing user experience frictions, transform academic and psychometric rigor into intuitive interactions, and maximize acquisition and retention across four primary learner demographics: **Beginners / Loss of Roots (<500)**, **Intermediate Career Candidates (500–650)**, **Advanced High-Scorers (800–990)**, and **Mobile-First Commuters**.

---

### 1.2 Synthesis Framework: Grounding in Prior Research

```
+----------------------------------------------------------------------------------------------------+
|                                    STRATEGIC SYNTHESIS MATRIX                                      |
+----------------------------------------------------------------------------------------------------+
|                                                                                                    |
|   PART 2: EXAM SOURCE SURVEY                        PART 4: COMPETITOR UI/UX BENCHMARK             |
|   - ETS Authentic vs Hackers Traps                  - Split-Pane Independent Scrolling             |
|   - Psychometric Item Difficulty (IRT)              - Mobile Thumb-Zone Ergonomics (<768px)        |
|   - 4-Accent Variety (US, UK, AU, CA)               - Visual Feedback Loops & Web Audio Micro-Sfx  |
|   - Authentic Corporate Contexts                    - Bento-Grid Scaffolding & Progressive Reveal  |
|                         \                                  /                                       |
|                          \                                /                                        |
|                           ▼                              ▼                                         |
|                  +------------------------------------------------+                                |
|                  |     SYNTHESIS BLUEPRINT: PARTS 8 & 9 (2026)     |                                |
|                  |  - Grammar CBT Authentic Exam Standard         |                                |
|                  |  - Dynamic CEFR Vocab Infinite Generator       |                                |
|                  |  - Multi-Segment Attraction & Retention Engine |                                |
|                  +------------------------------------------------+                                |
|                                                                                                    |
+----------------------------------------------------------------------------------------------------+
```

---

## 2. In-Depth Audit & UI/UX Transformation of Part 8: Grammar CBT (`GrammarEngine`)

### 2.1 Current Architecture & Friction Analysis
The platform’s current `GrammarEngine` boasts strong algorithmic foundations: 35+ comprehensive grammar topics, LaTeX formula cleanup (`cleanGrammarFormula`), dual views (Theory vs Practice), and an initial implementation of ETS CBT question presentation. However, critical UI/UX and cognitive gaps impede broader adoption:

| Current Limitation | Root Cause | Learner Impact | Competitor / ETS Standard |
| :--- | :--- | :--- | :--- |
| **Monolithic Practice Flow** | Single linear 50-question stream without mode selection | Beginners feel overwhelmed; advanced learners cannot simulate timed Part 5 tests | Prep.vn dual mode: "Luyện Tập Sâu" vs "Thi Thử Bấm Giờ Kiosk" |
| **Rigid 30-Second Question Timer** | Hardcoded per-question countdown (`cbtTimerSeconds = 30`) | Artificial pressure on difficult clause items; unrealistic vs 75-minute aggregate RC section | IIG CBT section-level aggregate timer with optional pacing guides |
| **Mobile Split-View Collapse** | Practice column collapses underneath theory or question stems | Continuous scrolling up/down between context, formula, and options | Mobile-first sticky bottom answer sheet (Thumb Zone 48px) |
| **Text-Dense Explanations** | Explanations rendered as continuous markdown blocks | High cognitive fatigue; lack of visual contrast between correct rule and trap | Study4 visual diff cards: Step 1 (POS), Step 2 (Trigger), Step 3 (Trap) |
| **Absence of Mixed CBT Exams** | Drills restricted strictly to single-topic silos | Users master one topic in isolation but fail when Part 5 randomly alternates rules | ETS 30-Question Part 5 Speed Sprint with mixed psychometric calibration |

---

### 2.2 Standardized UI/UX Redesign Specifications for Part 8

#### A. Dual-Mode Examination Environment Switcher
To cater simultaneously to formative learning and summative test simulation, `GrammarEngine` must offer a prominent mode switcher at the top of the interface:

1. **Chế Độ Học Sâu (Deep Mastery & Diagnostic Mode)**:
   - Instant visual feedback on click (Emerald green for correct, Rose red for incorrect with `@keyframes shake`).
   - 3-Step Reasoning Drawer automatically slides into view or toggles upon request.
   - Formula Quick-Inspect: Clicking any blue underline in the explanation pops up the clean formula card without leaving the question.
   - Audio pronunciation of full sentence stems to train auditory grammar memory (Ear-training for Part 5).
2. **Chế Độ Mô Phỏng Thi Thật CBT (Authentic ETS CBT Mode)**:
   - High-contrast, distraction-free neutral aesthetic (Zinc/Slate slate-900 border, dark navy background, zero color hints).
   - Real-time aggregate timer: 15 minutes for 30 questions (strict 30-second average per Part 5 question).
   - Question Palette Matrix (1–30) with status tokens: `Answered` (Slate-700), `Unanswered` (Border only), and `Review Later / Flagged` (Amber badge with bookmark ribbon).
   - Complete lockout of explanations and translations until candidate clicks **"Nộp bài & Chấm điểm"**.

```
+----------------------------------------------------------------------------------------------------+
| [Mode: CBT Exam Simulation ▾]   [Part 5: Incomplete Sentences]          [⏱ 14:22 Remaining] [Flag ⚐]|
+----------------------------------------------------------------------------------------------------+
|                                                                                                    |
|  Question 108 of 130                                                                               |
|                                                                                                    |
|  The board of directors requested that the marketing division _______ the revised budget           |
|  proposals before the close of business on Thursday.                                               |
|                                                                                                    |
|    (A) submit                                                                                      |
|    (B) submits                                                                                     |
|    (C) submitting                                                                                  |
|    (D) will submit                                                                                 |
|                                                                                                    |
+----------------------------------------------------------------------------------------------------+
| [◀ Previous]   [Question Palette (30) ▾]   [Next ▶]                        [Nộp bài thi & Xem điểm]|
+----------------------------------------------------------------------------------------------------+
```

#### B. Visual 3-Step Analytical Reasoning Engine (Study4 & Hackers Inspired)
Rather than raw paragraphs of text, post-submission explanations must be structured into three visual cards:
- **Bước 1: Bóc Tách Cấu Trúc Câu (Syntactic Parsing)**: Visual diagram highlighting Subject, Main Verb, Subordinate Clause, and Object.
- **Bước 2: Dấu Hiệu Nhận Biết & Trọng Tâm (Trigger & Clue Spotting)**: Direct callout of the grammatical trigger (e.g., Subjunctive verb *requested that* requiring bare infinitive *V-bare*).
- **Bước 3: Giải Mã Bẫy Đề Thi ETS (Distractor Deconstruction)**: Direct explanation of why each incorrect distractor is psychologically tempting (e.g., Distractor (B) *submits* traps candidates who treat *division* as a singular subject and miss the subjunctive mandate).

---

## 3. In-Depth Audit & UI/UX Transformation of Part 9: Dynamic CEFR Vocab Generator (`DynamicTopicVocabEngine` & `VocabularyEngine`)

### 3.1 Current Architecture & Friction Analysis
The platform’s vocabulary system combines:
- `DynamicTopicVocabEngine`: Datamuse API (up to 250 semantic tokens), automated Google GTX translation, FreeDict IPA lookup, and session exclusion sets.
- `VocabularyEngine`: 5-tab study workstation (Study, Flashcards, Typing, Audio, Collocations) and gamified Match Arena.

Despite its exceptional technical throughput, the user interface exhibits notable friction points:

| Current Limitation | Root Cause | Learner Impact | Benchmark Recommendation |
| :--- | :--- | :--- | :--- |
| **Static Topic Selectors** | Traditional dropdowns and text inputs lack visual allure | Users default to the first 2 topics; 80% of infinite lexical power remains undiscovered | Interactive Topic Bento Grid with CEFR coverage tags & word count previews |
| **Lack of Contextual Realism** | Datamuse returns raw single lemmas without authentic sentences | Vocabulary memorization is decoupled from Part 5–7 reading scenarios | Automated ETS Authentic Micro-Context Engine (1 sentence + 1 collocation per lemma) |
| **Single Acoustic Profile** | Default browser Web Speech synthesis with unpredictable quality | Inability to prepare for authentic UK, Australian, and Canadian test voices | 4-Flag Accent Switcher (🇺🇸 US, 🇬🇧 UK, 🇦🇺 AU, 🇨🇦 CA) with speed toggle (0.8x / 1.0x) |
| **Collocation Isolation** | Match Arena displays isolated pairs without corporate semantics | Fails to develop collocation reflex needed for Part 5 preposition questions | Sentence-Level Collocation Insertion Matrix with Web Audio combo sound effects |

---

### 3.2 Standardized UI/UX Redesign Specifications for Part 9

#### A. Interactive Bento Grid Topic Discovery & CEFR Visual Profiler
Replace plain dropdown menus with a **Visual Bento Discovery Hub**:
- **Bento Category Tiles**: Vivid gradient cards categorized into major TOEIC domains (*Corporate Operations, Human Resources, International Logistics, Finance & Banking, Technical Engineering*).
- **CEFR Distribution Pill**: Each topic tile displays an empirical distribution mini-bar (e.g., `A2: 20% | B1: 45% | B2: 25% | C1: 10%`).
- **Target Score Filter Tabs**: `All (A1–C2)`, `Foundation (Target 450–550)`, `Competency (Target 650–750)`, and `Mastery (Target 850–990)`. Clicking a tab instantly recalculates the Datamuse frequency thresholds to deliver words exclusively matched to that ambition.

```
+----------------------------------------------------------------------------------------------------+
|  EXPLORE TOEIC VOCABULARY BY TOPIC & CEFR TARGET                                                   |
|  [🎯 Target 450-550 (A2-B1)]   [🔥 Target 600-750 (B1-B2)]   [⚡ Target 800-990 (B2-C1)]   [Tự điền] |
+----------------------------------------------------------------------------------------------------+
| +-----------------------------+ +-----------------------------+ +--------------------------------+ |
| | 📈 Hợp Đồng & Đàm Phán      | | 🚢 Xuất Nhập Khẩu & Vận Tải | | 💼 Tuyển Dụng & Nhân Sự        | |
| | 120 từ · CEFR B1-B2         | | 95 từ · CEFR B1-C1          | | 110 từ · CEFR A2-B2            | |
| | [abide by, specify, covenant] | [consignment, dispatch, cargo]| [probation, candidate, resume] | |
| | [ Bắt đầu học ➔ ]           | | [ Bắt đầu học ➔ ]           | | [ Bắt đầu học ➔ ]              | |
| +-----------------------------+ +-----------------------------+ +--------------------------------+ |
+----------------------------------------------------------------------------------------------------+
```

#### B. The ETS Micro-Context 4-Layer Vocab Card
Every generated word must render a structured 4-layer learning card inspired by PassToeic and Study4:
1. **Pronunciation & Accent Bar**: Distinct badges for US and UK phonetic transcriptions, accompanied by 2 dedicated sound triggers (Web Audio API with native audio pre-caching).
2. **Business Sense & Definition**: Concise Vietnamese definition accompanied by a CEFR-calibrated English descriptor.
3. **ETS Micro-Scenario (Part 5/6 Simulation)**: A realistic sentence stem showing the word in action with the keyword highlighted in bold indigo.
4. **Collocation & Trap Warning (Hackers Style)**: Highlighting frequent pairings (*comply with* vs *abide by*), prepositions (*eligible for* vs *entitled to*), and confusing lookalikes.

---

## 4. Multi-Segment User Acquisition & Retention Strategy

To dramatically increase platform appeal, engagement, and daily active user (DAU) retention, noble-franklin must intentionally tailor its learning loops to four key user personas.

```
+----------------------------------------------------------------------------------------------------+
|                                     USER PERSONA SEGMENTATION                                      |
+----------------------------------------------------------------------------------------------------+
|                                                                                                    |
|  [Segment 1: Beginners & Loss of Roots]          [Segment 2: Intermediate Career Aspirants]         |
|  - Score: <500 | CEFR: A1-B1                     - Score: 500-650 | CEFR: B1-B2                    |
|  - Goal: Graduation requirement                  - Goal: Promotion, corporate certification        |
|  - Needs: Low friction, visual mnemonics,        - Needs: Speed, high-frequency patterns,          |
|    bilingual scaffolding, streak gamification      formula cheat sheets, Part 5 trap mastery       |
|                                                                                                    |
|  [Segment 3: Advanced Achievers & Instructors]   [Segment 4: Mobile-First Daily Commuters]         |
|  - Score: 800-990 | CEFR: B2-C1                  - All score bands on mobile devices (<768px)      |
|  - Goal: Scholarship, teacher certification      - Goal: Micro-learning during transit / breaks    |
|  - Needs: Hackers-grade traps, 20s timers,       - Needs: Thumb-zone controls, zero horizontal     |
|    subtle nuance deconstruction, offline bank      scroll, offline audio caching, 3-min sprints    |
|                                                                                                    |
+----------------------------------------------------------------------------------------------------+
```

### 4.1 Segment 1: Beginners & Loss of Roots (Target <500)
- **Primary Pain Point**: Intimidation by dense English paragraphs, confusion between basic parts of speech, fear of failure.
- **Dedicated UI/UX Enhancements**:
  1. **Bilingual Toggle Default**: Always initiate with clear Vietnamese translations enabled; learners can toggle off as confidence grows.
  2. **Visual Formula Cards**: Replace abstract algebraic formulas with intuitive color-coded badge diagrams: `[ Chủ ngữ (S) ] + [ Động từ (V) ] + [ Tân ngữ (O) ]`.
  3. **Low-Stakes Micro-Quizzes**: 5-question bite-sized checkpoints with instant positive reinforcement, Sói Mây celebrations, and confetti effects upon completion.
  4. **"Why This Word Matters" Hook**: Every vocabulary item highlights its exact frequency rank in ETS exams (e.g., *"Xuất hiện trong 9/10 đề ETS gần nhất"*).

### 4.2 Segment 2: Intermediate Career Aspirants (Target 500–650)
- **Primary Pain Point**: Time management in Reading (running out of time before Part 7), recurring errors on Part 5 grammar traps.
- **Dedicated UI/UX Enhancements**:
  1. **Pacing Indicator & Speed Meter**: Real-time ticker showing whether the candidate answered within the target 30-second window for Part 5.
  2. **Frequent Trap Heatmap**: Direct visual link to `TOEICTrapsEngine`, highlighting the candidate’s personal vulnerability index (*Subject-Verb Agreement*, *Relative Clauses*, *Word Form*).
  3. **Formula Cheat Sheet Modal**: A one-tap floating slide-out drawer providing instant access to the top 20 golden TOEIC formulas during practice sessions.

### 4.3 Segment 3: Advanced High-Scorers & Instructors (Target 800–990)
- **Primary Pain Point**: Conventional prep apps are too easy; lacks exposure to high-difficulty Hackers-style distractors, inversion structures, and nuanced business vocabulary.
- **Dedicated UI/UX Enhancements**:
  1. **Hackers Hardcore Mode**: Dedicated toggle in `GrammarEngine` filtering questions exclusively to Difficulty 4 and 5 (subjunctives, double-prepositions, inverted conditionals).
  2. **Speed Blitz Timer (15s Challenge)**: Extreme time limit simulation to condition lightning-fast reading reflexes.
  3. **Semantic Distinction Cards**: Fine-grained synonym dissection (e.g., explaining why *comprehend* is contextually unacceptable compared to *apprehend* or *grasp* in legal lease contexts).

### 4.4 Segment 4: Mobile-First Daily Commuters
- **Primary Pain Point**: Clunky desktop-first layouts on mobile, awkward typing requirements on cramped virtual keyboards, high latency over mobile networks.
- **Dedicated UI/UX Enhancements**:
  1. **Thumb-Zone Optimization (Bottom 40% of Screen)**: Primary actions (Next question, Option select, Audio repeat, Submit) anchored strictly within ergonomic thumb reach (minimum 44x44px touch targets).
  2. **Swipe Navigation Gestures**: Smooth horizontal swipe left/right to move between questions in Part 5 without hunting for small arrow buttons.
  3. **3-Minute Capsule Drills**: Dedicated short-session templates enabling users to finish 1 complete vocabulary match or 5 grammar questions within a single subway or bus transit window.
  4. **Aggressive Offline PWA Caching**: Pre-caching audio snippets and question databases into Service Worker IndexedDB storage, ensuring zero stuttering in elevator or low-connectivity zones.

---

## 5. Architectural Implementation Blueprint & Non-Breaking Integration Matrix

The following table provides concrete implementation specifications for when engineering development commences:

| Platform Module | Target File | Proposed Structural Enhancement | Non-Breaking Guard |
| :--- | :--- | :--- | :--- |
| **Grammar Engine** | `js/grammar-module.js` | Add `GrammarEngine.setExamMode(isCbt)` and aggregate countdown timer (`cbtAggregateSeconds`) | Preserves existing `grammar_progress_${slug}` state and fallback structure |
| **Reasoning UI** | `js/grammar-module.js` | Refactor `buildExplanationHTML` to render 3 visual cards (Syntax, Trigger, Trap) | Plain text fallback if structured step data is absent |
| **Vocab Generator** | `js/dynamic-topic-vocab-engine.js` | Add CEFR-preset frequency filter `targetScoreBand` ('450', '650', '850') | Defaults to existing 250-word balanced pool if unselected |
| **Vocab Studio UI** | `js/vocabulary-module.js` | Implement Bento Topic Hub with empirical CEFR distribution pills | Replaces static select without altering routing hashes |
| **Touch Ergonomics**| `css/` & `index.html` | Add `.thumb-zone-bar` sticky bottom navigation on viewports `< 768px` | Scoped strictly via `@media (max-width: 767px)` |
| **Sound System** | `js/pvp-arena-client.js` & `js/vocab-game-workstation.js` | Standardize WebAudio synthesizer nodes for ding/error/fever feedback | Graceful silent degradation if WebAudio is blocked |

---

## 6. Conclusion & Roadmap Summary

By integrating the empirical findings of the **TOEIC Sources Survey Report (Part 2)** and the **Competitor UI/UX Benchmark Report (Part 4)**, this synthesis provides a clear, high-impact blueprint for noble-franklin. 

Standardizing Part 8 (Grammar CBT) around authentic ETS examination ergonomics and structured 3-step reasoning, while transforming Part 9 (Dynamic CEFR Vocab Generator) into a visual Bento Discovery Hub with multi-accent support, will elevate the platform to parity with elite EdTech products (Study4, Prep.vn) while retaining noble-franklin's unique competitive advantages: zero paywalls, instantaneous client-side performance, and deep algorithmic personalization.
