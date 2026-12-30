// Fast nearest triangle on a bounded camera segment. Uses actual BufferGeometry
// positions; unlike Raycaster intersection sorting, no UVs/normals/face objects
// or hit arrays are allocated. Cull by mesh bounds and each triangle's AABB.
// Meshes are the static, baked district meshes only, not actors/instancing/skin.
import * as T from 'three';
export function cameraHitSolver(){
 const inverse=new T.Matrix4(),from=new T.Vector3(),to=new T.Vector3(),direction=new T.Vector3(),ray=new T.Ray(),A=new T.Vector3(),B=new T.Vector3(),C=new T.Vector3(),hit=new T.Vector3();
 return (meshes,origin,unit,distance,near=.08)=>{
  let best=distance+.02,found=false;
  for(const mesh of meshes){
   const g=mesh.geometry,p=g?.attributes.position,index=g?.index;
   if(!p||p.itemSize!==3)continue;
   if(!g.boundingBox)g.computeBoundingBox();
   inverse.copy(mesh.matrixWorld).invert();
   from.copy(origin).applyMatrix4(inverse);
   to.copy(origin).addScaledVector(unit,best).applyMatrix4(inverse);
   const localLen=direction.subVectors(to,from).length();
   if(localLen<1e-9)continue;
   const scale=localLen/best;ray.set(from,direction.multiplyScalar(1/localLen));
   if(!ray.intersectsBox(g.boundingBox))continue;
   const loX=Math.min(from.x,to.x)-.001,hiX=Math.max(from.x,to.x)+.001,
    loY=Math.min(from.y,to.y)-.001,hiY=Math.max(from.y,to.y)+.001,
    loZ=Math.min(from.z,to.z)-.001,hiZ=Math.max(from.z,to.z)+.001;
   const raw=!p.isInterleavedBufferAttribute&&!p.normalized?p.array:null,at=i=>index?index.getX(i):i;
   const start=Math.max(0,g.drawRange.start||0),n=Math.min(index?index.count:p.count,start+g.drawRange.count);
   const get=(v,i)=>{if(raw){i*=3;v.set(raw[i],raw[i+1],raw[i+2])}else v.fromBufferAttribute(p,i)};
   for(let i=start;i+2<n;i+=3){
    get(A,at(i));get(B,at(i+1));get(C,at(i+2));
    if((A.x<loX&&B.x<loX&&C.x<loX)||(A.x>hiX&&B.x>hiX&&C.x>hiX)||
       (A.z<loZ&&B.z<loZ&&C.z<loZ)||(A.z>hiZ&&B.z>hiZ&&C.z>hiZ)||
       (A.y<loY&&B.y<loY&&C.y<loY)||(A.y>hiY&&B.y>hiY&&C.y>hiY))continue;
    if(ray.intersectTriangle(A,B,C,false,hit)){
     const d=hit.distanceTo(from)/scale;
     if(d>=near&&d<best){best=d;found=true}
    }
   }
  }
  return found?best:null
 }
}
