'use strict';
const assert=require('node:assert/strict');
const placement=require('./bulwark-placement.js');
const {bulwarkEngine}=require('./play/bulwarkhand.js');

let paid=0,allowed=true,active=true,reason='',clip=[];
const f={x:0,z:-13}, hits=[];
const engine=bulwarkEngine({
 me:()=>({x:0,z:0}),bearing:()=>0,ready:()=>true,active:()=>active,
 check:()=>allowed?null:'closed exit',notice:t=>{reason=t},
 spend:cost=>{paid+=cost;return true},foes:()=>[f],
 hit:(foe,w)=>{(foe.bulwarkHits??={})[w.kind]=w.serial;hits.push(w.kind)},rise:part=>clip.push(part.index)
},placement);
allowed=false;
assert(!engine.cast('wall'));
assert.equal(paid,0);
assert.equal(reason,'closed exit');
allowed=true;
assert(engine.cast('wall'));
assert.equal(paid,34);
engine.tick(.02);
assert.deepEqual(clip,[0]);
for(let i=0;i<35;i++)engine.tick(.024);
assert.deepEqual(clip,[0,1,2,3,4,5]);
assert.deepEqual(hits,['wall']);
assert(engine.walkBlock(0,-13));
assert(engine.block(0,-13,.3,8));
assert.equal(engine.block(0,-13,.3,17),null);
assert(engine.cast('wall'));
assert.equal(engine.live.size,1);
engine.tick(15);
assert.equal(engine.live.size,0);
assert(engine.cast('step',f));
engine.tick(.2);
assert(engine.top(f.x,f.z)>2);
assert(!engine.walkBlock(f.x,f.z));
assert.equal(paid,82);
assert(engine.cast('meeting'));
engine.tick(.2);
engine.absorb(engine.live.get('meeting'));
assert(!engine.live.has('meeting'));
active=false;
engine.tick(.02);
assert.equal(engine.live.size,0);
console.log('PASS Bulwarkhand: refusal free, staggered raising, single hostile hit, wall height, replacement, expiry, step and shield');
