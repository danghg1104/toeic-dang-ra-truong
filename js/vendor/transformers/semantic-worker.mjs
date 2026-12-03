import { env, pipeline } from './transformers.web.min.js';

env.allowRemoteModels = true;
env.allowLocalModels = false;
env.useBrowserCache = true;

const MODEL_ID = 'Xenova/all-MiniLM-L6-v2';

let extractorPromise = null;
let loadedModel = false;

function cosineNormalized(a, b) {
    const len = Math.min(a.length, b.length);
    let dot = 0;
    for (let i = 0; i < len; i++) {
        dot += a[i] * b[i];
    }
    return Math.max(0, Math.min(1, dot));
}

async function getExtractor(onProgress) {
    if (extractorPromise) return extractorPromise;
    const progress_callback = (info) => {
        if (typeof onProgress === 'function' && info && typeof info.progress === 'number') {
            onProgress(Math.round(info.progress));
        }
    };
    extractorPromise = pipeline('feature-extraction', MODEL_ID, {
        dtype: 'q8',
        progress_callback
    }).catch(() => pipeline('feature-extraction', MODEL_ID, { progress_callback }))
        .then(ext => {
            loadedModel = true;
            return ext;
        })
        .catch(err => {
            extractorPromise = null;
            loadedModel = false;
            throw err;
        });
    return extractorPromise;
}

async function analyzeInWorker(promptText, essayText, paragraphs = [], onProgress) {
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

    const extractor = await getExtractor(onProgress);
    const inputs = [cleanPrompt, cleanEssay];
    const cleanParas = (Array.isArray(paragraphs) ? paragraphs : [])
        .map(p => String(p || '').trim())
        .filter(p => p.length >= 20)
        .slice(0, 6);
    cleanParas.forEach(p => inputs.push(p));

    const output = await extractor(inputs, { pooling: 'mean', normalize: true });
    const dim = Number(output.dims && output.dims[output.dims.length - 1]) || 384;
    const data = output.data;

    const promptVec = data.subarray(0, dim);
    const essayVec = data.subarray(dim, dim * 2);
    const overallScore = Number(cosineNormalized(promptVec, essayVec).toFixed(3));

    const paragraphScores = cleanParas.map((p, idx) => {
        const offset = (idx + 2) * dim;
        const vec = data.subarray(offset, offset + dim);
        const score = Number(cosineNormalized(promptVec, vec).toFixed(3));
        return {
            index: idx + 1,
            preview: p.slice(0, 68) + (p.length > 68 ? '...' : ''),
            score,
            status: score >= 0.38 ? 'aligned' : score >= 0.25 ? 'partial' : 'off_topic'
        };
    });

    return {
        engine: 'Transformers.js ONNX Web Worker (all-MiniLM-L6-v2 · Cached Local)',
        usedOnnx: true,
        usedWorker: true,
        overallScore,
        paragraphScores
    };
}

self.onmessage = async (event) => {
    const msg = event && event.data ? event.data : {};
    const { id, type, promptText, essayText, paragraphs } = msg;
    try {
        if (type === 'preload') {
            await getExtractor((pct) => {
                self.postMessage({ id, type: 'progress', progress: pct });
            });
            self.postMessage({ id, type: 'result', loaded: loadedModel, result: { loaded: true } });
            return;
        }
        if (type === 'analyze') {
            const result = await analyzeInWorker(promptText, essayText, paragraphs, (pct) => {
                self.postMessage({ id, type: 'progress', progress: pct });
            });
            self.postMessage({ id, type: 'result', loaded: loadedModel, result });
        }
    } catch (err) {
        self.postMessage({
            id,
            type: 'error',
            loaded: loadedModel,
            error: err && err.message ? err.message : String(err || 'ONNX worker failure')
        });
    }
};
