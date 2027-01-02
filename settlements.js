import {dial} from './starlight.js';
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
 if(site?.kind==='town'&&b.alien)dial(B,b,x,z+45,ground);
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
  if(camp||b.alien)continue;
  const point=(t,h=0)=>[x-13+t*26,Y+14+lift-7*t*(1-t)-h,Z+.18*h];
  if(gateway(B,b,point,[x,Y,Z],lift,[wall,wood,tile,accent,edge]))continue;
  for(let j=0;j<10;j++){
   B.bar(wood,point(j/10),point((j+1)/10),.1);
   B.tri(point((j+.1)/10),point((j+.9)/10),point((j+.5)/10,2.7),[accent,wall,edge][j%3])
  }
 }
}

// What hangs across the street says where you are. Flags are for places with dry, kind weather.
function gateway(B,b,point,[x,Y,Z],lift,[wall,wood,tile,accent]){
 const part=(kind,c,p,...size)=>B.part(kind,c,...p,...size),rope=c=>{for(let j=0;j<10;j++)B.bar(c,point(j/10),point((j+1)/10),.1)};
 if(b.weather==='snow'){// The ribs of something that came ashore once, and fish drying between them.
  const rib=(s,k)=>{const a=k/7*Math.PI/2;return [x+s*13.6*Math.cos(a),Y+(16.4+lift)*Math.sin(a),Z+1.1*Math.sin(a*2)]};
  for(const s of [-1,1])for(let k=0;k<7;k++)B.bar('#e6e0cf',rib(s,k),rib(s,k+1),.72-.06*k);
  for(let j=1;j<8;j++){const [u,v,w]=point(j/8,-.6);B.bar(wood,[u,v+1.6,w],[u,v-.3,w],.05);part('ball',j%2?'#a9c0cb':'#d8a08a',[u,v-1.4,w],.3,1.15,.5);part('cone',j%2?'#a9c0cb':'#d8a08a',[u,v-2.7,w],.16,.8,.62)}
  return true
 }
 if(b.weather==='ember'){// Fire baskets on the posts, clay lamps on a chain.
  rope('#3a2f33');for(let j=1;j<8;j++){const [u,v,w]=point(j/8,.7);part('ball',j%2?'#a8472c':'#6d2f2a',[u,v,w],.72,.6,.72);part('ball','#ffb04a',[u,v-.45,w],.42,.34,.42)}
  for(const s of [-1,1]){part('cylinder','#3a2f33',[x+13*s,Y+18.1+lift,Z],1.5,1,1.5);part('cone','#ff8a35',[x+13*s,Y+20+lift,Z],1,2.7,1);part('cone','#ffd257',[x+13*s,Y+19.6+lift,Z],.55,1.8,.55)}
  return true
 }
 if(['rain','squall','mist'].includes(b.weather)){// Ship's lamps, lit all day, each with its own small roof.
  rope(wood);for(let j=1;j<6;j++){const [u,v,w]=point(j/6);B.bar('#4a4038',[u,v,w],[u,v-1,w],.06);part('cone',tile,[u,v-1.1,w],1.05,.8,1.05);part('cylinder',j%2?'#ffd98a':'#a9e6d8',[u,v-2.1,w],.55,1.3,.55);part('cylinder','#4a4038',[u,v-2.9,w],.7,.25,.7)}
  return true
 }
 if(b.weather==='dust'){// Cloth across the street, for the shade.
  const pale='#f1dcae';for(let j=0;j<4;j++){const p=j/4,q=(j+1)/4,[ax,ay]=point(p),[bx,by]=point(q),c=j%2?accent:pale;
   for(const s of [-1,1]){const a=[ax,ay,Z],d=[bx,by,Z],e=[(ax+bx)/2,(ay+by)/2-1.5,Z+6.5*s];B.tri(a,d,e,c);B.tri(d,a,e,c);B.bar(wood,e,[e[0],e[1]-.01,Z+.01],.04)}}
  return true
 }
 if(b.weather==='aurora'){// Glass, that rings when the lights are out.
  rope('#8a93b5');for(let j=1;j<14;j++){const l=1+1.5*Math.abs(Math.sin(j*2.1)),[u,v,w]=point(j/14);part('box',['#9ff0d8','#c4a6ff','#8fc8ff'][j%3],[u,v-l/2-.2,w],.24,l,.24)}
  return true
 }
 return false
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
 const ends=[0,0,0,0],alleys=new Map();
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
  ends[a]=Math.max(ends[a],Math.abs(t));
  if(detail&&Math.min(Math.abs(u),Math.abs(v))===51){
   const axis=Math.abs(u)>=Math.abs(v)?0:1;
   const key=axis+','+Math.sign(u)+','+Math.sign(v);
   const along=axis?v:u;
   alleys.set(key,{axis,along,side:Math.sign(axis?u:v)})
  }
 }
 // The second row opens onto the gap between rows. Run the lane
 // back to the cross street, stopping at the last occupied frontage.
 for(const {axis,along,side} of alleys.values()){
  const point=(d,w)=>{
   const t=Math.sign(along)*d,q=side*37.5+w;
   const X=x+(axis?q:t),Z=z+(axis?t:q);
   return [X,ground(X,Z)+.17,Z]
  };
  for(let d=5;d<Math.abs(along);d+=4){
   const a=point(d,-1.8),c=point(d,1.8),e=point(d+4,1.8),f=point(d+4,-1.8);
   B.tri(a,c,e,'#ab885f');B.tri(a,e,f,'#ab885f')
  }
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

// Pair doors across a lane. A hall and lamps mark the far court.
export function wardBuildings(B,b,s,at,detail){
 const yaw=Math.atan2(s.dx,s.dz);
 const [wall,wood,roof,accent,edge]=colors(b);
 for(let i=0;i<s.n;i++)for(const side of [-1,1]){
  const [x,z]=s.point(36+i*s.step,side*22);
  const k=.78+.12*Math.abs(Math.sin(x+z));
  building(B,b,x,at(x,z),z,yaw-side*Math.PI/2,k,detail,i===s.n-1&&side===1);
  B.blocks.push([x,z,10.6*k+.6]);
  if(!detail)continue;
  const d=36+i*s.step;
  const p=(u,v)=>{const [a,c]=s.point(d+u,side*v);return [a,at(a,c)+.13,c]};
  const a=p(-2,4),c=p(2,4),e=p(2,16),f=p(-2,16);
  B.tri(a,c,e,'#b79064');B.tri(a,e,f,'#b79064');
  if(i===0||i===s.n-1){
   const [X,Y,Z]=p(-7,8);
   B.part('cylinder',wood,X,Y+3,Z,.22,6,.22);
   B.part('ball',edge,X,Y+6,Z,.81,1,.81);
   B.part('roof',roof,X,Y+7,Z,1,.7,1)
  }
 }
}
