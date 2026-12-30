// Lanternstag: warm ivory cores, amber silk flame trails and a terrain-following
// ring of light. Ages/positions are supplied by the existing power engine.
import * as T from 'three';
const {sin,cos,PI,min,max}=Math,clamp=x=>max(0,min(1,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)};
const glow=(color,opacity=1)=>new T.MeshBasicMaterial({color,transparent:true,opacity,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending});
const lit=(color,opacity=1)=>new T.MeshBasicMaterial({color,transparent:true,opacity,depthWrite:false,side:T.DoubleSide});
const v=new T.Vector3();
// Swept taper follows the actual curved trajectory, sampled from the live engine.
function stream(count,sides){
 const g=new T.BufferGeometry(),p=new T.BufferAttribute(new Float32Array(count*sides*3),3),ix=[];
 p.setUsage(T.DynamicDrawUsage);
 for(let i=0;i<count-1;i++)for(let j=0;j<sides;j++){const a=i*sides+j,b=i*sides+(j+1)%sides;ix.push(a,b,a+sides,b,b+sides,a+sides)}
 g.setAttribute('position',p);g.setIndex(ix);
 return {geo:g,write(points,bearing,radius){
  const a=new T.Vector3(),b=new T.Vector3(),t=new T.Vector3(),n=new T.Vector3(),up=new T.Vector3(0,1,0),side=new T.Vector3();
  for(let i=0;i<count;i++){
   const k=i/(count-1),f=k*max(0,points.length-1),j=Math.floor(f),u=f-j;
   a.fromArray(points[j]||[0,0,0]);b.fromArray(points[min(j+1,points.length-1)]||[0,0,0]);a.lerp(b,u);
   t.fromArray(points[min(j+1,points.length-1)]||[0,0,0]).sub(v.fromArray(points[max(0,j-1)]||[0,0,0]));
   if(t.lengthSq()<.00001)t.set(-sin(bearing),0,cos(bearing));t.normalize();
   side.crossVectors(t,up).normalize();if(side.lengthSq()<.01)side.set(1,0,0);n.crossVectors(t,side).normalize();
   const r=radius*(1-k)**.85*(.77+.23*sin(PI*k*3)**2)+.008;
   for(let m=0;m<sides;m++){const z=m/sides*PI*2,c=cos(z)*r,d=sin(z)*r;p.setXYZ(i*sides+m,a.x+c*side.x+d*n.x,a.y+c*side.y+d*n.y,a.z+c*side.z+d*n.z)}
  }p.needsUpdate=true;
 }};
}
function flame(){
 const group=new T.Group(),tail=stream(18,7),mesh=new T.Mesh(tail.geo,lit('#df7420',.84)),inner=new T.Mesh(new T.SphereGeometry(1,12,8),lit('#fff6cd',.98)),shell=new T.Mesh(new T.SphereGeometry(1,12,8),glow('#ff9b3e',.8)),halo=new T.Mesh(new T.SphereGeometry(1,12,8),glow('#ffbe54',.13));
 group.name='Lanternstag living comet';for(const m of [mesh,inner,shell,halo]){m.frustumCulled=false;group.add(m)}
 const axis=new T.Vector3(0,0,1);
 return {group,tick(o,t){
  const points=o.trail?.length?o.trail:[[0,0,0]],angle=o.bearing||0;
  tail.write(points,angle,.58);const age=max(0,o.age||0),f=.76+.14*sin(t*17+o.seed),birth=ease(age/.09),size=.55+.45*birth;
  const d=new T.Vector3(sin(angle),0,-cos(angle));
  if(points.length>1){d.copy(v.fromArray(points[1])).negate().normalize();if(d.lengthSq()<.01)d.set(sin(angle),0,-cos(angle))}
  for(const [m,x,y,z] of [[inner,.30,.36,.65],[shell,.66,.70,1.1],[halo,.78,.78,1.18]]){m.quaternion.setFromUnitVectors(axis,d);m.scale.set(x*f*size,y*f*size,z*size)}
  mesh.material.opacity=.84*size;halo.material.opacity=.16*f;
 }};
}
function lightRing(){
 const group=new T.Group(),N=72,p=new T.BufferAttribute(new Float32Array((N+1)*4*3),3),geo=new T.BufferGeometry(),ix=[],colors=[],c=new T.Color();
 group.name='Lanternstag dawn ring';p.setUsage(T.DynamicDrawUsage);
 for(let i=0;i<=N;i++)for(let j=0;j<4;j++){c.set(j===1?'#fff7ce':j===2?'#ffc868':'#a74314');colors.push(c.r,c.g,c.b);if(i<N&&j<3){let a=i*4+j;ix.push(a,a+1,a+4,a+1,a+5,a+4)}}
 geo.setAttribute('position',p);geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.setIndex(ix);
 const ring=new T.Mesh(geo,new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.9,depthWrite:false,side:T.DoubleSide}));ring.frustumCulled=false;group.add(ring);
 const motes=new T.InstancedMesh(new T.OctahedronGeometry(1),glow('#ffd781',.84),36),dummy=new T.Object3D();motes.frustumCulled=false;group.add(motes);
 return {group,tick(o,t,y,sample){
  const age=max(0,o.age),reach=17*ease(age/.29),fade=clamp((.6-age)/.24),growth=.23+.85*sin(PI*clamp(age/.6));ring.material.opacity=fade;
  for(let i=0;i<=N;i++){let a=i/N*2*PI,r=reach*(1+.025*sin(a*12-age*15));for(let j=0;j<4;j++){let k=min(18.8,max(0,r+(j-1.5)*growth)),x=sin(a)*k,z=cos(a)*k;
   p.setXYZ(i*4+j,x,(sample?.(o.x+x,o.z+z)??y)-y+.08+(j===1?.035:0),z)}}
  p.needsUpdate=true;
  for(let i=0;i<36;i++){let a=i*2.39996,r=reach*(.84+.17*((i*13)%19)/19),x=sin(a)*r,z=cos(a)*r,ph=clamp((age-i%4*.018)/.55);dummy.position.set(x,(sample?.(o.x+x,o.z+z)??y)-y+.16+2.25*sin(ph*PI),z);dummy.rotation.set(.3+a*2,a,.6);dummy.scale.set(.12,.35,.12).multiplyScalar((.25+.75*sin(ph*PI))*fade);dummy.updateMatrix();motes.setMatrixAt(i,dummy.matrix)}
  motes.instanceMatrix.needsUpdate=true;motes.material.opacity=fade;
 }};
}
function tines(){
 const group=new T.Group(),motes=new T.InstancedMesh(new T.OctahedronGeometry(1),glow('#ffdc8d',.9),21),core=new T.Mesh(new T.SphereGeometry(1,12,8),glow('#fff7c7',.55)),dummy=new T.Object3D();
 group.name='Lanternstag gathering antler light';motes.frustumCulled=false;group.add(motes,core);
 return {group,tick(o,t){const f=clamp(o.charge),spread=o.wide||1;core.scale.set(.6*spread,.42,.6*spread).multiplyScalar(.2+.8*f);core.material.opacity=.18+.4*f;
  for(let i=0;i<21;i++){const a=i*2.39996+t*(2+i%3*.3),r=spread*(.4+1.6*(1-f))*(.5+(i%7)/8);dummy.position.set(sin(a)*r,.4*cos(i*2+t*4)+.8*(i%4)/4,cos(a)*r);dummy.rotation.set(a,t,a);dummy.scale.set(.14,.33,.14).multiplyScalar(f*(.5+.5*sin(t*6+i)**2));dummy.updateMatrix();motes.setMatrixAt(i,dummy.matrix)}
  motes.instanceMatrix.needsUpdate=true;
 }};
}
function blind(){
 const group=new T.Group(),stars=new T.InstancedMesh(new T.OctahedronGeometry(1),glow('#fff1a5',.9),6),dummy=new T.Object3D(),arc=new T.Mesh(new T.TorusGeometry(1,.026,5,48),glow('#ffd67b',.48));
 group.name='Lanternstag blinded halo';arc.rotation.x=PI/2;group.add(arc,stars);stars.frustumCulled=false;
 return {group,tick(o,t){const f=clamp(o.left/.3);arc.material.opacity=.5*f;arc.rotation.z=t*.7;for(let i=0;i<6;i++){const a=t*3+i*PI/3;dummy.position.set(sin(a),.18*sin(a*2),cos(a));dummy.rotation.set(a,t*2,a);dummy.scale.set(.15,.33,.15).multiplyScalar(f*(.6+.4*sin(t*8+i)**2));dummy.updateMatrix();stars.setMatrixAt(i,dummy.matrix)}stars.instanceMatrix.needsUpdate=true;stars.material.opacity=f;}};
}
export const lanternstagEffectModels={'sp-stag-comet':flame,'sp-stag-dawn':lightRing,'sp-stag-tines':tines,'sp-stag-blind':blind};
