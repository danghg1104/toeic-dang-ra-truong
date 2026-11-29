'use strict';
const assert=require('assert');
const fs=require('fs');
const os=require('os');
const path=require('path');
const net=require('net');
const http=require('http');
const {spawn}=require('child_process');
const projectRoot=path.resolve(__dirname,'..');
const tempDir=fs.mkdtempSync(path.join(os.tmpdir(),'toeic-free-dictionary-proxy-'));
function getPort(){return new Promise((resolve,reject)=>{const s=net.createServer();s.once('error',reject);s.listen(0,'127.0.0.1',()=>{const p=s.address().port;s.close(()=>resolve(p));});});}
function request(port,method,route,origin){return new Promise((resolve,reject)=>{const headers={};if(origin)headers.Origin=origin;if(method==='POST')headers['Content-Length']='0';const req=http.request({hostname:'127.0.0.1',port,path:route,method,headers},res=>{const chunks=[];res.on('data',c=>chunks.push(c));res.on('end',()=>resolve({status:res.statusCode,headers:res.headers,body:Buffer.concat(chunks).toString('utf8')}));});req.on('error',reject);req.end();});}
function delay(ms){return new Promise(r=>setTimeout(r,ms));}
(async()=>{
 fs.writeFileSync(path.join(tempDir,'users_database.json'),'[]');
 fs.writeFileSync(path.join(tempDir,'sessions_database.json'),'{}');
 fs.writeFileSync(path.join(tempDir,'study_sync_store.json'),'{}');
 const port=await getPort();
 const child=spawn(process.execPath,[path.join(projectRoot,'server.js')],{cwd:projectRoot,env:{...process.env,PORT:String(port),DATA_DIR:tempDir,HTTPS_PORT:'0'},stdio:['ignore','pipe','pipe']});
 let output='';
 child.stdout.on('data',d=>output+=d.toString());
 child.stderr.on('data',d=>output+=d.toString());
 try{
  let healthy=false;
  for(let i=0;i<60;i++){try{const h=await request(port,'GET','/health');if(h.status===200){healthy=true;break;}}catch(e){}await delay(150);}
  assert.ok(healthy,'local server did not start');
  const route='/api/dictionary/free?word=economic';
  const first=await request(port,'GET',route);
  assert.strictEqual(first.status,200,first.body);
  const data=JSON.parse(first.body);
  assert.ok(Array.isArray(data)&&data.length>0,'Free Dictionary must return an entry array');
  assert.ok(first.headers['cache-control'].includes('max-age=3600'),'success response must be cacheable');
  assert.strictEqual(String(data[0].word||'').toLowerCase(),'economic');
  const second=await request(port,'GET',route);
  assert.strictEqual(second.status,200);
  assert.deepStrictEqual(JSON.parse(second.body),data);
  const invalidWord=await request(port,'GET','/api/dictionary/free?word=../server');
  assert.strictEqual(invalidWord.status,400);
  const extraParam=await request(port,'GET','/api/dictionary/free?word=economic&url=https://evil.example');
  assert.strictEqual(extraParam.status,400);
  const wrongMethod=await request(port,'POST',route);
  assert.strictEqual(wrongMethod.status,405);
  const blockedOrigin=await request(port,'GET',route,'https://attacker.example');
  assert.strictEqual(blockedOrigin.status,403);
  const source=fs.readFileSync(path.join(projectRoot,'server.js'),'utf8');
  assert.ok(source.includes("https://api.dictionaryapi.dev/api/v2/entries/en/"),'proxy must use fixed upstream');
  for(const file of ['js/dictionary-engine.js','js/dictionary-data.js','js/dynamic-topic-vocab-engine.js']){
    const contents=fs.readFileSync(path.join(projectRoot,file),'utf8');
    assert.ok(contents.includes('/api/dictionary/free?word='),file+' must use same-origin proxy');
    assert.ok(!contents.includes('api.dictionaryapi.dev'),file+' must not call Free Dictionary directly');
  }
  console.log(JSON.stringify({result:'PASS',word:data[0].word,meanings:data[0].meanings?.length||0,cacheControl:first.headers['cache-control'],invalidWordRejected:invalidWord.status===400,arbitraryUrlRejected:extraParam.status===400,postRejected:wrongMethod.status===405,untrustedOriginBlocked:blockedOrigin.status===403,allClientsUseProxy:true},null,2));
 }finally{
  child.kill();
  await delay(120);
  fs.rmSync(tempDir,{recursive:true,force:true});
  if(child.exitCode!==null&&child.exitCode!==0)console.error(output.slice(-3000));
 }
})().catch(e=>{console.error(e.stack||e);process.exitCode=1;});
