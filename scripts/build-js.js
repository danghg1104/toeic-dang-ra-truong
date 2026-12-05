const fs = require('fs');
const path = require('path');
const vm = require('vm');
const crypto = require('crypto');
const zlib = require('zlib');
const esbuild = require('esbuild');

const ROOT = path.resolve(__dirname, '..');
const INDEX_PATH = path.join(ROOT, 'index.html');
const SW_PATH = path.join(ROOT, 'sw.js');

const BUNDLES = [
  {
    name: 'grammar',
    out: 'js/dist/grammar.bundle.js',
    files: [
      'js/grammar-theory-data.js',
      'js/grammar-quiz-data.js',
      'js/grammar-a1-a2-expansion.js',
      'js/grammar-b1-b2-expansion.js',
      'js/grammar-c1-c2-expansion.js',
      'js/grammar-database.js',
      'js/grammar-mlh-pedagogy.js',
      'js/grammar-ch1a-nouns-pronouns.js',
      'js/grammar-ch1b-adj-adv-articles.js',
      'js/grammar-ch1c-verbs-modals-inf-ger.js',
      'js/grammar-ch1d-phrasal-prep-conj.js',
      'js/grammar-ch2-tenses-sequence.js',
      'js/grammar-ch3a-rel-noun-clauses.js',
      'js/grammar-ch3b-adverbial-wish-asif.js',
      'js/grammar-ch4-ch8-sentences-sv.js',
      'js/grammar-ch5-ch6-conditionals-reported.js',
      'js/grammar-ch7-ch9-passive-words-appendix.js',
      'js/grammar-module.js'
    ]
  },
  {
    name: 'vocab-dict',
    out: 'js/dist/vocab-dict.bundle.js',
    files: [
      'js/vocabulary-module.js',
      'js/vocab-instant-studio.js',
      'js/vocab-decks-data.js',
      'js/vocab-a1-bank.js',
      'js/vocab-a2-bank.js',
      'js/vocab-b1-bank.js',
      'js/dictionary-data.js',
      'js/dictionary-preprocess.js',
      'js/ipa-helper.js',
      'js/dictionary-engine.js'
    ]
  },
  {
    name: 'listening-roadmap',
    out: 'js/dist/listening-roadmap.bundle.js',
    files: [
      'js/toeic-traps-data.js',
      'js/toeic-diagnostic-workstation.js',
      'js/roadmap-and-traps.js',
      'js/toeic-audio-player.js',
      'js/listening-data-v2.js',
      'js/toeic-listening-workstation.js',
      'js/toeic-reading-workstation.js',
      'js/internal-dictation-workstation.js',
      'js/full-part-practice.js',
      'js/listening-dashboard.js',
      'js/listening-smart-review.js',
      'js/landing-mascot-engine.js',
      'js/cefr-audio-studio.js',
      'js/take-note-hybrid-editor.js',
      'js/vendor/canvas-confetti.min.js',
      'js/toeic-radar-chart.js',
      'js/toeic-adaptive-engine.js',
      'js/toeic-trap-heat-matrix.js',
      'js/authentic-document-templates.js',
      'js/toeic-listening-sync.js',
      'js/tinder-flashcards-3d.js',
      'js/one-page-cheat-sheet.js',
      'js/toeic-capsule-station.js',
      'js/ai-mistake-explainer.js'
    ]
  },
  {
    name: 'core-ui',
    out: 'js/dist/core-ui.bundle.js',
    files: [
      'js/scoped-storage.js',
      'js/audio-service.js',
      'js/universal-audio-engine.js',
      'js/floating-take-note.js',
      'js/auth-sync-manager.js',
      'js/study-focus-engine.js',
      'js/soi-may-companion.js',
      'js/ets-adaptive-scorer.js',
      'js/mobile-ergonomics-engine.js',
      'js/offline-audio-manager.js',
      'js/streak-reminder-engine.js',
      'js/editorial-theme-manager.js',
      'js/web-audio-micro-engine.js',
      'js/app-tour-guide.js',
      'js/fsrs-v5-engine.js',
      'js/rank-avatar-frames.js'
    ]
  },
  {
    name: 'app-shell',
    out: 'js/dist/app-shell.bundle.js',
    files: [
      'js/app-core.bundle.js',
      'js/core-takenote-engine.js',
      'js/core-exam-dashboard.js',
      'js/core-auth-engine.js',
      'js/core-dictionary-copy.js',
      'js/core-study-sync-pwa.js',
      'js/viet-proverbs-ui.js',
      'js/announcements-center.js',
      'js/viet-scholar-folio.js',
      'js/index-inline-widgets.js'
    ]
  }
];

function escapeRegex(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function compileBundle(bundle) {
  const parts = bundle.files.map((relPath) => {
    const absPath = path.join(ROOT, relPath);
    if (!fs.existsSync(absPath)) {
      throw new Error(`[build:js] Missing source file: ${relPath}`);
    }
    const content = fs.readFileSync(absPath, 'utf8');
    return `/* === ${relPath} === */\n${content}`;
  });
  const rawCode = parts.join('\n;\n') + '\n';
  new vm.Script(rawCode, { filename: bundle.out });
  const mapName = `${path.basename(bundle.out)}.map`;
  const minRes = esbuild.transformSync(rawCode, {
    loader: 'js',
    minify: true,
    sourcemap: 'external',
    sourcefile: path.basename(bundle.out),
    logLevel: 'error',
    charset: 'utf8'
  });
  const code = `${minRes.code.trimEnd()}\n//# sourceMappingURL=${mapName}\n`;
  const map = minRes.map;
  const hash = crypto.createHash('sha256').update(code).digest('hex').slice(0, 10);
  return { code, map, hash };
}

function syncBundleUrl(sourceText, outRelPath, hash, label) {
  const urlPath = `/${outRelPath.replace(/\\/g, '/')}`;
  const rx = new RegExp(`${escapeRegex(urlPath)}(?:\\?v=[^"'\\s]+)?`, 'g');
  if (!rx.test(sourceText)) {
    throw new Error(`[build:js] "${urlPath}" not found in ${label} — update ${label} to reference ${urlPath}`);
  }
  return sourceText.replace(rx, `${urlPath}?v=${hash}`);
}

function syncPartialsBrotli(verifyOnly = false) {
  const partialsDir = path.join(ROOT, 'partials');
  if (!fs.existsSync(partialsDir)) return 0;
  let count = 0;
  for (const file of fs.readdirSync(partialsDir)) {
    if (!file.endsWith('.html')) continue;
    const htmlAbs = path.join(partialsDir, file);
    const brAbs = `${htmlAbs}.br`;
    const raw = fs.readFileSync(htmlAbs);
    if (verifyOnly) {
      if (!fs.existsSync(brAbs)) continue;
      const dec = zlib.brotliDecompressSync(fs.readFileSync(brAbs));
      if (!raw.equals(dec)) {
        throw new Error(`[build:js --check] partials/${file}.br is out of sync with partials/${file} — run npm run build:js`);
      }
      count++;
      continue;
    }
    let needsWrite = !fs.existsSync(brAbs);
    if (!needsWrite) {
      try {
        const dec = zlib.brotliDecompressSync(fs.readFileSync(brAbs));
        if (!raw.equals(dec)) needsWrite = true;
      } catch (e) {
        needsWrite = true;
      }
    }
    if (needsWrite) {
      const compressed = zlib.brotliCompressSync(raw, {
        params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 11 }
      });
      fs.writeFileSync(brAbs, compressed);
    }
    count++;
  }
  return count;
}

function buildJsBundles() {
  const distDir = path.join(ROOT, 'js', 'dist');
  fs.mkdirSync(distDir, { recursive: true });

  let indexHtml = fs.readFileSync(INDEX_PATH, 'utf8');
  let swSrc = fs.readFileSync(SW_PATH, 'utf8');
  const results = [];

  for (const bundle of BUNDLES) {
    const { code, map, hash } = compileBundle(bundle);
    const outAbs = path.join(ROOT, bundle.out);
    const mapAbs = `${outAbs}.map`;
    fs.writeFileSync(outAbs, code, 'utf8');
    fs.writeFileSync(mapAbs, map, 'utf8');
    fs.writeFileSync(`${outAbs}.br`, zlib.brotliCompressSync(Buffer.from(code, 'utf8'), {
      params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 9 }
    }));
    fs.writeFileSync(`${mapAbs}.br`, zlib.brotliCompressSync(Buffer.from(map, 'utf8'), {
      params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 9 }
    }));
    indexHtml = syncBundleUrl(indexHtml, bundle.out, hash, 'index.html');
    swSrc = syncBundleUrl(swSrc, bundle.out, hash, 'sw.js');
    results.push({
      name: bundle.name,
      out: bundle.out,
      fileCount: bundle.files.length,
      kb: Number((Buffer.byteLength(code, 'utf8') / 1024).toFixed(1)),
      hash
    });
  }

  fs.writeFileSync(INDEX_PATH, indexHtml, 'utf8');
  fs.writeFileSync(SW_PATH, swSrc, 'utf8');
  syncPartialsBrotli(false);

  const summary = results.map(r => `${r.name}(${r.fileCount}f/${r.kb}KB#${r.hash})`).join(', ');
  console.log(`[build:js] OK — ${results.length} bundles: ${summary}`);
  return results;
}

function verifyJsBundles() {
  const indexHtml = fs.readFileSync(INDEX_PATH, 'utf8');
  const swSrc = fs.readFileSync(SW_PATH, 'utf8');
  const results = [];

  for (const bundle of BUNDLES) {
    const { code, map, hash } = compileBundle(bundle);
    const outAbs = path.join(ROOT, bundle.out);
    if (!fs.existsSync(outAbs)) {
      throw new Error(`[build:js --check] Missing built bundle: ${bundle.out} — run npm run build:js`);
    }
    const existing = fs.readFileSync(outAbs, 'utf8');
    if (existing !== code) {
      throw new Error(`[build:js --check] ${bundle.out} is out of sync with source files — run npm run build:js`);
    }
    const mapAbs = `${outAbs}.map`;
    if (!fs.existsSync(mapAbs) || fs.readFileSync(mapAbs, 'utf8') !== map) {
      throw new Error(`[build:js --check] Missing or stale source map: ${bundle.out}.map — run npm run build:js`);
    }
    const brAbs = `${outAbs}.br`;
    if (!fs.existsSync(brAbs)) {
      throw new Error(`[build:js --check] Missing pre-compressed bundle: ${bundle.out}.br — run npm run build:js`);
    }
    const outStat = fs.statSync(outAbs);
    const brStat = fs.statSync(brAbs);
    if (brStat.mtimeMs < outStat.mtimeMs - 50) {
      throw new Error(`[build:js --check] ${bundle.out}.br is older than ${bundle.out} — run npm run build:js`);
    }
    const expectedEntry = `/${bundle.out.replace(/\\/g, '/')}?v=${hash}`;
    if (!indexHtml.includes(expectedEntry)) {
      throw new Error(`[build:js --check] index.html missing "${expectedEntry}" — run npm run build:js`);
    }
    if (!swSrc.includes(expectedEntry)) {
      throw new Error(`[build:js --check] sw.js missing "${expectedEntry}" — run npm run build:js`);
    }
    results.push({
      name: bundle.name,
      out: bundle.out,
      fileCount: bundle.files.length,
      kb: Number((Buffer.byteLength(code, 'utf8') / 1024).toFixed(1)),
      hash
    });
  }

  syncPartialsBrotli(true);
  return results;
}

if (require.main === module) {
  if (process.argv.includes('--check')) {
    const verified = verifyJsBundles();
    console.log(`[build:js --check] Verified ${verified.length} bundles & index.html/sw.js hashes OK`);
  } else {
    buildJsBundles();
  }
}

module.exports = { BUNDLES, buildJsBundles, verifyJsBundles };
