# CEFR A1–C2 Mastery & Content Depth Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task cleanly, strictly adhering to zero external brand leakage in UI and never touching `/a1-cram/`.

**Goal:** Transform the Luồng A (CEFR A1 → C2) and shared practice engines from manual self-check links into an authentic mastery-credit progression system backed by expanded Vocab/Phrasal Verbs, deep Grammar quizzes with per-option explanations & THPT traps, C1–C2 native-pace Audio Studio packs with evidence-highlighted transcripts, and multi-passage CEFR academic reading sets.

**Architecture:**
- **Phase 1 (Telemetry & Integrity):** Remove manual "Đánh dấu xong" overrides in `js/roadmap-and-traps.js` for Luồng A (`cefrStages`). Wire quantitative telemetry from `VocabularyEngine`, `GrammarEngine`, `DailyDictationWorkstation`, `openEllloModal`, and `ToeicReadingWorkstation` into unified credit counters (`cefr_credits_v1`) so each of the 48 steps unlocks/completes automatically only upon hitting quantitative mastery thresholds. Enhance Grammar/Audio explanation panels with A/B/C/D distractor rationales and transcript evidence highlighting.
- **Phase 2 (Foundation Depth A1–B1 + THPT):** Expand `js/vocab-decks-data.js` (doubling A1–B1 decks + collocation/word-family tags), expand `js/grammar-quiz-data.js` (from 2–8 to ≥ 15 curated questions per core topic + THPT Error Identification & Sentence Transformation drills), and add independent CEFR A1–B1 everyday/news reading passages (`cefr_a1`, `cefr_a2`, `cefr_b1`) inside `js/reading-practice-independent.js`.
- **Phase 3 (Academic Jump B2 → C1 → C2):** Generate structured C1 & C2 Audio Studio tracks with synthesized multi-accent audio (`/api/media/tts-synth` / local data index so `/api/cefr-packs?level=ALL` covers `A1..C2` cleanly), add rich B2–C2 Collocations/Phrasal Verbs & C1–C2 academic reading passages (8+ passages, 400–700 words each), expand C1–C2 Grammar drills to ≥ 15–20 questions/topic, and wire end-of-stage **Capstone Assessments** across all 6 CEFR stages.

## Global Constraints
- Never touch anything under `/a1-cram/`.
- Never expose external brand/source names (`Test-English`, `British Council`, `Cambridge`, `Oxford`, `ELLLO`, `VOA`, `BBC`, `TED`, `DailyDictation`, `Study4`, `BestMyTest`, `YouGlish`, `Destination`, `Mai Lan Huong`, etc.) anywhere in rendered DOM text or user-facing strings.
- All modified JS must pass `node --check`, CSS must rebuild via `node scripts/build_swiss_bundle.js`, `www/` must stay synced, and every phase must pass `verify_e2e.js` in headless Cốc Cốc with `0` pageErrors/consoleErrors/externalLeaks.

## Review Focus
- Guest and signed-in learners completing vocab/grammar/dictation/audio steps persist credits across reloads under account/guest keys.
- Reading/Grammar/Audio highlight & distractor rationales do not leak HTML/XSS when rendering `<mark>` evidence highlights.
- Audio Studio (`openEllloModal`) continues returning HTTP 200/206 without external network requests (`0 externalLeaks`) even after adding C1–C2 tracks.
- `CEFR` manual step toggle returns `false` on automated/credit-locked steps; auto-sync unlocks step completion and advances stages cleanly when quantitative credits are satisfied.
- No existing TOEIC Luồng B tests (`ROADMAP_TOEIC_OK`, `MINI_CHECK_3STEP_AND_TIMER_OK`, `AIM_GUARD_AND_BANK_OK`) regress.

---

### Phase 1: Telemetry Credits, Zero Fake Checkoffs, & Evidence Highlighting
**Files:**
- Modify: `js/vocabulary-module.js` (emit mastered-word & deck completion credit updates on `markMastered()` / `checkSpelling()`)
- Modify: `js/grammar-module.js` (record `pct >= 75` passed topics in `grammar_mastered_topics_v1` inside `showSummaryModal()` + enhance A/B/C/D explanation formatting)
- Modify: `js/dailydictation-workstation.js` (save per-level completed counts into `dictation_done_levels_v1` inside `submitChallenge()`)
- Modify: `js/app-core.bundle.js` (track Audio Studio completion per level in `cefr_audio_done_v1` inside `checkCefrCloze()` / `answerCefrQuiz()` + highlight evidence sentences in transcript after check/answer)
- Modify: `js/roadmap-and-traps.js` (replace manual CEFR "Đánh dấu xong" buttons with live quantitative credit bars e.g. `12/24 từ · 2/3 chuyên đề · 3/5 bài`, require actual credits to complete all 8 steps per stage, preserve `calculateCefrUnlockState` compatibility)
- Test: Extend `verify_e2e.js` to prove manual CEFR step clicks are blocked and real Vocab/Grammar/Audio/Dictation credit events automatically mark steps done.

### Phase 2: Content Depth Expansion A1–B1 + THPT Drills
**Files:**
- Modify: `js/vocab-decks-data.js` (add rich CEFR A1–B1 everyday/PHRASAL decks + expand word entries)
- Modify: `js/grammar-quiz-data.js` (expand A1–B1 + THPT topics with ≥ 12–15 questions per topic, structured with per-option distractor explanations)
- Modify: `js/reading-practice-independent.js` & `js/roadmap-and-traps.js` (add dedicated `cefr_a1`, `cefr_a2`, `cefr_b1` non-TOEIC lifestyle/news passages with clickable `showEvidence` quotes and route Luồng A Stages 1–3 away from TOEIC business memos)

### Phase 3: Academic Leap B2 → C1 → C2 + C1/C2 Audio Packs
**Files:**
- Modify: `server.js` & create `data/cefr_c1_c2_packs.json` (or extend CEFR pack loader) so `/api/cefr-packs` serves authentic C1 & C2 academic talks/discussions with internal local audio playback (`/api/tts` / speech/cached audio) and 0 external domain leaks.
- Modify: `js/vocab-decks-data.js` (add Academic Collocations, Phrasal Verbs & C1–C2 Idioms/Nuance decks)
- Modify: `js/grammar-quiz-data.js` (expand B2, C1, C2 topics — Relative/Reduced Clauses, Conditionals, Subjunctive, Negative/Conditional Inversion, Cleft Sentences — to ≥ 15 questions/topic with error-finding & sentence transformation)
- Modify: `js/reading-practice-independent.js` & `js/roadmap-and-traps.js` (add B2 & C1–C2 long academic passages + align Capstone assessments across all 6 stages).
