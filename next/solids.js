// What you can bump into. Buildings, stalls, wells, posts and carts are read from the very triangles that are drawn,
// sliced at shin, waist and shoulder height, so a wall stops you where you see it. Each district is read once.
import {Matrix4,Vector3} from 'three';
const C=1.2,K=(i,j)=>(i+4096)*8192+j+4096,slices=[1.5,2.9,4.3];
// Walk along a, b and mark the cells under the line.
function line(set,ax,az,bx,bz){
 const n=Math.max(1,Math.ceil(Math.hypot(bx-ax,bz-az)/(C*.7)));
 for(let i=0;i<=n;i++)set.add(K(Math.round((ax+(bx-ax)*i/n)/C),Math.round((az+(bz-az)*i/n)/C)))
}
const v=new Vector3(),M=new Matrix4();
function* parts(root){// every drawn mesh of a district, in the island's own coordinates
 const base=new Matrix4();
 for(const m of [root,...root.children]){
  if(!m.isMesh||m===root.userData.rotor||root.userData.fleet?.includes(m))continue;
  m.updateMatrix();const own=m===root?base:m.matrix;
  if(m.isInstancedMesh)for(let i=0;i<m.count;i++){m.getMatrixAt(i,M);yield [m.geometry,M.premultiply(own),true]}
  else yield [m.geometry,own,false]
 }
}
// A little at a time, so that walking into a town never makes the picture stop.
function* readDistrict(root,ground,set){
 const p=[0,0,0,0,0,0,0,0,0];
 for(const [g,mat,plant] of parts(root)){
  if(plant){const q=trunk(g),e=mat.elements,r=Math.min(3,q*Math.hypot(e[0],e[2]));if(r>.2)disc(set,e[12],e[14],r);continue}
  const a=g.attributes.position,ix=g.index,n=ix?ix.count:a.count,plain=mat.elements.every((e,i)=>e===(i%5?0:1));
  for(let t=0;t<n;t+=3){
   if(t%1200===0)yield;
   for(let k=0;k<3;k++){const i=ix?ix.getX(t+k):t+k;v.set(a.getX(i),a.getY(i),a.getZ(i));if(!plain)v.applyMatrix4(mat);p[k*3]=v.x;p[k*3+1]=v.y;p[k*3+2]=v.z}
   const lo=Math.min(p[1],p[4],p[7]),hi=Math.max(p[1],p[4],p[7]);
   if(hi-lo<.25)continue;// floors, steps, paving
   const h=ground((p[0]+p[3]+p[6])/3,(p[2]+p[5]+p[8])/3);
   for(const s of slices){
    const y=h+s;if(y<lo||y>hi)continue;
    let u=null;
    for(let k=0;k<3;k++){const i=k*3,j=(k+1)%3*3,A=p[i+1]-y,B=p[j+1]-y;if(A*B>0||A===B)continue;const f=A/(A-B),x=p[i]+(p[j]-p[i])*f,z=p[i+2]+(p[j+2]-p[i+2])*f;if(u){line(set,u[0],u[1],x,z);break}u=[x,z]}
   }
  }
 }
}
function disc(set,x,z,r){for(let i=Math.floor((x-r)/C);i<=Math.ceil((x+r)/C);i++)for(let j=Math.floor((z-r)/C);j<=Math.ceil((z+r)/C);j++)if(Math.hypot(i*C-x,j*C-z)<=r)set.add(K(i,j))}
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
 const open=(b,m)=>{if(!m.userData.solid){m.userData.solid=new Set();m.userData.reading=readDistrict(m,(x,z)=>ground(b,x,z),m.userData.solid)}return m.userData.solid};
 const districts=b=>{const e=nearby.get(b);return e?e.near.map(m=>open(b,m)):[]};
 // Read on for some milliseconds; without a limit, to the end.
 function work(b,ms=Infinity){
  const e=nearby.get(b),t=performance.now();if(!e)return;
  for(const m of e.near){open(b,m);while(m.userData.reading){if(m.userData.reading.next().done)m.userData.reading=null;if(performance.now()-t>ms)return}}
 }
 const trees=b=>{const e=nearby.get(b);if(!e)return [];return e.groves.map(m=>m.userData.trees??=readGrove(m))};
 // Is there something solid within `r` of this place? Island coordinates.
 function hit(b,x,z,r=body){
  const n=Math.ceil(r/C),i=Math.round(x/C),j=Math.round(z/C);
  for(const s of districts(b))for(let a=-n;a<=n;a++)for(let c=-n;c<=n;c++)if(s.has(K(i+a,j+c))&&Math.hypot((i+a)*C-x,(j+c)*C-z)<r+.35)return true;
  for(const l of trees(b))for(const [u,w,k] of l)if((u-x)**2+(w-z)**2<(k+r)**2)return true;
  return false
 }
 return {hit,work}
}
