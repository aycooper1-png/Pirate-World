'use strict';

function eightwakeEngine(env){
 const engine={action:null,throwing:null,cooldown:0};
 const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
 const ordinary=f=>!f.boss&&(f.size||1)<1.85;
 const standing=()=>env.targets().filter(f=>f.hp>0);
 const cap=()=>env.rank()>=2?20:17;
 const nearby=(origin,r)=>standing().filter(f=>distance(origin,f)<=r&&env.clear(origin,f));
 function ending(a,cooldown){
  if(engine.action!==a)return;
  engine.action=null;engine.cooldown=cooldown
 }
 function nearest(list,p){return list.sort((a,b)=>distance(p,a)-distance(p,b))[0]}
 function plan(mode){
  const at={...env.me()},a=env.bearing();
  if(mode==='flick'){
   const target=nearest(nearby(at,cap()),at);
   if(!target)return null;
   return {mode,at,a,target,duration:.64,impact:.27,price:19};
  }
  const anchor=env.traverse(at,a);
  if(anchor)return {mode:anchor.kind,at,a,anchor,duration:anchor.kind==='climb'?1.15:1.44,price:43};
  if(!nearby(at,13).length)return null;
  return {mode:'crown',at,a,duration:.91,impact:.40,price:41};
 }
 engine.cast=(big,meetingTarget=null)=>{
  if(engine.action||engine.cooldown>0||!env.ready())return false;
  const at=env.me();
  const a=meetingTarget&&ordinary(meetingTarget)&&standing().includes(meetingTarget)&&distance(at,meetingTarget)<11&&env.clear(at,meetingTarget)
   ?{mode:'meeting',at,a:env.bearing(),target:meetingTarget,duration:.52,impact:.16,price:23}
   :meetingTarget?null:plan(big?'hold':'flick');
  if(!a){env.refuse();return false}
  if(env.balance()<a.price){env.refuse();return false}
  a.time=0;a.contacted=false;
  env.spend(a.price);engine.action=a;
  env.start(a);
  return true
 };
 function toss(a){
  const first=a.target;
  if(!standing().includes(first)||distance(a.at,first)>cap()+1||!env.clear(a.at,first))return;
  if(!ordinary(first)){env.hit(first,'push');return}
  const next=nearest(nearby(first,14).filter(f=>f!==first),first);
  const ox=first.x-a.at.x,oz=first.z-a.at.z;
  const norm=Math.hypot(ox,oz)||1;
  const to=next?{x:next.x,z:next.z}:{x:first.x+ox/norm*8,z:first.z+oz/norm*8};
  env.hit(first,'take');
  if(first.hp<=0)return;
  engine.throwing={first,to,age:0,hit:new Set([first])};
 }
 function throwStep(dt){
  const shot=engine.throwing;
  if(!shot)return;
  if(!standing().includes(shot.first)){engine.throwing=null;return}
  shot.age+=dt;
  const f=shot.first,d=distance(f,shot.to);
  const speed=42;
  const step=Math.min(d,dt*speed),vx=d?(shot.to.x-f.x)/d*step:0,vz=d?(shot.to.z-f.z)/d*step:0;
  const by=env.moveFoe(f,vx,vz);
  for(const other of standing()){
   if(shot.hit.has(other)||distance(f,other)>(f.size||1)+(other.size||1)+.4||!env.clear(f,other))continue;
   shot.hit.add(other);env.hit(other,'collision');
   engine.throwing=null;break
  }
  if(by===false||d<.6||shot.age>=.34)engine.throwing=null
 }
 engine.tick=dt=>{
  engine.cooldown=Math.max(0,engine.cooldown-dt);
  if(!env.ready()){engine.clear();return}
  throwStep(dt);
  const a=engine.action;
  if(!a)return;
  a.time=Math.min(a.time+dt,a.duration);
  if(a.anchor){
   if(!env.follow(a.anchor,a.time/a.duration)){env.leave(a.anchor);ending(a,.6);return}
  }else if(!a.contacted&&a.time>=a.impact){
   a.contacted=true;
   if(a.mode==='flick'||a.mode==='meeting')toss(a);
   else {
    const sectors=new Map();
    for(const f of nearby(a.at,13)){
     const n=(Math.round((Math.atan2(f.x-a.at.x,f.z-a.at.z)-a.a)/(Math.PI/4))+16)%8;
     if(!sectors.has(n)||distance(a.at,f)<distance(a.at,sectors.get(n)))sectors.set(n,f);
    }
    for(const f of sectors.values())env.hit(f,'sweep');
   }
  }
  if(a.time>=a.duration)ending(a,a.mode==='flick'||a.mode==='meeting'?.48:1.16);
 };
 engine.clear=()=>{
  if(engine.action?.anchor)env.leave(engine.action.anchor);
  engine.action=null;engine.throwing=null;
 };
 engine.reset=()=>{engine.clear();engine.cooldown=0};
 return engine
}

// Geometry shared by the art and the contact preview: four roots per side.
function eightwakeArms(t,action){
 const n=8,amount=action?Math.sin(Math.PI*action.time/action.duration):0;
 return Array.from({length:n},(_,i)=>{
  const side=i<4?-1:1,row=i%4,dir=(i+.5)*Math.PI/4+Math.PI*.5;
  const flick=['flick','meeting'].includes(action?.mode),lead=flick&&i===7;
  const reach=1.3+.42*row+(lead?10:flick?2:action?.anchor?7.4:8.6)*Math.max(0,amount);
  return Array.from({length:9},(_,j)=>{
   const u=j/8,curl=Math.sin(Math.PI*u),wave=Math.sin(t*4.4+u*3.4+i*.7);
   const tip=u**5,d=reach*(u-.13*tip),curlTip=reach*.15*tip*side;
   return {
    x:side*.35+Math.cos(dir)*d-Math.sin(dir)*curlTip+side*.21*wave*curl,
    y:3.8-row*.33+curl*(.54+1.47*amount)+u*(.27*wave-.8)+tip*(1.05+.2*wave),
    z:.29+Math.sin(dir)*d+Math.cos(dir)*curlTip+curl*(.24+.24*wave)
   }
  })
 })
}
if(typeof module!=='undefined')module.exports={eightwakeEngine,eightwakeArms};
