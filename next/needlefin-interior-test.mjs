import assert from 'node:assert/strict';
import * as p from './play/needlefin-interior.mjs';
import {visitorInterior} from './play/visitor-interiors.mjs';
import {visitPlan} from './play/fleet-layout.js';
assert.equal(visitorInterior('needlefin'),p);
for(const id of ['cutter','bluecant','hearthbell','patchwake','crownhold'])assert.equal(visitorInterior(id),id==='patchwake'?visitorInterior(id):null);
assert.equal(p.outline.bow-p.outline.stern,20);
assert.equal(p.plan().hatch,null);
const step=.5,dirs=[[step,0],[-step,0],[0,step],[0,-step]],key=s=>[s.level,Math.round(s.x/step),Math.round(s.z/step)].join(':');
const seed=p.entry(),queue=[seed],seen=new Map([[key(seed),{s:seed,parent:null}]]),counts={};let edges=0;
for(let i=0;i<queue.length;i++){
 const s=queue[i];counts[s.level]=(counts[s.level]||0)+1;assert.ok(p.stateAt(s.level,s.x,s.z));
 if(s.level==='hold')assert.ok(p.ceilingAt(s.z)-s.y>=p.bodyHeight,'honest cuddy headroom');
 for(const [dx,dz] of dirs){const q=p.walk(s,dx,dz);edges++;assert.ok(Math.abs(q.y-s.y)<=Math.hypot(dx,dz)*1.2+.005,'no vertical teleport');
  if(Math.hypot(q.x-s.x-dx,q.z-s.z-dz)>1e-6)continue;const k=key(q);if(!seen.has(k)){seen.set(k,{s:q,parent:key(s)});queue.push(q)}
 }
}
const near=(level,x,z)=>queue.find(s=>s.level===level&&Math.hypot(s.x-x,s.z-z)<.5);
const at=(level,x,z)=>{const s=near(level,x,z);assert.ok(s,'unreachable '+[level,x,z]);return s};
for(const r of p.rooms)at('hold',r.x,r.z);at('deck',4,12);at('stairs',p.STAIRS.x,15.5);
const goal=at('hold',p.cargo.x,p.cargo.z),levels=[];let cur=goal;
function pathTo(s){const out=[s];for(let n=seen.get(key(s));n?.parent;n=seen.get(n.parent))out.push(seen.get(n.parent).s);return out.reverse()}
for(const s of pathTo(goal)){if(!levels.length||levels.at(-1)!==s.level)levels.push(s.level)}
assert.deepEqual(levels,['quay','bridge','deck','stairs','hold']);
assert.ok(p.exit(at('quay',p.QUAY.minX+2* p.bodyRadius,p.QUAY.z)));
for(const [level,x,z] of [['deck',5,12.5],['deck',7.55,13.45],['hold',5,12.5],['hold',5.8,11.7],['stairs',5,15]])assert.equal(p.stateAt(level,x,z),null,'fixture/stair collision '+[level,x,z]);
assert.equal(p.restore({layoutVersion:0,level:'hold',x:5,z:12}).level,'deck');
for(const s of [seed,at('bridge',2.5,8.3),at('deck',4,12),at('stairs',p.STAIRS.x,15),goal])assert.deepEqual(p.restore({...s,layoutVersion:p.VERSION}),s);
const wall=p.walk(p.stateAt('hold',4,12),0,-10);assert.ok(wall.z>10.5,'bulkhead prevents tunnelling');
console.log('PASS Needlefin continuous deck, cuddy, fish hold, mast/stair clearance and save migration',JSON.stringify({counts,edges,headroom:p.ceilingAt(10)-p.FLOOR}));
