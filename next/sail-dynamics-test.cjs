'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=p=>fs.readFileSync(__dirname+'/'+p,'utf8');
const c=vm.createContext({});vm.runInContext(read('play/sail-dynamics.js'),c);
const D=c.pirateSailDynamics;let n=0;const ok=(v,m)=>{assert.ok(v,m);n++};
function run(r,seconds,hz,opts){for(let i=0;i<Math.round(seconds*hz);i++)D.advance(r,1/hz,opts);return r}
const results=[];
for(const hz of [30,60,120]){
 const r=D.rig(0),opts={target:1,side:1,wet:.6};
 run(r,.6,hz,opts);ok(r.deployed>.35&&r.deployed<.55);ok(r.fill<r.deployed);ok(r.heel>0&&r.heel<.1);
 run(r,.65,hz,opts);ok(r.deployed>.95&&r.fill>.85);ok(r.heel>0);
 run(r,.5,hz,opts);ok(r.deployed>=.999&&r.fill>=.999);results.push({...r});
 run(r,1,hz,{target:1,side:-1,wet:1});ok(r.heel<-.10);
 run(r,.6,hz,{target:1,side:1,wet:1,luff:true});ok(r.fill<.5&&r.deployed>.99);
 run(r,1.4,hz,{target:0,side:1,wet:1});ok(r.deployed===0&&r.fill===0&&Math.abs(r.heel)<.01);
}
for(const r of results)ok(Math.abs(r.heel-results[0].heel)<.001);
const bad=D.rig(NaN);D.advance(bad,Infinity,{target:Infinity,side:NaN,wet:NaN});ok(Object.values(bad).filter(v=>typeof v==='number').every(Number.isFinite));
for(const hz of [30,60,120]){
 const g=D.broadside(),seen=[];
 const plan=g.begin('hull',-1,4,e=>seen.push(e));ok(plan.times.length===4);ok(!g.begin('hull',1,2,()=>{}));
 ok(g.tick(0).length===1&&seen[0].time===0);ok(g.pending.length===3);
 for(let i=0;i<hz;i++)g.tick(1/hz);
 ok(seen.length===4&&g.pending.length===0);
 for(let i=0;i<4;i++)ok(seen[i].gun===i&&Math.abs(seen[i].time-i*.18)<1e-8&&seen[i].side===-1);
 ok(g.recent.length===4);g.tick(2);ok(g.recent.length===0);
 g.begin('other',1,3,e=>seen.push(e));g.tick(0);g.cancel('other');g.tick(1);ok(seen.length===5);
 g.begin('bad',1,3,e=>seen.push(e));g.tick(1,()=>false);ok(seen.length===5&&g.pending.length===0);
}
const g=D.broadside(),seq=[];
g.begin('a',1,3,e=>seq.push(e));g.tick(.1);g.begin('b',-1,2,e=>seq.push(e));g.tick(.8);ok(seq.length===5&&seq.every((v,i)=>!i||v.time>=seq[i-1].time));
// Production sea code, no DOM or simulated substitute for A.fire/tick/draw.
function sea(gear=3){
 const player={x:0,y:0},sounds=[],bursts=[],s={land:false};
 const P={parts:[],on:false,roam:false,time:0,ship:{course:0},save:{gear:{cannon:gear},loosed:[],untied:[],tied:[],shown:{wakes:1},flags:{},hull:10},safe:0,
  far:(x,z)=>Math.hypot(x-player.x,z-player.y),me:()=>({x:player.x,z:player.y}),land:()=>s.land,
  turn:(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a)),sound:k=>sounds.push(k),busy:()=>false,has:()=>false,
  ui:{note(){},bar(){},tone(){},flash(){},stats(){}},pick:a=>a[0],calm:3};
 const cx=vm.createContext({Play:P,player,walking:false,dir:0,yaw:0,eyes:false,climateAt:()=>({offshore:1000}),islandAt:()=>s.land?{}:null,vista:{stage:{burst:(...a)=>bursts.push(a)}}});
 vm.runInContext(read('play/sail-dynamics.js'),cx);vm.runInContext(read('play/sea.js'),cx);
 const A=P.sea,tick=dt=>{P.time+=dt;P.parts[0].tick(dt)},draw=()=>{const l=[];P.parts[0].draw(l);return l;},shots=()=>draw().filter(o=>/^b\d+$/.test(o.id)),marks=()=>draw().filter(o=>o.kind==='mark');
 return {P,A,s,sounds,bursts,tick,draw,shots,marks};
}
{
 const b=sea(),e=b.A.add('crown',160,0,{hp:100,t:100});b.A.fire();
 ok(b.shots().length===1&&b.sounds.filter(s=>s==='cannon').length===1&&b.A.guns.pending.length===1);
 b.A.fire();b.tick(.17);ok(b.shots().length===1);
 b.tick(.02);ok(b.shots().length===2&&b.sounds.filter(s=>s==='cannon').length===2);
 ok(b.A.captainBroadside.times.length===2&&Math.abs(b.A.captainBroadside.times[1]-.18)<1e-8);
 b.A.clear();ok(!b.A.guns.pending.length&&!b.A.guns.recent.length&&!b.A.captainBroadside);
}
{
 const b=sea(1);b.A.add('crown',160,0,{hp:100,t:100});b.A.fire();ok(b.shots().length===1&&!b.A.guns.pending.length);
}
{
 const b=sea(),e=b.A.add('crown',160,0,{hp:100,t:0});b.tick(.01);
 ok(b.marks().length===1&&e.broadside.times.length===3&&b.A.guns.pending.length===2);
 b.tick(.17);ok(b.marks().length===1);b.tick(.02);ok(b.marks().length===2);
 b.tick(.18);ok(b.marks().length===3&&b.sounds.filter(s=>s==='cannon').length===3);
}
{
 const b=sea(),e=b.A.add('crown',160,0,{hp:100,t:0});b.tick(.01);b.A.dismiss(e);b.tick(.5);
 ok(b.sounds.filter(s=>s==='cannon').length===1&&!b.marks().length&&!b.A.guns.pending.length);
}
{
 const b=sea(),e=b.A.add('crown',160,0,{hp:100,t:100});b.A.fire();
 b.s.land=true;b.tick(.2);b.s.land=false;b.tick(.2);
 ok(b.sounds.filter(s=>s==='cannon').length===1&&!b.A.guns.pending.length&&!b.shots().length&&!b.A.captainBroadside);
}
console.log(n+' rig timing, heel, luff, stagger, cancellation, cadence and real sea fire/mark assertions passed');
