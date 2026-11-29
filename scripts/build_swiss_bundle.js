const fs = require('fs');
const path = require('path');

const root = process.cwd();
const bundleParts = [
    'css/tailwind.static.css',
    'css/celestial-artisan-theme.css',
    'css/motion-effects.css',
    'css/take-note-hybrid.css',
    'css/swiss-atelier-theme.css'
];

const combinedCss = bundleParts
    .map((rel) => {
        const p = path.join(root, rel);
        return fs.existsSync(p) ? `/* === ${rel} === */\n` + fs.readFileSync(p, 'utf8') : '';
    })
    .join('\n\n');

fs.writeFileSync(path.join(root, 'css/app.bundle.css'), combinedCss, 'utf8');
console.log('Built css/app.bundle.css:', (combinedCss.length / 1024).toFixed(1) + ' KB');

fs.mkdirSync(path.join(root, 'www/css'), { recursive: true });
fs.copyFileSync(path.join(root, 'index.html'), path.join(root, 'www/index.html'));
fs.copyFileSync(path.join(root, 'css/app.bundle.css'), path.join(root, 'www/css/app.bundle.css'));
fs.copyFileSync(path.join(root, 'css/swiss-atelier-theme.css'), path.join(root, 'www/css/swiss-atelier-theme.css'));
console.log('Synced index.html and CSS bundles to www/');
