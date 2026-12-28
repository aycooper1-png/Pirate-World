'use strict';

// Copperflash casting poses and visual cues. The element engine owns damage,
// flight, collision and Balance. The cues never move the captain.
globalThis.copperPerformance=({P,body,burst})=>{
 const copper='#f59352', white='#fff9e9';
 const wakes=[];
 const reduced=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)');
 let brightAt=-Infinity,lightAt=null;
 function peak(large){
  if(P.time-brightAt<.345)return false;
  brightAt=P.time;
  if(large&&!reduced?.matches)P.ui.flash?.('#fcffff');
  return true;
 }
 function reform(){
  if(gesture?.kind!=='reform'||gesture.t>.32)return null;
  return Math.max(0,Math.min(1,1-gesture.t/.32));
 }
 function light(){
  if(lightAt&&P.time-lightAt.at<.52){
   const decay=1-(P.time-lightAt.at)/.52;
   return {...lightAt.p,intensity:lightAt.peak*(.2+.8*decay*decay)*(reduced?.matches?.45:1)};
  }
  return null;
 }
 let sequence=0, charge=null, gesture=null, roll=null, airborne=false;
 const atGround=p=>({...p,y:P.ground(p.x,p.z)+.13});
 function leave(kind,p,scale=1){
  wakes.push({kind,p:atGround(p),scale,t:0,id:++sequence});
  if(wakes.length>7)wakes.shift();
 }
 function start(kind,at=body()){
  gesture={kind,t:0,at};
  if(kind==='flash'||kind==='surge')leave('contact',at,kind==='surge'?1.15:.72);
  if(kind==='meeting')burst(at.x,at.y,at.z,19,copper,13,6,.54);
 }
 function impact(kind,p,scale=1){
  leave(kind,p,scale);
  const at=atGround(p);
  lightAt={p:{...at,y:at.y+1.2},at:P.time,peak:kind==='sky'?155:kind==='grounded'?18:57};
  burst(at.x,at.y+.8,at.z,kind==='sky'?26:12,copper,kind==='sky'?22:10,7,.57);
 }
 const rollLive=()=>roll&&P.dodge===roll.event&&P.dodge.t>=.075&&P.dodge.t<.34;
 function tick(dt){
  const m=body();
  if(P.dodge&&!roll&&!P.cave&&!P.ship?.aboard){
   roll={from:m,last:m,event:P.dodge};
  }
  if(roll){
   if(P.dodge===roll.event)roll.last=m;
   else{leave('contact',roll.last,.8);roll=null}
  }
  if(airborne&&!P.air.on){
   start('land',m);
   impact('contact',m,.72);
  }
  airborne=P.air.on;
  if(gesture&&(gesture.t+=dt)>1.05)gesture=null;
  for(let i=wakes.length-1;i>=0;i--)if((wakes[i].t+=dt)>1.48)wakes.splice(i,1);
 }
 function pose({flash,surge,air,parted,sky}){
  if(rollLive()||flash?.t>.049&&flash.t<.152)return {hide:true,stow:true};
  if(surge&&surge.i>0&&surge.t<.105)return {hide:true,stow:true};
  if(sky&&!sky.done){
   const t=sky.t/.5;
   return {stow:true,tilt:-.13+.13*t,arms:[[-1.22,0,-.7,-.65],[-2.88,0,.22,-.21]],legs:[-.37,.34]};
  }
  if(charge&&charge.sec>.16){
   const n=Math.min(1,charge.sec*1.8);
   return charge.slot?
    {stow:true,tilt:-.19*n,arms:[[-1.17,0,-.54,-.76],[-1.65-1.28*n,0,.26,-.3]],legs:[-.28,.39]}:
    {stow:true,tilt:.38*n,roll:-.09,arms:[[-1.24,0,-.52,-.7],[.62,0,.43,-1.18]],legs:[-.88*n,.53*n]};
  }
  if(gesture){
   const t=gesture.t;
   switch(gesture.kind){
    case 'land':if(t<.25){const n=1-t/.25;return {stow:true,tilt:.51*n,arms:[[-.82,0,-.52],[-.72,0,.48]],legs:[-.72*n,.53*n]}} break;
    case 'hurl':if(t<.43){const n=1-t/.43;return {stow:true,tilt:.34*n,roll:.17*n,arms:[[.51*n,0,-.49],[-1.7*n,0,.22,-.46*n]],legs:[-.53*n,.36*n]}} break;
    case 'meeting':if(t<.45){const n=1-t/.45;return {stow:true,tilt:-.36*n,roll:.32*Math.sin(t*8),arms:[[-1.52*n,0,-.86],[-1.24*n,0,.95]],legs:[-.35*n,.44*n]}} break;
    case 'flash':case 'surge':if(t<.25)return {stow:true,tilt:.67,arms:[[-1.06,0,-.63],[.65,0,.57]],legs:[-1.21,.72]};
   }
  }
  if(air)return {stow:true,tilt:.49,arms:[[-1.13,0,-.62],[.46,0,.57]],legs:[-.58,.34]};
  return parted;
 }
 function draw(list,{flash,surge,sky,parted}){
  const m=body();
  const auras=(id,p,size,fade)=>list.push({id,kind:'copper-lantern',...p,size,fade});
  if(charge&&charge.sec>.16){
   const p={x:m.x+Math.cos(dir)*.4,z:m.z+Math.sin(dir)*.4,y:m.y+(charge.slot?3.2:.25)};
   const reducedAlpha=reduced?.matches?.54:.87;
   auras('copper-charge',p,Math.min(charge.slot?1.8:1.12,.45+charge.sec*.53),reducedAlpha);
   if(charge.sec>.34){
    const spread=Math.max(.23,1.9-(charge.sec-.34)*1.75),angle=dir+Math.PI/2;
    for(const side of [-1,1]){
     const orb={x:p.x+Math.cos(angle)*spread*side,z:p.z+Math.sin(angle)*spread*side,y:m.y+.98};
     auras('copper-charge-orb-'+side,orb,.76,reducedAlpha*.71);
     list.push({id:'copper-charge-vein-'+side,kind:'sp-bolt',...orb,x2:p.x,y2:p.y,z2:p.z,
      size:.24,fade:reducedAlpha*.54,ink:'copper',forks:1});
    }
   }
  }
  if(flash||surge||rollLive()){
   const r=rollLive(), origin=r?roll.last:m;
   list.push({id:'copper-white-body',kind:'copper-body',...origin,y:origin.y-2.6,
    size:r?.75:1,rot:Math.PI/2-dir,fold:r?.83:.22,fade:.92});
   auras('copper-body-light',{...m,y:m.y+(r?-1.23:.3)},r?.64:1.02,.84);
  }else if(reform()!==null){
   list.push({id:'copper-reforming-lower-body',kind:'copper-body',...m,y:m.y-2.6,rot:Math.PI/2-dir,
    size:1,fade:.7*reform(),fold:.12,lower:reform()});
  }else if(parted>0){
   list.push({id:'copper-parted-body',kind:'copper-body',...m,y:m.y-2.6,rot:Math.PI/2-dir,
    size:1,fade:Math.min(.8,parted*3),fold:.12});
  }
  if(rollLive()){
   const a=roll.from;
   list.push({id:'copper-roll-trace',kind:'sp-bolt',x:a.x,y:a.y-1.9,z:a.z,x2:m.x,y2:m.y-1.75,z2:m.z,
    size:1.37,forks:3,jag:.026,fade:.83,ink:'copper'});
  }
  if(gesture&&gesture.t<.15&&['meeting','hurl','land'].includes(gesture.kind)){
   const p=gesture.kind==='hurl'?{x:m.x+Math.cos(dir)*1.6,z:m.z+Math.sin(dir)*1.6,y:m.y+1.25}:m;
   auras('copper-strike-core',p,gesture.kind==='land'?.43:1.21,1-gesture.t/.15);
  }
  if(sky&&!sky.done){
   const p={x:sky.x,z:sky.z,y:P.ground(sky.x,sky.z)+.64};
   auras('copper-sky-gather',p,Math.min(1.6,.32+sky.t*2.5),.65);
  }
  for(const w of wakes){
   list.push({id:'copper-wake-'+w.id,kind:'copper-wake',...w.p,size:w.scale,age:w.t,
    fade:Math.max(0,1-w.t/1.48),heavy:w.kind==='sky'});
   if(w.heavy||w.kind==='sky')list.push({id:'copper-sky-dome-'+w.id,kind:'copper-echo-dome',...w.p,age:w.t,
    fade:(1-w.t/1.48)*(reduced?.matches?.54:1)});
   if(w.t<.12)auras('copper-impact-'+w.id,{...w.p,y:w.p.y+.95},w.scale*.78,1-w.t/.12);
  }
 }
 return {start,impact,tick,pose,draw,peak,reform,light,charge:(sec,slot)=>{charge={sec,slot}},release:()=>{charge=null},
  reset(){wakes.length=0;charge=gesture=roll=lightAt=null;airborne=false;brightAt=-Infinity}};
};
