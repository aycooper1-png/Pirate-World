(async()=>{
 const assert=require('node:assert/strict'),{AttackTimeline,INPUT_TIMING}=await import('./combat-timeline.js'),{ATTACKS}=await import('./combat-pose.js'),{attackSet}=await import('./weapon-data.js');
 for(const dt of [.005,1/60,.05,.17]){
  const a=new AttackTimeline(),hits=[],finishes=[];assert(a.start());assert(!a.start());assert(!a.buffer());
  let loops=0;
  while(a.active&&loops++<500){
   if(a.index<2&&a.phase>=.30)a.buffer();
   for(const e of a.advance(dt)){if(e.type==='impact')hits.push(e.index);if(e.type==='finish')finishes.push(e.index)}
  }
  assert.deepEqual(hits,[0,1,2]);assert.deepEqual(finishes,[0,1,2]);assert(!a.active)
 }
 const a=new AttackTimeline();a.start();a.advance(.1);a.cancel();assert.deepEqual(a.advance(2),[]);assert(a.start(3));assert(!a.buffer());assert.deepEqual(a.advance(1).filter(e=>e.type==='impact').map(e=>e.index),[3]);
 assert(a.start(4));assert(a.chainIn);assert(!a.buffer());assert.deepEqual(a.advance(1).filter(e=>e.type==='impact').map(e=>e.index),[4]);
 assert(a.start());assert.deepEqual(a.advance(NaN),[]);assert.deepEqual(a.advance(0),[]);assert.equal(a.phase,0);
 // No event before contact, exactly one when crossing it, never delayed after cancel.
 const hit=ATTACKS[0].seconds*ATTACKS[0].impact;assert.equal(a.advance(hit-.001).length,0);assert.equal(a.advance(.002).filter(e=>e.type==='impact').length,1);assert.equal(a.advance(.01).length,0);a.cancel();assert.equal(a.advance(10).length,0);
 // The per-weapon buffer is one slot; defense never cancels before contact,
 // and cannot cancel aerial/charged overhead cuts.
 for(const id of Object.keys(INPUT_TIMING)){
  const spec=attackSet(ATTACKS,id),t=INPUT_TIMING[id];
  for(const index of [0,1,2,3,4]){
   const c=new AttackTimeline(spec,id),p=spec[index],contact=p.seconds*p.impact;
   c.start(index);c.advance(contact-.001);assert(!c.canRecover('roll'));assert(!c.canRecover('guard'));
   assert.equal(c.advance(.0011).filter(e=>e.type==='impact').length,1);
   c.advance(t.roll-.001);assert(!c.canRecover('roll'));
   c.advance(.001);assert.equal(c.canRecover('roll'),index<=2);
   c.advance(t.guard-t.roll);assert.equal(c.canRecover('guard'),index<=2);
   c.cancel();assert.deepEqual(c.advance(2),[]);
  }
  const c=new AttackTimeline(spec,id);c.start();assert(!c.buffer());
  const early=Math.max(.05*spec[0].seconds,spec[0].seconds-t.buffer);
  c.advance(early+.001);assert(c.buffer());assert(!c.buffer());c.clearBuffer();
  assert.deepEqual(c.advance(3).map(e=>e.type),['impact','finish']);
 }
 // Execute the production cutlass handlers in an isolated deterministic host:
 // no render clock, no DOM, no synthetic screenshots. All effects are counted
 // at the actual combat part's struck callback.
 const vm=require('node:vm'),fs=require('node:fs'),source=fs.readFileSync(__dirname+'/play/cutlass.js','utf8');
 const {WEAPONS}=await import('./weapon-data.js');
 function host(id){
  const clock=new AttackTimeline(),land={},ctx={atlas:false,book:{open:false},jumpTime:0,dir:0,yaw:0,eyes:false,walking:false,jumpHeight:()=>0,vista:{stage:{burst(){}},cutlassSweep:()=>[]}};
  const P=ctx.Play={save:{weapons:[id],weapon:id},time:0,wait:0,swing:0,foes:[],parts:[{struck(){P.hits++}}],hits:0,on:true,pace:()=>1,land:()=>land,busy:()=>false,me:()=>({x:0,z:0}),far:()=>0,turn:(a,b)=>b-a,sound(){},ui:{note(){}},clearMotionRequest(){}};
  P.strike=()=>P.cutlassStrike(false);
  P.rollReady=()=>true;P.rollCost=()=>18;P.rollStart=()=>{P.cutlassCancel();P.dodge=true;return true};
  P.requestMotion=()=>{if(P.cutlassActive()&&!P.cutlassPastContact())return false;if(P.cutlassSpend(P.rollCost()))return P.rollStart();return false};
  ctx.window={pirateCutlassClock:()=>clock,pirateWeapons:{profiles:WEAPONS,profile:k=>WEAPONS[k],attacks:k=>attackSet(ATTACKS,k)}};
  vm.runInNewContext(source,ctx);
  const step=seconds=>{for(let left=seconds;left>1e-8;){const dt=Math.min(.002,left);P.time+=dt;P.wait=Math.max(0,P.wait-dt);P.cutlassAdvance(dt);left-=dt}};
  const tap=()=>{assert(P.cutlassPress());P.cutlassRelease()};
  return {P,clock,step,tap}
 }
 for(const id of Object.keys(INPUT_TIMING)){
  let {P,clock,step,tap}=host(id);tap();step(.005);tap();step(2);assert.equal(P.hits,2,id+' early press exactly one next cut');
  ({P,clock,step,tap}=host(id));tap();step(.005);tap();step(.04);P.cutlassCancel();step(2);assert.equal(P.hits,0,id+' cancel clears pending cut');
  ({P,clock,step,tap}=host(id));P.wait=1;tap();step(2);assert.equal(P.hits,0,id+' expired request never starts after wait');
  ({P,clock,step,tap}=host(id));tap();step(clock.attacks[0].seconds-INPUT_TIMING[id].buffer+.02);tap();tap();step(2);assert.equal(P.hits,2,id+' repeated press cannot stack a third cut');
  ({P,clock,step,tap}=host(id));tap();step(.005);tap();step(.06);assert(P.cutlassGuardDown());step(.8);assert(P.cutlassGuard());assert.equal(P.hits,1,id+' held guard interrupts recovery without next contact');
  ({P,clock,step,tap}=host(id));tap();const p=clock.attacks[0];step(p.seconds*p.impact+INPUT_TIMING[id].roll+.005);assert(P.cutlassPastContact());assert(P.cutlassGuardDown());assert(P.cutlassGuardUp());assert(P.dodge);step(1);assert.equal(P.hits,1,id+' roll cuts recovery only');
  ({P,clock,step,tap}=host(id));assert(P.cutlassStrike(false,true));step(.18);assert(!P.cutlassPastContact());assert(P.cutlassGuardDown());step(.18);assert(!P.cutlassGuard());step(2);assert(P.cutlassGuard());assert.equal(P.hits,1,id+' heavy remains committed');
 }
 console.log('3 weapons: exact input buffer, 15 attack phase gates, early queue, guard/roll recovery, cancellation, heavy commitment: passed');
 console.log('4 frame steps, buffered 3-cut combo, single impacts, cancel, aerial, heavy and pause checks passed');
})().catch(e=>{console.error(e);process.exitCode=1})
