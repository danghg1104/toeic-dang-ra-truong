/**
 * ============================================================================
 * THPT EXAM & STAGE DRILL SPLIT-SCREEN WORKSTATION (LAZY MODULE — 0 KB BOOT)
 * ----------------------------------------------------------------------------
 * Phục vụ trọn vẹn 10 Chặng THPT (micro-drills, 3 tầng, xoắn ốc 70/30, rematch)
 * và Kho Đề Mock THPT 40 câu / 50 phút với:
 *   - Split-screen cuộn độc lập Trái (Đề/Đoạn văn) — Phải (Câu hỏi + Bảng 40 ô)
 *   - Highlighter bôi vàng đoạn văn (tự lưu trong nháp)
 *   - Flag (Phân vân) & Cross-out (Gạch bỏ phương án A/B/C/D)
 *   - Tự động lưu nháp mỗi 5 giây & khi thao tác (F5 không mất bài)
 * ============================================================================
 */
(function (global) {
    'use strict';

    const LETTERS = ['A', 'B', 'C', 'D'];
    const ROMAN_SLOTS = ['I', 'II', 'III', 'IV'];
    const DIFF_SKILL_SETS = {
        paraphrase_inference: new Set(['paraphrase_sentence', 'inference', 'closest_meaning', 'opposite_meaning']),
        insertion_neg_summary: new Set(['sentence_insertion', 'negative_fact', 'main_idea_summary', 'reference']),
        full_9plus: new Set(['sentence_insertion', 'inference', 'paraphrase_sentence', 'main_idea_summary', 'negative_fact', 'closest_meaning', 'opposite_meaning', 'word_choice', 'phrasal_or_collocation'])
    };
    const SUBSKILL_LABELS = {
        sentence_insertion: '[I–IV] Câu chèn',
        inference: 'Inference · Suy luận',
        paraphrase_sentence: 'Paraphrase · Viết lại câu',
        main_idea_summary: 'Summary · Tóm tắt ý',
        negative_fact: 'Bẫy NOT / EXCEPT',
        closest_meaning: 'Đồng nghĩa C1–C2',
        opposite_meaning: 'Trái nghĩa C1–C2',
        reference: 'Quy chiếu đại từ',
        word_choice: 'Word Choice C1–C2',
        phrasal_or_collocation: 'Collocation / Phrasal Verb'
    };
    const FORMAT_PACE_BUDGETS = {
        announcement_cloze: { key: 'leaflet_combo', label: 'Leaflet / Thông báo', budgetSec: 5 * 60 },
        leaflet_cloze:      { key: 'leaflet_combo', label: 'Leaflet / Thông báo', budgetSec: 5 * 60 },
        arrangement:        { key: 'arrangement',   label: 'Sắp xếp a–e',          budgetSec: 5 * 60 },
        information_filling:{ key: 'info_filling',  label: 'Điền mệnh đề 18–22',  budgetSec: 7 * 60 },
        reading_8:          { key: 'reading_8',     label: 'Đọc hiểu 8 câu',       budgetSec: 12 * 60 },
        reading_10:         { key: 'reading_10',    label: 'Đọc hiểu 10 câu',      budgetSec: 21 * 60 },
        micro_drill:        { key: 'micro_drill',   label: 'Micro-Drill THPT',     budgetSec: 8 * 60 }
    };
    const TYPE_LABELS = {
        announcement_cloze: 'Thông báo / Quảng cáo',
        leaflet_cloze: 'Tờ rơi / Leaflet',
        arrangement: 'Sắp xếp Hội thoại / Đoạn (a–e)',
        information_filling: 'Điền khuyết Mệnh đề (18–22)',
        reading_8: 'Đọc hiểu 8 câu',
        reading_10: 'Đọc hiểu chuyên sâu 10 câu',
        micro_drill: 'Câu đơn THPT'
    };

    function escapeHtml(str) {
        return String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function scopedKey(baseKey) {
        if (global.ScopedStorage && typeof global.ScopedStorage.getKey === 'function') {
            try { return global.ScopedStorage.getKey(baseKey); } catch (e) {}
        }
        return baseKey;
    }

    function safeJsonGet(key, fallback) {
        try {
            if (typeof localStorage === 'undefined') return fallback;
            const raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : fallback;
        } catch (e) {
            return fallback;
        }
    }

    function safeJsonSet(key, val) {
        try {
            if (typeof localStorage === 'undefined') return false;
            localStorage.setItem(key, JSON.stringify(val));
            return true;
        } catch (e) {
            return false;
        }
    }

    class ThptExamWorkstationEngine {
        constructor() {
            this.isOpen = false;
            this.mode = 'stage_primary'; // micro_drill | stage_primary | stage_spiral | paraphrase_drill | stage_mock | rematch_wrong | library_exam
            this.stageNum = 1;
            this.examId = '';
            this.roadmapNodeId = null;
            this.miniCheckConfig = null;
            this.title = 'Phòng Thi THPT Quốc Gia';
            this.subtitle = '';
            this.strategyTip = '';

            this.sections = []; // [{ id, title, instruction, questionType, passageText, extraHtml, spiralRole, questions: [...] }]
            this.currentSectionIdx = 0;
            this.answers = {};     // { qKey: optIdx }
            this.flagged = {};     // { qKey: true }
            this.crossOuts = {};   // { qKey: { [optIdx]: true } }
            this.highlights = {};  // { secId: [quote, ...] }
            this.arrDrafts = {};   // { qKey: ['d', 'b', ...] }
            this.previewInsertSlot = {}; // { secId: 'I' | 'II' | 'III' | 'IV' }
            this.formatElapsedSec = { leaflet_combo: 0, arrangement: 0, info_filling: 0, reading_8: 0, reading_10: 0, micro_drill: 0 };
            this.shuffleOptions = false;
            this.highlighterOn = false;
            this.showBilingual = false;
            this.submitted = false;
            this.scoreSummary = null;
            this.activeMobileTab = 'passage';

            this.timeLimitSec = 0;
            this.remainingSec = 0;
            this.timerId = null;
            this.autosaveId = null;
            this.sessionStartAt = 0;
            this.warned10m = false;
            this.warned5m = false;
            this.activeBlankNum = null;

            this._libState = { source: 'all', diff: 'all', status: 'all', search: '' };
            this._cachedManifest = null;
        }

        _injectStyles() {
            if (typeof document === 'undefined' || document.getElementById('thptExamWsStyles')) return;
            const style = document.createElement('style');
            style.id = 'thptExamWsStyles';
            style.textContent = `
                #thptExamWorkstation {
                    position: fixed; inset: 0; z-index: 9500;
                    background: #f8fafc; color: #0f172a;
                    display: none; flex-direction: column;
                    font-family: 'Be Vietnam Pro', system-ui, -apple-system, sans-serif;
                }
                #thptExamWorkstation.is-open { display: flex; }
                html.dark #thptExamWorkstation { background: #0b1120; color: #e2e8f0; }

                .thpt-ws-header {
                    display: flex; align-items: center; justify-content: space-between; gap: 12px;
                    padding: 10px 16px; border-bottom: 1px solid #e2e8f0; background: #ffffff;
                    flex-shrink: 0; flex-wrap: wrap;
                }
                html.dark .thpt-ws-header { background: #0f172a; border-color: #1e293b; }

                .thpt-ws-body {
                    flex: 1 1 0%; min-height: 0;
                    display: grid; grid-template-columns: 1.08fr 1fr;
                    overflow: hidden;
                }
                .thpt-ws-col {
                    height: 100%; overflow-y: auto; padding: 18px 20px 80px;
                    scroll-behavior: smooth;
                }
                .thpt-ws-col-left { border-right: 1px solid #e2e8f0; background: #f8fafc; }
                .thpt-ws-col-right { background: #ffffff; }
                html.dark .thpt-ws-col-left { border-color: #1e293b; background: #0b1120; }
                html.dark .thpt-ws-col-right { background: #0f172a; }

                .thpt-ws-mob-tabs {
                    display: none; gap: 6px; padding: 8px 12px;
                    background: #f1f5f9; border-bottom: 1px solid #e2e8f0; flex-shrink: 0;
                }
                html.dark .thpt-ws-mob-tabs { background: #0f172a; border-color: #1e293b; }
                .thpt-ws-mob-tab {
                    flex: 1; padding: 8px 10px; border-radius: 10px; border: 1px solid transparent;
                    font-size: 12px; font-weight: 700; background: transparent; color: #64748b; cursor: pointer;
                }
                .thpt-ws-mob-tab.is-active { background: #ffffff; color: #0f172a; border-color: #cbd5e1; }
                html.dark .thpt-ws-mob-tab.is-active { background: #1e293b; color: #f8fafc; border-color: #334155; }

                @media (max-width: 920px) {
                    .thpt-ws-body { grid-template-columns: 1fr; }
                    .thpt-ws-mob-tabs { display: flex; }
                    .thpt-ws-col.is-mob-hidden { display: none; }
                    .thpt-ws-col-left { border-right: 0; }
                }

                .thpt-passage-card {
                    background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px;
                    padding: 20px; line-height: 1.85; font-size: 15px;
                    box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);
                }
                html.dark .thpt-passage-card { background: #111827; border-color: #1e293b; }
                .thpt-passage-card.is-highlighter { cursor: text; user-select: text; }
                .thpt-passage-card.is-leaflet-poster {
                    background: linear-gradient(180deg, #fff1f2 0%, #ffffff 74px);
                    border-color: #fecdd3;
                }
                html.dark .thpt-passage-card.is-leaflet-poster {
                    background: linear-gradient(180deg, rgba(159, 18, 57, 0.25) 0%, #111827 74px);
                    border-color: #4c0519;
                }
                .thpt-info-focus-sent {
                    background: #e0f2fe; border-radius: 6px; padding: 2px 5px;
                    border-left: 3px solid #0284c7;
                }
                html.dark .thpt-info-focus-sent { background: rgba(2, 132, 199, 0.22); }

                .thpt-roman-slot {
                    display: inline-flex; align-items: center; justify-content: center;
                    padding: 1px 7px; margin: 0 3px; border-radius: 7px; font-size: 12px; font-weight: 800;
                    border: 1.5px solid #6366f1; background: #eef2ff; color: #3730a3; cursor: pointer;
                }
                .thpt-roman-slot.is-preview { background: #4f46e5; color: #ffffff; }
                .thpt-insert-preview {
                    display: inline; padding: 2px 6px; margin-left: 4px; border-radius: 6px;
                    background: #cffafe; color: #0e7490; font-weight: 700; border-bottom: 2px solid #06b6d4;
                }
                html.dark .thpt-insert-preview { background: rgba(6, 182, 212, 0.24); color: #a5f3fc; }

                .thpt-arr-box {
                    margin: 8px 0 10px; padding: 10px 12px; border-radius: 12px;
                    background: #f8fafc; border: 1px solid #cbd5e1;
                }
                html.dark .thpt-arr-box { background: #1e293b; border-color: #334155; }
                .thpt-arr-chip {
                    display: flex; align-items: flex-start; gap: 8px; width: 100%; text-align: left;
                    padding: 7px 10px; margin-top: 5px; border-radius: 9px; border: 1px solid #e2e8f0;
                    background: #ffffff; color: #0f172a; font-size: 12.5px; line-height: 1.45; cursor: pointer;
                }
                html.dark .thpt-arr-chip { background: #0f172a; border-color: #334155; color: #e2e8f0; }
                .thpt-arr-chip.is-picked { border-color: #0284c7; background: #e0f2fe; color: #0c4a6e; }
                html.dark .thpt-arr-chip.is-picked { background: rgba(2, 132, 199, 0.28); color: #bae6fd; }

                .thpt-blank-pill {
                    display: inline-flex; align-items: center; justify-content: center;
                    padding: 1px 8px; margin: 0 3px; border-radius: 7px; font-size: 12px; font-weight: 800;
                    background: #dbeafe; color: #1e40af; border: 1px solid #93c5fd; cursor: pointer;
                }
                .thpt-blank-pill.is-focus { background: #fbbf24; color: #0f172a; border-color: #d97706; }
                .thpt-hl {
                    background: #fef08a; color: #0f172a; padding: 1px 3px; border-radius: 4px;
                    border-bottom: 2px solid #eab308; cursor: pointer;
                }
                html.dark .thpt-hl { background: rgba(234, 179, 8, 0.35); color: #fef9c3; }
                .thpt-ev-mark {
                    background: #fed7aa; color: #7c2d12; padding: 2px 5px; border-radius: 6px;
                    border-bottom: 2.5px solid #ea580c; box-shadow: 0 0 0 2px rgba(234, 88, 12, 0.25);
                    font-weight: 700;
                }
                html.dark .thpt-ev-mark { background: rgba(234, 88, 12, 0.35); color: #ffedd5; }

                .thpt-bilingual-card {
                    margin-top: 14px; padding: 14px 16px; border-radius: 12px;
                    background: #ecfdf5; border: 1px solid #a7f3d0; color: #064e3b;
                    font-size: 13.5px; line-height: 1.75;
                }
                html.dark .thpt-bilingual-card { background: rgba(6, 78, 59, 0.28); border-color: #065f46; color: #d1fae5; }

                .thpt-killer-strip {
                    margin-top: 12px; padding: 10px 14px; border-radius: 12px;
                    background: #fff7ed; border: 1px solid #fed7aa; color: #7c2d12; font-size: 12px;
                }
                html.dark .thpt-killer-strip { background: rgba(124, 45, 18, 0.25); border-color: #9a3412; color: #ffedd5; }
                .thpt-killer-tts-btn {
                    border: 1px solid #fdba74; background: #fff; color: #9a3412; border-radius: 99px;
                    padding: 1px 7px; font-size: 11px; font-weight: 700; cursor: pointer; line-height: 1.4;
                }
                .thpt-killer-tts-btn:hover { background: #ffedd5; }
                html.dark .thpt-killer-tts-btn { background: rgba(154, 52, 18, 0.35); border-color: #c2410c; color: #ffedd5; }

                .thpt-palette-grid {
                    display: grid; grid-template-columns: repeat(auto-fill, minmax(34px, 1fr)); gap: 5px;
                }
                .thpt-pal-btn {
                    position: relative; height: 32px; border-radius: 8px; font-size: 11.5px; font-weight: 700;
                    border: 1px solid #cbd5e1; background: #ffffff; color: #334155; cursor: pointer;
                    display: flex; align-items: center; justify-content: center; transition: 0.12s;
                }
                html.dark .thpt-pal-btn { background: #1e293b; border-color: #334155; color: #cbd5e1; }
                .thpt-pal-btn.is-active { outline: 2px solid #2563eb; outline-offset: 1px; }
                .thpt-pal-btn.is-answered { background: #2563eb; border-color: #2563eb; color: #ffffff; }
                .thpt-pal-btn.is-flagged { border-color: #f59e0b; box-shadow: inset 0 0 0 1px #f59e0b; }
                .thpt-pal-btn.is-flagged::after {
                    content: ''; position: absolute; top: 3px; right: 3px; width: 6px; height: 6px;
                    border-radius: 99px; background: #f59e0b;
                }
                .thpt-pal-btn.is-correct { background: #10b981; border-color: #059669; color: #ffffff; }
                .thpt-pal-btn.is-wrong { background: #e11d48; border-color: #be123c; color: #ffffff; }

                .thpt-qcard {
                    background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px;
                    padding: 16px 18px; margin-bottom: 14px; transition: border-color 0.15s;
                }
                html.dark .thpt-qcard { background: #111827; border-color: #1e293b; }
                .thpt-qcard.is-flagged { border-color: #f59e0b; }

                .thpt-opt-row {
                    display: flex; align-items: center; gap: 8px;
                    margin-top: 8px;
                }
                .thpt-opt-btn {
                    flex: 1; text-align: left; display: flex; align-items: flex-start; gap: 10px;
                    padding: 10px 12px; border-radius: 12px; border: 1.5px solid #e2e8f0;
                    background: #ffffff; color: #0f172a; font-size: 13.5px; font-weight: 600; cursor: pointer;
                    transition: 0.12s;
                }
                html.dark .thpt-opt-btn { background: #1e293b; border-color: #334155; color: #e2e8f0; }
                .thpt-opt-btn:hover:not(:disabled) { border-color: #3b82f6; }
                .thpt-opt-btn.is-selected { border-color: #2563eb; background: #eff6ff; color: #1e3a8a; }
                html.dark .thpt-opt-btn.is-selected { border-color: #3b82f6; background: rgba(37, 99, 235, 0.25); color: #bfdbfe; }
                .thpt-opt-btn.is-correct { border-color: #10b981; background: #ecfdf5; color: #065f46; }
                .thpt-opt-btn.is-wrong { border-color: #e11d48; background: #fff1f2; color: #881337; }
                .thpt-opt-btn.is-crossed { opacity: 0.45; text-decoration: line-through; }

                .thpt-cross-btn {
                    width: 28px; height: 28px; border-radius: 8px; border: 1px solid #cbd5e1;
                    background: #f8fafc; color: #64748b; font-size: 11px; font-weight: 800; cursor: pointer;
                    flex-shrink: 0; display: inline-flex; align-items: center; justify-content: center;
                }
                .thpt-cross-btn.is-active { background: #fee2e2; border-color: #fca5a5; color: #b91c1c; }
                html.dark .thpt-cross-btn { background: #1e293b; border-color: #334155; color: #94a3b8; }

                .thpt-btn {
                    display: inline-flex; align-items: center; gap: 6px; padding: 7px 12px;
                    border-radius: 10px; font-size: 12px; font-weight: 700; cursor: pointer;
                    border: 1px solid #cbd5e1; background: #ffffff; color: #0f172a; transition: 0.12s;
                }
                html.dark .thpt-btn { background: #1e293b; border-color: #334155; color: #f1f5f9; }
                .thpt-btn.is-primary { background: #e11d48; border-color: #e11d48; color: #ffffff; }
                .thpt-btn.is-amber { background: #fef3c7; border-color: #f59e0b; color: #92400e; }
                .thpt-btn.is-emerald { background: #059669; border-color: #059669; color: #ffffff; }
                .thpt-btn:disabled { opacity: 0.45; cursor: not-allowed; }
            `;
            document.head.appendChild(style);
        }

        _ensureModalDom() {
            this._injectStyles();
            let modal = document.getElementById('thptExamWorkstation');
            if (modal) return modal;
            modal = document.createElement('div');
            modal.id = 'thptExamWorkstation';
            modal.setAttribute('role', 'dialog');
            modal.setAttribute('aria-modal', 'true');
            modal.setAttribute('aria-label', 'Phòng làm bài và thi thử THPT');
            document.body.appendChild(modal);
            return modal;
        }

        async _fetchThptJson(relPath) {
            if (global.DocumentToolkit && typeof global.DocumentToolkit.ensureThptData === 'function') {
                return global.DocumentToolkit.ensureThptData(relPath);
            }
            try {
                const res = await fetch(`/data/thpt/${relPath}?v=20261203_g6`);
                return res.ok ? await res.json() : null;
            } catch (e) {
                return null;
            }
        }

        async openLibrary() {
            this._ensureModalDom();
            this.isOpen = true;
            this.mode = 'library_browser';
            this.stopTimers();
            if (!this._cachedManifest) {
                this._cachedManifest = await this._fetchThptJson('manifest.json');
            }
            const modal = document.getElementById('thptExamWorkstation');
            modal.classList.add('is-open');
            document.body.style.overflow = 'hidden';
            this.renderLibrary();
        }

        async openRandomMockExam() {
            if (!this._cachedManifest) {
                this._cachedManifest = await this._fetchThptJson('manifest.json');
            }
            const allMock = (this._cachedManifest?.exams || []).filter(e => e && e.pool === 'mock');
            if (!allMock.length) {
                return this.openLibrary();
            }
            const scores = safeJsonGet(scopedKey('thpt_mock_scores_v1'), {});
            const todo = allMock.filter(e => !scores[e.examId]);
            const pool = todo.length ? todo : allMock;
            const ex = pool[Math.floor(Math.random() * pool.length)];
            return this.open({
                examId: ex.examId,
                title: ex.title,
                durationMinutes: ex.durationMinutes || 50,
                questionsCount: ex.totalQuestions || 40
            });
        }

        async open(options = {}) {
            this._ensureModalDom();
            this.isOpen = true;
            this.mode = options.examId ? 'library_exam' : (options.thptMode || 'stage_primary');
            this.stageNum = Number(options.thptStageNum || options.stageId) || 1;
            this.examId = String(options.examId || '').trim();
            this.questionType = String(options.questionType || '').trim();
            this.subSkill = String(options.thptSubSkill || '').trim();
            this.differentiatorCluster = String(options.differentiatorCluster || '').trim();
            this.unitCursor = Number(options.unitCursor) || 0;
            this.tier = String(options.tier || '').trim();
            this.requestedCount = Number(options.count) || 0;
            this.requestedQuestionsCount = Number(options.questionsCount) || 0;
            this.roadmapNodeId = options.roadmapNodeId || null;
            this.miniCheckConfig = options.miniCheckConfig || null;
            this.strategyTip = options.strategyTip || '';
            this.wrongItems = Array.isArray(options.wrongItems) ? options.wrongItems : [];
            this.title = options.title || `THPT Chặng ${this.stageNum}`;
            this.subtitle = options.spiralMix || 'Phòng Luyện Tập & Thi Thử Chuẩn THPT 2025+';
            this.submitted = false;
            this.showBilingual = false;
            this.scoreSummary = null;
            this.activeBlankNum = null;
            this.activeEvidenceQNum = null;
            this.highlighterOn = false;
            this.currentSectionIdx = 0;
            this.answers = {};
            this.flagged = {};
            this.crossOuts = {};
            this.highlights = {};
            this.arrDrafts = {};
            this.previewInsertSlot = {};
            this.formatElapsedSec = { leaflet_combo: 0, arrangement: 0, info_filling: 0, reading_8: 0, reading_10: 0, micro_drill: 0 };
            this.shuffleOptions = !!options.shuffleOptions;
            this.warned10m = false;
            this.warned5m = false;
            this.sessionStartAt = Date.now();

            this.timeLimitSec = Number(options.timeLimitSec) || (options.durationMinutes ? Number(options.durationMinutes) * 60 : 0);
            if (!this.timeLimitSec && (this.mode === 'library_exam' || this.mode === 'stage_mock')) {
                this.timeLimitSec = 50 * 60;
            }
            this.remainingSec = this.timeLimitSec;

            const modal = document.getElementById('thptExamWorkstation');
            modal.classList.add('is-open');
            document.body.style.overflow = 'hidden';
            modal.innerHTML = `<div style="margin:auto;padding:32px;text-align:center;font-weight:700">⏳ Đang tải học liệu THPT...</div>`;

            const loadMode = this.mode;
            await this._loadSections();
            if (!this.isOpen || this.mode !== loadMode) return false;
            if (!this.sections.length) {
                modal.innerHTML = `
                    <div style="margin:auto;max-width:440px;padding:28px;border-radius:16px;border:1px solid #e2e8f0;background:#fff;text-align:center">
                        <p style="font-weight:800;margin-bottom:12px">Chưa tải được dữ liệu THPT cho phiên này.</p>
                        <button type="button" class="thpt-btn is-primary" onclick="ThptExamWorkstation.close()">Đóng</button>
                    </div>
                `;
                return false;
            }

            if (this.shuffleOptions) {
                this._applyOptionShuffle(this.sections);
            }

            if (!options.freshRestart) {
                this._restoreDraft();
            }

            this.render();
            this._startTimers();
            return true;
        }

        _applyOptionShuffle(secList) {
            (Array.isArray(secList) ? secList : []).forEach(sec => {
                (sec.questions || []).forEach(q => {
                    const opts = Array.isArray(q.options) ? q.options : [];
                    if (opts.length < 2) return;
                    const indexed = opts.map((raw, i) => ({
                        raw: String(raw || '').replace(/^[A-D][.)]\s+/i, '').trim(),
                        oldIdx: i,
                        isAns: i === q.ans
                    }));
                    // Fisher-Yates shuffle
                    for (let i = indexed.length - 1; i > 0; i--) {
                        const j = Math.floor(Math.random() * (i + 1));
                        const tmp = indexed[i];
                        indexed[i] = indexed[j];
                        indexed[j] = tmp;
                    }
                    const oldToNew = {};
                    q.options = indexed.map((entry, newIdx) => {
                        oldToNew[entry.oldIdx] = newIdx;
                        if (entry.isAns) q.ans = newIdx;
                        return `${LETTERS[newIdx] || ''}. ${entry.raw}`;
                    });
                    if (Array.isArray(q.distractorHints)) {
                        q.distractorHints = q.distractorHints.map(h => {
                            if (!h) return h;
                            const mapped = typeof oldToNew[h.idx] === 'number' ? oldToNew[h.idx] : h.idx;
                            const newLet = LETTERS[mapped] || '';
                            const noteVi = String(h.noteVi || '').replace(/^[A-D](\s*\()/i, `${newLet}$1`);
                            return Object.assign({}, h, { idx: mapped, noteVi });
                        });
                    }
                });
            });
        }

        _getSessionKey() {
            if (this.examId) return `mock_${this.examId}`;
            if (this.roadmapNodeId) return `step_${this.roadmapNodeId}`;
            return `stage_${this.stageNum}_${this.mode}_${this.questionType || 'all'}`;
        }

        _getDraftStorageKey() {
            return scopedKey(`thpt_exam_draft_${this._getSessionKey()}`);
        }

        _saveDraft() {
            if (this.submitted || !this.isOpen || this.mode === 'library_browser') return;
            safeJsonSet(this._getDraftStorageKey(), {
                sessionKey: this._getSessionKey(),
                currentSectionIdx: this.currentSectionIdx,
                answers: this.answers,
                flagged: this.flagged,
                crossOuts: this.crossOuts,
                highlights: this.highlights,
                arrDrafts: this.arrDrafts,
                formatElapsedSec: this.formatElapsedSec,
                remainingSec: this.remainingSec,
                updatedAt: Date.now()
            });
        }

        _restoreDraft() {
            const draft = safeJsonGet(this._getDraftStorageKey(), null);
            if (!draft || draft.sessionKey !== this._getSessionKey()) return false;
            const hasState = Object.keys(draft.answers || {}).length > 0 ||
                Object.keys(draft.flagged || {}).length > 0 ||
                Object.keys(draft.highlights || {}).length > 0;
            if (!hasState) return false;
            this.answers = draft.answers || {};
            this.flagged = draft.flagged || {};
            this.crossOuts = draft.crossOuts || {};
            this.highlights = draft.highlights || {};
            this.arrDrafts = draft.arrDrafts || {};
            if (draft.formatElapsedSec && typeof draft.formatElapsedSec === 'object') {
                this.formatElapsedSec = Object.assign({}, this.formatElapsedSec, draft.formatElapsedSec);
            }
            this.currentSectionIdx = Math.max(0, Math.min(Number(draft.currentSectionIdx) || 0, this.sections.length - 1));
            if (this.timeLimitSec > 0 && Number(draft.remainingSec) > 0) {
                this.remainingSec = Math.min(this.timeLimitSec, Number(draft.remainingSec));
            }
            if (typeof global.showToast === 'function') {
                global.showToast('💾 Đã khôi phục bài làm dở gần nhất của bạn.');
            }
            return true;
        }

        clearDraft() {
            try {
                if (typeof localStorage !== 'undefined') {
                    localStorage.removeItem(this._getDraftStorageKey());
                }
            } catch (e) {}
        }

        _normalizeQuestions(rawQs, prefix) {
            return (Array.isArray(rawQs) ? rawQs : []).map((q, idx) => {
                const qNum = Number(q.num) || Number(q.qNum) || (idx + 1);
                const opts = (q.options || []).map((o, oIdx) => {
                    const txt = String(o || '').trim();
                    return /^[A-D][.)]\s+/i.test(txt) ? txt : `${LETTERS[oIdx] || ''}. ${txt}`;
                });
                const ans = typeof q.answerIndex === 'number' ? q.answerIndex : (Number(q.ans) || 0);
                return {
                    qKey: q.qKey || `${prefix}_q${qNum}_${idx}`,
                    qNum,
                    stem: String(q.stem || q.q || '').trim(),
                    options: opts,
                    ans,
                    subSkill: q.subSkill || '',
                    evidenceQuote: String(q.evidenceQuote || '').trim(),
                    explanationVi: String(q.explanationVi || q.explanation_vi || '').trim(),
                    distractorHints: Array.isArray(q.distractorHints) ? q.distractorHints : []
                };
            });
        }

        async _loadSections() {
            const pad2 = n => String(n).padStart(2, '0');
            const st = Math.max(1, Math.min(10, this.stageNum));
            if (!this._strategyNotes) {
                this._strategyNotes = await this._fetchThptJson('strategy_notes.json').catch(() => null);
            }
            if (!this._killerVocab) {
                this._killerVocab = await this._fetchThptJson('vocab_killer.json').catch(() => null);
                this._killerMap = new Map();
                for (const entry of (this._killerVocab?.words || [])) {
                    const key = String(entry?.word || '').trim().toLowerCase();
                    if (key && !this._killerMap.has(key)) this._killerMap.set(key, entry);
                }
            }

            if (this.mode === 'rematch_wrong') {
                this.sections = [{
                    id: 'rematch_pool',
                    questionType: 'micro_drill',
                    title: `Tái Đấu (Rematch) · ${this.wrongItems.length} câu THPT từng sai`,
                    instruction: 'Giải lại chính xác 100% các câu đã làm sai để chốt sạch mục Rematch của Chặng.',
                    passageText: '',
                    questions: this._normalizeQuestions(this.wrongItems.map((w, i) => ({
                        qKey: w.qId,
                        num: i + 1,
                        stem: w.q,
                        options: w.options,
                        answerIndex: w.ans,
                        subSkill: w.subSkill || '',
                        evidenceQuote: w.evidenceQuote || '',
                        explanationVi: w.explanation_vi
                    })), 'rematch')
                }];
                return;
            }

            if (this.mode === 'micro_drill') {
                const data = await this._fetchThptJson('micro_drills.json');
                const all = Array.isArray(data?.drills) ? data.drills : [];
                const wanted = Math.max(5, this.requestedCount || 12);
                const sub = this.subSkill;
                const matchSub = (d) => {
                    if (!sub || sub === 'spiral_mix') return true;
                    if (sub === 'word_formation') return /word_form|word_order/i.test(d.subSkill || '') || /word-formation/i.test(d.grammarSlug || '');
                    if (sub === 'collocation_phrasal') return /collocation|phrasal|preposition|word_choice/i.test(d.subSkill || '');
                    if (sub === 'word_choice_c1c2') return /word_choice|phrasal|collocation/i.test(d.subSkill || '');
                    if (sub === 'grammar_trap') return /tense|voice|relative|conjunction|clause|agreement|infinitive|gerund|modal|inversion/i.test(`${d.subSkill || ''} ${d.grammarSlug || ''}`);
                    return true;
                };

                let chosen = [];
                if (sub === 'spiral_mix') {
                    const pCount = Math.ceil(wanted * 0.7);
                    const sCount = Math.max(1, wanted - pCount);
                    const curPool = all.filter(d => Number(d.stageTarget) === st);
                    const prevPool = all.filter(d => Number(d.stageTarget) < st);
                    const pFill = curPool.length ? curPool : all.filter(d => Number(d.stageTarget) <= st + 1);
                    const sFill = prevPool.length ? prevPool : all;
                    for (let i = 0; i < pCount && pFill.length; i++) chosen.push(pFill[i % pFill.length]);
                    for (let i = 0; i < sCount && sFill.length; i++) chosen.push(sFill[(i * 3) % sFill.length]);
                } else {
                    const exact = all.filter(d => Number(d.stageTarget) === st && matchSub(d));
                    const stageAny = all.filter(d => Number(d.stageTarget) === st);
                    const nearSub = all.filter(d => Math.abs(Number(d.stageTarget) - st) <= 2 && matchSub(d));
                    const seen = new Set();
                    for (const d of [...exact, ...nearSub, ...stageAny, ...all]) {
                        if (!d || seen.has(d.drillId)) continue;
                        seen.add(d.drillId);
                        chosen.push(d);
                        if (chosen.length >= wanted) break;
                    }
                }

                this.sections = [{
                    id: `micro_s${st}`,
                    questionType: 'micro_drill',
                    title: `Micro-Drill THPT Chặng ${st} (${chosen.length} câu đơn ngữ cảnh)`,
                    instruction: 'Chọn phương án A, B, C hoặc D phù hợp nhất về từ loại, collocation và cấu trúc câu THPT.',
                    passageText: '',
                    questions: this._normalizeQuestions(chosen.slice(0, wanted).map((d, idx) => ({
                        qKey: d.drillId || `md_${idx}`,
                        num: idx + 1,
                        stem: d.stem,
                        options: d.options,
                        answerIndex: d.answerIndex,
                        subSkill: d.subSkill,
                        explanationVi: d.explanationVi,
                        distractorHints: d.distractorHints
                    })), 'md')
                }];
                return;
            }

            if (this.mode === 'library_exam' || this.mode === 'stage_mock') {
                if (!this._cachedManifest) this._cachedManifest = await this._fetchThptJson('manifest.json');
                const exams = this._cachedManifest?.exams || [];
                let targetId = this.examId;
                if (!targetId) {
                    const mocks = exams.filter(e => e.pool === 'mock');
                    const easyM = mocks.filter(e => e.difficultyBand === 'easy');
                    const medM = mocks.filter(e => e.difficultyBand === 'medium');
                    const hardM = mocks.filter(e => e.difficultyBand === 'hard');
                    const offM = mocks.find(e => e.sourceType === 'bo_chinh_thuc');
                    if (st <= 2 && easyM.length) targetId = easyM[(st - 1) % easyM.length].examId;
                    else if (st <= 5 && medM.length) targetId = medM[(st - 3) % medM.length].examId;
                    else if (st === 10 && offM) targetId = offM.examId;
                    else if (hardM.length) targetId = hardM[(st - 6 + hardM.length) % hardM.length].examId;
                    else targetId = mocks[0]?.examId || '';
                }
                const meta = exams.find(e => e.examId === targetId);
                const examJson = targetId ? await this._fetchThptJson(meta?.file || `exams/${targetId}.json`) : null;
                if (!examJson || !Array.isArray(examJson.sections)) {
                    this.sections = [];
                    return;
                }
                this.examId = examJson.examId;
                this.title = examJson.title || this.title;
                const qLimit = this.requestedQuestionsCount || 40;
                let totalAdded = 0;
                this.sections = [];
                for (let i = 0; i < examJson.sections.length; i++) {
                    const sec = examJson.sections[i];
                    const secId = `${examJson.examId}_${sec.sectionId || i}`;
                    const qs = this._normalizeQuestions(sec.questions, secId);
                    this.sections.push({
                        id: secId,
                        questionType: sec.questionType || 'reading_8',
                        title: `Phần ${i + 1} · ${TYPE_LABELS[sec.questionType] || sec.questionType}`,
                        instruction: sec.instruction || sec.title || '',
                        passageText: sec.passageText || '',
                        passageVi: String(sec.passageVi || '').trim(),
                        questions: qs
                    });
                    totalAdded += qs.length;
                    if (totalAdded >= qLimit) break;
                }
                return;
            }

            // stage_primary | stage_spiral | paraphrase_drill
            const stageJson = await this._fetchThptJson(`drills/stage-${pad2(st)}.json`);
            const units = Array.isArray(stageJson?.units) ? stageJson.units : [];
            const wantedUnits = Math.max(1, this.requestedCount || (this.mode === 'stage_spiral' ? 3 : 2));
            let picked = [];
            let extraParaHtml = '';

            if (this.mode === 'stage_spiral') {
                const pPool = units.filter(u => u.spiralRole !== 'spiral_review_30');
                const sPool = units.filter(u => u.spiralRole === 'spiral_review_30');
                if (sPool.length && wantedUnits >= 2) {
                    const sWant = Math.max(1, Math.round(wantedUnits * 0.3));
                    const pWant = Math.max(1, wantedUnits - sWant);
                    for (let i = 0; i < pWant && pPool.length; i++) picked.push(pPool[(this.unitCursor + i) % pPool.length]);
                    for (let i = 0; i < sWant && sPool.length; i++) picked.push(sPool[(this.unitCursor + i) % sPool.length]);
                } else {
                    for (let i = 0; i < wantedUnits && units.length; i++) picked.push(units[(this.unitCursor + i) % units.length]);
                }
            } else if (this.mode === 'paraphrase_drill') {
                const [paraData, s7Data] = await Promise.all([
                    this._fetchThptJson('paraphrase_map.json'),
                    st < 7 ? this._fetchThptJson('drills/stage-07.json') : Promise.resolve(null)
                ]);
                const readUnits = [...units, ...(s7Data?.units || [])].filter(u => u.questionType === 'reading_8' || u.questionType === 'reading_10');
                const readPool = readUnits.length ? readUnits : units;
                for (let i = 0; i < wantedUnits && readPool.length && picked.length < readPool.length; i++) {
                    picked.push(readPool[(this.unitCursor + i) % readPool.length]);
                }
                const allPairs = Array.isArray(paraData?.pairs) ? paraData.pairs : [];
                const unitPrefixes = new Set(picked.map(u => String(u.examId || u.unitId || '').replace(/_(s\d+-)?(reading|leaflet|announcement|information|arrangement).*$/i, '')).filter(Boolean));
                const matchedPairs = allPairs.filter(pr => unitPrefixes.has(pr.examId));
                let pairs = matchedPairs.slice(0, 12);
                if (pairs.length < 10 && allPairs.length) {
                    const offset = (Math.abs(Number(this.unitCursor) || 0) * 10) % allPairs.length;
                    const seenP = new Set(pairs.map(p => `${p.passageTerm}|${p.questionTerm}`));
                    for (let i = 0; i < allPairs.length && pairs.length < 10; i++) {
                        const cand = allPairs[(offset + i) % allPairs.length];
                        const sig = `${cand.passageTerm}|${cand.questionTerm}`;
                        if (!seenP.has(sig)) {
                            seenP.add(sig);
                            pairs.push(cand);
                        }
                    }
                }
                if (pairs.length) {
                    extraParaHtml = `
                        <div style="margin-bottom:14px;padding:12px;border-radius:12px;background:#eef2ff;border:1px solid #c7d2fe;font-size:12px">
                            <div style="font-weight:800;color:#3730a3;margin-bottom:6px">BẢNG PARAPHRASE TRỌNG TÂM (Đoạn đọc ↔ Câu hỏi):</div>
                            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:6px">
                                ${pairs.map(pr => `<div style="padding:4px 8px;border-radius:6px;background:#fff;border:1px solid #e0e7ff"><strong>${escapeHtml(pr.passageTerm)}</strong> ↔ ${escapeHtml(pr.questionTerm)}</div>`).join('')}
                            </div>
                        </div>
                    `;
                }
            } else {
                let pPool = units.filter(u => u.spiralRole !== 'spiral_review_30');
                const diffSet = this.differentiatorCluster ? DIFF_SKILL_SETS[this.differentiatorCluster] : null;
                if (diffSet && st >= 8) {
                    const extraStages = await Promise.all([
                        st !== 8 ? this._fetchThptJson('drills/stage-08.json') : Promise.resolve(null),
                        st !== 9 ? this._fetchThptJson('drills/stage-09.json') : Promise.resolve(null),
                        st !== 10 ? this._fetchThptJson('drills/stage-10.json') : Promise.resolve(null)
                    ]);
                    const allRead = [...pPool, ...extraStages.flatMap(s => s?.units || [])]
                        .filter(u => u && (u.questionType === 'reading_10' || u.questionType === 'reading_8' || u.questionType === 'information_filling'))
                        .filter(u => (u.questions || []).some(q => diffSet.has(q.subSkill)));
                    if (allRead.length) pPool = allRead;
                }
                const byType = this.questionType ? pPool.filter(u => u.questionType === this.questionType) : pPool;
                const pool = (byType.length ? byType : (pPool.length ? pPool : units)).slice().sort((a, b) => {
                    const aDiff = diffSet ? (a.questions || []).filter(q => diffSet.has(q.subSkill)).length : 0;
                    const bDiff = diffSet ? (b.questions || []).filter(q => diffSet.has(q.subSkill)).length : 0;
                    if (diffSet && bDiff !== aDiff) return bDiff - aDiff;
                    const aHit = this.tier && a.difficultyBand === this.tier ? 0 : 1;
                    const bHit = this.tier && b.difficultyBand === this.tier ? 0 : 1;
                    return aHit - bHit;
                });
                const seenU = new Set();
                for (let i = 0; picked.length < wantedUnits && i < pool.length * 2; i++) {
                    const cand = pool[(this.unitCursor + i) % pool.length];
                    if (!cand || seenU.has(cand.unitId)) continue;
                    seenU.add(cand.unitId);
                    if (diffSet) {
                        const filteredQs = (cand.questions || []).filter(q => diffSet.has(q.subSkill));
                        const cloned = Object.assign({}, cand, {
                            questions: filteredQs.length >= 2 ? filteredQs : cand.questions
                        });
                        picked.push(cloned);
                    } else {
                        picked.push(cand);
                    }
                }
            }

            this.sections = picked.map((u, idx) => {
                const secId = u.unitId || `st${st}_u${idx}`;
                return {
                    id: secId,
                    questionType: u.questionType || 'reading_8',
                    spiralRole: u.spiralRole || 'primary_70',
                    sourceTitle: u.sourceTitle || '',
                    title: `${u.sourceTitle || `Đề THPT`} · ${TYPE_LABELS[u.questionType] || u.questionType}${u.spiralRole === 'spiral_review_30' ? ' (Ôn Xoắn Ốc 30%)' : ''}`,
                    instruction: u.instruction || '',
                    passageText: u.passageText || '',
                    passageVi: String(u.passageVi || '').trim(),
                    extraHtml: idx === 0 ? extraParaHtml : '',
                    questions: this._normalizeQuestions(u.questions, secId)
                };
            });
        }

        _getInsertionPrompt(sec) {
            const q = (sec?.questions || []).find(item => item.subSkill === 'sentence_insertion' || /best fit/i.test(item.stem || ''));
            if (!q) return null;
            const lines = String(q.stem || '').split(/\n+/).map(s => s.trim()).filter(Boolean);
            const sentence = lines.length > 1 ? lines.slice(1).join(' ') : String(q.stem || '').replace(/^Where in the passage[^?]*\?\s*/i, '').trim();
            return { q, sentence };
        }

        _parseArrangementTurns(stem) {
            const text = String(stem || '').trim();
            if (!text) return [];
            const re = /(?:^|\s)([a-f])\.\s+([\s\S]*?)(?=(?:\s+[a-f]\.\s+)|$)/g;
            const turns = [];
            let m;
            while ((m = re.exec(text)) !== null) {
                turns.push({ letter: m[1].toLowerCase(), body: m[2].trim() });
            }
            return turns;
        }

        _renderArrangementBuilderHtml(q) {
            const turns = this._parseArrangementTurns(q.stem);
            if (turns.length < 3) return '';
            const draft = Array.isArray(this.arrDrafts[q.qKey]) ? this.arrDrafts[q.qKey] : [];
            const draftLabel = draft.length ? draft.join(' → ') : 'Chưa chọn câu mở đầu';
            const prefixStr = draft.join('-').toLowerCase();
            return `
                <div class="thpt-arr-box">
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;font-size:11.5px;font-weight:700">
                        <span style="color:#0369a1">🧩 Xếp nhanh thứ tự (bấm câu để ghép): <strong>${escapeHtml(draftLabel)}</strong></span>
                        <div style="display:flex;gap:5px">
                            ${draft.length > 0 && !this.submitted ? `<button type="button" class="thpt-btn" style="padding:3px 7px;font-size:11px" onclick="ThptExamWorkstation.popArrTurn('${escapeHtml(q.qKey)}')">Hoàn tác</button>` : ''}
                            ${draft.length > 0 && !this.submitted ? `<button type="button" class="thpt-btn" style="padding:3px 7px;font-size:11px" onclick="ThptExamWorkstation.resetArrDraft('${escapeHtml(q.qKey)}')">Xếp lại</button>` : ''}
                        </div>
                    </div>
                    <div>
                        ${turns.map(t => {
                            const orderPos = draft.indexOf(t.letter);
                            const picked = orderPos >= 0;
                            return `
                                <button type="button" ${this.submitted ? 'disabled' : ''} class="thpt-arr-chip ${picked ? 'is-picked' : ''}" onclick="ThptExamWorkstation.toggleArrTurn('${escapeHtml(q.qKey)}', '${t.letter}')">
                                    <span style="min-width:22px;height:22px;border-radius:6px;background:${picked ? '#0284c7' : '#e2e8f0'};color:${picked ? '#fff' : '#334155'};font-weight:800;font-size:11px;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0">${picked ? orderPos + 1 : t.letter}</span>
                                    <span><strong>${t.letter}.</strong> ${escapeHtml(t.body)}</span>
                                </button>
                            `;
                        }).join('')}
                    </div>
                    ${prefixStr && !this.submitted ? `<div style="margin-top:6px;font-size:11px;color:#475569">Gợi ý khớp đáp án theo mạch đang ghép: <strong>${escapeHtml(draft.join(' – '))}</strong></div>` : ''}
                </div>
            `;
        }

        _markEvidenceQuote(escapedText, quoteRaw) {
            const cleanQuote = String(quoteRaw || '').trim();
            if (!cleanQuote || !escapedText) return escapedText;
            const words = escapeHtml(cleanQuote).split(/\s+/).filter(Boolean);
            if (!words.length) return escapedText;
            const escRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            // Resilient whitespace match across line-wrapped PDF text (matches 100% of normalized quotes)
            const flexPattern = words.map(w => escRe(w)).join('\\s+');
            try {
                const re = new RegExp(flexPattern, 'i');
                if (re.test(escapedText)) {
                    return escapedText.replace(re, m => `[[[THPT_EV_S]]]${m}[[[THPT_EV_E]]]`);
                }
            } catch (e) {}

            // Secondary match: strip leading [I]..[IV] or (18) ___ prefix if present
            const strippedWords = words.filter(w => !/^\[(?:I|II|III|IV)\]$|^\(\d{1,3}\)$|^_{2,}$/i.test(w));
            if (strippedWords.length >= 3) {
                try {
                    const re2 = new RegExp(strippedWords.slice(0, Math.min(8, strippedWords.length)).map(w => escRe(w)).join('\\s+'), 'i');
                    if (re2.test(escapedText)) {
                        return escapedText.replace(re2, m => `[[[THPT_EV_S]]]${m}[[[THPT_EV_E]]]`);
                    }
                } catch (e) {}
            }
            return escapedText;
        }

        _formatBilingualHtml(rawVi) {
            const clean = String(rawVi || '').trim();
            if (!clean) return '';
            const blocks = /\n{2,}/.test(clean)
                ? clean.split(/\n{2,}/).map(s => s.trim()).filter(Boolean)
                : (clean.match(/[^.!?]+[.!?]+(?:\s+|$)/g) || [clean]).reduce((acc, s, i) => {
                    const idx = Math.floor(i / 3);
                    acc[idx] = (acc[idx] ? `${acc[idx]} ` : '') + s.trim();
                    return acc;
                }, []);
            return blocks.map(p => `<p style="margin-bottom:10px">${escapeHtml(p)}</p>`).join('');
        }

        _getPassageKillerVocab(rawText) {
            if (!this._killerMap || !rawText) return [];
            const tokens = String(rawText).toLowerCase().match(/[a-z]{4,}/g) || [];
            const seen = new Set();
            const hits = [];
            for (const tok of tokens) {
                if (seen.has(tok)) continue;
                seen.add(tok);
                const hit = this._killerMap.get(tok);
                if (hit) {
                    hits.push(hit);
                    if (hits.length >= 8) break;
                }
            }
            return hits;
        }

        _formatPassageHtml(sec) {
            const raw = String(sec.passageText || '').trim();
            const isCloze = ['announcement_cloze', 'leaflet_cloze', 'information_filling'].includes(sec.questionType);
            if (!raw) {
                if (sec.questionType === 'arrangement') {
                    return `
                        <div style="padding:14px;border-radius:12px;background:#fffbeb;border:1px solid #fde68a;font-size:13px;line-height:1.7">
                            <div style="font-weight:800;color:#92400e;margin-bottom:6px">Chiến thuật Sắp xếp Hội thoại / Đoạn văn (a–e):</div>
                            <div>1. Bấm chọn câu mở đầu ngay trong khung <strong>🧩 Xếp nhanh thứ tự</strong> ở cột phải.</div>
                            <div>2. Nối cặp theo đại từ quy chiếu (<em>this, such, they</em>) và liên từ (<em>however, moreover, finally</em>).</div>
                            <div>3. Khi ghép đủ câu khớp với phương án A–B–C–D, hệ thống tự động chọn đáp án giúp bạn kiểm tra nhanh.</div>
                        </div>
                        <p style="margin-top:12px;font-size:13px;color:#64748b">${escapeHtml(sec.instruction)}</p>
                    `;
                }
                return `
                    <div style="padding:14px;border-radius:12px;background:#f1f5f9;border:1px solid #cbd5e1;font-size:13px">
                        <strong>Hướng dẫn:</strong> ${escapeHtml(sec.instruction || 'Đọc kỹ ngữ cảnh từng câu ở cột phải và chọn A, B, C hoặc D.')}
                    </div>
                `;
            }

            let html = escapeHtml(raw);
            if (this.submitted && this.activeEvidenceQNum) {
                const evQ = (sec.questions || []).find(q => q.qNum === Number(this.activeEvidenceQNum));
                if (evQ && evQ.evidenceQuote) {
                    html = this._markEvidenceQuote(html, evQ.evidenceQuote);
                }
            }
            if (isCloze) {
                html = html
                    .replace(/\((\d{1,3})\)\s*_{2,}/g, '____[$1]')
                    .replace(/_{2,}\s*\((\d{1,3})\)\s*_{0,}/g, '____[$1]')
                    .replace(/\[(\d{1,3})\]\s*_{2,}/g, '____[$1]');

                if (sec.questionType === 'information_filling' && this.activeBlankNum) {
                    const targetRe = new RegExp(`([^.!?\\n]*____\\[${Number(this.activeBlankNum)}\\][^.!?\\n]*[.!?]?)`, 'i');
                    html = html.replace(targetRe, '<span class="thpt-info-focus-sent">$1</span>');
                }

                html = html.replace(/____\[(\d{1,3})\]/g, (_, qn) => {
                    const focus = Number(this.activeBlankNum) === Number(qn);
                    return `<button id="thpt-blank-${qn}" type="button" class="thpt-blank-pill ${focus ? 'is-focus' : ''}" onclick="ThptExamWorkstation.focusQuestion(${qn})">(___${qn}___)</button>`;
                });
            } else if (sec.questionType === 'reading_8' || sec.questionType === 'reading_10') {
                const insMeta = this._getInsertionPrompt(sec);
                const activeSlot = this.previewInsertSlot[sec.id] || '';
                html = html.replace(/\[(I|II|III|IV)\]/g, (_, roman) => {
                    const isPrev = activeSlot === roman;
                    const slotBtn = `<button type="button" class="thpt-roman-slot ${isPrev ? 'is-preview' : ''}" onclick="ThptExamWorkstation.previewInsertion('${escapeHtml(sec.id)}', '${roman}')" title="Bấm để ướm thử câu chèn vào vị trí [${roman}]">[${roman}]</button>`;
                    if (isPrev && insMeta?.sentence) {
                        return `${slotBtn}<span class="thpt-insert-preview">↳ "${escapeHtml(insMeta.sentence)}"</span>`;
                    }
                    return slotBtn;
                });
            }

            // Apply stored highlights cleanly on escaped text chunks
            const hlList = Array.isArray(this.highlights[sec.id]) ? this.highlights[sec.id] : [];
            hlList.forEach((phrase, hIdx) => {
                const escPhrase = escapeHtml(phrase);
                if (!escPhrase || escPhrase.length < 2) return;
                html = html.split(/(<[^>]+>)/g).map(seg => {
                    if (!seg || seg.startsWith('<')) return seg;
                    return seg.replace(escPhrase, `<mark class="thpt-hl" title="Bấm để xóa bôi vàng" onclick="ThptExamWorkstation.removeHighlight('${escapeHtml(sec.id)}', ${hIdx})">${escPhrase}</mark>`);
                }).join('');
            });

            const paragraphs = html
                .split(/\n{2,}/)
                .map(p => `<p style="margin-bottom:12px">${p.replace(/\n/g, '<br>')}</p>`)
                .join('')
                .replace(/\[\[\[THPT_EV_S\]\]\]([\s\S]*?)\[\[\[THPT_EV_E\]\]\]/g, '<mark id="thpt-evidence-active" class="thpt-ev-mark">$1</mark>');

            if (sec.questionType === 'information_filling') {
                const pinText = this.activeBlankNum
                    ? `📌 Đang ghim mạch văn kề trước/sau chỗ trống <strong>(${this.activeBlankNum})</strong> — kiểm tra chủ ngữ & mệnh đề song song.`
                    : `📌 Bấm vào số chỗ trống <strong>(18–22)</strong> hoặc câu bên phải để ghim sáng câu kề trước/sau chỗ trống.`;
                return `<div style="margin-bottom:12px;padding:9px 12px;border-radius:10px;background:#e0f2fe;border:1px solid #bae6fd;color:#075985;font-size:12px">${pinText}</div>${paragraphs}`;
            }
            if ((sec.questionType === 'reading_8' || sec.questionType === 'reading_10') && /\[(?:I|II|III|IV)\]/.test(raw)) {
                return `<div style="margin-bottom:12px;padding:9px 12px;border-radius:10px;background:#eef2ff;border:1px solid #c7d2fe;color:#3730a3;font-size:12px">📍 Bấm trực tiếp vào các nút <strong>[I] [II] [III] [IV]</strong> trong bài để ướm thử câu chèn ngay vào mạch văn!</div>${paragraphs}`;
            }
            return paragraphs;
        }

        _allFlatQuestions() {
            const flat = [];
            this.sections.forEach((sec, sIdx) => {
                (sec.questions || []).forEach(q => {
                    flat.push({ q, secIdx: sIdx, sec });
                });
            });
            return flat;
        }

        _formatTime(sec) {
            const s = Math.max(0, Math.floor(sec));
            const mm = String(Math.floor(s / 60)).padStart(2, '0');
            const ss = String(s % 60).padStart(2, '0');
            return `${mm}:${ss}`;
        }

        speakKillerWord(word, btn) {
            const clean = String(word || '').trim();
            if (!clean) return;
            if (btn) {
                btn.textContent = '🔉';
                setTimeout(() => { if (btn && btn.isConnected) btn.textContent = '🔊'; }, 700);
            }
            if (global.AudioService && typeof global.AudioService.playWord === 'function') {
                global.AudioService.playWord(clean, 'US', { silentOnMissing: true });
                return;
            }
            if (typeof global.speechSynthesis !== 'undefined' && typeof global.SpeechSynthesisUtterance !== 'undefined') {
                try {
                    global.speechSynthesis.cancel();
                    const u = new global.SpeechSynthesisUtterance(clean);
                    u.lang = 'en-US';
                    u.rate = 0.92;
                    global.speechSynthesis.speak(u);
                } catch (_) {}
            }
        }

        _getPaceInfo(sec) {
            const meta = FORMAT_PACE_BUDGETS[sec?.questionType || 'reading_8'] || FORMAT_PACE_BUDGETS.reading_8;
            const elapsed = Number(this.formatElapsedSec?.[meta.key]) || 0;
            const ratio = meta.budgetSec > 0 ? elapsed / meta.budgetSec : 0;
            const color = ratio >= 1 ? '#be123c' : ratio >= 0.8 ? '#b45309' : '#047857';
            const bg = ratio >= 1 ? '#ffe4e6' : ratio >= 0.8 ? '#fef3c7' : '#d1fae5';
            return { ...meta, elapsed, color, bg };
        }

        _startTimers() {
            this.stopTimers();
            if (!this.submitted) {
                this.timerId = setInterval(() => {
                    if (!this.isOpen || this.submitted) return;
                    const activeSec = this.sections[this.currentSectionIdx];
                    const paceMeta = FORMAT_PACE_BUDGETS[activeSec?.questionType || 'reading_8'] || FORMAT_PACE_BUDGETS.reading_8;
                    this.formatElapsedSec[paceMeta.key] = (Number(this.formatElapsedSec[paceMeta.key]) || 0) + 1;
                    const pEl = document.getElementById('thptWsPaceBadge');
                    if (pEl) {
                        const info = this._getPaceInfo(activeSec);
                        pEl.textContent = `⏱ Pace ${info.label}: ${this._formatTime(info.elapsed)}/${this._formatTime(info.budgetSec)}`;
                        pEl.style.color = info.color;
                        pEl.style.background = info.bg;
                    }
                    if (this.timeLimitSec > 0) {
                        if (this.remainingSec > 0) {
                            this.remainingSec--;
                            const tEl = document.getElementById('thptWsTimerBadge');
                            if (tEl) tEl.textContent = `⏱ ${this._formatTime(this.remainingSec)}`;
                            if (this.remainingSec === 600 && !this.warned10m) {
                                this.warned10m = true;
                                if (typeof global.showToast === 'function') global.showToast('⏰ Còn 10 phút cuối giờ!');
                            }
                            if (this.remainingSec === 300 && !this.warned5m) {
                                this.warned5m = true;
                                if (typeof global.showToast === 'function') global.showToast('⏰ Còn 5 phút — rà lại các câu gắn Flag!');
                            }
                        } else {
                            if (typeof global.showToast === 'function') global.showToast('⏰ Hết giờ! Hệ thống tự động nộp bài.');
                            this.submit(true);
                        }
                    }
                }, 1000);
            }
            this.autosaveId = setInterval(() => {
                this._saveDraft();
            }, 5000);
        }

        stopTimers() {
            if (this.timerId) { clearInterval(this.timerId); this.timerId = null; }
            if (this.autosaveId) { clearInterval(this.autosaveId); this.autosaveId = null; }
        }

        render() {
            const modal = document.getElementById('thptExamWorkstation');
            if (!modal || !this.sections.length) return;
            const sec = this.sections[this.currentSectionIdx] || this.sections[0];
            const flat = this._allFlatQuestions();
            const answeredCount = flat.filter(item => this.answers[item.q.qKey] !== undefined).length;
            const totalCount = flat.length;

            const isLeaflet = sec.questionType === 'announcement_cloze' || sec.questionType === 'leaflet_cloze';
            const isInfoFill = sec.questionType === 'information_filling';
            const isArr = sec.questionType === 'arrangement';
            const paceInfo = this._getPaceInfo(sec);

            const fmtStrategy = this._strategyNotes?.byQuestionType?.[sec.questionType] || null;
            const strategyAccordionHtml = fmtStrategy ? `
                <details class="thpt-strategy-guide" style="margin-bottom:12px;padding:9px 13px;border-radius:12px;background:#f8fafc;border:1px solid #cbd5e1;font-size:12px;color:#334155">
                    <summary style="cursor:pointer;font-weight:800;color:#0f172a;user-select:none">📘 ${escapeHtml(fmtStrategy.title)}</summary>
                    <ul style="margin:8px 0 2px;padding-left:18px;line-height:1.55">
                        ${(fmtStrategy.tips || []).map(t => `<li style="margin-bottom:4px">${escapeHtml(t)}</li>`).join('')}
                    </ul>
                </details>
            ` : '';

            const canBilingual = !!(this.submitted && sec.passageVi);
            const killerHits = (this.submitted && sec.passageText) ? this._getPassageKillerVocab(sec.passageText) : [];
            const killerStripHtml = killerHits.length ? `
                <details class="thpt-killer-strip">
                    <summary style="cursor:pointer;font-weight:800;user-select:none">🔥 Từ vựng Killer B2–C2 xuất hiện trong bài (${killerHits.length} từ kèm IPA)</summary>
                    <div style="margin-top:8px;display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:6px">
                        ${killerHits.map(k => `<div style="padding:5px 8px;border-radius:8px;background:rgba(255,255,255,0.8);border:1px solid #fed7aa"><div style="display:flex;align-items:center;justify-content:space-between;gap:6px"><div><strong>${escapeHtml(k.word)}</strong> <span style="opacity:0.8">${escapeHtml(k.phonetic || '')}</span></div><button type="button" class="thpt-killer-tts-btn" onclick="ThptExamWorkstation.speakKillerWord('${escapeHtml(k.word).replace(/'/g, "\\'")}', this)" title="Nghe phát âm ${escapeHtml(k.word)}" aria-label="Nghe phát âm ${escapeHtml(k.word)}">🔊</button></div><div style="font-size:11.5px;margin-top:2px">${escapeHtml(k.meaningVi || '')}</div></div>`).join('')}
                    </div>
                </details>
            ` : '';

            const leftHtml = `
                ${this.strategyTip ? `<div style="margin-bottom:12px;padding:10px 14px;border-radius:12px;background:#eff6ff;border:1px solid #bfdbfe;color:#1e3a8a;font-size:12.5px;font-weight:600">🎯 ${escapeHtml(this.strategyTip)}</div>` : ''}
                ${strategyAccordionHtml}
                ${sec.extraHtml || ''}
                <div id="thptWsPassageCard" class="thpt-passage-card ${this.highlighterOn ? 'is-highlighter' : ''} ${isLeaflet ? 'is-leaflet-poster' : ''}">
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding-bottom:10px;margin-bottom:12px;border-bottom:1px solid #e2e8f0;flex-wrap:wrap">
                        <span style="font-size:13px;font-weight:800">${escapeHtml(sec.title)}</span>
                        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                            ${canBilingual ? `<button type="button" id="thptWsBilingualBtn" class="thpt-btn ${this.showBilingual ? 'is-emerald' : 'is-amber'}" style="padding:4px 10px;font-size:11.5px" onclick="ThptExamWorkstation.toggleBilingual()">${this.showBilingual ? '🙈 Ẩn bản dịch' : '🌐 Dịch song ngữ (EN ↔ VI)'}</button>` : ''}
                            <span style="font-size:11px;font-weight:700;padding:2px 8px;border-radius:99px;background:#f1f5f9;color:#475569">${escapeHtml(TYPE_LABELS[sec.questionType] || sec.questionType)}</span>
                        </div>
                    </div>
                    ${sec.instruction ? `<p style="font-size:12.5px;font-style:italic;color:#64748b;margin-bottom:12px">${escapeHtml(sec.instruction)}</p>` : ''}
                    <div id="thptWsPassageText" onmouseup="ThptExamWorkstation.captureHighlight('${escapeHtml(sec.id)}')" ontouchend="ThptExamWorkstation.captureHighlight('${escapeHtml(sec.id)}')">
                        ${this._formatPassageHtml(sec)}
                    </div>
                    ${(canBilingual && this.showBilingual) ? `
                        <div id="thptWsBilingualCard" class="thpt-bilingual-card">
                            <div style="font-weight:800;margin-bottom:8px;font-size:12.5px">🌐 Bản dịch tiếng Việt toàn bài (đối chiếu sau khi nộp):</div>
                            ${this._formatBilingualHtml(sec.passageVi)}
                        </div>
                    ` : ''}
                </div>
                ${killerStripHtml}
            `;

            const paletteHtml = `
                <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:12px;margin-bottom:14px">
                    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;font-size:11.5px;font-weight:700;color:#475569">
                        <span>BẢNG ĐIỀU HƯỚNG (${answeredCount}/${totalCount} câu)</span>
                        <span>Chấm vàng = Flag</span>
                    </div>
                    <div class="thpt-palette-grid">
                        ${flat.map((item, idx) => {
                            const qk = item.q.qKey;
                            const isCur = item.secIdx === this.currentSectionIdx;
                            const isAns = this.answers[qk] !== undefined;
                            const isFlg = !!this.flagged[qk];
                            let cls = '';
                            if (this.submitted) {
                                cls = (this.answers[qk] === item.q.ans) ? 'is-correct' : 'is-wrong';
                            } else if (isAns) {
                                cls = 'is-answered';
                            }
                            if (isFlg && !this.submitted) cls += ' is-flagged';
                            if (isCur) cls += ' is-active';
                            return `<button type="button" class="thpt-pal-btn ${cls}" onclick="ThptExamWorkstation.jumpTo(${item.secIdx}, ${item.q.qNum})" title="Câu ${item.q.qNum}">${item.q.qNum || (idx + 1)}</button>`;
                        }).join('')}
                    </div>
                </div>
            `;

            const paceBreakdownRows = (this.submitted && this.scoreSummary && Array.isArray(this.scoreSummary.formatBreakdown))
                ? this.scoreSummary.formatBreakdown.map(row => {
                    const over = row.elapsedSec > row.budgetSec;
                    const rowAcc = row.total > 0 ? Math.round((row.correct / row.total) * 100) : 0;
                    const diffSec = Math.abs(row.elapsedSec - row.budgetSec);
                    const paceTag = over
                        ? `<span style="color:#b91c1c;font-weight:800">Chậm +${this._formatTime(diffSec)}</span>`
                        : `<span style="color:#047857;font-weight:800">Đạt chuẩn</span>`;
                    return `
                        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 10px;border-radius:8px;background:rgba(255,255,255,0.9);border:1px solid ${rowAcc < 70 || over ? '#fcd34d' : '#cbd5e1'};font-size:11.5px">
                            <span style="font-weight:800;color:#0f172a">${escapeHtml(row.label)}</span>
                            <span style="color:#475569">Đúng <strong>${row.correct}/${row.total} (${rowAcc}%)</strong> · Thực <strong>${this._formatTime(row.elapsedSec)}</strong>/${this._formatTime(row.budgetSec)} · ${paceTag}</span>
                        </div>
                    `;
                }).join('')
                : '';

            const diagAdviceHtml = (this.submitted && this.scoreSummary && this.scoreSummary.diagnosticAdvice)
                ? `<div style="margin-top:8px;padding:8px 11px;border-radius:9px;background:rgba(255,255,255,0.88);border:1px dashed #94a3b8;font-size:12px;color:#1e293b"><strong>🧭 Chẩn đoán 5 dạng:</strong> ${escapeHtml(this.scoreSummary.diagnosticAdvice)}</div>`
                : '';

            const remWrong = Number(this.scoreSummary?.stageRemainingWrong || 0);
            const summaryHtml = (this.submitted && this.scoreSummary) ? `
                <div style="margin-bottom:16px;padding:16px;border-radius:14px;border:2px solid ${this.scoreSummary.acc >= 80 && remWrong === 0 ? '#10b981' : '#f59e0b'};background:${this.scoreSummary.acc >= 80 && remWrong === 0 ? '#ecfdf5' : '#fffbeb'}">
                    <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px">
                        <div>
                            <div style="font-size:15px;font-weight:900;color:#0f172a">Kết quả: ${this.scoreSummary.correct}/${this.scoreSummary.total} câu (${this.scoreSummary.acc}% · ~${this.scoreSummary.score10}/10.0 điểm)</div>
                            <div style="font-size:12px;color:#475569;margin-top:2px">Tốc độ: ${this.scoreSummary.avgSecPerQ} giây/câu · ${remWrong > 0 ? `Còn ${remWrong} câu sai trong Chặng ${this.stageNum} — cần Rematch tới 0 lỗi` : '🎉 Đã sạch 0 lỗi Rematch · FSRS THPT đã cập nhật!'}</div>
                        </div>
                        <div style="display:flex;gap:8px;flex-wrap:wrap">
                            ${this.scoreSummary.wrongCount > 0 ? `<button type="button" class="thpt-btn is-amber" onclick="ThptExamWorkstation.retryWrongOnly(false)">🔁 Làm lại ${this.scoreSummary.wrongCount} câu sai tới 0 lỗi</button>` : ''}
                            ${this.scoreSummary.wrongCount > 0 ? `<button type="button" class="thpt-btn" onclick="ThptExamWorkstation.retryWrongOnly(true)">🔀 Xáo đáp án & Làm lại sai</button>` : ''}
                            ${this.scoreSummary.wrongCount > 0 ? `<button type="button" class="thpt-btn" ${this._pinnedToNote ? 'disabled' : ''} onclick="ThptExamWorkstation.pinWeakToFsrsAndTakeNote(false)">${this._pinnedToNote ? '✓ Đã lưu Take Note & FSRS' : '📌 Đẩy FSRS & Take Note'}</button>` : ''}
                            <button type="button" class="thpt-btn" onclick="ThptExamWorkstation.restartFresh(true)">🔀 Xáo đáp án & Làm lại đề</button>
                            <button type="button" class="thpt-btn is-emerald" onclick="ThptExamWorkstation.close()">Hoàn tất & Quay lại</button>
                        </div>
                    </div>
                    ${diagAdviceHtml}
                    ${paceBreakdownRows ? `<div style="margin-top:10px;display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:6px">${paceBreakdownRows}</div>` : ''}
                </div>
            ` : '';

            const questionsHtml = (sec.questions || []).map(q => {
                const sel = this.answers[q.qKey];
                const isFlg = !!this.flagged[q.qKey];
                const xMap = this.crossOuts[q.qKey] || {};
                const hints = Array.isArray(q.distractorHints)
                    ? q.distractorHints.filter(h => h && h.noteVi).map(h => `• ${h.tag ? `[${h.tag}] ` : ''}${h.noteVi}`).join('\n')
                    : '';
                const arrBuilderHtml = isArr ? this._renderArrangementBuilderHtml(q) : '';
                const subTagLabel = SUBSKILL_LABELS[q.subSkill] || '';

                return `
                    <div id="thpt-qcard-${q.qNum}" class="thpt-qcard ${isFlg ? 'is-flagged' : ''}">
                        <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;margin-bottom:6px">
                            <div style="font-size:14px;font-weight:800;white-space:pre-line;line-height:1.55">
                                ${subTagLabel ? `<span style="display:inline-block;margin-right:6px;padding:1px 7px;border-radius:6px;background:#f3e8ff;color:#6b21a8;font-size:10.5px;font-weight:800;vertical-align:middle">${escapeHtml(subTagLabel)}</span>` : ''}
                                Câu ${q.qNum}${(!isArr && q.stem) ? `: ${escapeHtml(q.stem)}` : '.'}
                            </div>
                            <div style="display:flex;gap:5px;flex-shrink:0">
                                ${(isLeaflet || isInfoFill) ? `<button type="button" class="thpt-btn" style="padding:4px 8px;font-size:11px" onclick="ThptExamWorkstation.scrollToBlank(${q.qNum})" title="Cuộn bài đọc đến chỗ trống (${q.qNum})">📍 Chỗ trống (${q.qNum})</button>` : ''}
                                <button type="button" class="thpt-btn ${isFlg ? 'is-amber' : ''}" style="padding:4px 8px;font-size:11px" onclick="ThptExamWorkstation.toggleFlag('${escapeHtml(q.qKey)}')" title="Đánh dấu phân vân">
                                    ${isFlg ? '⚑ Đang Flag' : '⚐ Flag'}
                                </button>
                            </div>
                        </div>
                        ${arrBuilderHtml}
                        <div>
                            ${(q.options || []).map((optText, oIdx) => {
                                const isSel = sel === oIdx;
                                const isCrossed = !!xMap[oIdx];
                                let cls = '';
                                if (this.submitted) {
                                    if (oIdx === q.ans) cls = 'is-correct';
                                    else if (isSel) cls = 'is-wrong';
                                } else if (isSel) {
                                    cls = 'is-selected';
                                }
                                if (isCrossed && !this.submitted) cls += ' is-crossed';
                                return `
                                    <div class="thpt-opt-row">
                                        <button type="button" ${this.submitted ? 'disabled' : ''} class="thpt-opt-btn ${cls}"
                                            onclick="ThptExamWorkstation.selectOption('${escapeHtml(q.qKey)}', ${oIdx})"
                                            oncontextmenu="event.preventDefault(); ThptExamWorkstation.toggleCrossOut('${escapeHtml(q.qKey)}', ${oIdx})">
                                            <span>${escapeHtml(optText)}</span>
                                        </button>
                                        ${!this.submitted ? `<button type="button" class="thpt-cross-btn ${isCrossed ? 'is-active' : ''}" onclick="ThptExamWorkstation.toggleCrossOut('${escapeHtml(q.qKey)}', ${oIdx})" title="Gạch bỏ phương án nhiễu">✕</button>` : ''}
                                    </div>
                                `;
                            }).join('')}
                        </div>
                        ${this.submitted ? `
                            <div style="margin-top:12px;padding:12px;border-radius:12px;background:#fffbeb;border:1px solid #fde68a;font-size:12.5px;line-height:1.65;color:#1e293b;white-space:pre-line">
                                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:4px">
                                    <span style="font-weight:800;color:${sel === q.ans ? '#065f46' : '#9f1239'}">${sel === q.ans ? `✓ Chính xác (${LETTERS[q.ans]})` : `✗ Chưa đúng — Đáp án đúng: ${LETTERS[q.ans]}`}</span>
                                    ${(q.evidenceQuote && sec.passageText) ? `<button type="button" class="thpt-btn ${this.activeEvidenceQNum === q.qNum ? 'is-amber' : ''}" style="padding:3px 9px;font-size:11px" onclick="ThptExamWorkstation.showEvidence(${this.currentSectionIdx}, ${q.qNum})">🔍 Xem dẫn chứng</button>` : ''}
                                </div>
                                ${q.explanationVi ? `<div>${escapeHtml(q.explanationVi)}</div>` : ''}
                                ${q.evidenceQuote ? `<div style="margin-top:6px;font-weight:700;color:#92400e">📍 Dẫn chứng: "${escapeHtml(q.evidenceQuote)}"</div>` : ''}
                                ${hints ? `<div style="margin-top:6px;color:#475569">${escapeHtml(hints)}</div>` : ''}
                            </div>
                        ` : ''}
                    </div>
                `;
            }).join('');

            modal.innerHTML = `
                <div class="thpt-ws-header">
                    <div style="min-width:200px">
                        <div style="font-size:14px;font-weight:900">${escapeHtml(this.title)}</div>
                        <div style="font-size:11.5px;color:#64748b">${escapeHtml(this.subtitle)} · Phần ${this.currentSectionIdx + 1}/${this.sections.length}</div>
                    </div>
                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                        ${this.timeLimitSec > 0 ? `<span id="thptWsTimerBadge" style="font-size:12.5px;font-weight:800;padding:6px 10px;border-radius:10px;background:#f1f5f9;color:#0f172a;font-variant-numeric:tabular-nums">⏱ ${this._formatTime(this.remainingSec)}</span>` : ''}
                        <span id="thptWsPaceBadge" style="font-size:11.5px;font-weight:800;padding:6px 10px;border-radius:10px;background:${paceInfo.bg};color:${paceInfo.color};font-variant-numeric:tabular-nums" title="Chuẩn phân bổ 50 phút: Leaflet 5p · Sắp xếp 5p · Điền mệnh đề 7p · Đọc 8 12p · Đọc 10 21p">⏱ Pace ${escapeHtml(paceInfo.label)}: ${this._formatTime(paceInfo.elapsed)}/${this._formatTime(paceInfo.budgetSec)}</span>
                        <button type="button" class="thpt-btn ${this.highlighterOn ? 'is-amber' : ''}" onclick="ThptExamWorkstation.toggleHighlighter()" title="Bôi đen chữ trong bài đọc để tô vàng">
                            🖍 Bôi vàng ${this.highlighterOn ? '(Đang bật)' : ''}
                        </button>
                        <button type="button" class="thpt-btn ${this.shuffleOptions ? 'is-amber' : ''}" onclick="ThptExamWorkstation.toggleShuffleMode()" title="Bật/tắt xáo đáp án A-D khi làm lại">
                            🔀 ${this.shuffleOptions ? 'Đã xáo A–D' : 'Xáo A–D'}
                        </button>
                        <button type="button" class="thpt-btn" onclick="ThptExamWorkstation.openLibrary()" title="Mở kho đề Mock THPT">
                            📚 Kho Đề Mock
                        </button>
                        <button type="button" class="thpt-btn" ${this.currentSectionIdx <= 0 ? 'disabled' : ''} onclick="ThptExamWorkstation.prevSection()">← Phần trước</button>
                        <button type="button" class="thpt-btn" ${this.currentSectionIdx >= this.sections.length - 1 ? 'disabled' : ''} onclick="ThptExamWorkstation.nextSection()">Phần sau →</button>
                        ${!this.submitted ? `<button type="button" class="thpt-btn is-primary" onclick="ThptExamWorkstation.submit(false)">Nộp bài (${answeredCount}/${totalCount})</button>` : ''}
                        <button type="button" class="thpt-btn" onclick="ThptExamWorkstation.close()" aria-label="Đóng phòng thi">✕ Đóng</button>
                    </div>
                </div>
                <div class="thpt-ws-mob-tabs">
                    <button type="button" class="thpt-ws-mob-tab ${this.activeMobileTab === 'passage' ? 'is-active' : ''}" onclick="ThptExamWorkstation.switchMobileTab('passage')">📄 Đề bài / Đoạn văn</button>
                    <button type="button" class="thpt-ws-mob-tab ${this.activeMobileTab === 'questions' ? 'is-active' : ''}" onclick="ThptExamWorkstation.switchMobileTab('questions')">✏️ Câu hỏi (${answeredCount}/${totalCount})</button>
                </div>
                <div class="thpt-ws-body">
                    <div id="thptWsLeftCol" class="thpt-ws-col thpt-ws-col-left ${this.activeMobileTab === 'questions' ? 'is-mob-hidden' : ''}">
                        ${leftHtml}
                    </div>
                    <div id="thptWsRightCol" class="thpt-ws-col thpt-ws-col-right ${this.activeMobileTab === 'passage' ? 'is-mob-hidden' : ''}">
                        ${summaryHtml}
                        ${paletteHtml}
                        ${questionsHtml}
                    </div>
                </div>
            `;
        }

        renderLibrary() {
            const modal = document.getElementById('thptExamWorkstation');
            if (!modal) return;
            const allExams = (this._cachedManifest?.exams || []).filter(e => e.pool === 'mock');
            const scoresMap = safeJsonGet(scopedKey('thpt_mock_scores_v1'), {});
            const f = this._libState;

            const filtered = allExams.filter(ex => {
                if (f.source !== 'all' && ex.sourceType !== f.source) return false;
                if (f.diff !== 'all' && ex.difficultyBand !== f.diff) return false;
                const hasDraft = !!safeJsonGet(scopedKey(`thpt_exam_draft_mock_${ex.examId}`), null);
                const hasDone = !!scoresMap[ex.examId];
                if (f.status === 'draft' && !hasDraft) return false;
                if (f.status === 'done' && !hasDone) return false;
                if (f.status === 'todo' && (hasDraft || hasDone)) return false;
                if (f.search && !String(ex.title || '').toLowerCase().includes(f.search.toLowerCase())) return false;
                return true;
            });

            modal.innerHTML = `
                <div class="thpt-ws-header">
                    <div>
                        <div style="font-size:15px;font-weight:900">Kho Đề Thi Thử Nguyên Bản THPT (${allExams.length} Đề Full-Mock · 40 câu / 50 phút)</div>
                        <div style="font-size:12px;color:#64748b">Chia đôi màn hình Split-Screen · Tự lưu nháp chống mất bài khi F5</div>
                    </div>
                    <button type="button" class="thpt-btn" onclick="ThptExamWorkstation.close()">✕ Quay lại Lộ trình</button>
                </div>
                <div style="flex:1;overflow-y:auto;padding:20px;max-width:1100px;width:100%;margin:0 auto">
                    <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px;padding:12px;border-radius:14px;background:#fff;border:1px solid #e2e8f0">
                        <input type="text" placeholder="Tìm tên Sở / Bộ / Năm..." value="${escapeHtml(f.search)}" oninput="ThptExamWorkstation._setLibFilter('search', this.value)" style="flex:1;min-width:180px;padding:7px 10px;border-radius:9px;border:1px solid #cbd5e1;font-size:12.5px">
                        <select onchange="ThptExamWorkstation._setLibFilter('source', this.value)" style="padding:7px 10px;border-radius:9px;border:1px solid #cbd5e1;font-size:12px">
                            <option value="all" ${f.source === 'all' ? 'selected' : ''}>Tất cả nguồn (${allExams.length})</option>
                            <option value="bo_chinh_thuc" ${f.source === 'bo_chinh_thuc' ? 'selected' : ''}>Chính thức Bộ</option>
                            <option value="bo_minh_hoa" ${f.source === 'bo_minh_hoa' ? 'selected' : ''}>Chuẩn cấu trúc / Minh họa</option>
                            <option value="so_gd" ${f.source === 'so_gd' ? 'selected' : ''}>Đề Sở GD&ĐT</option>
                        </select>
                        <select onchange="ThptExamWorkstation._setLibFilter('diff', this.value)" style="padding:7px 10px;border-radius:9px;border:1px solid #cbd5e1;font-size:12px">
                            <option value="all" ${f.diff === 'all' ? 'selected' : ''}>Mọi độ khó</option>
                            <option value="easy" ${f.diff === 'easy' ? 'selected' : ''}>Nền tảng (Dễ)</option>
                            <option value="medium" ${f.diff === 'medium' ? 'selected' : ''}>Chuẩn Bộ (Vừa)</option>
                            <option value="hard" ${f.diff === 'hard' ? 'selected' : ''}>Sở Chuyên 9+ (Khó)</option>
                        </select>
                        <select onchange="ThptExamWorkstation._setLibFilter('status', this.value)" style="padding:7px 10px;border-radius:9px;border:1px solid #cbd5e1;font-size:12px">
                            <option value="all" ${f.status === 'all' ? 'selected' : ''}>Tất cả trạng thái</option>
                            <option value="todo" ${f.status === 'todo' ? 'selected' : ''}>Chưa làm</option>
                            <option value="draft" ${f.status === 'draft' ? 'selected' : ''}>Đang làm dở</option>
                            <option value="done" ${f.status === 'done' ? 'selected' : ''}>Đã hoàn thành</option>
                        </select>
                    </div>
                    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:12px">
                        ${filtered.map(ex => {
                            const sc = scoresMap[ex.examId];
                            const hasDraft = !!safeJsonGet(scopedKey(`thpt_exam_draft_mock_${ex.examId}`), null);
                            return `
                                <div style="padding:14px;border-radius:14px;background:#fff;border:1px solid #e2e8f0;display:flex;flex-direction:column;justify-content:space-between;gap:10px">
                                    <div>
                                        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px;font-size:10.5px;font-weight:800">
                                            <span style="padding:2px 7px;border-radius:6px;background:#ffe4e6;color:#9f1239">${ex.sourceType === 'bo_chinh_thuc' ? 'CHÍNH THỨC BỘ' : ex.sourceType === 'bo_minh_hoa' ? 'CHUẨN CẤU TRÚC' : 'SỞ GD&ĐT'}</span>
                                            <span style="padding:2px 7px;border-radius:6px;background:#f1f5f9;color:#475569">${ex.difficultyBand.toUpperCase()}</span>
                                            ${hasDraft ? '<span style="padding:2px 7px;border-radius:6px;background:#fef3c7;color:#92400e">ĐANG LÀM DỞ</span>' : ''}
                                            ${sc ? `<span style="padding:2px 7px;border-radius:6px;background:#d1fae5;color:#065f46">CAO NHẤT: ${sc.score10}/10</span>` : ''}
                                        </div>
                                        <div style="font-size:13.5px;font-weight:800;line-height:1.4">${escapeHtml(ex.title)}</div>
                                        <div style="font-size:11.5px;color:#64748b;margin-top:4px">${ex.totalQuestions || 40} câu · ${ex.durationMinutes || 50} phút · Năm ${ex.year || 2025}</div>
                                    </div>
                                    <button type="button" class="thpt-btn is-primary" style="justify-content:center" onclick="ThptExamWorkstation.open({ examId: '${escapeHtml(ex.examId)}', title: '${escapeHtml(ex.title).replace(/'/g, "\\'")}', durationMinutes: ${ex.durationMinutes || 50}, questionsCount: ${ex.totalQuestions || 40} })">
                                        ${hasDraft ? 'Tiếp tục làm bài →' : 'Làm Full 40 Câu (50p) →'}
                                    </button>
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>
            `;
        }

        _setLibFilter(key, val) {
            this._libState[key] = val;
            this.renderLibrary();
            if (key === 'search') {
                const inp = document.querySelector('#thptExamWorkstation input[type="text"]');
                if (inp) {
                    inp.focus();
                    const len = inp.value.length;
                    if (typeof inp.setSelectionRange === 'function') inp.setSelectionRange(len, len);
                }
            }
        }

        switchMobileTab(tab) {
            this.activeMobileTab = tab;
            const left = document.getElementById('thptWsLeftCol');
            const right = document.getElementById('thptWsRightCol');
            if (left && right) {
                left.classList.toggle('is-mob-hidden', tab !== 'passage');
                right.classList.toggle('is-mob-hidden', tab !== 'questions');
            }
            this.render();
        }

        toggleHighlighter() {
            this.highlighterOn = !this.highlighterOn;
            this.render();
            if (this.highlighterOn && typeof global.showToast === 'function') {
                global.showToast('🖍 Quét chọn chữ trên bài đọc để bôi vàng; bấm vào chữ vàng để xóa.');
            }
        }

        captureHighlight(secId) {
            if (!this.highlighterOn || typeof global.getSelection !== 'function') return;
            const sel = global.getSelection();
            const txt = String(sel ? sel.toString() : '').trim().replace(/\s+/g, ' ');
            if (txt.length < 2 || txt.length > 180) return;
            const list = Array.isArray(this.highlights[secId]) ? this.highlights[secId] : [];
            if (!list.includes(txt)) {
                list.push(txt);
                this.highlights[secId] = list.slice(-25);
                this._saveDraft();
                try { sel.removeAllRanges(); } catch (e) {}
                this.render();
            }
        }

        removeHighlight(secId, hIdx) {
            const list = Array.isArray(this.highlights[secId]) ? this.highlights[secId] : [];
            if (hIdx >= 0 && hIdx < list.length) {
                list.splice(hIdx, 1);
                this.highlights[secId] = list;
                this._saveDraft();
                this.render();
            }
        }

        selectOption(qKey, optIdx) {
            if (this.submitted) return;
            this.answers[qKey] = optIdx;
            this._saveDraft();
            this.render();
        }

        toggleFlag(qKey) {
            if (this.flagged[qKey]) delete this.flagged[qKey];
            else this.flagged[qKey] = true;
            this._saveDraft();
            this.render();
        }

        toggleCrossOut(qKey, optIdx) {
            if (this.submitted) return;
            const map = Object.assign({}, this.crossOuts[qKey] || {});
            if (map[optIdx]) delete map[optIdx];
            else map[optIdx] = true;
            this.crossOuts[qKey] = map;
            this._saveDraft();
            this.render();
        }

        focusQuestion(qNum) {
            this.activeBlankNum = qNum;
            if (this.activeMobileTab === 'passage' && global.innerWidth <= 920) {
                this.activeMobileTab = 'questions';
            }
            this.render();
            const card = document.getElementById(`thpt-qcard-${qNum}`);
            if (card && typeof card.scrollIntoView === 'function') {
                card.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }

        showEvidence(secIdx, qNum) {
            if (secIdx >= 0 && secIdx < this.sections.length) {
                this.currentSectionIdx = secIdx;
            }
            this.activeEvidenceQNum = Number(qNum) || null;
            if (this.activeMobileTab === 'questions' && global.innerWidth <= 920) {
                this.activeMobileTab = 'passage';
            }
            this.render();
            const evEl = document.getElementById('thpt-evidence-active') || document.getElementById('thptWsPassageCard');
            if (evEl && typeof evEl.scrollIntoView === 'function') {
                evEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }

        toggleBilingual() {
            const sec = this.sections[this.currentSectionIdx];
            if (!this.submitted || !sec?.passageVi) return;
            this.showBilingual = !this.showBilingual;
            if (this.showBilingual && this.activeMobileTab === 'questions' && global.innerWidth <= 920) {
                this.activeMobileTab = 'passage';
            }
            this.render();
            if (this.showBilingual) {
                const biEl = document.getElementById('thptWsBilingualCard');
                if (biEl && typeof biEl.scrollIntoView === 'function') {
                    biEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                }
            }
        }

        scrollToBlank(qNum) {
            this.activeBlankNum = qNum;
            if (this.activeMobileTab === 'questions' && global.innerWidth <= 920) {
                this.activeMobileTab = 'passage';
            }
            this.render();
            const blank = document.getElementById(`thpt-blank-${qNum}`);
            if (blank && typeof blank.scrollIntoView === 'function') {
                blank.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }

        previewInsertion(secId, roman) {
            this.previewInsertSlot[secId] = (this.previewInsertSlot[secId] === roman) ? '' : roman;
            const sec = this.sections.find(s => s.id === secId);
            const insMeta = this._getInsertionPrompt(sec);
            const rIdx = ROMAN_SLOTS.indexOf(roman);
            if (!this.submitted && insMeta?.q && rIdx >= 0 && this.previewInsertSlot[secId] === roman) {
                // Match answer option that references [roman] if present, else index rIdx
                const optIdx = (insMeta.q.options || []).findIndex(o => new RegExp(`\\[${roman}\\]`).test(o));
                this.answers[insMeta.q.qKey] = optIdx >= 0 ? optIdx : rIdx;
                this._saveDraft();
            }
            this.render();
        }

        toggleArrTurn(qKey, letter) {
            if (this.submitted) return;
            const draft = Array.isArray(this.arrDrafts[qKey]) ? [...this.arrDrafts[qKey]] : [];
            const idx = draft.indexOf(letter);
            if (idx >= 0) {
                draft.splice(idx, 1);
            } else {
                draft.push(letter);
            }
            this.arrDrafts[qKey] = draft;

            // Match drafted sequence to A/B/C/D option text cleanly
            const item = this._allFlatQuestions().find(x => x.q.qKey === qKey);
            if (item && draft.length >= 2) {
                const normDraft = draft.join('-').toLowerCase();
                const matches = [];
                (item.q.options || []).forEach((optText, oIdx) => {
                    const cleanOpt = String(optText || '').replace(/^[A-D][.)]\s+/i, '').toLowerCase().replace(/[^a-f]+/g, '-').replace(/^-|-$/g, '');
                    if (cleanOpt === normDraft || (draft.length >= 3 && cleanOpt.startsWith(normDraft))) {
                        matches.push({ oIdx, exact: cleanOpt === normDraft });
                    }
                });
                const exactHit = matches.find(m => m.exact) || (matches.length === 1 ? matches[0] : null);
                if (exactHit) {
                    this.answers[qKey] = exactHit.oIdx;
                }
            }
            this._saveDraft();
            this.render();
        }

        popArrTurn(qKey) {
            if (this.submitted) return;
            const draft = Array.isArray(this.arrDrafts[qKey]) ? [...this.arrDrafts[qKey]] : [];
            draft.pop();
            this.arrDrafts[qKey] = draft;
            this._saveDraft();
            this.render();
        }

        resetArrDraft(qKey) {
            if (this.submitted) return;
            this.arrDrafts[qKey] = [];
            this._saveDraft();
            this.render();
        }

        toggleShuffleMode() {
            const nextVal = !this.shuffleOptions;
            this.shuffleOptions = nextVal;
            if (!this.submitted && Object.keys(this.answers || {}).length === 0) {
                this.restartFresh(nextVal);
                return;
            }
            this.render();
            if (typeof global.showToast === 'function') {
                global.showToast(nextVal ? '🔀 Đã bật xáo đáp án A–D cho lần làm lại.' : 'Đã tắt xáo đáp án A–D.');
            }
        }

        jumpTo(secIdx, qNum) {
            if (secIdx >= 0 && secIdx < this.sections.length) {
                this.currentSectionIdx = secIdx;
                this.activeBlankNum = qNum || null;
                this.render();
                const card = qNum ? document.getElementById(`thpt-qcard-${qNum}`) : null;
                if (card && typeof card.scrollIntoView === 'function') {
                    card.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            }
        }

        prevSection() {
            if (this.currentSectionIdx > 0) {
                this.currentSectionIdx--;
                this.activeBlankNum = null;
                this._saveDraft();
                this.render();
            }
        }

        nextSection() {
            if (this.currentSectionIdx < this.sections.length - 1) {
                this.currentSectionIdx++;
                this.activeBlankNum = null;
                this._saveDraft();
                this.render();
            }
        }

        submit(isAutoTimeout = false) {
            if (this.submitted) return;
            const flat = this._allFlatQuestions();
            const total = flat.length || 1;
            let correct = 0;
            const wrongItems = [];
            const clearedIds = [];

            flat.forEach(({ q }) => {
                const chosen = this.answers[q.qKey];
                const ok = chosen === q.ans;
                if (ok) {
                    correct++;
                    clearedIds.push(q.qKey);
                } else {
                    wrongItems.push({
                        qId: q.qKey,
                        q: q.stem || `Câu ${q.qNum}`,
                        options: q.options || [],
                        ans: q.ans,
                        subSkill: q.subSkill || '',
                        evidenceQuote: q.evidenceQuote || '',
                        explanation_vi: q.explanationVi || ''
                    });
                    if (global.FSRS5Engine && typeof global.FSRS5Engine.rateTrackCard === 'function') {
                        global.FSRS5Engine.rateTrackCard(q.qKey, 1, 'thpt', {
                            word: q.stem.slice(0, 80) || `Câu ${q.qNum}`,
                            subSkill: q.subSkill || '',
                            evidenceQuote: q.evidenceQuote || '',
                            explanationVi: q.explanationVi || '',
                            stageNum: this.stageNum,
                            source: 'thpt-exam'
                        });
                    }
                }
            });

            const acc = Math.round((correct / total) * 100);
            const score10 = Number(((correct / total) * 10).toFixed(2));
            const elapsedSec = Math.max(1, Math.round((Date.now() - (this.sessionStartAt || Date.now())) / 1000));
            const avgSecPerQ = Math.round(elapsedSec / total);

            const formatMap = new Map();
            this.sections.forEach(sec => {
                const meta = FORMAT_PACE_BUDGETS[sec.questionType || 'reading_8'] || FORMAT_PACE_BUDGETS.reading_8;
                if (!formatMap.has(meta.key)) {
                    formatMap.set(meta.key, {
                        key: meta.key,
                        label: meta.label,
                        budgetSec: meta.budgetSec,
                        elapsedSec: Number(this.formatElapsedSec?.[meta.key]) || 0,
                        correct: 0,
                        total: 0
                    });
                }
                const entry = formatMap.get(meta.key);
                (sec.questions || []).forEach(q => {
                    entry.total++;
                    if (this.answers[q.qKey] === q.ans) entry.correct++;
                });
            });
            const formatBreakdown = Array.from(formatMap.values());
            const diagnosticAdvice = this._buildDiagnosticAdvice(formatBreakdown, wrongItems.length);

            this.submitted = true;
            this._pinnedToNote = false;
            this.stopTimers();
            this.clearDraft();
            this.scoreSummary = {
                correct,
                total,
                acc,
                score10,
                avgSecPerQ,
                wrongCount: wrongItems.length,
                stageRemainingWrong: wrongItems.length,
                isAutoTimeout,
                formatBreakdown,
                diagnosticAdvice
            };

            if (this.examId) {
                const scoresKey = scopedKey('thpt_mock_scores_v1');
                const scores = safeJsonGet(scoresKey, {});
                const prev = scores[this.examId] || { score10: 0, attempts: 0 };
                scores[this.examId] = {
                    score10: Math.max(Number(prev.score10) || 0, score10),
                    lastScore10: score10,
                    attempts: (Number(prev.attempts) || 0) + 1,
                    updatedAt: new Date().toISOString()
                };
                safeJsonSet(scoresKey, scores);
            }

            const trackedFormats = new Set(['leaflet_combo', 'arrangement', 'info_filling', 'reading_8', 'reading_10']);
            const formatsObj = {};
            (formatBreakdown || []).forEach(row => {
                if (row && trackedFormats.has(row.key) && Number(row.total) > 0) {
                    const rowCorrect = Number(row.correct) || 0;
                    const rowTotal = Number(row.total) || 0;
                    formatsObj[row.key] = {
                        correct: rowCorrect,
                        total: rowTotal,
                        pct: Math.round((rowCorrect / rowTotal) * 100)
                    };
                }
            });
            if (Object.keys(formatsObj).length > 0) {
                const histKey = scopedKey('thpt_format_history_v1');
                const prevHist = safeJsonGet(histKey, []);
                const nextHist = Array.isArray(prevHist) ? prevHist : [];
                nextHist.push({
                    ts: Date.now(),
                    examId: this.examId || '',
                    mode: this.mode || '',
                    stageNum: Number(this.stageNum) || 0,
                    score10,
                    acc,
                    correct,
                    total,
                    formats: formatsObj
                });
                safeJsonSet(histKey, nextHist.slice(-30));
            }

            const rm = global.PersonalizedRoadmapEngine;
            if (rm) {
                if (typeof rm.updateThptWrongQuestions === 'function') {
                    rm.updateThptWrongQuestions(this.stageNum, wrongItems, clearedIds);
                }
                if (typeof rm.getThptWrongQuestions === 'function') {
                    this.scoreSummary.stageRemainingWrong = rm.getThptWrongQuestions(this.stageNum).length;
                }
                if (this.miniCheckConfig) {
                    const cfg = this.miniCheckConfig;
                    if (cfg.pendingPassageCheck && typeof rm.continueMiniCheckPassage === 'function') {
                        const nextCfg = { ...cfg, p5Correct: correct, p5Total: total, pendingPassageCheck: false };
                        this.render();
                        setTimeout(() => rm.continueMiniCheckPassage(nextCfg), 450);
                        return;
                    }
                    if (typeof rm.finishMiniCheckTotal === 'function') {
                        rm.finishMiniCheckTotal(cfg, correct, total);
                    }
                } else if (this.roadmapNodeId && typeof rm.handleWorkstationComplete === 'function') {
                    rm.handleWorkstationComplete(this.roadmapNodeId, correct, total, {
                        avgSecPerQ,
                        timedOut: isAutoTimeout,
                        isThpt: true,
                        wrongItems,
                        clearedIds
                    });
                }
            }

            if (global.state) {
                global.state.totalAnswers = (global.state.totalAnswers || 0) + total;
                global.state.correctAnswers = (global.state.correctAnswers || 0) + correct;
                global.state.xp = (global.state.xp || 0) + correct * 5;
                if (typeof global.updateDashboardMetrics === 'function') global.updateDashboardMetrics();
            }

            if (global.AuthSyncManager && typeof global.AuthSyncManager.saveUserData === 'function') {
                global.AuthSyncManager.saveUserData({ action: 'THPT_WORKSTATION_SUBMIT' });
            }

            this.render();
            const rCol = document.getElementById('thptWsRightCol');
            if (rCol) rCol.scrollTop = 0;
            if (global.PersonalizedRoadmapEngine && typeof global.PersonalizedRoadmapEngine.renderThptMockArena === 'function') {
                global.PersonalizedRoadmapEngine.renderThptMockArena();
            }
        }

        _buildDiagnosticAdvice(formatBreakdown = [], wrongCount = 0) {
            if (!Array.isArray(formatBreakdown) || !formatBreakdown.length) {
                return wrongCount > 0 ? 'Bấm Làm lại câu sai tới 0 lỗi và lưu bẫy vào Take Note.' : 'Hoàn thành xuất sắc, giữ vững nhịp độ hiện tại.';
            }
            const weak = formatBreakdown.filter(r => r.total > 0 && (r.correct / r.total) < 0.75).map(r => r.label);
            const slow = formatBreakdown.filter(r => r.elapsedSec > r.budgetSec).map(r => r.label);
            const tips = [];
            if (weak.length) tips.push(`Cần vá độ chính xác ở ${weak.join(', ')}`);
            if (slow.length) tips.push(`Cần siết tốc độ chuẩn 5–5–7–12–21p ở ${slow.join(', ')}`);
            if (!tips.length) tips.push(wrongCount > 0 ? 'Tốc độ đạt chuẩn — hãy xử lý dứt điểm số câu sai còn lại.' : 'Độ chính xác và nhịp độ đều đạt chuẩn 5–5–7–12–21p.');
            return tips.join(' · ');
        }

        pinWeakToFsrsAndTakeNote(silent = false) {
            const wrongQs = this._allFlatQuestions().filter(({ q }) => this.answers[q.qKey] !== q.ans);
            if (!wrongQs.length) {
                if (!silent && typeof global.showToast === 'function') global.showToast('Không có câu sai nào để ghim vào FSRS & Take Note.');
                return { fsrsPinned: 0, noteSaved: false };
            }

            let fsrsPinned = 0;
            wrongQs.forEach(({ q }) => {
                if (global.FSRS5Engine && typeof global.FSRS5Engine.rateTrackCard === 'function') {
                    global.FSRS5Engine.rateTrackCard(q.qKey, 1, 'thpt', {
                        word: q.stem.slice(0, 80) || `Câu ${q.qNum}`,
                        subSkill: q.subSkill || '',
                        evidenceQuote: q.evidenceQuote || '',
                        explanationVi: q.explanationVi || '',
                        stageNum: this.stageNum,
                        source: 'thpt-pin'
                    });
                    fsrsPinned++;
                }
            });

            let noteSaved = false;
            if (!this._pinnedToNote && typeof global.appendSnippetToTakeNote === 'function') {
                const itemsHtml = wrongQs.slice(0, 8).map(({ q }) => {
                    const sub = SUBSKILL_LABELS[q.subSkill] || q.subSkill || 'THPT Trap';
                    const rightOpt = q.options?.[q.ans] || '';
                    return `<li><strong>Câu ${q.qNum} [${escapeHtml(sub)}]:</strong> ${escapeHtml((q.stem || '').slice(0, 90))} · <em>Đáp án: ${escapeHtml(rightOpt)}</em>${q.explanationVi ? ` — ${escapeHtml(q.explanationVi)}` : ''}${q.evidenceQuote ? ` (Dẫn chứng: "${escapeHtml(q.evidenceQuote)}")` : ''}</li>`;
                }).join('');
                try {
                    global.appendSnippetToTakeNote(
                        `[Bẫy THPT C${this.stageNum}] ${this.title || 'Luyện đề'}`,
                        'THPT Quốc gia',
                        `<p><strong>Tổng hợp ${wrongQs.length} câu cần tránh lặp lỗi (${this.scoreSummary?.acc ?? 0}%):</strong></p><ul>${itemsHtml}</ul><hr>`
                    );
                    this._pinnedToNote = true;
                    noteSaved = true;
                } catch (e) {}
            }

            if (global.AuthSyncManager && typeof global.AuthSyncManager.saveUserData === 'function') {
                global.AuthSyncManager.saveUserData({ action: 'THPT_PIN_FSRS_NOTE' });
            }
            if (this.submitted) this.render();
            if (!silent && typeof global.showToast === 'function') {
                global.showToast(`📌 Đã đẩy ${fsrsPinned} thẻ vào FSRS THPT${noteSaved ? ' & lưu tóm tắt vào Take Note' : ''}!`);
            }
            return { fsrsPinned, noteSaved };
        }

        retryWrongOnly(useShuffle = false) {
            const wrongQs = this._allFlatQuestions()
                .filter(({ q }) => this.answers[q.qKey] !== q.ans)
                .map(({ q }) => ({
                    qId: q.qKey,
                    q: q.stem || `Câu ${q.qNum}`,
                    options: q.options || [],
                    ans: q.ans,
                    subSkill: q.subSkill || '',
                    evidenceQuote: q.evidenceQuote || '',
                    explanation_vi: q.explanationVi || ''
                }));
            if (!wrongQs.length) return false;
            return this.open({
                isThpt: true,
                thptStageNum: this.stageNum,
                thptMode: 'rematch_wrong',
                wrongItems: wrongQs,
                roadmapNodeId: this.roadmapNodeId,
                shuffleOptions: !!useShuffle,
                title: `Rematch Ngay · ${wrongQs.length} câu vừa sai`,
                freshRestart: true
            });
        }

        restartFresh(useShuffle = false) {
            this.clearDraft();
            return this.open({
                isThpt: true,
                thptStageNum: this.stageNum,
                thptMode: this.mode === 'library_exam' ? 'library_exam' : this.mode,
                examId: this.examId,
                questionType: this.questionType,
                thptSubSkill: this.subSkill,
                differentiatorCluster: this.differentiatorCluster,
                unitCursor: this.unitCursor,
                tier: this.tier,
                count: this.requestedCount,
                questionsCount: this.requestedQuestionsCount,
                roadmapNodeId: this.roadmapNodeId,
                shuffleOptions: typeof useShuffle === 'boolean' ? useShuffle : this.shuffleOptions,
                title: this.title,
                timeLimitSec: this.timeLimitSec,
                freshRestart: true
            });
        }

        close() {
            this._saveDraft();
            this.isOpen = false;
            this.stopTimers();
            const modal = document.getElementById('thptExamWorkstation');
            if (modal) modal.classList.remove('is-open');
            document.body.style.overflow = '';
            if (global.PersonalizedRoadmapEngine && global.PersonalizedRoadmapEngine.getActiveTrack?.() === 'thpt') {
                global.PersonalizedRoadmapEngine.renderRoadmapView();
            }
            if (global.PersonalizedRoadmapEngine && typeof global.PersonalizedRoadmapEngine.renderThptMockArena === 'function') {
                global.PersonalizedRoadmapEngine.renderThptMockArena();
            }
        }
    }

    global.ThptExamWorkstation = new ThptExamWorkstationEngine();
})(typeof window !== 'undefined' ? window : globalThis);
