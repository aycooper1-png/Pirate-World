import assert from 'node:assert/strict';
import * as T from 'three';
import {vesselProfile,vesselIds,visitPlan,visitorHold,deckBlocked,alongside,hullWidth,NEEDLEFIN_SCALE} from './play/fleet-layout.js';
import {fleetModel,fishingRig} from './play/fleet-model.js';
const p=vesselProfile('needlefin'),deck=visitPlan(p.id),hold=visitorHold(p.id);
assert.deepEqual([p.L,p.W,p.H,p.actorScale,p.guns],[8,3.2,.8,2.5,0]);
assert.equal(deck.outline.bow-deck.outline.stern,20);
assert.equal(deck.waterDepth,2);
assert.equal(hold.headroom,3.6);
let checks=0;
for(let i=0;i<=100;i++){const t=i/50-1,z=deck.outline.stern+20*i/100;assert(Math.abs(deck.outline.width(z)-hullWidth(p,t)*NEEDLEFIN_SCALE)<1e-9);checks++}
function walkable(plan){
 const step=.25,at=(x,z)=>[Math.round(x/step),Math.round(z/step)],start=at(plan.exit.x,plan.exit.z),q=[start],visited=new Set([start.join(',')]);
 assert(!deckBlocked(plan,plan.exit.x,plan.exit.z));
 for(let i=0;i<q.length;i++){const [x,z]=q[i];for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1]]){
  const a=x+dx,b=z+dz,key=[a,b].join(',');if(visited.has(key)||deckBlocked(plan,a*step,b*step))continue;visited.add(key);q.push([a,b]);
 }}
 for(const t of [...plan.rooms,...(plan.hatchStand?[plan.hatchStand]:[])]){
  assert(!deckBlocked(plan,t.x,t.z),t.name);assert(q.some(([x,z])=>Math.hypot(x*step-t.x,z*step-t.z)<.26),t.name+' is accessible');checks+=2
 }
 for(const f of plan.fixtures){assert.equal(deckBlocked(plan,f.x,f.z),!f.walkable,f.kind);checks++}
 for(const a of [-100,100,NaN]){assert(deckBlocked(plan,a,plan.exit.z));checks++}
 return q.length;
}
const d=walkable(deck),h=walkable(hold);
const target={kind:p.id,x:0,z:0,angle:Math.PI/2,speed:p.drift},ship=(x,z,course=0,speed=p.drift)=>({x,z,course,speed});
assert(alongside(ship(0,22),target).ready);
assert(alongside(ship(0,12),target).overlap);
assert(!alongside(ship(0,12),target).ready);
assert(!alongside(ship(0,22,Math.PI),target).ready);
assert(!alongside(ship(0,22,0,0),target).ready);
assert(!alongside(ship(17,22),target).ready);
assert(!alongside(ship(0,32),target).ready);
assert(alongside(ship(34,0),target).overlap);
checks+=8;
for(const id of ['bluecant','hearthbell','patchwake','crownhold']){
 assert(vesselIds.includes(id));assert(visitPlan(id).rooms.length===4);assert(visitorHold(id).rooms.length===3);
 assert.equal(alongside(ship(0,34),{...target,kind:id}).ready,true);checks+=4;
}
// Record real authored vertices, bars and primitive dimensions, not screenshots.
class Batch{
 constructor(){this.points=[]}
 tri(a,b,c){this.points.push(a,b,c)}
 bar(c,a,b,r){this.points.push(a,b);assert(r>0)}
 part(kind,c,x,y,z,w,h,d){this.points.push([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2])}
 finish(){assert(this.points.flat().every(Number.isFinite));const g=new T.Group();g.userData.points=this.points;return g}
}
const model=fleetModel(Batch,T,'needlefin'),points=model.children[0].userData.points;
assert(points.length>800);
const span=i=>Math.max(...points.map(a=>a[i]))-Math.min(...points.map(a=>a[i]));
assert(span(2)>=8&&span(2)<8.1);assert(span(0)>3&&span(0)<3.4);assert(span(1)>6&&span(1)<8);
assert.equal(fishingRig(Batch,T,p.sail).scale.x,2.5);checks+=5;
console.log('PASS',checks,'geometry, clearance and legacy contract checks; reachable positions deck',d,'hold',h,'model points',points.length);
