const assert=require('node:assert/strict');
const {readFileSync}=require('node:fs');
const vm=require('node:vm');
const make=vm.runInNewContext(readFileSync('./play/highreach.js','utf8')+'\nhighreachEngine');
function fixture(){
 const s={point:{x:0,z:0},power:100,level:3,open:true,ready:true,hits:[],notes:[],feet:0,foes:[]};
 const H=make({ready:()=>s.ready,me:()=>s.point,bearing:()=>0,rank:()=>s.level,balance:()=>s.power,
  spend:n=>{if(s.power<n)return false;s.power-=n;return true},fit:(p,r)=>s.open&&!s.wall?.(p,r),
  targets:()=>s.foes,clear:(p,f)=>!f.wall,strike:f=>s.hits.push(f.id),
  step:()=>s.feet++,note:n=>s.notes.push(n)});
 const run=time=>{for(let t=0;t<time-1e-8;t+=.05)H.tick(Math.min(.05,time-t))};
 return {s,H,run};
}
let t=fixture();assert(t.H.hold());assert.equal(t.s.power,78);assert.equal(t.H.giant,true);
t.run(1);assert.equal(t.s.power,71);t.s.point={x:6,z:0};t.run(.05);assert.equal(t.s.feet,1);
assert(t.H.hold());assert.equal(t.H.giant,false);assert.equal(t.s.power,71);
t=fixture();t.s.open=false;assert(!t.H.hold());assert.equal(t.s.power,100);assert.match(t.s.notes[0],/room/);
t=fixture();t.s.power=22;assert(!t.H.hold());assert.equal(t.s.power,22);
t=fixture();assert(t.H.hold());t.s.wall=(p,r)=>r>=5&&p.z< -2.5&&p.z> -3;assert(!t.H.clear(0,-5));assert(t.H.clear(0,-2));
t.s.ready=false;t.run(.05);assert.equal(t.H.giant,false);
t=fixture();t.s.power=23;assert(t.H.hold());t.run(.5);assert.equal(t.H.giant,false);
for(const giant of [false,true]){
 t=fixture();if(giant)assert(t.H.hold());
 t.s.foes=[{id:'front',x:0,z:giant?-10:-4},{id:'behind',x:0,z:2},{id:'side',x:7,z:0},{id:'wall',x:1,z:-4,wall:true}];
 assert(t.H.attack());assert(!t.H.attack());t.run(.18);assert.deepEqual(t.s.hits,[]);
 t.run(.95);assert.deepEqual(t.s.hits,['front']);
}
t=fixture();t.s.level=2;assert(!t.H.meeting());t.s.level=3;assert(!t.H.meeting(true));assert(t.H.meeting());
assert.equal(t.H.pace(),.56);assert.equal(t.s.power,86);assert(!t.H.meeting());t.run(.55);assert.equal(t.H.anchor,0);
console.log('PASS Highreach entry, upkeep, release, sampled wide clearance, attack timing and line of sight, Heel Anchor and readiness reset');
