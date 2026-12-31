import assert from 'node:assert/strict';
import {advanceDuel,startDuel,woundDuel,DUEL} from './play/magnus-duel-rules.mjs';
const run=(s,p,n,dt=.025,clear=()=>true)=>Array.from({length:n},()=>advanceDuel(s,dt,p,clear)).flat();
let s=startDuel({x:0,z:0}),p={x:0,z:7,lift:0};
assert.equal(woundDuel(s,4),0);let e=run(s,p,150);assert(e.some(x=>x.kind==='lunge-tell'));assert.equal(e.filter(x=>x.kind==='rapier').length,1);assert(e.some(x=>x.kind==='counter-open'));
s=startDuel({x:0,z:0});e=run(s,p,58);assert.equal(s.phase,'tell');p={x:8,z:7,lift:0};e=run(s,p,40);assert.equal(e.filter(x=>x.kind==='rapier').length,0,'sidestep committed thrust');
s=startDuel({x:0,z:0});p={x:0,z:10,lift:0};e=run(s,p,63);assert.equal(s.phase,'springTell');let plan=s.plan;assert.equal(plan.land.x,2.2);assert.equal(plan.land.z,14.4);e=run(s,p,35);assert(s.lift>3);assert.equal(woundDuel(s,3),0);e=run(s,p,35);assert(e.some(x=>x.kind==='land'));assert.equal(s.pos.x,plan.land.x);assert.equal(s.pos.z,plan.land.z);assert(woundDuel(s,3)>0);
s=startDuel({x:0,z:0});e=run(s,p,100,.025,()=>false);assert(!e.some(x=>x.kind==='takeoff'));assert.deepEqual(s.pos,{x:0,z:0});
console.log('Magnus draft duel: salute, one rapier contact, committed sidestep miss, exact spring landing, air/landing counter and blocked footing PASS. Pure rules only; no arena integration.');
