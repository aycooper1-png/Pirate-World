import * as T from 'three';

const count=8,knuckles=9,sides=7;
const ink=new T.Color('#4f5e97');
const violet=new T.Color('#c279a4');
const cuff=new T.Color('#dca77e');
const sample=new T.Color();
const axis=new T.Vector3(),across=new T.Vector3(),normal=new T.Vector3();
const up=new T.Vector3(0,1,0),face=new T.Vector3(0,0,1),suckerOut=new T.Vector3();
const dummy=new T.Object3D();

export function makeEightwakeArms(){
 const root=new T.Group(),vertices=count*knuckles*sides;
 const positions=new Float32Array(vertices*3),shades=new Float32Array(vertices*3),indices=[];
 for(let i=0;i<count;i++)for(let j=0;j<knuckles;j++)for(let k=0;k<sides;k++){
  const at=i*knuckles*sides+j*sides+k;
  const seam=Math.cos(k*Math.PI*2/sides);
  const bands=j===2||j===5||j===7;
  sample.copy(ink).lerp(violet,(seam+1)*.44);
  if(bands)sample.lerp(cuff,.27+.43*Math.max(0,seam));
  sample.toArray(shades,at*3);
  if(j>=knuckles-1)continue;
  const next=i*knuckles*sides+j*sides+(k+1)%sides;
  indices.push(at,at+sides,next,next,at+sides,next+sides);
 }
 const geo=new T.BufferGeometry();
 const coordinates=new T.BufferAttribute(positions,3);coordinates.setUsage(T.DynamicDrawUsage);
 geo.setAttribute('position',coordinates);
 geo.setAttribute('color',new T.BufferAttribute(shades,3));
 geo.setIndex(indices);
 const skin=new T.MeshStandardMaterial({vertexColors:true,roughness:.45,emissive:'#6b406c',emissiveIntensity:.36});
 const arms=new T.Mesh(geo,skin);
 arms.frustumCulled=false;arms.castShadow=true;root.add(arms);
 const suction=new T.InstancedMesh(new T.TorusGeometry(.23,.09,4,8),new T.MeshStandardMaterial({
  color:'#ffc995',roughness:.64,emissive:'#98615d',emissiveIntensity:.19
 }),count*6);
 suction.instanceMatrix.setUsage(T.DynamicDrawUsage);suction.frustumCulled=false;root.add(suction);
 function pose(curves){
  let cups=0;
  for(let i=0;i<count;i++){
   const curve=curves[i];
   for(let j=0;j<knuckles;j++){
    const here=curve[j],before=curve[Math.max(0,j-1)],after=curve[Math.min(knuckles-1,j+1)];
    axis.set(after.x-before.x,after.y-before.y,after.z-before.z).normalize();
    across.crossVectors(axis,up);
    if(across.lengthSq()<.001)across.set(1,0,0);else across.normalize();
    normal.crossVectors(across,axis);
    const radius=.035+.49*Math.pow(1-j/(knuckles-1),.72);
    for(let k=0;k<sides;k++){
     const a=k*Math.PI*2/sides,u=Math.cos(a)*radius,v=Math.sin(a)*radius;
     coordinates.setXYZ(i*knuckles*sides+j*sides+k,
      here.x+u*across.x+v*normal.x,here.y+u*across.y+v*normal.y,here.z+u*across.z+v*normal.z)
    }
    if(j<1||j>6)continue;
    suckerOut.copy(normal).multiplyScalar(-.78).addScaledVector(across,i<4?-.64:.64).normalize();
    dummy.position.set(here.x+suckerOut.x*radius*.97,here.y+suckerOut.y*radius*.97,here.z+suckerOut.z*radius*.97);
    dummy.quaternion.setFromUnitVectors(face,suckerOut);
    dummy.scale.setScalar(radius*2.12);dummy.updateMatrix();
    suction.setMatrixAt(cups++,dummy.matrix)
   }
  }
  coordinates.needsUpdate=true;suction.instanceMatrix.needsUpdate=true;geo.computeVertexNormals()
 }
 return {root,pose}
}
