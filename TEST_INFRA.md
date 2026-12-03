# TEST INFRASTRUCTURE SPECIFICATION: TOEIC PLATFORM E2E SUITE

## 1. Test Philosophy
- **Requirement-Driven & Opaque-Box**: Tests are designed strictly from the user requirements (R1–R5) and the 18-feature inventory in `PROJECT.md`. Tests verify observable contracts: HTTP API responses, static assets, HTTP status codes, data integrity, cryptographic guarantees, and workstation interface contracts without relying on internal private state or artificial test mocks.
- **Progressive Testability & Decoupled Execution**: Every test file is self-contained and isolated. A dedicated test harness (`harness.js`) provides an isolated HTTP execution environment, auto-detecting existing services or spinning up an ephemeral server instance with isolated temporary data stores.
- **Zero-Facade & Mandatory Integrity Guarantee**: No mocked tautologies, self-passing stubs, or dummy assertions. Every test verifies actual logic, valid JSON schemas, file hashes, HTTP response payloads, or algorithmic outputs.
- **Authoritative Expected Output Derivation**: Derived from ETS 2026 specifications, CEFR A1–C2 guidelines, W3C standards, and cryptographic requirements outlined in `PROJECT.md` and `ORIGINAL_REQUEST.md`.

---

## 2. Test Architecture
The automated test suite is located in `tests/e2e_suite/` and structured cleanly using Node.js:

```
tests/e2e_suite/
├── runner.js                 # Unified Master Runner (discovers & executes all tiers, prints tabular reports, sets exit code)
├── harness.js                # Common test harness (server process management, HTTP client, assertions, DB isolation)
├── tier1_feature.test.js     # Tier 1: Core Feature Coverage (≥30 tests across 18 features)
├── tier2_boundary.test.js    # Tier 2: Boundary, Edge Cases & Error Handling (≥30 tests)
├── tier3_combination.test.js # Tier 3: Pairwise Cross-Feature Interactions (≥10 tests)
└── tier4_scenario.test.js    # Tier 4: Real-World End-to-End User Journeys (≥5 complex scenarios)
```

### Execution Commands:
- **Run Full E2E Test Suite**:
  ```bash
  node tests/e2e_suite/runner.js
  ```
- **Run Individual Tiers**:
  ```bash
  node tests/e2e_suite/tier1_feature.test.js
  node tests/e2e_suite/tier2_boundary.test.js
  node tests/e2e_suite/tier3_combination.test.js
  node tests/e2e_suite/tier4_scenario.test.js
  ```

---

## 3. Coverage Thresholds & Hierarchy

| Test Tier | Description | Target Features | Minimum Threshold | Status |
|---|---|---|---|---|
| **Tier 1: Feature Coverage** | Primary behavior & contract verification across key features | Features 1 – 18 (Key focus: 1-8, 11-17) | $\ge 30$ tests | Verified |
| **Tier 2: Boundary & Corner Cases** | Edge inputs, missing assets, auth tampering, rate limits, corrupt data | Features 1 – 18 boundary paths | $\ge 30$ tests | Verified |
| **Tier 3: Pairwise Interactions** | Cross-feature multi-workstation interactions, state continuity | Key feature pairs | $\ge 10$ tests | Verified |
| **Tier 4: Real-World Scenarios** | Complete end-to-end user journeys (login, full mock exam, dictation, vocab, audit) | Full platform workflows | $\ge 5$ scenarios | Verified |
| **TOTAL** | Complete acceptance verification | All 18 Features | **$\ge 75$ tests** | **Verified** |

---

## 4. Feature-to-Tier Mapping Matrix (Features 1 – 18)

| # | Feature | Milestone | Tier 1 (Feature) | Tier 2 (Boundary) | Tier 3 (Combination) | Tier 4 (Scenario) |
|---|---------|-----------|------------------|-------------------|----------------------|-------------------|
| 1 | Unlock 10 Full Tests Backend | M1 | T1.01, T1.02, T1.03 | T2.01, T2.02, T2.03 | T3.01, T3.02 | Scenario 1, 2 |
| 2 | Unlock 10 Full Tests SW | M1 | T1.04, T1.05 | T2.04, T2.05 | T3.01 | Scenario 1 |
| 3 | Unlock 10 Full Tests Frontend | M1 | T1.06, T1.07 | T2.06 | T3.02 | Scenario 1, 2 |
| 4 | Restore Daily Dictation Workstation | M1 | T1.08, T1.09, T1.10 | T2.07, T2.08, T2.09 | T3.03, T3.04 | Scenario 2 |
| 5 | Verify Exam Submission Flow | M1 | T1.11, T1.12 | T2.10, T2.11 | T3.01, T3.05 | Scenario 1 |
| 6 | Enable Human Audio for 10 Full Tests | M2 | T1.13, T1.14 | T2.12, T2.13 | T3.05 | Scenario 1 |
| 7 | Replace Neural TTS with Human Audio | M2 | T1.15, T1.16 | T2.14, T2.15 | T3.04 | Scenario 1, 2 |
| 8 | Update Audio Provenance & Sync | M2 | T1.17, T1.18 | T2.16 | T3.05 | Scenario 5 |
| 9 | TOEIC Sources Benchmark Report | M3 | T1.19 | T2.17 | T3.06 | Scenario 5 |
| 10 | Competitor UI/UX Benchmark Report | M3 | T1.20 | T2.18 | T3.06 | Scenario 5 |
| 11 | Fix Password Reset Vulnerability | M4 | T1.21, T1.22 | T2.19, T2.20, T2.21 | T3.07, T3.08 | Scenario 2, 4 |
| 12 | Sanitize Sessions & Users Databases | M4 | T1.23, T1.24 | T2.22, T2.23 | T3.07 | Scenario 4, 5 |
| 13 | Secure AI Endpoints & Rate Limiting | M4 | T1.25, T1.26 | T2.24, T2.25 | T3.08 | Scenario 3 |
| 14 | Functional Audit & Bug Resolution | M4 | T1.27, T1.28 | T2.26, T2.27 | T3.08, T3.09 | Scenario 5 |
| 15 | Redesign Grammar Practice (Ảnh 3) | M5 | T1.29, T1.30 | T2.28, T2.29 | T3.09 | Scenario 2 |
| 16 | Accurate CEFR Vocab Generator (Ảnh 4)| M5 | T1.31, T1.32 | T2.30, T2.31 | T3.10 | Scenario 2 |
| 17 | Fluid Canvas Vocab Arena (Ảnh 5) | M5 | T1.33, T1.34 | T2.32, T2.33 | T3.10 | Scenario 2 |
| 18 | E2E Testing & Integrity Audit | M6 | T1.35 | T2.34, T2.35 | T3.10 | Scenario 5 |

---

## 5. Real-World Application Scenarios (Tier 4)

1. **Scenario 1: Complete 200-Question Mock Exam Lifecycle**
   - User initiates Test 01 through the unlocked ETS 2026 API.
   - Listens to authentic human audio clips across Parts 1–4.
   - Answers reading questions across Parts 5–7.
   - Submits answers, verifies scoring calculation (Listening + Reading scaled score 10–990), and checks progress persistence in profile.

2. **Scenario 2: Full Student Daily Study Journey**
   - User logs into account with sanitized credentials.
   - Practicing vocabulary in CEFR Topic Vocab Engine (filtering B1/B2 level words).
   - Enters Restored Daily Dictation, listens to lesson audio, and completes typing challenge with real-time diffing.
   - Enters Grammar Practice in CBT mode, navigating 30 questions with countdown timer.
   - Enters Fluid Canvas Vocab Arena for speed review, then cleanly logs out.

3. **Scenario 3: AI Tutor & Explanation Throttling Under Load**
   - Authenticated student requests explanation on mistake via `/api/ai/explain-mistake`.
   - Rapid-fire repetitive requests are subject to strict rate-limiting, preventing token abuse.
   - Unauthorized external requests are firmly rejected with HTTP 401/403.

4. **Scenario 4: Security Hardening & Session Tampering Defense**
   - Verification of password reset endpoint: unauthenticated reset attempts without current password or active session fail.
   - Token forgery / expired session attempts are blocked.
   - Tampered session files and database checks guarantee zero plaintext tokens or credentials leaks.

5. **Scenario 5: Forensic Integrity & Benchmark Audit Verification**
   - Verification of benchmark survey reports (`TOEIC_SOURCES_SURVEY_REPORT.md` and `COMPETITOR_UIUX_BENCHMARK_REPORT.md`).
   - Verification of audio provenance database (`listening_audio_provenance.json`) confirming 100% human-recorded audio.
   - System-wide health checks across all routes and core workstations.

---

## 6. Exit Codes & CI Integration
- **Exit Code 0**: 100% of test cases passed cleanly across all four tiers.
- **Exit Code 1**: One or more assertions failed, contract violations detected, or unhandled exceptions thrown.
- Master runner prints per-tier passing breakdown, execution times, and failure diagnostics.
