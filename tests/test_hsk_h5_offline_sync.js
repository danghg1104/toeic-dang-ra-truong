'use strict';

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { shouldCopyAsset, copyAssets } = require('../scripts/copy-assets');

const ROOT = path.resolve(__dirname, '..');

function testServiceWorkerConfig() {
  const swPath = path.join(ROOT, 'sw.js');
  const code = fs.readFileSync(swPath, 'utf8');
  const sandbox = {
    self: { addEventListener: () => {}, skipWaiting: () => {}, clients: { claim: () => {} } },
    caches: {},
    fetch: async () => ({})
  };
  vm.runInNewContext(`${code}\nthis.__EXPORT = { CACHE_NAME, ASSETS_TO_CACHE };`, sandbox);
  const { CACHE_NAME, ASSETS_TO_CACHE } = sandbox.__EXPORT;

  assert.strictEqual(CACHE_NAME, 'study-studio-cache-v145-hsk-h5', `Unexpected CACHE_NAME: ${CACHE_NAME}`);
  const expectedHskAssets = [
    '/js/hsk-segmenter.js?v=20261206_hsk_h4',
    '/js/hsk-stroke-studio.js?v=20261206_hsk_h4',
    '/js/hsk-vocab-grammar-studio.js?v=20261206_hsk_h3',
    '/js/hsk-exam-studio.js?v=20261206_hsk_h4',
    '/data/hsk/meta.json',
    '/data/hsk/hsk0_pinyin.json',
    '/data/hsk/exams_hsk.json'
  ];
  for (const asset of expectedHskAssets) {
    assert.ok(ASSETS_TO_CACHE.includes(asset), `sw.js ASSETS_TO_CACHE missing ${asset}`);
  }
  return { cacheName: CACHE_NAME, assetCount: ASSETS_TO_CACHE.length };
}

function testCopyAssetsExclusionAndSync() {
  assert.strictEqual(shouldCopyAsset(path.join(ROOT, 'data', 'hsk_raw')), false);
  assert.strictEqual(shouldCopyAsset(path.join(ROOT, 'data', 'hsk_raw', 'sample.mp3')), false);
  assert.strictEqual(shouldCopyAsset(path.join(ROOT, 'data', '.media_cache', 'clip.mp3')), false);
  assert.strictEqual(shouldCopyAsset(path.join(ROOT, 'data', 'hsk', 'meta.json')), true);
  assert.strictEqual(shouldCopyAsset(path.join(ROOT, 'data', 'hsk', 'strokes_3000.json')), true);
  assert.strictEqual(shouldCopyAsset(path.join(ROOT, 'js', 'hsk-exam-studio.js')), true);

  const stats = copyAssets({ includeWasm: false });
  assert.ok(stats.mb < 250, `www/ unexpectedly bloated (${stats.mb} MB >= 250 MB)`);

  const wwwDir = path.join(ROOT, 'www');
  assert.strictEqual(fs.existsSync(path.join(wwwDir, 'data', 'hsk_raw')), false, 'www/data/hsk_raw must NOT exist');
  assert.strictEqual(fs.existsSync(path.join(wwwDir, 'data', '.media_cache')), false, 'www/data/.media_cache must NOT exist');
  assert.strictEqual(fs.existsSync(path.join(wwwDir, 'data', 'hsk', 'meta.json')), true, 'Missing www/data/hsk/meta.json');
  assert.strictEqual(fs.existsSync(path.join(wwwDir, 'data', 'hsk', 'exams_hsk.json')), true, 'Missing www/data/hsk/exams_hsk.json');
  assert.strictEqual(fs.existsSync(path.join(wwwDir, 'js', 'hsk-exam-studio.js')), true, 'Missing www/js/hsk-exam-studio.js');
  return stats;
}

(function run() {
  const swInfo = testServiceWorkerConfig();
  const copyStats = testCopyAssetsExclusionAndSync();
  console.log('H5_OFFLINE_SYNC_PASS', JSON.stringify({ swInfo, copyStats }));
})();
