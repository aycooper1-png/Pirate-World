import {market,population} from './waterfront.js';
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
 const site=b.sites.find(s=>s.x===x&&s.z===z&&['port','town'].includes(s.kind));
 const scale=scaleOf(b);
 if(site)extensions(B,b,x,z,ground,detail,site);
 else if(scale>.42)for(const a of [-1,1])for(const d of [-1,1]){
  const X=x+a*50,Z=z+d*49;
  if((scale>.79||a===d)&&roadDistance(b,X,Z)>16&&coastDistance(b,X,Z)>30)
   plots.push([a*50,d*49,d>0?Math.PI:0])
 }
 const civic=(b.style+Math.floor(r()*plots.length))%plots.length;
 for(const [i,[u,v,yaw]] of plots.entries()){
  const X=x+u,Z=z+v,k=i===civic?1.05:.87+.13*r();
  building(B,b,X,ground(X,Z),Z,yaw,k,detail,i===civic);
  B.blocks.push([X,Z,k*10.6+.6])
 }
 if(!detail)return;
 const lift=population(b)==='giant'?6:0;
 if(site)market(B,b,x,z,ground,camp);
 for(const side of [-1,1]){
  const Z=z+side*35,Y=ground(x,Z);
  for(const j of [-1,1]){
   const X=x+13*j,y=ground(X,Z);
   B.part('cylinder',wood,X,y+7+lift/2,Z,.45,16+lift,.45);
   B.part('ball',edge,X,y+15+lift,Z,.9,1.41,.9);
   B.part('roof',tile,X,y+16.5+lift,Z,1.72,1.5,1.72);
   B.blocks.push([X,Z,1.25])
  }
  if(camp)continue;
  const point=(t,h=0)=>[x-13+t*26,Y+14+lift-7*t*(1-t)-h,Z+.18*h];
  for(let j=0;j<10;j++){
   B.bar(wood,point(j/10),point((j+1)/10),.1);
   B.tri(point((j+.1)/10),point((j+.9)/10),point((j+.5)/10,2.7),[accent,wall,edge][j%3])
  }
 }
}

// District scale is a game abstraction. Shared halls and grazing grounds
// occupy more space per dwelling than commercial streets or courtyard houses.
export function scaleOf(b){
 const dense=['loft','roma','white','babel','han','salon','stone','edo','paraty','chola','sumer','swahili'].includes(b.culture);
 const dispersed=['arctic','ger','ranch','shelter','longhouse','hale'].includes(b.culture);
 const extent=Math.min(1,Math.sqrt(b.w*b.h)/5200);
 return (dense?1.28:dispersed?.47:.92)*(.18+.82*extent)
}

// Additional plots face the main street or a lane connected to the square.
// The same deterministic plan is used at both levels of detail.
function extensions(B,b,x,z,ground,detail,site){
 const town=site.kind==='town',factor=scaleOf(b);
 const budget=Math.round((town?32:17)*factor);
 const candidates=[];
 for(const sign of [1,-1])for(const across of [-1,1]){
  candidates.push([51*sign,51*across,across>0?Math.PI:0]);
 }
 for(let i=0;i<(town?3:2);i++){
  const d=78+i*26;
  for(const axis of [0,1])for(const sign of [-1,1])for(const side of [-1,1]){
   if(!town&&axis===1)continue;
   candidates.push(axis?[side*24,sign*d,side*-Math.PI/2]:[sign*d,side*24,side>0?Math.PI:0])
  }
 }
 if(town)for(const d of [78,104,130])for(const sign of [-1,1])for(const side of [-1,1]){
  candidates.push([sign*d,side*51,side>0?Math.PI:0],[side*51,sign*d,-side*Math.PI/2])
 }
 let count=0;
 const ends=[0,0,0,0];
 for(const [u,v,yaw] of candidates){
  if(count>=budget)break;
  const X=x+u,Z=z+v;
  if(coastDistance(b,X,Z)<32||roadDistance(b,X,Z)<17)continue;
  if(b.sites.some(s=>s!==site&&Math.hypot(X-s.x,Z-s.z)<(s.kind==='capital'?294:180)))continue;
  const h=ground(X,Z);
  if([[9,9],[-9,9],[9,-9],[-9,-9]].some(([i,j])=>Math.abs(h-ground(X+i,Z+j))>2.7))continue;
  const k=.81+.12*Math.abs(Math.sin(X*71+Z));
  building(B,b,X,h,Z,yaw,k,detail);
  B.blocks.push([X,Z,10.6*k+.6]);count++;
  const t=Math.abs(u)>Math.abs(v)?u:v,a=(t===u?0:2)+(t>0?1:0);
  ends[a]=Math.max(ends[a],Math.abs(t))
 }
 if(detail)ends.forEach((end,i)=>{
  const point=(d,w)=>{
   const t=i%2?d:-d,X=x+(i<2?t:w),Z=z+(i<2?w:t);
   return [X,ground(X,Z)+.14,Z]
  };
  for(let d=65;d<end;d+=4){
   const A=point(d,-5),C=point(d,5),D=point(d+4,5),E=point(d+4,-5);
   const c=['#bc905d','#e2b468','#948b84','#b67542'][b.paving];
   B.tri(A,C,D,c);B.tri(D,E,A,c)
  }
 })
}
