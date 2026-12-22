import {building,colors} from './heritage.js';

// Preserve the surveyed approach and the through streets. The outer plots
// hold rows, pairs, or open camp courts depending on the building tradition.
export function settlement(B,b,x,z,ground,r,detail){
 const [wall,wood,tile,accent,edge]=colors(b);
 const camp=['arctic','ger','shelter','longhouse','hale'].includes(b.culture);
 const plots=[];
 for(const a of [-1,1])for(const d of [-1,1]){
  plots.push([a*24,d*24,d>0?Math.PI:0]);
  if(!camp||a===d)plots.push([a*51,d*(22+4*r()),d>0?Math.PI:0]);
  if(!camp&&r()>.28)plots.push([a*(22+4*r()),d*51,-a*Math.PI/2])
 }
 const civic=(b.style+Math.floor(r()*plots.length))%plots.length;
 for(const [i,[u,v,yaw]] of plots.entries()){
  const X=x+u,Z=z+v,k=i===civic?1.05:.87+.13*r();
  building(B,b,X,ground(X,Z),Z,yaw,k,detail,i===civic);
  B.blocks.push([X,Z,k*10.6+.6])
 }
 if(!detail)return;
 for(const side of [-1,1]){
  const Z=z+side*35,Y=ground(x,Z);
  for(const j of [-1,1]){
   const X=x+13*j,y=ground(X,Z);
   B.part('cylinder',wood,X,y+7,Z,.45,16,.45);
   B.part('ball',edge,X,y+15,Z,.9,1.41,.9);
   B.part('roof',tile,X,y+16.5,Z,1.72,1.5,1.72);
   B.blocks.push([X,Z,1.25])
  }
  if(camp)continue;
  const point=(t,h=0)=>[x-13+t*26,Y+14-7*t*(1-t)-h,Z+.18*h];
  for(let j=0;j<10;j++){
   B.bar(wood,point(j/10),point((j+1)/10),.1);
   B.tri(point((j+.1)/10),point((j+.9)/10),point((j+.5)/10,2.7),[accent,wall,edge][j%3])
  }
 }
}
