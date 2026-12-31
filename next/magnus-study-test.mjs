import assert from 'node:assert/strict';import {SHEET,STEP,springPlan,springAt,counterWindow} from './play/magnus-study.mjs';
assert.equal(SHEET.power,null);let n=0;
for(let i=0;i<72;i++){const a=i*Math.PI/36,x=Math.sin(a),z=Math.cos(a);for(const side of [-1,1])for(const length of [1,5,10,14]){
 const f={x:13,z:-7},q={x:f.x+x*length,z:f.z+z*length};const p=springPlan(f,q,side,()=>true);assert(p);
 assert(Math.abs((p.land.x-q.x)*x+(p.land.z-q.z)*z-2*STEP)<1e-7);
 assert(Math.abs((p.land.x-q.x)*z-(p.land.z-q.z)*x-side*STEP)<1e-7);
 assert.equal(springPlan(f,q,side,()=>false),null);
 assert(springAt(p,p.time/2).lift>=7.4);assert(springAt(p,p.time).lift===0);
 assert(counterWindow(p).closes>p.time);n++;
}}
assert.equal(springPlan({x:0,z:0},{x:0,z:0},1,()=>true),null);
console.log(n+' original spring landing contracts, both sides, clear-footing rejection and readable counter window PASS. Studio only.');
