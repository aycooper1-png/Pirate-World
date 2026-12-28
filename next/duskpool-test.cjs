const assert=require('node:assert/strict');
const make=require('./play/duskpool.js');

let position={x:0,z:0},cost=0,events=[],light=false,blockLanding=false,ready=true,rank=1,balance=100;
const foe={x:9,z:0,rot:Math.PI/2,size:1};
const engine=make({
 me:()=>position,bearing:()=>Math.PI/2,rank:()=>rank,ready:()=>ready,balance:()=>balance,
 targets:()=>[foe],visible:()=>true,clear:()=>!light,landing:()=>!blockLanding,
 put:p=>{position=p},spend:n=>{cost+=n;balance-=n},
 start:()=>{},pulse:(p,event)=>events.push(event),blocked:()=>events.push('blocked'),
 hit:(f,meet,repeat)=>events.push({meet,repeat})
});
function reset(){
 engine.reset();position={x:0,z:0};cost=0;events=[];light=false;blockLanding=false;ready=true;balance=100;
}
function tick(n){for(let i=0;i<n;i++)engine.tick(.03)}
assert(engine.cast(true));assert.equal(cost,42);
tick(45);
assert.deepEqual(events.filter(x=>x==='rise'),['rise','rise','rise']);
assert.deepEqual(events.filter(x=>typeof x==='object').map(x=>x.repeat),[false,true,true]);
assert.equal(engine.action,null);assert.equal(engine.cast(false),false);tick(51);assert(engine.cast(false));
reset();light=true;assert(!engine.cast(true));assert.equal(cost,0);
reset();assert(engine.cast(false));tick(3);light=true;tick(9);
assert.deepEqual(position,{x:0,z:0});assert.equal(engine.action,null);
assert.deepEqual(events,['sink','blocked']);
reset();blockLanding=true;assert(!engine.cast(false));assert.equal(cost,0);
reset();ready=false;assert(!engine.cast(false));
reset();balance=16;assert(!engine.cast(false));assert.deepEqual(events,[]);
reset();rank=3;assert(engine.cast(false,true));tick(15);assert(events.some(x=>x.meet));assert.equal(cost,22);
reset();assert(engine.cast(false));tick(4);engine.reset();tick(8);assert.deepEqual(position,{x:0,z:0});
console.log('Duskpool passed: three distinct traversals, repeat damage, costs, cooldown, light, occupancy, Meeting and safe reset');
