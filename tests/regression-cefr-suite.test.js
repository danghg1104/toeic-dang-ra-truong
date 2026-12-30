const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('assert');

const ROOT = path.resolve(__dirname, '..');

function loadInto(relPath, sandbox, wrapCode) {
  let code = fs.readFileSync(path.join(ROOT, relPath), 'utf8');
  if (wrapCode) code = wrapCode(code);
  vm.runInNewContext(code, sandbox);
}

function makeSandbox({ hasSpeechRec = true, isIOS = false } = {}) {
  const store = new Map();
  const localStorage = {
    getItem: k => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => { store.set(k, String(v)); },
    removeItem: k => { store.delete(k); },
    key: i => Array.from(store.keys())[i] ?? null,
    get length() { return store.size; }
  };
  const container = { innerHTML: '', scrollIntoView: () => {} };
  const sandbox = {
    console,
    Math,
    Date,
    JSON,
    Number,
    String,
    Array,
    Object,
    Set,
    Map,
    RegExp,
    Error,
    setTimeout,
    clearTimeout,
    setInterval,
    clearInterval,
    URL: { revokeObjectURL: () => {}, createObjectURL: () => 'blob:mock' },
    localStorage,
    navigator: {
      userAgent: isIOS ? 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5) AppleWebKit/605.1.15 Safari/604.1' : 'Mozilla/5.0 Chrome/126',
      mediaDevices: { getUserMedia: async () => ({ getTracks: () => [] }) }
    },
    MediaRecorder: function () {},
    document: {
      getElementById: id => (id === 'speakingWritingContainer' ? container : null),
      querySelectorAll: () => [],
      createElement: () => ({ style: {}, classList: { add: () => {}, remove: () => {} } })
    }
  };
  sandbox.window = sandbox;
  sandbox.self = sandbox;
  sandbox.addEventListener = () => {};
  if (hasSpeechRec) sandbox.SpeechRecognition = function () {};
  return { sandbox, store, container };
}

// 1. Modularized lib/cefr-media-service.js
{
  const { createCefrMediaService, isAllowedMediaHost, stripExternalBrands } = require(path.join(ROOT, 'lib', 'cefr-media-service.js'));
  assert.strictEqual(isAllowedMediaHost('https://media.elllo.org/audio/test.mp3'), true);
  assert.strictEqual(isAllowedMediaHost('https://evil.example.com/a.mp3'), false);
  assert(!stripExternalBrands('ELLLO #5 Travel').includes('ELLLO'));

  const svc = createCefrMediaService({ publicDir: ROOT, dataDir: path.join(ROOT, 'data') });
  const { levels } = svc.loadCefrPacks();
  const total = levels.A1.length + levels.A2.length + levels.B1.length + levels.B2.length + levels.C1.length + levels.C2.length;
  assert(levels.C1.length >= 15 && levels.C2.length >= 15, 'C1/C2 academic packs >= 15 each');
  assert(total >= 383, `Expected >= 383 total CEFR audio tracks, got ${total}`);

  let status = 0;
  let body = '';
  const mockRes = {
    writeHead(s) { status = s; },
    end(b) { body = String(b || ''); }
  };
  const handled = svc.handleCefrMediaRequest({ method: 'GET', url: '/api/cefr-packs?level=C1', headers: { host: 'localhost' } }, mockRes, '/api/cefr-packs');
  assert.strictEqual(handled, true);
  assert.strictEqual(status, 200);
  const parsed = JSON.parse(body);
  assert.strictEqual(parsed.success, true);
  assert(parsed.tracks.length >= 15);
}

// 2. Modularized js/cefr-audio-studio.js
{
  const { sandbox } = makeSandbox();
  loadInto('js/scoped-storage.js', sandbox);
  loadInto('js/cefr-audio-studio.js', sandbox);
  assert.strictEqual(typeof sandbox.openEllloModal, 'function');
  assert.strictEqual(typeof sandbox.closeEllloModal, 'function');
  assert.strictEqual(typeof sandbox.selectCefrAudioLevel, 'function');
  assert.strictEqual(typeof sandbox.speakText, 'function');
  assert.strictEqual(typeof sandbox.pauseAllOtherAudio, 'function');
  assert.strictEqual(typeof sandbox.syncOsAudioDock, 'function');
}

// 3. Lazy-load manifest check (> 1.7 MB deferred out of initial index.html)
{
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  assert(!/<script[^>]+src=["'][^"']*vocab-b2-bank\.js/i.test(html), 'vocab-b2-bank.js must be lazy-loaded');
  assert(!/<script[^>]+src=["'][^"']*vocab-c1-c2-bank\.js/i.test(html), 'vocab-c1-c2-bank.js must be lazy-loaded');
  assert(!/<script[^>]+src=["'][^"']*ets2026-data\.js/i.test(html), 'ets2026-data.js must be lazy-loaded');
  assert(/src=["']\/js\/dist\/app-shell\.bundle\.js/i.test(html), 'index.html loads app-shell.bundle.js (includes cefr-audio-studio.js)');
  assert(fs.readFileSync(path.join(ROOT, 'js', 'dist', 'app-shell.bundle.js.map'), 'utf8').includes('js/cefr-audio-studio.js'), 'app-shell.bundle.js source map includes cefr-audio-studio.js');
  assert(/src=["']\/js\/dist\/core-ui\.bundle\.js/i.test(html), 'index.html loads core-ui.bundle.js (includes scoped-storage.js)');
  assert(!/<script\b[^>]*src=["'][^"']*\/js\/dist\/grammar\.bundle\.js/i.test(html), 'Stage 30: grammar.bundle.js must NOT load synchronously at boot');
  assert(fs.readFileSync(path.join(ROOT, 'js', 'dist', 'core-ui.bundle.js.map'), 'utf8').includes('js/scoped-storage.js'), 'core-ui.bundle.js source map includes scoped-storage.js');

  const dockMatch = html.match(/<nav id="macosFloatingDock"[\s\S]*?<\/nav>/);
  assert(dockMatch, 'macosFloatingDock exists');
  const dockHtml = dockMatch[0];
  assert(!dockHtml.includes('data-tab="pvp-arena"'), 'pvp-arena removed from main dock');
  assert(!dockHtml.includes('mac-dock-live-badge'), 'LIVE badge removed from main dock');
  assert(!dockHtml.includes('data-tab="bay-de-thi"'), 'bay-de-thi moved off main dock');
  const thiThuMatch = html.match(/<section id="view-thi-thu"[^>]*data-partial="\/partials\/view-thi-thu\.html[^"]*"[^>]*>/);
  const thiThuPartialHtml = fs.readFileSync(path.join(ROOT, 'partials', 'view-thi-thu.html'), 'utf8');
  assert(thiThuMatch && thiThuPartialHtml.includes("switchTab('bay-de-thi')"), 'bay-de-thi accessible inside #view-thi-thu');

  assert(!/<script[^>]+src=["'][^"']*compromise\.js/i.test(html), 'compromise.js must NOT be loaded synchronously at boot');
  assert(/ensureCompromise\s*\(/.test(html), 'DocumentToolkit.ensureCompromise lazy-loader is defined in index.html');
}

// 4. UID Isolation + Roleplay + Safari Fallback + CEFR Roadmap checks
{
  const { sandbox, store, container } = makeSandbox({ hasSpeechRec: false, isIOS: true });
  loadInto('js/scoped-storage.js', sandbox);
  sandbox.currentUserAccount = { id: 'reg_user_a' };
  loadInto('js/local-writing-speaking-grader.js', sandbox);
  loadInto('js/speaking-writing-workstation.js', sandbox, code =>
    code.replace(
      'window.SpeakingWritingWorkstation = new SpeakingWritingStudio();',
      'window.SpeakingWritingWorkstation = new SpeakingWritingStudio(); window.__SPEAKING_PROMPTS = SPEAKING_PROMPTS; window.__WRITING_PROMPTS = WRITING_PROMPTS;'
    )
  );

  const rpPrompts = sandbox.__SPEAKING_PROMPTS.filter(p => p.mode === 'roleplay');
  assert.strictEqual(sandbox.__SPEAKING_PROMPTS.length, 60, 'Total speaking prompts = 60 (10 per level)');
  assert.strictEqual(sandbox.__WRITING_PROMPTS.length, 60, 'Total writing prompts = 60 (10 per level)');
  assert.strictEqual(rpPrompts.length, 12, 'Roleplay prompts = 12 (2 per level)');

  const sww = sandbox.SpeakingWritingWorkstation;
  sww.open({ mode: 'speaking', level: 'B1' });
  sww.selectPrompt('sp_b1_7');
  assert(!container.innerHTML.includes('max-w-5xl'), 'Writing/Speaking studio must not be boxed into narrow max-w-5xl');
  assert(container.innerHTML.includes('id="swwBackHomeBtn"'), 'Chrome-free studio renders back navigation button');
  assert(container.innerHTML.includes('id="swwDarkToggleBtn"'), 'Chrome-free studio renders dark mode toggle');
  assert(container.innerHTML.includes('id="swwBrowserFallbackNotice"'), 'Safari iOS fallback banner shown');

  const b1 = rpPrompts.find(p => p.id === 'sp_b1_7');
  b1.turns.forEach(t => sww.submitRoleplayTurn(t.sampleReply, 12));
  assert.strictEqual(sww.roleplayTurnIdx, b1.turns.length);
  assert((sww.speakingDone.B1 || []).includes('sp_b1_7'), 'Roleplay earns speakingDone credit');
  assert.strictEqual(store.get('cefr_speaking_done_v1'), undefined, 'ScopedStorage isolates speakingDone by uid');

  sandbox.currentUserAccount = { id: 'reg_user_b' };
  sww.reloadForActiveUser();
  assert.strictEqual((sww.speakingDone.B1 || []).length, 0, 'User B isolated from User A');
}

// 5. Stage 1 IELTS Writing NLP Analyzer checks (real Compromise engine in VM)
{
  const compromiseFn = require('compromise');
  const { sandbox, container } = makeSandbox();
  sandbox.nlp = compromiseFn;
  sandbox.window.nlp = compromiseFn;
  loadInto('js/scoped-storage.js', sandbox);
  sandbox.currentUserAccount = { id: 'reg_ielts_user' };
  loadInto('js/local-writing-speaking-grader.js', sandbox);
  loadInto('js/speaking-writing-workstation.js', sandbox);

  const grader = sandbox.LocalWritingSpeakingGrader;

  const c1Essay = [
    'Public transit systems play a crucial role in modern cities, because urban congestion significantly threatens sustainable economic growth.',
    '',
    'Although private vehicles offer convenience, heavy reliance on cars often increases pollution, which undermines public health. Therefore, sustainable infrastructure should be funded by local governments so that commuters can travel efficiently. Moreover, if efficient rail networks are built across suburbs, long-term emissions will substantially decline.',
    '',
    'In conclusion, strategic investment in clean infrastructure will mitigate environmental damage while preserving urban productivity.'
  ].join('\n');

  const a2Essay = [
    'Many kids like cars a lot of time. Cars are very important for people.',
    'People drive cars every day. Cars make air dirty. I don\'t like traffic.',
    'Governments should build roads. Roads help people go to work fast.'
  ].join(' ');

  const c1Res = grader.analyzeIeltsWriting(c1Essay, {
    level: 'C1',
    minWords: 60,
    keywords: ['infrastructure', 'sustainable', 'urban', 'mitigate', 'congestion', 'pollution']
  }, { nlp: compromiseFn });

  const a2Res = grader.analyzeIeltsWriting(a2Essay, {
    level: 'B1',
    minWords: 60,
    keywords: ['infrastructure', 'sustainable', 'urban', 'mitigate', 'congestion', 'pollution']
  }, { nlp: compromiseFn });

  assert.strictEqual(c1Res.usedNlp, true, 'Stage 1 uses real Compromise NLP');
  assert(c1Res.overallBand >= 7.0, `Expected C1 essay overallBand >= 7.0, got ${c1Res.overallBand}`);
  assert(c1Res.overallBand > a2Res.overallBand + 1.0, `Expected strong band separation: C1=${c1Res.overallBand} vs A2=${a2Res.overallBand}`);
  assert(c1Res.criteria.grammaticalRange > a2Res.criteria.grammaticalRange, 'C1 GRA exceeds simple-sentence essay GRA');
  assert(c1Res.criteria.lexicalResource > a2Res.criteria.lexicalResource, 'C1 LR exceeds informal A2 essay LR');
  assert(c1Res.stats.academicWordCount >= 4, `Expected >= 4 academic hits, got ${c1Res.stats.academicWordCount}`);
  assert(c1Res.stats.passiveCount >= 1, `Expected passive detection, got ${c1Res.stats.passiveCount}`);
  assert(c1Res.stats.relativeClauseCount >= 1, `Expected relative clause detection, got ${c1Res.stats.relativeClauseCount}`);
  assert(a2Res.upgradeSuggestions.some(u => /very important/i.test(u.found)), 'Detects very important upgrade suggestion');
  assert(a2Res.upgradeSuggestions.some(u => /kids|a lot of/i.test(u.found)), 'Detects kids / a lot of informal suggestion');

  // Comma splice vs serial verb check
  const spliceRes = grader.analyzeIeltsWriting(
    'Technology is useful, it helps students study faster every day. However, students need clear guidance to stay focused.',
    { level: 'B2', minWords: 15, keywords: ['technology', 'students'] },
    { nlp: compromiseFn }
  );
  assert(spliceRes.stats.commaSplices >= 1, `Expected comma splice detection, got ${spliceRes.stats.commaSplices}`);

  const serialVerbRes = grader.analyzeIeltsWriting(
    'Every morning I wake up at six, drink black coffee, and study English before work. It is a good routine for busy students.',
    { level: 'A1', minWords: 15, keywords: ['morning', 'coffee', 'study'] },
    { nlp: compromiseFn }
  );
  assert.strictEqual(serialVerbRes.stats.commaSplices, 0, 'Serial verb sentence must NOT trigger false comma splice');

  // Sentence fragment check
  const fragRes = grader.analyzeIeltsWriting(
    'Because many students studying hard every day. Public funding helps universities improve research quality significantly.',
    { level: 'B2', minWords: 15, keywords: ['students', 'funding'] },
    { nlp: compromiseFn }
  );
  assert(fragRes.stats.fragments >= 1, `Expected sentence fragment detection, got ${fragRes.stats.fragments}`);

  // UI integration check
  const sww = sandbox.SpeakingWritingWorkstation;
  sww.open({ mode: 'writing', level: 'C1' });
  const activeW = sww.getActiveWritingPrompt();
  const res = sww.evaluateWritingText(c1Essay, activeW);
  sww.lastEvaluation = res;
  sww.render();
  assert(container.innerHTML.includes('id="swwIeltsBandPanel"'), 'Writing result renders #swwIeltsBandPanel');
  assert(container.innerHTML.includes('Band '), 'Writing result renders IELTS Band badge');

  // Lazy-load gate: must NOT fetch compromise while #view-noi-viet is hidden
  const gateBox = makeSandbox();
  let viewHidden = true;
  let ensureCalls = 0;
  gateBox.sandbox.DocumentToolkit = {
    ensureCompromise: () => { ensureCalls++; return Promise.resolve(compromiseFn); }
  };
  gateBox.sandbox.document.getElementById = id => {
    if (id === 'speakingWritingContainer') return gateBox.container;
    if (id === 'view-noi-viet') return { classList: { contains: cls => cls === 'hidden' && viewHidden } };
    return null;
  };
  gateBox.sandbox.switchTab = tab => { if (tab === 'noi-viet') viewHidden = false; };
  loadInto('js/scoped-storage.js', gateBox.sandbox);
  loadInto('js/local-writing-speaking-grader.js', gateBox.sandbox);
  loadInto('js/speaking-writing-workstation.js', gateBox.sandbox);
  gateBox.sandbox.SpeakingWritingWorkstation.render();
  assert.strictEqual(ensureCalls, 0, 'Must NOT lazy-load compromise.js while #view-noi-viet is hidden');
  gateBox.sandbox.SpeakingWritingWorkstation.open({ mode: 'writing', level: 'B2' });
  assert.strictEqual(ensureCalls, 1, 'Lazy-loads compromise.js once #view-noi-viet becomes visible');
}

// 6. Stage 2 Harper WASM + Inline Annotator + 1-click Fix + Server MIME checks
(async () => {
  const http = require('http');
  const { execFileSync } = require('child_process');

  const serverAndLibsSrc = [
    fs.readFileSync(path.join(ROOT, 'server.js'), 'utf8'),
    fs.readFileSync(path.join(ROOT, 'lib', 'static-server.js'), 'utf8')
  ].join('\n');
  assert(serverAndLibsSrc.includes("'.wasm': 'application/wasm'"), 'server/static-server serves .wasm with application/wasm MIME');
  assert(serverAndLibsSrc.includes("'.mjs': 'text/javascript; charset=UTF-8'"), 'server/static-server serves .mjs with JS MIME');

  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  assert(!/<script[^>]+src=["'][^"']*harper/i.test(html), 'harper must NOT be loaded synchronously at boot');
  assert(/ensureHarper\s*\(/.test(html), 'DocumentToolkit.ensureHarper lazy-loader exists in index.html');

  const adapterSrc = fs.readFileSync(path.join(ROOT, 'js', 'vendor', 'harper', 'harper-worker-adapter.mjs'), 'utf8');
  execFileSync(process.execPath, ['--input-type=module', '-c'], { cwd: ROOT, input: adapterSrc, stdio: 'pipe' });

  // Lazy-load gate for ensureHarper on hidden #view-noi-viet
  let harperCalls = 0;
  let compCalls = 0;
  let viewHidden = true;
  const { sandbox, container } = makeSandbox();
  sandbox.DocumentToolkit = {
    ensureCompromise: () => { compCalls++; return Promise.resolve(require('compromise')); },
    ensureHarper: () => { harperCalls++; return Promise.resolve(null); }
  };
  sandbox.document.getElementById = id => {
    if (id === 'speakingWritingContainer') return container;
    if (id === 'view-noi-viet') return { classList: { contains: cls => cls === 'hidden' && viewHidden } };
    return null;
  };
  sandbox.switchTab = tab => { if (tab === 'noi-viet') viewHidden = false; };
  loadInto('js/scoped-storage.js', sandbox);
  loadInto('js/local-writing-speaking-grader.js', sandbox);
  loadInto('js/speaking-writing-workstation.js', sandbox);
  const swwGate = sandbox.SpeakingWritingWorkstation;
  swwGate.render();
  assert.strictEqual(harperCalls, 0, 'Must NOT lazy-load Harper WASM while #view-noi-viet is hidden');
  assert.strictEqual(compCalls, 0, 'Must NOT lazy-load Compromise while #view-noi-viet is hidden');
  swwGate.open({ mode: 'writing', level: 'B2' });
  assert.strictEqual(harperCalls, 1, 'Lazy-loads Harper WASM once #view-noi-viet opens');

  // Real Harper WASM lints via local HTTP serving slim binary
  const { LocalLinter, createBinaryModuleFromUrl, Dialect } = await import('harper.js');
  const wasmPath = path.join(ROOT, 'js', 'vendor', 'harper', 'harper_wasm_slim_bg.wasm');
  const srv = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'application/wasm' });
    fs.createReadStream(wasmPath).pipe(res);
  });
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const port = srv.address().port;
  let harperLints = [];
  const sampleText = "She go to school yesterday, because they don't have informations and very important lessons.";
  try {
    const bin = createBinaryModuleFromUrl(`http://127.0.0.1:${port}/harper_wasm_slim_bg.wasm`, 'slim');
    const linter = new LocalLinter({ binary: bin, dialect: Dialect.American });
    await linter.setup();
    const rawLints = await linter.lint(sampleText, { language: 'plaintext', dedup: true });
    harperLints = rawLints.map(l => {
      const sp = l.span();
      const problemText = sampleText.slice(sp.start, sp.end);
      const item = {
        source: 'harper',
        tier: 'error',
        kind: l.lint_kind(),
        kindPretty: l.lint_kind_pretty(),
        labelVi: `${l.lint_kind_pretty()}`,
        start: sp.start,
        end: sp.end,
        problemText,
        message: l.message(),
        messageVi: l.message(),
        fixOptions: l.suggestions().slice(0, 3).map(s => {
          const rep = s.get_replacement_text();
          s.free?.();
          return { replacement: rep, label: rep };
        })
      };
      sp.free?.();
      l.free?.();
      return item;
    });
    await linter.dispose();
  } finally {
    srv.close();
  }

  assert(harperLints.length >= 2, `Expected >= 2 real Harper WASM lints, got ${harperLints.length}`);

  const activeW = swwGate.getActiveWritingPrompt();
  const baseEval = sandbox.LocalWritingSpeakingGrader.gradeWriting(sampleText, activeW, { nlp: require('compromise') });
  const merged = sandbox.LocalWritingSpeakingGrader.mergeHarperResults(baseEval, sampleText, harperLints, activeW);
  assert.strictEqual(merged.harperUsed, true, 'mergeHarperResults sets harperUsed=true');
  assert(merged.annotations.some(a => a.tier === 'error' && a.source === 'harper'), 'Annotations include Harper error highlights');
  assert(merged.annotations.some(a => a.tier === 'warn' && /very important/i.test(a.problemText)), 'Annotations include lexical upgrade warn highlights');
  assert(merged.annotations.some(a => a.tier === 'warn' && /don't/i.test(a.problemText)), 'Annotations include academic contraction warn');

  // Verify zero overlap among kept annotations
  for (let i = 1; i < merged.annotations.length; i++) {
    assert(merged.annotations[i - 1].end <= merged.annotations[i].start, 'Inline annotations must never overlap');
  }

  // Test UI Inline Annotator + Popover + 1-click Fix
  swwGate.drafts[activeW.id] = sampleText;
  swwGate.lastEvaluation = merged;
  swwGate.render();
  assert(container.innerHTML.includes('id="swwInlineAnnotator"'), 'Renders #swwInlineAnnotator container');
  assert(container.innerHTML.includes('id="swwAnnotatedBody"'), 'Renders #swwAnnotatedBody container');

  const fixableIdx = merged.annotations.findIndex(a => a.fixOptions && a.fixOptions.length > 0 && /very important/i.test(a.problemText));
  assert(fixableIdx >= 0, 'Finds clickable fixable lexical annotation');
  swwGate.selectAnnotation(fixableIdx);
  assert(container.innerHTML.includes('id="swwAnnoPopover"'), 'Clicking annotation renders #swwAnnoPopover');
  assert(container.innerHTML.includes('data-fix-idx="0"'), 'Popover renders 1-click fix button');

  swwGate.applyAnnotationFix(fixableIdx, 0);
  const updatedDraft = swwGate.drafts[activeW.id];
  assert(!/very important/i.test(updatedDraft), '1-click fix replaced target slice in draft');
  assert(/crucial/i.test(updatedDraft), '1-click fix applied upgraded word "crucial"');
  assert.strictEqual(swwGate.activeAnnotationIdx, null, 'Active popover closes cleanly after 1-click fix');

  // Preserve active draft & evaluation across same-user sync reloads
  const evalBeforeSync = swwGate.lastEvaluation;
  swwGate.reloadForActiveUser();
  assert.strictEqual(swwGate.lastEvaluation, evalBeforeSync, 'Same-user background sync must NOT wipe lastEvaluation');
  assert.strictEqual(swwGate.drafts[activeW.id], updatedDraft, 'Same-user background sync must NOT overwrite active draft');

  // 7. Stage 3 IELTS Task 1 & Task 2 Bank + SVG/Table + Ground-Truth Validator + Exam Timer
  {
    assert(!/<script[^>]+src=["'][^"']*ielts-writing-bank\.js/i.test(html), 'ielts-writing-bank.js must NOT be loaded at initial boot');
    assert(/ensureIeltsWritingBank\s*\(/.test(html), 'DocumentToolkit.ensureIeltsWritingBank lazy-loader exists in index.html');

    const { sandbox: s3Box, container: s3Container } = makeSandbox();
    const nlpFn = require('compromise');
    s3Box.nlp = nlpFn;
    s3Box.window.nlp = nlpFn;
    loadInto('js/scoped-storage.js', s3Box);
    loadInto('js/local-writing-speaking-grader.js', s3Box);
    loadInto('js/ielts-writing-bank.js', s3Box);
    loadInto('js/speaking-writing-workstation.js', s3Box);

    const bank = s3Box.IeltsWritingBank;
    assert.strictEqual(bank.TASK1_PROMPTS.length, 6, 'IELTS Task 1 bank has 6 prompts');
    assert.strictEqual(bank.TASK2_PROMPTS.length, 8, 'IELTS Task 2 bank has 8 prompts');
    assert.strictEqual(new Set(bank.TASK1_PROMPTS.map(p => p.chart.type)).size, 4, 'Task 1 covers line, bar, pie, and table');
    assert.strictEqual(new Set(bank.TASK2_PROMPTS.map(p => p.questionType)).size, 5, 'Task 2 covers all 5 official question types');

    // SVG / Table rendering
    bank.TASK1_PROMPTS.forEach(p => {
      const rendered = bank.renderIeltsTask1Visual(p.chart);
      if (p.chart.type === 'table') {
        assert(rendered.includes('<table') && rendered.includes(p.chart.title), `Table chart renders HTML table for ${p.id}`);
      } else {
        assert(rendered.includes('<svg') && rendered.includes(p.chart.title), `SVG chart renders <svg> for ${p.id}`);
      }
    });

    const t1Prompt = bank.TASK1_PROMPTS[0]; // line_energy
    bank.TASK1_PROMPTS.forEach(p => {
      const r = s3Box.LocalWritingSpeakingGrader.gradeWriting(p.sample, p, { nlp: nlpFn });
      assert.strictEqual(r.ielts.taskAudit.hasOverview, true, `Sample Task 1 (${p.id}) passes Overview check`);
      assert.strictEqual(r.ielts.taskAudit.unverifiedNumbers.length, 0, `Sample Task 1 (${p.id}) has 0 unverified numbers (got ${r.ielts.taskAudit.unverifiedNumbers.join(', ')})`);
    });
    const t1CleanRes = s3Box.LocalWritingSpeakingGrader.gradeWriting(t1Prompt.sample, t1Prompt, { nlp: nlpFn });
    assert(t1CleanRes.ielts.taskAudit.verifiedNumbers.length >= 6, 'Sample Task 1 matches chart ground-truth values');
    assert(t1CleanRes.ielts.criteria.taskResponse >= 6.5, `Clean Task 1 TA >= 6.5 (got ${t1CleanRes.ielts.criteria.taskResponse})`);

    // Task 1 missing Overview + unverified numbers + increased of X%
    const t1Bad = [
      'The graph describes renewable electricity between 2010 and 2025.',
      '',
      'Wind power increased of 89% in 2010 and reached 97% in 2025, while solar stood at 77% for most years. Hydro power fell of 64% over the period across the country.'
    ].join('\n');
    const t1BadRes = s3Box.LocalWritingSpeakingGrader.gradeWriting(t1Bad, t1Prompt, { nlp: nlpFn });
    assert.strictEqual(t1BadRes.ielts.taskAudit.hasOverview, false, 'Detects missing Overview in Task 1');
    assert(t1BadRes.ielts.criteria.taskResponse <= 5.5, `Missing Overview caps TA <= 5.5 (got ${t1BadRes.ielts.criteria.taskResponse})`);
    assert(t1BadRes.ielts.taskAudit.unverifiedNumbers.length >= 2, 'Flags unverified chart numbers (89%, 97%, etc.)');
    assert(t1BadRes.ielts.taskAudit.prepTrendErrors.length >= 1, 'Detects "increased of" / "fell of" preposition error');
    assert(t1BadRes.annotations.some(a => a.kind === 'prep_trend_verb' && a.fixOptions.some(o => /increased by 89%/i.test(o.replacement))), 'Prep trend error has 1-click "increased by" fix');

    // Task 2 checks
    const t2Prompt = bank.TASK2_PROMPTS[0];
    const t2CleanRes = s3Box.LocalWritingSpeakingGrader.gradeWriting(t2Prompt.sample, t2Prompt, { nlp: nlpFn });
    assert.strictEqual(t2CleanRes.ielts.taskAudit.hasFourParagraphs, true, 'Task 2 sample passes 4-paragraph check');
    assert.strictEqual(t2CleanRes.ielts.taskAudit.hasThesis, true, 'Task 2 sample passes Thesis check');
    assert.strictEqual(t2CleanRes.ielts.taskAudit.bodyBalanced, true, 'Task 2 sample passes body balance check');

    const t2Mechanical = [
      'Remote work is changing many modern offices everywhere today.',
      '',
      'First, employees can save commuting time when they work from home every morning. Second, workers feel comfortable in their own rooms and enjoy flexible hours. Moreover, families spend more time together during lunch breaks. Furthermore, companies save money on electricity bills and small office snacks for staff across the whole city.',
      '',
      'Finally, managers face small communication challenges.'
    ].join('\n');
    const t2BadRes = s3Box.LocalWritingSpeakingGrader.gradeWriting(t2Mechanical, t2Prompt, { nlp: nlpFn });
    assert.strictEqual(t2BadRes.ielts.taskAudit.hasFourParagraphs, false, 'Detects < 4 paragraphs in Task 2');
    assert.strictEqual(t2BadRes.ielts.taskAudit.hasThesis, false, 'Detects missing Thesis statement in Task 2 intro');
    assert.strictEqual(t2BadRes.ielts.taskAudit.bodyBalanced, false, 'Detects unbalanced body paragraphs');
    assert(t2BadRes.ielts.criteria.coherenceCohesion <= 6.0, 'Mechanical opener & paragraph flaw caps Task 2 CC <= 6.0');

    // UI + Timer integration for IELTS mode
    const swwIelts = s3Box.SpeakingWritingWorkstation;
    swwIelts.open({ mode: 'writing', level: 'IELTS' });
    assert(s3Container.innerHTML.includes('id="swwLevelIeltsBtn"'), 'Renders IELTS T1/T2 mode button');
    assert(s3Container.innerHTML.includes('id="swwIeltsChartContainer"'), 'Task 1 renders SVG chart container');
    assert(s3Container.innerHTML.includes('<svg'), 'Task 1 renders inline SVG visual');
    assert(s3Container.innerHTML.includes('20:00'), 'Task 1 shows 20:00 exam countdown');
    swwIelts.selectPrompt(t2Prompt.id);
    assert(s3Container.innerHTML.includes('40:00'), 'Task 2 shows 40:00 exam countdown');
    swwIelts.startExamTimer();
    assert.strictEqual(swwIelts.examRunning, true, 'Exam timer starts cleanly');
    swwIelts.pauseExamTimer();
    assert.strictEqual(swwIelts.examRunning, false, 'Exam timer pauses cleanly');

    // 8. Stage 4 Opt-in Deep Semantic Aligner (0 KB default, fallback off-topic separation, UI button)
    assert(!/<script[^>]+src=["'][^"']*transformers/i.test(html), 'transformers.js must NOT be loaded synchronously at boot');
    assert(/ensureSemanticGrader\s*\(/.test(html), 'DocumentToolkit.ensureSemanticGrader opt-in loader exists in index.html');
    const semAdapterSrc = fs.readFileSync(path.join(ROOT, 'js', 'vendor', 'transformers', 'semantic-worker-adapter.mjs'), 'utf8');
    execFileSync(process.execPath, ['--input-type=module', '-c'], { cwd: ROOT, input: semAdapterSrc, stdio: 'pipe' });

    const degreePrompt = bank.TASK2_PROMPTS.find(p => p.id === 'ielts_t2_discuss_degree');
    const onTopicSem = s3Box.LocalWritingSpeakingGrader.analyzeTopicAlignmentFallback(degreePrompt, degreePrompt.sample);
    const offTopicSem = s3Box.LocalWritingSpeakingGrader.analyzeTopicAlignmentFallback(
      degreePrompt,
      'Cooking traditional noodle soup with fresh herbs and beef broth is very relaxing on rainy Sunday afternoons at home.'
    );
    assert(onTopicSem.overallScore > offTopicSem.overallScore + 0.15, `Semantic fallback separates on-topic (${onTopicSem.overallScore}) vs off-topic (${offTopicSem.overallScore})`);

    swwIelts.selectPrompt(degreePrompt.id);
    swwIelts.drafts[degreePrompt.id] = degreePrompt.sample;
    swwIelts.submitWriting();
    assert(s3Container.innerHTML.includes('id="swwDeepSemanticBtn"'), 'Renders opt-in #swwDeepSemanticBtn');
    assert(!s3Container.innerHTML.includes('id="swwSemanticResultBox"'), 'Does not run deep semantic before user opt-in click');
    await swwIelts.runDeepSemanticCheck();
    assert(s3Container.innerHTML.includes('id="swwSemanticResultBox"'), 'Clicking deep semantic check renders #swwSemanticResultBox');

    // 9. Stage 5 Deep Argument Audit, Word-Number Parser, Local Rewriter & Tense Conflict Fix
    const wordNumEssay = [
      'The line graph compares renewable energy from 2010 to 2025.',
      'Overall, wind and solar expanded rapidly while hydro fell gently.',
      'In 2010, hydro stood at twenty-eight percent, wind was twelve percent, and solar was four percent. By 2025, wind climbed to forty-two percent and solar reached thirty-eight percent.'
    ].join('\n');
    const wnRes = s3Box.LocalWritingSpeakingGrader.gradeWriting(wordNumEssay, bank.TASK1_PROMPTS[0], { nlp: require('compromise') });
    assert(wnRes.ielts.taskAudit.verifiedNumbers.length >= 5, `Word numbers verified against Task 1 chart (got ${wnRes.ielts.taskAudit.verifiedNumbers.length})`);
    assert.strictEqual(wnRes.ielts.taskAudit.unverifiedNumbers.length, 0, 'Word numbers yield 0 unverified false positives');

    // Task 2 requiredParts + PEEL check
    const cashlessPrompt = bank.TASK2_PROMPTS.find(p => p.id === 'ielts_t2_twopart_cashless');
    const oneSidedText = [
      'Digital payments are growing quickly today. This essay will explore why people prefer mobile wallets.',
      '',
      'People enjoy convenience at supermarkets every day. Shoppers pay rapidly at checkout desks. Stores count revenue easily at night.',
      '',
      'Businesses also save cash handling costs every week. Banks settle bills automatically online. Customers spend less time waiting.',
      '',
      'In conclusion, convenience drives cashless systems forward.'
    ].join('\n');
    const oneSidedRes = s3Box.LocalWritingSpeakingGrader.gradeWriting(oneSidedText, cashlessPrompt, { nlp: require('compromise') });
    assert.strictEqual(oneSidedRes.ielts.taskAudit.allPartsCovered, false, 'Detects missing 2nd question part in Two-Part essay');
    assert(oneSidedRes.ielts.criteria.taskResponse <= 5.5, 'Missing question part caps TA <= 5.5');

    // Harper tense reconciliation ("She go to school yesterday." -> prefers "went" over "goes")
    const conflictText = 'She go to school yesterday with friends.';
    const conflictBase = s3Box.LocalWritingSpeakingGrader.gradeWriting(conflictText, cashlessPrompt, { nlp: require('compromise') });
    const mockHarperConflict = [{
      source: 'harper',
      tier: 'error',
      kind: 'Agreement',
      kindPretty: 'Agreement',
      labelVi: 'Hòa hợp Chủ ngữ - Động từ',
      start: 4,
      end: 6,
      problemText: 'go',
      message: 'The form of the verb must agree in grammatical number with the pronoun.',
      messageVi: 'Agreement: must agree',
      fixOptions: [{ replacement: 'goes', label: 'goes' }]
    }];
    const reconciled = s3Box.LocalWritingSpeakingGrader.mergeHarperResults(conflictBase, conflictText, mockHarperConflict, cashlessPrompt);
    const goAnno = reconciled.annotations.find(a => a.problemText === 'go');
    assert(goAnno && goAnno.fixOptions[0].replacement === 'went', 'Reconciles Harper present-tense fix to past tense "went" when "yesterday" is present');

    // Local Rewriter (#swwSentenceUpgradesBox + applySentenceUpgrade)
    const weakSentenceText = 'Technology is very important for schools today. Students study fast. Teachers explain clearly.';
    swwIelts.selectPrompt(degreePrompt.id);
    swwIelts.drafts[degreePrompt.id] = weakSentenceText;
    swwIelts.submitWriting();
    assert(s3Container.innerHTML.includes('id="swwSentenceUpgradesBox"'), 'Renders #swwSentenceUpgradesBox local rewriter');
    swwIelts.applySentenceUpgrade(0);
    assert(
      /crucial/i.test(swwIelts.drafts[degreePrompt.id]) || /consequently,/i.test(swwIelts.drafts[degreePrompt.id]),
      'applySentenceUpgrade updates draft with upgraded sentence cleanly'
    );

    // 10. Stage 6 Semantic Web Worker & IELTS Band History Profile + AuthSyncManager Merge
    const semWorkerSrc = fs.readFileSync(path.join(ROOT, 'js', 'vendor', 'transformers', 'semantic-worker.mjs'), 'utf8');
    execFileSync(process.execPath, ['--input-type=module', '-c'], { cwd: ROOT, input: semWorkerSrc, stdio: 'pipe' });
    assert(/semantic-worker\.mjs/.test(semAdapterSrc) && /new Worker\(/.test(semAdapterSrc), 'semantic-worker-adapter delegates ONNX to dedicated Web Worker');
    assert(/transformers\.web\.min\.js/.test(semWorkerSrc), 'semantic-worker runs transformers.web.min.js off main thread');

    // IELTS profile tracking across Task 1 + Task 2 & filter
    swwIelts.history.ieltsAttempts = [];
    swwIelts.selectPrompt(t1Prompt.id);
    swwIelts.drafts[t1Prompt.id] = t1Prompt.sample;
    swwIelts.submitWriting();
    const afterT1Count = swwIelts.history.ieltsAttempts.length;
    assert.strictEqual(afterT1Count, 1, 'Submitting Task 1 records 1 IELTS attempt in history');
    swwIelts._applyEvaluationResult(swwIelts.lastEvaluation, t1Prompt, { recordHistory: false });
    assert.strictEqual(swwIelts.history.ieltsAttempts.length, 1, 'Async Harper/Semantic re-evaluation updates latest IELTS attempt in-place without duplicating');

    swwIelts.selectPrompt(degreePrompt.id);
    swwIelts.drafts[degreePrompt.id] = degreePrompt.sample;
    swwIelts.submitWriting();
    assert.strictEqual(swwIelts.history.ieltsAttempts.length, 2, 'Submitting Task 2 records 2nd IELTS attempt');
    assert(s3Container.innerHTML.includes('id="swwIeltsProfileCard"'), 'Renders #swwIeltsProfileCard in IELTS mode');
    assert(/Band TB\s+\d\.\d/.test(s3Container.innerHTML), 'Displays average Band TB in #swwIeltsProfileCard');

    swwIelts.setIeltsHistoryFilter('task1');
    const profT1 = swwIelts._getIeltsProfileSummary(bank.ALL_PROMPTS);
    assert.strictEqual(profT1.filteredCount, 1, 'Task 1 filter returns only Task 1 attempts');
    assert.strictEqual(profT1.recent[0].id, t1Prompt.id, 'Task 1 filter keeps Task 1 attempt');
    swwIelts.setIeltsHistoryFilter('all');

    // AuthSyncManager collects & merges swwHistory in cefrTelemetry
    loadInto('js/auth-sync-manager.js', s3Box);
    const snap = s3Box.AuthSyncManager.collectCurrentSnapshot();
    assert(snap.learningData.cefrTelemetry.swwHistory.ieltsAttempts.length >= 2, 'AuthSyncManager snapshot captures ieltsAttempts');
    s3Box.AuthSyncManager.applyDataToState({
      stats: { xp: 10 },
      learningData: {
        cefrTelemetry: {
          writingDone: { IELTS: ['ielts_t2_opinion_remote'] },
          swwHistory: {
            ieltsAttempts: [{
              id: 'ielts_t2_opinion_remote',
              title: 'Remote work',
              taskType: 'task2',
              subtype: 'opinion',
              overall: 7.5,
              ta: 7.5,
              cc: 7.5,
              lr: 7.5,
              gra: 7.0,
              words: 220,
              ts: 1700000000001
            }]
          }
        }
      }
    });
    const histKey = s3Box.AuthSyncManager._scopedKey('cefr_sww_history_v1');
    const mergedHist = JSON.parse(s3Box.localStorage.getItem(histKey) || '{}');
    assert.strictEqual(mergedHist.ieltsAttempts.length, 3, 'AuthSyncManager merges remote + local ieltsAttempts without data loss');
    clearInterval(s3Box.AuthSyncManager.activeStudyTimer);
    clearTimeout(s3Box.AuthSyncManager.debounceTimer);

    // 11. Stage 7 Asset Packaging Filter (Mobile slim omits 19.4MB WASM & private data/profiles)
    const { shouldCopyAsset } = require(path.join(ROOT, 'scripts', 'copy-assets.js'));
    assert.strictEqual(shouldCopyAsset(path.join(ROOT, 'js', 'ielts-writing-bank.js')), true, 'IELTS bank copied to www/');
    assert.strictEqual(shouldCopyAsset(path.join(ROOT, 'js', 'vendor', 'transformers', 'semantic-worker.mjs')), true, 'Semantic Web Worker copied to www/');
    assert.strictEqual(shouldCopyAsset(path.join(ROOT, 'js', 'vendor', 'harper', 'harper_wasm_slim_bg.wasm')), false, '20MB Harper WASM omitted by default in slim mobile www/ build');
    assert.strictEqual(shouldCopyAsset(path.join(ROOT, 'js', 'vendor', 'harper', 'harper_wasm_slim_bg.wasm'), { includeWasm: true }), true, 'Harper WASM included when --with-wasm flag is passed');
    assert.strictEqual(shouldCopyAsset(path.join(ROOT, 'data', 'profiles', 'acc-1.json')), false, 'Private data/profiles excluded from static www/');
    assert.strictEqual(shouldCopyAsset(path.join(ROOT, 'data', 'users_database.json')), false, 'Runtime users_database.json excluded from static www/');

    // 12. Short A1 18-word input must NOT inflate IELTS TA=7.0 / Band=5.5
    const shortA1Res = s3Box.LocalWritingSpeakingGrader.analyzeIeltsWriting(
      'hello, good morning, my name is Dang\nI am 18 and currently living and studying in Nha Trang',
      { level: 'A1', minWords: 25, keywords: ['morning', 'usually', 'work', 'study', 'coffee', 'breakfast', 'every', 'live'] },
      { nlp: nlpFn }
    );
    assert(shortA1Res.criteria.taskResponse <= 4.0, `18-word A1 text TA capped <= 4.0 (got ${shortA1Res.criteria.taskResponse})`);
    assert(shortA1Res.criteria.lexicalResource <= 4.5, `18-word A1 text LR capped <= 4.5 (got ${shortA1Res.criteria.lexicalResource})`);
    assert(shortA1Res.overallBand <= 4.0, `18-word A1 text overallBand capped <= 4.0 (got ${shortA1Res.overallBand})`);

    // 13. Grammar Step 1 (Mai Lan Huong pedagogyNotes, 39/39 theory sync & 4 core topics)
    const { sandbox: gBox } = makeSandbox();
    const theoryViewEl = { innerHTML: '', classList: { add: () => {}, remove: () => {} } };
    const practiceViewEl = { innerHTML: '', classList: { add: () => {}, remove: () => {} } };
    gBox.location = { pathname: '/', hash: '', search: '' };
    gBox.history = { pushState: () => {}, replaceState: () => {} };
    gBox.document.getElementById = id => (
      id === 'view-grammar-theory' ? theoryViewEl :
      id === 'view-grammar-practice' ? practiceViewEl :
      null
    );
    gBox.document.readyState = 'loading';
    gBox.document.addEventListener = () => {};
    loadInto('js/grammar-theory-data.js', gBox);
    loadInto('js/grammar-quiz-data.js', gBox);
    loadInto('js/grammar-a1-a2-expansion.js', gBox);
    loadInto('js/grammar-b1-b2-expansion.js', gBox);
    loadInto('js/grammar-c1-c2-expansion.js', gBox);
    loadInto('js/grammar-database.js', gBox);
    loadInto('js/grammar-mlh-pedagogy.js', gBox);
    loadInto('js/grammar-ch1a-nouns-pronouns.js', gBox);
    loadInto('js/grammar-ch1b-adj-adv-articles.js', gBox);
    loadInto('js/grammar-ch1c-verbs-modals-inf-ger.js', gBox);
    loadInto('js/grammar-ch1d-phrasal-prep-conj.js', gBox);
    loadInto('js/grammar-ch2-tenses-sequence.js', gBox);
    loadInto('js/grammar-ch3a-rel-noun-clauses.js', gBox);
    loadInto('js/grammar-ch3b-adverbial-wish-asif.js', gBox);
    loadInto('js/grammar-ch4-ch8-sentences-sv.js', gBox);
    loadInto('js/grammar-ch5-ch6-conditionals-reported.js', gBox);
    loadInto('js/grammar-ch7-ch9-passive-words-appendix.js', gBox);
    loadInto('js/grammar-module.js', gBox);
    loadInto('js/roadmap-and-traps.js', gBox);

    const allTopics = gBox.getAllGrammarTopics();
    assert(allTopics.length >= 40, `Expected >= 40 canonical grammar topics (including Stage 2 possessive-nouns), got ${allTopics.length}`);
    allTopics.forEach(t => {
      assert(gBox.grammarTheoryDatabase[t.title], `grammarTheoryDatabase exact match missing for "${t.title}"`);
      assert(t.pedagogyNotes && t.pedagogyNotes.coreConcept, `Missing pedagogyNotes.coreConcept for "${t.slug}"`);
      assert(Array.isArray(t.pedagogyNotes.vnNotes) && t.pedagogyNotes.vnNotes.length >= 1, `Missing pedagogyNotes.vnNotes for "${t.slug}"`);
    });

    ['spelling-pronunciation-endings', 'word-formations-and-forms', 'phrasal-verbs', 'wish-if-only-would-rather'].forEach(slug => {
      const t = gBox.getGrammarTopic(slug);
      assert(t && Array.isArray(t.questions) && t.questions.length >= 10, `New core topic "${slug}" has >= 10 questions`);
    });

    gBox.GrammarEngine.topic = gBox.getGrammarTopic('nouns-and-noun-phrases');
    gBox.GrammarEngine.questions = gBox.GrammarEngine.topic.questions || [];
    gBox.GrammarEngine.renderTheoryView();
    assert(theoryViewEl.innerHTML.includes('id="gtMlhPedagogySection"'), 'Renders #gtMlhPedagogySection on existing topic (nouns-and-noun-phrases)');
    assert(theoryViewEl.innerHTML.includes('two iced coffees'), 'Shows Mai Lan Huong style concrete VN example in Nouns');

    gBox.GrammarEngine.topic = gBox.getGrammarTopic('wish-if-only-would-rather');
    gBox.GrammarEngine.questions = gBox.GrammarEngine.topic.questions || [];
    gBox.GrammarEngine.renderTheoryView();
    assert(theoryViewEl.innerHTML.includes('id="gtMlhPedagogySection"'), 'Renders #gtMlhPedagogySection on new Wish / Would rather topic');

    // 14. Grammar Step 2 (fill_blank exercises, normalization, filter bar, hint, × symbol)
    ['present-tenses', 'prepositions-time-place', 'word-formations-and-forms', 'phrasal-verbs', 'wish-if-only-would-rather'].forEach(slug => {
      gBox.GrammarEngine.loadTopic(slug);
      const fills = gBox.GrammarEngine.allQuestions.filter(q => q.type === 'fill_blank');
      assert(fills.length >= 3, `Expected >= 3 fill_blank drills for "${slug}", got ${fills.length}`);
    });

    assert.strictEqual(gBox.GrammarEngine.checkFillAnswer("didn't make", ['did not make']), true, 'Contraction didn\'t matches did not');
    assert.strictEqual(gBox.GrammarEngine.checkFillAnswer('do not know', ["don't know"]), true, 'Full form do not matches don\'t');
    assert.strictEqual(gBox.GrammarEngine.checkFillAnswer('x', ['×']), true, 'Letter x matches zero-preposition ×');
    assert.strictEqual(gBox.GrammarEngine.checkFillAnswer('none', ['×']), true, 'none matches zero-preposition ×');
    assert.strictEqual(gBox.GrammarEngine.checkFillAnswer('  On  ', ['on']), true, 'Case and whitespace normalized');
    assert.strictEqual(gBox.GrammarEngine.checkFillAnswer('in', ['on']), false, 'Wrong preposition rejected');

    gBox.GrammarEngine.loadTopic('prepositions-time-place');
    gBox.GrammarEngine.setPracticeTypeFilter('fill_blank');
    assert(gBox.GrammarEngine.questions.length >= 4 && gBox.GrammarEngine.questions.every(q => q.type === 'fill_blank'), 'Filter fill_blank isolates fill drills');
    assert(practiceViewEl.innerHTML.includes('id="gpPracticeTypeFilterBar"'), 'Renders #gpPracticeTypeFilterBar');
    assert(practiceViewEl.innerHTML.includes('id="gpFillForm"'), 'Renders #gpFillForm');
    assert(practiceViewEl.innerHTML.includes('id="gpFillInput"'), 'Renders #gpFillInput');
    assert(practiceViewEl.innerHTML.includes('Chèn ×'), 'Renders Chèn × helper for prepositions');

    gBox.GrammarEngine.revealFillHint();
    assert.strictEqual(gBox.GrammarEngine.fillHintShown, true, 'revealFillHint toggles fillHintShown');
    assert(practiceViewEl.innerHTML.includes('id="gpFillHintBox"'), 'Renders #gpFillHintBox after revealFillHint');

    const firstFillQ = gBox.GrammarEngine.questions[0];
    gBox.GrammarEngine.submitFillBlank(null, firstFillQ.acceptedAnswers[0]);
    assert.strictEqual(gBox.GrammarEngine.isAnswered, true, 'submitFillBlank marks question answered');
    assert.strictEqual(gBox.GrammarEngine.lastAnswerCorrect, true, 'Correct fill answer sets lastAnswerCorrect = true');
    assert.strictEqual(gBox.GrammarEngine.questionStatusMap[firstFillQ.id], 'correct', 'Records correct status for fill question');
    assert(practiceViewEl.innerHTML.includes('Chính xác!'), 'Renders Chính xác! feedback badge');

    gBox.GrammarEngine.nextQuestion();
    const zeroPrepIdx = gBox.GrammarEngine.questions.findIndex(q => Array.isArray(q.acceptedAnswers) && q.acceptedAnswers.includes('×'));
    assert(zeroPrepIdx >= 0, 'Prepositions fill drills include zero-preposition × item');
    gBox.GrammarEngine.jumpToQuestion(zeroPrepIdx);
    const zeroPrepQ = gBox.GrammarEngine.questions[zeroPrepIdx];
    gBox.GrammarEngine.submitFillBlank(null, 'x');
    assert.strictEqual(gBox.GrammarEngine.questionStatusMap[zeroPrepQ.id], 'correct', 'Typing x passes zero-preposition × item');

    gBox.GrammarEngine.jumpToQuestion(0);
    gBox.GrammarEngine.submitFillBlank(null, 'wrong_answer_xyz');
    assert.strictEqual(gBox.GrammarEngine.lastAnswerCorrect, false, 'Wrong fill answer sets lastAnswerCorrect = false');
    assert.strictEqual(gBox.GrammarEngine.questionStatusMap[firstFillQ.id], 'incorrect', 'Records incorrect status');
    assert(practiceViewEl.innerHTML.includes('Đáp án chuẩn'), 'Shows Đáp án chuẩn panel when wrong');
    gBox.GrammarEngine.stopCbtTimer();

    // 15. Grammar Step 3 (39/39 progressive tiers T1 -> T2 -> T3, fill_blank coverage, stable IDs, filters & active-slice stats)
    gBox.getAllGrammarTopics().forEach(t => {
      gBox.GrammarEngine.loadTopic(t.slug);
      const all = gBox.GrammarEngine.allQuestions;
      const fills = all.filter(q => q.type === 'fill_blank');
      assert(fills.length >= 2, `Every topic has >= 2 fill_blank drills ("${t.slug}" got ${fills.length})`);
      assert(all.some(q => q.tier === 1), `Every topic starts with Tier 1 everyday question ("${t.slug}")`);
      for (let i = 1; i < all.length; i++) {
        assert(all[i].tier >= all[i - 1].tier, `Questions sorted non-decreasing by tier for "${t.slug}" at idx ${i}`);
      }
      gBox.GrammarEngine.stopCbtTimer();
    });

    gBox.GrammarEngine.loadTopic('present-tenses');
    assert.strictEqual(gBox.GrammarEngine.questions[0].tier, 1, 'present-tenses starts at Tier 1 Căn bản đời sống');
    assert.strictEqual(gBox.GrammarEngine.questions[gBox.GrammarEngine.questions.length - 1].tier, 3, 'present-tenses ends with Tier 3 Thực chiến TOEIC');
    const savedId = gBox.GrammarEngine.questions[gBox.GrammarEngine.questions.length - 1].id;
    assert(savedId >= 1 && savedId <= gBox.GrammarEngine.questions.length, 'Preserves original 1..N IDs after sorting');

    gBox.GrammarEngine.loadTopic('inversion-and-parallelism');
    assert.strictEqual(gBox.GrammarEngine.questions[0].tier, 1, 'inversion-and-parallelism Q1 is Tier 1 everyday parallelism');
    assert(gBox.GrammarEngine.questions[0].questionText.includes('Minh enjoys swimming'), 'inversion-and-parallelism Q1 warms up with everyday sentence before C1-C2 inversion');
    assert(gBox.GrammarEngine.allQuestions.filter(q => q.tier === 1).every(q => !q.questionText.includes('helpline')), 'C1-C2 inversion questions are NOT misclassified into Tier 1');

    gBox.GrammarEngine.setDifficultyFilter(2);
    assert(gBox.GrammarEngine.questions.length >= 1 && gBox.GrammarEngine.questions.every(q => q.tier === 2), 'setDifficultyFilter(2) isolates Tier 2 Ngoại lệ & Bẫy');
    assert(practiceViewEl.innerHTML.includes('id="gpDifficultyFilterBar"'), 'Renders #gpDifficultyFilterBar');
    assert(practiceViewEl.innerHTML.includes('id="gpQuestionTierBadge"'), 'Renders #gpQuestionTierBadge');
    assert(practiceViewEl.innerHTML.includes('Bậc 2 · Ngoại lệ &amp; Dễ bẫy') || practiceViewEl.innerHTML.includes('Bậc 2 · Ngoại lệ & Dễ bẫy'), 'Displays Tier 2 badge label');

    // Progress stats stay scoped to active filtered slice (no leakage from other filter tabs)
    gBox.GrammarEngine.setDifficultyFilter(3);
    gBox.GrammarEngine.selectOption(gBox.GrammarEngine.questions[0].correctAnswer);
    gBox.GrammarEngine.setDifficultyFilter(1);
    assert(practiceViewEl.innerHTML.includes('Đã làm <strong class="text-emerald-600 tabular-nums">0</strong>'), 'Filtered Tier 1 counter starts at 0 without leaking Tier 3 progress');
    gBox.GrammarEngine.stopCbtTimer();

    // 16. Stage 1 Grammar Overhaul (real topic counts, unlocked grammarTheoryDatabase, TOC, tables & wordLists, registerGrammarChapter)
    gBox.GrammarEngine.loadTopic('nouns-and-noun-phrases');
    assert.strictEqual(
      gBox.GrammarEngine.getTopicQuestionCount('nouns-and-noun-phrases'),
      gBox.GrammarEngine.allQuestions.length,
      'getTopicQuestionCount returns exact real count instead of hardcoded 50'
    );
    assert(gBox.GrammarEngine.getTotalQuestionBankCount() >= 300, 'getTotalQuestionBankCount totals real question bank across all topics');
    gBox.GrammarEngine.stopCbtTimer();

    gBox.GrammarEngine.loadTopic('present-tenses');
    gBox.GrammarEngine.renderTheoryView();
    assert(theoryViewEl.innerHTML.includes('id="gtQuickTocBar"'), 'Renders #gtQuickTocBar jump bar in theory view');
    assert(theoryViewEl.innerHTML.includes('id="gtTheoryBankSection"'), 'Unlocks #gtTheoryBankSection from grammarTheoryDatabase');
    assert(theoryViewEl.innerHTML.includes('routinely inspect'), 'Displays Signal Words & Collocations from grammarTheoryDatabase');
    gBox.GrammarEngine.stopCbtTimer();

    gBox.GrammarEngine.loadTopic('wish-if-only-would-rather');
    gBox.GrammarEngine.renderTheoryView();
    assert(!theoryViewEl.innerHTML.includes('id="gtTheoryBankSection"'), 'Does not duplicate synthesized entry for EXTRA_TOPICS');
    gBox.GrammarEngine.stopCbtTimer();

    // Verify registerGrammarChapter + tables & wordLists rendering
    gBox.registerGrammarChapter({
      pedagogyBySlug: {
        'present-tenses': {
          ...gBox.getGrammarTopic('present-tenses').pedagogyNotes,
          tables: [{ title: 'Bảng kiểm tra chia ngôi', headers: ['Ngôi', 'Động từ'], rows: [['He/She/It', 'V-s/es']] }],
          wordLists: [{ title: 'Nhóm Stative Verbs', items: [{ word: 'contain', note: 'chứa đựng', en: 'The box contains books.', vi: 'Hộp chứa sách.' }] }]
        }
      }
    });
    gBox.GrammarEngine.loadTopic('present-tenses');
    gBox.GrammarEngine.renderTheoryView();
    assert(theoryViewEl.innerHTML.includes('<table class="gt-mlh-table'), 'Renders HTML table from ped.tables');
    assert(theoryViewEl.innerHTML.includes('He/She/It') && theoryViewEl.innerHTML.includes('Nhóm Stative Verbs'), 'Renders tables & wordLists cleanly');
    gBox.GrammarEngine.stopCbtTimer();

    // 17. Stage 2 Grammar (Chương 1A: Nouns full rules & tables, Possessive Nouns split card, Pronouns 9 groups)
    const posGroup = gBox.grammarGroupsMaster.find(g => g.id === 'parts-of-speech');
    const nounsIdx = posGroup.topics.findIndex(t => t.slug === 'nouns-and-noun-phrases');
    const possIdx = posGroup.topics.findIndex(t => t.slug === 'possessive-nouns');
    assert(nounsIdx >= 0 && possIdx === nounsIdx + 1, 'possessive-nouns placed right after nouns-and-noun-phrases in parts-of-speech');

    gBox.GrammarEngine.loadTopic('nouns-and-noun-phrases');
    gBox.GrammarEngine.renderTheoryView();
    assert(theoryViewEl.innerHTML.includes('passers-by') && theoryViewEl.innerHTML.includes('phenomena'), 'Nouns theory covers compound plurals & Greek/Latin irregular plurals');
    assert(theoryViewEl.innerHTML.includes('<table class="gt-mlh-table'), 'Nouns renders plural & irregular HTML tables');
    gBox.GrammarEngine.stopCbtTimer();

    gBox.GrammarEngine.loadTopic('possessive-nouns');
    assert(gBox.GrammarEngine.allQuestions.length >= 10, 'possessive-nouns has >= 10 questions');
    assert(gBox.GrammarEngine.allQuestions.filter(q => q.type === 'fill_blank').length >= 4, 'possessive-nouns has >= 4 fill_blank drills');
    gBox.GrammarEngine.renderTheoryView();
    assert(theoryViewEl.innerHTML.includes("Shakespeare's") && theoryViewEl.innerHTML.includes('Sở hữu cách kép'), 'possessive-nouns covers double possessive & omitted head nouns');
    gBox.GrammarEngine.stopCbtTimer();

    gBox.GrammarEngine.loadTopic('pronouns-reflexive-possessive');
    gBox.GrammarEngine.renderTheoryView();
    assert(theoryViewEl.innerHTML.includes('each other') && theoryViewEl.innerHTML.includes('Neither of'), 'Pronouns theory covers all 9 groups including reciprocal & distributive');
    gBox.GrammarEngine.stopCbtTimer();

    // 18. Stage 3 Grammar (Chương 1B: Adjectives OSASCOM/the+adj, Adverbs positions/traps/inversion, Articles a/an/the/×)
    gBox.GrammarEngine.loadTopic('adjectives-ing-ed');
    assert(gBox.GrammarEngine.allQuestions.filter(q => q.type === 'fill_blank').length >= 5, 'adjectives-ing-ed has >= 5 fill_blank drills');
    gBox.GrammarEngine.renderTheoryView();
    assert(theoryViewEl.innerHTML.includes('OSASCOM') && theoryViewEl.innerHTML.includes('five-week') && theoryViewEl.innerHTML.includes('the unemployed'), 'Adjectives covers OSASCOM, compound number modifiers & the + adj');
    assert(theoryViewEl.innerHTML.includes('<table class="gt-mlh-table'), 'Adjectives renders OSASCOM & position tables');
    gBox.GrammarEngine.stopCbtTimer();

    gBox.GrammarEngine.loadTopic('adverbs-and-positions');
    assert(gBox.GrammarEngine.allQuestions.filter(q => q.type === 'fill_blank').length >= 5, 'adverbs-and-positions has >= 5 fill_blank drills');
    gBox.GrammarEngine.renderTheoryView();
    assert(theoryViewEl.innerHTML.includes('Manner → Place → Frequency → Time') && theoryViewEl.innerHTML.includes('hardly') && theoryViewEl.innerHTML.includes('Not until'), 'Adverbs covers end-position order, trap pairs & inversion');
    assert(theoryViewEl.innerHTML.includes('<table class="gt-mlh-table'), 'Adverbs renders trap pairs & position tables');
    gBox.GrammarEngine.stopCbtTimer();

    gBox.GrammarEngine.loadTopic('articles-and-quantifiers');
    assert(gBox.GrammarEngine.allQuestions.filter(q => q.type === 'fill_blank').length >= 8, 'articles-and-quantifiers has >= 8 fill_blank drills');
    gBox.GrammarEngine.renderTheoryView();
    assert(theoryViewEl.innerHTML.includes('a European') && theoryViewEl.innerHTML.includes('the Himalayas') && theoryViewEl.innerHTML.includes('in hospital'), 'Articles covers phonetic a/an, geographical the vs × & institutional purpose rules');
    assert(theoryViewEl.innerHTML.includes('<table class="gt-mlh-table'), 'Articles renders geography & institution tables');
    gBox.GrammarEngine.stopCbtTimer();

    // 19. Stage 4 Grammar (Chương 1C: Verb types split card, Linking Verbs, Modals + Modal Perfect, Infinitives, Gerunds)
    assert(gBox.getAllGrammarTopics().length >= 41, 'Stage 4 adds verb-types-and-transitivity (>= 41 canonical topics)');
    const verbGroup = gBox.grammarGroupsMaster.find(g => g.id === 'verb-forms-and-passive');
    const svaIdx = verbGroup.topics.findIndex(t => t.slug === 'subject-verb-agreement');
    const vtIdx = verbGroup.topics.findIndex(t => t.slug === 'verb-types-and-transitivity');
    assert(svaIdx >= 0 && vtIdx === svaIdx + 1, 'verb-types-and-transitivity placed right after subject-verb-agreement');

    gBox.GrammarEngine.loadTopic('verb-types-and-transitivity');
    assert(gBox.GrammarEngine.allQuestions.length >= 10, 'verb-types-and-transitivity has >= 10 questions');
    assert(gBox.GrammarEngine.allQuestions.filter(q => q.type === 'fill_blank').length >= 4, 'verb-types-and-transitivity has >= 4 fill_blank drills');
    gBox.GrammarEngine.renderTheoryView();
    assert(theoryViewEl.innerHTML.includes('lie vs lay') && theoryViewEl.innerHTML.includes('discuss something'), 'verb-types covers transitive/intransitive pairs & preposition rules');
    assert(theoryViewEl.innerHTML.includes('<table class="gt-mlh-table'), 'verb-types renders 6 confused pairs HTML table');
    gBox.GrammarEngine.stopCbtTimer();

    gBox.GrammarEngine.loadTopic('linking-verbs');
    assert(gBox.GrammarEngine.allQuestions.filter(q => q.type === 'fill_blank').length >= 5, 'linking-verbs has >= 5 fill_blank drills');
    gBox.GrammarEngine.renderTheoryView();
    assert(theoryViewEl.innerHTML.includes('go bad') && theoryViewEl.innerHTML.includes('turn + N'), 'linking-verbs covers static/change groups & action-verb contrast');
    gBox.GrammarEngine.stopCbtTimer();

    gBox.GrammarEngine.loadTopic('modal-verbs');
    assert(gBox.GrammarEngine.allQuestions.filter(q => q.type === 'fill_blank').length >= 5, 'modal-verbs has >= 5 fill_blank drills');
    gBox.GrammarEngine.renderTheoryView();
    assert(theoryViewEl.innerHTML.includes("mustn't vs don't have to") && theoryViewEl.innerHTML.includes('Modal Perfect') && theoryViewEl.innerHTML.includes("needn't have + V3"), 'modal-verbs covers Modal Perfect, certainty degrees & need/dare/used to');
    assert(theoryViewEl.innerHTML.includes('<table class="gt-mlh-table'), 'modal-verbs renders Modal Perfect & Certainty tables');
    gBox.GrammarEngine.stopCbtTimer();

    gBox.GrammarEngine.loadTopic('to-infinitive-and-bare-v');
    assert(gBox.GrammarEngine.allQuestions.filter(q => q.type === 'fill_blank').length >= 6, 'to-infinitive-and-bare-v has >= 6 fill_blank drills');
    gBox.GrammarEngine.renderTheoryView();
    assert(theoryViewEl.innerHTML.includes('was made TO') && theoryViewEl.innerHTML.includes('was allowed TO go') && theoryViewEl.innerHTML.includes('OF + O + to V'), 'to-infinitive covers passive bare-V restoration & of/for distinction');
    gBox.GrammarEngine.stopCbtTimer();

    gBox.GrammarEngine.loadTopic('gerunds-v-ing');
    assert(gBox.GrammarEngine.allQuestions.filter(q => q.type === 'fill_blank').length >= 6, 'gerunds-v-ing has >= 6 fill_blank drills');
    gBox.GrammarEngine.renderTheoryView();
    assert(theoryViewEl.innerHTML.includes('look forward to') && theoryViewEl.innerHTML.includes('need / want / require / deserve') && theoryViewEl.innerHTML.includes('remember / forget'), 'gerunds covers TO+V-ing prepositions, passive V-ing & meaning-shift table');
    assert(theoryViewEl.innerHTML.includes('<table class="gt-mlh-table'), 'gerunds renders meaning-shift & preposition HTML tables');
    gBox.GrammarEngine.stopCbtTimer();

    // 20. Stage 5 Grammar (Chương 1D: Phrasal Verbs, Prep Time/Place, New prepositions-after-words split card, TOEIC Prep, Conjunctions)
    assert(gBox.getAllGrammarTopics().length >= 42, 'Stage 5 adds prepositions-after-words (>= 42 canonical topics)');
    const prepGroup = gBox.grammarGroupsMaster.find(g => g.id === 'prepositions-and-conjunctions');
    const prepBaseIdx = prepGroup.topics.findIndex(t => t.slug === 'prepositions-time-place');
    const prepColIdx = prepGroup.topics.findIndex(t => t.slug === 'prepositions-after-words');
    assert(prepBaseIdx >= 0 && prepColIdx === prepBaseIdx + 1, 'prepositions-after-words placed right after prepositions-time-place');

    gBox.GrammarEngine.loadTopic('phrasal-verbs');
    assert(gBox.GrammarEngine.allQuestions.filter(q => q.type === 'fill_blank').length >= 7, 'phrasal-verbs has >= 7 fill_blank drills');
    gBox.GrammarEngine.renderTheoryView();
    assert(theoryViewEl.innerHTML.includes('tore it up') && theoryViewEl.innerHTML.includes('account for'), 'phrasal-verbs covers separable pronoun rule & full MLH reference table');
    assert(theoryViewEl.innerHTML.includes('<table class="gt-mlh-table'), 'phrasal-verbs renders 48+ phrasal verbs HTML table');
    gBox.GrammarEngine.stopCbtTimer();

    gBox.GrammarEngine.loadTopic('prepositions-time-place');
    assert(gBox.GrammarEngine.allQuestions.filter(q => q.type === 'fill_blank').length >= 8, 'prepositions-time-place has >= 8 fill_blank drills');
    gBox.GrammarEngine.renderTheoryView();
    assert(theoryViewEl.innerHTML.includes('in that photo') && theoryViewEl.innerHTML.includes('BY vs UNTIL'), 'prepositions-time-place covers photo/bus/taxi rules, zero-prep & by/until');
    gBox.GrammarEngine.stopCbtTimer();

    gBox.GrammarEngine.loadTopic('prepositions-after-words');
    assert(gBox.GrammarEngine.allQuestions.length >= 10, 'prepositions-after-words has >= 10 questions');
    assert(gBox.GrammarEngine.allQuestions.filter(q => q.type === 'fill_blank').length >= 4, 'prepositions-after-words has >= 4 fill_blank drills');
    gBox.GrammarEngine.renderTheoryView();
    assert(theoryViewEl.innerHTML.includes('ashamed of') && theoryViewEl.innerHTML.includes('preferable to') && theoryViewEl.innerHTML.includes('increase'), 'prepositions-after-words covers Adj/N/V collocations');
    gBox.GrammarEngine.stopCbtTimer();

    gBox.GrammarEngine.loadTopic('advanced-toeic-prepositions');
    assert(gBox.GrammarEngine.allQuestions.filter(q => q.type === 'fill_blank').length >= 5, 'advanced-toeic-prepositions has >= 5 fill_blank drills');
    gBox.GrammarEngine.renderTheoryView();
    assert(theoryViewEl.innerHTML.includes('according to') && theoryViewEl.innerHTML.includes('regarding'), 'advanced-toeic-prepositions covers complex prep vs conjunction table');
    gBox.GrammarEngine.stopCbtTimer();

    gBox.GrammarEngine.loadTopic('coordinating-correlative-conjunctions');
    assert(gBox.GrammarEngine.allQuestions.filter(q => q.type === 'fill_blank').length >= 5, 'coordinating-correlative-conjunctions has >= 5 fill_blank drills');
    gBox.GrammarEngine.renderTheoryView();
    assert(theoryViewEl.innerHTML.includes('Comma Splice') && theoryViewEl.innerHTML.includes('as well as'), 'coordinating-conjunctions covers FANBOYS, S-V agreement & punctuation');
    gBox.GrammarEngine.stopCbtTimer();

    gBox.GrammarEngine.loadTopic('subordinating-conjunctions');
    assert(gBox.GrammarEngine.allQuestions.filter(q => q.type === 'fill_blank').length >= 5, 'subordinating-conjunctions has >= 5 fill_blank drills');
    gBox.GrammarEngine.renderTheoryView();
    assert(theoryViewEl.innerHTML.includes('for fear (that)') && theoryViewEl.innerHTML.includes('Vietlish'), 'subordinating-conjunctions covers 5 groups & future-will rule');
    gBox.GrammarEngine.stopCbtTimer();

    // 21. Stage 6 Grammar (Chương 2: Full 12 tenses split cleanly, Past Perf Cont & Future Perf Cont cards, Spelling & /id/, Sequence)
    assert(gBox.getAllGrammarTopics().length >= 44, 'Stage 6 adds past-perfect-tenses & future-perfect-continuous-tenses (>= 44 canonical topics)');
    const tenseGroup = gBox.grammarGroupsMaster.find(g => g.id === 'verb-tenses');
    const pastIdx = tenseGroup.topics.findIndex(t => t.slug === 'past-tenses');
    const pastPerfIdx = tenseGroup.topics.findIndex(t => t.slug === 'past-perfect-tenses');
    const futIdx = tenseGroup.topics.findIndex(t => t.slug === 'future-tenses');
    const futPerfIdx = tenseGroup.topics.findIndex(t => t.slug === 'future-perfect-continuous-tenses');
    assert(pastIdx >= 0 && pastPerfIdx === pastIdx + 1, 'past-perfect-tenses placed right after past-tenses');
    assert(futIdx >= 0 && futPerfIdx === futIdx + 1, 'future-perfect-continuous-tenses placed right after future-tenses');

    ['present-tenses', 'perfect-tenses', 'past-tenses', 'past-perfect-tenses', 'future-tenses', 'future-perfect-continuous-tenses', 'spelling-pronunciation-endings', 'sequence-of-tenses'].forEach(slug => {
      gBox.GrammarEngine.loadTopic(slug);
      assert(gBox.GrammarEngine.allQuestions.filter(q => q.type === 'fill_blank').length >= 4, `Stage 6 topic "${slug}" has >= 4 fill_blank drills`);
      gBox.GrammarEngine.renderTheoryView();
      assert(theoryViewEl.innerHTML.includes('<table class="gt-mlh-table'), `Stage 6 topic "${slug}" renders structured HTML comparison table`);
      gBox.GrammarEngine.stopCbtTimer();
    });

    gBox.GrammarEngine.loadTopic('past-perfect-tenses');
    assert(gBox.GrammarEngine.allQuestions.length >= 10, 'past-perfect-tenses has >= 10 questions');
    gBox.GrammarEngine.renderTheoryView();
    assert(theoryViewEl.innerHTML.includes('had been + V-ing') && theoryViewEl.innerHTML.includes('No sooner'), 'past-perfect-tenses covers Past Perfect Continuous & inversion');
    gBox.GrammarEngine.stopCbtTimer();

    gBox.GrammarEngine.loadTopic('future-perfect-continuous-tenses');
    assert(gBox.GrammarEngine.allQuestions.length >= 10, 'future-perfect-continuous-tenses has >= 10 questions');
    gBox.GrammarEngine.renderTheoryView();
    assert(theoryViewEl.innerHTML.includes('will have been + V-ing') && theoryViewEl.innerHTML.includes('will be + V-ing'), 'future-perfect-continuous-tenses covers Future Progressive, Future Perfect & Future Perfect Continuous');
    gBox.GrammarEngine.stopCbtTimer();

    gBox.GrammarEngine.loadTopic('spelling-pronunciation-endings');
    gBox.GrammarEngine.renderTheoryView();
    assert(theoryViewEl.innerHTML.includes('wicked') && theoryViewEl.innerHTML.includes('picnicking'), 'spelling-pronunciation-endings covers /ɪd/ adjective exceptions & -ic k rules');
    gBox.GrammarEngine.stopCbtTimer();

    // 22. Stage 7 Grammar (Chương 3A: Relative Clauses prepositions/quantifiers, Reduced Relatives 4 forms, Noun Clauses 5 positions & word order)
    gBox.GrammarEngine.loadTopic('relative-clauses');
    assert(gBox.GrammarEngine.allQuestions.filter(q => q.type === 'fill_blank').length >= 6, 'relative-clauses has >= 6 fill_blank drills');
    gBox.GrammarEngine.renderTheoryView();
    assert(theoryViewEl.innerHTML.includes('without whom') && theoryViewEl.innerHTML.includes('none of which') && theoryViewEl.innerHTML.includes('the name of which'), 'relative-clauses covers prep+whom/which, quantifiers & of which');
    assert(theoryViewEl.innerHTML.includes('<table class="gt-mlh-table'), 'relative-clauses renders HTML contrast table');
    gBox.GrammarEngine.stopCbtTimer();

    gBox.GrammarEngine.loadTopic('reduced-relative-clauses');
    assert(gBox.GrammarEngine.allQuestions.filter(q => q.type === 'fill_blank').length >= 5, 'reduced-relative-clauses has >= 5 fill_blank drills');
    gBox.GrammarEngine.renderTheoryView();
    assert(theoryViewEl.innerHTML.includes('people who saw the accident') && theoryViewEl.innerHTML.includes('for him to play in'), 'reduced-relative-clauses covers single-past-action trap, for+O+to-V & appositives');
    assert(theoryViewEl.innerHTML.includes('<table class="gt-mlh-table'), 'reduced-relative-clauses renders 4-form reduction table');
    gBox.GrammarEngine.stopCbtTimer();

    gBox.GrammarEngine.loadTopic('noun-clauses');
    assert(gBox.GrammarEngine.allQuestions.filter(q => q.type === 'fill_blank').length >= 5, 'noun-clauses has >= 5 fill_blank drills');
    gBox.GrammarEngine.renderTheoryView();
    assert(theoryViewEl.innerHTML.includes('Mệnh đề đồng cách') && theoryViewEl.innerHTML.includes('whose bag this is'), 'noun-clauses covers apposition, 5 functions & word-order rules');
    assert(theoryViewEl.innerHTML.includes('<table class="gt-mlh-table'), 'noun-clauses renders noun vs relative clause HTML table');
    gBox.GrammarEngine.stopCbtTimer();

    // 23. Stage 8 (MLH Ch.3B): Purpose/Reason/Result split card + Adverbial + Concession + Wish/As if/Would rather
    const stage8Topics = gBox.getAllGrammarTopics();
    assert(stage8Topics.length >= 45, `Stage 8 expects >= 45 canonical topics (got ${stage8Topics.length})`);
    const purpTopic = stage8Topics.find(t => t.slug === 'clauses-purpose-reason-result');
    assert(purpTopic && purpTopic.categorySlug === 'clauses', 'clauses-purpose-reason-result belongs to clauses category');
    const clausesGroup = gBox.grammarGroupsMaster.find(g => g.id === 'clauses');
    const advIdx = clausesGroup ? clausesGroup.topics.findIndex(t => t.slug === 'adverbial-clauses') : -1;
    const purpIdx = clausesGroup ? clausesGroup.topics.findIndex(t => t.slug === 'clauses-purpose-reason-result') : -1;
    assert(advIdx >= 0 && purpIdx === advIdx + 1, 'clauses-purpose-reason-result sits immediately after adverbial-clauses in clauses group');

    gBox.GrammarEngine.loadTopic('clauses-purpose-reason-result');
    assert(gBox.GrammarEngine.allQuestions.length >= 10, 'clauses-purpose-reason-result exposes >= 10 bank questions');
    assert(gBox.GrammarEngine.allQuestions.filter(q => q.type === 'fill_blank').length >= 4, 'clauses-purpose-reason-result includes >= 4 fill_blank drills');
    gBox.GrammarEngine.renderTheoryView();
    assert(theoryViewEl.innerHTML.includes('so hot a day'), 'clauses-purpose-reason-result renders so + adj + a/an + N rule');
    assert(theoryViewEl.innerHTML.includes('in that'), 'clauses-purpose-reason-result renders formal reason conjunctive in that');
    assert(theoryViewEl.innerHTML.includes('<table class="gt-mlh-table'), 'clauses-purpose-reason-result renders HTML comparison table');
    gBox.GrammarEngine.stopCbtTimer();

    gBox.GrammarEngine.loadTopic('adverbial-clauses');
    assert(gBox.GrammarEngine.allQuestions.filter(q => q.type === 'fill_blank').length >= 4, 'adverbial-clauses includes >= 4 fill_blank drills');
    gBox.GrammarEngine.stopCbtTimer();

    gBox.GrammarEngine.loadTopic('concession-purpose-clauses');
    assert(gBox.GrammarEngine.allQuestions.filter(q => q.type === 'fill_blank').length >= 4, 'concession-purpose-clauses includes >= 4 fill_blank drills');
    gBox.GrammarEngine.renderTheoryView();
    assert(theoryViewEl.innerHTML.includes('Adj / Adv / Noun'), 'concession-purpose-clauses renders inverted Adj/Adv/Noun + as/though structure');
    assert(theoryViewEl.innerHTML.includes('However'), 'concession-purpose-clauses renders However + adj/adv concession pattern');
    gBox.GrammarEngine.stopCbtTimer();

    gBox.GrammarEngine.loadTopic('wish-if-only-would-rather');
    assert(gBox.GrammarEngine.allQuestions.filter(q => q.type === 'fill_blank').length >= 8, 'wish-if-only-would-rather includes >= 8 fill_blank drills');
    gBox.GrammarEngine.renderTheoryView();
    assert(theoryViewEl.innerHTML.toLowerCase().includes('as if / as though'), 'wish-if-only-would-rather renders As if / As though section');
    assert(theoryViewEl.innerHTML.includes("It's high time"), "wish-if-only-would-rather renders It's high time structure");
    assert(theoryViewEl.innerHTML.includes('would rather'), 'wish-if-only-would-rather renders would rather 1/2 subjects rules');
    assert(theoryViewEl.innerHTML.includes('<table class="gt-mlh-table'), 'wish-if-only-would-rather renders HTML comparison table');
    gBox.GrammarEngine.stopCbtTimer();

    // 24. Stage 9 (MLH Ch.4 & Ch.8): Tag Questions, Sentence Types/Exclamations, Expressions of Quantity + S-V Agreement & Inversion/Cleft
    const stage9Topics = gBox.getAllGrammarTopics();
    assert(stage9Topics.length >= 48, `Stage 9 expects >= 48 canonical topics (got ${stage9Topics.length})`);

    const specialGroup = gBox.grammarGroupsMaster.find(g => g.id === 'special-structures');
    const invIdx = specialGroup ? specialGroup.topics.findIndex(t => t.slug === 'inversion-and-parallelism') : -1;
    const tqIdx = specialGroup ? specialGroup.topics.findIndex(t => t.slug === 'tag-questions') : -1;
    const stIdx = specialGroup ? specialGroup.topics.findIndex(t => t.slug === 'sentence-types-exclamations') : -1;
    assert(invIdx >= 0 && tqIdx === invIdx + 1 && stIdx === tqIdx + 1, 'tag-questions & sentence-types-exclamations sit right after inversion-and-parallelism');

    const partsGroup = gBox.grammarGroupsMaster.find(g => g.id === 'parts-of-speech');
    const artIdx = partsGroup ? partsGroup.topics.findIndex(t => t.slug === 'articles-and-quantifiers') : -1;
    const qtyIdx = partsGroup ? partsGroup.topics.findIndex(t => t.slug === 'expressions-of-quantity') : -1;
    assert(artIdx >= 0 && qtyIdx === artIdx + 1, 'expressions-of-quantity sits immediately after articles-and-quantifiers in parts-of-speech');

    gBox.GrammarEngine.loadTopic('tag-questions');
    assert(gBox.GrammarEngine.allQuestions.length >= 12, 'tag-questions exposes >= 12 bank questions');
    assert(gBox.GrammarEngine.allQuestions.filter(q => q.type === 'fill_blank').length >= 4, 'tag-questions includes >= 4 fill_blank drills');
    gBox.GrammarEngine.renderTheoryView();
    assert(theoryViewEl.innerHTML.includes("aren't I?") && theoryViewEl.innerHTML.includes('shall we?'), 'tag-questions renders 14 exceptions table');
    assert(theoryViewEl.innerHTML.includes('<table class="gt-mlh-table'), 'tag-questions renders HTML comparison table');
    gBox.GrammarEngine.stopCbtTimer();

    gBox.GrammarEngine.loadTopic('sentence-types-exclamations');
    assert(gBox.GrammarEngine.allQuestions.length >= 12, 'sentence-types-exclamations exposes >= 12 bank questions');
    assert(gBox.GrammarEngine.allQuestions.filter(q => q.type === 'fill_blank').length >= 4, 'sentence-types-exclamations includes >= 4 fill_blank drills');
    gBox.GrammarEngine.renderTheoryView();
    assert(theoryViewEl.innerHTML.includes('What awful weather!') && theoryViewEl.innerHTML.includes('Could you tell me'), 'sentence-types-exclamations renders exclamations & indirect question word order');
    assert(theoryViewEl.innerHTML.includes('<table class="gt-mlh-table'), 'sentence-types-exclamations renders 8 basic sentence patterns table');
    gBox.GrammarEngine.stopCbtTimer();

    gBox.GrammarEngine.loadTopic('expressions-of-quantity');
    assert(gBox.GrammarEngine.allQuestions.length >= 12, 'expressions-of-quantity exposes >= 12 bank questions');
    assert(gBox.GrammarEngine.allQuestions.filter(q => q.type === 'fill_blank').length >= 4, 'expressions-of-quantity includes >= 4 fill_blank drills');
    gBox.GrammarEngine.renderTheoryView();
    assert(theoryViewEl.innerHTML.includes('a great deal of') && theoryViewEl.innerHTML.includes('None of them'), 'expressions-of-quantity renders Ch.8 some/any/much/few/all/each rules');
    assert(theoryViewEl.innerHTML.includes('<table class="gt-mlh-table'), 'expressions-of-quantity renders HTML comparison table');
    gBox.GrammarEngine.stopCbtTimer();

    gBox.GrammarEngine.loadTopic('subject-verb-agreement');
    assert(gBox.GrammarEngine.allQuestions.filter(q => q.type === 'fill_blank').length >= 7, 'subject-verb-agreement includes >= 7 fill_blank drills');
    gBox.GrammarEngine.renderTheoryView();
    assert(theoryViewEl.innerHTML.includes('More than one') && theoryViewEl.innerHTML.includes('a pair of scissors'), 'subject-verb-agreement renders 15 S-V agreement rules & pair trap');
    assert(theoryViewEl.innerHTML.includes('<table class="gt-mlh-table'), 'subject-verb-agreement renders 15-rule HTML table');
    gBox.GrammarEngine.stopCbtTimer();

    gBox.GrammarEngine.loadTopic('inversion-and-parallelism');
    assert(gBox.GrammarEngine.allQuestions.filter(q => q.type === 'fill_blank').length >= 4, 'inversion-and-parallelism includes >= 4 fill_blank drills');
    gBox.GrammarEngine.renderTheoryView();
    assert(theoryViewEl.innerHTML.includes('that of') && theoryViewEl.innerHTML.includes('<table class="gt-mlh-table'), 'inversion-and-parallelism renders that/those parallelism & inversion table');
    gBox.GrammarEngine.stopCbtTimer();

    gBox.GrammarEngine.loadTopic('cleft-sentences');
    assert(gBox.GrammarEngine.allQuestions.filter(q => q.type === 'fill_blank').length >= 4, 'cleft-sentences includes >= 4 fill_blank drills');
    gBox.GrammarEngine.renderTheoryView();
    assert(theoryViewEl.innerHTML.includes('What we really need') && theoryViewEl.innerHTML.includes('<table class="gt-mlh-table'), 'cleft-sentences renders pseudo-cleft & 5 emphasis patterns table');
    gBox.GrammarEngine.stopCbtTimer();

    gBox.GrammarEngine.loadTopic('negative-inversion');
    assert(gBox.GrammarEngine.allQuestions.filter(q => q.type === 'fill_blank').length >= 4, 'negative-inversion includes >= 4 fill_blank drills');
    gBox.GrammarEngine.renderTheoryView();
    assert(theoryViewEl.innerHTML.includes('Under no circumstances') && theoryViewEl.innerHTML.includes('<table class="gt-mlh-table'), 'negative-inversion renders Under no circumstances & trap table');
    gBox.GrammarEngine.stopCbtTimer();

    // 25. Stage 10 (MLH Ch.5 & Ch.6): Comprehensive Conditionals (0-3, 2-way Mixed, Unless exceptions, Inversion) & Reported Speech
    gBox.GrammarEngine.loadTopic('conditional-sentences');
    assert(gBox.GrammarEngine.allQuestions.filter(q => q.type === 'fill_blank').length >= 7, 'conditional-sentences includes >= 7 fill_blank drills');
    gBox.GrammarEngine.renderTheoryView();
    assert(theoryViewEl.innerHTML.includes('Provided / Providing (that)') && theoryViewEl.innerHTML.includes("She'd look nicer"), 'conditional-sentences renders Ch.5 III alternatives & unless restrictions');
    assert(theoryViewEl.innerHTML.includes('<table class="gt-mlh-table'), 'conditional-sentences renders 6-row conditional comparison table');
    gBox.GrammarEngine.stopCbtTimer();

    gBox.GrammarEngine.loadTopic('conditional-inversion');
    assert(gBox.GrammarEngine.allQuestions.filter(q => q.type === 'fill_blank').length >= 6, 'conditional-inversion includes >= 6 fill_blank drills');
    gBox.GrammarEngine.renderTheoryView();
    assert(theoryViewEl.innerHTML.includes('Were it not for') && theoryViewEl.innerHTML.includes('Had it not been for'), 'conditional-inversion renders Were it not / Had it not been for patterns');
    assert(theoryViewEl.innerHTML.includes('<table class="gt-mlh-table'), 'conditional-inversion renders inversion HTML table');
    gBox.GrammarEngine.stopCbtTimer();

    gBox.GrammarEngine.loadTopic('reported-speech-variants');
    assert(gBox.GrammarEngine.allQuestions.filter(q => q.type === 'fill_blank').length >= 7, 'reported-speech-variants includes >= 7 fill_blank drills');
    gBox.GrammarEngine.renderTheoryView();
    assert(theoryViewEl.innerHTML.includes('5 TRƯỜNG HỢP KHÔNG LÙI THÌ') && theoryViewEl.innerHTML.includes('called me a liar') && theoryViewEl.innerHTML.includes("in two days' time"), 'reported-speech-variants renders 5 no-backshift exceptions, exclamations & 13 adverb shifts');
    assert(theoryViewEl.innerHTML.includes('<table class="gt-mlh-table'), 'reported-speech-variants renders tense/adverb shift HTML table');
    gBox.GrammarEngine.stopCbtTimer();

    // 26. Stage 11 (MLH Ch.7, Ch.9 & Appendix): Passive Voice (10 tenses + 8 special), Causative, Word Formations + Idioms/Styles/Irregular Verbs
    const stage11Topics = gBox.getAllGrammarTopics();
    assert(stage11Topics.length >= 49, `Stage 11 expects >= 49 canonical topics (got ${stage11Topics.length})`);
    const advGroup = gBox.grammarGroupsMaster.find(g => g.id === 'advanced-vstep-modifiers');
    const linkIdx = advGroup ? advGroup.topics.findIndex(t => t.slug === 'linking-verbs') : -1;
    const idiomIdx = advGroup ? advGroup.topics.findIndex(t => t.slug === 'idioms-styles-and-irregular-verbs') : -1;
    assert(linkIdx >= 0 && idiomIdx === linkIdx + 1, 'idioms-styles-and-irregular-verbs sits immediately after linking-verbs');

    gBox.GrammarEngine.loadTopic('idioms-styles-and-irregular-verbs');
    assert(gBox.GrammarEngine.allQuestions.length >= 14, 'idioms-styles-and-irregular-verbs exposes >= 14 bank questions');
    assert(gBox.GrammarEngine.allQuestions.filter(q => q.type === 'fill_blank').length >= 4, 'idioms-styles-and-irregular-verbs includes >= 4 fill_blank drills');
    gBox.GrammarEngine.renderTheoryView();
    assert(theoryViewEl.innerHTML.includes('take account of') && theoryViewEl.innerHTML.includes('gave careful thought to') && theoryViewEl.innerHTML.includes('A – B – C'), 'idioms-styles-and-irregular-verbs renders idioms, styles & 4-group irregular verb table');
    assert(theoryViewEl.innerHTML.includes('<table class="gt-mlh-table'), 'idioms-styles-and-irregular-verbs renders HTML table');
    gBox.GrammarEngine.stopCbtTimer();

    gBox.GrammarEngine.loadTopic('passive-voice');
    assert(gBox.GrammarEngine.allQuestions.filter(q => q.type === 'fill_blank').length >= 8, 'passive-voice includes >= 8 fill_blank drills');
    gBox.GrammarEngine.renderTheoryView();
    assert(theoryViewEl.innerHTML.includes('The problem was explained to us') && theoryViewEl.innerHTML.includes('8 Dạng Bị động Đặc biệt'), 'passive-voice renders all 8 special passive structures & explain/suggest trap');
    assert(theoryViewEl.innerHTML.includes('<table class="gt-mlh-table'), 'passive-voice renders 10-tense passive table');
    gBox.GrammarEngine.stopCbtTimer();

    gBox.GrammarEngine.loadTopic('causative-structures');
    assert(gBox.GrammarEngine.allQuestions.filter(q => q.type === 'fill_blank').length >= 6, 'causative-structures includes >= 6 fill_blank drills');
    gBox.GrammarEngine.renderTheoryView();
    assert(theoryViewEl.innerHTML.includes('We had all our money stolen') && theoryViewEl.innerHTML.includes('<table class="gt-mlh-table'), 'causative-structures renders active/passive causative & misfortune meaning');
    gBox.GrammarEngine.stopCbtTimer();

    gBox.GrammarEngine.loadTopic('word-formations-and-forms');
    assert(gBox.GrammarEngine.allQuestions.filter(q => q.type === 'fill_blank').length >= 8, 'word-formations-and-forms includes >= 8 fill_blank drills');
    gBox.GrammarEngine.renderTheoryView();
    assert(theoryViewEl.innerHTML.includes('outnumber') && theoryViewEl.innerHTML.includes('well-prepared') && theoryViewEl.innerHTML.includes('<table class="gt-mlh-table'), 'word-formations-and-forms renders prefix/suffix tables & compound adjectives');
    gBox.GrammarEngine.stopCbtTimer();

    // 27. Stage 12: 49/49 Full 3-Tier Coverage, fill_blank >= 2, Zero Duplicates, and 10 Split/Added Topic Bank Audit
    const stage12Topics = gBox.getAllGrammarTopics();
    assert.strictEqual(stage12Topics.length, 49, `Stage 12 expects exactly 49 canonical topics (got ${stage12Topics.length})`);
    const globalStemOwners = new Map();
    const NEW_OR_SPLIT_SLUGS = [
      'possessive-nouns',
      'verb-types-and-transitivity',
      'prepositions-after-words',
      'past-perfect-tenses',
      'future-perfect-continuous-tenses',
      'clauses-purpose-reason-result',
      'tag-questions',
      'sentence-types-exclamations',
      'expressions-of-quantity',
      'idioms-styles-and-irregular-verbs'
    ];
    stage12Topics.forEach(t => {
      gBox.GrammarEngine.loadTopic(t.slug);
      const qs = gBox.GrammarEngine.allQuestions;
      const fills = qs.filter(q => q.type === 'fill_blank');
      const mcqs = qs.filter(q => q.type !== 'fill_blank');
      const t1 = qs.filter(q => q.tier === 1).length;
      const t2 = qs.filter(q => q.tier === 2).length;
      const t3 = qs.filter(q => q.tier === 3).length;
      assert(fills.length >= 2, `Stage 12: "${t.slug}" needs >= 2 fill_blank (got ${fills.length})`);
      assert(t1 > 0 && t2 > 0 && t3 > 0, `Stage 12: "${t.slug}" must cover all 3 tiers (got [${t1},${t2},${t3}])`);
      assert.strictEqual(qs[0].tier, 1, `Stage 12: "${t.slug}" must start at Tier 1`);
      if (NEW_OR_SPLIT_SLUGS.includes(t.slug)) {
        assert(mcqs.length >= 6 && fills.length >= 4, `Stage 12 new/split card "${t.slug}" needs >= 6 MCQs and >= 4 fill_blank (got ${mcqs.length}/${fills.length})`);
      }
      const localSeen = new Set();
      qs.forEach(q => {
        const stem = String(q.questionText || q.q || '').trim().toLowerCase().replace(/\s+/g, ' ');
        assert(!localSeen.has(stem), `Stage 12: duplicate question inside "${t.slug}": ${stem.slice(0, 60)}`);
        localSeen.add(stem);
        assert(!globalStemOwners.has(stem) || globalStemOwners.get(stem) === t.slug, `Stage 12: cross-topic duplicate between "${globalStemOwners.get(stem)}" and "${t.slug}": ${stem.slice(0, 60)}`);
        globalStemOwners.set(stem, t.slug);
      });
      gBox.GrammarEngine.stopCbtTimer();
    });

    // 28. Stage 13: Full 49/49 Roadmap Sync (TOEIC 10 stages + CEFR A1-C2 + Foundations + Multi-Skill SRS + Backward Compatibility)
    const rm = gBox.PersonalizedRoadmapEngine;
    assert(rm && Array.isArray(rm.roadmapStages) && Array.isArray(rm.cefrStages), 'PersonalizedRoadmapEngine initialized in Stage 13');
    const toeicGrammarSlugs = new Set();
    rm.roadmapStages.forEach(st => (st.nodes || []).forEach(n => {
      if (n.creditType === 'grammar' && Array.isArray(n.topics)) n.topics.forEach(tp => tp?.slug && toeicGrammarSlugs.add(tp.slug));
    }));
    const cefrGrammarSlugs = new Set();
    rm.cefrStages.forEach(st => (st.steps || []).forEach(s => {
      if (s.action === 'grammar-group' && Array.isArray(s.topics)) s.topics.forEach(tp => tp?.slug && cefrGrammarSlugs.add(tp.slug));
    }));
    stage12Topics.forEach(t => {
      assert(toeicGrammarSlugs.has(t.slug), `Stage 13: canonical slug "${t.slug}" missing in TOEIC roadmapStages`);
      assert(cefrGrammarSlugs.has(t.slug), `Stage 13: canonical slug "${t.slug}" missing in CEFR cefrStages`);
    });

    // Option B invariants: standalone 260 TOEIC nodes / 192 CEFR steps, 0 optional grammar topics, 0 duplicate IDs, tier ordering
    const toeicAllNodes = rm.roadmapStages.flatMap(st => st.nodes || []);
    const cefrAllSteps = rm.cefrStages.flatMap(st => st.steps || []);
    assert.strictEqual(toeicAllNodes.length, 260, `Option B: TOEIC total nodes should be 260 (got ${toeicAllNodes.length})`);
    assert.strictEqual(cefrAllSteps.length, 192, `Option B: CEFR total steps should be 192 (got ${cefrAllSteps.length})`);
    assert.strictEqual(new Set(toeicAllNodes.map(n => n.id)).size, 260, 'Option B: zero duplicate TOEIC node IDs');
    assert.strictEqual(new Set(cefrAllSteps.map(s => s.id)).size, 192, 'Option B: zero duplicate CEFR step IDs');
    const cefrGramSteps = cefrAllSteps.filter(s => s.action === 'grammar-group');
    assert.strictEqual(cefrGramSteps.length, 49, `Option B: CEFR standalone grammar steps should equal 49 (got ${cefrGramSteps.length})`);
    const optionalFound = [
      ...toeicAllNodes.flatMap(n => n.topics || []),
      ...cefrGramSteps.flatMap(s => s.topics || [])
    ].filter(tp => tp && tp.optional);
    assert.strictEqual(optionalFound.length, 0, `Option B: zero optional grammar topics expected, found ${optionalFound.length}`);

    const toeicSlugIdx = sl => toeicAllNodes.findIndex(n => n.creditType === 'grammar' && (n.topics || []).some(t => t.slug === sl));
    const cefrSlugIdx = sl => cefrAllSteps.findIndex(s => s.action === 'grammar-group' && (s.topics || []).some(t => t.slug === sl));
    assert(toeicSlugIdx('verb-types-and-transitivity') < toeicSlugIdx('passive-voice'), 'Option B TOEIC: verb-types before passive-voice');
    assert(toeicSlugIdx('verb-types-and-transitivity') < toeicSlugIdx('to-infinitive-and-bare-v'), 'Option B TOEIC: verb-types before to-infinitive');
    assert(cefrSlugIdx('verb-types-and-transitivity') < cefrSlugIdx('passive-voice'), 'Option B CEFR: verb-types before passive-voice');
    assert(cefrSlugIdx('verb-types-and-transitivity') < cefrSlugIdx('to-infinitive-and-bare-v'), 'Option B CEFR: verb-types before to-infinitive');
    assert(toeicSlugIdx('perfect-tenses') < toeicSlugIdx('future-perfect-continuous-tenses'), 'Option B TOEIC: perfect-tenses before future-perfect-continuous');
    assert(cefrSlugIdx('perfect-tenses') < cefrSlugIdx('future-perfect-continuous-tenses'), 'Option B CEFR: perfect-tenses before future-perfect-continuous');
    assert(!rm.roadmapStages[0].nodes.some(n => (n.topics || []).some(t => t.slug === 'expressions-of-quantity' || t.slug === 'prepositions-after-words')), 'Option B TOEIC: no B1+ quantity/prep colls in Stage 1');
    assert(!rm.cefrStages[0].steps.some(s => (s.topics || []).some(t => t.slug === 'expressions-of-quantity' || t.slug === 'prepositions-after-words')), 'Option B CEFR: no B1+ quantity/prep colls in A1');
    const concStage = rm.roadmapStages.find(st => (st.nodes || []).some(n => n.creditType === 'grammar' && (n.topics || []).some(t => t.slug === 'concession-purpose-clauses')));
    assert(concStage && concStage.stageId >= 7, 'Option B TOEIC: concession-purpose-clauses moved to Stage >= 7');

    // Backward-compatibility check: legacy user passed core Stage 1 & 2 slugs BEFORE optional split topics were attached
    rm.getActiveUser = () => ({ id: 'legacy-u1', completedNodes: ['t1_g1', 't2_g1'] });
    const legacyMastered = {};
    [
      'nouns-and-noun-phrases', 'pronouns-reflexive-possessive', 'articles-and-quantifiers', 'present-tenses',
      'past-tenses', 'future-tenses', 'adjectives-ing-ed', 'adverbs-and-positions', 'prepositions-time-place'
    ].forEach(sl => { legacyMastered[sl] = { bestPct: 90, passed: true }; });
    gBox.localStorage.setItem('grammar_mastered_topics_v1_legacy-u1', JSON.stringify(legacyMastered));
    const t1g1Node = rm.roadmapStages[0].nodes.find(n => n.id === 't1_g1');
    const t1g1Prog = rm.getToeicNodeProgress(t1g1Node, rm.roadmapStages[0]);
    assert.strictEqual(t1g1Prog.met, true, 'Stage 13 backward-compat: t1_g1 stays met when core nouns-and-noun-phrases >= 80% without optional possessive-nouns');
    const earnedIds = rm._collectEarnedToeicCreditIds(['t1_g1', 't2_g1']);
    ['t1_g1', 't1_g3', 't2_g1', 't2_g2', 't2_g4', 't2_g5'].forEach(nid => {
      assert(earnedIds.includes(nid), `Stage 13 backward-compat: TOEIC node "${nid}" stays credited without re-locking`);
    });
    const cefrA1Gram = rm.cefrStages[0].steps.find(s => s.id === 'cefr_a1_gram');
    assert.strictEqual(rm.getCefrStepProgress(cefrA1Gram, rm.cefrStages[0]).met, true, 'Stage 13 backward-compat: CEFR A1 grammar remains met');
    const syncedCefr = rm.syncCefrCredits();
    assert(syncedCefr.includes('cefr_a1_gram') && syncedCefr.includes('cefr_a2_gram'), 'Stage 13 backward-compat: syncCefrCredits unlocks/preserves legacy A1-A2 grammar steps');

    // Multi-skill SRS debt picks up wrong answers from newly split topics in BOTH TOEIC and CEFR stages
    gBox.localStorage.setItem('grammar_progress_legacy-u1_possessive-nouns', JSON.stringify({ questionStatusMap: { 1: 'incorrect', 2: 'incorrect', 3: 'correct' } }));
    gBox.localStorage.setItem('grammar_progress_legacy-u1_clauses-purpose-reason-result', JSON.stringify({ questionStatusMap: { 1: 'incorrect' } }));
    const toeicSrsStage1 = rm.getMultiSkillSrsDebt(rm.roadmapStages[0]);
    assert.strictEqual(toeicSrsStage1.grammarDebt, 2, `Stage 13 SRS: TOEIC Stage 1 collects wrong answers from possessive-nouns (got ${toeicSrsStage1.grammarDebt})`);
    assert.strictEqual(toeicSrsStage1.firstGrammarSlug, 'possessive-nouns', 'Stage 13 SRS: firstGrammarSlug targets possessive-nouns');
    const cefrB2Srs = rm.getMultiSkillSrsDebt(rm.cefrStages[3]);
    assert.strictEqual(cefrB2Srs.grammarDebt, 1, `Stage 13 SRS: CEFR B2 collects wrong answers from clauses-purpose-reason-result (got ${cefrB2Srs.grammarDebt})`);

    // 29. Stage 14: Dashboard bank.grammar (1293), #grammarGroupSelect (8 chapters / 49 lessons), Random Review & Mini Test 15 (MCQ + fill_blank)
    const indexHtml = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
    assert(!indexHtml.includes('30 chủ đề'), 'Stage 14: stale "(30 chủ đề)" removed from index.html');
    assert(indexHtml.includes('Tất cả 8 chuyên đề (49 bài)'), 'Stage 14: #grammarGroupSelect shows 8 chapters / 49 topics');
    (gBox.grammarGroupsMaster || []).forEach(gr => {
      assert(indexHtml.includes(`value="${gr.id}"`), `Stage 14: #grammarGroupSelect has option "${gr.id}"`);
      assert(indexHtml.includes(`${gr.topics.length} bài)`), `Stage 14: #grammarGroupSelect lists ${gr.topics.length} bài for ${gr.id}`);
    });

    const mockDom = new Map();
    const makeDomNode = id => {
      const node = {
        id,
        textContent: '',
        innerHTML: '',
        value: '',
        style: {},
        disabled: false,
        children: [],
        dataset: {},
        className: '',
        classList: {
          _s: new Set(['hidden']),
          add(...c) { c.forEach(x => this._s.add(x)); },
          remove(...c) { c.forEach(x => this._s.delete(x)); },
          toggle(c, force) {
            if (force === undefined) { this._s.has(c) ? this._s.delete(c) : this._s.add(c); }
            else if (force) this._s.add(c);
            else this._s.delete(c);
          },
          contains(c) { return this._s.has(c); }
        },
        appendChild(ch) { this.children.push(ch); },
        querySelectorAll() { return []; },
        querySelector() { return null; },
        addEventListener() {},
        removeEventListener() {},
        setAttribute() {},
        getAttribute() { return null; },
        scrollIntoView() {},
        remove() {},
        focus() {}
      };
      mockDom.set(id, node);
      return node;
    };
    const origGetEl = gBox.document.getElementById;
    gBox.document.readyState = 'loading';
    gBox.document.body = { classList: { add() {}, remove() {} } };
    gBox.document.getElementById = id => mockDom.get(id) || origGetEl(id) || makeDomNode(id);
    gBox.document.createElement = () => makeDomNode('dyn');
    gBox.document.querySelector = () => null;
    gBox.navigator = gBox.navigator || { userAgent: 'node-test' };

    [
      'js/app-core.bundle.js',
      'js/core-takenote-engine.js',
      'js/core-exam-dashboard.js',
      'js/core-auth-engine.js',
      'js/core-dictionary-copy.js',
      'js/core-study-sync-pwa.js'
    ].forEach(rel => loadInto(rel, gBox));

    const totals = gBox.getDynamicQuestionBankTotals();
    assert.strictEqual(totals.grammar, 1293, `Stage 14: bank.grammar equals 1293 (got ${totals.grammar})`);
    gBox.updateDashboardMetrics();
    assert.strictEqual(mockDom.get('skillBankTotalGrammar').textContent, 'Ngân hàng: 1293 câu', 'Stage 14: skillBankTotalGrammar synced to 1293');
    assert.strictEqual(mockDom.get('ring-grammar-cnt').textContent, '0/1293', 'Stage 14: ring-grammar-cnt synced to 0/1293');

    gBox.renderAllGrammarGroups();
    const groupsHtml = mockDom.get('grammarAllGroupsContainer').innerHTML;
    (gBox.grammarGroupsMaster || []).forEach(gr => {
      assert(groupsHtml.includes(`groupId: '${gr.id}'`), `Stage 14: Ôn tập / Mini Test buttons wire groupId "${gr.id}"`);
    });

    // Verify all 8 chapters' Random Review (20/30/50) & Mini Test (15) draw strictly from that chapter's topics (including new/split topics) & support fill_blank + mcq
    for (const gr of gBox.grammarGroupsMaster || []) {
      await gBox.startQuickQuiz('grammar', `Mini Test: ${gr.title}`, 15, { groupId: gr.id });
      assert.strictEqual(mockDom.get('quizProgressLabel').textContent, 'Câu hỏi 1 / 15', `Stage 14: Mini Test 15 opens cleanly for ${gr.id}`);

      await gBox.startQuickQuiz('grammar', `Ôn tập 50 câu: ${gr.title}`, 50, { groupId: gr.id });
      assert.strictEqual(mockDom.get('quizProgressLabel').textContent, 'Câu hỏi 1 / 50', `Stage 14: Ôn tập 50 câu opens cleanly for ${gr.id}`);
    }

    // Verify mixed MCQ + fill_blank rendering and grading across a newly split topic's chapter (Chapter 1: possessive-nouns / Stage 2 parts-of-speech)
    await gBox.startQuickQuiz('grammar', 'Ôn tập 50 câu: 2. Từ loại', 150, { groupId: 'parts-of-speech' });
    const countMatch = (mockDom.get('quizProgressLabel').textContent || '').match(/\/\s*(\d+)/);
    const totalRendered = countMatch ? Number(countMatch[1]) : 0;
    assert(totalRendered >= 120, `Stage 14: parts-of-speech pool includes all topics & split lessons (${totalRendered} questions)`);

    let sawFillBlank = false;
    let sawMcq = false;
    let posStemFound = false;
    let fillGradedOnce = false;
    const posStems = new Set(gBox.GrammarEngine.getTopicQuestions('possessive-nouns').map(q => q.questionText));
    for (let i = 0; i < totalRendered; i++) {
      const qHtml = mockDom.get('quizQuestionText').textContent || '';
      const optsHtml = mockDom.get('quizOptionsContainer').innerHTML || '';
      if (posStems.has(qHtml)) posStemFound = true;
      if (optsHtml.includes('id="quickQuizFillForm"')) {
        sawFillBlank = true;
        if (!fillGradedOnce) {
          fillGradedOnce = true;
          gBox.submitQuickQuizFillAnswer(null, '__wrong_fill_test__');
          assert(!mockDom.get('quizExplanationBox').classList.contains('hidden'), 'Stage 14: fill_blank submission reveals explanation box');
        }
      } else if (mockDom.get('quizOptionsContainer').children.length >= 2) {
        sawMcq = true;
      }
      if (i < totalRendered - 1) gBox.nextQuizQuestion();
    }
    assert(posStemFound, 'Stage 14: newly split topic "possessive-nouns" question appears inside Chapter 2 Random Review pool');
    assert(sawFillBlank && sawMcq, `Stage 14: quick quiz cleanly mixes & renders fill_blank (${sawFillBlank}) and mcq (${sawMcq}) without throwing`);

    // 30. Stage 15: Satellite links (GrammarMicroStudio HOOKS[].slug), Formula Bookmarks (VietScholarFolio gr_/qf_), Scoped Storage & Guest/Multi-Account Sync (AuthSyncManager + EtsAdaptiveScorer)
    gBox.sessionStorage = gBox.sessionStorage || { getItem: () => null, setItem() {}, removeItem() {} };
    gBox.document.hidden = true;
    gBox.scrollTo = () => {};
    gBox.history = gBox.history || { pushState() {}, replaceState() {} };
    gBox.fetch = async () => ({ ok: false, json: async () => ({}) });

    loadInto('js/scoped-storage.js', gBox);
    loadInto('js/grammar-micro-studio.js', gBox);
    loadInto('js/viet-scholar-folio.js', gBox);
    loadInto('js/auth-sync-manager.js', gBox);
    loadInto('js/ets-adaptive-scorer.js', gBox);

    // 30a. GrammarMicroStudio hooks -> 100% resolve cleanly to real topics + pick/open work without errors
    const hooks = gBox.GrammarMicroStudio.getHooks();
    assert(hooks.length >= 12, 'Stage 15: GrammarMicroStudio exposes >= 12 hooks');
    hooks.forEach(h => {
      assert(gBox.getGrammarTopic(h.slug), `Stage 15: GrammarMicroStudio hook slug "${h.slug}" exists in grammarDatabase`);
    });
    makeDomNode('grammarMicroStudioWrap');
    gBox.GrammarMicroStudio.init();
    gBox.GrammarMicroStudio.pick(1);
    assert(mockDom.get('grammarMicroStudioWrap').innerHTML.includes('Xem bí kíp chuyên đề'), 'Stage 15: GrammarMicroStudio pick renders feedback & CTAs');
    gBox.GrammarMicroStudio.open('theory');
    assert(gBox.GrammarEngine.topic && gBox.GrammarEngine.topic.slug === hooks[0].slug, 'Stage 15: GrammarMicroStudio open(theory) opens target topic');

    // 30b. Saved formula bookmarks resolve gr_... & qf_..., prune orphaned IDs, and render clickable formula chips in VietScholarFolio
    const nbSlot = makeDomNode('vietUnifiedNotebookSlot');
    gBox.currentUserAccount = null;
    gBox.GrammarEngine.reloadForActiveUser();
    gBox.GrammarEngine.toggleFormulaBookmark('gr_present-tenses_0');
    gBox.GrammarEngine.toggleFormulaBookmark('qf_possessive-nouns_0');
    gBox.GrammarEngine.savedBookmarks.formulas.push('gr_nonexistent-orphan_99');
    const resolvedEntries = gBox.GrammarEngine.getSavedFormulaEntries();
    assert.strictEqual(resolvedEntries.length, 2, 'Stage 15: resolved gr_ + qf_ bookmarks while pruning orphaned formula ID');
    assert(!gBox.GrammarEngine.savedBookmarks.formulas.includes('gr_nonexistent-orphan_99'), 'Stage 15: orphaned formula bookmark cleaned');
    gBox.VietScholarFolio.setNotebookTab('grammar');
    assert(!nbSlot.innerHTML.includes('gr_present-tenses_0') && !nbSlot.innerHTML.includes('qf_possessive-nouns_0'), 'Stage 15: VietScholarFolio displays human-readable formulas instead of raw gr_/qf_ IDs');
    assert(nbSlot.innerHTML.includes("navigateToTheory('possessive-nouns')"), 'Stage 15: saved formula chip links directly to possessive-nouns theory');

    // 30c. Guest -> User migration & Account A <-> Account B <-> Guest strict namespace isolation
    gBox.state = gBox.state || {};
    gBox.state.grammarDone = 3;
    gBox.state.grammarTotalAnswers = 4;
    gBox.state.grammarCorrectAnswers = 3;
    gBox.savedGrammarNotes = [{ q: 'Guest question Q1', ans: 'is', step: 'Guest tip' }];
    gBox.localStorage.setItem('grammar_progress_guest_possessive-nouns', JSON.stringify({ questionStatusMap: { 1: 'correct', 2: 'incorrect' }, currentQuestionIndex: 2 }));
    gBox.localStorage.setItem('grammar_mastered_topics_v1_guest', JSON.stringify({ 'possessive-nouns': { bestPct: 85, passed: true } }));
    gBox.AuthSyncManager.saveUserData();

    // Sign in as User 1 from Guest -> carries over Guest progress cleanly
    await gBox.AuthSyncManager.onAccountChange({ id: 'google_u1', name: 'User One' });
    assert(gBox.localStorage.getItem('grammar_progress_google_u1_possessive-nouns') !== null, 'Stage 15: Guest grammar_progress migrated to google_u1 on sign-in');
    assert(JSON.parse(gBox.localStorage.getItem('grammar_mastered_topics_v1_google_u1') || '{}')['possessive-nouns']?.passed === true, 'Stage 15: Guest grammar_mastered_topics_v1 migrated to google_u1');
    assert(gBox.savedGrammarNotes.some(n => n.q === 'Guest question Q1'), 'Stage 15: Guest savedGrammarNotes preserved on sign-in');
    assert(gBox.GrammarEngine.savedBookmarks.formulas.includes('qf_possessive-nouns_0'), 'Stage 15: Guest formula bookmarks preserved on sign-in');

    // Switch User 1 -> User 2 -> strict isolation (no User 1 leak into User 2, including IRT grammarTotalAnswers & formulas)
    await gBox.AuthSyncManager.onAccountChange({ id: 'acc-u2', name: 'User Two' });
    assert.strictEqual(gBox.localStorage.getItem('grammar_progress_acc-u2_possessive-nouns'), null, 'Stage 15: acc-u2 has isolated empty grammar_progress');
    assert.strictEqual(gBox.savedGrammarNotes.length, 0, 'Stage 15: savedGrammarNotes reset cleanly when switching to acc-u2');
    assert.strictEqual(gBox.GrammarEngine.savedBookmarks.formulas.length, 0, 'Stage 15: formula bookmarks isolated per account');
    assert.strictEqual(gBox.state.grammarTotalAnswers, 0, 'Stage 15: grammarTotalAnswers reset cleanly on account switch');

    // Switch back to User 1 -> User 1's grammar data intact + EtsAdaptiveScorer reads cleanly
    await gBox.AuthSyncManager.onAccountChange({ id: 'google_u1', name: 'User One' });
    assert.strictEqual(gBox.state.grammarTotalAnswers, 4, 'Stage 15: switching back to google_u1 restores grammarTotalAnswers');
    assert(gBox.savedGrammarNotes.some(n => n.q === 'Guest question Q1'), 'Stage 15: switching back restores savedGrammarNotes');
    assert.strictEqual(gBox.GrammarEngine.getSavedFormulaEntries().length, 2, 'Stage 15: switching back restores saved formula entries');

    // Scoped diagnostic scorer test + logout to clean Guest
    gBox.localStorage.setItem('cung_dang_diagnostic_results_google_u1', JSON.stringify({ listening: 320, reading: 310 }));
    const fc = gBox.EtsAdaptiveScorer.calculateForecast();
    assert(fc.hasData && fc.reading.answered === 4, `Stage 15: EtsAdaptiveScorer combines scoped diagnostic & grammarTotalAnswers (got ${fc.reading.answered})`);
    gBox.AuthSyncManager.onLogout();
    assert.strictEqual(gBox.state.grammarDone, 0, 'Stage 15: onLogout resets memory state cleanly');
    assert.strictEqual(gBox.EtsAdaptiveScorer.calculateForecast().hasData, false, 'Stage 15: onLogout isolates previous user diagnostic results');

    // 31. Stage 16 + Stage 22 + Stage 30: Strict grammar load order, minified bundle + .map parity, lazy-bundle URLs in index.html & sw.js
    const swSrc = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
    const { BUNDLES: g30Bundles } = require(path.join(ROOT, 'scripts', 'build-js.js'));
    const grammarBundleDef = g30Bundles.find(b => b.name === 'grammar');
    const orderedGrammarSources = [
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
    ];
    assert.deepStrictEqual(grammarBundleDef.files, orderedGrammarSources, 'Stage 22/30: grammar bundle maintains valid dependency order');
    const grammarBundleSrc = fs.readFileSync(path.join(ROOT, 'js', 'dist', 'grammar.bundle.js'), 'utf8');
    assert(grammarBundleSrc.includes('//# sourceMappingURL=grammar.bundle.js.map'), 'Stage 30: grammar.bundle.js links its source map');

    const orderedBundles = [
      { base: '/js/dist/grammar.bundle.js', lazy: true },
      { base: '/js/dist/vocab-dict.bundle.js', lazy: true },
      { base: '/js/dist/listening-roadmap.bundle.js', lazy: true },
      { base: '/js/dist/core-ui.bundle.js', lazy: false },
      { base: '/js/dist/app-shell.bundle.js', lazy: false }
    ];
    let prevBootPos = -1;
    orderedBundles.forEach(({ base, lazy }) => {
      const escBase = base.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      if (lazy) {
        assert(!new RegExp(`<script\\b[^>]*src=["'][^"']*${escBase}`, 'i').test(indexHtml),
          `Stage 30: lazy bundle "${base}" must NOT be loaded via <script src> on boot`);
        const mLazy = indexHtml.match(new RegExp(`['"](${escBase}(?:\\?v=[^"']+)?)['"]`));
        assert(mLazy, `Stage 30: index.html DocumentToolkit._bundleUrls includes "${base}"`);
        assert(swSrc.includes(`'${mLazy[1]}'`), `Stage 30: sw.js ASSETS_TO_CACHE matches lazy bundle "${mLazy[1]}"`);
      } else {
        const mBoot = indexHtml.match(new RegExp(`<script\\s+src="(${escBase}(?:\\?v=[^"]+)?)"\\s+defer>`, 'i'));
        assert(mBoot, `Stage 30: boot bundle "${base}" loads with defer in index.html`);
        const pos = indexHtml.indexOf(mBoot[0]);
        assert(pos > prevBootPos, `Stage 30: boot bundle "${base}" appears in valid dependency order`);
        prevBootPos = pos;
        assert(swSrc.includes(`'${mBoot[1]}'`), `Stage 22/30: sw.js ASSETS_TO_CACHE matches exact cache-busted entry "${mBoot[1]}"`);
      }
    });

    const cacheBlock = (swSrc.match(/ASSETS_TO_CACHE\s*=\s*\[([\s\S]*?)\]/) || [])[1] || '';
    const cachedUrls = (cacheBlock.match(/'([^']+)'/g) || []).map(s => s.slice(1, -1));
    assert(cachedUrls.length >= 25, `Stage 22: sw.js ASSETS_TO_CACHE covers >= 25 assets (got ${cachedUrls.length})`);
    cachedUrls.forEach(u => {
      const clean = u.split('?')[0].replace(/^\//, '');
      if (clean) assert(fs.existsSync(path.join(ROOT, clean)), `Stage 16: cached asset exists on disk: ${u}`);
    });
    if (fs.existsSync(path.join(ROOT, 'www'))) {
      orderedGrammarSources.filter(s => s.startsWith('js/grammar-')).forEach(rel => {
        assert(fs.existsSync(path.join(ROOT, 'www', rel)), `Stage 16: www/ contains ${rel}`);
      });
      orderedBundles.forEach(({ base }) => {
        const rel = base.replace(/^\//, '');
        assert(fs.existsSync(path.join(ROOT, 'www', rel)), `Stage 22: www/ contains ${rel}`);
      });
      assert.strictEqual(fs.readFileSync(path.join(ROOT, 'www', 'sw.js'), 'utf8'), swSrc, 'Stage 16: www/sw.js is identical to root sw.js');
      assert.strictEqual(fs.readFileSync(path.join(ROOT, 'www', 'index.html'), 'utf8'), indexHtml, 'Stage 16: www/index.html is identical to root index.html');
    }

    // 32. Stage 17: Full 49/49 Topic Stress-Test (Theory + TOC + Examples + Audio + MCQ + fill_blank + 3 Tiers) & 100% Mai Lan Huong 9-Chapter Cross-Audit
    let spokenCount = 0;
    gBox.AudioService = { playWord() { spokenCount++; } };
    const stressTopics = gBox.getAllGrammarTopics();
    assert.strictEqual(stressTopics.length, 49, `Stage 17: expected 49 canonical topics (got ${stressTopics.length})`);

    const combinedTheoryCorpus = [];
    for (const topic of stressTopics) {
      gBox.GrammarEngine.navigateToTheory(topic.slug);
      assert.strictEqual(gBox.GrammarEngine.isNotFound, false, `Stage 17 theory opens cleanly for "${topic.slug}"`);
      const tHtml = theoryViewEl.innerHTML || '';
      assert(tHtml.includes('id="gtQuickTocBar"'), `Stage 17 theory TOC present for "${topic.slug}"`);
      assert(tHtml.includes('id="gtMlhPedagogySection"'), `Stage 17 pedagogy section present for "${topic.slug}"`);
      assert(tHtml.includes('gt-example-box') && tHtml.includes('gt-mlh-table'), `Stage 18: BOTH examples & HTML table (gt-mlh-table) present for "${topic.slug}"`);
      gBox.GrammarEngine.speakText('Example sentence');
      combinedTheoryCorpus.push(tHtml.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' '));

      gBox.GrammarEngine.navigateToPractice(topic.slug);
      assert.strictEqual(gBox.GrammarEngine.isNotFound, false, `Stage 17 practice opens cleanly for "${topic.slug}"`);
      gBox.GrammarEngine.setPracticeTypeFilter('all');
      const allQs = gBox.GrammarEngine.allQuestions || [];
      assert(allQs.length >= 10, `Stage 17 "${topic.slug}" has >= 10 questions (got ${allQs.length})`);
      assert([1, 2, 3].every(lv => allQs.some(q => q.tier === lv)), `Stage 17 "${topic.slug}" covers all 3 tiers`);

      // Test MCQ interactive flow
      gBox.GrammarEngine.setPracticeTypeFilter('mcq');
      const firstMcq = (gBox.GrammarEngine.questions || [])[0];
      assert(firstMcq && firstMcq.correctAnswer, `Stage 17 "${topic.slug}" has valid MCQ item`);
      gBox.GrammarEngine.selectOption(firstMcq.correctAnswer);
      assert.strictEqual(gBox.GrammarEngine.isAnswered, true, `Stage 17 "${topic.slug}" MCQ selectOption marks answered`);
      assert.strictEqual(gBox.GrammarEngine.questionStatusMap[firstMcq.id], 'correct', `Stage 17 "${topic.slug}" MCQ grades correct answer`);

      // Test fill_blank interactive flow
      gBox.GrammarEngine.setPracticeTypeFilter('fill_blank');
      const fillQs = gBox.GrammarEngine.questions || [];
      assert(fillQs.length >= 2, `Stage 17 "${topic.slug}" has >= 2 fill_blank drills`);
      gBox.GrammarEngine.submitFillBlank(null, fillQs[0].acceptedAnswers[0]);
      assert.strictEqual(gBox.GrammarEngine.lastAnswerCorrect, true, `Stage 17 "${topic.slug}" fill_blank grades accepted answer`);

      gBox.GrammarEngine.setPracticeTypeFilter('all');
      gBox.GrammarEngine.stopCbtTimer();
    }
    assert.strictEqual(spokenCount, 49, `Stage 17: audio hook invoked cleanly across all 49 topics (got ${spokenCount})`);

    const fullCorpusText = combinedTheoryCorpus.join('\n').toLowerCase();
    // Stage 18 strict rule verification for the 3 newly-tabled MLH topics
    assert(fullCorpusText.includes('superior / inferior / senior / junior') && fullCorpusText.includes('the better of the two'), 'Stage 18: comparisons covers -ior TO & the better of the two');
    assert(fullCorpusText.includes('the + comparative') && fullCorpusText.includes('twice as expensive as'), 'Stage 18: double-comparisons covers progressive/parallel/multiples table');
    assert(fullCorpusText.includes('mandatory') && fullCorpusText.includes('not + v_bare') && fullCorpusText.includes('insist'), 'Stage 18: subjunctive-mood covers triggers, negation, passive BE & insist trap table');
    const mlhNineChaptersChecklist = [
      // Ch.1 Nouns, Possessive, Pronouns, Adj, Adv, Articles, Verbs, Modals, Inf/Ger, Phrasal, Prep, Conj
      ['Ch.1 Danh từ & Số nhiều', ['danh từ', 'cụ thể', 'trừu tượng', 'đếm được']],
      ['Ch.1 Sở hữu cách', ['sở hữu cách', 'sở hữu chung', 'sở hữu kép']],
      ['Ch.1 Đại từ 9 nhóm', ['đại từ nhân xưng', 'phản thân', 'bất định']],
      ['Ch.1 Tính từ OSASCOM & a-', ['osascom', 'asleep', 'giới hạn']],
      ['Ch.1 Trạng từ & bẫy đổi nghĩa', ['hardly', 'nearly', 'manner']],
      ['Ch.1 Mạo từ a/an/the/×', ['university', 'in hospital', 'an hour']],
      ['Ch.1 Ngoại/Nội động từ & Linking', ['ngoại động từ', 'nội động từ', 'linking']],
      ['Ch.1 Modal Verbs & Modal Perfect', ['have v3', 'used to', "mustn't"]],
      ['Ch.1 Nguyên mẫu & V-ing', ['bare', 'look forward to', 'remember']],
      ['Ch.1 Cụm động từ & Giới/Liên từ', ['cụm động từ', 'in time', 'on time', 'solution to', 'fanboys']],
      // Ch.2 12 Tenses, Spelling endings, Sequence of Tenses
      ['Ch.2 Đủ 12 thì + HTTD/QKHTTD/TLHTTD', ['hiện tại hoàn thành tiếp diễn', 'quá khứ hoàn thành tiếp diễn', 'tương lai hoàn thành tiếp diễn']],
      ['Ch.2 Đuôi -s/-es/-ed/-ing & Phối thì', ['/ɪd/', 'phối hợp thì']],
      // Ch.3 Clauses & Wish / As if
      ['Ch.3 Mệnh đề Quan hệ & Rút gọn & Danh ngữ', ['mệnh đề quan hệ', 'rút gọn', 'mệnh đề danh ngữ']],
      ['Ch.3 Mục đích/Kết quả/Nguyên nhân & Nhượng bộ & Wish/As if', ['in order to', 'so...that', 'as though', 'would rather', 'high time']],
      // Ch.4 & Ch.8 Sentence types, Tag Questions, S-V Agreement, Inversion, Cleft, Quantity
      ['Ch.4 Câu hỏi đuôi & Cảm thán & Câu chẻ & Đảo ngữ', ["aren't i", 'shall we', 'what awful weather', 'under no circumstances']],
      ['Ch.4 & Ch.8 Hòa hợp S-V & Số lượng', ['the number of', 'a pair of scissors', 'a great deal of']],
      // Ch.5 & Ch.6 Conditionals & Reported Speech
      ['Ch.5 Điều kiện 0-3, Hỗn hợp & Đảo ngữ', ['were it not for', 'had it not been for', 'provided']],
      ['Ch.6 Lời nói gián tiếp & 5 ngoại lệ', ['lùi thì', 'tường thuật']],
      // Ch.7, Ch.9 & Appendix: Passive, Causative, Word Formation, Idioms/Styles/Irregulars
      ['Ch.7 Bị động & Sai khiến', ['bị động', 'have / get']],
      ['Ch.9 & Phụ lục: Thành lập từ, Thành ngữ, Văn phong & Bất quy tắc', ['tiền tố', 'hậu tố', 'thành ngữ', 'bất quy tắc']]
    ];
    mlhNineChaptersChecklist.forEach(([groupLabel, tokens]) => {
      const missing = tokens.filter(tok => !fullCorpusText.includes(tok));
      assert.strictEqual(missing.length, 0, `Stage 17 MLH audit failed for "${groupLabel}" — missing: ${missing.join(', ')}`);
    });
    console.log(`[Stage 17] Audited 49/49 topics (Theory+Practice+Audio) & ${mlhNineChaptersChecklist.length}/${mlhNineChaptersChecklist.length} Mai Lan Huong 9-chapter rules OK.`);

    // 33. Stage 19: Live Weak Sort ("Điểm yếu trước"), #grammarWeakStat badge, and #grammarBankTotalStat (1.293 câu)
    const weakEl = makeDomNode('grammarWeakStat');
    const bankStatEl = makeDomNode('grammarBankTotalStat');
    const weakUser = { id: 'weak-tester', name: 'Weak Tester' };
    gBox.currentUserAccount = weakUser;
    gBox.localStorage.setItem('grammar_progress_weak-tester_subjunctive-mood', JSON.stringify({ questionStatusMap: { 1: 'incorrect', 2: 'incorrect' } }));
    gBox.localStorage.setItem('grammar_progress_weak-tester_possessive-nouns', JSON.stringify({ questionStatusMap: { 1: 'incorrect', 2: 'correct', 3: 'correct' } }));

    gBox.setGrammarSort('weak');
    assert.strictEqual(weakEl.textContent, 2, `Stage 19: #grammarWeakStat updates dynamically to 2 weak topics (got ${weakEl.textContent})`);
    assert.strictEqual(bankStatEl.textContent, '1.293', `Stage 19: #grammarBankTotalStat displays 1.293 (got ${bankStatEl.textContent})`);
    const weakHtml = mockDom.get('grammarAllGroupsContainer').innerHTML;
    assert(weakHtml.includes('Cần ôn (2 sai)') && weakHtml.includes('Cần ôn (1 sai)'), 'Stage 19: weak cards show mistake counts');
    assert(weakHtml.indexOf('data-slug="subjunctive-mood"') < weakHtml.indexOf('data-slug="present-tenses"'), 'Stage 19: weak topic subjunctive-mood sorts before unpracticed present-tenses');
    assert(weakHtml.indexOf('data-slug="possessive-nouns"') < weakHtml.indexOf('data-slug="present-tenses"'), 'Stage 19: weak topic possessive-nouns sorts before unpracticed present-tenses');

    gBox.setGrammarSort('default');
    const defaultHtml = mockDom.get('grammarAllGroupsContainer').innerHTML;
    assert(defaultHtml.indexOf('data-slug="present-tenses"') < defaultHtml.indexOf('data-slug="subjunctive-mood"'), 'Stage 19: default sort restores canonical chapter order');

    // 34. Stage 20 + Stage 23: Cloud Sync merge, SW precache & modular server invariants
    const modularServerLibs = ['static-server.js', 'auth-routes.js', 'sync-routes.js', 'dictionary-service.js', 'ai-routes.js'];
    const serverSrc = fs.readFileSync(path.join(ROOT, 'server.js'), 'utf8');
    const combinedServerSrc = [
      serverSrc,
      ...modularServerLibs.map(f => fs.readFileSync(path.join(ROOT, 'lib', f), 'utf8'))
    ].join('\n');
    ['grammarTotalAnswers', 'grammarCorrectAnswers', 'grammarMastered', 'grammarProgress', 'grammarBookmarks', 'VALID_COMPLETED_NODE_RE', 'brotliCompressSync', 'immutable'].forEach(tok => {
      assert(combinedServerSrc.includes(tok), `Stage 20/23: modular server missing ${tok}`);
    });
    const serverLines = serverSrc.split(/\r?\n/).length;
    assert(serverLines < 600, `Stage 23: server.js must be < 600 lines (got ${serverLines})`);
    require('child_process').execFileSync(process.execPath, ['-e', "const s=require('./server.js'); for (const k of ['server','CORE_VI_LEXICON','handleDictionaryLookup','saveAndMergeSyncStore','loadSyncStore']) { if (s[k] === undefined) throw new Error('Missing export '+k); } process.exit(0);"], { cwd: ROOT, stdio: 'pipe' });
    const authSyncSrc = fs.readFileSync(path.join(ROOT, 'js', 'auth-sync-manager.js'), 'utf8');
    assert(authSyncSrc.includes('savedGrammarNotes: Array.from(grammarNotesMap.values())'), 'Stage 20: fetchAndMergeServerData merges savedGrammarNotes');
    assert(authSyncSrc.includes('savedGrammarNotes: payload.data.savedGrammarNotes'), 'Stage 20: SSE SYNC_UPDATE preserves savedGrammarNotes');

    // 35. Stage 21 + Stage 22: Lazy-loaded stations & 5-bundle consolidation with hash sync
    const lazyFiles = [
      'dailydictation-toeic-data.js',
      'dailydictation-workstation.js',
      'youtube-dictation-data.js',
      'youtube-dictation-workstation.js',
      'toeic-boc-bang-station.js',
      'curated-vocab-bank.js',
      'textbook-curriculum-database.js',
      'dynamic-topic-vocab-engine.js',
      'vocab-game-workstation.js',
      'local-writing-speaking-grader.js',
      'speaking-writing-workstation.js',
      'pdf-studio-module.js',
      'pvp-arena-client.js'
    ];
    lazyFiles.forEach(file => {
      assert(!new RegExp(`<script\\s+src="/js/${file.replace('.', '\\.')}`).test(indexHtml), `Stage 21: ${file} must not be a synchronous <script> tag in index.html`);
    });
    ['ensureSpeakingWriting', 'ensureDailyDictation', 'ensureYouTubeDictation', 'ensureBocBang', 'ensureVocabGame', 'ensurePdfStudio', 'ensurePvpArena'].forEach(fn => {
      assert(indexHtml.includes(`async ${fn}()`), `Stage 21: DocumentToolkit missing ${fn}()`);
    });
    const { BUNDLES, verifyJsBundles } = require(path.join(ROOT, 'scripts', 'build-js.js'));
    const bundledSources = BUNDLES.flatMap(b => b.files);
    assert.strictEqual(bundledSources.length, 78, `Stage 27: expected 78 bundled source scripts (got ${bundledSources.length})`);
    bundledSources.forEach(rel => {
      const escaped = `/${rel}`.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      assert(!new RegExp(`<script\\s+src="${escaped}`).test(indexHtml), `Stage 22: bundled source ${rel} must not remain as a standalone <script> tag in index.html`);
    });
    assert(/study-studio-cache-v\d+/.test(swSrc), 'Stage D4: sw.js defines a versioned study-studio-cache-v* cache name');
    const verifiedBundles = verifyJsBundles();
    assert.strictEqual(verifiedBundles.length, 5, 'Stage 22: verifyJsBundles verified all 5 bundles');

    // Stage 26: Self-hosted fonts/FontAwesome + pre-compressed .br sidecars & www/ exclusion
    assert(!/fonts\.googleapis\.com|fonts\.gstatic\.com|cdnjs\.cloudflare\.com\/ajax\/libs\/font-awesome/i.test(indexHtml),
      'Stage 26: index.html must not reference external Google Fonts or FontAwesome CDN');
    assert(indexHtml.includes('/css/fonts-icons.local.css?v=20261202_g26'), 'Stage 26: index.html loads self-hosted fonts-icons.local.css');
    assert(swSrc.includes('/css/fonts-icons.local.css?v=20261202_g26'), 'Stage 26: sw.js prefetches fonts-icons.local.css');
    const localFontsCss = fs.readFileSync(path.join(ROOT, 'css', 'fonts-icons.local.css'), 'utf8');
    const fontUrls = Array.from(localFontsCss.matchAll(/url\(([^)]+)\)/g), m => m[1].replace(/["']/g, ''));
    assert(fontUrls.length >= 12, `Stage 26: expected >= 12 self-hosted font url() entries (got ${fontUrls.length})`);
    fontUrls.forEach(u => {
      assert(!u.startsWith('http') && !u.includes('..'), `Stage 26: non-local font URL ${u}`);
      const fontAbs = path.join(ROOT, u.replace(/^\//, ''));
      assert(fs.existsSync(fontAbs) && fs.statSync(fontAbs).size > 1024, `Stage 26: missing or empty font file ${u}`);
    });
    ['css/app.bundle.css', 'css/vn-portfolio-3d.css', 'css/fonts-icons.local.css', ...BUNDLES.map(b => b.out)].forEach(rel => {
      const rawAbs = path.join(ROOT, rel);
      const brAbs = `${rawAbs}.br`;
      assert(fs.existsSync(brAbs), `Stage 26: missing .br sidecar for ${rel}`);
      assert(fs.statSync(brAbs).mtimeMs >= fs.statSync(rawAbs).mtimeMs - 50, `Stage 26: stale .br sidecar for ${rel}`);
    });
    assert.strictEqual(shouldCopyAsset(path.join(ROOT, 'css', 'app.bundle.css.br')), false, 'Stage 26: .br sidecars excluded from www/');
    assert.strictEqual(shouldCopyAsset(path.join(ROOT, 'js', 'dist', 'app-shell.bundle.js.br')), false, 'Stage 26: bundle .br sidecars excluded from www/');

    // Stage 24: app-core.bundle.js split into 6 modular core scripts
    const appCoreLines = fs.readFileSync(path.join(ROOT, 'js', 'app-core.bundle.js'), 'utf8').split(/\r?\n/).length;
    assert(appCoreLines < 3500, `Stage 24: app-core.bundle.js must be < 3500 lines (got ${appCoreLines})`);
    ['core-takenote-engine.js', 'core-exam-dashboard.js', 'core-auth-engine.js', 'core-dictionary-copy.js', 'core-study-sync-pwa.js'].forEach(f => {
      assert(fs.existsSync(path.join(ROOT, 'js', f)), `Stage 24: missing extracted module js/${f}`);
    });

    // 36. Stage 25: Built-in node:sqlite WAL store, JSON auto-migration, privacy & www/ exclusion
    const { createSqliteStore } = require(path.join(ROOT, 'lib', 'sqlite-store.js'));
    const { isPrivateStaticPath } = require(path.join(ROOT, 'lib', 'static-server.js'));

    assert.strictEqual(shouldCopyAsset(path.join(ROOT, 'data', 'study_studio.sqlite')), false, 'Stage 25: study_studio.sqlite excluded from www/');
    assert.strictEqual(shouldCopyAsset(path.join(ROOT, 'data', 'study_studio.sqlite-wal')), false, 'Stage 25: study_studio.sqlite-wal excluded from www/');
    assert.strictEqual(shouldCopyAsset(path.join(ROOT, 'data', 'study_studio.sqlite-shm')), false, 'Stage 25: study_studio.sqlite-shm excluded from www/');
    assert.strictEqual(isPrivateStaticPath('/data/study_studio.sqlite'), true, 'Stage 25: /data/study_studio.sqlite blocked over HTTP');

    const sqliteTmpDir = fs.mkdtempSync(path.join(require('os').tmpdir(), 'stage25-sqlite-'));
    try {
      const tmpProfilesDir = path.join(sqliteTmpDir, 'profiles');
      const tmpUsersFile = path.join(sqliteTmpDir, 'users_database.json');
      const tmpSessionsFile = path.join(sqliteTmpDir, 'sessions_database.json');
      fs.mkdirSync(tmpProfilesDir, { recursive: true });
      fs.writeFileSync(tmpUsersFile, JSON.stringify([{ id: 'u-mig-1', name: 'Migrated', email: 'm@example.test' }]));
      fs.writeFileSync(tmpSessionsFile, JSON.stringify({ 'tok-mig-1': { userId: 'u-mig-1', version: 2, expiresAt: Date.now() + 60000 } }));
      fs.writeFileSync(path.join(tmpProfilesDir, 'u-mig-1.json'), JSON.stringify({ userId: 'u-mig-1', state: { xp: 77 } }));

      const store = createSqliteStore({ dataDir: sqliteTmpDir, profilesDir: tmpProfilesDir, usersFile: tmpUsersFile, sessionsFile: tmpSessionsFile });
      try {
        const stats = store.getStats();
        assert.strictEqual(stats.journalMode, 'wal', 'Stage 25: SQLite WAL mode enabled');
        assert.strictEqual(stats.usersCount, 1, 'Stage 25: auto-migrated 1 user');
        assert.strictEqual(stats.sessionsCount, 1, 'Stage 25: auto-migrated 1 session');
        assert.strictEqual(stats.profilesCount, 1, 'Stage 25: auto-migrated 1 profile');
        assert.strictEqual(store.getProfile('u-mig-1').state.xp, 77, 'Stage 25: migrated profile XP intact');

        store.saveAllUsers([{ id: 'u-mig-1', name: 'Updated' }, { id: 'u-new-2', name: 'NewUser' }]);
        assert.strictEqual(store.getAllUsers().length, 2, 'Stage 25: saveAllUsers persists updates');
        store.setSession('tok-new-2', { userId: 'u-new-2', version: 2, expiresAt: Date.now() + 60000 });
        assert.strictEqual(store.getSession('tok-new-2').userId, 'u-new-2', 'Stage 25: setSession/getSession works');
        store.deleteSession('tok-new-2');
        assert.strictEqual(store.getSession('tok-new-2'), null, 'Stage 25: deleteSession removes token');
        store.saveProfile('u-new-2', { userId: 'u-new-2', state: { xp: 120 } });
        assert.strictEqual(store.getProfile('u-new-2').state.xp, 120, 'Stage 25: saveProfile/getProfile works');
        store.deleteProfile('u-new-2');
        assert.strictEqual(store.getProfile('u-new-2'), null, 'Stage 25: deleteProfile removes row');
      } finally {
        store.close();
      }
    } finally {
      fs.rmSync(sqliteTmpDir, { recursive: true, force: true });
    }

    // 37. Stage 27: Partial HTML + inline CSS/JS extraction from index.html & www/partials sync
    const indexLineCount = indexHtml.split(/\r?\n/).length;
    assert(indexLineCount < 2500, `Stage 27: index.html must be < 2500 lines (got ${indexLineCount})`);
    assert(indexHtml.includes('/css/index-inline-theme.min.css?v=20261202_g30'), 'Stage 30: index.html loads minified index-inline-theme.min.css');
    assert(swSrc.includes('/css/index-inline-theme.min.css?v=20261202_g30'), 'Stage 30: sw.js prefetches index-inline-theme.min.css');
    ['css/index-inline-theme.css', 'css/index-inline-theme.min.css', 'css/index-inline-theme.min.css.br', 'js/index-inline-widgets.js'].forEach(rel => {
      assert(fs.existsSync(path.join(ROOT, rel)), `Stage 27: missing extracted file ${rel}`);
    });
    const expectedPartials = [
      'view-nghe.html', 'view-take-note.html', 'view-thi-thu.html', 'view-tu-vung.html',
      'view-cai-dat.html', 'view-tu-vung-phim.html', 'view-doc.html', 'view-tai-khoan.html',
      'view-bay-de-thi.html', 'view-tu-dien.html', 'workstation-listening.html',
      'workstation-reading.html', 'modals-secondary.html'
    ];
    expectedPartials.forEach(name => {
      assert(fs.existsSync(path.join(ROOT, 'partials', name)), `Stage 27: missing partials/${name}`);
      assert(fs.existsSync(path.join(ROOT, 'partials', `${name}.br`)), `Stage 27: missing partials/${name}.br`);
      assert(fs.existsSync(path.join(ROOT, 'www', 'partials', name)), `Stage 27: missing www/partials/${name}`);
      assert(!fs.existsSync(path.join(ROOT, 'www', 'partials', `${name}.br`)), `Stage 27: .br must not leak into www/partials/${name}.br`);
    });

    // 38. Stage 28: Harper WASM incognito no-store, guest trial entry path, responsive 4-col tables
    assert(swSrc.includes("url.pathname.endsWith('.wasm')"), 'Stage 28: sw.js must bypass caching for .wasm binaries');
    const vnPortfolioSrc = fs.readFileSync(path.join(ROOT, 'js', 'vn-portfolio-3d.js'), 'utf8');
    assert(vnPortfolioSrc.includes('enterGuestTrial') && vnPortfolioSrc.includes('vn3dHeroGuestTrialBtn'),
      'Stage 28: vn-portfolio-3d.js provides enterGuestTrial CTA button and handler');
    const gramModSrc = fs.readFileSync(path.join(ROOT, 'js', 'grammar-module.js'), 'utf8');
    assert(gramModSrc.includes('data-label="') && gramModSrc.includes('data-cols="'),
      'Stage 28: grammar-module.js emits data-label & data-cols attributes for responsive tables');
    const inlineThemeCss = fs.readFileSync(path.join(ROOT, 'css', 'index-inline-theme.css'), 'utf8');
    assert(inlineThemeCss.includes('@media (max-width: 639px)') && inlineThemeCss.includes('table.gt-mlh-table[data-cols]'),
      'Stage 28: css/index-inline-theme.css defines mobile card-stacking rules for gt-mlh-table');

    // 39. Stage 29: SQLite VACUUM INTO rotating backups (keep 7), concurrency stress, Lighthouse A11y/perf fixes
    assert.strictEqual(shouldCopyAsset(path.join(ROOT, 'data', 'backups', 'study_studio_20261202.sqlite')), false,
      'Stage 29: data/backups/* excluded from www/');
    assert.strictEqual(isPrivateStaticPath('/data/backups/study_studio_20261202.sqlite'), true,
      'Stage 29: /data/backups/* blocked over HTTP');
    assert(!/font-display\s*:\s*block/i.test(localFontsCss),
      'Stage 29: css/fonts-icons.local.css must use font-display:swap instead of block');
    assert(indexHtml.includes('id="heroRoadmapTrackLabel" class="text-[#5E5447] dark:text-slate-300'),
      'Stage 29: #heroRoadmapTrackLabel updated for WCAG contrast >= 4.5:1');
    BUNDLES.filter(b => b.name === 'core-ui' || b.name === 'app-shell').forEach(b => {
      const escOut = b.out.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      assert(new RegExp(`<script\\s+src="/${escOut}[^"]*"\\s+defer>`).test(indexHtml),
        `Stage 29/30: boot bundle ${b.out} must use defer in index.html`);
    });

    const { DatabaseSync } = require('node:sqlite');
    const bkTmpDir = fs.mkdtempSync(path.join(require('os').tmpdir(), 'stage29-bk-'));
    try {
      const bkStore = createSqliteStore({
        dataDir: bkTmpDir,
        profilesDir: path.join(bkTmpDir, 'profiles'),
        usersFile: path.join(bkTmpDir, 'users.json'),
        sessionsFile: path.join(bkTmpDir, 'sessions.json')
      });
      try {
        await Promise.all(Array.from({ length: 20 }, (_, idx) => Promise.resolve().then(() => {
          const uid = `u-stress-${idx}`;
          bkStore.setSession(`tok-stress-${idx}`, { userId: uid, version: 2, expiresAt: Date.now() + 60000 });
          bkStore.saveProfile(uid, { userId: uid, state: { xp: 500 + idx } });
          assert.strictEqual(bkStore.getProfile(uid).state.xp, 500 + idx);
        })));
        for (let i = 0; i < 9; i++) {
          bkStore.createBackup({ keep: 7 });
        }
        const backups = bkStore.listBackups();
        assert.strictEqual(backups.length, 7, `Stage 29: rotating backup must keep 7 snapshots (got ${backups.length})`);
        const snapDb = new DatabaseSync(backups[0].path, { readOnly: true });
        try {
          const row = snapDb.prepare('SELECT payload FROM profiles WHERE user_id = ?').get('u-stress-19');
          assert(row && JSON.parse(row.payload).state.xp === 519, 'Stage 29: latest VACUUM INTO backup contains intact profile rows');
        } finally {
          snapDb.close();
        }
      } finally {
        bkStore.close();
      }
    } finally {
      fs.rmSync(bkTmpDir, { recursive: true, force: true });
    }

    // 40. Stage 30: Lazy bundle code-splitting + esbuild JS/CSS minification + valid .map source maps
    assert(indexHtml.includes('async ensureBundle(name)'), 'Stage 30: DocumentToolkit.ensureBundle defined');
    BUNDLES.forEach(bDef => {
      const outMap = path.join(ROOT, `${bDef.out}.map`);
      assert(fs.existsSync(outMap), `Stage 30: missing source map ${bDef.out}.map`);
      assert(fs.existsSync(`${outMap}.br`), `Stage 30: missing .map.br ${bDef.out}.map.br`);
      const parsedMap = JSON.parse(fs.readFileSync(outMap, 'utf8'));
      assert.strictEqual(parsedMap.version, 3, `Stage 30: ${bDef.out}.map must be v3 sourcemap`);
      assert.strictEqual(shouldCopyAsset(outMap), false, `Stage 30: .map files excluded from www/`);
    });

    // 41. Stage 31: Boot CPU/render-blocking reductions & third-party deferral
    const cloudSyncSrc = fs.readFileSync(path.join(ROOT, 'js', 'cloud-realtime-sync.js'), 'utf8');
    assert(!/^\s*import\s+\{/m.test(cloudSyncSrc), 'Stage 31: cloud-realtime-sync.js must dynamically import Firebase only when configured');
    assert(!/<script\s+src="https:\/\/accounts\.google\.com\/gsi\/client"/i.test(indexHtml),
      'Stage 31: gsi/client must not be eagerly loaded in index.html head');
    assert(indexHtml.includes('media="print" onload="this.media=\'all\'"'),
      'Stage 31: non-critical/font CSS stylesheets load non-blocking');
    const coreUiDef = BUNDLES.find(b => b.name === 'core-ui');
    const vocabDictDef = BUNDLES.find(b => b.name === 'vocab-dict');
    assert(coreUiDef && !coreUiDef.files.includes('js/vocabulary-module.js') && vocabDictDef && vocabDictDef.files[0] === 'js/vocabulary-module.js',
      'Stage 31: vocabulary-module.js moved from core-ui to lazy vocab-dict bundle');
    assert(vnPortfolioSrc.includes('function measureLayout()') && !vnPortfolioSrc.includes("addEventListener('DOMContentLoaded', () => {\n            VnPortfolio3D.init()"),
      'Stage 31: vn-portfolio-3d.js uses cached layout metrics & lazy DOM mount');

    // 42. Stage 32: Minified app CSS + lean core-ui/app-shell boot bundles + LCP/font preloads
    assert(fs.existsSync(path.join(ROOT, 'css', 'app.bundle.min.css')) && fs.existsSync(path.join(ROOT, 'css', 'app.bundle.min.css.br')),
      'Stage 32: css/app.bundle.min.css and .br sidecar built cleanly');
    assert(indexHtml.includes('/css/app.bundle.min.css?v=20261202_g32'), 'Stage 32: index.html loads minified app.bundle.min.css');
    assert(/rel="preload"\s+as="image"\s+href="\/assets\/vn-editorial\/(?:home-bridge-bg|hero-toeic)\.webp/.test(indexHtml), 'Stage 32: index.html preloads LCP hero image');
    assert(coreUiDef.files.length <= 18, `Stage 32: core-ui stays <= 18 boot files (got ${coreUiDef.files.length})`);

    // 43. Stage 33: 3-Track Ecosystem (toeic | cefr | thpt), 10-Stage 360-Step THPT Roadmap & WebP emblem
    assert(fs.existsSync(path.join(ROOT, 'assets', 'vn', 'logo-vietnam-sm.webp')), 'Stage 33: optimized WebP emblem exists');
    assert(indexHtml.includes('/assets/vn/logo-vietnam-sm.webp?v=vn4'), 'Stage 33: index.html uses compact WebP emblem');
    assert(vnPortfolioSrc.includes('needsDraw') && vnPortfolioSrc.includes('enterGuestTrial') && vnPortfolioSrc.includes('c01_gate.webp'),
      'Stage 33: vn-portfolio-3d.js renders calm WebGL spatial journey on demand and supports guest trial');
    assert(Array.isArray(rm.thptStages) && rm.thptStages.length === 10, `Stage 33: thptStages must have 10 stages (got ${rm.thptStages?.length})`);
    const thptAllSteps = rm.thptStages.flatMap(st => st.steps || []);
    assert.strictEqual(thptAllSteps.length, 360, `Stage 33: THPT total steps must equal 360 (got ${thptAllSteps.length})`);
    assert.strictEqual(new Set(thptAllSteps.map(s => s.id)).size, 360, 'Stage 33: zero duplicate THPT step IDs');
    rm.thptStages.forEach(st => {
      assert.strictEqual(st.steps.length, 36, `Stage 33: THPT Stage ${st.stageNum} must have 36 steps (got ${st.steps.length})`);
      assert.strictEqual(st.modules.length, 4, `Stage 33: THPT Stage ${st.stageNum} must have 4 Học phần`);
      [1, 2, 3, 4].forEach(m => {
        const modSteps = st.steps.filter(s => s.moduleNum === m);
        assert(modSteps.length >= 6, `Stage 33: THPT Stage ${st.stageNum} Học phần ${m} must have >= 6 steps`);
      });
    });

    // Verify 100% of THPT grammar slugs & B1-C2 vocab decks exist in real repo banks
    const grammarSlugSet = new Set(Object.values(gBox.grammarDatabase || {}).map(x => x?.slug).filter(Boolean));
    rm.thptStages.forEach(st => {
      (st.grammarTopics || []).forEach(gt => {
        assert(grammarSlugSet.has(gt.slug), `Stage 33: THPT Stage ${st.stageNum} unknown grammar slug "${gt.slug}"`);
      });
    });
    const vocabSandbox = { window: { vocabDecksDatabase: {} } };
    vocabSandbox.vocabDecksDatabase = vocabSandbox.window.vocabDecksDatabase;
    ['js/vocab-decks-data.js', 'js/vocab-a1-bank.js', 'js/vocab-a2-bank.js', 'js/vocab-b1-bank.js', 'js/vocab-b2-bank.js', 'js/vocab-c1-c2-bank.js']
      .forEach(rel => loadInto(rel, vocabSandbox));
    const vocabKeys = new Set(Object.keys(vocabSandbox.window.vocabDecksDatabase || {}));
    const tbSandbox = { window: {} };
    loadInto('js/textbook-curriculum-database.js', tbSandbox);
    const tbData = tbSandbox.window.TEXTBOOK_CURRICULUM_DATA || {};
    const thptKillerJson = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/thpt/vocab_killer.json'), 'utf8'));
    const thptClusterJson = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/thpt/word_choice_clusters.json'), 'utf8'));
    const thptParaJson = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/thpt/paraphrase_map.json'), 'utf8'));
    const validVirtualThptDecks = new Set();
    if (tbData.sgk_lop_10_global_success?.words?.length >= 100) validVirtualThptDecks.add('THPT · SGK Lớp 10 (Nền tảng)');
    if (tbData.sgk_lop_11_global_success?.words?.length >= 100) validVirtualThptDecks.add('THPT · SGK Lớp 11 (B1–B2)');
    if (tbData.sgk_lop_12_global_success?.words?.length >= 100) validVirtualThptDecks.add('THPT · SGK Lớp 12 (Ôn Thi 9+)');
    if ((thptKillerJson.words || []).length >= 500) {
      validVirtualThptDecks.add('THPT · Killer Vocab #1 (Tần suất cao B2)');
      validVirtualThptDecks.add('THPT · Killer Vocab #2 (Đọc hiểu & Mệnh đề B2)');
      validVirtualThptDecks.add('THPT · Killer Vocab #3 (Sở & Minh họa B2+)');
      validVirtualThptDecks.add('THPT · Killer Vocab #4 (Phân hóa C1 #1)');
      validVirtualThptDecks.add('THPT · Killer Vocab #5 (Siêu phân hóa C1–C2)');
    }
    if ((thptClusterJson.clusters || []).length >= 20) validVirtualThptDecks.add('THPT · Word-Choice Bẫy 4 Đáp Án (22 Cụm)');
    if ((thptParaJson.pairs || []).length >= 100) validVirtualThptDecks.add('THPT · Paraphrase Map Đọc Hiểu (100 Cặp)');
    thptAllSteps.forEach(sp => {
      if (Array.isArray(sp.decks)) {
        sp.decks.forEach(dk => {
          assert(vocabKeys.has(dk) || validVirtualThptDecks.has(dk), `Stage 33: THPT step "${sp.id}" references missing vocab deck "${dk}"`);
        });
      }
    });

    // Phase 4 check: FSRS5Engine track:thpt isolation & zero cross-track leakage
    const FsrsCls = require(path.join(ROOT, 'js/fsrs-v5-engine.js'));
    assert.strictEqual(FsrsCls.getTrackStorageKey('thpt'), 'thpt_fsrs_deck', 'Phase 4: FSRS thpt key isolated');
    assert.strictEqual(FsrsCls.getTrackStorageKey('cefr'), 'cefr_fsrs_deck', 'Phase 4: FSRS cefr key isolated');
    assert.strictEqual(FsrsCls.getTrackStorageKey('toeic'), 'toeic_fsrs_deck', 'Phase 4: FSRS toeic key isolated');
    assert(indexHtml.includes('ensureThptData(') && indexHtml.includes('ensureThptVocabBanks('), 'Phase 4: lazy ensureThptData & ensureThptVocabBanks present');

    // Phase 5 check: 0 borrowed TOEIC fields in buildThptStages() & 100% real /data/thpt/ wiring across 360 steps
    const forbiddenToeicTopics = new Set(['email_letter', 'sentence_insertion', 'prep_conj', 'word_form', 'tenses_voice', 'double_passage', 'triple_passage', 'cefr_academic']);
    rm.thptStages.forEach(st => {
      assert.strictEqual(st.drillPart, undefined, `Phase 5: THPT Stage ${st.stageNum} must not define drillPart`);
      assert.strictEqual(st.drillTopicEasy, undefined, `Phase 5: THPT Stage ${st.stageNum} must not define drillTopicEasy`);
      assert.strictEqual(st.drillTopicHard, undefined, `Phase 5: THPT Stage ${st.stageNum} must not define drillTopicHard`);
      assert(st.thptPrimaryType && Array.isArray(st.thptFormats) && st.thptFormats.length >= 1, `Phase 5: THPT Stage ${st.stageNum} requires thptPrimaryType & thptFormats`);
    });
    const drillActions = new Set(['thpt-reading', 'thpt-spiral', 'thpt-paraphrase', 'thpt-mock']);
    thptAllSteps.forEach(sp => {
      if (drillActions.has(sp.action)) {
        assert.strictEqual(sp.part, undefined, `Phase 5: THPT step "${sp.id}" must not borrow TOEIC part`);
        assert(!forbiddenToeicTopics.has(sp.topic), `Phase 5: THPT step "${sp.id}" must not borrow TOEIC topic "${sp.topic}"`);
        assert(['micro_drill', 'stage_primary', 'stage_spiral', 'paraphrase_drill', 'stage_mock'].includes(sp.thptMode),
          `Phase 5: THPT step "${sp.id}" must specify valid thptMode (got ${sp.thptMode})`);
      }
    });
    const trwBox = {
      window: {
        addEventListener: () => {},
        DocumentToolkit: {
          ensureThptData: async (rel) => JSON.parse(fs.readFileSync(path.join(ROOT, 'data/thpt', rel), 'utf8'))
        }
      },
      document: { getElementById: () => null }
    };
    loadInto('js/toeic-reading-workstation.js', trwBox);
    const trw = trwBox.window.ToeicReadingWorkstation;
    assert(trw && typeof trw.loadThptItems === 'function', 'Phase 5: ToeicReadingWorkstation.loadThptItems present');
    trw.isThpt = true;
    trw.thptStageNum = 1;
    trw.thptMode = 'micro_drill';
    trw.thptSubSkill = 'word_formation';
    trw.requestedCount = 12;
    await trw.loadThptItems();
    assert.strictEqual(trw.items.length, 12, 'Phase 5: micro_drill Stage 1 loads 12 real THPT items');
    trw.thptStageNum = 5;
    trw.thptMode = 'stage_spiral';
    trw.requestedCount = 3;
    trw.thptUnitCursor = 0;
    await trw.loadThptItems();
    assert.strictEqual(trw.items.length, 3, 'Phase 5: Stage 5 spiral loads 3 units');
    assert(trw.items.some(it => it._thptUnit?.spiralRole === 'primary_70') && trw.items.some(it => it._thptUnit?.spiralRole === 'spiral_review_30'),
      'Phase 5: Stage 5 spiral mixes primary_70 and spiral_review_30 units');
    trw.thptStageNum = 10;
    trw.thptMode = 'stage_mock';
    trw.requestedQuestionsCount = 40;
    await trw.loadThptItems();
    const totalMockQs = trw.items.reduce((s, it) => s + (it.questions?.length || 0), 0);
    assert.strictEqual(totalMockQs, 40, `Phase 5: Stage 10 official mock loads full 40 Qs (got ${totalMockQs})`);

    // Phase 6 check: lazy thpt-exam-workstation.js (0 KB boot), split-screen, 40-cell palette, flag, cross-out, draft & submit
    assert(!/<script\s+src="\/js\/thpt-exam-workstation\.js/.test(indexHtml), 'Phase 6: thpt-exam-workstation.js must not load synchronously at boot');
    assert(indexHtml.includes('async ensureThptWorkstation()'), 'Phase 6: DocumentToolkit missing ensureThptWorkstation()');
    const mockStorage = new Map();
    const thptModalEl = { id: 'thptExamWorkstation', innerHTML: '', classList: { add: () => {}, remove: () => {} }, setAttribute: () => {} };
    const wsBox = {
      window: {
        addEventListener: () => {},
        innerWidth: 1280,
        DocumentToolkit: {
          ensureThptData: async (rel) => JSON.parse(fs.readFileSync(path.join(ROOT, 'data/thpt', rel), 'utf8'))
        },
        PersonalizedRoadmapEngine: rm,
        FSRS5Engine: FsrsCls
      },
      document: {
        head: { appendChild: () => {} },
        body: { style: {}, appendChild: () => {} },
        createElement: (tag) => (tag === 'div' ? thptModalEl : { id: '', textContent: '' }),
        getElementById: (id) => (id === 'thptExamWorkstation' ? thptModalEl : null)
      },
      localStorage: {
        getItem: (k) => (mockStorage.has(k) ? mockStorage.get(k) : null),
        setItem: (k, v) => mockStorage.set(k, String(v)),
        removeItem: (k) => mockStorage.delete(k)
      },
      setInterval: () => 0,
      clearInterval: () => {},
      setTimeout,
      clearTimeout
    };
    loadInto('js/thpt-exam-workstation.js', wsBox);
    const ws = wsBox.window.ThptExamWorkstation;
    assert(ws, 'Phase 6: window.ThptExamWorkstation instantiated');
    await ws.open({ isThpt: true, thptStageNum: 10, thptMode: 'stage_mock', questionsCount: 40, durationMinutes: 50, roadmapNodeId: 'thpt_s10_35' });
    assert.strictEqual(ws._allFlatQuestions().length, 40, 'Phase 6: Stage 10 mock loads all 40 questions into split-screen');
    const firstQ = ws._allFlatQuestions()[0].q;
    ws.selectOption(firstQ.qKey, firstQ.ans);
    ws.toggleFlag(firstQ.qKey);
    ws.toggleCrossOut(firstQ.qKey, (firstQ.ans + 1) % 4);
    assert(ws.answers[firstQ.qKey] === firstQ.ans && ws.flagged[firstQ.qKey] === true && ws.crossOuts[firstQ.qKey][(firstQ.ans + 1) % 4] === true,
      'Phase 6: selectOption, toggleFlag, toggleCrossOut state tracked');
    ws.highlights[ws.sections[0].id] = ['highlight sample'];
    ws._saveDraft();
    const draftSaved = mockStorage.get(ws._getDraftStorageKey());
    assert(draftSaved && draftSaved.includes('highlight sample'), 'Phase 6: draft autosaves answers, flags, cross-outs, and highlights');
    ws.answers = {};
    ws.flagged = {};
    assert.strictEqual(ws._restoreDraft(), true, 'Phase 6: _restoreDraft restores saved work after reload');
    assert.strictEqual(ws.answers[firstQ.qKey], firstQ.ans, 'Phase 6: restored answer matches pre-reload selection');
    assert((thptModalEl.innerHTML.match(/thpt-pal-btn/g) || []).length === 40, 'Phase 6: 40-cell question palette rendered');

    // Phase 7 check: 5 specialized renderers + Pace 50m (5-5-7-12-21) + option shuffle
    await ws.open({ examId: 'thpt-2025-38', durationMinutes: 50, questionsCount: 40, freshRestart: true });
    assert.strictEqual(ws.sections.length, 6, 'Phase 7: official exam thpt-2025-38 loads 6 sections');
    const arrSecIdx = ws.sections.findIndex(s => s.questionType === 'arrangement');
    const arrSec = ws.sections[arrSecIdx];
    const arrQ = arrSec.questions[0];
    const expectedOrder = arrQ.options[arrQ.ans].replace(/^[A-D][.)]\s+/i, '').split(/[^a-f]+/).filter(Boolean);
    ws.jumpTo(arrSecIdx, arrQ.qNum);
    assert(thptModalEl.innerHTML.includes('thpt-arr-box'), 'Phase 7: Arrangement builder renders interactive turn chips');
    expectedOrder.forEach(letTok => ws.toggleArrTurn(arrQ.qKey, letTok));
    assert.strictEqual(ws.answers[arrQ.qKey], arrQ.ans, 'Phase 7: Arrangement builder locks matching A/B/C/D option');

    const r10Idx = ws.sections.findIndex(s => s.questionType === 'reading_10');
    const r10Sec = ws.sections[r10Idx];
    ws.jumpTo(r10Idx, r10Sec.questions[0].qNum);
    ws.previewInsertion(r10Sec.id, 'II');
    assert(thptModalEl.innerHTML.includes('thpt-insert-preview'), 'Phase 7: [I][II][III][IV] interactive insertion preview renders inline');

    const infoIdx = ws.sections.findIndex(s => s.questionType === 'information_filling');
    const infoSec = ws.sections[infoIdx];
    ws.jumpTo(infoIdx, infoSec.questions[0].qNum);
    ws.scrollToBlank(infoSec.questions[0].qNum);
    assert(thptModalEl.innerHTML.includes('thpt-info-focus-sent'), 'Phase 7: Info Filling pins and highlights adjacent sentence context');

    const leafIdx = ws.sections.findIndex(s => s.questionType === 'leaflet_cloze' || s.questionType === 'announcement_cloze');
    ws.jumpTo(leafIdx, ws.sections[leafIdx].questions[0].qNum);
    assert(thptModalEl.innerHTML.includes('is-leaflet-poster'), 'Phase 7: Leaflet/Announcement renders poster card');
    assert(thptModalEl.innerHTML.includes('thpt-strategy-guide'), 'Stage 3 Data: strategy_notes.json tactical guide renders for active section');
    const vkCheck = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/thpt/vocab_killer.json'), 'utf8'));
    assert.strictEqual((vkCheck.words || []).filter(w => !w.phonetic || !w.phonetic.trim()).length, 0, 'Stage 3 Data: 500/500 killer vocab words must have IPA');

    ws.submit(false);
    const totalBudgetSec = (ws.scoreSummary?.formatBreakdown || []).reduce((s, r) => s + r.budgetSec, 0);
    assert.strictEqual(totalBudgetSec, 3000, `Phase 7: 5-format Pace budgets must sum to 50m (3000s), got ${totalBudgetSec}`);

    const origCorrectTxt = ws.sections[0].questions[0].options[ws.sections[0].questions[0].ans].replace(/^[A-D][.)]\s+/i, '');
    await ws.open({ examId: 'thpt-2025-38', durationMinutes: 50, questionsCount: 40, freshRestart: true, shuffleOptions: true });
    const shufQ = ws.sections[0].questions[0];
    assert.strictEqual(shufQ.options[shufQ.ans].replace(/^[A-D][.)]\s+/i, ''), origCorrectTxt, 'Phase 7: shuffleOptions keeps ans pointer aligned with correct answer text');

    // Phase 8 check: Stage 8-10 differentiator clusters + Xem dẫn chứng evidenceQuote auto-scroll/highlight
    const s10s27 = rm.findThptStep('thpt_s10_27')?.step;
    assert.strictEqual(s10s27?.differentiatorCluster, 'full_9plus', 'Phase 8: Stage 10 Step 27 targets full_9plus differentiators');
    assert.strictEqual(rm.findThptStep('thpt_s09_25')?.step?.differentiatorCluster, 'paraphrase_inference', 'Phase 8: Stage 9 Step 25 targets paraphrase_inference');
    assert.strictEqual(rm.findThptStep('thpt_s08_26')?.step?.differentiatorCluster, 'insertion_neg_summary', 'Phase 8: Stage 8 Step 26 targets insertion_neg_summary');
    await ws.open({ isThpt: true, thptStageNum: 10, thptMode: 'stage_primary', questionType: 'reading_10', differentiatorCluster: 'full_9plus', count: 2, freshRestart: true });
    assert(ws.sections.length >= 1 && ws.sections.every(sec => (sec.questions || []).some(q => ['sentence_insertion', 'inference', 'paraphrase_sentence', 'main_idea_summary', 'negative_fact', 'closest_meaning', 'opposite_meaning'].includes(q.subSkill))),
      'Phase 8: Stage 10 full_9plus filters genuine high-differentiator questions');
    const evTestSecIdx = 0;
    const evTestQ = ws.sections[0].questions.find(q => q.evidenceQuote);
    assert(evTestQ, 'Phase 8: Stage 10 differentiator unit has evidenceQuote');
    ws.submit(false);
    assert(thptModalEl.innerHTML.includes('Xem dẫn chứng'), 'Phase 8: Xem dẫn chứng button renders after submit');
    ws.showEvidence(evTestSecIdx, evTestQ.qNum);
    assert(thptModalEl.innerHTML.includes('id="thpt-evidence-active"'), 'Phase 8: showEvidence highlights evidenceQuote with #thpt-evidence-active');

    // Phase 9 check: 5-format diagnostic, Rematch loop to 0 errors, FSRS THPT & Take Note push, thptTelemetry cloud sync
    const fsrsWsBox = { localStorage: wsBox.localStorage };
    fsrsWsBox.window = fsrsWsBox;
    fsrsWsBox.self = fsrsWsBox;
    loadInto('js/fsrs-v5-engine.js', fsrsWsBox);
    wsBox.window.FSRS5Engine = fsrsWsBox.FSRS5Engine;
    const pinnedNotes = [];
    wsBox.window.appendSnippetToTakeNote = (title, category, html) => pinnedNotes.push({ title, category, html });
    const stage1 = rm.thptStages.find(s => s.stageNum === 1);
    const rematchStep = stage1.steps.find(s => s.action === 'thpt-rematch');
    const prevStage1Ids = rm.getThptWrongQuestions(1).map(x => x.qId);
    rm.updateThptWrongQuestions(1, [], prevStage1Ids);
    assert.strictEqual(rm.getMultiSkillSrsDebt(stage1).thptWrongDebt, 0, 'Phase 9: clearing Stage 1 wrong IDs resets thptWrongDebt to 0');
    const twoWrong = [
      { qId: 'p9_q1', q: 'Choose best fit (p9_q1)', options: ['A. opt1', 'B. opt2', 'C. opt3', 'D. opt4'], ans: 1, subSkill: 'collocation', evidenceQuote: 'best fit quote', explanation_vi: 'Giai thich p9_q1' },
      { qId: 'p9_q2', q: 'Choose best fit (p9_q2)', options: ['A. opt1', 'B. opt2', 'C. opt3', 'D. opt4'], ans: 2, subSkill: 'word_choice', evidenceQuote: 'second quote', explanation_vi: 'Giai thich p9_q2' }
    ];
    rm.updateThptWrongQuestions(1, twoWrong, []);
    assert.strictEqual(rm.getMultiSkillSrsDebt(stage1).thptWrongDebt, 2, 'Phase 9: getMultiSkillSrsDebt tracks thptWrongDebt');
    await ws.open({ isThpt: true, thptStageNum: 1, thptMode: 'rematch_wrong', wrongItems: twoWrong, roadmapNodeId: rematchStep.id, freshRestart: true });
    ws.selectOption(ws.sections[0].questions[0].qKey, 1); // right
    ws.selectOption(ws.sections[0].questions[1].qKey, 0); // wrong
    ws.submit(false);
    assert.strictEqual(ws.scoreSummary.stageRemainingWrong, 1, 'Phase 9: Partial rematch keeps 1 wrong item remaining');
    assert(!rm.getThptCompletedSteps().includes(rematchStep.id), 'Phase 9: thpt-rematch stays open until 0 errors remain');
    const pinRes = ws.pinWeakToFsrsAndTakeNote(false);
    assert(pinRes.fsrsPinned >= 1 && pinRes.noteSaved === true && pinnedNotes.length === 1, 'Phase 9: pinWeakToFsrsAndTakeNote pins missed item to FSRS THPT & Take Note');
    assert(wsBox.window.FSRS5Engine.getTrackCards('thpt').some(c => c.cardId === 'p9_q2'), 'Phase 9: p9_q2 saved into isolated FSRS thpt deck');
    await ws.retryWrongOnly(false);
    assert.strictEqual(ws._allFlatQuestions().length, 1, 'Phase 9: retryWrongOnly narrows down to remaining 1 wrong question');
    ws.selectOption(ws.sections[0].questions[0].qKey, 2); // now right!
    ws.submit(false);
    assert.strictEqual(ws.scoreSummary.stageRemainingWrong, 0, 'Phase 9: Completing retryWrongOnly clears stage wrong queue to 0');
    assert(rm.getThptCompletedSteps().includes(rematchStep.id), 'Phase 9: thpt-rematch marks complete once 0 errors remain');

    // Sync-routes thptTelemetry multi-device merge test
    const { createSyncService } = require('../lib/sync-routes');
    const tmpSyncFile = path.join(ROOT, 'tests', '.tmp_sync_p9_test.json');
    const memProfiles = new Map();
    const syncSvc = createSyncService({
      syncFile: tmpSyncFile,
      getCorsHeaders: () => ({}),
      parseJsonBody: () => {},
      getAuthenticatedUserId: () => 'u_p9',
      loadUserProfile: (uid) => memProfiles.get(uid) || { lastUpdated: 0, state: {}, cefrTelemetry: {}, thptTelemetry: {} },
      saveUserProfile: (uid, merged) => memProfiles.set(uid, merged),
      getVietnamDateString: () => '2026-12-03',
      calculateUserStreak: () => ({ streak: 1 })
    });
    syncSvc.saveAndMergeSyncStore({
      userId: 'u_p9',
      deviceId: 'dev_A',
      thptTelemetry: {
        completedSteps: ['thpt_s01_01', 'thpt_s01_02'],
        passedChecks: [1],
        targetScore: '9.0',
        wrongQuestions: [{ qId: 'wq_1', stageNum: 1 }, { qId: 'wq_2', stageNum: 2 }],
        mockScores: { 'thpt-2025-38': { score10: 7.5, lastScore10: 7.5, attempts: 1, updatedAt: '2026-12-03T01:00:00Z' } },
        fsrsDeck: { card_1: { cardId: 'card_1', lastReview: 1000, stability: 1 } }
      }
    });
    const mergedP9 = syncSvc.saveAndMergeSyncStore({
      userId: 'u_p9',
      deviceId: 'dev_B',
      thptTelemetry: {
        completedSteps: ['thpt_s02_01'],
        passedChecks: [2],
        wrongQuestions: [{ qId: 'wq_3', stageNum: 2 }],
        clearedWrongIds: ['wq_1'],
        mockScores: { 'thpt-2025-38': { score10: 8.75, lastScore10: 8.75, attempts: 2, updatedAt: '2026-12-03T02:00:00Z' } },
        fsrsDeck: { card_1: { cardId: 'card_1', lastReview: 2000, stability: 4 }, card_2: { cardId: 'card_2', lastReview: 1500, stability: 2 } }
      }
    });
    assert(mergedP9.thptTelemetry.completedSteps.includes('thpt_s01_01') && mergedP9.thptTelemetry.completedSteps.includes('thpt_s02_01'),
      'Phase 9: saveAndMergeSyncStore unions 360 THPT completedSteps across devices');
    assert.strictEqual(mergedP9.thptTelemetry.mockScores['thpt-2025-38'].score10, 8.75, 'Phase 9: mockScores keeps highest score10');
    assert(!mergedP9.thptTelemetry.wrongQuestions.some(w => w.qId === 'wq_1') && mergedP9.thptTelemetry.wrongQuestions.some(w => w.qId === 'wq_3'),
      'Phase 9: wrongQuestions applies clearedWrongIds tombstones cleanly');
    assert.strictEqual(mergedP9.thptTelemetry.fsrsDeck.card_1.stability, 4, 'Phase 9: fsrsDeck keeps newer lastReview card state');

    // AuthSyncManager client snapshot & apply merge round-trip
    const asmStorage = new Map();
    asmStorage.set('thpt_completed_steps_v1_u_p9', JSON.stringify(['thpt_s01_01']));
    const asmBox = {
      window: {
        currentUserAccount: { id: 'u_p9', name: 'Tester P9', thptTargetScore: '9.2' },
        state: { xp: 10 },
        addEventListener: () => {}
      },
      document: { addEventListener: () => {}, getElementById: () => null },
      sessionStorage: { getItem: () => null, setItem: () => {} },
      localStorage: {
        get length() { return asmStorage.size; },
        key: (i) => Array.from(asmStorage.keys())[i] || null,
        getItem: (k) => (asmStorage.has(k) ? asmStorage.get(k) : null),
        setItem: (k, v) => asmStorage.set(k, String(v)),
        removeItem: (k) => asmStorage.delete(k)
      },
      setInterval: () => 0,
      clearInterval: () => {},
      setTimeout,
      clearTimeout
    };
    asmBox.window.Intl = Intl;
    loadInto('js/auth-sync-manager.js', asmBox);
    const snapP9 = asmBox.window.AuthSyncManager.collectCurrentSnapshot();
    assert(Array.isArray(snapP9.learningData.thptTelemetry.completedSteps) && snapP9.learningData.thptTelemetry.completedSteps.includes('thpt_s01_01'),
      'Phase 9: AuthSyncManager.collectCurrentSnapshot captures thptTelemetry');
    asmBox.window.AuthSyncManager.applyDataToState({
      stats: { xp: 20 },
      learningData: { thptTelemetry: mergedP9.thptTelemetry }
    });
    const hydratedSteps = JSON.parse(asmStorage.get('thpt_completed_steps_v1_u_p9') || '[]');
    assert(hydratedSteps.includes('thpt_s01_01') && hydratedSteps.includes('thpt_s02_01'),
      'Phase 9: AuthSyncManager.applyDataToState hydrates merged remote + local THPT steps');
    assert.strictEqual(JSON.parse(asmStorage.get('thpt_mock_scores_v1_u_p9') || '{}')['thpt-2025-38']?.score10, 8.75,
      'Phase 9: AuthSyncManager.applyDataToState persists merged mockScores');

    await ws.openLibrary();
    assert((thptModalEl.innerHTML.match(/Làm Full 40 Câu/g) || []).length >= 25, 'Phase 6: Mock library renders >= 25 untouched mock exams');

    // Stage 5 check: Post-submit bilingual passageVi toggle + killer vocab IPA strip + rotating paraphrase_drill
    const s7Bank = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/thpt/drills/stage-07.json'), 'utf8'));
    const r8Primary = (s7Bank.units || []).filter(u => u.spiralRole !== 'spiral_review_30' && u.questionType === 'reading_8');
    const viUnitIdx = r8Primary.findIndex(u => !!(u.passageVi && u.passageVi.trim()));
    assert(viUnitIdx >= 0, 'Stage 5: Stage 7 has at least one reading_8 unit with passageVi');
    await ws.open({ isThpt: true, thptStageNum: 7, thptMode: 'stage_primary', questionType: 'reading_8', unitCursor: viUnitIdx, count: 1, freshRestart: true });
    assert(ws.sections[0]?.passageVi, 'Stage 5: opened unit retains passageVi');
    assert(!thptModalEl.innerHTML.includes('thptWsBilingualBtn') && !thptModalEl.innerHTML.includes('thptWsBilingualCard'), 'Stage 5: bilingual passage translation stays hidden before submit');
    ws.toggleBilingual();
    assert(!ws.showBilingual && !thptModalEl.innerHTML.includes('thptWsBilingualCard'), 'Stage 5: toggleBilingual ignores calls before submit');
    ws.submit(false);
    assert(thptModalEl.innerHTML.includes('thptWsBilingualBtn') && !thptModalEl.innerHTML.includes('thptWsBilingualCard'), 'Stage 5: bilingual toggle appears after submit with panel collapsed initially');
    assert(thptModalEl.innerHTML.includes('thpt-killer-strip'), 'Stage 5: post-submit killer vocab IPA strip renders for reading passage');
    ws.toggleBilingual();
    assert(thptModalEl.innerHTML.includes('thptWsBilingualCard'), 'Stage 5: toggleBilingual opens Vietnamese passage translation card after submit');

    await ws.open({ isThpt: true, thptStageNum: 7, thptMode: 'paraphrase_drill', unitCursor: 0, count: 1, freshRestart: true });
    const paraHtml0 = ws.sections[0]?.extraHtml || '';
    await ws.open({ isThpt: true, thptStageNum: 7, thptMode: 'paraphrase_drill', unitCursor: 3, count: 1, freshRestart: true });
    const paraHtml3 = ws.sections[0]?.extraHtml || '';
    assert(paraHtml0 && paraHtml3 && paraHtml0 !== paraHtml3, 'Stage 5: paraphrase_drill rotates passage and paraphrase pairs with unitCursor');
    ws.close();

    // Test 3-track switcher + THPT progression / target scale (0-10.0)
    rm.switchTrack('thpt');
    assert.strictEqual(rm.hasChosenTrack(), true, 'Stage 33: hasChosenTrack true after selecting thpt');
    assert.strictEqual(rm.getActiveTrack(), 'thpt', 'Stage 33: getActiveTrack returns thpt');
    const thptStates0 = rm.getThptStepStates();
    assert.strictEqual(thptStates0['thpt_s01_01']?.status, 'current', 'Stage 33: first THPT step thpt_s01_01 starts current');
    assert.strictEqual(thptStates0['thpt_s02_01']?.status, 'locked', 'Stage 33: THPT Stage 2 initially locked');
    assert.strictEqual(Object.keys(rm.getThptFormatStats()).length, 5, 'Stage 33: 5 THPT exam formats tracked');

    // Stage E1 check: THPT 40-question/50-minute Mock Arena in Thi thu + 5-format trend history + Rematch card
    const viewThiThuHtml = fs.readFileSync(path.join(ROOT, 'partials/view-thi-thu.html'), 'utf8');
    ['mockArenaModeBar', 'toeicMockArenaWrapper', 'thptMockArenaWrapper', 'thptWrongRematchCard', 'thptFormatTrendPanel', 'thptMockQuickGrid'].forEach(id => {
      assert(viewThiThuHtml.includes(`id="${id}"`), `Stage E1: partials/view-thi-thu.html contains #${id}`);
    });

    await ws.open({ examId: 'thpt-2026-01', durationMinutes: 50, questionsCount: 40, freshRestart: true });
    ws.selectOption(ws.sections[0].questions[0].qKey, ws.sections[0].questions[0].ans);
    ws.submit(false);
    const e1Hist = JSON.parse(mockStorage.get('thpt_format_history_v1') || '[]');
    assert(Array.isArray(e1Hist) && e1Hist.some(h => h.examId === 'thpt-2026-01' && h.formats && h.formats.leaflet_combo),
      'Stage E1: ThptExamWorkstation.submit persists thpt_format_history_v1 with 5-format accuracy breakdown');
    ws.close();

    const thptManifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/thpt/manifest.json'), 'utf8'));
    const e1Els = {
      toeicMockArenaWrapper: { classList: { toggle: () => {} } },
      thptMockArenaWrapper: { classList: { toggle: () => {} } },
      thptMockBestScore: { textContent: '' },
      thptMockLatestScore: { textContent: '' },
      thptMockCompletedCount: { textContent: '' },
      thptWrongRematchCard: { innerHTML: '' },
      thptFormatTrendPanel: { innerHTML: '' },
      thptMockQuickGrid: { innerHTML: '' },
      thptMockQuickFilters: { innerHTML: '' }
    };
    const origGetById = gBox.document.getElementById;
    gBox.document.getElementById = (id) => e1Els[id] || (typeof origGetById === 'function' ? origGetById(id) : null);
    gBox.localStorage.setItem(rm._scopedKey('thpt_format_history_v1'), JSON.stringify([e1Hist[e1Hist.length - 1], e1Hist[e1Hist.length - 1]]));
    rm._thptManifestCache = thptManifest;
    rm.setMockArenaMode('thpt');
    rm.renderThptMockArena();
    gBox.document.getElementById = origGetById;
    assert(e1Els.thptWrongRematchCard.innerHTML.includes('btnStartThptRematchFromMock'), 'Stage E1: Rematch CTA renders inside #thptWrongRematchCard');
    assert(e1Els.thptFormatTrendPanel.innerHTML.includes('data-thpt-format-trend="reading_10"'), 'Stage E1: 5-format trend panel renders all THPT formats');
    assert(e1Els.thptFormatTrendPanel.innerHTML.includes('<polyline'), 'Stage E1: 5-format trend panel draws SVG polyline when >= 2 attempts exist');
    assert((e1Els.thptMockQuickGrid.innerHTML.match(/data-thpt-mock-card=/g) || []).length === 12, 'Stage E1: THPT Quick Grid renders 12 featured 40-question mock cards');

    // Stage E2 check: CEFR Placement Test (A1-C2 ladder jump), CEFR SRS Wrong Bank (1-3-7), & 4-Skill Chart
    const cefrPlBank = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/cefr/placement_bank.json'), 'utf8'));
    assert.strictEqual(cefrPlBank.questions.length, 18, 'Stage E2: assets/cefr/placement_bank.json has 18 calibrated questions');
    const seenPlIds = new Set();
    ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].forEach((lvl, i) => {
      const grp = cefrPlBank.questions.filter(q => q.level === lvl && q.stageNum === i + 1);
      assert.strictEqual(grp.length, 3, `Stage E2: placement_bank has 3 items for ${lvl}`);
      grp.forEach(q => {
        assert(!seenPlIds.has(q.id), `Stage E2: unique placement id ${q.id}`);
        seenPlIds.add(q.id);
        assert(Array.isArray(q.options) && q.options.length === 4 && q.answerIndex >= 0 && q.answerIndex <= 3, `Stage E2: valid options for ${q.id}`);
      });
    });

    // Ladder rule test: pass A1 (3/3), A2 (2/3), B1 (2/3), fail B2 (1/3), lucky C1+C2 -> placed at B2 (stage 4), NOT C2
    const plAnswers = {};
    cefrPlBank.questions.forEach(q => {
      if (q.level === 'A1' || q.level === 'C1' || q.level === 'C2') {
        plAnswers[q.id] = q.answerIndex;
      } else if (q.level === 'A2' || q.level === 'B1') {
        plAnswers[q.id] = q.id.endsWith('_3') ? ((q.answerIndex + 1) % 4) : q.answerIndex;
      } else {
        plAnswers[q.id] = q.id.endsWith('_1') ? q.answerIndex : ((q.answerIndex + 1) % 4);
      }
    });
    const plEval = rm.evaluateCefrPlacement(cefrPlBank.questions, plAnswers);
    assert.strictEqual(plEval.placedStageNum, 4, `Stage E2: ladder rule places broken-B2 at stage 4 (got ${plEval.placedStageNum})`);
    assert.strictEqual(plEval.placedLevel, 'B2', 'Stage E2: placedLevel matches B2');
    assert.strictEqual(plEval.wrongItems.length, 4, `Stage E2: 4 missed items collected for CEFR SRS (got ${plEval.wrongItems.length})`);

    const prevUid = rm.getActiveUser()?.id || 'guest';
    const viewLoTrinhEl = { innerHTML: '', querySelectorAll: () => [], addEventListener: () => {} };
    const origGetIdE2 = gBox.document.getElementById;
    gBox.document.getElementById = (id) => (id === 'view-lo-trinh' ? viewLoTrinhEl : (typeof origGetIdE2 === 'function' ? origGetIdE2(id) : null));
    rm.switchTrack('cefr');
    const unlockAfterPl = rm.applyCefrPlacementResult(plEval);
    gBox.document.getElementById = origGetIdE2;

    assert.strictEqual(unlockAfterPl.unlockedMaxStage, 4, 'Stage E2: applyCefrPlacementResult unlocks CEFR stages up to B2 (stage 4)');
    assert.strictEqual(rm.getCefrSrsWrongBank().length, 4, 'Stage E2: missed placement questions seeded into cefr_srs_wrong_bank_v1');
    const srsSampleKey = rm.getCefrSrsWrongBank()[0].key;
    rm.recordCefrSrsOutcomes([], [srsSampleKey]);
    assert.strictEqual(rm.getCefrSrsWrongBank().find(x => x.key === srsSampleKey)?.intervalDays, 1, 'Stage E2: 1st SRS review sets 1-day interval');
    rm.recordCefrSrsOutcomes([], [srsSampleKey]);
    assert.strictEqual(rm.getCefrSrsWrongBank().find(x => x.key === srsSampleKey)?.intervalDays, 3, 'Stage E2: 2nd SRS review sets 3-day interval');
    rm.recordCefrSrsOutcomes([], [srsSampleKey]);
    assert.strictEqual(rm.getCefrSrsWrongBank().find(x => x.key === srsSampleKey)?.intervalDays, 7, 'Stage E2: 3rd SRS review sets 7-day interval');
    rm.recordCefrSrsOutcomes([], [srsSampleKey]);
    assert.strictEqual(rm.getCefrSrsWrongBank().find(x => x.key === srsSampleKey)?.mastered, true, 'Stage E2: 4th SRS review marks card mastered');

    const fourSkills = rm.getCefrGlobalFourSkillStats();
    assert.strictEqual(fourSkills.skills.length, 4, 'Stage E2: getCefrGlobalFourSkillStats covers 4 skills');
    assert(viewLoTrinhEl.innerHTML.includes('id="btnOpenCefrPlacement"'), 'Stage E2: CEFR roadmap renders placement button');
    assert(viewLoTrinhEl.innerHTML.includes('id="cefr4SkillChartCard"') && viewLoTrinhEl.innerHTML.includes('<polygon'), 'Stage E2: CEFR 4-skill SVG polygon chart rendered');
    assert(viewLoTrinhEl.innerHTML.includes('id="cefrSrsWrongCard"') && viewLoTrinhEl.innerHTML.includes('id="btnStartCefrSrsReview"'), 'Stage E2: CEFR SRS card rendered');

    // Clean up Stage E2 mock placement state so resetTrackChoice invariant remains crisp
    gBox.localStorage.removeItem(`roadmap_cefr_checks_${prevUid}`);
    gBox.localStorage.removeItem(rm._scopedKey('cefr_placement_result_v1'));
    gBox.localStorage.removeItem(rm._scopedKey('cefr_srs_wrong_bank_v1'));

    // Stage E3 check: Independent CEFR Capstone bank (108 unique Qs A1-C2, 0 TOEIC overlap) & evaluation
    const capBank = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/cefr/capstone_bank.json'), 'utf8'));
    const seenCapIds = new Set();
    ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].forEach((lvl, idx) => {
      const ex = capBank.exams?.[lvl];
      assert(ex && ex.stageNum === idx + 1, `Stage E3: capstone_bank has exam for ${lvl}`);
      assert.strictEqual((ex.readingPassages || []).length, 2, `Stage E3: ${lvl} has 2 CEFR reading passages`);
      const rq = (ex.readingPassages || []).flatMap(p => p.questions || []);
      const uq = ex.useOfEnglish || [];
      const lq = ex.listening?.questions || [];
      assert.strictEqual(rq.length, 8, `Stage E3: ${lvl} has 8 reading questions`);
      assert.strictEqual(uq.length, 6, `Stage E3: ${lvl} has 6 useOfEnglish questions`);
      assert.strictEqual(lq.length, 4, `Stage E3: ${lvl} has 4 listening questions`);
      [...rq, ...uq, ...lq].forEach(q => {
        assert(!seenCapIds.has(q.id), `Stage E3: unique capstone question id ${q.id}`);
        seenCapIds.add(q.id);
        assert(Array.isArray(q.options) && q.options.length === 4 && q.answerIndex >= 0 && q.answerIndex <= 3, `Stage E3: valid MCQ ${q.id}`);
      });
    });
    assert.strictEqual(seenCapIds.size, 108, 'Stage E3: 108 total unique CEFR Capstone questions across A1-C2');

    const b2Exam = capBank.exams.B2;
    const b2AllQs = [...b2Exam.readingPassages.flatMap(p => p.questions), ...b2Exam.useOfEnglish, ...b2Exam.listening.questions];
    const b2Ans = {};
    b2AllQs.forEach((q, i) => { b2Ans[q.id] = i === 0 ? ((q.answerIndex + 1) % 4) : q.answerIndex; });
    const capEval = rm.evaluateCefrCapstone(b2Exam, b2Ans);
    assert.strictEqual(capEval.correct, 17);
    assert.strictEqual(capEval.total, 18);
    assert.strictEqual(capEval.sections.reading.correct, 7);
    assert.strictEqual(capEval.sections.useOfEnglish.correct, 6);
    assert.strictEqual(capEval.sections.listening.correct, 4);
    assert.strictEqual(capEval.wrongItems.length, 1, 'Stage E3: evaluateCefrCapstone isolates wrong items for CEFR SRS');

    // Stage E4 check: Open-licensed human audio batch (CC-BY / CC0) in assets/cefr/open_audio_manifest.json + cefr-media-service
    const cryptoMod = require('crypto');
    const openManifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/cefr/open_audio_manifest.json'), 'utf8'));
    assert.strictEqual(openManifest.summary?.neuralTtsFiles, 0, 'Stage E4: 0 neural TTS files in open_audio_manifest.json');
    assert.strictEqual(openManifest.summary?.humanRecordedFiles, 24, 'Stage E4: 24 human-recorded open audio files');
    assert(Array.isArray(openManifest.tracks) && openManifest.tracks.length === 24, 'Stage E4: 24 track entries present');
    openManifest.tracks.forEach(tr => {
      assert.strictEqual(tr.humanRecorded, true, `Stage E4: ${tr.key} humanRecorded === true`);
      assert.strictEqual(tr.neuralTts, false, `Stage E4: ${tr.key} neuralTts === false`);
      assert(/^CC[- ]?BY(?!.*NC)|^CC0/i.test(String(tr.license || '').trim()), `Stage E4: ${tr.key} uses commercial-safe CC-BY/CC0`);
      assert(tr.author && tr.attributionUrl, `Stage E4: ${tr.key} retains author & attributionUrl`);
      const absMp3 = path.join(ROOT, tr.audioFile);
      assert(fs.existsSync(absMp3), `Stage E4: MP3 missing on disk: ${tr.audioFile}`);
      const rawBuf = fs.readFileSync(absMp3);
      assert(rawBuf.length >= 2500 && rawBuf.length === tr.bytes, `Stage E4: MP3 byte size matches manifest for ${tr.key}`);
      const digest = cryptoMod.createHash('sha256').update(rawBuf).digest('hex');
      assert.strictEqual(digest, tr.sha256, `Stage E4: SHA-256 matches manifest for ${tr.key}`);
    });
    const { createCefrMediaService } = require('../lib/cefr-media-service');
    const mediaSvc = createCefrMediaService({ publicDir: ROOT, dataDir: path.join(ROOT, 'data') });
    const loadedPacks = mediaSvc.loadCefrPacks();
    ['A1', 'A2', 'B1', 'B2'].forEach(lvl => {
      const openRows = (loadedPacks.levels[lvl] || []).filter(x => String(x.key || '').startsWith(`open_${lvl.toLowerCase()}_tatoeba_`));
      assert.strictEqual(openRows.length, 6, `Stage E4: cefr-media-service loads 6 open human tracks for ${lvl}`);
      assert(openRows.every(r => r.attribution && r.audioUrl.startsWith('/assets/cefr/audio/')), `Stage E4: ${lvl} tracks carry local URL + attribution`);
    });

    rm.resetTrackChoice();
    assert.strictEqual(rm.hasChosenTrack(), false, 'Stage 33: resetTrackChoice clears active track');
  }

  console.log('[regression-cefr-suite] ALL CHECKS PASSED');
})().catch(err => {
  console.error(err);
  process.exit(1);
});
