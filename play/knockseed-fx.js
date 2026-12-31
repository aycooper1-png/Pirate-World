// One preallocated visual burst per active seed. The fragments are temporary,
// cosmetic splinters and clay chips, not destruction of structural collision.
export function knockseedImpact(T,scene){
 const N=24,D=18,TAU=Math.PI*2,clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
 const debris=new T.InstancedMesh(new T.BoxGeometry(1,1,1),new T.MeshStandardMaterial({roughness:.87,flatShading:true}),N);
 const dust=new T.InstancedMesh(new T.IcosahedronGeometry(1,1),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}),D);
 dust.renderOrder=3;debris.frustumCulled=dust.frustumCulled=false;debris.visible=dust.visible=false;scene.add(debris,dust);
 const dummy=new T.Object3D(),scratch=new T.Color(),data=[];
 for(let i=0;i<N;i++){
  const angle=i*2.399963,wood=i%3!==0;
  data.push({angle,wood,velocity:12+(i*7%13),up:14+(i*11%15),spin:2+(i%5),size:.55+(i%4)*.18});
  debris.setColorAt(i,scratch.set(wood?['#875433','#b47b48','#cf9e64'][i%3]:['#b56142','#dcad86','#a28d72'][Math.floor(i/3)%3]));
 }
 debris.instanceColor.needsUpdate=true;
 for(let i=0;i<D;i++)dust.setColorAt(i,scratch.set(i%3===0?'#b99872':i%3===1?'#d8b88e':'#edcea1'));
 dust.instanceColor.needsUpdate=true;
 let event=null,base=0;
 function hide(mesh,i){dummy.position.set(0,-99999,0);dummy.scale.setScalar(0);dummy.updateMatrix();mesh.setMatrixAt(i,dummy.matrix)}
 function update(hit,now,height,clear){
  const age=hit?now-hit.at:99;
  debris.visible=dust.visible=!!hit&&age>=0&&age<1.4;
  if(!debris.visible)return;
  if(event!==hit){event=hit;base=height(hit.x,hit.z)}
  for(let i=0;i<N;i++){
   const q=data[i],r=age*q.velocity,x=hit.x+Math.cos(q.angle)*r,z=hit.z+Math.sin(q.angle)*r,y=base+.8+q.up*age-16*age*age;
   if(!clear(x,z)||y<height(x,z)+.15){hide(debris,i);continue}
   const k=q.size*clamp((1.4-age)*3,0,1);dummy.position.set(x,y,z);dummy.rotation.set(age*q.spin,q.angle+age*3,age*(q.spin-1));
   dummy.scale.set(q.wood?k*.36:k*1.2,q.wood?k*.25:k*.16,q.wood?k*2.7:k*.9);dummy.updateMatrix();debris.setMatrixAt(i,dummy.matrix);
  }
  const bloom=clamp(age/.20,0,1),fade=clamp((1.4-age)/.7,0,1);dust.material.opacity=.24*bloom*fade;
  for(let i=0;i<D;i++){
   const a=i*TAU/D+(i%2?.07:0),r=(2+age*(9+(i%4)*3)),x=hit.x+Math.cos(a)*r,z=hit.z+Math.sin(a)*r;
   if(!clear(x,z)){hide(dust,i);continue}
   const k=(1.5+age*4.5)*bloom;dummy.position.set(x,height(x,z)+.5+age*(3+(i%3)*1.8),z);dummy.rotation.set(.25*i,a,.41*i);
   dummy.scale.set(k*1.25,k*.77,k);dummy.updateMatrix();dust.setMatrixAt(i,dummy.matrix)
  }
  debris.instanceMatrix.needsUpdate=dust.instanceMatrix.needsUpdate=true;
 }
 return {update,debris,dust}
}
