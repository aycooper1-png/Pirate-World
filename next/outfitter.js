// CC0 parts in bind pose. See CAST.md. Keep vertices inside the owner's
// existing moving batch, including the hinge ranges on street characters.
import {boot,rack,horn} from './cast-data.js';
function mount(B,[points,indices],warp,shade){
 const vertices=[];
 for(let i=0;i<points.length;i+=3)vertices.push(warp(points[i]/1000,points[i+1]/1000,points[i+2]/1000));
 for(let i=0;i<indices.length;i+=3){
  const a=vertices[indices[i]],b=vertices[indices[i+1]],c=vertices[indices[i+2]];
  B.tri(a,b,c,shade(a,b,c))
 }
}
export function seaBoot(B,s,ink,oak,leather,gold){
 mount(B,boot,(x,y,z)=>[s*(x-.169)*1.99,-1.76+y*3.08,z*2.25],(a,b,c)=>{
  const h=(a[1]+b[1]+c[1])/3+1.76;
  return h<.14?ink:h<.19||h>.89&&h<.96?gold:h<.42||h>.64&&h<.87?leather:oak
 });
 B.part('cylinder',leather,0,-.743,0,.27,.19,.274);
 B.part('cylinder',gold,0,-.837,0,.271,.036,.275)
}
// A lightweight last following the Rogue's instep, toe box and welt.
export function townBoot(B,x,z,ink,leather,trim){
 let prev;
 for(const [y,w,back,toe,c] of [[.012,.265,-.27,.51,ink],[.097,.32,-.28,.63,ink],[.135,.316,-.28,.63,trim],[.245,.31,-.265,.61,leather],[.345,.275,-.245,.48,leather],[.428,.23,-.233,.254,leather]]){
  const ring=[];
  for(let j=0;j<8;j++){
   const t=Math.PI*j/4;
   ring.push([x+w*Math.cos(t),y,z+(toe+back+(toe-back)*Math.sin(t))*.5])
  }
  for(let j=0;j<8;j++){
   const k=(j+1)%8;
   if(prev){B.tri(prev[j],ring[j],ring[k],c);B.tri(prev[j],ring[k],prev[k],c)}
   else B.tri(ring[j],ring[k],[x,y,z],ink)
  }
  prev=ring
 }
}
export function antlers(B,s,x,y,size,base,tip){
 mount(B,rack,(u,v,w)=>[x+(w-2.25)*size*.78,y+(v-3.94)*size,s*(.035-u)*size],(a,b,c)=>a[1]+b[1]+c[1]>3*y+2.45*size?tip:base)
}
export function horns(B,s,x,y,dragon,base,tip){
 mount(B,horn,(u,v,w)=>{
  const t=-u-.39;
  return dragon?[s*(.63+t*1.68),3.62+(v-4.07)*3.2+t,2.64+(w-3.91)*1.49-t*3.46]:
   [x+(w-3.91)*.91-t*.62,y+(v-4.07)*1.84+t*t*.54,s*(.39+t*1.54)]
 },a=>Math.abs(a[dragon?0:2])>1.48?tip:base)
}
