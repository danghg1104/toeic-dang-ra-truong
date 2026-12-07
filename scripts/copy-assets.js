const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const WWW_DIR = path.join(ROOT, 'www');
const ROOT_FILES = [
  'index.html',
  'manifest.json',
  'sw.js',
  'icon-192.png',
  'icon-512.png',
  'favicon.ico',
  'app.ico'
];
const ROOT_DIRS = ['js', 'css', 'assets', 'audio', 'data', 'partials'];

function shouldCopyAsset(srcPath, { includeWasm = false } = {}) {
  const rel = path.relative(ROOT, srcPath).replace(/\\/g, '/');
  if (!rel || rel.startsWith('..')) return false;
  if (
    rel.includes('ets2026_raw') ||
    rel.includes('hsk_raw') ||
    rel.includes('.media_cache') ||
    rel.includes('listening_neural_archive') ||
    rel.includes('sample_documents') ||
    rel === 'data/profiles' ||
    rel.startsWith('data/profiles/') ||
    rel === 'data/backups' ||
    rel.startsWith('data/backups/') ||
    rel.endsWith('.br') ||
    rel.endsWith('.map') ||
    rel.endsWith('.pdf') ||
    /(?:\.sqlite(?:-wal|-shm)?|\.db)$/i.test(rel) ||
    /(?:^|\/)(?:sessions_database|study_sync_store|users_database)\.json$/i.test(rel)
  ) {
    return false;
  }
  if (!includeWasm && rel === 'js/vendor/harper/harper_wasm_slim_bg.wasm') {
    return false;
  }
  return true;
}

function measureDirStats(dirPath) {
  let files = 0;
  let bytes = 0;
  if (!fs.existsSync(dirPath)) return { files, bytes };
  const stack = [dirPath];
  while (stack.length) {
    const cur = stack.pop();
    for (const entry of fs.readdirSync(cur, { withFileTypes: true })) {
      const full = path.join(cur, entry.name);
      if (entry.isDirectory()) stack.push(full);
      else if (entry.isFile()) {
        files++;
        bytes += fs.statSync(full).size;
      }
    }
  }
  return { files, bytes };
}

function copyAssets({ includeWasm = false } = {}) {
  fs.rmSync(WWW_DIR, { recursive: true, force: true });
  fs.mkdirSync(WWW_DIR, { recursive: true });

  for (const file of ROOT_FILES) {
    const src = path.join(ROOT, file);
    if (fs.existsSync(src)) fs.copyFileSync(src, path.join(WWW_DIR, file));
  }

  for (const dir of ROOT_DIRS) {
    const src = path.join(ROOT, dir);
    if (!fs.existsSync(src)) continue;
    fs.cpSync(src, path.join(WWW_DIR, dir), {
      recursive: true,
      filter: (s) => shouldCopyAsset(s, { includeWasm })
    });
  }

  const srcGrammar = fs.readdirSync(path.join(ROOT, 'js')).filter(f => f.startsWith('grammar-') && f.endsWith('.js'));
  const wwwGrammarDir = path.join(WWW_DIR, 'js');
  const missingGrammar = srcGrammar.filter(f => !fs.existsSync(path.join(wwwGrammarDir, f)));
  if (missingGrammar.length) {
    throw new Error(`[copy-assets] Missing grammar JS assets in www/js: ${missingGrammar.join(', ')}`);
  }

  const stats = measureDirStats(WWW_DIR);
  const mb = (stats.bytes / (1024 * 1024)).toFixed(2);
  console.log(
    `[copy-assets] Synced ${stats.files} files (${mb} MB, ${srcGrammar.length}/${srcGrammar.length} grammar-*.js verified) to www/ (harper_wasm_slim_bg.wasm: ${includeWasm ? 'included' : 'excluded ~19.4 MB'})`
  );
  return { ...stats, mb: Number(mb), includeWasm, grammarJsCount: srcGrammar.length };
}

if (require.main === module) {
  const includeWasm = process.argv.includes('--with-wasm') || process.env.INCLUDE_WASM === '1';
  copyAssets({ includeWasm });
}

module.exports = { shouldCopyAsset, copyAssets, measureDirStats };
