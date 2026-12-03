const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const assert = require('assert');
const { verifyJsBundles } = require('./build-js');

const ROOT = path.resolve(__dirname, '..');

function collectJsFiles(relDir) {
  const dir = path.join(ROOT, relDir);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter(f => f.endsWith('.js'))
    .map(f => path.join(relDir, f));
}

function checkSyntaxFile(abs) {
  try {
    execFileSync(process.execPath, ['-c', abs], { cwd: ROOT, stdio: 'pipe' });
  } catch (err) {
    const stderr = String(err.stderr || err.message || '');
    if (stderr.includes('Cannot use import statement outside a module') || stderr.includes("Unexpected token 'export'")) {
      const src = fs.readFileSync(abs, 'utf8');
      execFileSync(process.execPath, ['--input-type=module', '-c'], { cwd: ROOT, input: src, stdio: 'pipe' });
      return;
    }
    throw err;
  }
}

function step1SyntaxCheck() {
  const targets = [
    'server.js',
    'sw.js',
    'tailwind.config.js',
    path.join('scripts', 'build-css.js'),
    path.join('scripts', 'build-js.js'),
    path.join('scripts', 'copy-assets.js'),
    path.join('scripts', 'run-tests.js'),
    path.join('js', 'vendor', 'harper', 'harper-worker-adapter.mjs'),
    path.join('js', 'vendor', 'transformers', 'semantic-worker-adapter.mjs'),
    path.join('js', 'vendor', 'transformers', 'semantic-worker.mjs'),
    ...collectJsFiles('lib'),
    ...collectJsFiles('js'),
    ...collectJsFiles(path.join('js', 'dist'))
  ];
  let checked = 0;
  for (const rel of targets) {
    const abs = path.join(ROOT, rel);
    if (!fs.existsSync(abs)) continue;
    checkSyntaxFile(abs);
    checked++;
  }
  console.log(`[1/4 syntax] Checked ${checked} JS files OK`);
}

function step2JsonDataIntegrity() {
  const skipRuntime = new Set(['sessions_database.json', 'study_sync_store.json', 'users_database.json']);
  const dirs = ['data', 'a1-cram'];
  let parsedCount = 0;
  for (const d of dirs) {
    const absDir = path.join(ROOT, d);
    if (!fs.existsSync(absDir)) continue;
    for (const f of fs.readdirSync(absDir)) {
      if (!f.endsWith('.json') || f.startsWith('.') || skipRuntime.has(f)) continue;
      const raw = fs.readFileSync(path.join(absDir, f), 'utf8');
      JSON.parse(raw);
      parsedCount++;
    }
  }
  const academic = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'cefr_academic_packs.json'), 'utf8'));
  assert((academic.C1 || []).length >= 15 && (academic.C2 || []).length >= 15, 'cefr_academic_packs C1/C2 >= 15 each');
  const { validateThptBank } = require('./validate-thpt-bank');
  const thptSummary = validateThptBank();
  console.log(`[2/4 json] Validated ${parsedCount} JSON datasets + THPT bank (${thptSummary.totalExams} exams / ${thptSummary.totalQuestions} Qs / ${thptSummary.killerVocabCount} vocab) OK`);
}

function step3CssSyncIntegrity() {
  const tw = fs.readFileSync(path.join(ROOT, 'css', 'tailwind.static.css'), 'utf8').trim();
  const bundle = fs.readFileSync(path.join(ROOT, 'css', 'app.bundle.css'), 'utf8');
  assert(tw.length > 50000, 'tailwind.static.css must not be empty');
  assert(bundle.includes(tw), 'app.bundle.css is out of sync with tailwind.static.css — run npm run build:css');
  assert(bundle.includes('/* === css/celestial-artisan-theme.css === */'), 'Custom theme block intact in app.bundle.css');
  assert(bundle.includes('.sww-rp-stage'), 'Roleplay styles present in app.bundle.css');
  assert(bundle.includes('#view-noi-viet'), 'Speaking/Writing dark mode rules present in app.bundle.css');
  console.log(`[3/4 css] Bundle sync verified (${(tw.length / 1024).toFixed(1)} KB static / ${(bundle.length / 1024).toFixed(1)} KB bundle)`);
}

function step3bJsBundleSync() {
  const verified = verifyJsBundles();
  console.log(`[3/4 js] ${verified.length} bundles & index.html/sw.js hashes verified OK`);
}

function step4RegressionSuites() {
  const suites = [
    path.join(ROOT, 'tests', 'regression-cefr-suite.test.js'),
    path.join(ROOT, 'tests', 'ielts-calibration-20.test.js')
  ];
  for (const suite of suites) {
    execFileSync(process.execPath, [suite], { cwd: ROOT, stdio: 'inherit' });
  }
  console.log('[4/4 suite] Regression & 30-essay IELTS calibration suites passed OK');
}

function main() {
  const t0 = Date.now();
  step1SyntaxCheck();
  step2JsonDataIntegrity();
  step3CssSyncIntegrity();
  step3bJsBundleSync();
  step4RegressionSuites();
  console.log(`\nALL TESTS PASSED in ${((Date.now() - t0) / 1000).toFixed(2)}s`);
}

main();
