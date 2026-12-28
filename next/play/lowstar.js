'use strict';

function lowstarEngine(env){
 const E={action:null,cooldown:0};
 const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
 const bound=(x,a,b)=>Math.max(a,Math.min(b,x));
 const live=a=>a&&a.hp!==0&&!a.broken;
 const duration={float:1.61,tilt:1.07,meeting:1.08};
 const prices={float:21,tilt:45,meeting:24};
 function localSubjects(a){
  return env.subjects().filter(s=>live(s)&&distance(s,a.center)+s.radius<=a.radius&&env.clear(a.center,s));
 }
 function finish(a,interrupt=false){
  if(a.mode==='tilt')env.steady();
  else for(const s of a.carried)if(!a.stopped.has(s))env.release(s,{interrupted:interrupt,landed:!interrupt});
  E.action=null;E.cooldown=interrupt?.4:a.mode==='tilt'?1.18:.72
 }
 E.cast=(mode)=>{
  if(!Object.hasOwn(duration,mode)||!env.ready()||E.action||E.cooldown>0||env.balance()<prices[mode])return false;
  const center={...env.me()},bearing=env.bearing(),rank=env.rank();
  const a={mode,center,bearing,radius:mode==='tilt'?13:11+(rank>=2?2:0),time:0,duration:duration[mode],
   direction:{x:Math.sin(bearing),z:-Math.cos(bearing)},carried:[],active:false,impacts:new Set(),stopped:new Set()};
  if(mode==='tilt'&&!env.canTilt(center,a.direction)){env.blocked();return false}
  if(mode!=='tilt'&&!localSubjects(a).some(s=>s.light)){env.blocked();return false}
  env.spend(prices[mode]);env.start(a);E.action=a;
  return true
 };
 function begin(a){
  a.active=true;
  const inRange=localSubjects(a);
  a.carried=a.mode==='tilt'?inRange:inRange.filter(s=>s.light);
  env.pulse(a);
  if(a.mode==='tilt')env.tip(a.direction);
  else for(const s of a.carried)env.capture(s)
 }
 function float(a){
  const p=bound((a.time-.14)/(a.duration-.14),0,1);
  const h=(a.mode==='meeting'?3.15:5.6)*Math.min(1,p/.24,(1-p)/.20);
  for(const s of a.carried){
   if(a.stopped.has(s))continue;
   if(!live(s)||distance(s,a.center)>a.radius){
    a.stopped.add(s);env.release(s,{interrupted:true});continue
   }
   env.hover(s,h,p)
  }
 }
 function tilt(a,dt){
  const p=bound((a.time-.15)/(a.duration-.15),0,1),rate=Math.sin(Math.PI*p)*26;
  const x=a.direction.x*rate*dt,z=a.direction.z*rate*dt;
  if(!a.stopped.has(null)&&!env.fallPlayer(x,z))a.stopped.add(null);
  for(const s of a.carried){
   if(!live(s)||a.stopped.has(s))continue;
   const factor=s.light?1:.44;
   if(!env.fallSubject(s,x*factor,z*factor)){
    a.stopped.add(s);
    if(!a.impacts.has(s)){a.impacts.add(s);env.bump(s)}
   }
  }
 }
 E.tick=dt=>{
  E.cooldown=Math.max(0,E.cooldown-dt);
  const a=E.action;
  if(!a)return;
  if(!env.ready()){finish(a,true);return}
  a.time=Math.min(a.duration,a.time+dt);
  if(a.time>=(a.mode==='tilt'?.15:.14)&&!a.active)begin(a);
  if(a.active){
   if(a.mode==='tilt')tilt(a,dt);
   else float(a);
  }
  if(a.time>=a.duration)finish(a);
 };
 E.cancel=()=>{if(E.action)finish(E.action,true)};
 E.reset=()=>{E.cancel();E.cooldown=0};
 return E
}
if(typeof module!=='undefined')module.exports=lowstarEngine;
