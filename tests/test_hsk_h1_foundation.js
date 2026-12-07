'use strict';

const assert = require('assert');
const fs = require('fs');
const http = require('http');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const HSK_DIR = path.join(ROOT, 'data', 'hsk');
const HskSegmenter = require(path.join(ROOT, 'js', 'hsk-segmenter.js'));
const { createStaticServer } = require(path.join(ROOT, 'lib', 'static-server.js'));
const { createHskMediaService } = require(path.join(ROOT, 'lib', 'hsk-media-service.js'));

function readJson(rel) {
  const fp = path.join(HSK_DIR, rel);
  assert.ok(fs.existsSync(fp), `Missing compiled artifact: ${rel}`);
  return JSON.parse(fs.readFileSync(fp, 'utf8'));
}

function httpGet(port, urlPath) {
  return new Promise((resolve, reject) => {
    http.get({ host: '127.0.0.1', port, path: urlPath }, res => {
      const chunks = [];
      res.on('data', c => chunks.push(c));
      res.on('end', () => resolve({
        status: res.statusCode,
        headers: res.headers,
        body: Buffer.concat(chunks)
      }));
    }).on('error', reject);
  });
}

async function run() {
  const meta = readJson('meta.json');
  assert.strictEqual(meta.vocabTotal, 11092, `Expected 11092 HSK 3.0 terms, got ${meta.vocabTotal}`);
  assert.strictEqual(meta.charsTotal, 3000, `Expected 3000 HSK 3.0 chars, got ${meta.charsTotal}`);
  assert.strictEqual(meta.grammarPoints, 573, `Expected 573 grammar points, got ${meta.grammarPoints}`);
  assert.ok(meta.hsk0Syllables >= 400, `Expected >=400 HSK0 syllables, got ${meta.hsk0Syllables}`);
  assert.strictEqual(meta.charsWithStrokeData, 3000, `Expected all 3000 HSK chars with stroke data, got ${meta.charsWithStrokeData}`);
  assert.ok(meta.vocabCoverage.hanViet >= 10500, `Low Han-Viet coverage: ${meta.vocabCoverage.hanViet}`);
  assert.ok(meta.vocabCoverage.vietnameseGloss >= 11000, `Low Vietnamese gloss coverage: ${meta.vocabCoverage.vietnameseGloss}`);
  assert.ok(meta.vocabCoverage.nativeAudio >= 7000, `Low native audio coverage: ${meta.vocabCoverage.nativeAudio}`);
  assert.ok(meta.totalCompiledMb < 20, `Compiled data/hsk larger than expected: ${meta.totalCompiledMb} MB`);

  const h1 = readJson('vocab_h1.json');
  assert.strictEqual(h1.length, 500, `Expected 500 HSK 3.0 Level 1 words, got ${h1.length}`);
  const loveWord = h1.find(w => w.s === '爱');
  assert.ok(loveWord, 'Missing core word 爱 in HSK1');
  assert.strictEqual(loveWord.hv, 'ái', `Expected Han-Viet ái for 爱, got ${loveWord.hv}`);
  assert.ok(loveWord.vi && loveWord.vi.length > 0, 'Missing Vietnamese gloss for 爱');
  assert.ok(loveWord.audio && loveWord.audio.endsWith('.mp3'), `Missing audio for 爱: ${loveWord.audio}`);

  const strokesH1 = readJson('strokes_h1.json');
  assert.ok(strokesH1['爱'] && strokesH1['爱'].strokes.length === strokesH1['爱'].medians.length, 'Invalid stroke bundle for 爱');
  assert.ok(strokesH1['我'] && strokesH1['我'].strokes.length === 7, 'Expected 7 strokes for 我');

  const hsk0 = readJson('hsk0_pinyin.json');
  assert.ok(hsk0.syllables.ma && hsk0.syllables.ma.includes('ma1.mp3'), 'Missing ma1.mp3 in hsk0_pinyin');

  const dict = readJson('dict_zh_vi.json');
  const seg = HskSegmenter.createFromDictionary(dict);
  const tokens = seg.segment('我明天去北京学习汉语。');
  const hanziTexts = tokens.filter(t => t.isHanzi).map(t => t.text);
  assert.deepStrictEqual(hanziTexts, ['我', '明天', '去', '北京', '学习', '汉语'], `Unexpected segmentation: ${JSON.stringify(hanziTexts)}`);
  assert.strictEqual(tokens[0].hv, 'ngã');
  assert.ok(tokens.find(t => t.text === '学习').hv === 'học tập', 'Expected Học Tập for 学习');

  // Verify static JSON access, traversal blocking, and native MP3 streaming endpoints
  const staticServer = createStaticServer({ publicDir: ROOT });
  const hskMedia = createHskMediaService({ dataDir: path.join(ROOT, 'data'), getCorsHeaders: staticServer.getCorsHeaders });
  const srv = http.createServer((req, res) => {
    const u = new URL(req.url, 'http://localhost');
    const reqPath = decodeURIComponent(u.pathname);
    if (hskMedia.handleHskMediaRequest(req, res, reqPath)) return;
    staticServer.serveStatic(req, res, reqPath);
  });

  await new Promise(resolve => srv.listen(0, '127.0.0.1', resolve));
  const port = srv.address().port;
  try {
    const rMeta = await httpGet(port, '/data/hsk/meta.json');
    assert.strictEqual(rMeta.status, 200);
    assert.strictEqual(JSON.parse(rMeta.body.toString('utf8')).vocabTotal, 11092);

    const rTraversal = await httpGet(port, '/data/hsk/nested/evil.json');
    assert.strictEqual(rTraversal.status, 404);

    const rRaw = await httpGet(port, '/data/hsk_raw/MANIFEST_VERIFIED.json');
    assert.strictEqual(rRaw.status, 404, 'data/hsk_raw must NEVER be publicly exposed');

    const rPinyin = await httpGet(port, '/api/hsk/audio/pinyin/ma1.mp3');
    assert.strictEqual(rPinyin.status, 200);
    assert.strictEqual(rPinyin.headers['content-type'], 'audio/mpeg');
    assert.ok(rPinyin.body.length > 1000, 'Empty ma1.mp3');

    const rWord = await httpGet(port, '/api/hsk/audio/word/' + encodeURIComponent(loveWord.audio));
    assert.strictEqual(rWord.status, 200);
    assert.strictEqual(rWord.headers['content-type'], 'audio/mpeg');
    assert.ok(rWord.body.length > 1000, 'Empty word MP3');

    const rBadAudio = await httpGet(port, '/api/hsk/audio/pinyin/../../secret.mp3');
    assert.ok(rBadAudio.status === 400 || rBadAudio.status === 404, `Expected reject for bad path, got ${rBadAudio.status}`);
  } finally {
    await new Promise(resolve => srv.close(resolve));
  }

  console.log('HSK_H1_FOUNDATION_PASS', JSON.stringify({
    vocabTotal: meta.vocabTotal,
    charsTotal: meta.charsTotal,
    charsWithStrokeData: meta.charsWithStrokeData,
    grammarPoints: meta.grammarPoints,
    dictionaryEntries: meta.dictionaryEntries,
    vocabCoverage: meta.vocabCoverage,
    totalCompiledMb: meta.totalCompiledMb
  }));
}

run().catch(err => {
  console.error('HSK_H1_FAIL:', err);
  process.exit(1);
});
