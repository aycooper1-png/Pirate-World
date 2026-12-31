// 135 — exact highest drawn triangle at an island-local point, using a coarse spatial grid.
// No bounding circle is treated as rock height. A weak map avoids retaining unloaded meshes.
const all=new WeakMap(),CELL=48,key=(x,z)=>x+','+z;
export function rockHeight(geometry,x,z){
 if(!geometry||!Number.isFinite(x+z))return -Infinity;
 let grid=all.get(geometry);
 if(!grid){
  const p=geometry.attributes.position.array,idx=geometry.index?.array,n=idx?.length??p.length/3;grid=new Map();
  for(let i=0;i<n;i+=3){
   const ia=(idx?idx[i]:i)*3,ib=(idx?idx[i+1]:i+1)*3,ic=(idx?idx[i+2]:i+2)*3;
   const ax=p[ia],ay=p[ia+1],az=p[ia+2],bx=p[ib],by=p[ib+1],bz=p[ib+2],cx=p[ic],cy=p[ic+1],cz=p[ic+2];
   const den=(bz-cz)*(ax-cx)+(cx-bx)*(az-cz);if(Math.abs(den)<1e-7)continue;
   const t=[ax,ay,az,bx,by,bz,cx,cy,cz,den],x0=Math.floor(Math.min(ax,bx,cx)/CELL),x1=Math.floor(Math.max(ax,bx,cx)/CELL),z0=Math.floor(Math.min(az,bz,cz)/CELL),z1=Math.floor(Math.max(az,bz,cz)/CELL);
   for(let a=x0;a<=x1;a++)for(let b=z0;b<=z1;b++){const k=key(a,b);let l=grid.get(k);if(!l)grid.set(k,l=[]);l.push(t)}
  }
  all.set(geometry,grid);
 }
 let top=-Infinity;
 for(const [ax,ay,az,bx,by,bz,cx,cy,cz,den] of grid.get(key(Math.floor(x/CELL),Math.floor(z/CELL)))||[]){
  const u=((bz-cz)*(x-cx)+(cx-bx)*(z-cz))/den,v=((cz-az)*(x-cx)+(ax-cx)*(z-cz))/den;
  if(u>=-1e-7&&v>=-1e-7&&u+v<=1+1e-7)top=Math.max(top,u*ay+v*by+(1-u-v)*cy);
 }
 return top
}
export function rockContact(geometry,x,z,r,ground){
 let h=0;
 for(const [u,v] of [[0,0],[-r,0],[r,0],[0,-r],[0,r]]){
  const a=x+u,b=z+v,top=rockHeight(geometry,a,b);
  if(Number.isFinite(top))h=Math.max(h,top-ground(x,z))
 }
 return h>1.5?h:0
}
