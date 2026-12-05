'use strict';
const assert=require('assert');
const fs=require('fs');
const path=require('path');
const vm=require('vm');
const projectRoot=path.resolve(__dirname,'..');
const store=new Map([['cung_dang_completed_nodes',JSON.stringify(['t1_v1'])]]);
const localStorage={getItem:k=>store.has(k)?store.get(k):null,setItem:(k,v)=>store.set(k,String(v)),removeItem:k=>store.delete(k)};
let confirmAnswer=true;
let posts=[];
const user={id:'roadmap-user-1',email:'roadmap-user-1@example.test',targetScore:'650',completedNodes:[]};
const window={
 currentUserAccount:user,
 confirm:()=>confirmAnswer,
 getCurrentUser:()=>user,
 addEventListener(){},
};
const document={getElementById:()=>null,addEventListener(){},querySelector(){return null;},querySelectorAll(){return [];}};
const context={
 window,document,localStorage,console,
 setTimeout,clearTimeout,Promise,Math,Date,JSON,Array,Object,String,Number,RegExp,Map,Set,
 fetch:async(url,options)=>{posts.push({url,options});return {ok:true,status:200,json:async()=>({success:true})};},
 alert(){},showToast(){},switchTab(){},
 SpeechSynthesisUtterance:function(){},
};
vm.runInNewContext(fs.readFileSync(path.join(projectRoot,'js/roadmap-and-traps.js'),'utf8'),context,{filename:'roadmap-and-traps.js',timeout:15000});
const engine=window.PersonalizedRoadmapEngine;
assert.ok(engine,'PersonalizedRoadmapEngine should initialize');
(async()=>{
 // Strict exam-date validation.
 assert.strictEqual(engine.calculateDaysRemaining(),null,'missing date must remain unknown');
 user.examDate='31/02/2027';
 assert.strictEqual(engine.calculateDaysRemaining(),null,'impossible date must be rejected');
 user.examDate='not-a-date';
 assert.strictEqual(engine.calculateDaysRemaining(),null,'malformed date must be rejected');
 user.examDate='2027-02-29';
 assert.strictEqual(engine.calculateDaysRemaining(),null,'non-leap February 29 must be rejected');
 user.examDate='01/01/2027';
 assert.ok(Number.isInteger(engine.calculateDaysRemaining())&&engine.calculateDaysRemaining()>=0,'valid DD/MM/YYYY date must parse');
 user.examDate='2027-01-01';
 assert.ok(Number.isInteger(engine.calculateDaysRemaining()),'valid ISO date must parse');

 // A missing diagnostic is null, not zero.
 user.diagnosticResults=null;
 assert.strictEqual(engine.calculateReadinessScore(),null,'missing readiness must be null');
 user.diagnosticResults={estimatedScore:0,pillarScores:{'gap-part12-listening':0}};
 assert.strictEqual(engine.calculateReadinessScore(),0,'a real zero score remains valid');
 const gaps=engine.calculateGapStats();
 const listening=gaps.find(p=>p.id==='gap-part12-listening');
 const untested=gaps.find(p=>p.id!=='gap-part12-listening');
 assert.strictEqual(listening.tested,true,'measured 0 must count as tested');
 assert.strictEqual(listening.score,0,'measured zero should be retained');
 assert.strictEqual(untested.tested,false,'missing pillar should be untested');
 assert.strictEqual(untested.score,null,'missing pillar must not be converted to zero');
 assert.strictEqual(engine.calculateNodeStates().weakestPillarId,'gap-part12-listening','weakest pillar must come from valid observed score');

 // A signed-in account must not inherit another account's legacy local progress.
 user.diagnosticResults={estimatedScore:200,pillarScores:{}};
 user.completedNodes=[];
 const accountStates=engine.calculateNodeStates();
 assert.strictEqual(accountStates.currentActiveNodeId,'t1_v1','signed-in account must not merge the shared legacy completion key');
 assert.strictEqual(accountStates.nodeStates.t1_v1.status,'current');

 // A guest may read only the new guest-specific store and the legacy guest key.
 const guest={id:'acc-guest-tested',name:'Guest',completedNodes:[],diagnosticResults:{estimatedScore:0,pillarScores:{}}};
 window.currentUserAccount=guest;
 store.set('cung_dang_completed_nodes_guest',JSON.stringify(['t1_v1']));
 const guestStates=engine.calculateNodeStates();
 assert.strictEqual(guestStates.currentActiveNodeId,'t1_v1b','guest-scoped completion should advance only the guest progress');

 // Completion requires passing stage accuracy threshold, confirmation, and syncs to server for an authenticated account.
 window.currentUserAccount=user;
 user.completedNodes=[];
 user.diagnosticResults={estimatedScore:0,pillarScores:{}};
 engine.selectedNodeId='t1_v1';
 engine.renderRoadmapView=()=>{};
 const belowThreshold=await engine.markNodeComplete('t1_v1');
 assert.strictEqual(belowThreshold,false,'below-threshold accuracy must not complete lesson');
 engine.saveNodeScore('t1_v1',85);
 confirmAnswer=false;
 const before=await engine.markNodeComplete('t1_v1');
 assert.strictEqual(before,false,'cancel must not complete lesson');
 assert.deepStrictEqual(user.completedNodes,[],'cancel must not write progress');
 confirmAnswer=true;
 const saved=await engine.markNodeComplete('t1_v1');
 assert.strictEqual(saved,true,'confirmed completion should succeed');
 assert.ok(user.completedNodes.includes('t1_v1'),'completed node should be updated');
 assert.strictEqual(posts.length,1,'signed-in completion should sync to profile endpoint');
 assert.strictEqual(posts[0].url,'/api/user/profile');
 const posted=JSON.parse(posts[0].options.body);
 assert.deepStrictEqual(posted.completedNodes,['t1_v1']);
 console.log(JSON.stringify({result:'PASS',strictDates:true,missingScoreIsUnknown:true,measuredZeroIsValid:true,pillarGapIsNotFabricated:true,accountProgressIsolation:true,guestProgressScoped:true,completionNeedsConfirmation:true,completionSyncedToProfile:true},null,2));
})().catch(e=>{console.error(e.stack||e);process.exitCode=1;});
