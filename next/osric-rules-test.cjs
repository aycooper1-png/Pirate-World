const assert=require('node:assert/strict');require('./play/osric-rules.js');
const O=pirateOsric,S=O.S,high={listen:4,hold:4,press:4},low={listen:3,hold:5,press:5},m={x:0,z:0};
let tests=0;for(let a=0;a<=5;a++)for(let b=0;b<=5;b++)for(let c=0;c<=5;c++){assert.equal(O.mastery({listen:a,hold:b,press:c}),a>=4&&b>=4&&c>=4);tests++}
assert.equal(O.roster.length,15);assert.equal(new Set(O.roster).size,15);
const ready=(t)=>{const s=O.create(0,0);assert(!O.hit(s,8));assert(O.take(s));assert(!O.take(s));assert(!O.beginHold(s,m));assert(O.toss(s,t));assert(!O.toss(s,t));for(const n of O.roster){assert(O.retinue(s,n));assert(!O.retinue(s,n))}while(s.hp>0)assert(O.hit(s,8));assert.equal(s.phase,'fallen');assert(O.beginHold(s,m));return s};
let a=ready(high);for(let i=0;i<121;i++)O.advance(a,.1,m,high);assert.equal(a.result,'restored');assert.equal(a.burden,0);
a=ready(low);for(let i=0;i<130;i++)O.advance(a,.1,m,low);assert.notEqual(a.result,'restored');assert.equal(a.phase,'failed');
a=ready(high);O.advance(a,.1,{x:10,z:0},high);assert.equal(a.result,'broke the hold');
a=ready(high);O.advance(a,.1,m,high,{hurt:true});assert.equal(a.result,'broke the hold');
a=O.create(0,0);O.take(a);O.toss(a,low);assert(a.burden===S.throwCost);O.drop(a);for(let i=0;i<20;i++)O.advance(a,.1,m,low);assert.equal(a.burden,0);assert(O.recoverSpear(a));
a=O.create(0,0);O.take(a);let e=[];for(let i=0;i<25;i++)e.push(...O.advance(a,.1,m,high));assert(e.find(x=>x.kind==='thrust').hit);while(a.phase!=='tell')O.advance(a,.1,m,high);const old={...a.plan};e=[];while(a.phase==='tell')e.push(...O.advance(a,.1,{x:20,z:20},high));assert.deepEqual(a.plan,old);assert(e.find(x=>x.kind==='frost')&&!e.find(x=>x.kind==='frost').hit);
console.log('Osric pure PASS',tests,'mastery combinations; 15 unique retainers; frozen, take, committed tells, throw cost, drop/recover, high hold, low failure, distance and wound break');
