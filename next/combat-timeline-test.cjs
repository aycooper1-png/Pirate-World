(async()=>{
 const assert=require('node:assert/strict'),{AttackTimeline}=await import('./combat-timeline.js'),{ATTACKS}=await import('./combat-pose.js');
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
 console.log('4 frame steps, buffered 3-cut combo, single impacts, cancel, aerial, heavy and pause checks passed');
})().catch(e=>{console.error(e);process.exitCode=1})
