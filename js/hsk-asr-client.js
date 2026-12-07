(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  if (root && typeof root === 'object') {
    root.HskAsrClient = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const TARGET_SR = 16000;
  let workerInstance = null;
  let loadedModel = false;
  let nextId = 1;
  const pending = new Map();

  function rejectAll(err) {
    for (const [id, entry] of pending.entries()) {
      pending.delete(id);
      entry.reject(err);
    }
  }

  function getWorker() {
    if (workerInstance) return workerInstance;
    if (typeof Worker !== 'function') {
      throw new Error('Web Worker unsupported');
    }
    const w = new Worker('/js/vendor/transformers/hsk-asr-worker.mjs?v=20261207_v2', { type: 'module' });
    w.onmessage = (ev) => {
      const msg = (ev && ev.data) ? ev.data : {};
      if (typeof msg.loaded === 'boolean') loadedModel = msg.loaded;
      const entry = pending.get(msg.id);
      if (!entry) return;
      if (msg.type === 'progress') {
        if (typeof entry.onProgress === 'function' && typeof msg.progress === 'number') {
          entry.onProgress(msg.progress, msg.file || '');
        }
        return;
      }
      pending.delete(msg.id);
      if (msg.type === 'error') {
        entry.reject(new Error(msg.error || 'HSK ASR worker error'));
      } else {
        entry.resolve(msg.result);
      }
    };
    const onFatal = (err) => {
      loadedModel = false;
      if (workerInstance === w) workerInstance = null;
      rejectAll(err instanceof Error ? err : new Error((err && err.message) || 'HSK ASR worker crashed'));
      try { w.terminate(); } catch (_) {}
    };
    w.onerror = onFatal;
    w.onmessageerror = onFatal;
    workerInstance = w;
    return workerInstance;
  }

  function callWorker(payload, onProgress) {
    return new Promise((resolve, reject) => {
      let w;
      try {
        w = getWorker();
      } catch (err) {
        reject(err);
        return;
      }
      const id = nextId++;
      pending.set(id, { resolve, reject, onProgress });
      w.postMessage({ id, ...payload });
    });
  }

  async function bufferToFloat32_16k(decoded) {
    const OfflineCtx = (typeof window !== 'undefined') && (window.OfflineAudioContext || window.webkitOfflineAudioContext);
    if (!OfflineCtx) throw new Error('Web Audio resampling unsupported');
    const targetLen = Math.max(1, Math.ceil(decoded.duration * TARGET_SR));
    const offline = new OfflineCtx(1, targetLen, TARGET_SR);
    const src = offline.createBufferSource();
    src.buffer = decoded;
    src.connect(offline.destination);
    src.start(0);
    const rendered = await offline.startRendering();
    return new Float32Array(rendered.getChannelData(0));
  }

  async function blobToFloat32_16k(blob) {
    if (!blob || typeof blob.arrayBuffer !== 'function') {
      throw new Error('Invalid audio blob');
    }
    const AudioCtx = (typeof window !== 'undefined') && (window.AudioContext || window.webkitAudioContext);
    if (!AudioCtx) {
      throw new Error('Web Audio resampling unsupported');
    }
    const ctx = new AudioCtx();
    try {
      const buf = await blob.arrayBuffer();
      const decoded = await ctx.decodeAudioData(buf);
      return await bufferToFloat32_16k(decoded);
    } finally {
      try { ctx.close(); } catch (_) {}
    }
  }

  async function preload(onProgress) {
    await callWorker({ type: 'preload' }, onProgress);
    return true;
  }

  async function transcribeBlob(blob, opts = {}) {
    const audioData = opts.audioBuffer
      ? await bufferToFloat32_16k(opts.audioBuffer)
      : await blobToFloat32_16k(blob);
    const res = await callWorker({
      type: 'transcribe',
      audioData,
      language: opts.language || 'chinese'
    }, opts.onProgress);
    return {
      text: (res && res.text) ? String(res.text).trim() : '',
      model: (res && res.model) || 'Xenova/whisper-tiny',
      engine: 'whisper-tiny'
    };
  }

  function isModelLoaded() {
    return loadedModel;
  }

  function dispose() {
    if (workerInstance) {
      try { workerInstance.terminate(); } catch (_) {}
      workerInstance = null;
    }
    loadedModel = false;
    rejectAll(new Error('HSK ASR worker disposed'));
  }

  return {
    isModelLoaded,
    preload,
    blobToFloat32_16k,
    transcribeBlob,
    dispose
  };
});
