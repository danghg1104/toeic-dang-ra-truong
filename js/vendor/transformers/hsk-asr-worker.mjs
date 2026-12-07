const MODEL_ID = 'Xenova/whisper-tiny';

let transcriberPromise = null;
let loadedModel = false;

function trimSilence(pcm, sampleRate = 16000) {
    if (!pcm || pcm.length < 1600) return pcm;
    const win = 320; // 20ms at 16kHz
    const thresh = 0.007;
    let start = 0;
    let end = pcm.length;
    for (let i = 0; i + win <= pcm.length; i += win) {
        let sum = 0;
        for (let k = 0; k < win; k++) sum += pcm[i + k] * pcm[i + k];
        if (Math.sqrt(sum / win) >= thresh) { start = i; break; }
    }
    for (let i = pcm.length - win; i >= start; i -= win) {
        let sum = 0;
        for (let k = 0; k < win; k++) sum += pcm[i + k] * pcm[i + k];
        if (Math.sqrt(sum / win) >= thresh) { end = i + win; break; }
    }
    const pad = Math.floor(sampleRate * 0.14);
    const s = Math.max(0, start - pad);
    const e = Math.min(pcm.length, end + pad);
    return (e - s >= 800) ? pcm.subarray(s, e) : pcm;
}

async function getTranscriber(onProgress) {
    if (transcriberPromise) return transcriberPromise;
    transcriberPromise = (async () => {
        const mod = await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.0.0');
        const { env, pipeline } = mod;
        env.allowRemoteModels = true;
        env.allowLocalModels = false;
        env.useBrowserCache = true;

        const progress_callback = (info) => {
            if (typeof onProgress === 'function' && info && typeof info.progress === 'number') {
                onProgress(Math.round(info.progress), info.file || '');
            }
        };
        try {
            const fn = await pipeline('automatic-speech-recognition', MODEL_ID, {
                dtype: 'q8',
                progress_callback
            });
            loadedModel = true;
            return fn;
        } catch (_) {
            const fn = await pipeline('automatic-speech-recognition', MODEL_ID, { progress_callback });
            loadedModel = true;
            return fn;
        }
    })().catch(err => {
        transcriberPromise = null;
        loadedModel = false;
        throw err;
    });
    return transcriberPromise;
}

self.onmessage = async (event) => {
    const msg = event && event.data ? event.data : {};
    const { id, type, audioData, language } = msg;
    const onProgress = (pct, file) => {
        self.postMessage({ id, type: 'progress', progress: pct, file });
    };
    try {
        if (type === 'preload') {
            await getTranscriber(onProgress);
            self.postMessage({ id, type: 'result', loaded: loadedModel, result: { ok: true, model: MODEL_ID } });
            return;
        }
        if (type === 'transcribe') {
            if (!audioData || !audioData.length) {
                self.postMessage({ id, type: 'result', loaded: loadedModel, result: { text: '', model: MODEL_ID } });
                return;
            }
            const transcriber = await getTranscriber(onProgress);
            const cleanAudio = trimSilence(audioData, 16000);
            const out = await transcriber(cleanAudio, {
                language: language || 'chinese',
                task: 'transcribe'
            });
            const text = String((out && out.text) || '').trim();
            self.postMessage({ id, type: 'result', loaded: loadedModel, result: { text, model: MODEL_ID } });
            return;
        }
        self.postMessage({ id, type: 'error', loaded: loadedModel, error: 'Unsupported ASR message type' });
    } catch (err) {
        self.postMessage({
            id,
            type: 'error',
            loaded: loadedModel,
            error: err && err.message ? err.message : String(err || 'ASR worker error')
        });
    }
};
