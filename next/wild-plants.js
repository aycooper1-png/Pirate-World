// Realistic botanical meshes. Local space, one instanced buffer per stand.
// Material IDs match the bark and opaque botanical passes in realism-world.
import * as T from 'three';
const {sin,cos,PI}=Math;
const add=(p,a,r,h=0)=>[p[0]+r*cos(a),p[1]+h,p[2]+r*sin(a)];
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const ink=(s,k=1)=>new T.Color(s).multiplyScalar(k);
function painter(p,n,c,uv,m){
 function tri(a,b,d,t,mat=13,coords=null){
  const N=new T.Vector3().subVectors(new T.Vector3(...b),new T.Vector3(...a))
   .cross(new T.Vector3(...d).sub(new T.Vector3(...a))).normalize();
  let j=0;
  for(const v of [a,b,d]){
   p.push(...v);n.push(N.x,N.y,N.z);if(coords)uv.push(...coords[j++]);else uv.push(0,0);c.push(t.r,t.g,t.b);m.push(mat)
  }
 }
 // Ring profiles can lean, swell at a joint, taper or flare at the base.
 function stem(row,count,col,mat=9,rib=0){
  let old;
  row.forEach(([x,y,z,r,k=1],j)=>{
   const ring=Array.from({length:count},(_,i)=>add([x,y,z],i*2*PI/count,r*(1+(i%2?rib:0))));
   if(j)for(let i=0;i<count;i++){
    const l=(i+1)%count,t=ink(col,k*(.91+.09*cos(i*2.4)));
    tri(old[i],ring[i],old[l],t,mat);tri(old[l],ring[i],ring[l],t,mat)
   }
   old=ring
  })
 }
 function blade(root,tip,a,w,bend,col){
  const q=mix(root,tip,.44);q[1]+=bend;
  const L=add(q,a,w),R=add(q,a,-w);
  const flag=root[1]>4?13.1:13;
  tri(root,L,tip,col,flag,[[0,0],[-1,.44],[0,1]]);
  tri(root,tip,R,col.clone().multiplyScalar(.78),flag,[[0,0],[0,1],[1,.44]])
 }
 // Folded rosettes have a central keel, parallel veins and curled tips.
 function rosette(root,a,len,h,w,col){
  const point=(t,s)=>add(add(root,a,t*len,h*t+.54*sin(PI*t)),a+PI/2,w*s*sin(PI*t),-.14*Math.abs(s)*sin(PI*t));
  for(const side of [-1,1]){
   const A=point(.38,side),B=point(.76,side),C=point(.62,0),D=point(1,0);
   const L=[side,.38],R=[side,.76],M=[0,.62];
   tri(root,A,C,col,13.25,[[0,0],L,M]);
   tri(C,A,B,col,13.25,[M,L,R]);
   tri(C,B,D,col,13.25,[M,R,[0,1]])
  }
 }
 return {tri,stem,blade,rosette}
}
export function specimen(kind,seed,near,style){
 const p=[],n=[],c=[],uv=[],m=[],{tri,stem,blade}=painter(p,n,c,uv,m);
 const phase=seed*.37;
 if(kind==='palm'){
  const lean=2.8+1.6*sin(phase),foot=[0,-2,0],top=[lean,19,1];
  const trunk=t=>[lean*t*t-.72*sin(PI*t),19*t,t];
  const rings=[[...foot,1.68]],steps=near?16:4;
  for(let i=0;i<=steps;i++){
   const t=i/steps,r=.99-.45*t+.66*Math.exp(-14*t);
   if(near&&i)rings.push([...trunk(t-.012),r*1.13,.76]);
   rings.push([...trunk(t),r,1+.16*sin(23*t)])
  }
  stem(rings,near?8:5,'#937252');
  for(let i=0;i<14;i++){
   const a=phase+i*2.4,reach=13.7-i*.52+sin(i*19),lift=3+i*.65;
   const col=ink(i<3?'#887338':i<9?'#517732':'#89ab42',.85+.15*sin(i));
   const at=t=>add(top,a+t*.14,reach*t,lift*t+14*t*(1-t)-9*t*t);
   const steps=near?10:4;
   for(let j=0;j<steps;j++){
    const t=j/steps,P=at(t),Q=at((j+1)/steps);
    for(const side of [-1,1]){
     const w=side*(.35+1.7*sin((t+.07)*PI))*(1-.25*t);
     const edge=(u,k)=>add(at(u),a+PI/2,k,-Math.abs(k)*.29);
     const L=edge(t,w*.64),R=edge((j+1)/steps,j===steps-1?0:w*.64);
     tri(P,L,Q,col);tri(L,R,Q,col);
     if(near){
      const tip=edge(Math.min(1,t+.16),w*1.38);tip[1]-=.6+.42*sin(i*7+j);
      tri(P,Q,tip,col.clone().multiplyScalar(.83+.22*sin(j*17+i)))
     }
    }
   }
  }
  if(near)for(let i=0;i<6;i++){
   const [x,y,z]=add(top,i*2.4,.84,-1.5+.39*sin(i));
   stem([[x,y-.72,z,.12],[x,y,z,.61],[x,y+.82,z,.23]],6,'#8a7034',13)
  }
 }else if(kind==='bamboo'){
  for(let i=0;i<(near?6:4);i++){
   const a=phase+i*2.4,height=19+5*sin(i*7+phase);
   const at=t=>add([0,t*height,0],a,2.2+t*t*(1.6+sin(i)));
   const rings=[[...at(-.1),.38]];
   for(let j=1;j<=10;j++){
    const t=j*.1,w=.36-.2*t;
    if(near)rings.push([...at(t-.009),w*1.28,1.58]);
    if(near||j===5||j===10)rings.push([...at(t),w,.82])
   }
   stem(rings,near?6:4,i%2?'#83924a':'#566e34',13);
   for(let j=0;j<(near?9:6);j++){
    const t=1-j*.067,b=a+2.4*j,q=at(t),tip=add(q,b,3.7+sin(j),1.72);
    tri(add(q,b+1.57,.14),q,tip,ink('#606b30'));
    for(let l=0;l<(near?10:4);l++){
     const A=b+(l%2?1:-1)*(.53+sin(l)*.33),root=mix(q,tip,.21+.077*l);
     blade(root,add(root,A,2.4+sin(l+j),.35+sin(l*5)),A+1.57,near?.22:.41,.53,ink(l%3?'#678935':'#95ad4b'))
    }
   }
  }
 }else if(kind==='cactus'){
  const skin='#487953';
  for(let i=0;i<4;i++){
   const a=phase+i*2.4,h=i?7+i*1.9:16,w=i?.83:1.38,[x,,z]=add([0,0,0],a,i?3.8:0);
   const row=i?[[0,h-6,0,.48],[x*.85,h-5,z*.85,w]]:[[0,-2,0,w]];
   row.push([x,h-3.6,z,w],[x,h,z,w*.91],[x,h+.74*w,z,.56*w],[x,h+w,z,.01]);
   stem(row,near?20:8,skin,13,.18);
   if(near)for(let j=0;j<6;j++)blade([x,h+w,z],add([x,h+w,z],j,.55,.4),j+1.57,.23,.12,ink('#ee8667'))
  }
 }else if(kind==='spore'){
  const cap=['#ad4536','#754579','#d68841','#b64d65','#557193'][style];
  for(let i=0;i<(near?4:1);i++){
   const k=i?.19+.08*sin(i):1,[x,,z]=add([0,0,0],phase+i*2.4,i?5:0);
   const ring=([y,r,s])=>[x+k*.92*sin(y*.16),k*y,z,k*r,s];
   stem([[-3,2.6],[1,2.1],[7,1.24],[11,2.22],[13,1.63]].map(ring),near?10:6,'#dbc49c',13);
   stem([[11.4,1.4,.6],[12,6.4],[12.8,8.1]].map(ring),near?20:9,'#e5c79e',13);
   stem([[12.8,8.1,.63],[14,7.8],[16.3,6.3],[17.8,3.3],[18.1,.01]].map(ring),near?20:9,cap,13);
   if(near)for(let j=0;j<36;j++){
    const a=j*PI/18;
    tri(add(ring([12.77]),a,8*k),add(ring([11.4]),a,1.6*k),add(ring([12.77]),a+.06,8*k),ink('#936043'))
   }
  }
 }else return null;
 // Keep tall foliage in the same camera fade as its trunk. Low herbs
 // retain 13 and 13.25. The fractional tag on bamboo enables veins.
 for(let i=0;i<m.length;i++)if(m[i]===13)m[i]=12.75;
 const g=new T.BufferGeometry();
 for(const [key,list,len] of [['position',p,3],['normal',n,3],['color',c,3],['uv',uv,2],['mat',m,1]])g.setAttribute(key,new T.Float32BufferAttribute(list,len));
 g.userData.solidPlant=true;return g
}
export {painter,add};
