// 073 · The lock mark over an enemy, and the outline a finger draws on the ground before a power goes off. High-contrast, terrain-following combat markers.
// sp-lock: o.size. sp-aim: o.shape 'line' | 'cone' | 'spot' | 'ring', o.reach, o.width, o.way = the way it goes (0 = north, like the eye).
import * as T from 'three';
const {sin,cos,PI}=Math,paint=(c,o)=>new T.MeshBasicMaterial({color:c,transparent:true,opacity:o,depthWrite:false,depthTest:false,side:T.DoubleSide,fog:false});
export const focusModels={
 'sp-lock'(){const g=new T.Group(),spin=new T.Group();
  // Four static brackets, with a dark keyline so they read on sand, snow and dark grass.
  for(const [lo,hi,col,order] of [[.77,1.13,'#182b31',8],[.88,1.02,'#ffe09c',9]]){
   const geo=new T.RingGeometry(lo,hi,18,1,-.31,.62);
   for(let i=0;i<4;i++){const m=new T.Mesh(geo,paint(col,.97));m.rotation.z=i*PI/2; m.renderOrder=order;spin.add(m)}}
  spin.rotation.x=-PI/2;spin.position.y=.35;g.add(spin);
  const tip=new T.Group();for(const [r,col,order] of [[.24,'#182b31',10],[.145,'#ffe09c',11]]){
   const gem=new T.Mesh(new T.OctahedronGeometry(r),paint(col,1));gem.renderOrder=order;tip.add(gem)}g.add(tip);
  return {group:g,tick(o,t){tip.position.y=3.05+.06*sin(t*3);tip.rotation.y=t*.65}} },
 'sp-aim'(o){const N=28,W=8,g=new T.Group(),geo=new T.PlaneGeometry(1,1,W,N),p=geo.attributes.position,edge=new T.BufferGeometry(),shadow=new T.BufferGeometry(),E=new Float32Array(120*18),S=new Float32Array(E.length),fill=new T.Mesh(geo,paint(o.tint||'#ffe08a',o.shape==='ring'?0:.13));fill.renderOrder=7;fill.frustumCulled=false;
  edge.setAttribute('position',new T.BufferAttribute(E,3).setUsage(T.DynamicDrawUsage));shadow.setAttribute('position',new T.BufferAttribute(S,3).setUsage(T.DynamicDrawUsage));const key=new T.Mesh(shadow,paint('#152a32',.92));key.renderOrder=8;key.frustumCulled=false;const rim=new T.Mesh(edge,paint(o.tint||'#ffe08a',o.shape==='ring'?.5:.9));rim.renderOrder=9;rim.frustumCulled=false;g.add(fill,key,rim);
  return {group:g,tick(o,t,y,height){
   const R=o.reach,w=o.width,a=o.way||0,k=o.shape,base=y||0,round=k==='spot'||k==='ring';
   const at=(u,v)=>{let x,z;// u -1..1 across, v 0..1 along
    if(round){const b=v*2*PI,r=R*(u+1)/2;x=sin(b)*r;z=-cos(b)*r}else if(k==='cone'){const b=a+u*w,r=1.5+(R-1.5)*v;x=sin(b)*r;z=-cos(b)*r}else{const r=1.5+(R-1.5)*v,s=u*w/2;x=sin(a)*r+cos(a)*s;z=-cos(a)*r+sin(a)*s}
    const h=height?height(o.x+x,o.z+z):base;return [x,Math.max(0,Number.isFinite(h)?h:base)-base+.3,z]};
   for(let j=0;j<=N;j++)for(let i=0;i<=W;i++){const q=at(i/W*2-1,j/N);p.setXYZ(j*(W+1)+i,q[0],q[1],q[2])}p.needsUpdate=true;
   const path=[];if(round)for(let j=0;j<=N;j++)path.push(at(1,j/N));else{for(let j=0;j<=N;j++)path.push(at(-1,j/N));for(let i=1;i<=W;i++)path.push(at(i/W*2-1,1));for(let j=N-1;j>=0;j--)path.push(at(1,j/N));path.push(at(-1,0))}
   const trace=(arr,geo,half,lift)=>{
    let n=0;const put=(x,z)=>{const h=height?height(o.x+x,o.z+z):base;arr[n++]=x;arr[n++]=Math.max(0,Number.isFinite(h)?h:base)-base+.3+lift;arr[n++]=z};
    const stroke=(A,B)=>{const l=Math.hypot(B[0]-A[0],B[2]-A[2]);if(l<.001||n+18>arr.length)return;
     const x=-(B[2]-A[2])/l*half,z=(B[0]-A[0])/l*half;
     for(const [q,side] of [[A,1],[A,-1],[B,1],[B,1],[A,-1],[B,-1]])put(q[0]+x*side,q[2]+z*side)};
    for(let i=0;i<path.length-1;i++)stroke(path[i],path[i+1]);
    if(k==='spot'){ // A centre diamond identifies the actual placement, not just the blast radius.
     const d=Math.min(1.1,R*.18),q=[[0,0,-d],[d,0,0],[0,0,d],[-d,0,0],[0,0,-d]];for(let i=0;i<4;i++)stroke(q[i],q[i+1])
    }else if(k==='line'||k==='cone'){ // Small arrowheads point in the cast direction.
     const a0=at(0,.84),a1=at(0,.73),x=cos(a)*.64,z=sin(a)*.64;
     stroke([a1[0]+x,0,a1[2]+z],a0);stroke([a1[0]-x,0,a1[2]-z],a0)
    }
    geo.setDrawRange(0,n/3);geo.attributes.position.needsUpdate=true;
   };
   trace(S,shadow,.29,.04);trace(E,edge,.13,.07)
  }}}
};
