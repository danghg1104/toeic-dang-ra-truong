// Dedicated Web Worker client for Transformers.js ONNX semantic alignment (0% UI block, 0% API)
let workerInstance = null;
let loadedModel = false;
let nextRequestId = 1;
const pendingRequests = new Map();

function rejectAllPending(err) {
    for (const [id, entry] of pendingRequests.entries()) {
        pendingRequests.delete(id);
        entry.reject(err);
    }
}

function getWorker() {
    if (workerInstance) return workerInstance;
    if (typeof Worker !== 'function') {
        throw new Error('Web Worker unsupported in this environment');
    }
    const workerUrl = new URL('./semantic-worker.mjs?v=20261201_ielts_s6', import.meta.url).href;
    const worker = new Worker(workerUrl, { type: 'module' });
    worker.onmessage = (event) => {
        const msg = event && event.data ? event.data : {};
        if (typeof msg.loaded === 'boolean') loadedModel = msg.loaded;
        const entry = pendingRequests.get(msg.id);
        if (!entry) return;
        if (msg.type === 'progress') {
            if (typeof entry.onProgress === 'function' && typeof msg.progress === 'number') {
                entry.onProgress(msg.progress);
            }
            return;
        }
        pendingRequests.delete(msg.id);
        if (msg.type === 'error') {
            entry.reject(new Error(msg.error || 'Semantic worker error'));
        } else {
            entry.resolve(msg.result);
        }
    };
    const handleFatal = (err) => {
        loadedModel = false;
        if (workerInstance === worker) workerInstance = null;
        rejectAllPending(err instanceof Error ? err : new Error(err?.message || 'Semantic worker crashed'));
        try { worker.terminate(); } catch (e) {}
    };
    worker.onerror = handleFatal;
    worker.onmessageerror = handleFatal;
    workerInstance = worker;
    return workerInstance;
}

function callWorker(payload, onProgress) {
    return new Promise((resolve, reject) => {
        let worker;
        try {
            worker = getWorker();
        } catch (err) {
            reject(err);
            return;
        }
        const id = nextRequestId++;
        pendingRequests.set(id, { resolve, reject, onProgress });
        worker.postMessage({ id, ...payload });
    });
}

export function isModelLoaded() {
    return loadedModel;
}

export function isUsingWorker() {
    return typeof Worker === 'function';
}

export async function preload(onProgress) {
    await callWorker({ type: 'preload' }, onProgress);
    return true;
}

export async function analyzeTopicAlignment(promptText, essayText, paragraphs = [], onProgress) {
    const cleanPrompt = String(promptText || '').trim();
    const cleanEssay = String(essayText || '').trim();
    if (!cleanPrompt || !cleanEssay) {
        return {
            engine: 'Transformers.js ONNX Web Worker (all-MiniLM-L6-v2)',
            usedOnnx: true,
            usedWorker: true,
            overallScore: 0,
            paragraphScores: []
        };
    }
    return callWorker({
        type: 'analyze',
        promptText: cleanPrompt,
        essayText: cleanEssay,
        paragraphs: Array.isArray(paragraphs) ? paragraphs : []
    }, onProgress);
}

export function dispose() {
    if (workerInstance) {
        try { workerInstance.terminate(); } catch (e) {}
        workerInstance = null;
    }
    loadedModel = false;
    rejectAllPending(new Error('Semantic worker disposed'));
}

export default {
    isModelLoaded,
    isUsingWorker,
    preload,
    analyzeTopicAlignment,
    dispose
};
