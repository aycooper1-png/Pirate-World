const assert=require('node:assert/strict');
const {eightwakeEngine,eightwakeArms}=require('./play/eightwake.js');
const center={x:0,z:0};
let targets=[],hits=[],chosen=null,cost=0,clear=true,blocked=false,follow=[],left=0;
const E=eightwakeEngine({
 me:()=>center,bearing:()=>0,ready:()=>true,rank:()=>1,balance:()=>100,targets:()=>targets,
 clear:()=>clear,traverse:()=>chosen,spend:n=>cost+=n,start:()=>{},refuse:()=>{},
 hit:(f,how)=>hits.push([f.id,how]),moveFoe:(f,x,z)=>{if(blocked)return false;f.x+=x;f.z+=z;return true},
 follow:(a,t)=>{follow.push(t);return !blocked},leave:()=>left++
});
const f=(id,x,z,o={})=>({id,x,z,size:1,hp:10,...o});
const run=()=>{for(let i=0;i<80;i++)E.tick(.02)};
function reset(){E.reset();targets=[];hits=[];chosen=null;cost=0;clear=true;blocked=false;follow=[];left=0}
reset();targets=[f('near',6,0),f('far',12,0)];
assert(E.cast(false));run();assert.equal(cost,19);
assert.deepEqual(hits,[['near','take'],['far','collision']]);
reset();targets=[f('captain',6,0,{boss:true}),f('far',12,0)];
assert(E.cast(false));run();assert.deepEqual(hits,[['captain','push']]);
reset();targets=[f('near',6,0),f('far',12,0)];assert(E.cast(false));blocked=true;run();
assert.deepEqual(hits,[['near','take']]);assert.equal(E.throwing,null);
reset();targets=[f('close',6,0),f('same sector',11,0),f('other sector',0,6)];
assert(E.cast(true));run();assert.equal(cost,41);
assert.deepEqual(hits,[['close','sweep'],['other sector','sweep']]);
reset();targets=[f('unreachable',6,0)];clear=false;assert(!E.cast(false));assert.equal(cost,0);
reset();chosen={kind:'cross'};assert(E.cast(true));run();assert.equal(follow.at(-1),1);assert.equal(cost,43);
reset();targets=[f('catch',4,0)];assert(E.cast(false,targets[0]));run();assert.equal(cost,23);assert.deepEqual(hits,[['catch','take']]);
reset();chosen={kind:'climb'};assert(E.cast(true));E.tick(.18);blocked=true;E.tick(.18);
assert.equal(left,1);assert.equal(E.action,null);
const arms=eightwakeArms(.81,{mode:'crown',time:.51,duration:1});
assert.equal(arms.length,8);assert.equal(new Set(arms.map(a=>JSON.stringify(a.at(-1)))).size,8);
assert(arms.every(a=>a.length===9&&a.every(p=>Object.values(p).every(Number.isFinite))));
console.log('Eightwake draft passed throw, collision, wall stop, boss resistance, sector sweep, traverse and eight arm poses');
