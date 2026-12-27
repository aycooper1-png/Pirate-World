// Deterministic engine checks; no WebGL or claims about final art or phone UI.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const box={};vm.createContext(box);vm.runInContext(fs.readFileSync('play/copperflash.js','utf8'),box);
let me={x:0,z:0},ready=true,wall=false,end=null,hits=[],pulses=[],names=[],evades=0,thunders=0,crowd=[];
const foes=[{x:8,z:0,id:1},{x:21,z:0,id:2},{x:32,z:0,id:3}];
const c=box.copperEngine({me:()=>({...me}),ready:()=>ready,put:q=>{me={...q};end=q},pass:(a,b)=>!wall||b.x<12,aim:()=>q=>q.z,
 bodies:()=>crowd,targets:()=>foes,hit:(f,d)=>hits.push([f.id,d]),pulse:q=>pulses.push(q),name:n=>names.push(n),evade:()=>evades++,thunder:()=>thunders++});
c.marks=[{x:10,z:0},{x:20,z:0},{x:30,z:0}];
assert(c.fire());assert.equal(c.energy,82);assert(c.active);assert(c.flash>.1);assert(c.evade(true));assert(!c.evade(true,true));assert(!c.evade(false));
c.tick(.17);assert.equal(me.x,10);assert.deepEqual(hits,[[1,3.5]]);c.tick(.2);assert(!c.active);assert(!c.evade(true));
c.tick(2);me={x:0,z:0};hits=[];assert(c.fire(true));assert.equal(c.energy,52);assert.equal(names.at(-1),'Harbour Circuit!');assert(c.evade(true,true));assert(c.evade(false));assert(c.protected());
crowd=[[5,0,2],[15,0,2],[25,0,2]];
for(let i=0;i<4;i++)c.tick(.2);assert.equal(me.x,30);assert.equal(hits.length,3);assert(hits.every(x=>x[1]===6));assert.equal(new Set(hits.map(x=>x[0])).size,3);assert.equal(c.trail.length,3);assert(c.trail.every(p=>p.life>0));assert(!c.active);assert(!c.protected());assert(!c.evade(false));assert(!c.evade(true,true));assert.equal(thunders,0);c.tick(.25);assert.equal(thunders,1);c.tick(.1);assert.equal(thunders,1);
crowd=[];me={x:0,z:0};c.tick(2);wall=true;assert(!c.clear(me,{x:30,z:0}));assert(c.fire());c.tick(.2);assert.equal(me.x,10);c.tick(.2);c.tick(2);
wall=false;me={x:0,z:0};assert(c.fire());wall=true;c.marks=[];c.tick(.2);assert.equal(me.x,10);c.tick(.2);c.tick(2);
wall=false;me={x:0,z:0};c.energy=10;assert(!c.fire());c.energy=100;assert(c.fire());ready=false;c.tick(.05);assert(!c.active);assert(!c.evade(true));ready=true;c.lose();assert(!c.fire());
console.log('Copperflash: timed transformation, tap damage, three-hop named circuit, deduplicated damage, wall sweep, energy gate, cancellation, loss pass.');
