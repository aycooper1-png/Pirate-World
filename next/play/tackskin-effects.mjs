// Tackskin: translucent-looking peach and gold gum, stretched into coherent
// strands rather than a chain of separate beads. Read-only effect descriptors.
import * as T from 'three';
const {sin,cos,PI,max,min}=Math,clamp=x=>max(0,min(1,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)};
const gum=()=>new T.MeshStandardMaterial({color:'#f9ad7d',roughness:.30,metalness:.04,emissive:'#6e3214',emissiveIntensity:.16,transparent:true,opacity:.92});
const gold=()=>new T.MeshBasicMaterial({color:'#ffdc8b',transparent:true,opacity:.85,depthWrite:false});
function tube(count=24,sides=9,material=gum()){
 const geo=new T.BufferGeometry(),p=new T.BufferAttribute(new Float32Array((count+1)*sides*3),3),idx=[];
 p.setUsage(T.DynamicDrawUsage);
 for(let i=0;i<count;i++)for(let j=0;j<sides;j++){const a=i*sides+j,b=i*sides+(j+1)%sides;idx.push(a,b,a+sides,b,b+sides,a+sides)}
 geo.setAttribute('position',p);geo.setIndex(idx);const mesh=new T.Mesh(geo,material);mesh.frustumCulled=false;
 const a=new T.Vector3(),b=new T.Vector3(),d=new T.Vector3(),u=new T.Vector3(),v=new T.Vector3(),up=new T.Vector3(0,1,0);
 return {mesh,write(line,radius){for(let i=0;i<=count;i++){const k=i/count;a.fromArray(line(k));b.fromArray(line(min(1,k+.004)));d.copy(b).sub(a);if(d.lengthSq()<.000001){b.fromArray(line(max(0,k-.004)));d.copy(a).sub(b)}if(d.lengthSq()<.000001)d.set(0,0,1);d.normalize();u.crossVectors(up,d).normalize();if(u.lengthSq()<.01)u.set(1,0,0);v.crossVectors(d,u).normalize();const r=radius(k);for(let j=0;j<sides;j++){let w=j/sides*2*PI,c=cos(w)*r,e=sin(w)*r;p.setXYZ(i*sides+j,a.x+c*u.x+e*v.x,a.y+c*u.y+e*v.y,a.z+c*u.z+e*v.z)}}p.needsUpdate=true;geo.computeVertexNormals()}};
}
function dart(){
 const group=new T.Group(),skin=tube(),filament=tube(18,5,gold()),head=new T.Mesh(new T.SphereGeometry(1,14,10),gum()),light=new T.Mesh(new T.SphereGeometry(1,12,8),gold()),axis=new T.Vector3(0,0,1);
 group.name='Tackskin elastic gum dart';group.add(skin.mesh,filament.mesh,head,light);
 return {group,tick(o,t){
  const d=new T.Vector3(o.dx||0,o.dy||0,o.dz||0),L=d.length();if(L<.0001)d.set(0,0,1);else d.normalize();
  const right=new T.Vector3(d.z,0,-d.x);if(right.lengthSq()<.001)right.set(1,0,0);right.normalize();
  const up=new T.Vector3().crossVectors(d,right).normalize(),length=max(.2,min(5.9,L)),f=.7+.30*sin(PI*clamp(o.progress)),line=k=>d.clone().multiplyScalar(-k*length).addScaledVector(right,.26*sin(k*PI*2+t*10)*k).toArray();
  skin.write(line,k=>.035+.36*(1-k)**.76*f);
  filament.write(k=>d.clone().multiplyScalar(-k*length).addScaledVector(right,.22*cos(k*PI*4)+.26*sin(k*PI*2+t*10)*k).addScaledVector(up,.22*sin(k*PI*4)).toArray(),k=>.038+.035*(1-k));
  head.quaternion.setFromUnitVectors(axis,d);head.scale.set(.52*f,.55*f,1.1*f);light.quaternion.copy(head.quaternion);light.scale.set(.26*f,.28*f,.57*f);light.position.copy(d).multiplyScalar(.63*f);
 }};
}
function rope(){
 const group=new T.Group(),a=tube(32,9),b=tube(32,5,gold()),pad=new T.Mesh(new T.SphereGeometry(1,16,8),gum()),rim=new T.Mesh(new T.TorusGeometry(1,.1,6,28),gold());group.name='Tackskin elastic rope';pad.scale.set(1.05,.25,1.05);rim.rotation.x=PI/2;rim.position.y=.08;group.add(a.mesh,b.mesh,pad,rim);
 return {group,tick(o,t,y){
  const X=o.x2-o.x,Y=o.y2-y,Z=o.z2-o.z,L=Math.hypot(X,Y,Z),v=new T.Vector3(X,Y,Z);if(v.lengthSq()<.0001)v.set(0,0,1);v.normalize();
  const across=new T.Vector3(v.z,0,-v.x);if(across.lengthSq()<.001)across.set(1,0,0);across.normalize();const u=new T.Vector3().crossVectors(v,across).normalize();
  const age=o.age||0,tension=ease(age/.34),sag=min(1.8,L*.12)*(1-tension),coil=min(.34,.2+L*.012);
  const line=k=>new T.Vector3(X*k,Y*k-sag*sin(PI*k),Z*k).addScaledVector(across,coil*sin(k*PI*2-age*17)*sin(PI*k));
  a.write(k=>line(k).toArray(),k=>(.28-.12*tension)*(.7+.3*sin(PI*k))+.055);
  b.write(k=>line(k).addScaledVector(across,.185*cos(k*PI*12-age*10)).addScaledVector(u,.185*sin(k*PI*12-age*10)).toArray(),()=>.048);
  const fade=clamp((.5-age)/.075);a.mesh.material.opacity=.9*fade;b.mesh.material.opacity=.93*fade;pad.material.opacity=.9*fade;rim.material.opacity=.8*fade;pad.scale.set(1.25+.18*tension,.22,1.25+.18*tension);rim.scale.setScalar(1.08+.18*tension);
 }};
}
function bind(){
 const group=new T.Group(),geo=new T.BufferGeometry(),N=40,p=new T.BufferAttribute(new Float32Array((N+1)*4*3),3),ix=[],cols=[],c=new T.Color();
 group.name='Tackskin adhesive foot collar';p.setUsage(T.DynamicDrawUsage);
 for(let j=0;j<=N;j++)for(let k=0;k<4;k++){c.set(k===2?'#ffe1a1':k===1?'#ffbc87':'#b56c43');cols.push(c.r,c.g,c.b);if(j<N&&k<3){const a=j*4+k;ix.push(a,a+1,a+4,a+1,a+5,a+4)}}
 geo.setAttribute('position',p);geo.setAttribute('color',new T.Float32BufferAttribute(cols,3));geo.setIndex(ix);
 const band=new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,roughness:.32,transparent:true,opacity:.88,side:T.DoubleSide,depthWrite:false}));band.frustumCulled=false;group.add(band);
 const studs=new T.InstancedMesh(new T.SphereGeometry(1,10,8),gum(),10),dummy=new T.Object3D();studs.frustumCulled=false;group.add(studs);
 return {group,tick(o,t,y,sample){
  const age=o.age||0,fade=clamp(o.left/.32),R=o.radius||1.45,r=R*(.95+.05*sin(t*4));band.material.opacity=.93*fade;studs.material.opacity=.9*fade;
  for(let j=0;j<=N;j++){const a=j/N*2*PI,rr=r*(1+.08*sin(a*6+t*3));for(let k=0;k<4;k++){const d=rr*(.48+k*.20),x=sin(a)*d,z=cos(a)*d;const base=(sample?.(o.x+x,o.z+z)??y)-y;p.setXYZ(j*4+k,x,base+.05+(.31+age*.02)*sin(k*PI/3),z)}}
  p.needsUpdate=true;geo.computeVertexNormals();
  for(let j=0;j<10;j++){const a=j*2*PI/10,r2=r*(.79+.09*sin(j*7)),x=sin(a)*r2,z=cos(a)*r2;dummy.position.set(x,(sample?.(o.x+x,o.z+z)??y)-y+.12,z);dummy.scale.set(.30,.19+.07*sin(t*3+j),.30).multiplyScalar(R/1.45);dummy.updateMatrix();studs.setMatrixAt(j,dummy.matrix)}
  studs.instanceMatrix.needsUpdate=true;
 }};
}
export const tackskinEffectModels={'sp-tack-dart':dart,'sp-tack-rope':rope,'sp-tack-bind':bind};
