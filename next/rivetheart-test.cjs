const assert=require('node:assert/strict');
const vm=require('node:vm'),fs=require('node:fs');
const engine=vm.runInNewContext(fs.readFileSync('play/rivetheart.js','utf8')+'\nrivetheartEngine');
let balance,wet,rank,events,ready;
const fixture=()=>{
 balance=100;wet=false;rank=3;ready=true;events=[];
 return engine({balance:()=>balance,wet:()=>wet,rank:()=>rank,ready:()=>ready,
  spend:n=>balance-=n,start:name=>events.push(name),hit:()=>events.push('hit'),
  seat:n=>events.push('seat '+n),shed:n=>events.push('shed '+n),redirect:id=>events.push(id)});
};
const run=(l,n)=>{for(let i=0;i<n;i++)l.tick(.025)};
let l=fixture();assert(l.hold());run(l,10);
assert.deepEqual(events,['coat','seat 1']);assert(l.fitting&&l.plates===1);
run(l,25);assert.deepEqual(events,['coat','seat 1','seat 2','seat 3']);
assert(l.speed()===.62&&l.plates===3&&balance===66);
assert.equal(l.absorb(5,false,false),5);
assert.equal(l.absorb(5,false,true),3.05);
assert.equal(l.absorb(5,true,true),5);assert.equal(l.plates,2);
assert(l.meeting('turn the edge'));assert.equal(l.plates,1);assert(events.includes('turn the edge'));
wet=true;run(l,1);assert(!l.plates&&!l.hold());
l=fixture();assert(l.tap());run(l,9);assert(!events.includes('hit'));run(l,3);assert(events.includes('hit')&&balance===86);
l=fixture();assert(l.hold());run(l,25);ready=false;run(l,10);assert(!l.plates&&!l.fitting&&events.includes('shed 2'));
l=fixture();rank=1;assert(l.hold());run(l,44);assert(!l.meeting('deny'));run(l,420);assert(!l.plates&&l.speed()===1);
console.log('PASS three ordered plates and events, spend, stance, facing, heavy break, mastered redirect, water shed, expiry and delayed strike');
