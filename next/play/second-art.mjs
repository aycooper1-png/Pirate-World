// Renderer-only models for the first three secondary Stray gestures.
import * as T from 'three';

const {sin,cos,PI}=Math;
const soft=(color,opacity)=>new T.MeshBasicMaterial({
 color,opacity,transparent:true,depthWrite:false,side:T.DoubleSide
});
const iron=(color)=>new T.MeshLambertMaterial({color,flatShading:true});
const identityUp=new T.Vector3(0,1,0);
const cap=n=>Math.max(0,Math.min(1,n));

function solidBox(parent,material,[x,y,z],[w,h,d]){
 const m=new T.Mesh(new T.BoxGeometry(w,h,d),material);
 m.position.set(x,y,z);parent.add(m);
 return m;
}

function rivetHand(){
 const group=new T.Group(),hand=new T.Group();
 const steel=iron('#7c9eae'),dark=iron('#263d4d'),forge=iron('#bc9261'),edge=iron('#d6d9cb');
 group.add(hand);
 solidBox(hand,dark,[0,-.12,-.16],[1.65,1.09,1.40]);
 solidBox(hand,steel,[0,.46,-.08],[1.61,.38,1.16]);
 solidBox(hand,dark,[0,-.04,-.98],[1.12,.91,.35]);
 solidBox(hand,forge,[0,-.03,-1.10],[1.15,.94,.13]);
 for(let i=0;i<4;i++){
  const x=(i-1.5)*.40,z=.65+sin(i/3*PI)*.10;
  const finger=solidBox(hand,steel,[x,.02,z],[.371,.81,.74]);
  finger.rotation.x=-.13+.04*i;
  solidBox(hand,edge,[x,.30,z+.37],[.32,.14,.13]);
  solidBox(hand,forge,[x,.52,.32],[.14,.045,.14]);
 }
 const thumb=solidBox(hand,dark,[-.83,-.20,.22],[.53,.61,.90]);
 thumb.rotation.y=-.32;
 solidBox(hand,forge,[-1.01,.08,.27],[.29,.18,.44]).rotation.y=-.32;
 group.name='Rivetheart flying gauntlet';
 return {group,tick(o){hand.rotation.z=.68*sin((o.phase||0)*PI);hand.rotation.x=-(o.phase||0)*.24}};
}

function rivetLinks(){
 const group=new T.Group(),link=new T.TorusGeometry(.47,.095,5,10),material=iron('#526b7f');
 const links=new T.InstancedMesh(link,material,24);
 links.instanceMatrix.setUsage(T.DynamicDrawUsage);
 links.frustumCulled=false;group.add(links);
 const obj=new T.Object3D(),axis=new T.Vector3();
 group.name='Rivetheart articulated chain';
 return {group,tick(o,t,y){
  const x=o.x2-o.x,z=o.z2-o.z,dy=(o.y2??y)-y,length=Math.hypot(x,dy,z);
  const n=Math.min(24,Math.floor(length/.92));
  links.count=n;
  for(let i=0;i<n;i++){
   const u=(i+.5)/n,w=4*u*(1-u),sag=Math.min(2.3,length*.1);
   obj.position.set(x*u,dy*u-sag*w,z*u);
   axis.set(x,dy-4*sag*(1-2*u),z).normalize();
   obj.quaternion.setFromUnitVectors(identityUp,axis);
   obj.rotateY(i%2*PI/2+.25*sin(t*9+u*5));
   obj.scale.set(.59,Math.max(.83,length/n*1.23),.62);
   obj.updateMatrix();links.setMatrixAt(i,obj.matrix);
  }
  links.instanceMatrix.needsUpdate=true;
 }};
}

function ironBands(){
 const group=new T.Group(),band=new T.TorusGeometry(1,.045,5,28,.65*PI);
 const rings=[];
 for(let i=0;i<4;i++){
  const m=new T.Mesh(band,soft(i%2?'#c4dce0':'#f6bc69',.86));
  group.add(m);rings.push(m);
 }
 group.name='Rivetheart locking bands';
 return {group,tick(o){
  const phase=cap(o.phase);
  for(const [i,m] of rings.entries()){
   m.position.y=2.12+i*.59;
   m.rotation.set(PI/2,0,i*1.82+phase*PI*.75);
   const s=1.1+(1-phase)**2*.98;
   m.scale.set(s,s*.73,1);
   m.material.opacity=.83*(1-phase);
  }
 }};
}

function seedCompression(o){
 const group=new T.Group(),launch=o.mode==='launch';
 const core=new T.Mesh(new T.IcosahedronGeometry(.53,1),soft('#fff5bc',.95));
 const sheath=new T.Mesh(new T.IcosahedronGeometry(.73,1),soft('#ef682c',.66));
 const pressure=new T.Mesh(new T.TorusGeometry(1,.026,5,34),soft('#ffd789',.78));
 const tail=new T.Mesh(new T.TorusGeometry(1,.018,5,34),soft('#eaa251',.64));
 if(launch){pressure.rotation.x=tail.rotation.x=PI/2;}
 group.add(core,sheath,pressure,tail);
 const fragments=new T.InstancedMesh(new T.TetrahedronGeometry(.10),soft('#ffc163',.9),18);
 const obj=new T.Object3D();
 fragments.instanceMatrix.setUsage(T.DynamicDrawUsage);
 fragments.frustumCulled=false;
 group.add(fragments);
 group.name=launch?'Knockseed recoil burst':'Knockseed palm blast';
 return {group,tick(o){
  const u=cap(o.phase),out=1-(1-u)**2.4,glow=(1-u)**1.6;
  core.position.set(0,launch?.12:0,launch?0:.12+u*.43);
  core.scale.setScalar(.45+.84*sin((.17+u*.79)*PI));
  core.material.opacity=glow;
  sheath.position.copy(core.position);
  sheath.scale.set(.70+u*1.5,.77+u*.70,.69+u*1.9);
  sheath.material.opacity=.70*glow;
  pressure.position.set(0,launch?.03:0,launch?0:.37+out*.88);
  pressure.scale.setScalar(.14+out*(launch?2.3:1.5));
  pressure.material.opacity=.9*(1-u);
  tail.position.set(0,launch?-.26:0,launch?0:.11+out*.82);
  tail.scale.setScalar(.10+out*(launch?1.77:1.17));
  tail.material.opacity=.64*glow;
  for(let i=0;i<18;i++){
   const a=i*2.399963,spread=out*(.62+i%5*.17);
   const height=launch?.2+sin(a)*spread*.39-u*.74:sin(a)*spread*.57;
   obj.position.set(cos(a)*spread,height,launch?sin(a)*spread:.43+out*(.8+i%4*.38));
   obj.rotation.set(a+u*6,a*.83,u*9);
   const s=(1-u)*(.49+(i%4)*.15);
   obj.scale.set(s,s*.79,s*2.77);
   obj.updateMatrix();fragments.setMatrixAt(i,obj.matrix);
  }
  fragments.instanceMatrix.needsUpdate=true;fragments.material.opacity=.9*(1-u);
 }};
}

function cleftSlab(o){
 const group=new T.Group(),walls=o.mode==='cage';
 const green=iron('#456e70'),dark=iron('#243f49'),edge=iron('#7faaa0'),capstone=iron('#c1b289'),copper=iron('#ac7356');
 const outline=new T.Shape();
 for(const [i,[x,z]] of [[-2.30,-.23],[-2.08,-.45],[2.08,-.45],[2.30,-.23],[2.30,.23],[2.08,.45],[-2.08,.45],[-2.30,.23]].entries()){
  if(i===0)outline.moveTo(x,z);else outline.lineTo(x,z);
 }
 outline.closePath();
 const slab=new T.ExtrudeGeometry(outline,{depth:1,bevelEnabled:false,steps:1});
 slab.rotateX(-PI/2);
 group.add(new T.Mesh(slab,green));
 solidBox(group,dark,[0,.11,0],[4.40,.18,.93]);
 solidBox(group,capstone,[0,.96,0],[4.40,.085,.92]);
 for(const side of [-1,1]){
  for(const x of [-1.56,0,1.56]){
   solidBox(group,edge,[x,.54,side*.441],[1.02,.58,.057]);
   solidBox(group,copper,[x,.56,side*.47],[.083,.70,.027]).rotation.z=x===0?.26:-.26;
  }
  if(walls)solidBox(group,dark,[side*2.16,.54,0],[.21,1.04,.92]);
 }
 group.name=walls?'Bulwarkhand cage masonry':'Bulwarkhand rising step';
 return {group,tick(o){group.scale.y=Math.max(.02,(o.high||6)*(o.grown??1));}};
}

function plumbField(){
 const group=new T.Group(),face=new T.Group(),lead=iron('#5e5868'),brass=iron('#c8a071');
 const floor=new T.Mesh(new T.CircleGeometry(1,36),soft('#302f45',.46));
 floor.rotation.x=-PI/2;floor.position.y=.11;
 const rim=new T.Mesh(new T.RingGeometry(.88,.94,36),soft('#c3a6b9',.73));
 rim.rotation.x=-PI/2;rim.position.y=.16;face.add(floor,rim);
 group.add(face);
 const line=new T.CylinderGeometry(.029,.029,1,5),weight=new T.ConeGeometry(.34,.74,6);
 const lines=[],weights=[];
 for(let i=0;i<6;i++){
  const cable=new T.Mesh(line,brass),plumb=new T.Mesh(weight,i%3===1?brass:lead);
  plumb.rotation.x=PI;group.add(cable,plumb);lines.push(cable);weights.push(plumb);
 }
 group.name='Lowstar falling plummets';
 return {group,tick(o,t){
  const phase=cap(o.phase),cover=cap(phase*7)*cap((1-phase)*8),radius=o.ring||2.9;
  face.scale.set(radius,1,radius);
  floor.material.opacity=.49*cover;rim.material.opacity=.83*cover;
  for(let i=0;i<6;i++){
   const a=i*PI/3+phase*.85,r=radius*(1- phase*.20),x=sin(a)*r,z=cos(a)*r;
   const fall=cap(phase*4.8-i*.048),lower=(1-fall**1.65)*4+.52,end=lower+.37;
   weights[i].position.set(x,lower,z);
   weights[i].scale.setScalar(cover);
   lines[i].position.set(x,(5.2+end)/2,z);
   lines[i].scale.set(cover,Math.max(.02,5.2-end)*cover,cover);
  }
 }};
}

function freeWeight(){
 const group=new T.Group(),obj=new T.Object3D();
 const ribbon=new T.InstancedMesh(new T.BoxGeometry(.035,.09,.68),soft('#d9cce7',.72),15);
 const rim=new T.Mesh(new T.RingGeometry(.82,.95,30),soft('#b2a3d3',.48));
 ribbon.instanceMatrix.setUsage(T.DynamicDrawUsage);
 ribbon.frustumCulled=false;
 rim.rotation.x=-PI/2;
 group.add(ribbon,rim);group.name='Lowstar rising wake';
 return {group,tick(o,t){
  const dive=!!o.dive;
  const sign=dive?-1:1;
  rim.scale.setScalar(dive?1.8:1.3);
  rim.position.y=dive?.75:-.05;
  rim.material.opacity=dive?.68:.49;
  for(let i=0;i<15;i++){
   const u=(t*.94+i/15)%1,a=i*2.399963+t*2.9;
   const r=(.37+u*.91)*(dive?1.45:1);
   obj.position.set(sin(a)*r,sign*(u-1)*2.35,cos(a)*r);
   obj.rotation.set(.66+u*.34,a+PI/2,sin(a)*.36);
   const s=.40+.85*sin(PI*u);
   obj.scale.set(s,s,s*(dive?1.54:1));
   obj.updateMatrix();ribbon.setMatrixAt(i,obj.matrix);
  }
  ribbon.instanceMatrix.needsUpdate=true;
 }};
}

export const secondaryModels={
 'sp-rivet-hand':rivetHand,
 'sp-rivet-links':rivetLinks,
 'sp-rivet-bands':ironBands,
 'sp-seed-compression':seedCompression,
 'sp-cleft-slab':cleftSlab,
 'sp-plumb-field':plumbField,
 'sp-free-weight':freeWeight
};
