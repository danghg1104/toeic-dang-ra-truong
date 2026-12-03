'use strict';

const assert = require('assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const net = require('net');
const { spawn } = require('child_process');
const puppeteer = require('puppeteer-core');

const root = path.resolve(__dirname, '..');
const executablePath = [
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/CocCoc/Browser/Application/browser.exe'
].find(fs.existsSync);
assert.ok(executablePath, 'A Chromium browser executable is required');

function getPort() {
  return new Promise((resolve, reject) => {
    const server = net.createServer();
    server.once('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const port = server.address().port;
      server.close(() => resolve(port));
    });
  });
}
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

(async () => {
  const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'toeic-auth-data-'));
  const profileDir = fs.mkdtempSync(path.join(os.tmpdir(), 'toeic-auth-browser-'));
  const port = await getPort();
  const origin = 'http://127.0.0.1:' + port;
  const clientId = 'auth-browser-test.apps.googleusercontent.com';
  const child = spawn(process.execPath, [path.join(root, 'server.js')], {
    cwd: root,
    env: {
      ...process.env,
      PORT: String(port),
      DATA_DIR: dataDir,
      HTTPS_PORT: '0',
      NODE_ENV: 'test',
      GOOGLE_CLIENT_ID: clientId
    },
    stdio: ['ignore', 'pipe', 'pipe']
  });
  let browser;
  let logs = '';
  child.stdout.on('data', chunk => logs += chunk.toString());
  child.stderr.on('data', chunk => logs += chunk.toString());

  try {
    fs.mkdirSync(path.join(dataDir, 'profiles'), { recursive: true });
    fs.writeFileSync(path.join(dataDir, 'users_database.json'), '[]');
    fs.writeFileSync(path.join(dataDir, 'sessions_database.json'), '{}');
    fs.writeFileSync(path.join(dataDir, 'study_sync_store.json'), '{}');

    let ready = false;
    for (let i = 0; i < 60; i++) {
      try {
        const response = await fetch(origin + '/health');
        if (response.status === 200) { ready = true; break; }
      } catch (_) {}
      await delay(150);
    }
    assert.ok(ready, 'Isolated test server must start');

    browser = await puppeteer.launch({
      executablePath,
      headless: true,
      userDataDir: profileDir,
      args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu']
    });
    const page = await browser.newPage();
    const pageErrors = [];
    const authRequests = [];
    page.on('pageerror', error => pageErrors.push(error.message));
    page.on('request', req => {
      if (/\/api\/auth\/login/.test(req.url())) authRequests.push(req.url());
    });

    // GIS is stubbed without an iframe to exercise the email/password fallback.
    await page.setRequestInterception(true);
    page.on('request', req => {
      if (req.url().includes('accounts.google.com/gsi/client')) {
        req.respond({
          status: 200,
          contentType: 'application/javascript',
          body: "(() => { window.__testGsiPrompt = null; window.google = { accounts: { id: { initialize(config) { window.__testGsiCallback = config.callback; }, renderButton(container) { container.dataset.testRenderCalled = 'true'; }, prompt(callback) { window.__testGsiPrompt = 'called'; callback({ isNotDisplayed: () => true, getNotDisplayedReason: () => 'unregistered_origin', isDismissedMoment: () => false, getDismissedReason: () => '' }); }, disableAutoSelect() {} } } }; })();"
        });
      } else {
        req.continue();
      }
    });

    await page.setViewport({ width: 1365, height: 900 });
    await page.goto(origin + '/', { waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.waitForFunction(
      () => typeof window.openAuthModal === 'function' &&
            typeof window.handleLoginSubmit === 'function' &&
            typeof window.handleGoogleSignIn === 'function',
      { timeout: 20000 }
    );
    const loggedOutFriendFetchCount = await page.evaluate(async () => {
      localStorage.removeItem('cung_dang_session_user');
      window.currentUserAccount = null;
      window.__friendsFetchCalls = 0;
      const originalFetch = window.fetch.bind(window);
      window.fetch = (input, init) => {
        if (String(input).includes('/api/user/friends')) window.__friendsFetchCalls++;
        return originalFetch(input, init);
      };
      if (!window.PvPArenaClient && window.DocumentToolkit && typeof window.DocumentToolkit.ensurePvpArena === 'function') {
        await window.DocumentToolkit.ensurePvpArena();
      }
      await window.PvPArenaClient.loadFriendsList();
      return window.__friendsFetchCalls;
    });
    assert.strictEqual(loggedOutFriendFetchCount, 0, 'Logged-out page must not request the private friend-list endpoint');

    const account = {
      name: 'Auth Browser Test',
      username: 'auth_test_' + Date.now(),
      email: 'auth_test_' + Date.now() + '@example.invalid',
      password: 'TestPass!234',
      confirmPassword: 'TestPass!234',
      exam: 'TOEIC',
      targetScore: '650'
    };
    const registerResponse = await page.evaluate(async payload => {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      return { status: response.status, body: await response.json() };
    }, account);
    assert.strictEqual(registerResponse.status, 200);
    assert.strictEqual(registerResponse.body.success, true);

    const beforeModal = await page.evaluate(() => ({
      url: location.href,
      title: document.title,
      bodyTextStart: (document.body?.innerText || '').slice(0, 220),
      authModalFound: !!document.getElementById('authModal'),
      loginPanelFound: !!document.getElementById('authPanelLogin'),
      loginHandler: typeof window.handleLoginSubmit,
      openHandler: typeof window.openAuthModal
    }));
    console.log('BEFORE_MODAL', JSON.stringify(beforeModal));
    await page.evaluate(() => window.openAuthModal('login'));
    await delay(700);
    const afterModal = await page.evaluate(() => ({
      authModalFound: !!document.getElementById('authModal'),
      authModalClass: document.getElementById('authModal')?.className || null,
      loginPanelClass: document.getElementById('authPanelLogin')?.className || null
    }));
    console.log('AFTER_MODAL', JSON.stringify(afterModal));

    const buttonState = await page.evaluate(() => {
      const isVisible = selector => {
        const el = document.querySelector(selector);
        return !!el && !el.classList.contains('hidden') && !!(el.offsetWidth || el.offsetHeight || el.getClientRects().length);
      };
      return {
        modalOpen: isVisible('#authModal'),
        emailVisible: isVisible('#loginEmailInput'),
        passwordVisible: isVisible('#loginPasswordInput'),
        submitVisible: isVisible('#loginSubmitBtn'),
        googleFallbackVisible: isVisible('#customGoogleSignInBtnLogin'),
        officialIframePresent: !!document.querySelector('#googleOfficialBtnContainerLogin iframe'),
        layout: ['authModal','authPanelLogin','loginEmailInput','loginPasswordInput','loginSubmitBtn','customGoogleSignInBtnLogin'].map(id => {
          const el = document.getElementById(id);
          if (!el) return { id, found: false };
          const cs = getComputedStyle(el);
          const rect = el.getBoundingClientRect();
          return {
            id, found: true, className: el.className,
            display: cs.display, visibility: cs.visibility, opacity: cs.opacity,
            width: rect.width, height: rect.height,
            parentClass: el.parentElement?.className || ''
          };
        })
      };
    });
    console.log('AUTH_BUTTON_STATE', JSON.stringify(buttonState));
    assert.ok(buttonState.modalOpen && buttonState.emailVisible && buttonState.passwordVisible && buttonState.submitVisible, 'Login controls not visible: ' + JSON.stringify(buttonState));
    assert.ok(buttonState.googleFallbackVisible, 'Email/password and Google fallback must remain visible when GIS has no iframe');

    await page.click('#loginSubmitBtn');
    const emptyError = await page.$eval('#loginErrorMsg', el => el.textContent);
    assert.ok(emptyError.includes('Vui lòng nhập Email'));
    assert.strictEqual(authRequests.length, 0, 'Empty credentials must be rejected client-side');

    await page.click('#customGoogleSignInBtnLogin');
    await delay(100);
    const googleFallback = await page.evaluate(() => ({
      promptCalled: window.__testGsiPrompt === 'called',
      toastText: document.getElementById('toastBox')?.innerText || ''
    }));
    assert.ok(googleFallback.promptCalled);
    assert.ok(
      googleFallback.toastText.includes('Authorized JavaScript origins') ||
      googleFallback.toastText.includes('Email và mật khẩu'),
      'Unregistered origin must explain the recovery path'
    );

    await page.$eval('#loginEmailInput', (el, value) => { el.value = value; }, account.email);
    await page.$eval('#loginPasswordInput', (el, value) => { el.value = value; }, account.password);
    await page.click('#loginSubmitBtn');
    await page.waitForFunction(() => {
      try { return !!JSON.parse(localStorage.getItem('cung_dang_session_user') || 'null'); }
      catch (_) { return false; }
    }, { timeout: 12000 });

    const pvpFriendLoad = await page.evaluate(async () => {
      const user = JSON.parse(localStorage.getItem('cung_dang_session_user') || 'null');
      window.currentUserAccount = user;
      const originalFetch = window.fetch.bind(window);
      let calls = 0;
      let status = null;
      window.fetch = (input, init) => {
        if (String(input).includes('/api/user/friends')) {
          calls++;
          return originalFetch(input, init).then(response => {
            status = response.status;
            return response;
          });
        }
        return originalFetch(input, init);
      };
      if (!window.PvPArenaClient && window.DocumentToolkit && typeof window.DocumentToolkit.ensurePvpArena === 'function') {
        await window.DocumentToolkit.ensurePvpArena();
      }
      await window.PvPArenaClient.loadFriendsList();
      window.fetch = originalFetch;
      return { calls, status, currentUserPresent: !!(user && user.id) };
    });
    const signedIn = await page.evaluate(async () => {
      const user = JSON.parse(localStorage.getItem('cung_dang_session_user') || 'null');
      const response = await fetch('/api/me', { credentials: 'same-origin' });
      let body = {};
      try { body = await response.json(); } catch (_) {}
      return {
        userStored: !!(user && user.id && user.email),
        passwordStoredInClient: !!(user && Object.prototype.hasOwnProperty.call(user, 'password')),
        meStatus: response.status,
        meSuccess: body.success === true,
        meUserMatches: !!(body.user && user && body.user.id === user.id),
        modalClosed: document.getElementById('authModal')?.classList.contains('hidden')
      };
    });
    signedIn.friendsApiStatus = pvpFriendLoad.status;
    signedIn.pvpFriendFetchCalls = pvpFriendLoad.calls;
    console.log('SIGNED_IN_STATE', JSON.stringify(signedIn), 'LOGGED_OUT_FRIEND_CALLS', loggedOutFriendFetchCount);
    assert.strictEqual(signedIn.userStored, true);
    assert.strictEqual(signedIn.passwordStoredInClient, false);
    assert.strictEqual(signedIn.meStatus, 200);
    assert.strictEqual(signedIn.meSuccess, true);
    assert.strictEqual(signedIn.meUserMatches, true);
    assert.strictEqual(signedIn.modalClosed, true);
    assert.strictEqual(signedIn.friendsApiStatus, 200, 'Authenticated session should be allowed to load its private friend list');
    assert.strictEqual(signedIn.pvpFriendFetchCalls, 1, 'Authenticated PvP client should fetch the private friend list exactly once');
    assert.deepStrictEqual(pageErrors, []);

    console.log(JSON.stringify({
      result: 'PASS',
      registrationApi: registerResponse.status,
      loginUi: buttonState,
      emptySubmitError: emptyError,
      googleFallback: { promptCalled: googleFallback.promptCalled, actionableMessage: true },
      authenticatedSession: signedIn,
      authenticatedFriendListStatus: signedIn.friendsApiStatus,
      authenticatedPvpFetchCalls: signedIn.pvpFriendFetchCalls,
      noUnauthenticatedFriendListRequest: loggedOutFriendFetchCount === 0,
      requestCount: authRequests.length,
      uncaughtBrowserErrors: pageErrors
    }, null, 2));
  } finally {
    if (browser) await browser.close().catch(() => {});
    child.kill();
    await delay(100);
    fs.rmSync(dataDir, { recursive: true, force: true });
    fs.rmSync(profileDir, { recursive: true, force: true });
  }
})().catch(error => {
  console.error(error.stack || error);
  process.exitCode = 1;
});
