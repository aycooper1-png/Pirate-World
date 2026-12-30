// Distinct grasping shadow, concentric undertow and expulsion.
// All positions and timings are fed by the existing Hand engine.
import * as T from 'three';
const {sin,cos,PI,min,max}=Math,clamp=n=>max(0,min(1,n)),ease=n=>{n=clamp(n);return n*n*(3-2*n)};
const ink=(color,opacity)=>new T.MeshBasicMaterial({color,transparent:true,opacity,depthWrite:false,side:T.DoubleSide});
const black='#17132b',violet='#51436e',edge='#a493dd';
const v=new T.Vector3(),tangent=new T.Vector3(),side=new T.Vector3(),normal=new T.Vector3(),up=new T.Vector3(0,1,0);
// Fixed-size, continuous swept curves. No mesh churn as the hand reaches.
function tube(group,n,sides,material){
 const g=new T.BufferGeometry(),p=new T.BufferAttribute(new Float32Array(n*sides*3),3),ix=[];
 p.setUsage(T.DynamicDrawUsage);for(let i=0;i<n-1;i++)for(let j=0;j<sides;j++){const a=i*sides+j,b=i*sides+(j+1)%sides;ix.push(a,b,a+sides,b,b+sides,a+sides)}
 g.setAttribute('position',p);g.setIndex(ix);const mesh=new T.Mesh(g,material);mesh.frustumCulled=false;group.add(mesh);
 return {mesh,write(points,radius){
  for(let i=0;i<n;i++){const u=i/(n-1),a=points[i];tangent.copy(points[min(n-1,i+1)]).sub(points[max(0,i-1)]);if(tangent.lengthSq()<1e-8)tangent.set(0,0,1);tangent.normalize();side.crossVectors(up,tangent).normalize();if(side.lengthSq()<.01)side.set(1,0,0);normal.crossVectors(tangent,side).normalize();const r=max(.005,radius(u));
   for(let j=0;j<sides;j++){const b=j*2*PI/sides;v.copy(a).addScaledVector(side,cos(b)*r).addScaledVector(normal,sin(b)*r);p.setXYZ(i*sides+j,v.x,v.y,v.z)}}
  p.needsUpdate=true;
 }};
}
const curve=(points,n)=>new T.CatmullRomCurve3(points).getPoints(n-1);
const vec=(x,y,z)=>new T.Vector3(x,y,z);
function grasp(){
 const group=new T.Group(),dark=ink(black,.96),rib=ink(violet,.94),rim=ink(edge,.8),smoke=ink('#312347',.68);
 group.name='Duskpool grasping hand';
 const palmGroup=new T.Group(),palm=new T.Mesh(new T.SphereGeometry(1,20,12),dark),highlight=new T.Mesh(new T.SphereGeometry(1,16,10),rib);palm.scale.set(1.05,.69,.44);highlight.scale.set(.79,.61,.13);highlight.position.z=-.35;palmGroup.add(palm,highlight);group.add(palmGroup);
 const fingers=Array.from({length:5},()=>tube(palmGroup,14,8,rib)),knuckles=Array.from({length:5},()=>tube(palmGroup,14,5,rim)),wrist=tube(group,20,10,smoke),spokes=Array.from({length:3},()=>tube(group,18,7,rib));
 return {group,tick(o,t){
  group.rotation.set(0,0,0);group.scale.set(1,1,1);
  const reach=ease(o.age/.18),fade=clamp((1.1-o.age)*5),close=ease((o.age-.12)/.22),size=clamp((o.targetSize||1)/2)*1.1+.9;
  const end=vec(o.x2-o.x,o.y2-o.y,o.z2-o.z).multiplyScalar(reach),heading=Math.atan2(end.x,end.z),D=vec(sin(heading),0,cos(heading));
  // The palm stops just in front of the chest; the fingers curve around it
  // rather than disappearing inside the body. Wrist is the same as the cast origin.
  const p=end.clone().addScaledVector(D,-.55*size);p.y-=.46*size;
  palmGroup.position.copy(p);palmGroup.rotation.set(0,heading,0);palmGroup.scale.setScalar(max(.05,size*(.25+.75*reach)));
  [dark,rib,rim,smoke].forEach((m,i)=>m.opacity=[.96,.92,.65,.55][i]*fade);
  for(let i=0;i<5;i++){
   const thumb=i===4,x=thumb?-1.0:(i-1.5)*.52,h=thumb?.47:1.42-.12*abs(i-1.5),s=thumb?-1:0,dx=thumb?-.54:.26*x*(1-close);
   const points=curve([vec(x,thumb?-.12:.39,0),vec(x+dx,.67+h*.45,.02),vec(x+dx*.65,.61+h*(1-.23*close),.12+.62*close),vec(x+s*.1,.62+h*(1-.47*close),.17+1.07*close)],14);
   fingers[i].write(points,u=>(thumb?.29:.235)*(1-.73*u));
   knuckles[i].write(points.map(p=>p.clone().add(vec(0,0,-.11))),u=>.048*(1-.65*u));
  }
  const anchor=p.clone().addScaledVector(D,-.35*size);anchor.y-=.62*size;
  const bend=vec(-D.z,0,D.x);
  wrist.write(curve([vec(0,0,0),anchor.clone().multiplyScalar(.25).add(vec(0,.8,0)),anchor.clone().multiplyScalar(.68).add(vec(0,-.45,0)),anchor],20),u=>(.16+.44*sin(PI*u)**2)*reach);
  for(let i=0;i<3;i++)spokes[i].write(curve([vec(0,0,0),anchor.clone().multiplyScalar(.3).addScaledVector(bend,sin(i*2.1+t*7)*.42).add(vec(0,.4+i*.1,0)),anchor.clone().multiplyScalar(.7).addScaledVector(bend,cos(i*2.1+t*4)*.9),anchor],18),u=>(.055+.10*sin(PI*u))*reach);
 }};
}
const abs=Math.abs;
function current(){
 const group=new T.Group();group.name='Duskpool sinking current';
 const rim=ink('#a493dd',.8),inkline=ink('#342643',.95);
 const arms=Array.from({length:7},(_,i)=>tube(group,28,5,i%2?rim:inkline));
 return {group,tick(o,t,y,sample){const age=o.age,r=max(.05,o.radius||1),fade=clamp(o.fade??1);rim.opacity=.65*fade;inkline.opacity=.88*fade;
  for(let i=0;i<7;i++){const ps=[];for(let j=0;j<28;j++){const u=j/27,a=i*2*PI/7+u*2.1-age*3.8,R=r*(1-.92*u),x=sin(a)*R,z=cos(a)*R;ps.push(vec(x,(sample?.(o.x+x,o.z+z)??y)-y+.09+.15*sin(PI*u),z))}arms[i].write(ps,u=>fade*(.025+.15*sin(PI*u)))}
 }};
}
function erupt(){
 const group=new T.Group();group.name='Duskpool thrown-out shadow';
 const rim=ink('#a296ee',.88),dark=ink('#281c3e',.93),arcs=Array.from({length:12},(_,i)=>tube(group,18,6,i%3?dark:rim));
 return {group,tick(o,t,y,sample){const a=clamp(o.age/.7),fade=1-ease(a);rim.opacity=.85*fade;dark.opacity=.9*fade;
  for(let i=0;i<12;i++){const ps=[],bearing=i*PI/6;for(let j=0;j<18;j++){const u=j/17,r=(1+a*13)*u,angle=bearing+.26*sin(PI*u),x=sin(angle)*r,z=cos(angle)*r;ps.push(vec(x,(sample?.(o.x+x,o.z+z)??y)-y+.1+(2.4+3.3*a)*sin(PI*u)*sin(PI*clamp(a+.1)),z))}arcs[i].write(ps,u=>(.06+.32*sin(PI*u))*fade)}
 }};
}
export const duskpoolEffectModels={'sp-dusk-hand':grasp,'sp-dusk-current':current,'sp-dusk-erupt':erupt};
