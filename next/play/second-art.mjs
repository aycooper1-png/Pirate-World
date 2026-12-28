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
 const group=new T.Group(),hand=new T.Group(),joint=new T.SphereGeometry(1,12,8);
 const steel=iron('#91aab5'),dark=iron('#263d4d'),forge=iron('#bc9261'),edge=iron('#d6d9cb');
 const round=(ink,x,y,z,w,h,d)=>{
  const m=new T.Mesh(joint,ink);m.position.set(x,y,z);m.scale.set(w,h,d);hand.add(m);return m;
 };
 group.add(hand);
 round(dark,0,-.11,-.18,.78,.57,.78);
 round(steel,0,.16,-.24,.80,.48,.63);
 round(dark,0,-.05,-.93,.52,.46,.30);
 round(forge,0,-.05,-1.03,.58,.49,.15);
 for(let i=0;i<4;i++){
  const x=(i-1.5)*.38,z=.56+sin(i/3*PI)*.13;
  round(steel,x,.28,z,.193,.30,.45).rotation.x=-.16;
  round(edge,x,.08,z+.32,.178,.27,.25).rotation.x=.41;
  round(dark,x,-.21,z+.22,.173,.21,.31).rotation.x=.7;
  round(steel,x,-.32,z+.06,.164,.165,.30).rotation.x=-.54;
  solidBox(hand,forge,[x,.52,z-.03],[.073,.052,.21]);
 }
 round(dark,-.81,-.20,.14,.30,.28,.50).rotation.y=.48;
 round(steel,-.76,-.31,.44,.29,.224,.33).rotation.y=.68;
 round(forge,-.87,-.16,.33,.18,.10,.29).rotation.y=.59;
 group.name='Rivetheart flying gauntlet';
 return {group,tick(o){hand.rotation.z=.46*sin((o.phase||0)*PI);hand.rotation.x=-(o.phase||0)*.32}};
}

function rivetDent(){
 const group=new T.Group(),shape=new T.RingGeometry(.41,1,18);
 const vertices=shape.attributes.position;
 for(let i=0;i<vertices.count;i++){
  const a=Math.atan2(vertices.getY(i),vertices.getX(i)),r=1+.12*sin(a*5)+.07*cos(a*8);
  vertices.setXY(i,vertices.getX(i)*r,vertices.getY(i)*r);
 }
 shape.rotateX(-PI/2);
 const lip=new T.Mesh(shape,soft('#8a7664',.74));
 const bed=new T.Mesh(new T.CircleGeometry(.48,20),soft('#2f2b2b',.65));
 bed.rotation.x=-PI/2;
 group.add(lip,bed);group.name='Rivetheart impact dent';
 return {group,tick(o){lip.material.opacity=.71*(1-o.phase);bed.material.opacity=.59*(1-o.phase)}};
}

export function rivetWardrobe(){
 const rigs=new WeakMap(),shape=new T.IcosahedronGeometry(1,1);
 const steel=iron('#617785'),edge=iron('#99b2bb'),shadow=iron('#394851');
 return (body,clock)=>{
  let plates=rigs.get(body),bones=body.userData.bones;
  if(!bones)return 0;
  if(clock&&!plates){
   plates=[];
   const mount=(bone,order,place,scale,ink=steel,tilt=0)=>{
    const m=new T.Mesh(shape,ink),seam=new T.Mesh(shape,new T.MeshBasicMaterial({color:'#ff934c',transparent:true,depthWrite:false}));
    m.rotation.y=tilt;
    seam.position.set(0,0,scale[2]*.77);
    seam.scale.set(scale[0]*.86,scale[1]*.13,scale[2]*.26);
    const node=new T.Group();
    node.add(m,seam);bone.add(node);
    m.scale.set(...scale);
    plates.push({node,seam,order,place});
   };
   for(const mark of ['-','+']){
    const side=mark==='-'?-1:1;
    mount(bones['hand'+mark],0,[0,-.12,.10],[.28,.29,.29],edge);
    mount(bones['forearm'+mark],.10,[side*.042,-.49,.11],[.30,.48,.34],steel);
    mount(bones['forearm'+mark],.17,[0,-.16,-.12],[.30,.27,.29],edge);
    mount(bones['upper'+mark],.24,[side*.10,-.20,.015],[.43,.36,.43],steel);
    mount(bones['upper'+mark],.30,[side*.11,-.48,.15],[.34,.29,.32],shadow);
    mount(bones['thigh'+mark],.41,[side*.03,-.62,.21],[.36,.58,.37],steel);
    mount(bones['shin'+mark],.50,[0,-.65,.15],[.30,.55,.31],shadow);
    mount(bones['shin'+mark],.56,[0,-.50,.31],[.23,.32,.22],edge);
    for(let i=0;i<3;i++)for(const facing of [-1,1]){
     mount(bones.chest,.31+i*.075,[side*(.32-i*.023),.71-i*.272,facing*(.44-i*.018)],
      [.414-i*.034,.285,.27],i===0?edge:i===1?steel:shadow,-facing*side*.25);
    }
   }
   mount(bones.head,.65,[0,.20,-.19],[.44,.54,.37],steel);
   rigs.set(body,plates);
  }
  if(!plates)return 0;
  let visible=0;
  for(const {node,seam,order,place:[x,y,z]} of plates){
   const travel=clock?cap((clock.age-order)/.24):0,ease=1-(1-travel)**2;
   node.visible=travel>0&&clock.left>0;
   if(!node.visible)continue;
   visible++;
   node.position.set(x*(1+.34*(1-ease)),y-.27*(1-ease),z*(1+.95*(1-ease)));
   node.scale.setScalar((.58+.42*ease)*Math.min(1,clock.left/.18));
   seam.material.opacity=cap(1-(clock.age-order)*1.65)*.88;
  }
  return visible;
 };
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
 const group=new T.Group(),recoil=o.mode==='launch';
 const coreMaterial=soft('#fff9df',1);
 coreMaterial.blending=T.AdditiveBlending;
 const core=new T.Mesh(new T.IcosahedronGeometry(.65,2),coreMaterial);
 const flameMaterial=soft('#ffffff',.84),smokeMaterial=soft('#ffffff',.32);
 const flame=new T.InstancedMesh(new T.IcosahedronGeometry(1,1),flameMaterial,12);
 const smoke=new T.InstancedMesh(new T.IcosahedronGeometry(1,1),smokeMaterial,9);
 const sparkMaterial=soft('#ffc066',.95);
 sparkMaterial.blending=T.AdditiveBlending;
 const sparks=new T.InstancedMesh(new T.ConeGeometry(.083,1,5),sparkMaterial,22);
 const pulse=new T.Mesh(new T.TorusGeometry(1,.024,5,40),soft('#ffc887',.7));
 const p=new T.Object3D(),axis=new T.Vector3();
 if(recoil)pulse.rotation.x=PI/2;
 for(const item of [flame,smoke,sparks]){
  item.instanceMatrix.setUsage(T.DynamicDrawUsage);
  item.frustumCulled=false;
 }
 const paint=new T.Color();
 for(let i=0;i<12;i++)flame.setColorAt(i,paint.set(['#ffce4d','#ff882e','#ec4918','#ffae3a'][i%4]));
 for(let i=0;i<9;i++)smoke.setColorAt(i,paint.set(i%3===0?'#55505a':i%3===1?'#433535':'#614034'));
 core.renderOrder=8;
 sparks.renderOrder=9;
 group.add(pulse,smoke,flame,core,sparks);
 group.name=recoil?'Knockseed recoil burst':'Knockseed palm blast';
 return {group,tick(o){
  const t=o.age,f=cap(t/.28),puff=cap((t-.06)/.74),speed=1-(1-f)**2;
  const coreFade=1-cap(t/.085);
  core.visible=coreFade>0;
  core.position.set(0,recoil?-.09:0,recoil?0:.12+speed*.30);
  core.scale.setScalar(.40+.44*speed);
  coreMaterial.opacity=coreFade;
  pulse.visible=t<.27;
  pulse.position.set(0,recoil?-.04:0,recoil?0:.45+speed*1.22);
  pulse.scale.setScalar(.25+speed*(recoil?2.47:1.62));
  pulse.material.opacity=.74*(1-f);
  flame.visible=t<.36;flameMaterial.opacity=.88*(1-cap((t-.075)/.285));
  for(let i=0;i<12;i++){
   const a=i*2.39996+t*(i%2?8:-5),r=(.15+speed*(.29+(i%4)*.12))*(i===0?.18:1);
   p.position.set(cos(a)*r,recoil?-.10-f*.17:sin(a)*r*.83,recoil?sin(a)*r:.29+speed*(.53+i%5*.24));
   p.rotation.set(t*(5+i%3),2*a,t*8);
   const k=(.21+speed*.44)*(1-f*.34)*(1+(i%4)*.14);
   p.scale.set(k,k*(recoil?.54:.79),k*(recoil?1.03:1.23));
   p.updateMatrix();flame.setMatrixAt(i,p.matrix);
  }
  smoke.visible=puff>0&&puff<1;smokeMaterial.opacity=.43*sin(PI*puff)**.72;
  for(let i=0;i<9;i++){
   const b=i*2.39996+puff*1.48,r=(.22+puff*.96)*(.5+i%4*.21);
   p.position.set(cos(b)*r,recoil?puff*(.45+i%4*.15):sin(b)*r*.64+puff*.89,
    recoil?sin(b)*r:.48+puff*(1.01+i%4*.23));
   p.rotation.set(b+puff,i*.67,-b);
   const k=.23+puff*(.47+i%3*.13);
   p.scale.set(k,k*.76,k*.89);
   p.updateMatrix();smoke.setMatrixAt(i,p.matrix);
  }
  const travel=1-(1-cap(t/.61))**1.58;
  sparks.visible=t<.61;
  sparkMaterial.opacity=.95*(1-cap(t/.61));
  for(let i=0;i<22;i++){
   const a=i*2.39996,r=.16+travel*(.72+i%6*.18);
   const x=cos(a)*r,y=recoil?.11+travel*(.18+i%3*.17)-.9*travel**2:sin(a)*r*.62-.39*travel**2;
   const z=recoil?sin(a)*r:.25+travel*(.90+i%6*.28);
   p.position.set(x,y,z);
   axis.set(x,recoil?.2-.8*travel:y-.12,z).normalize();p.quaternion.setFromUnitVectors(identityUp,axis);
   const tail=(.19+(i%5)*.056)*(1-travel*.7);
   p.scale.set(.55+.10*(i%3),tail,.55+.10*(i%3));p.updateMatrix();sparks.setMatrixAt(i,p.matrix);
  }
  flame.instanceMatrix.needsUpdate=smoke.instanceMatrix.needsUpdate=sparks.instanceMatrix.needsUpdate=true;
 }};
}

function seedScorch(){
 const group=new T.Group();
 const char=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
  transparent:true,depthWrite:false,side:T.DoubleSide,
  uniforms:{strength:{value:0},glow:{value:0}},
  vertexShader:`varying vec2 tile; void main(){tile=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec2 tile;uniform float strength,glow;
   void main(){
    float a=atan(tile.y,tile.x),d=length(tile);
    float edge=.68+.081*sin(a*5.)+.055*cos(a*8.)+.043*sin(a*13.);
    float ink=1.-smoothstep(edge*.48,edge,d);
    float soot=.71+.19*cos(tile.x*41.+sin(tile.y*35.))+.10*sin(tile.y*51.);
    float coal=glow*(1.-smoothstep(.022,.14,abs(d-edge*.46)))*max(0.,sin(a*11.+tile.x*11.));
    gl_FragColor=vec4(mix(vec3(.10,.066,.055),vec3(1.,.27,.05),coal),ink*soot*strength);
   }`
 }));
 char.rotation.x=-PI/2;
 group.add(char);group.name='Knockseed cooling scorch';
 return {group,tick(o){
  char.scale.set(1,o.mode==='launch'?1:1.48,1);
  char.material.uniforms.strength.value=(1-cap((o.age-.53)/1.8))*.84;
  char.material.uniforms.glow.value=(1-cap(o.age/.36))*.90;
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
 let crumbs,p;
 if(!walls){
  crumbs=new T.InstancedMesh(new T.DodecahedronGeometry(.14,0),dark,14);
  crumbs.frustumCulled=false;crumbs.instanceMatrix.setUsage(T.DynamicDrawUsage);group.add(crumbs);
  p=new T.Object3D();
 }
 group.name=walls?'Bulwarkhand cage masonry':'Bulwarkhand rising step';
 return {group,tick(o){
  const rise=Math.max(.02,(o.high||6)*(o.grown??1));
  group.scale.y=rise;
  if(!crumbs)return;
  crumbs.visible=o.age<.55;
  const t=cap(o.age/.55);
  for(let i=0;i<14;i++){
   const side=i%2?1:-1,ground=-Math.max(0,o.offset||0);
   p.position.set((i%7-3)*.52+sin(i*7)*t*.44,Math.max(ground,rise*(.33+(i%4)*.21)+t*.7-t*t*4)/rise,side*(.46+t*(.38+.13*(i%4))));
   p.rotation.set(i*.6+t*4,i*1.8-t*3,i*.8+t*6);
   p.scale.set(.8+(i%3)*.37,(.8+(i%3)*.37)/rise,.8+(i%3)*.37);
   p.updateMatrix();crumbs.setMatrixAt(i,p.matrix);
  }
  crumbs.instanceMatrix.needsUpdate=true;
 }};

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
 'sp-rivet-dent':rivetDent,
 'sp-rivet-links':rivetLinks,
 'sp-rivet-bands':ironBands,
 'sp-seed-compression':seedCompression,
 'sp-seed-scorch':seedScorch,
 'sp-cleft-slab':cleftSlab,
 'sp-plumb-field':plumbField,
 'sp-free-weight':freeWeight
};
