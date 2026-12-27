import assert from 'node:assert/strict';
import {knockseed,KNOCKSEED as K} from './play/knockseed.js';
const setup=()=>{
 const user={x:10,z:0},foe={x:23,z:0},far={x:45,z:0},hits=[],bursts=[];
 let balance=100,dark=false,wall=false;
 const power=knockseed({user:()=>user,targets:()=>[foe,far],reach:(a,b)=>!wall||Math.max(a.x,b.x)<27,
  surface:q=>!dark||q.x<30,balance:()=>balance,spend:n=>balance-=n,armed(){},blast:p=>bursts.push(p.order),
  strike:o=>hits.push(o)});
 return {power,user,foe,far,hits,bursts,get balance(){return balance},water:()=>dark=true,wall:()=>wall=true}
};
const aim={x:20,z:0};
{
 const s=setup();assert.equal(s.power.tap(aim),'armed');assert.equal(s.balance,100-K.tapCost);
 s.power.tick(K.fuse-.01);assert.deepEqual(s.bursts,[]);
 s.user.x=16;s.power.tick(.02);assert.deepEqual(s.bursts,[1]);assert.deepEqual(s.hits,[s.foe,s.user]);
}
{
 const s=setup();assert.equal(s.power.hold(aim),'armed');assert.equal(s.balance,100-K.holdCost);
 s.power.tick(4);assert.deepEqual(s.bursts,[1,2,3,4,5]);assert.deepEqual(s.hits,[s.foe,s.far]);
}
for(const block of ['water','wall']){
 const s=setup();s[block]();assert.equal(s.power.hold(aim),'surface');assert.equal(s.balance,100);assert.equal(s.power.pending().length,0);
}
{
 const s=setup();assert.equal(s.power.tap({x:80,z:0}),'reach');assert.equal(s.balance,100);
 s.power.hold(aim);s.water();s.power.tick(3);assert.deepEqual(s.bursts,[1,2]);assert.equal(s.power.pending().length,0);
}
console.log('Knockseed: timed contact and recoil, five ordered bursts, one hit per cast, wet surfaces, blocked route, out-of-reach aim and cost checks passed.');
