'use strict';

// Tracks the ice art independently of damage, Balance and movement.
globalThis.rimewardPerformance=({P})=>{
 let action=null,serial=0;
 const fronts=[],captives=new Map();
 const point=(source,angle,distance)=>({
  x:source.x+Math.sin(angle)*distance,z:source.z-Math.cos(angle)*distance
 });
 function front(source,heading,sweep=false,water=false){
  fronts.push({...source,heading,sweep,water,at:P.time,age:0,seed:++serial});
  if(fronts.length>4)fronts.shift();
 }
 function waterLane(start,heading){
  let wetAt=null,dryAt=null;
  for(let step=1;step<=48;step++){
   const q=point(start,heading,step);
   if(!islandAt(q.x,q.z)){
    wetAt??=step;
    if(wetAt>10)return null;
   }else{
    if(vista.solid(q.x,q.z,1.1))return null;
    if(wetAt!==null){dryAt=point(start,heading,step+1);break}
   }
  }
  if(wetAt===null)return null;
  if(dryAt&&(!islandAt(dryAt.x,dryAt.z)||vista.solid(dryAt.x,dryAt.z,1.1)))return null;
  return {start,heading,dryAt,reach:dryAt?Math.hypot(dryAt.x-start.x,dryAt.z-start.z):wetAt+16,
   at:P.time,offset:{x:0,z:0}};
 }
 function ride(lane,time){
  const u=Math.min(1,time/(lane.dryAt?1.22:1.60));
  const weight=lane.dryAt?u*u*(3-2*u):Math.sin(Math.PI*u)**1.35;
  lane.offset=point({x:0,z:0},lane.heading,lane.reach*weight);
  return u===1;
 }
 function begin(mode,heading){
  action={mode,heading,t:0};
 }
 function capture(foe,canFreeze,time){
  if(!foe)return;
  const old=captives.get(foe.id);
  if(old&&old.statue&&!canFreeze&&old.until>P.time)return;
  captives.set(foe.id,{foe,statue:canFreeze,at:P.time,until:P.time+time,
   fracture:!!(foe.boss||foe.spirit||foe.copperCounter||(foe.size||1)>=1.7)});
 }
 function release(foe){
  const ice=captives.get(foe?.id);
  if(ice){ice.statue=false;ice.fracture=true;ice.until=P.time+.16;ice.at=P.time-.58}
 }
 function phase(ice){
  const age=P.time-ice.at,remaining=ice.until-P.time;
  const stage=age<.22?1:age<.60||!ice.statue?2:3;
  return {stage,breakout:ice.fracture&&remaining<.32?Math.max(0,1-remaining/.32):0};
 }
 function tick(dt){
  if(action&&(action.t+=dt)>1)action=null;
  for(let i=fronts.length-1;i>=0;i--)if((fronts[i].age+=dt)>5.35)fronts.splice(i,1);
  for(const [id,ice] of captives)if(ice.foe.hp<=0||ice.until<P.time)captives.delete(id);
 }
 function pose(){
  if(!action)return null;
  const {mode,t}=action;
  const u=Math.max(0,Math.min(1,t/.12,(.62-t)/.18));
  if(u<=0)return null;
  if(mode==='throw')return {stow:true,tilt:-.32*u,roll:.20*u,
   arms:[[-.53,0,-.28,-.43],[-.66-1.60*u,0,.34,-1.1*u]],legs:[-.23*u,.16*u]};
  if(mode==='sweep'||mode==='contact')return {stow:true,tilt:.37*u,
   arms:[[-.24,0,-.19,-.43],[.14+.35*u,0,.31,-.38]],legs:[-.26*u,.26*u]};
  return {stow:true,tilt:.10*u,arms:[[-.29,0,-.28],[-1.49*u,0,.16,-.33]],legs:[-.13*u,.13*u]};
 }
 function wound(){
  if(action?.mode!=='throw'||action.t>.46)return null;
  const open=Math.max(0,Math.min(1,action.t/.12,(.46-action.t)/.22));
  return {a:action.heading+.92,side:'+',open,rim:'#c9f5ff'};
 }
 function draw(list){
  for(const sheet of fronts)list.push({
   ...sheet,id:'rime-front-'+sheet.seed,kind:'ri-branch',y:sheet.water?.14:undefined
  });
  for(const [id,ice] of captives)list.push({id:id+'-ice',kind:'ri-actor',actor:id,...phase(ice)});
 }
 return {front,point,waterLane,ride,begin,capture,release,pose,wound,tick,draw,phase,
  reset(){fronts.length=0;captives.clear();action=null}
 };
};
