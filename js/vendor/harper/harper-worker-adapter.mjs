import { WorkerLinter, Dialect, SuggestionKind, createBinaryModuleFromUrl } from './index.js';

const KIND_LABELS_VI = {
    Agreement: 'Hòa hợp Chủ ngữ - Động từ',
    BoundaryError: 'Ranh giới từ chưa đúng',
    Capitalization: 'Viết hoa chưa chuẩn',
    Eggcorn: 'Nhầm cụm từ đồng âm',
    Enhancement: 'Gợi ý diễn đạt rõ hơn',
    Formatting: 'Định dạng văn bản',
    Grammar: 'Lỗi Ngữ pháp',
    Malapropism: 'Dùng nhầm từ gần âm',
    Miscellaneous: 'Lưu ý diễn đạt',
    Nonstandard: 'Cách viết chưa chuẩn học thuật',
    Punctuation: 'Dấu câu chưa chuẩn',
    Readability: 'Độ mạch lạc câu',
    Redundancy: 'Từ/cụm bị dư thừa',
    Regionalism: 'Biến thể vùng miền',
    Repetition: 'Lặp từ liền kề',
    Spelling: 'Lỗi Chính tả',
    Style: 'Văn phong câu',
    Typo: 'Lỗi đánh máy',
    Usage: 'Cách dùng từ tự nhiên',
    WordChoice: 'Lựa chọn từ vựng',
    WordOrder: 'Trật tự từ'
};

const ERROR_KINDS = new Set([
    'Agreement',
    'BoundaryError',
    'Capitalization',
    'Eggcorn',
    'Grammar',
    'Malapropism',
    'Nonstandard',
    'Punctuation',
    'Spelling',
    'Typo'
]);

const WARN_STYLE_KINDS = new Set([
    'Enhancement',
    'Formatting',
    'Miscellaneous',
    'Readability',
    'Redundancy',
    'Regionalism',
    'Repetition',
    'Style',
    'Usage',
    'WordChoice',
    'WordOrder'
]);

let linterInstance = null;
let initPromise = null;

function ensureLinter() {
    if (linterInstance && initPromise) return initPromise;
    const wasmUrl = new URL('./harper_wasm_slim_bg.wasm', import.meta.url).href;
    const binary = createBinaryModuleFromUrl(wasmUrl, 'slim');
    linterInstance = new WorkerLinter({ binary, dialect: Dialect.American });
    initPromise = linterInstance.setup().then(() => linterInstance).catch(err => {
        linterInstance = null;
        initPromise = null;
        throw err;
    });
    return initPromise;
}

function buildFixOption(sourceSlice, sug) {
    const skind = typeof sug.kind === 'function' ? sug.kind() : SuggestionKind.Replace;
    const rawRep = typeof sug.get_replacement_text === 'function' ? String(sug.get_replacement_text() ?? '') : '';
    if (skind === SuggestionKind.Remove) {
        return {
            replacement: '',
            label: `Xóa "${sourceSlice}"`
        };
    }
    if (skind === SuggestionKind.InsertAfter) {
        const merged = `${sourceSlice}${rawRep}`;
        return {
            replacement: merged,
            label: merged.trim() || rawRep
        };
    }
    return {
        replacement: rawRep,
        label: rawRep
    };
}

export async function lintText(text, opts = {}) {
    const clean = String(text || '');
    if (!clean.trim()) return [];
    const linter = await ensureLinter();
    if (opts.dialect === 'British' && typeof linter.setDialect === 'function') {
        await linter.setDialect(Dialect.British);
    } else if (opts.dialect === 'American' && typeof linter.setDialect === 'function') {
        await linter.setDialect(Dialect.American);
    }

    const lints = await linter.lint(clean, {
        language: 'plaintext',
        dedup: true,
        isolateEnglish: false
    });

    const out = [];
    for (const lint of lints) {
        let sp = null;
        let sugs = [];
        try {
            sp = lint.span();
            const start = Number(sp.start);
            const end = Number(sp.end);
            if (!Number.isFinite(start) || !Number.isFinite(end) || end <= start || end > clean.length) {
                continue;
            }
            const kind = String(lint.lint_kind() || 'Grammar');
            const kindPretty = String(lint.lint_kind_pretty() || kind);
            const problemText = clean.slice(start, end);
            const rawMsg = String(lint.message() || '');
            sugs = lint.suggestions() || [];

            const fixOptions = [];
            const seenFix = new Set();
            for (const sug of sugs) {
                try {
                    const opt = buildFixOption(problemText, sug);
                    if (!seenFix.has(opt.replacement)) {
                        seenFix.add(opt.replacement);
                        fixOptions.push(opt);
                    }
                } finally {
                    sug.free?.();
                }
                if (fixOptions.length >= 4) break;
            }

            const tier = ERROR_KINDS.has(kind)
                ? 'error'
                : (WARN_STYLE_KINDS.has(kind) ? 'warn' : 'error');
            const labelVi = KIND_LABELS_VI[kind] || kindPretty;

            out.push({
                source: 'harper',
                tier,
                kind,
                kindPretty,
                labelVi,
                start,
                end,
                problemText,
                message: rawMsg,
                messageVi: `${labelVi}: ${rawMsg}`,
                fixOptions
            });
        } finally {
            sp?.free?.();
            lint?.free?.();
        }
    }
    return out;
}

export async function preload() {
    await ensureLinter();
    return true;
}

export async function dispose() {
    if (linterInstance && typeof linterInstance.dispose === 'function') {
        await linterInstance.dispose();
    }
    linterInstance = null;
    initPromise = null;
}

export default {
    lintText,
    preload,
    dispose
};
