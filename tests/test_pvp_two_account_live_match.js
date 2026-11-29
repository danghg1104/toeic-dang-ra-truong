'use strict';
const assert=require('assert');
const fs=require('fs');
const os=require('os');
const path=require('path');
const net=require('net');
const http=require('http');
const {spawn}=require('child_process');
const WebSocket=require('ws');
const {PVP_VOCAB_BANK}=require('../lib/pvp-arena-server');

const projectRoot=path.resolve(__dirname,'..');
const dataDir=fs.mkdtempSync(path.join(os.tmpdir(),'toeic-live-pvp-two-users-'));
let serverProcess=null;
let sockets=[];
let output='';
function delay(ms){return new Promise(resolve=>setTimeout(resolve,ms));}
function freePort(){return new Promise((resolve,reject)=>{const s=net.createServer();s.once('error',reject);s.listen(0,'127.0.0.1',()=>{const p=s.address().port;s.close(()=>resolve(p));});});}
function httpJson(port,method,route,body){
 return new Promise((resolve,reject)=>{
  const data=body===undefined?null:Buffer.from(JSON.stringify(body));
  const req=http.request({hostname:'127.0.0.1',port,path:route,method,headers:{...(data?{'Content-Type':'application/json','Content-Length':data.length}:{})}},res=>{
   const chunks=[];res.on('data',c=>chunks.push(c));res.on('end',()=>{
    const raw=Buffer.concat(chunks).toString('utf8');
    let json;try{json=JSON.parse(raw);}catch(e){return reject(new Error('Invalid JSON '+res.statusCode+': '+raw.slice(0,200)));}
    resolve({status:res.statusCode,headers:res.headers,json});
   });
  });
  req.on('error',reject);if(data)req.write(data);req.end();
 });
}
async function register(port,label){
 const user={
  name:'PvP Test '+label,
  email:'pvp-'+label+'-'+Date.now()+'@example.test',
  username:'pvp_'+label+'_'+Math.random().toString(36).slice(2,9),
  password:'TestOnly_123456',
  confirmPassword:'TestOnly_123456',
  exam:'TOEIC',
  targetScore:'650'
 };
 const r=await httpJson(port,'POST','/api/auth/register',user);
 assert.strictEqual(r.status,200,JSON.stringify(r.json));
 assert.ok(r.json.success&&r.json.token&&r.json.user?.id,'register did not create authenticated account');
 return {id:r.json.user.id,token:r.json.token,name:r.json.user.name};
}
function connect(port,account){
 return new Promise((resolve,reject)=>{
  const ws=new WebSocket('ws://127.0.0.1:'+port+'/ws/pvp',{headers:{Origin:'http://127.0.0.1:'+port,Cookie:'cd_session='+encodeURIComponent(account.token)}});
  const client={ws,messages:[],waiters:[]};
  sockets.push(ws);
  ws.on('message',buf=>{
   let msg;try{msg=JSON.parse(buf.toString());}catch(e){return;}
   client.messages.push(msg);
   for(const waiter of [...client.waiters]){
    if(waiter.predicate(msg)){client.waiters.splice(client.waiters.indexOf(waiter),1);clearTimeout(waiter.timer);waiter.resolve(msg);}
   }
  });
  ws.once('open',async()=>{
   try{
    const registered=await waitFor(client,m=>m.type==='REGISTERED_OK',4000);
    resolve({client,registered});
   }catch(e){reject(e);}
  });
  ws.once('error',reject);
 });
}
function waitFor(client,predicate,timeout=8000){
 const existing=client.messages.find(predicate);if(existing)return Promise.resolve(existing);
 return new Promise((resolve,reject)=>{
  const waiter={predicate,resolve,reject,timer:setTimeout(()=>{
   const i=client.waiters.indexOf(waiter);if(i>=0)client.waiters.splice(i,1);
   reject(new Error('Timed out waiting for event; received: '+client.messages.map(x=>x.type).join(',')));
  },timeout)};
  client.waiters.push(waiter);
 });
}
function send(client,payload){assert.strictEqual(client.ws.readyState,WebSocket.OPEN,'WebSocket closed before sending');client.ws.send(JSON.stringify(payload));}
function assertWordsSanitized(words,context){
 assert.strictEqual(Array.isArray(words)&&words.length,10,context+': 10 questions expected');
 for(const q of words){
  for(const key of ['correctIndex','meaning','correctAnswer','answer','answerKey']){
   assert.ok(!Object.prototype.hasOwnProperty.call(q,key),context+': '+key+' leaked before submission');
  }
 }
}
async function main(){
 fs.mkdirSync(path.join(dataDir,'profiles'),{recursive:true});
 fs.writeFileSync(path.join(dataDir,'users_database.json'),'[]');
 fs.writeFileSync(path.join(dataDir,'sessions_database.json'),'{}');
 fs.writeFileSync(path.join(dataDir,'study_sync_store.json'),'{}');
 const port=await freePort();
 serverProcess=spawn(process.execPath,[path.join(projectRoot,'server.js')],{cwd:projectRoot,env:{...process.env,PORT:String(port),HTTPS_PORT:'0',DATA_DIR:dataDir,NODE_ENV:'test'},stdio:['ignore','pipe','pipe']});
 serverProcess.stdout.on('data',c=>output+=c.toString());
 serverProcess.stderr.on('data',c=>output+=c.toString());
 let healthy=false;
 for(let i=0;i<80;i++){try{const h=await httpJson(port,'GET','/health');if(h.status===200){healthy=true;break;}}catch(e){}await delay(100);}
 assert.ok(healthy,'server did not boot: '+output.slice(-2000));

 const [a,b]=await Promise.all([register(port,'alpha'),register(port,'bravo')]);
 assert.notStrictEqual(a.id,b.id,'accounts must be distinct');
 const [ca,cb]=await Promise.all([connect(port,a),connect(port,b)]);
 send(ca.client,{type:'JOIN_QUEUE'});
 send(cb.client,{type:'JOIN_QUEUE'});
 const [ma,mb]=await Promise.all([
  waitFor(ca.client,m=>m.type==='MATCH_FOUND',5000),
  waitFor(cb.client,m=>m.type==='MATCH_FOUND',5000)
 ]);
 assert.strictEqual(ma.matchId,mb.matchId,'both users must enter the same match');
 assert.strictEqual(ma.isBotMatch,false,'match must be human-vs-human');
 assert.strictEqual(mb.isBotMatch,false,'match must be human-vs-human');
 assert.strictEqual(ma.opponent.isBot,false,'player A must face a human');
 assert.strictEqual(mb.opponent.isBot,false,'player B must face a human');
 assert.strictEqual(ma.words.length,10,'10 questions expected');
 assert.strictEqual(mb.words.length,10,'same 10 questions expected');
 assert.deepStrictEqual(ma.words.map(q=>q.word),mb.words.map(q=>q.word),'both clients must receive the same question order');
 for(const [player,match] of [[ca.client,ma],[cb.client,mb]]){
  assertWordsSanitized(match.words,'MATCH_FOUND');
 }
 // The authoritative answer is intentionally obtained only after a player submits.
 // This verifies the server's feedback contract rather than importing private answer keys.
 send(ca.client,{type:'SUBMIT_ANSWER',matchId:ma.matchId,wordIndex:5,answer:0,responseTimeMs:1000});
 await delay(120);
 assert.strictEqual(ca.client.messages.filter(m=>m.type==='ANSWER_FEEDBACK').length,0,'out-of-order answer must be rejected');
 for(let i=0;i<10;i++){
  // Player B submits a fixed choice first; the server reveals correctness only to B after submission.
  send(cb.client,{type:'SUBMIT_ANSWER',matchId:mb.matchId,wordIndex:i,answer:0,responseTimeMs:10000});
  const feedback=await waitFor(cb.client,m=>m.type==='ANSWER_FEEDBACK'&&m.wordIndex===i,3000);
  assert.ok(Number.isInteger(feedback.correctIndex)&&feedback.correctIndex>=0&&feedback.correctIndex<=3,'server feedback must include the true answer after submit');
  // Player A then chooses the answer now revealed to the test harness by B's post-submit feedback.
  send(ca.client,{type:'SUBMIT_ANSWER',matchId:ma.matchId,wordIndex:i,answer:feedback.correctIndex,responseTimeMs:700});
  await waitFor(ca.client,m=>m.type==='ANSWER_FEEDBACK'&&m.wordIndex===i,3000);
 }
 const [feedbackA,feedbackB]=await Promise.all([
  waitFor(ca.client,m=>m.type==='MATCH_END',8000),
  waitFor(cb.client,m=>m.type==='MATCH_END',8000)
 ]);
 assert.strictEqual(ca.client.messages.filter(m=>m.type==='ANSWER_FEEDBACK').length,10,'A should receive exactly 10 answer feedback events');
 assert.strictEqual(cb.client.messages.filter(m=>m.type==='ANSWER_FEEDBACK').length,10,'B should receive exactly 10 answer feedback events');
 assert.strictEqual(feedbackA.matchId||ma.matchId,ma.matchId);
 assert.strictEqual(feedbackA.myScore>feedbackA.opponentScore,true,'A should win after correct answers');
 assert.strictEqual(feedbackA.result,'VICTORY');
 assert.strictEqual(feedbackB.result,'DEFEAT');
 assert.strictEqual(feedbackB.myScore,feedbackA.opponentScore);
 assert.strictEqual(feedbackB.opponentScore,feedbackA.myScore);

 // Mid-match disconnect + reconnect test: verify RECONNECT_SUCCESS hides answer keys
 // and preserves round/score state so the match completes cleanly.
 const [ca2,cb2]=await Promise.all([connect(port,a),connect(port,b)]);
 send(ca2.client,{type:'JOIN_QUEUE'});
 send(cb2.client,{type:'JOIN_QUEUE'});
 const [ma2,mb2]=await Promise.all([
  waitFor(ca2.client,m=>m.type==='MATCH_FOUND',5000),
  waitFor(cb2.client,m=>m.type==='MATCH_FOUND',5000)
 ]);
 assert.strictEqual(ma2.matchId,mb2.matchId,'reconnect match must pair both users');
 for(let i=0;i<3;i++){
  send(cb2.client,{type:'SUBMIT_ANSWER',matchId:mb2.matchId,wordIndex:i,answer:0,responseTimeMs:10000});
  const fb=await waitFor(cb2.client,m=>m.type==='ANSWER_FEEDBACK'&&m.wordIndex===i,3000);
  send(ca2.client,{type:'SUBMIT_ANSWER',matchId:ma2.matchId,wordIndex:i,answer:fb.correctIndex,responseTimeMs:700});
  await waitFor(ca2.client,m=>m.type==='ANSWER_FEEDBACK'&&m.wordIndex===i,3000);
 }

 // Force disconnect player A mid-round and verify opponent notification + reconnect recovery.
 ca2.client.ws.terminate();
 const oppDisc=await waitFor(cb2.client,m=>m.type==='OPPONENT_DISCONNECTED',3000);
 assert.strictEqual(oppDisc.state,'RECONNECTING');
 assert.strictEqual(oppDisc.graceSeconds,5);

 const ca2Reconn=await connect(port,a);
 send(ca2Reconn.client,{type:'RECONNECT_MATCH',matchId:ma2.matchId});
 const [reconn,oppReconn]=await Promise.all([
  waitFor(ca2Reconn.client,m=>m.type==='RECONNECT_SUCCESS',4000),
  waitFor(cb2.client,m=>m.type==='OPPONENT_RECONNECTED',4000)
 ]);
 assert.strictEqual(oppReconn.state,'PLAYING');
 assert.strictEqual(reconn.matchId,ma2.matchId);
 assert.strictEqual(reconn.currentIndex,3,'reconnected player must resume at index 3');
 assert.ok(reconn.myScore>0,'reconnected player score must be preserved');
 assert.strictEqual(reconn.myCombo,3,'reconnected player combo must be preserved');
 assert.strictEqual(reconn.opponentIndex,3,'opponent index must be preserved');
 assert.strictEqual(reconn.finished,false);
 assert.ok(reconn.remainingSeconds>0&&reconn.remainingSeconds<=60,'remainingSeconds must be valid');
 assert.deepStrictEqual(reconn.words.map(q=>q.word),ma2.words.map(q=>q.word),'reconnect must preserve match word order');
 assertWordsSanitized(reconn.words,'RECONNECT_SUCCESS');

 // Re-submitting an already-answered question after reconnect must be ignored.
 send(ca2Reconn.client,{type:'SUBMIT_ANSWER',matchId:ma2.matchId,wordIndex:2,answer:0,responseTimeMs:500});
 await delay(100);
 assert.strictEqual(ca2Reconn.client.messages.filter(m=>m.type==='ANSWER_FEEDBACK').length,0,'duplicate pre-disconnect index must be rejected');

 for(let i=3;i<10;i++){
  send(cb2.client,{type:'SUBMIT_ANSWER',matchId:mb2.matchId,wordIndex:i,answer:0,responseTimeMs:10000});
  const fb=await waitFor(cb2.client,m=>m.type==='ANSWER_FEEDBACK'&&m.wordIndex===i,3000);
  send(ca2Reconn.client,{type:'SUBMIT_ANSWER',matchId:ma2.matchId,wordIndex:i,answer:fb.correctIndex,responseTimeMs:700});
  await waitFor(ca2Reconn.client,m=>m.type==='ANSWER_FEEDBACK'&&m.wordIndex===i,3000);
 }
 const [reconnEndA,reconnEndB]=await Promise.all([
  waitFor(ca2Reconn.client,m=>m.type==='MATCH_END',8000),
  waitFor(cb2.client,m=>m.type==='MATCH_END',8000)
 ]);
 assert.strictEqual(ca2Reconn.client.messages.filter(m=>m.type==='ANSWER_FEEDBACK').length,7,'reconnected player should receive remaining 7 feedbacks');
 assert.strictEqual(reconnEndA.result,'VICTORY');
 assert.strictEqual(reconnEndB.result,'DEFEAT');
 assert.strictEqual(reconnEndA.myScore,reconnEndB.opponentScore);
 assert.strictEqual(reconnEndB.myScore,reconnEndA.opponentScore);

 // Reconnecting after match end must return an error, not leak words.
 send(ca2Reconn.client,{type:'RECONNECT_MATCH',matchId:ma2.matchId});
 const afterEndErr=await waitFor(ca2Reconn.client,m=>m.type==='ERROR',3000);
 assert.strictEqual(afterEndErr.message,'Match not found or already ended');

 console.log(JSON.stringify({
  result:'PASS',
  accounts:2,
  matchId:ma.matchId,
  reconnectMatchId:ma2.matchId,
  humanVsHuman:!ma.isBotMatch,
  questionCount:ma.words.length,
  answerKeyHiddenBeforeSubmit:true,
  reconnectAnswerKeyHidden:true,
  reconnectResumedIndex:reconn.currentIndex,
  outOfOrderSubmissionRejected:true,
  answerFeedbackAfterEachSubmission:true,
  playerA:{score:feedbackA.myScore,result:feedbackA.result},
  playerB:{score:feedbackB.myScore,result:feedbackB.result},
  reconnectPlayerA:{score:reconnEndA.myScore,result:reconnEndA.result},
  reconnectPlayerB:{score:reconnEndB.myScore,result:reconnEndB.result},
  matchEndedForBoth:true
 },null,2));
}
main().catch(e=>{console.error(e.stack||e);console.error(output.slice(-3500));process.exitCode=1;}).finally(async()=>{
 for(const ws of sockets){try{ws.close();}catch(e){}}
 await delay(100);
 if(serverProcess){serverProcess.kill();await delay(150);}
 fs.rmSync(dataDir,{recursive:true,force:true});
});
