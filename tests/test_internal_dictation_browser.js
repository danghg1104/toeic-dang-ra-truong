'use strict';
const assert=require('assert');
const fs=require('fs');
const os=require('os');
const path=require('path');
const net=require('net');
const {spawn}=require('child_process');
const puppeteer=require('puppeteer-core');

const ROOT=path.resolve(__dirname,'..');
const EXE=['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe','C:/Program Files/CocCoc/Browser/Application/browser.exe'].find(fs.existsSync);
const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
function freePort(){return new Promise((resolve,reject)=>{const server=net.createServer();server.once('error',reject);server.listen(0,'127.0.0.1',()=>{const port=server.address().port;server.close(()=>resolve(port));});});}

(async()=>{
  const dataDir=fs.mkdtempSync(path.join(os.tmpdir(),'toeic-dictation-data-'));
  const profile=fs.mkdtempSync(path.join(os.tmpdir(),'toeic-dictation-edge-'));
  const port=await freePort();
  const server=spawn(process.execPath,[path.join(ROOT,'server.js')],{
    cwd:ROOT,env:{...process.env,PORT:String(port),DATA_DIR:dataDir},stdio:['ignore','pipe','pipe']
  });
  let browser;
  let serverLog='';
  server.stdout.on('data',chunk=>serverLog+=chunk.toString());
  server.stderr.on('data',chunk=>serverLog+=chunk.toString());
  try{
    fs.mkdirSync(path.join(dataDir,'profiles'),{recursive:true});
    let ready=false;
    for(let i=0;i<100;i++){
      try{const response=await fetch('http://127.0.0.1:'+port+'/health');if(response.ok){ready=true;break;}}catch(e){}
      await wait(150);
    }
    assert(ready,'isolated app server did not start: '+serverLog.slice(-1500));
    browser=await puppeteer.launch({executablePath:EXE,headless:true,userDataDir:profile,args:['--no-sandbox','--disable-dev-shm-usage']});
    const page=await browser.newPage();
    const pageErrors=[];
    page.on('pageerror',error=>pageErrors.push(error.stack||error.message));
    await page.goto('http://127.0.0.1:'+port+'/',{waitUntil:'domcontentloaded',timeout:30000});
    await wait(2500);
    await page.evaluate(()=>window.switchTab('nghe-chinh-ta'));
    await wait(400);
    const initial=await page.evaluate(()=>({
      exists:!!window.InternalDictationWorkstation,
      itemCount:window.InternalDictationWorkstation?.items?.().length||0,
      title:(document.getElementById('dailyDictationContainer')?.innerText||'').slice(0,400),
      oldExternalGate:(document.getElementById('dailyDictationContainer')?.innerText||'').includes('Kho nghe chép bên thứ ba đang tạm khóa')
    }));
    assert(initial.exists,'internal dictation module did not load');
    assert.strictEqual(initial.itemCount,10,'expected 10 original sample sentences');
    assert(initial.title.includes('Nghe chép tiếng Anh'),'internal dictation title missing');
    assert(!initial.oldExternalGate,'external archive lock is still shown');
    await page.setViewport({width:375,height:850});
    const mobileOverflow=await page.evaluate(()=>document.documentElement.scrollWidth>window.innerWidth);
    assert.strictEqual(mobileOverflow,false,'internal dictation must not overflow a 375px viewport');
    await page.setViewport({width:1365,height:900});
    const first=await page.evaluate(()=>window.InternalDictationWorkstation.item());
    await page.$eval('#internalDictationInput',(el,value)=>{el.value=value;el.dispatchEvent(new Event('input',{bubbles:true}));},first.en);
    await page.evaluate(()=>document.querySelector('#dailyDictationContainer button[onclick*=\"check()\"]')?.click());
    await wait(200);
    const checked=await page.evaluate(()=>({
      completed:window.InternalDictationWorkstation.completed.size,
      shownTranscript:(document.getElementById('dailyDictationContainer')?.innerText||'').includes(window.InternalDictationWorkstation.item().en),
      result:(document.getElementById('dailyDictationContainer')?.innerText||'').includes('100%')
    }));
    assert.strictEqual(checked.completed,1,'exact answer was not saved as completed');
    assert(checked.shownTranscript,'transcript did not appear after checking');
    assert(checked.result,'exact transcription did not show 100 percent');
    await page.evaluate(()=>document.querySelector('#dailyDictationContainer button[onclick*=\"toggleTranslation()\"]')?.click());
    await wait(150);
    const translationShown=await page.evaluate(first=>(
      document.getElementById('dailyDictationContainer')?.innerText||''
    ).includes(first.vi),first);
    assert(translationShown,'Vietnamese translation toggle did not work');
    await page.select('#internalDictationLevel','A2');
    await wait(150);
    await page.select('#internalDictationSpeed','1');
    await wait(100);
    const filtered=await page.evaluate(()=>({
      level:window.InternalDictationWorkstation.level,
      speed:window.InternalDictationWorkstation.speed,
      levelSelectValue:document.getElementById('internalDictationLevel')?.value,
      speedSelectValue:document.getElementById('internalDictationSpeed')?.value,
      count:window.InternalDictationWorkstation.items().length,
      first:window.InternalDictationWorkstation.item()?.level
    }));
    assert.strictEqual(filtered.level,'A2');
    assert.strictEqual(filtered.speed,1);
    assert.strictEqual(filtered.levelSelectValue,'A2','level select reset after setLevel re-render');
    assert.strictEqual(filtered.speedSelectValue,'1','speed select did not update');
    assert.strictEqual(filtered.count,3);
    assert.strictEqual(filtered.first,'A2');
    const a2Item=await page.evaluate(()=>window.InternalDictationWorkstation.item());
    await page.$eval('#internalDictationInput',(el,value)=>{el.value=value;el.dispatchEvent(new Event('input',{bubbles:true}));},a2Item.en);
    await page.evaluate(()=>document.querySelector('#dailyDictationContainer button[onclick*=\"check()\"]')?.click());
    await wait(150);
    const afterCheck=await page.evaluate(()=>({
      levelSelectValue:document.getElementById('internalDictationLevel')?.value,
      speedSelectValue:document.getElementById('internalDictationSpeed')?.value,
      inputValue:document.getElementById('internalDictationInput')?.value,
      result:(document.getElementById('dailyDictationContainer')?.innerText||'').includes('100%')
    }));
    assert.strictEqual(afterCheck.levelSelectValue,'A2','level select reset after check() re-render');
    assert.strictEqual(afterCheck.speedSelectValue,'1','speed select reset after check() re-render');
    assert.strictEqual(afterCheck.inputValue,a2Item.en,'input value was not preserved after check() re-render');
    assert(afterCheck.result,'feedback did not show 100% after checking A2 answer');
    await page.evaluate(()=>document.querySelector('#dailyDictationContainer button[onclick*=\"next()\"]')?.click());
    await wait(100);
    const next=await page.evaluate(()=>({
      id:window.InternalDictationWorkstation.item()?.id,
      levelSelectValue:document.getElementById('internalDictationLevel')?.value,
      speedSelectValue:document.getElementById('internalDictationSpeed')?.value
    }));
    assert.strictEqual(next.id,'i05','next question did not advance within selected level');
    assert.strictEqual(next.levelSelectValue,'A2','level select reset after next() re-render');
    assert.strictEqual(next.speedSelectValue,'1','speed select reset after next() re-render');
    const voice=await page.evaluate(()=>{
      const api=typeof window.speechSynthesis!=='undefined' && typeof window.SpeechSynthesisUtterance==='function';
      if(api)window.InternalDictationWorkstation.play();
      return {supported:api,called:api};
    });
    assert(voice.supported,'browser speech synthesis is not available');
    assert.deepStrictEqual(pageErrors,[],'uncaught browser errors: '+pageErrors.join('\n'));
    console.log(JSON.stringify({result:'PASS',initial,checked,translationShown,filtered,afterCheck,next,voice,pageErrors},null,2));
  }finally{
    if(browser)await browser.close().catch(()=>{});
    server.kill();
    await wait(100);
    fs.rmSync(dataDir,{recursive:true,force:true});
    fs.rmSync(profile,{recursive:true,force:true});
  }
})().catch(error=>{console.error(error.stack||error);process.exitCode=1;});