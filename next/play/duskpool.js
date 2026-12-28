'use strict';

// A shadow is a traversable strip of ground. Its ends alone are never enough.
function duskpoolEngine(env){
 const engine={action:null,fades:[],cooldown:0};
 const angleOffsets=[0,.46,-.46,.8,-.8];
 const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
 const point=(p,a,d)=>({x:p.x+Math.sin(a)*d,z:p.z+Math.cos(a)*d});
 const usable=(a,b)=>distance(a,b)>2.5&&env.clear(a,b);
 const destinations=(from,route)=>{
  const a=route.aim;
  const foes=env.targets().filter(f=>{
   const d=distance(from,f),dx=f.x-from.x,dz=f.z-from.z;
   return d<=route.reach&&(route.hops>0||route.meeting||d<5||
    (dx*Math.sin(a)+dz*Math.cos(a))>=d*.27)&&env.visible(from,f);
  }).sort((x,y)=>Number(route.target===x)-Number(route.target===y)||distance(from,x)-distance(from,y));
  for(const foe of foes){
   const offset=route.hops===0?0:route.hops%2?.82:-.82;
   for(const delta of [offset,offset+.52,offset-.52]){
    const to=point(foe,foe.rot+Math.PI+delta,4.7+(foe.size||1)*.65);
    if(usable(from,to)&&env.landing(to,foe))return {to,foe};
   }
  }
  if(foes.length||route.hops>0)return null;
  for(const length of [route.reach*.62,route.reach*.42,4])
   for(const off of angleOffsets){
    const to=point(from,a+off,length);
    if(usable(from,to)&&env.landing(to))return {to,foe:null};
   }
  return null;
 };
 const cue=(route,p)=>{
  const dst=destinations(p,route);
  if(!dst)return false;
  route.from={...p};route.to=dst.to;route.target=dst.foe;route.elapsed=0;route.moved=false;
  env.pulse(route.from,'sink');
  return true;
 };
 engine.cast=(big,meeting=false)=>{
  if(engine.action||engine.cooldown>0||!env.ready())return false;
  const rank=env.rank(),price=meeting?22:big?42:17;
  if(env.balance()<price)return false;
  const route={big,meeting,hops:0,count:big?3:1,reach:(big?21:15)+(rank>=2?3:0),aim:env.bearing(),hits:new Set()};
  if(!cue(route,env.me())){env.blocked();return false}
  env.spend(price);engine.action=route;env.start(route);return true;
 };
 engine.cancel=()=>{engine.action=null};
 engine.reset=()=>{engine.cancel();engine.cooldown=0;engine.fades.length=0};
 engine.tick=dt=>{
  engine.cooldown=Math.max(0,engine.cooldown-dt);
  for(const mark of engine.fades)mark.life-=dt;
  engine.fades=engine.fades.filter(mark=>mark.life>0);
  const a=engine.action;
  if(!a)return;
  if(!env.ready()){engine.cancel();return}
  a.elapsed+=dt;
  if(!a.moved&&a.elapsed>=.21){
   if(!env.clear(a.from,a.to)||!env.landing(a.to,a.target)){
    env.blocked();engine.cancel();engine.cooldown=.36;return
   }
   a.moved=true;
   env.put(a.to,a.target);
   if(a.target&&env.targets().includes(a.target)&&distance(a.target,a.to)<=8&&env.visible(a.to,a.target)){
    env.hit(a.target,a.meeting,a.hits.has(a.target));
    a.hits.add(a.target);
   }
   for(const p of [a.from,a.to])engine.fades.push({...p,life:.52});
   env.pulse(a.to,'rise');
  }
  if(a.elapsed>=.42){
   a.hops++;
   if(a.hops<a.count&&a.target&&cue(a,env.me()))return;
   engine.cancel();engine.cooldown=a.big?1.5:.55;
  }
 };
 engine.sink=()=>{
  const a=engine.action;
  if(!a)return 0;
  return Math.max(0,1-Math.abs(a.elapsed-.21)/.19);
 };
 // Keep the rendered body underground through the teleport frame.
 engine.visualDepth=()=>{
  const a=engine.action;
  if(!a)return 0;
  if(a.elapsed<.19)return Math.min(1,a.elapsed/.19);
  if(a.elapsed<.245)return 1;
  return Math.max(0,(.42-a.elapsed)/.175)
 };
 engine.lightFade=()=>{
  const a=engine.action;
  return a?Math.min(1,(a.elapsed+a.hops*.42)/.15,((a.count-a.hops)*.42-a.elapsed)/.22):0
 };
 return engine;
}
if(typeof module!=='undefined')module.exports=duskpoolEngine;
