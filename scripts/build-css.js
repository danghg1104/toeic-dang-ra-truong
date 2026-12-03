const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const { execFileSync } = require('child_process');
const esbuild = require('esbuild');

const ROOT = path.resolve(__dirname, '..');
const INPUT_CSS = path.join(ROOT, 'css', 'tailwind.input.css');
const STATIC_CSS = path.join(ROOT, 'css', 'tailwind.static.css');
const BUNDLE_CSS = path.join(ROOT, 'css', 'app.bundle.css');
const CUSTOM_ANCHOR = '/* === css/celestial-artisan-theme.css === */';
const HEADER_TAG = '/* === css/tailwind.static.css === */\n';

function buildTailwindAndBundle() {
  const existingBundle = fs.readFileSync(BUNDLE_CSS, 'utf8');
  const anchorIdx = existingBundle.indexOf(CUSTOM_ANCHOR);
  if (anchorIdx === -1) {
    throw new Error(`Anchor "${CUSTOM_ANCHOR}" not found in css/app.bundle.css — aborting to avoid clobbering custom CSS.`);
  }
  const customTail = existingBundle.slice(anchorIdx);

  const localCli = path.join(ROOT, 'node_modules', 'tailwindcss', 'lib', 'cli.js');
  if (!fs.existsSync(localCli)) {
    throw new Error('Local tailwindcss CLI not found. Run npm install first.');
  }

  execFileSync(
    process.execPath,
    [localCli, '-i', INPUT_CSS, '-o', STATIC_CSS, '--minify'],
    { cwd: ROOT, stdio: 'inherit' }
  );

  const freshTw = fs.readFileSync(STATIC_CSS, 'utf8').trim();
  const nextBundle = `${HEADER_TAG}${freshTw}\n\n${customTail}`;
  fs.writeFileSync(BUNDLE_CSS, nextBundle, 'utf8');

  const bundleCssMin = path.join(ROOT, 'css', 'app.bundle.min.css');
  const minBundleCss = esbuild.transformSync(nextBundle, {
    loader: 'css',
    minify: true,
    charset: 'utf8'
  }).code;
  fs.writeFileSync(bundleCssMin, minBundleCss, 'utf8');

  const inlineThemeSrc = path.join(ROOT, 'css', 'index-inline-theme.css');
  const inlineThemeMin = path.join(ROOT, 'css', 'index-inline-theme.min.css');
  if (fs.existsSync(inlineThemeSrc)) {
    const minCss = esbuild.transformSync(fs.readFileSync(inlineThemeSrc, 'utf8'), {
      loader: 'css',
      minify: true,
      charset: 'utf8'
    }).code;
    fs.writeFileSync(inlineThemeMin, minCss, 'utf8');
  }

  const cssTargets = [
    BUNDLE_CSS,
    bundleCssMin,
    path.join(ROOT, 'css', 'vn-portfolio-3d.css'),
    path.join(ROOT, 'css', 'fonts-icons.local.css'),
    inlineThemeSrc,
    inlineThemeMin
  ];
  const partialsDir = path.join(ROOT, 'partials');
  if (fs.existsSync(partialsDir)) {
    for (const name of fs.readdirSync(partialsDir)) {
      if (name.endsWith('.html')) cssTargets.push(path.join(partialsDir, name));
    }
  }
  for (const targetPath of cssTargets) {
    if (!fs.existsSync(targetPath)) continue;
    const raw = fs.readFileSync(targetPath);
    if (raw.length <= 512) continue;
    const br = zlib.brotliCompressSync(raw, {
      params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 9 }
    });
    fs.writeFileSync(`${targetPath}.br`, br);
  }

  console.log(
    `[build:css] OK — tailwind.static.css: ${(freshTw.length / 1024).toFixed(1)} KB | app.bundle.css: ${(nextBundle.length / 1024).toFixed(1)} KB (+ .br sidecars)`
  );
}

buildTailwindAndBundle();
