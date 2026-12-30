// What you can bump into. Buildings, stalls, wells, posts and carts are read from the very triangles that are drawn,
// sliced at shin, waist and shoulder height, so a wall stops you where you see it. Each district is read once.
import {Matrix4,Vector3} from 'three';
const C=1.2,K=(i,j)=>(i+4096)*8192+j+4096,slices=[1.5,2.9,4.3];
// Walk along a, b and mark the cells under the line. With `top`, note instead how high the thing is that stands there.
const mark=(set,k,bit,top)=>{if(top===undefined)set.set(k,(set.get(k)||0)|bit);else if(top>(set.get(k)||0))set.set(k,top)};
function line(set,ax,az,bx,bz,bit,top){
 const n=Math.max(1,Math.ceil(Math.hypot(bx-ax,bz-az)/(C*.7)));
 for(let i=0;i<=n;i++)mark(set,K(Math.round((ax+(bx-ax)*i/n)/C),Math.round((az+(bz-az)*i/n)/C)),bit,top)
}
const v=new Vector3(),M=new Matrix4();
function* parts(root){// every drawn mesh of a district, however deeply nested, in the island's own coordinates
 function* walk(m,own){
  if(m===root.userData.rotor||root.userData.fleet?.includes(m))return;
  if(m.isInstancedMesh)for(let i=0;i<m.count;i++){m.getMatrixAt(i,M);yield [m.geometry,M.premultiply(own),true]}
  else if(m.isMesh)yield [m.geometry,own,false];
  for(const c of m.children){c.updateMatrix();yield* walk(c,own.clone().multiply(c.matrix))}
 }
 yield* walk(root,new Matrix4())
}
// A little at a time, so that walking into a town never makes the picture stop. The heights are a second reading, `high`,
// for which nobody waits until a captain leans on a wall.
function* readDistrict(root,ground,set,high=false){
 const p=[0,0,0,0,0,0,0,0,0];
 for(const [g,mat,plant] of parts(root)){
  if(plant){const q=trunk(g),e=mat.elements,r=Math.min(3,q*Math.hypot(e[0],e[2]));if(r>.2)disc(set,e[12],e[14],r,high?99:undefined);continue}
  const a=g.attributes.position,ix=g.index,n=ix?ix.count:a.count,plain=mat.elements.every((e,i)=>e===(i%5?0:1));
  for(let t=0;t<n;t+=3){
   if(t%1200===0)yield;
   for(let k=0;k<3;k++){const i=ix?ix.getX(t+k):t+k;v.set(a.getX(i),a.getY(i),a.getZ(i));if(!plain)v.applyMatrix4(mat);p[k*3]=v.x;p[k*3+1]=v.y;p[k*3+2]=v.z}
   const lo=Math.min(p[1],p[4],p[7]),hi=Math.max(p[1],p[4],p[7]);
   if(hi-lo<.25)continue;// floors, steps, paving
   const h=ground((p[0]+p[3]+p[6])/3,(p[2]+p[5]+p[8])/3);
   // What hangs above a wall, a roof or a cornice, makes it higher but doesn't stop anybody walking below.
   if(high&&lo>h+slices[2])for(let k=0;k<3;k++){const i=k*3,j=(k+1)%3*3;line(set,p[i],p[i+2],p[j],p[j+2],0,hi-h)}
   for(let q=0;q<3;q++){
    const y=h+slices[q];if(y<lo||y>hi)continue;
    let u=null;
    for(let k=0;k<3;k++){const i=k*3,j=(k+1)%3*3,A=p[i+1]-y,B=p[j+1]-y;if(A*B>0||A===B)continue;const f=A/(A-B),x=p[i]+(p[j]-p[i])*f,z=p[i+2]+(p[j+2]-p[i+2])*f;if(u){line(set,u[0],u[1],x,z,1<<q,high?hi-h:undefined);break}u=[x,z]}
   }
  }
 }
}
function disc(set,x,z,r,top){for(let i=Math.floor((x-r)/C);i<=Math.ceil((x+r)/C);i++)for(let j=Math.floor((z-r)/C);j<=Math.ceil((z+r)/C);j++)if(Math.hypot(i*C-x,j*C-z)<=r)mark(set,K(i,j),15,top)
 mark(set,K(Math.round(x/C),Math.round(z/C)),15,top)}// 8: it's a plant. A thin trunk between the cells marks the nearest one, or you would walk through it.

// How thick a plant is where you would walk into it: its wood, not its leaves.
const thick=new WeakMap();
function trunk(g){
 if(thick.has(g))return thick.get(g);
 const a=g.attributes.position,n=g.index?g.index.count:a.count,at=i=>g.index?g.index.getX(i):i,r=[];
 for(let t=0;t<n;t+=3){let lo=1e9,hi=-1e9,d=0;for(let k=0;k<3;k++){const i=at(t+k),y=a.getY(i);lo=Math.min(lo,y);hi=Math.max(hi,y);d=Math.max(d,Math.hypot(a.getX(i),a.getZ(i)))}if(lo<2&&hi>1)r.push(d)}
 g.computeBoundingBox();const tall=g.boundingBox.max.y>5;
 r.sort((x,y)=>x-y);const w=!r.length||!tall?0:Math.min(2.6,Math.max(.6,r[Math.floor(r.length*.35)]));
 thick.set(g,w);return w
}
// Trees of a grove: [x,z,r] each.
export function readGrove(m){
 const w=trunk(m.geometry),out=[],e=m.instanceMatrix.array;if(!w)return out;
 for(let i=0;i<m.count;i++){const o=i*16;out.push([e[o+12],e[o+14],Math.min(3.4,w*Math.hypot(e[o],e[o+2]))])}
 return out
}
export function solidWorld(nearby,ground){
 const body=1;
 const open=(b,m)=>{if(!m.userData.solid){m.userData.solid=new Map();m.userData.reading=readDistrict(m,(x,z)=>ground(b,x,z),m.userData.solid)}return m.userData.solid};
 // Read on for some milliseconds; without a limit, to the end.
 function work(b,ms=Infinity){
  const e=nearby.get(b),t=performance.now();if(!e)return;
  for(const m of e.near){open(b,m);while(m.userData.reading){if(m.userData.reading.next().done)m.userData.reading=null;if(performance.now()-t>ms)return}}
 }
 // Trees lie in a coarse grid, so that a forest costs no more than a garden.
 const G=8,trees=m=>{if(!m.userData.trees){const t=m.userData.trees=new Map();for(const q of readGrove(m)){const k=K(Math.floor(q[0]/G),Math.floor(q[1]/G));t.has(k)?t.get(k).push(q):t.set(k,[q])}}return m.userData.trees};
 // Is there something solid within `r` of this place? Island coordinates. `at` says which heights count: 1 shin, 2 waist, 4 shoulder.
 function hit(b,x,z,r=body,at=7,wood=true){
  const e=nearby.get(b);if(!e)return false;
  const n=Math.ceil(r/C),i=Math.round(x/C),j=Math.round(z/C);
  for(const m of e.near){const s=open(b,m);for(let a=-n;a<=n;a++)for(let c=-n;c<=n;c++)if(s.get(K(i+a,j+c))&at&&(wood||!(s.get(K(i+a,j+c))&8))){
   const u=Math.abs((i+a)*C-x),w=Math.abs((j+c)*C-z);
   // A body keeps its radius; something thin, like a shot, can't slip between two cells of a wall.
   if(Math.hypot(u,w)<r+.35||Math.hypot(Math.max(0,u-C/2),Math.max(0,w-C/2))<Math.min(r,.3))return true}}
  const p=Math.floor(x/G),q=Math.floor(z/G);
  if(wood)for(const m of e.groves){const t=trees(m);if(t.size)for(let a=-1;a<2;a++)for(let c=-1;c<2;c++){const l=t.get(K(p+a,q+c));if(l)for(const [u,w,k] of l)if((u-x)**2+(w-z)**2<(k+r)**2)return true}}
  return false
 }
 // How high the thing is that a body would touch here. Whatever is no building counts as too high to climb.
 const heights=(b,m)=>{if(!m.userData.tops){m.userData.tops=new Map();m.userData.topping=readDistrict(m,(x,z)=>ground(b,x,z),m.userData.tops,true)}return m.userData.tops};
 function measure(b,ms=Infinity){
  const e=nearby.get(b),t=performance.now();if(!e)return;
  for(const m of e.near){heights(b,m);while(m.userData.topping){if(m.userData.topping.next().done)m.userData.topping=null;if(performance.now()-t>ms)return}}
 }
 function top(b,x,z,r=body){
  measure(b);
  if(!hit(b,x,z,r))return 0;
  const n=Math.ceil(r/C),i=Math.round(x/C),j=Math.round(z/C);let h=0;
  for(const m of nearby.get(b).near){const s=heights(b,m);for(let a=-n;a<=n;a++)for(let c=-n;c<=n;c++)h=Math.max(h,s.get(K(i+a,j+c))||0)}
  return h||99
 }
 return {hit,work,top,measure}
}
