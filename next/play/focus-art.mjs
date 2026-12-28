// 073 · The lock mark over an enemy, and the outline a finger draws on the ground before a power goes off. Plain first version.
// sp-lock: o.size. sp-aim: o.shape 'line' | 'cone' | 'spot' | 'ring', o.reach, o.width, o.rot = the way it goes (0 = north, like the eye).
import * as T from 'three';
const {sin,cos,PI}=Math,paint=(c,o)=>new T.MeshBasicMaterial({color:c,transparent:true,opacity:o,depthWrite:false,depthTest:false,side:T.DoubleSide,fog:false});
export const focusModels={
 'sp-lock'(){const g=new T.Group(),spin=new T.Group(),geo=new T.RingGeometry(.86,1.04,14,1,-.42,.84);for(let i=0;i<4;i++){const m=new T.Mesh(geo,paint('#ffd257',.95));m.rotation.z=i*PI/2;m.renderOrder=9;spin.add(m)}spin.rotation.x=-PI/2;spin.position.y=.35;g.add(spin);
  const tip=new T.Mesh(new T.ConeGeometry(.16,.36,4),paint('#ffd257',.95));tip.rotation.x=PI;tip.renderOrder=9;g.add(tip);
  return {group:g,tick(o,t){spin.rotation.z=t*.9;tip.position.y=3.05+.14*sin(t*4);tip.rotation.y=t*1.6}}},
 'sp-aim'(o){const N=28,W=8,g=new T.Group(),geo=new T.PlaneGeometry(1,1,W,N),p=geo.attributes.position,edge=new T.BufferGeometry(),E=new Float32Array((2*N+W+W+1)*2*3*3),fill=new T.Mesh(geo,paint(o.tint||'#ffe08a',o.shape==='ring'?0:.24));fill.renderOrder=7;fill.frustumCulled=false;
  edge.setAttribute('position',new T.BufferAttribute(E,3));const rim=new T.Mesh(edge,paint(o.tint||'#ffe08a',o.shape==='ring'?.5:.9));rim.renderOrder=8;rim.frustumCulled=false;g.add(fill,rim);
  return {group:g,tick(o,t,y,height){
   const R=o.reach,w=o.width,a=o.rot||0,k=o.shape,base=y||0,round=k==='spot'||k==='ring';
   const at=(u,v)=>{let x,z;// u -1..1 across, v 0..1 along
    if(round){const b=v*2*PI,r=R*(u+1)/2;x=sin(b)*r;z=-cos(b)*r}else if(k==='cone'){const b=a+u*w,r=1.5+(R-1.5)*v;x=sin(b)*r;z=-cos(b)*r}else{const r=1.5+(R-1.5)*v,s=u*w/2;x=sin(a)*r+cos(a)*s;z=-cos(a)*r+sin(a)*s}
    const h=height?height(o.x+x,o.z+z):base;return [x,Math.max(0,Number.isFinite(h)?h:base)-base+.3,z]};
   for(let j=0;j<=N;j++)for(let i=0;i<=W;i++){const q=at(i/W*2-1,j/N);p.setXYZ(j*(W+1)+i,q[0],q[1],q[2])}p.needsUpdate=true;
   const path=[];if(round)for(let j=0;j<=N;j++)path.push(at(1,j/N));else{for(let j=0;j<=N;j++)path.push(at(-1,j/N));for(let i=1;i<=W;i++)path.push(at(i/W*2-1,1));for(let j=N-1;j>=0;j--)path.push(at(1,j/N));path.push(at(-1,0))}
   let n=0;const b=.16+.02*sin(t*6),put=q=>{E[n++]=q[0];E[n++]=q[1]+.05;E[n++]=q[2]};E.fill(0);
   for(let i=0;i<path.length-1&&n<E.length-18;i++){const A=path[i],B=path[i+1],l=Math.hypot(B[0]-A[0],B[2]-A[2])||1,x=-(B[2]-A[2])/l*b,z=(B[0]-A[0])/l*b,a1=[A[0]+x,A[1],A[2]+z],a2=[A[0]-x,A[1],A[2]-z],b1=[B[0]+x,B[1],B[2]+z],b2=[B[0]-x,B[1],B[2]-z];[a1,a2,b1,b1,a2,b2].forEach(put)}
   edge.attributes.position.needsUpdate=true}}}
};
