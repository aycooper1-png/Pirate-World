'use strict';

// Voyage boundary for Driftgrain. The shared input/ownership dispatcher can
// mount this after Highreach, without absorbing its terrain and foe rules.
function driftgrainVoyage(P,{owned,eligible,bearing,visible}) {
 const note=line=>P.ui.note(line,1450);
 const wetGround=(b,q)=>islandAt(q.x,q.z)!==b||P.wade?.(q.x,q.z);
 const climate=()=>P.land()?.weather;
 const strength=()=>climate()==='dust'?.87:climate()==='squall'?.94:climate()==='wind'?.74:.47;
 function wind(){
  const q=P.me(),a=P.helm?.windAt(q.x,q.z,P.time)||0,k=strength();
  return {x:Math.cos(a)*k,z:Math.sin(a)*k};
 }
 function surface(q){
  const b=P.land();
  if(!b||wetGround(b,q))return 'wet';
  if(!vista.strayFit(q.x,q.z,.95))return 'blocked';
  const a=bearing(),dx=Math.sin(a)*1.45,dz=-Math.cos(a)*1.45;
  const before={x:q.x-dx,z:q.z-dz},after={x:q.x+dx,z:q.z+dz};
  if(wetGround(b,before)||wetGround(b,after))return 'dry';
  const y=P.ground(q.x,q.z),up=P.ground(before.x,before.z)-y,ahead=P.ground(after.x,after.z)-y;
  // Both nearby banks must be visible in the terrain. Salt water and deep
  // holes are never treated as low dry sills.
  if(up>1.05&&ahead>1.05)return Math.max(up,ahead)<=2.65?'gap':'blocked';
  if(Math.abs(up)>2.2||Math.abs(ahead)>2.2)return 'blocked';
  return 'dry';
 }
 const engine=driftgrainEngine({
  ready:()=>owned()&&eligible(),me:P.me,put:q=>P.put(q.x,q.z),bearing,visible,surface,wind,
  rank:()=>P.save.stray?.rank||1,
  damp:()=>['rain','squall','snow','ice'].includes(climate()),
  balance:()=>P.cutlassBalance,
  spend:n=>{if(P.cutlassBalance<n)return false;P.cutlassBalance-=n;P.cutlassBalanceUntil=P.time+1;return true},
  targets:()=>P.foes.filter(f=>f.hp>0&&!P.airy?.has(f.kind)&&f.state!=='under'&&!f.hidden),
  disturb:(f,move,q,side)=>{
   if(f.boss||f.state==='dying')return;
   const pause=move==='meeting'?.66:move==='divide'?.52:.36;
   f.wind=0;f.state='rest';f.t=Math.max(f.t||0,pause);
   if(move==='divide'){
    const a=bearing();P.move?.(f,Math.cos(a)*side*2.1,Math.sin(a)*side*2.1,false);
   }
  },
  tell:move=>{
   P.cutlassCancel?.();P.push.x=P.push.z=0;P.sound(move==='meeting'?'counter':'splash');
   note({slip:'Sill Slip',divide:'Divide the Lee',meeting:'Catch the Grit',survey:'The Buried Survey'}[move]);
  },
  notice:note
 });
 const origin=driftgrainOrigin(P,eligible,{available:()=>owned()&&P.save.stray?.rank>=3,read:marks=>engine.read(marks)});
 return {engine,origin,surface};
}
