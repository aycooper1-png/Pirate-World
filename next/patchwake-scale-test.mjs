import assert from 'node:assert/strict';
import {vesselProfile,visitPlan,visitorHold,deckBlocked,alongside,hullWidth} from './play/fleet-layout.js';
const p=vesselProfile('patchwake'),d=visitPlan('patchwake'),h=visitorHold('patchwake'),o=d.outline;
assert.equal(p.L*p.actorScale*.4,24);
assert.equal((o.bow-o.stern)*.4,24);
assert.ok((h.map[0].length-2)*h.cell* .4 < p.W);
assert.ok((h.map.length-2)*h.cell*.4 < p.L);
assert.ok(Math.abs(o.width((o.stern+o.bow)/2)*.8-8.6)<1e-9);
assert.equal(d.fixtures.filter(f=>f.kind==='deckcannon').length,p.guns*2);
for(let i=0;i<=100;i++){
 const z=o.stern+(o.bow-o.stern)*i/100;
 assert.ok(Math.abs(o.width(z)-hullWidth(p,2*i/100-1)*p.actorScale)<1e-9);
}
assert.equal(d.fixtures.filter(f=>f.kind==='brokenmast').length,1);
assert.equal(d.fixtures.filter(f=>f.kind==='fallen-yard').length,1);
for(const f of d.fixtures){
 if(!f.walkable)assert.ok(deckBlocked(d,f.x,f.z),f.kind+' solid');
 for(const dz of [-f.d/2,f.d/2])for(const dx of [-f.w/2,f.w/2])assert.ok(o.contains(f.x+dx,f.z+dz),f.kind+' spills beyond hull');
}
function reach(plan,points){
 const q=.25, key=(x,z)=>Math.round(x/q)+','+Math.round(z/q);
 const start=plan.exit, queue=[[Math.round(start.x/q),Math.round(start.z/q)]],seen=new Set([key(start.x,start.z)]);
 for(let i=0;i<queue.length;i++){const [x,z]=queue[i];for(const [u,v] of [[x+1,z],[x-1,z],[x,z+1],[x,z-1]]){const k=u+','+v;if(seen.has(k)||deckBlocked(plan,u*q,v*q))continue;seen.add(k);queue.push([u,v]);}}
 for(const r of points){assert.ok(!deckBlocked(plan,r.x,r.z),r.name||'anchor blocked');assert.ok(seen.has(key(r.x,r.z)),(r.name||'anchor')+' unreachable');}
 return seen.size;
}
assert.equal(d.layoutVersion,2);assert.equal(h.layoutVersion,2);
const deck=reach(d,[...d.rooms,...d.people,d.hatchStand,d.hatch]),hold=reach(h,h.rooms);
const t={kind:'patchwake',x:0,z:0,angle:Math.PI/2,speed:53};
const ship=(x,z,course=0,speed=53)=>({x,z,course,speed});
assert(alongside(ship(0,30),t).ready);
assert(alongside(ship(0,5),t).overlap);
assert(!alongside(ship(0,30,Math.PI),t).ready);
assert(!alongside(ship(0,30,0,0),t).ready);
console.log('PASS physical hull, matching deck, walkable stations and hold',JSON.stringify({length:24,beam:8.6,deckGrid:deck,holdGrid:hold}));
