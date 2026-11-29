'use strict';
const assert=require('assert');
const fs=require('fs');
const os=require('os');
const path=require('path');
const net=require('net');
const {spawn}=require('child_process');
const puppeteer=require('puppeteer-core');
const root=path.resolve(__dirname,'..');
const exe=['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe','C:/Program Files/CocCoc/Browser/Application/browser.exe'].find(fs.existsSync);
const wait=ms=>new Promise(r=>setTimeout(r,ms));
function getPort(){return new Promise(resolve=>{const s=net.createServer();s.listen(0,'127.0.0.1',()=>{const p=s.address().port;s.close(()=>resolve(p));});});}
(async()=>{
 const data=fs.mkdtempSync(path.join(os.tmpdir(),'toeic-mock-cta-data-')),profile=fs.mkdtempSync(path.join(os.tmpdir(),'toeic-mock-cta-edge-')),port=await getPort();
 const server=spawn(process.execPath,[path.join(root,'server.js')],{cwd:root,env:{...process.env,PORT:String(port),DATA_DIR:data},stdio:'ignore'});let browser;
 try{
  let ready=false;for(let i=0;i<90;i++){try{if((await fetch('http://127.0.0.1:'+port+'/health')).ok){ready=true;break;}}catch(e){}await wait(150);}
  assert(ready,'isolated test server did not start');
  browser=await puppeteer.launch({executablePath:exe,headless:true,userDataDir:profile,args:['--no-sandbox']});
  const page=await browser.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:'+port+'/',{waitUntil:'domcontentloaded'});await wait(2200);
  const domParentCheck=await page.evaluate(()=>{
   const sections=[...document.querySelectorAll('section[id^="view-"]')];
   return {total:sections.length,bad:sections.filter(s=>s.parentElement?.tagName!=='MAIN').map(s=>s.id)};
  });
  assert(domParentCheck.total>=20,'Expected all main view sections in DOM');
  assert.deepStrictEqual(domParentCheck.bad,[],'Views nested outside <main>: '+domParentCheck.bad.join(', '));
  const checkVisible=id=>page.evaluate(viewId=>{
   const v=document.getElementById('view-'+viewId);
   if(!v)return{ok:false,reason:'missing'};
   const rect=v.getBoundingClientRect();
   return{ok:!v.classList.contains('hidden')&&v.offsetParent!==null&&rect.height>0,hidden:v.classList.contains('hidden'),hasOffsetParent:v.offsetParent!==null,height:Math.round(rect.height)};
  },id);
  const mainViews=['hom-nay','nghe','doc','thi-thu','bay-de-thi','hoc-tu-vung','pvp-arena','nghe-chinh-ta','boc-bang-audio','tu-vung-phim','take-note','cai-dat'];
  const viewStates={};
  for(const id of mainViews){
   await page.evaluate(tab=>window.switchTab(tab),id);
   await wait(150);
   const st=await checkVisible(id);
   viewStates[id]=st;
   assert(st.ok,`View #view-${id} not visibly rendered: ${JSON.stringify(st)}`);
  }
  await page.evaluate(()=>window.switchTab('tai-khoan'));
  await wait(150);
  const authPrompt=await page.evaluate(()=>{
   const m=document.getElementById('authModal');
   return{modalVisible:!!m&&!m.classList.contains('hidden')&&m.getBoundingClientRect().height>0};
  });
  assert(authPrompt.modalVisible,'Guest switchTab("tai-khoan") did not open authModal');
  await page.evaluate(()=>{
   document.getElementById('authModal')?.classList.add('hidden');
   const u={id:'test-nav-user',name:'Nav Tester',email:'nav@example.com'};
   localStorage.setItem('cung_dang_session_user',JSON.stringify(u));
   window.currentUserAccount=u;
   window.switchTab('tai-khoan');
  });
  await wait(150);
  const accountState=await checkVisible('tai-khoan');
  assert(accountState.ok,'Authenticated #view-tai-khoan not visibly rendered: '+JSON.stringify(accountState));
  await page.evaluate(()=>window.switchTab('thi-thu'));
  await wait(150);
  const initial=await page.evaluate(()=>{
   const v=document.getElementById('view-thi-thu');
   const rect=v?.getBoundingClientRect();
   return {visible:!!v&&!v.classList.contains('hidden')&&v.offsetParent!==null&&!!rect&&rect.height>0,text:v?.innerText||'',lockCard:!!v?.querySelector('.border-amber-300'),buttons:[...v.querySelectorAll('button')].map(b=>b.innerText.trim())};
  });
  assert(initial.visible,'Mock Test tab did not open');
  assert(initial.lockCard,'Mock Test locked-state card is missing');
  assert(initial.buttons.some(b=>b.includes('Reading')),'Reading fallback CTA is missing');
  assert(initial.buttons.some(b=>b.includes('Listening')),'Listening fallback CTA is missing');
  await page.evaluate(()=>[...document.querySelectorAll('#view-thi-thu button')].find(b=>b.innerText.includes('Luyện Reading độc lập'))?.click());
  await wait(200);
  const readingVisible=await checkVisible('doc');
  assert(readingVisible.ok,'Reading fallback CTA failed to navigate visibly');
  await page.evaluate(()=>window.switchTab('thi-thu'));
  await page.evaluate(()=>[...document.querySelectorAll('#view-thi-thu button')].find(b=>b.innerText.includes('Luyện Listening theo Part'))?.click());
  await wait(200);
  const listeningVisible=await checkVisible('nghe');
  assert(listeningVisible.ok,'Listening fallback CTA failed to navigate visibly');
  assert.deepStrictEqual(errors,[],'browser page errors: '+errors.join('\n'));
  console.log(JSON.stringify({result:'PASS',mainViewsTested:mainViews.length,accountAuthPrompt:authPrompt.modalVisible,accountVisible:accountState.ok,mockTabVisible:initial.visible,clearlyLocked:true,readingCta:readingVisible.ok,listeningCta:listeningVisible.ok,errors},null,2));
 }finally{if(browser)await browser.close().catch(()=>{});server.kill();await wait(100);fs.rmSync(data,{recursive:true,force:true});fs.rmSync(profile,{recursive:true,force:true});}
})().catch(e=>{console.error(e.stack||e);process.exitCode=1;});
