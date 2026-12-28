'use strict';

// Author animation cues here. The Stray engine still owns costs, hits, targets and motion.
globalThis.driftgrainPerformance=({P,feet})=>{
 const ochre='#c2a778',clamp=(x)=>Math.max(0,Math.min(1,x));
 const wounds=[],tracks=[];
 let cue=null,pressing=null,serial=0;
 const point=(p,a,d)=>({x:p.x+Math.sin(a)*d,z:p.z-Math.cos(a)*d});
 const floor=p=>P.walkHeight(p.x,p.z);
 const ground=(p,a)=>{const v=point(p,a,1.8);return {...v,y:floor(v)+.04}};
 function start(mode,a){
  cue={mode,a,t:0};
  pressing=null;
 }
 function wound(from,impact){
  const p=feet();
  const a=impact?Math.atan2(-impact.vx,impact.vz):from?Math.atan2(from.x-p.x,p.z-from.z):yaw;
  const lateral=impact?(impact.x-p.x)*Math.cos(a)+(impact.z-p.z)*Math.sin(a):Math.sin(a-dir-Math.PI/2);
  const side=lateral<0?'-':'+';
  wounds.unshift({a,side,lateral:Math.max(-.6,Math.min(.6,lateral*.28)),height:impact?.y,open:0,age:0,id:++serial,rim:ochre,grain:true});
  if(wounds.length>3)wounds.pop();
 }
 function track(p,a,kind='blade'){
  tracks.push({...p,a,kind,t:0,id:++serial});
  if(tracks.length>12)tracks.shift();
 }
 function tick(dt){
  if(cue&&(cue.t+=dt)>1.0)cue=null;
  for(let i=wounds.length-1;i>=0;i--){
   const w=wounds[i];
   w.age+=dt;
   w.open=w.age<.16?clamp(w.age/.16):clamp((1.03-w.age)/.87);
   if(w.age>=1.04)wounds.splice(i,1);
  }
  for(let i=tracks.length-1;i>=0;i--)if((tracks[i].t+=dt)>4.2)tracks.splice(i,1);
 }
 function pose(slip){
  if(slip){
   const u=clamp(slip.t/.62);
   return {stow:true,sand:true,turn:Math.PI-slip.a,tilt:.28,arms:[[-.62,0,-.66],[-.59,0,.61]],legs:[-.24,.19],phase:u};
  }
  if(pressing?.slot===0&&pressing.sec>.12){
   const u=clamp((pressing.sec-.12)*4);
   return {stow:true,tilt:.09,roll:-.10*u,arms:[[-0.64,0,-.47,-.63],[-1.06,0,.52,-.93*u]],legs:[-.22,.28]};
  }
  if(!cue)return null;
  const t=cue.t,k=clamp(1-t/.68);
  if(cue.mode==='blade'){
   if(t<.23)return {stow:true,tilt:-.16,arms:[[-.8,0,-.39,-.38],[-3.05,0,.18,-.09]],legs:[-.30,.38]};
   return {stow:true,tilt:.65*k,roll:.37*k,arms:[[.68*k,0,-.47],[-.64*k,0,.26,-.53*k]],legs:[-.73*k,.51*k]};
  }
  if(cue.mode==='storm')return {stow:true,tilt:.28*k,roll:-.46*k,
   arms:[[-1.27*k,0,-.58],[-1.26*k,0,1.16*k,-.38*k]],legs:[-.73*k,.46*k]};
  if(cue.mode==='pit'||cue.mode==='meeting'){
   const down=clamp(t/.19)*clamp((.7-t)/.32);
   return {stow:true,tilt:.91*down,lift:-1.18*down,roll:.12*down,
    arms:[[-.66,0,-.78,-.53],[.25+.83*down,0,.38,-.28]],legs:[-1.06*down,.81*down]};
  }
  if(cue.mode==='return'&&t<.42)return {stow:true,sand:true,phase:.81+t*.45,
   tilt:.17*k,arms:[[-.47,0,-.72],[-.42,0,.61]],legs:[-.25*k,.21*k]};
  return null;
 }
 function draw(l,{slip,blades,storm,pit}){
  const p=feet(),a=dir+Math.PI/2;
  if(pressing?.slot===0&&pressing.sec>.17){
   const u=clamp((pressing.sec-.17)*2);
   const palm=point(point(p,a,1.7),a+Math.PI/2,1.07);
   l.push({id:'sand-palm',kind:'sand-funnel',...palm,y:p.y+3.31,
    size:.12+u*.26,age:pressing.sec,fade:1,palm:true,rot:a});
  }
  if(slip){
   const u=clamp(slip.t/.62);
   l.push({id:'sand-slip',kind:'sand-stream',...p,age:slip.t,rot:Math.PI-slip.a,
    size:Math.min(1.23,.34+Math.sin(Math.PI*u)*1.15),fade:clamp(Math.min(u*12,(1-u)*8))});
  }
  let orbit=0;
  if(cue?.mode==='return')orbit=clamp(1-cue.t/.82);
  if(wounds.length)orbit=Math.max(orbit,wounds.reduce((m,w)=>Math.max(m,w.open*.72),0));
  if(orbit>0)l.push({id:'sand-helix',kind:'sand-stream',...p,age:0,orbit:true,rot:0,size:1.12,fade:orbit});
  for(const w of wounds){
   const v=point(point(p,w.a,-.79),a+Math.PI/2,w.lateral);
   l.push({id:'sand-wound-'+w.id,kind:'sand-lip',...v,y:p.y+(w.height||3.8),rot:Math.PI-w.a,
    size:.34+w.open*.81,age:w.age,fade:w.open});
  }
  for(const b of blades){
   if(b.t<.22){
    if(b.t>.11)l.push({id:'sand-blade-source-'+b.id,kind:'sand-stream',x:b.x,z:b.z,y:floor(b),
     size:.72,fade:clamp(b.t/.22),age:b.t,rot:Math.PI-b.a});
    continue;
   }
   l.push({id:'sand-knife-'+b.id,kind:'sand-knife',x:b.x,z:b.z,y:floor(b),rot:Math.PI-b.a,
    size:1,age:b.t,fade:clamp((1.04-b.t)*8)});
  }
  if(storm)l.push({id:'sand-tornado',kind:'sand-funnel',x:storm.x,z:storm.z,y:floor(storm),
   size:clamp(storm.t*4)*clamp((2.47-storm.t)*6)*1.25,age:storm.t,fade:clamp((2.45-storm.t)*4),rot:storm.a});
  if(pit){
   const g=ground(pit,pit.a);
   l.push({id:'sand-pit',kind:'sand-field',...g,spread:Math.min(1,pit.t/.50),ring:pit.r,
    age:pit.t,fade:clamp((pit.life-pit.t)*1.8),heading:pit.a});
   if(pit.t<.51)l.push({id:'sand-pit-source',kind:'sand-stream',...g,size:.66,age:pit.t,rot:pit.a,
    fade:clamp(1-pit.t/.52)});
  }
  for(const t of tracks)l.push({id:'sand-track-'+t.id,kind:'sand-scar',x:t.x,z:t.z,y:floor(t),heading:t.a,
   age:t.t,size:t.kind==='dune'?1.35:1,fade:clamp((4.20-t.t)*.34)});
 }
 return {start,wound,track,tick,pose,draw,holes:()=>wounds,
  hand:(sec,slot)=>{pressing={sec,slot}},release:()=>{pressing=null},
  reset(){tracks.length=wounds.length=0;cue=pressing=null}};
};
