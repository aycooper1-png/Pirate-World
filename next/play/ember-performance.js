'use strict';

// Fire choreography is separate from the damage and the movement clocks.
globalThis.emberPerformance=({P,feet})=>{
 let pressing=null, gesture=null, wound=null, flying=false, raisedHand=null;
 const marks=[];
 let serial=0, brightAt=-Infinity;
 const reduced=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)');
 const ground=p=>({...p,y:P.ground(p.x,p.z)+.14});
 const clamp=x=>Math.max(0,Math.min(1,x));
 const glow=(list,id,p,size,fade)=>list.push({...p,id,kind:'ember-cast-light',size,fade});
 function start(mode,a=dir+Math.PI/2){gesture={mode,a,t:0}}
 function mend(from){
  const m=feet();
  const a=from?Math.atan2(from.x-m.x,m.z-from.z):dir+Math.PI/2;
  wound={a,side:Math.sin(a-(dir+Math.PI/2))<0?'-':'+',t:0};
 }
 function mark(mode,p,scale=1){
  marks.push({mode,p:ground(p),scale,id:++serial,t:0});
  if(marks.length>8)marks.shift();
 }
 function allowPeak(){
  if(P.time<brightAt+.35)return false;
  brightAt=P.time;return true;
 }
 function tick(dt){
  if(gesture&&(gesture.t+=dt)>1.06)gesture=null;
  if(wound&&(wound.t+=dt)>1)wound=null;
  for(let i=marks.length-1;i>=0;i--)if((marks[i].t+=dt)>2.7)marks.splice(i,1);
  if(flying&&!P.air.on){start('land');mark('landing',feet(),.8)}
  flying=P.air.on;
 }
 function cue(blaze){
  const a=pressing?.sec??0,g=gesture,mode=g?.mode,age=g?.t??0;
  const charge=pressing?clamp((a-.04)/.53):0;
  const action=g?Math.min(clamp(age/.11),clamp((.68-age)/.29)):0;
  return {side:pressing?.slot||mode==='blaze'||mode==='barrier'||mode==='meeting'?'both':'+',
   hand:Math.max(charge,action,blaze?.31:0),
   forearm:Math.max(clamp((charge-.26)/.74),action*.9,blaze?.32:0),
   shoulders:blaze?1:0,
   wound:wound&&{side:wound.side,a:wound.a,rim:'#ff7731',open:wound.t<.2?clamp(wound.t/.2):clamp((1-wound.t)/.8)},
   blade:blaze?(P.swing>0?1:.48):0,
   rush:blaze?Math.max(P.swing||0,walking?.64:0):0,
   visualMode:pressing?.slot===0?'overhead':mode
  };
 }
 function pose(air,dash){
  if(dash&&dash.t>.034&&dash.t<.26)return {hide:true,stow:true};
  if(pressing?.sec>.10){
   const p=clamp((pressing.sec-.1)*3.3);
   return pressing.slot?
    {stow:true,tilt:.24*p,arms:[[-1.61*p,0,-.46,-.26],[-1.57*p,0,.46,-.31]],legs:[-.54*p,.42*p]}:
    {stow:true,tilt:-.15*p,arms:[[-.85*p,0,-.45,-.52],[-.97-2.07*p,0,.20,-.23]],legs:[-.36*p,.35*p]};
  }
  if(gesture){
   const age=gesture.t,k=clamp(1-age/.51);
   if(['throw','release','barrier','meeting','blaze'].includes(gesture.mode)&&k>0){
    const wide=gesture.mode==='barrier'||gesture.mode==='meeting';
    return {stow:true,tilt:.33*k,roll:wide?0:-.12*k,
     legs:[-(wide?.81:.72)*k,.56*k],
     arms:[wide?[-1.43*k,0,-.82,-.34]:[.49*k,0,-.46,-.87],[-1.73*k,0,wide?.79:.27,-.28*k]]};
   }
   if(gesture.mode==='land'&&age<.28)return {stow:true,tilt:.49*k,legs:[-.8*k,.64*k],
    arms:[[-.72*k,0,-.65],[-.83*k,0,.68]]};
  }
  if(air)return {stow:true,tilt:.59,arms:[[.58,0,-.58],[.66,0,.61]],legs:[-.51,.41]};
  // A blow which passes through fire never makes the captain flinch.
  return null;
 }
 function ribbons(list,id,p,options={}){
  list.push({...p,id,kind:'ember-cast-ribbons',...options});
 }
 function draw(list,{grow,size,blaze,dash,ring,balls,booms,patches}){
  const h=feet(),heading=dir+Math.PI/2;
  const charge=pressing;
  if(grow>.2){
   const n=size(grow),j=clamp((grow-.2)*5);
   const hand=raisedHand||{x:h.x+Math.cos(heading)*.72,z:h.z+Math.sin(heading)*.72,y:h.y+6.05};
   const up={...hand,y:hand.y+.40+n*.75};
   list.push({id:'ember-overhead-coal',kind:'ember-live-coal',...up,size:n*j,age:grow,hot:.75});
   ribbons(list,'ember-feeding-spirals',h,{mode:'feed',source:[up.x-h.x,up.y-h.y,up.z-h.z],reach:up.y-h.y,age:grow,heading,fade:j});
   glow(list,'ember-overhead-glow',up,Math.min(1.7,n*.48),.87);
   ribbons(list,'ember-casting-foot-flames',h,{mode:'spark',reach:1.52,size:.82,heading,age:grow,fade:j*.85});
   list.push({id:'ember-burning-boot-circle',kind:'ember-ground',...ground(h),size:2.45,age:grow,fade:.8});
  }else if(charge?.slot&&charge.sec>.18){
   ribbons(list,'ember-barrier-gather',h,{mode:'feed',heading,reach:3.9,age:charge.sec,fade:.8,size:1.12});
  }
  if(gesture&&gesture.t<.54&&['throw','release','barrier','meeting','blaze'].includes(gesture.mode)){
   ribbons(list,'ember-release-ribbons',h,{mode:'release',heading:gesture.a,reach:gesture.mode==='release'?5.7:4.1,
    age:gesture.t,fade:clamp(1-gesture.t/.54),size:gesture.mode==='release'?1.6:1.07});
  }
  if(wound){
   const s=Math.min(1,wound.t/.2),returning=clamp((1-wound.t)/.8);
   const d=wound.t<.2?s:Math.sqrt(returning);
   const x=h.x-Math.sin(wound.a)*2.8*d,z=h.z+Math.cos(wound.a)*2.8*d;
   ribbons(list,'ember-torn-shoulder',{x,z,y:h.y+2.7+d*.9},{mode:'wound',size:.97,reach:2+3*d,
    heading:wound.a+Math.PI,age:wound.t,fade:Math.min(s,returning)});
  }
  for(const b of balls)list.push({id:'ember-flight-coal-'+b.id,kind:'ember-live-coal',x:b.x,z:b.z,y:b.y,
   size:b.s*(b.big?1.05:2.87),age:b.t,hot:.95,heading:b.a});
  for(const b of booms){
   if(b.peak&&b.t<.09)glow(list,'ember-white-impact-'+b.id,b,b.r*.31,clamp(1-b.t/.09)*(reduced?.matches?.42:1));
   ribbons(list,'ember-impact-tongues-'+b.id,b,{mode:'release',reach:b.r*.86,size:b.r*.17,heading:heading+Math.PI*.31,
    age:b.t,fade:clamp(1-b.t/.5)});
  }
  for(const p of patches){
   list.push({id:'ember-charred-earth-'+p.id,kind:'ember-ground',x:p.x,z:p.z,y:P.ground(p.x,p.z)+.14,
    size:p.r,age:p.t,fade:clamp((p.life-p.t)*.8)});
  }
  if(ring){
   if(ring.t<.63)ribbons(list,'ember-barrier-front',{x:ring.x,z:ring.z,y:P.ground(ring.x,ring.z)+.2},{
    mode:'front',reach:Math.min(15,2+ring.t*34),heading,age:ring.t,size:1.42,fade:clamp((.63-ring.t)*5.5)});
   if(ring.t>.22&&ring.t<2.4)ribbons(list,'ember-barrier-bed',{x:ring.x,z:ring.z,y:P.ground(ring.x,ring.z)+.15},{
    mode:'bed',reach:Math.min(13.2,3+ring.t*27),heading,age:ring.t,fade:Math.min(clamp((ring.t-.22)*8),clamp((2.4-ring.t)*.67))});
   if(ring.t>.35)ribbons(list,'ember-banked-barrier',{x:ring.x,z:ring.z,y:P.ground(ring.x,ring.z)+.2},{
    mode:'bank',reach:9.5,heading,age:ring.t,fade:Math.min(clamp((ring.t-.35)*6),clamp(5-ring.t))*.50});
  }
  if(dash){
   ribbons(list,'ember-roll-flame',{...h,y:h.y+.6},{mode:'dash',heading,reach:8.4,size:2.08,age:dash.t,fade:1});
   glow(list,'ember-roll-heat',{...h,y:h.y+1.7},1.2,.69);
  }
  for(const p of marks)list.push({id:'ember-reform-ground-'+p.id,kind:'ember-ground',...p.p,
   size:p.scale*2.2,age:p.t,fade:clamp(1-p.t/2.7)});
 }
 return {start,mend,mark,tick,cue,pose,draw,allowPeak,setHand:source=>{raisedHand=source},hold:(sec,slot)=>{pressing={sec,slot}},release:()=>{pressing=null},
  reset(){marks.length=0;wound=gesture=pressing=raisedHand=null;flying=false}};
};
