import assert from 'node:assert/strict';
import * as p from './play/bluecant-interior.mjs';
import {visitorInterior} from './play/visitor-interiors.mjs';
import {visitPlan} from './play/fleet-layout.js';
assert.equal(visitorInterior('bluecant'),p);
for(const id of ['cutter'])assert.equal(visitorInterior(id),null);
assert.equal(p.outline.bow-p.outline.stern,55);
assert.equal(p.plan().hatch,null);
// Reachability graph uses the *real swept movement* at every edge, not
// independent occupancy grids. Multiple surfaces share x/z but not state.
const step=.5,dirs=[[step,0],[-step,0],[0,step],[0,-step]];
const key=s=>[s.level,Math.round(s.x/step),Math.round(s.z/step)].join(':');
const seed=p.entry(),queue=[seed],seen=new Map([[key(seed),{s:seed,parent:null}]]),counts={};
let maxRise=0,maxDrop=0,edges=0;
for(let i=0;i<queue.length;i++){
 const s=queue[i];counts[s.level]=(counts[s.level]||0)+1;
 assert.ok(p.stateAt(s.level,s.x,s.z),'Every reachable centre must be valid');
 if(s.level==='hold')assert.ok(p.ceilingAt(s.z)-s.y>=p.bodyHeight);
 if(s.level==='stairs')assert.ok(p.cabinEye(s.x,s.y+p.bodyHeight,s.z,true).y>=s.y+p.bodyHeight-1e-8);
 for(const [dx,dz] of dirs){
  const q=p.walk(s,dx,dz);edges++;
  assert.ok(Math.abs(q.y-s.y)<=Math.hypot(dx,dz)*.49+.005,'No vertical teleport');
  maxRise=Math.max(maxRise,q.y-s.y);maxDrop=Math.max(maxDrop,s.y-q.y);
  if(Math.hypot(q.x-s.x-dx,q.z-s.z-dz)>1e-6)continue;
  const k=key(q);if(seen.has(k))continue;seen.set(k,{s:q,parent:key(s)});queue.push(q);
 }
}
const near=(level,x,z)=>queue.find(s=>s.level===level&&Math.hypot(s.x-x,s.z-z)<.76);
const at=(level,x,z)=>{const s=near(level,x,z);assert.ok(s,'unreachable '+[level,x,z]);return s};
for(const r of p.rooms)at('hold',r.x,r.z);
for(const o of p.people){assert.ok(p.stateAt(o.level,o.x,o.z),'person stands on clear deck');at(o.level,o.x,o.z);}
at('deck',18,54);at('deck',18,12);at('stairs',p.STAIRS.x,30);
for(const f of p.fixtures)for(const x of [f.x-f.w/2,f.x+f.w/2])for(const z of [f.z-f.d/2,f.z+f.d/2])assert.ok(p.insideHalf(z)>Math.abs(x-p.outline.center),'furniture fits hull '+f.kind);
for(const x of [p.outline.center-4,p.outline.center+4])for(const z of [25,30,35])at('deck',x,z);
for(const dz of [-p.BRIDGE.half+p.bodyRadius,0,p.BRIDGE.half-p.bodyRadius]){
 const atBridge=p.stateAt('bridge',p.BRIDGE.deckX-.1,p.BRIDGE.z+dz);
 assert.ok(atBridge,'bridge boundary');const deck=p.walk(atBridge,.3,0);
 assert.equal(deck.level,'deck','all bridge lanes join deck');
 assert.equal(p.walk(deck,-.3,0).level,'bridge');
}
const goal=at('hold',p.cargo.x,p.cargo.z);
for(const f of [...p.deckFixtures,...p.lamps.map(l=>({...l,kind:'lamp',w:.95,d:.95}))]){
 for(const x of [f.x-f.w/2,f.x+f.w/2])for(const z of [f.z-f.d/2,f.z+f.d/2])assert.ok(p.outline.contains(x,z),'deck furniture fits '+f.kind);
 assert.ok(Math.abs(f.x-p.STAIRS.x)>=p.STAIRS.half+f.w/2||f.z+f.d/2<=p.STAIRS.top||f.z-f.d/2>=p.STAIRS.bottom,'no fixture within physical stair aperture '+f.kind);
}
for(const mast of p.deckFixtures.filter(f=>f.kind==='deckmast')){
 const foot=p.fixtures.find(f=>f.kind==='mastfoot'&&f.x===mast.x&&f.z===mast.z);
 assert.ok(foot&&foot.h===p.ROOF-p.FLOOR,'continuous mast through hold');
 assert.equal(p.holdSurface(foot.x,foot.z),null);
 assert.ok(Math.abs(mast.x-p.STAIRS.x)>p.STAIRS.half+mast.w/2+p.bodyRadius||mast.z+mast.d/2+p.bodyRadius<p.STAIRS.top||mast.z-mast.d/2-p.bodyRadius>p.STAIRS.bottom,'mast clear of stair');
}
for(const l of p.lamps)assert.equal(p.deckSurface(l.x,l.z),null,'lamp physically blocks');
assert.equal(p.deckFixtures.filter(f=>f.kind==='deckcannon').length,visitPlan('bluecant').fixtures.filter(f=>f.kind==='deckcannon').length);
assert.deepEqual(p.people.map(({id,name})=>({id,name})),visitPlan('bluecant').people.map(({id,name})=>({id,name})));
for(const r of p.plan().rooms)at('deck',r.x,r.z);
for(let i=0;i<=60;i++){
 const z=p.STAIRS.top+(p.STAIRS.bottom-p.STAIRS.top)*i/60;
 for(const x of [p.STAIRS.x-p.STAIRS.half+p.bodyRadius,p.STAIRS.x,p.STAIRS.x+p.STAIRS.half-p.bodyRadius]){
  const q=p.stateAt('stairs',x,z);assert.ok(q,'full stair lane');
  assert.ok(p.cabinEye(x,q.y+p.bodyHeight,z,true).y>=q.y+p.bodyHeight-1e-7,'headroom across stair');
 }
}

function pathTo(s){const list=[s];for(let n=seen.get(key(s));n.parent;n=seen.get(n.parent))list.push(seen.get(n.parent).s);return list.reverse()}
function follow(route){let s=route[0];const levels=[s.level];for(const t of route.slice(1)){
 const q=p.walk(s,t.x-s.x,t.z-s.z);assert.ok(Math.hypot(q.x-t.x,q.z-t.z)<1e-5&&Math.abs(q.y-t.y)<1e-6,'roundtrip edge '+JSON.stringify({s,t,q}));
 if(q.level!==s.level)levels.push(q.level);s=q
 }return {s,levels}}
const path=pathTo(goal),out=follow(path),back=follow(path.slice().reverse());
for(const r of p.rooms){const route=pathTo(at('hold',r.x,r.z));assert.ok(p.exit(follow(route.slice().reverse()).s),'each room has return route');}
for(const person of p.people){const route=pathTo(at(person.level,person.x,person.z));assert.ok(p.exit(follow(route.slice().reverse()).s),'each person has return route');}
assert.deepEqual(out.levels,['quay','bridge','deck','stairs','hold']);
assert.deepEqual(back.levels,['hold','stairs','deck','bridge','quay']);
assert.ok(p.exit(back.s));
for(const [level,x,z] of [['deck',p.STAIRS.x,30],['hold',p.STAIRS.x,32],['hold',21.5,22],['hold',30,32],['bridge',10,9],['stairs',24,30]])assert.equal(p.stateAt(level,x,z),null,'wall/hole/rail '+[level,x,z]);
assert.equal(p.restore({level:'hold',layoutVersion:2,x:9.6,z:14.4}).level,'deck');
for(const s of [seed,at('bridge',10,14),at('deck',22,31),at('stairs',p.STAIRS.x,30),goal]){
 assert.deepEqual(p.restore({...s,layoutVersion:p.VERSION}),s);
}
assert.equal(p.restore({layoutVersion:3,level:'hold',x:0,z:0}).level,'deck');
assert.equal(p.restore({layoutVersion:2,level:'deck',x:22,z:29}).level,'deck');
// High-speed walking cannot tunnel through a bulkhead or the outer hull.
const h=p.stateAt('hold',21.5,28);assert.ok(h);
const wall=p.walk(h,0,-10);assert.ok(wall.z>22);
const rail=p.walk(p.stateAt('deck',22,30),100,0);assert.ok(rail.x<outlineMax(30));
function outlineMax(z){return p.outline.center+p.outline.width(z)}
console.log(JSON.stringify({counts,edges,pathSteps:path.length-1,levels:out.levels,return:back.levels,maxRise,maxDrop,headroom:p.ceilingAt(30)-p.FLOOR,legacyHold:p.restore({layoutVersion:2,level:'hold'})},null,2));
console.log('PASS Blue Cant continuous navigation, clearance, collision, all rooms, roundtrip, migration and isolated visitor selection');
