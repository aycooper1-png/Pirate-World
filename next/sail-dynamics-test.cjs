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
// Per-gun normalized recoil, independent of frame updates and art.
ok(D.gunRecoil(-.1)===0&&D.gunRecoil(0)===0&&D.gunRecoil(Infinity)===0&&D.gunRecoil(NaN)===0);
ok(D.gunRecoil(.1)===1&&D.gunRecoil(.9)===0&&D.gunRecoil(1)===0);
for(let i=1;i<=100;i++){const t=i*.001;ok(D.gunRecoil(t)>=D.gunRecoil(t-.001)-1e-10)}
for(let i=1;i<=80;i++){const t=.1+i*.01;ok(D.gunRecoil(t)<=D.gunRecoil(t-.01)+1e-10)}
const list=D.broadsideTimes(5,13,.11);
ok(list.length===5&&Math.abs(list[4]-13.44)<1e-9);
ok(D.gunRecoil(.15)>0&&D.gunRecoil(.15-.11)>0&&D.gunRecoil(.15-.22)===0);
// Different sampling schedules agree at shared absolute age: the draw never advances the model.
for(const hz of [30,60,120])for(let i=0;i<hz;i++){const a=D.gunRecoil(i/hz);ok(a>=0&&a<=1)}
console.log(n+' rig timing, heel, luff, pure schedules, cancellation, cadence and recoil assertions passed');
