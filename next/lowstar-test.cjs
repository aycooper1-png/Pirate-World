const assert=require('node:assert/strict');
const lowstar=require('./play/lowstar.js');

const light={x:4,z:0,radius:1,hp:4,light:true};
const heavy={x:6,z:1,radius:2,hp:9,light:false};
const outside={x:13,z:0,radius:1,hp:4,light:true};
const crate={x:7,z:0,radius:1,light:true};
let x=0,cost=0,captured=[],lifted=[],cleared=[],bumps=[],subjects=[light,heavy,outside],clear=true,land=true,tilted=0;
const e=lowstar({
 ready:()=>land,balance:()=>100,rank:()=>1,me:()=>({x,z:0}),
 bearing:()=>Math.PI/2,subjects:()=>subjects,clear:()=>clear,canTilt:()=>land,
 spend:n=>cost+=n,blocked:()=>{},start:()=>{},pulse:()=>{},
 capture:s=>captured.push(s),hover:(s,h)=>lifted.push([s,h]),release:(s,o)=>cleared.push([s,o]),
 tip:()=>tilted++,steady:()=>tilted--,fallPlayer:dx=>{if(x+dx>7)return false;x+=dx;return true},
 fallSubject:s=>s!==crate,bump:s=>bumps.push(s)
});
const tick=n=>{for(let i=0;i<n;i++)e.tick(.025)};
assert(e.cast('float'));tick(43);
assert.deepEqual(captured,[light]);assert(lifted.some(([s,h])=>s===light&&h>5));
assert.equal(cost,21);
land=false;tick(1);assert(e.action===null&&cleared[0][1].interrupted);
e.reset();land=true;clear=false;assert(!e.cast('float'));assert.equal(cost,21);
clear=true;subjects=[light,heavy,crate,outside];
assert(e.cast('tilt'));tick(44);
assert(x>=7-26*.025&&x<=7);assert.deepEqual(bumps,[crate]);assert.equal(tilted,0);assert.equal(cost,66);
e.reset();subjects=[light];x=0;assert(e.cast('meeting'));tick(45);
assert.equal(cost,90);assert(cleared.at(-1)[1].landed);
console.log('Lowstar draft passes radius, light-versus-heavy float, tilt cost, captain movement, crate stop and safe interruption');
