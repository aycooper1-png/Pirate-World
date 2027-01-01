import assert from 'node:assert/strict';
import * as c from './play/crownhold-interior.mjs';
import {visitorInterior} from './play/visitor-interiors.mjs';

assert.equal(visitorInterior('crownhold'),c);
assert.equal(c.VERSION,1);
assert.equal(c.plan().interiorId,'crownhold');
assert.equal(c.plan().hatch,null);
const step=.5,dirs=[[step,0],[-step,0],[0,step],[0,-step]];
const key=s=>[s.level,Math.round(s.x/step),Math.round(s.z/step)].join(':');
const seed=c.entry(),queue=[seed],seen=new Map([[key(seed),seed]]);
for(let i=0;i<queue.length;i++)for(const [dx,dz] of dirs){
 const s=queue[i],q=c.walk(s,dx,dz);assert.ok(Math.abs(q.y-s.y)<=.26,'no vertical teleport');
 if(Math.hypot(q.x-s.x-dx,q.z-s.z-dz)>1e-6)continue;
 if(!seen.has(key(q))){seen.set(key(q),q);queue.push(q)}
}
const near=(level,x,z)=>queue.find(s=>s.level===level&&Math.hypot(s.x-x,s.z-z)<.8);
for(const r of c.rooms)assert.ok(near('hold',r.x,r.z),'unreachable '+r.name);
assert.ok(near('command',31.5,12),'command stern unreachable');
assert.ok(near('deck',29.5,40),'deck unreachable');
const goal=near('hold',c.cargo.x,c.cargo.z),command=near('command',31.5,12);
assert.ok(goal&&command);
assert.ok(c.ceilingAt(goal.z)-goal.y>=c.bodyHeight,'gun-deck headroom');
assert.equal(c.restore({layoutVersion:0,level:'hold',x:31.5,z:46}).level,'deck','old hold save wakes on deck');
assert.equal(c.restore({...goal,layoutVersion:c.VERSION}).level,'hold');
assert.equal(c.restore({...command,layoutVersion:c.VERSION}).level,'command');
assert.equal(c.stateAt('hold',c.fixtures[0].x,c.fixtures[0].z),null,'desk blocks the magazine fixture');
assert.ok(c.stateAt('command',c.COMMAND_STAIRS.x,18.9),'quarterdeck starts at the head of its stair');
// No mast in a stair, in the gangway or in anybody's way; nobody stands inside anything.
for(const m of c.MASTS)for(const q of [c.STAIRS,c.COMMAND_STAIRS])assert.ok(Math.abs(m.x-q.x)>q.half+1||m.z<q.top-1||m.z>q.bottom+1,'mast in a stair');
for(const q of c.people)assert.ok(near(q.level||'deck',q.x,q.z),q.name+' can be reached');
for(const z of [25,69])assert.ok(near('hold',c.outline.center-3.4,z),'room at '+z);
assert.ok(near('deck',31.5,79),'bow');
console.log('PASS Crownhold continuous deck, gun deck, command stern, headroom and old-save migration',JSON.stringify({states:new Set(queue.map(s=>s.level)),points:queue.length}));
