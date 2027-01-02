const assert=require('node:assert/strict');require('./play/static-fight.js');const S=global.pirateStatic;
let count=0;for(let mask=0;mask<16;mask++){const x=Object.fromEntries(['ordoFallen','defeated','abbeyMoving','likedChange'].map((k,i)=>[k,!!(mask&(1<<i))]));assert.equal(S.eligible(x),mask===15);count++}
for(const choice of [false,null,0,1,'true',undefined]){assert(!S.unlock(S.create(0,0),choice));count++}
const s=S.create(0,0);assert(!S.defeat(s,true));assert(!S.release(s,0,s.nodes[0]));assert(!S.show(s,s.home,true));assert(S.unlock(s,true));assert(!S.unlock(s,true));assert(!S.defeat(s,false));assert(S.defeat(s,true));
for(const i of [2,0,1]){assert(!S.release(s,i,{x:NaN,z:0}));assert(!S.release(s,i,{x:s.nodes[i].x+6,z:s.nodes[i].z}));assert(S.release(s,i,s.nodes[i]));assert(!S.release(s,i,s.nodes[i]));count+=4}
assert(s.abbeyMoving&&s.stage==='show');assert(!S.show(s,{x:8,z:0},true));assert(!S.show(s,s.home,false));assert(S.show(s,s.home,true));assert(!S.show(s,s.home,true));assert(S.eligible(s));console.log('PASS Static',count,'truth-table and invalid/repeated action cases plus ordered prerequisite and completion');
