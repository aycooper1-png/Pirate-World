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

// New use from a normal street, after there are no fixed marks in range.
const settlements=[
 {name:'narrow quay',inside:q=>q.x>=0&&q.x<165&&Math.abs(q.z)<9&&!(q.x>65&&q.x<72&&Math.abs(q.z)>4)},
 {name:'market alleys',inside:q=>Math.abs(q.x)<75&&Math.abs(q.z)<55&&!(q.x>15&&q.x<25&&q.z>4&&q.z<28)},
 {name:'cliff lane',inside:q=>q.x>=0&&q.x<150&&q.z>=0&&q.z<38&&!(q.x>43&&q.x<101&&q.z>16)}
];
let seed=1224;
function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
for(const [i,town] of settlements.entries())for(let j=0;j<10;j++){
 let start;do {start={x:10+random()*27,z:i===0?random()*10-5:2+random()*6}} while(!town.inside(start));
 let at={...start},charged=0;
 const engine=box.copperEngine({me:()=>at,ready:()=>true,pass:(a,b)=>town.inside(b),landing:town.inside,
  put:q=>{assert(town.inside(q));at=q},aim:()=>()=>0,bearing:()=>random()*Math.PI*2,
  targets:()=>[],hit(){},pulse(){charged++},name(){}});
 engine.marks=[{x:start.x+200,z:start.z}];
 assert(engine.fire(true),town.name+' '+j+' could not find a spot');
 assert(engine.route.length>=1&&engine.route.length<=3);
 let last=start;
 for(const q of engine.route){const d=Math.hypot(last.x-q.x,last.z-q.z);assert(d>=12-1e-8&&d<=28+1e-8);last=q}
 for(let k=0;k<30&&engine.active;k++)engine.tick(.05);
 assert(engine.trail.length>=1);
 assert(charged>=2&&at!==start);
 assert(!engine.active&&!engine.beacons.length);
}
let refusals=0,payments=0;
const confined=box.copperEngine({me:()=>({x:0,z:0}),ready:()=>true,pass:(_,q)=>Math.hypot(q.x,q.z)<8,
 aim:()=>()=>0,targets:()=>[],pulse(){payments++},fizzle(){refusals++}});
assert(!confined.fire(true));
assert.equal(refusals,1);assert.equal(payments,0);assert.equal(confined.energy,100);
assert(!confined.active&&!confined.cooldown&&!confined.flash&&!confined.thunder);
console.log('30 seeded street starts across three model layouts pass. Confined hold fizzles for zero cost and no effects.');
