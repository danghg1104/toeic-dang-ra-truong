'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const puppeteer = require('puppeteer-core');

const executablePath = [
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/CocCoc/Browser/Application/browser.exe'
].find(fs.existsSync);

(async () => {
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'toeic-live-auth-'));
  let browser;
  try {
    browser = await puppeteer.launch({
      executablePath, headless: true, userDataDir: profile,
      args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu']
    });
    const page = await browser.newPage();
    const errors = [];
    const requests = [];
    page.on('console', msg => {
      if (msg.type() === 'error' || /Google Auth|origin|gis/i.test(msg.text())) errors.push(msg.text().slice(0, 500));
    });
    page.on('pageerror', e => errors.push('PAGE: ' + e.message));
    page.on('requestfailed', req => requests.push({url:req.url(),failure:req.failure()?.errorText}));
    page.on('response', async res => {
      const u=res.url();
      const status=res.status();
      if (status >= 400 || /api\/auth|gsi\/client|accounts\.google\.com\/gsi/i.test(u)) {
        const safeUrl=u.replace(/([?&]client_id=)[^&]+/ig,'$1[CLIENT_ID]').replace(/([?&]cas=)[^&]+/ig,'$1[REDACTED]');
        let body='';
        if (status===401 || status===403) { try { body=(await res.text()).slice(0,500); } catch(e) {} }
        requests.push({url:safeUrl,status,body});
      }
    });
    await page.setViewport({width:1365,height:900});
    await page.goto('https://toeic-dang-ra-truong.onrender.com/',{waitUntil:'domcontentloaded',timeout:45000});
    await page.waitForFunction(()=>typeof window.openAuthModal==='function' || !!document.querySelector('#authModal'),{timeout:25000});
    await page.evaluate(()=>window.openAuthModal ? window.openAuthModal('login') : document.getElementById('authModal')?.classList.remove('hidden'));
    await new Promise(r=>setTimeout(r,3500));
    const auth = await page.evaluate(() => {
      const visible = el => !!el && !!(el.offsetWidth || el.offsetHeight || el.getClientRects().length);
      const login = document.getElementById('authModal');
      const gsec = document.getElementById('googleSignInSectionLogin');
      const gbox = document.getElementById('googleOfficialBtnContainerLogin');
      const gframe = gbox?.querySelector('iframe');
      const cfg = window.googleAuthClientId || '';
      return {
        origin: location.origin,
        title: document.title,
        loginModalVisible: visible(login),
        loginEmailVisible: visible(document.getElementById('loginEmailInput')),
        loginPasswordVisible: visible(document.getElementById('loginPasswordInput')),
        loginButtonVisible: visible(document.getElementById('loginSubmitBtn')),
        googleSectionVisible: visible(gsec),
        googleSectionClass: gsec?.className || null,
        googleClientIdPresent: !!cfg,
        googleClientIdFormat: cfg.endsWith('.apps.googleusercontent.com'),
        gisLoaded: !!(window.google?.accounts?.id),
        googleButtonVisible: visible(gbox),
        googleButtonIframePresent: !!gframe,
        googleIframeSrcOrigin: gframe ? (()=>{try{return new URL(gframe.src).origin}catch(e){return 'unknown'}})() : null,
        googleIframeTitle: gframe?.title || null
      };
    });
    await page.click('#loginSubmitBtn');
    await new Promise(r=>setTimeout(r,250));
    const emptySubmit = await page.evaluate(()=>({
      errorVisible: !document.getElementById('loginErrorAlert')?.classList.contains('hidden'),
      errorText: document.getElementById('loginErrorMsg')?.textContent || '',
      buttonText: document.getElementById('loginSubmitBtn')?.innerText || ''
    }));

    await page.$eval('#loginEmailInput', el => { el.value = 'login-diagnostic-nonexistent@example.invalid'; });
    await page.$eval('#loginPasswordInput', el => { el.value = 'Invalid-Diagnostic-Password-Only'; });
    const loginResponsePromise = page.waitForResponse(response => /\/api\/auth\/login(?:\?|$)/.test(response.url()), { timeout: 12000 });
    await page.click('#loginSubmitBtn');
    const loginResponse = await loginResponsePromise;
    let loginBody = {};
    try { loginBody = await loginResponse.json(); } catch(e) {}
    await new Promise(r=>setTimeout(r,350));
    const loginFailureState = await page.evaluate(()=>({
      errorVisible: !document.getElementById('loginErrorAlert')?.classList.contains('hidden'),
      errorText: document.getElementById('loginErrorMsg')?.textContent || '',
      buttonText: document.getElementById('loginSubmitBtn')?.innerText || '',
      buttonDisabled: !!document.getElementById('loginSubmitBtn')?.disabled
    }));
    console.log(JSON.stringify({
      result:'DIAGNOSTIC_COMPLETE',
      auth,
      emptySubmit,
      invalidCredentialSubmit: { httpStatus:loginResponse.status(), success:loginBody.success===true, error:loginBody.error || '', ui:loginFailureState },
      requests,
      errors
    },null,2));
  } finally {
    if(browser) await browser.close().catch(()=>{});
    fs.rmSync(profile,{recursive:true,force:true});
  }
})().catch(e=>{console.error(e.stack||e);process.exitCode=1;});
