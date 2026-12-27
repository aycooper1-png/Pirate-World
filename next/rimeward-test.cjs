const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const make=vm.runInNewContext(fs.readFileSync('play/rimeward.js','utf8')+'\nrimewardEngine');
let point,energy,foes,hot,solid,serial,events;
const fixture=()=>{
 point={x:0,z:0};energy=100;foes=[];hot=false;solid=100;serial=0;events=[];
 return make({ready:()=>true,me:()=>point,put:q=>{point=q},bearing:()=>0,balance:()=>energy,spend:n=>{energy-=n},
  rank:()=>2,hot:()=>hot,serial:()=>++serial,pass:(a,b)=>b.z>-solid,targets:()=>foes,clear:()=>true,
  start:name=>events.push(name),skid:(foe,mode)=>{foe.hits=(foe.hits||0)+1;foe.mode=mode}});
};
const flight=(r,n=30)=>{for(let i=0;i<n;i++)r.tick(1/30)};
let R=fixture();
foes=[{x:0,z:-9}];
assert(R.cast('wedge'));flight(R);
assert(point.z===0&&foes[0].hits===1&&energy===84);
R=fixture();solid=9;assert(R.cast('glide'));flight(R,42);
assert(point.z< -8&&point.z>=-9&&R.active===null&&energy===62);
R=fixture();hot=true;assert(R.cost('glide')===52&&R.cast('glide'));flight(R,42);
assert(point.z< -20&&point.z> -21&&energy===48&&R.trail.every(p=>p.max===1.1));
R=fixture();foes=[{x:0,z:-4}];assert(R.cast('meeting'));R.brake(foes[0]);flight(R,20);
assert(point.z>7&&foes[0].mode==='meeting'&&foes[0].hits===1&&energy===78);
R=fixture();energy=5;assert(!R.cast('wedge')&&!R.cast('glide'));
R=fixture();assert(R.cast('glide'));R.cancel();assert(!R.active&&!R.trail.length&&!R.cooldown);
console.log('PASS stationary wedge, one hit, swept stop, heat cost/range, mastery brake, low budget and cleanup');
