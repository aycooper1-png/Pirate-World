const assert=require('node:assert/strict');
(async()=>{
const L=await import('./play/fleet-layout.js');require('./play/sailing-assist.js');const A=globalThis.pirateSailingAssist;
const wrap=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a)),dt=1/60;
let attempts=0,ready=0,hold=0,checks=0,worst=0;
for(const kind of ['needlefin','bluecant','hearthbell','patchwake','crownhold']){
 const p=L.vesselProfile(kind);
 for(const side of [-1,1])for(const initialFore of [-35,-15,15,35])for(const initialSpeed of [25,55,95,130])for(const angle of [-.35,0,.35]){
  const t={kind,x:0,z:0,angle:Math.PI/2,speed:p.drift},s={x:initialFore,z:-side*(p.alongsideLimit+7),course:angle,speed:initialSpeed};
  const begin=A.plan(s,t,L);assert(begin);let success=false,consecutive=0,held=0;
  for(let i=0;i<600;i++){
   const plan=A.plan(s,t,L,true);assert(plan,JSON.stringify({kind,side,initialFore,initialSpeed,angle,i,s,t}));
   s.course+=Math.max(-2.5*dt,Math.min(2.5*dt,wrap(s.course,plan.course)));
   s.speed+=(plan.speed-s.speed)*(1-Math.exp(-dt*2.8));
   s.x+=Math.cos(s.course)*s.speed*dt;s.z+=Math.sin(s.course)*s.speed*dt;t.x+=t.speed*dt;
   const q=L.alongside(s,t);assert(!q.overlap);checks++;
   consecutive=q.ready?consecutive+dt:0;
   if(consecutive>=.70){success=true;held=Math.max(held,consecutive);worst=Math.max(worst,i*dt);}
  }
  attempts++;if(success)ready++;if(held>3)hold++;
 }
 const t={kind,x:0,z:0,angle:Math.PI/2,speed:p.drift};
 assert.equal(A.plan({x:0,z:0,course:0,speed:50},t,L),null);
 assert.equal(A.plan({x:0,z:-p.clearance-4,course:Math.PI,speed:50},t,L),null);
 assert.equal(A.plan({x:0,z:-p.clearance-4,course:0,speed:0},t,L),null);
 assert.equal(A.plan({x:0,z:-p.clearance-3,course:.6,speed:130},t,L),null);
 assert.equal(A.plan({x:0,z:p.clearance+3,course:-.6,speed:130},t,L),null);
}
assert.equal(ready,attempts);assert.equal(hold,attempts);
const from={x:0,y:0,course:0},to={x:40,y:0,course:0};
assert(A.wetSwing(from,to,10,()=>true));assert(!A.wetSwing(from,to,10,q=>!(q.x>12&&q.x<25)));assert(!A.wetSwing(from,to,10,q=>!(q.x>45&&q.x<55)));
assert(!A.wetSwing(from,{...to,course:Math.PI/2},10,q=>!(q.x>20&&q.x<26&&q.y>2)));
assert(!A.wetSwing(from,to,10,()=>true,(a,b)=>!(a.x<=22&&b.x>=22)));
assert(A.wetSwing({x:0,y:0,course:Math.PI/2},{x:30,y:0,course:Math.PI/2},10,q=>!(q.y>8&&q.x<5)));
console.log({attempts,ready,hold,checks,wetSwing:'PASS'});
})().catch(e=>{console.error(e);process.exitCode=1});
