// Eightwake's own articulated wet whips and spreading ink film.
// The engine supplies cast age/bearing; art never moves or damages a foe.
import * as T from 'three';
const {sin,cos,PI,min,max}=Math;
const clamp=x=>max(0,min(1,x));
const smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
const N=24,R=10;
export function whipCurve(u,progress,side,bearing){
 const p=clamp(progress),extend=sin(PI*p)**.76,reach=.7+14.8*extend;
 const a=bearing+side*(1.34*(1-2*p)+.56*u*(1-p)-.24*Math.sin(u*PI));
 const curl=side*(1-extend)*.86*sin(u*PI);
 return [sin(a)*reach*u+cos(bearing)*curl, .38*sin(PI*u)+.6*extend*sin(u*PI)-.8*u*u*(1-extend),-cos(a)*reach*u+sin(bearing)*curl];
}
function whip(){
 const group=new T.Group(),geo=new T.BufferGeometry(),position=new T.BufferAttribute(new Float32Array((N+1)*R*3),3),color=new Float32Array((N+1)*R*3),idx=[];
 group.name='Eightwake articulated whip';
 position.setUsage(T.DynamicDrawUsage);
 const top=new T.Color('#514679'),bottom=new T.Color('#d18d91'),mid=new T.Color();
 for(let j=0;j<=N;j++)for(let k=0;k<R;k++){
  const i=j*R+k;mid.copy(top).lerp(bottom,.20+.62*max(0,-sin(2*PI*k/R)));mid.toArray(color,i*3);
  if(j<N){const next=j*R+(k+1)%R;idx.push(i,next,i+R,next,next+R,i+R)}
 }
 geo.setAttribute('position',position);geo.setAttribute('color',new T.BufferAttribute(color,3));geo.setIndex(idx);
 const skin=new T.MeshStandardMaterial({vertexColors:true,roughness:.42,emissive:'#452557',emissiveIntensity:.23});
 const mesh=new T.Mesh(geo,skin);mesh.frustumCulled=false;group.add(mesh);
 const cup=new T.InstancedMesh(new T.TorusGeometry(1,.28,4,9),new T.MeshStandardMaterial({color:'#f3bd9a',roughness:.47,emissive:'#7f3c4e',emissiveIntensity:.22}),18);cup.frustumCulled=false;group.add(cup);
 const dummy=new T.Object3D(),a=new T.Vector3(),b=new T.Vector3(),forward=new T.Vector3(),across=new T.Vector3(),normal=new T.Vector3(),out=new T.Vector3(),up=new T.Vector3(0,1,0),face=new T.Vector3(0,0,1);
 const radius=u=>.036+.54*(1-u)**.72;
 const frame=(u,p,s,h)=>{
  a.fromArray(whipCurve(u,p,s,h));b.fromArray(whipCurve(min(1,u+.005),p,s,h));forward.copy(b).sub(a);
  if(forward.lengthSq()<1e-8){b.fromArray(whipCurve(max(0,u-.005),p,s,h));forward.copy(a).sub(b)}
  forward.normalize();across.crossVectors(forward,up).normalize();if(across.lengthSq()<.1)across.set(1,0,0);
  normal.crossVectors(across,forward).normalize();
 };
 return {group,tick(o){
  const p=clamp(o.progress),s=o.side<0?-1:1,h=o.bearing;
  for(let j=0;j<=N;j++){const u=j/N;frame(u,p,s,h);let r=radius(u);for(let k=0;k<R;k++){const w=2*PI*k/R,c=cos(w)*r,d=sin(w)*r;position.setXYZ(j*R+k,a.x+c*across.x+d*normal.x,a.y+c*across.y+d*normal.y,a.z+c*across.z+d*normal.z)}}
  geo.computeVertexNormals();position.needsUpdate=true;
  for(let i=0;i<18;i++){const u=.12+.75*Math.floor(i/2)/8;frame(u,p,s,h);const r=radius(u);out.copy(normal).multiplyScalar(-.85).addScaledVector(across,i%2?.5:-.5).normalize();
   dummy.position.copy(a).addScaledVector(out,r*.93);dummy.quaternion.setFromUnitVectors(face,out);dummy.scale.setScalar(r*.44);dummy.updateMatrix();cup.setMatrixAt(i,dummy.matrix)}
  cup.instanceMatrix.needsUpdate=true;
 }};
}
function ink(){
 const group=new T.Group(),segments=48,rings=4,geo=new T.BufferGeometry(),pos=new T.BufferAttribute(new Float32Array((segments+1)*(rings+1)*3),3),cols=new Float32Array(pos.count*3),idx=[];
 const dark=new T.Color('#11122b'),edge=new T.Color('#59588e'),mix=new T.Color();
 group.name='Eightwake spreading ink';
 pos.setUsage(T.DynamicDrawUsage);
 for(let j=0;j<=rings;j++)for(let i=0;i<=segments;i++){
  const k=j*(segments+1)+i;mix.copy(dark).lerp(edge,j/rings*.62+.15*sin(i*1.9)**2);mix.toArray(cols,k*3);
  if(j<rings&&i<segments)idx.push(k,k+1,k+segments+1,k+1,k+segments+2,k+segments+1);
 }
 geo.setAttribute('position',pos);geo.setAttribute('color',new T.BufferAttribute(cols,3));geo.setIndex(idx);
 const film=new T.Mesh(geo,new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.7,side:T.DoubleSide,depthWrite:false}));film.frustumCulled=false;film.renderOrder=2;group.add(film);
 const drops=new T.InstancedMesh(new T.IcosahedronGeometry(1,1),new T.MeshStandardMaterial({color:'#37335b',roughness:.28,transparent:true,opacity:.9}),24);
 const dummy=new T.Object3D();drops.frustumCulled=false;group.add(drops);
 return {group,tick(o,t,y,sample){
  const age=max(0,o.age),spread=12*smooth(age/.68),fade=clamp((5-age)/1.1);
  film.material.opacity=.68*fade*smooth(age/.16);drops.material.opacity=fade;
  for(let j=0;j<=rings;j++)for(let i=0;i<=segments;i++){
   const a=i/segments*PI*2,r=spread*(j/rings)*(1+.06*sin(7*a-age*2)+.045*cos(11*a+age));
   const x=sin(a)*r,z=cos(a)*r,ground=sample?.(o.x+x,o.z+z)??y;
   pos.setXYZ(j*(segments+1)+i,x,max(-8,min(8,ground-y))+.045,z);
  }
  pos.needsUpdate=true;geo.computeVertexNormals();
  for(let i=0;i<24;i++){const a=i*2.39996,k=clamp((age-i*.014)/.62),r=(.4+.6*((i*17)%23)/23)*spread*k;
   const x=sin(a)*r,z=cos(a)*r;
   dummy.position.set(x,(sample?.(o.x+x,o.z+z)??y)-y+.12+1.75*sin(PI*k),z);
   dummy.scale.setScalar((.10+.095*(i%4))*sin(PI*k)*fade);dummy.updateMatrix();drops.setMatrixAt(i,dummy.matrix)
  }
  drops.instanceMatrix.needsUpdate=true;
 }};
}
export const eightwakeEffectModels={'sp-eightwake-whip':whip,'sp-eightwake-ink':ink};
