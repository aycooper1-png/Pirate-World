import * as T from 'three';

const {sin,cos,PI}=Math,TAU=PI*2;
const palette=['#a82224','#fb5a21','#fff2a6'].map(c=>new T.Color(c));
const glow=(color,opacity=1,add=false)=>new T.MeshBasicMaterial({
 color,opacity,transparent:true,depthWrite:false,side:T.DoubleSide,toneMapped:false,
 blending:add?T.AdditiveBlending:T.NormalBlending
});
function add(group,geo,mat){
 const mesh=new T.Mesh(geo,mat);group.add(mesh);return mesh;
}

// Draw distinct tapered tongues with three nested colour bands and stepped
// animation. The same painter follows the bones and draws the moving fronts.
function flames(count){
 const group=new T.Group(),steps=13;
 const length=count*3*steps*6;
 const geo=new T.BufferGeometry();
 const positions=new T.BufferAttribute(new Float32Array(length*3),3).setUsage(T.DynamicDrawUsage);
 const colors=new T.BufferAttribute(new Float32Array(length*3),3);
 for(let i=0;i<length;i++){
  const c=palette[Math.floor(i/(steps*6))%3]; colors.setXYZ(i,c.r,c.g,c.b);
 }
 geo.setAttribute('position',positions);geo.setAttribute('color',colors);
 const mat=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,transparent:true,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-1});
 const mesh=add(group,geo,mat);mesh.renderOrder=9;mesh.frustumCulled=false;
 function paint(q,time){
  const tick=Math.floor(time*11)/11, age=q.age||0, a=q.heading||0, reach=q.reach||1;
  const front=q.mode==='front'||q.mode==='bank',fed=q.mode==='feed',dash=q.mode==='dash',
   island=q.mode==='bone',wound=q.mode==='wound';
  const fade=q.fade??1;
  let n=0;
  function pos(i,u,side,layer){
   const phase=i*2.39996+tick*3.9;
   const long=Math.sin(u*PI*.91);
   const radius=front?reach*(.93+.10*u):fed?.8+sin(u*PI)*1.34:.36+u*.5;
   const curl=u*(fed?TAU*1.22:dash?3.0:5.2)+phase;
   const band=[1,.67,.31][layer],ripple=.82+.22*sin(phase*1.7+u*6.7);
   const taper=(Math.sin(PI*Math.max(.009,Math.min(.998,u)))**.69)*band*ripple;
   let x,y,z,dx,dz;
   if(front){
    const angle=a+i*TAU/count+(u-.5)*.24+sin(phase)*.06;
    x=sin(angle)*radius;z=cos(angle)*radius;
    y=.21+u*(q.mode==='front'?3.4:2.65)*(.8+.18*sin(phase));
    dx=cos(angle)*(reach*.145+.29)*taper;dz=-sin(angle)*(reach*.145+.29)*taper;
   }else if(fed){
    x=sin(curl)*radius;z=cos(curl)*radius;y=u*reach;
    dx=cos(curl)*.69*taper;dz=-sin(curl)*.69*taper;
   }else if(island){
    const k=(.74+.26*sin(phase))*reach;
    x=sin(curl)*radius*.48;z=cos(curl)*radius*.49;
    y=q.boneSign*u*k;
    dx=cos(curl)*.35*taper;dz=-sin(curl)*.35*taper;
   }else{
    const d=reach*u*(dash?1:.74+.16*sin(phase)),
      aim=a+(dash?PI:wound?.22:sin(phase)*.95);
    x=sin(aim)*d+cos(aim)*sin(curl)*radius;z=-cos(aim)*d+sin(aim)*sin(curl)*radius;
    y=(dash?1.42:1.1)*long+cos(curl)*radius+(dash?.14:.27)*d;
    dx=cos(aim)*.78*taper;dz=sin(aim)*.78*taper;
   }
   return [x+dx*side,y+layer*.019+long*band*.04,z+dz*side];
  }
  for(let i=0;i<count;i++)for(let k=0;k<3;k++)for(let j=0;j<steps;j++){
   const grow=q.mode==='bone'?1:Math.min(1,.55+age*2.7);
   const u=(j/steps)*grow,v=((j+1)/steps)*grow;
   const A=pos(i,u,-1,k),B=pos(i,u,1,k),C=pos(i,v,-1,k),D=pos(i,v,1,k);
   for(const p of [A,B,C,C,B,D])positions.setXYZ(n++,...p);
  }
  mat.opacity=fade;positions.needsUpdate=true;
 }
 return {group,paint};
}
function ribbons(o){
 const count=o.mode==='bank'||o.mode==='front'?10:o.mode==='feed'?4:o.mode==='dash'?5:4;
 const f=flames(count);f.group.name=o.id;
 return {group:f.group,tick(q,t){f.paint({...q,heading:q.heading||0},t)}};
}
const coalVert=`
 varying vec3 p,n;
 uniform float time;
 void main(){
  p=position; n=normalize(normalMatrix*normal);
  float lumps=sin(p.x*6.+time*2.)*sin(p.y*5.-time*3.)*sin(p.z*7.);
  vec3 q=position*(1.+lumps*.11);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);
 }`;
const coalFrag=`
 varying vec3 p,n;
 uniform float time,hot;
 void main(){
  vec3 q=p+vec3(time*.16,-time*.13,time*.08);
  float fold=abs(sin(q.x*12.7+sin(q.z*7.6)*3.1)*cos(q.y*11.7+q.x*5.6));
  float crack=1.-smoothstep(.018,.185,fold);
  float crust=smoothstep(.30,.79,abs(sin(q.z*8.+q.x*13.)*sin(q.y*8.2-q.x*4.1)));
  float rim=pow(1.-abs(n.z),3.6);
  vec3 ink=mix(vec3(.19,.018,.029),vec3(.46,.046,.055),crust);
  ink=mix(ink,vec3(1.,.15,.031),clamp(rim*.72+crack*.62,0.,1.));
  ink=mix(ink,vec3(1.,.82,.41),clamp(hot*crack*.81+rim*.18,0.,1.));
  gl_FragColor=vec4(ink,1.);
 }`;
const coalMaterial=()=>new T.ShaderMaterial({uniforms:{time:{value:0},hot:{value:1}},vertexShader:coalVert,fragmentShader:coalFrag});
function coal(o){
 const group=new T.Group();group.name=o.id;
 const mat=coalMaterial();
 const center=add(group,new T.IcosahedronGeometry(1,3),mat);
 const wake=flames(3);group.add(wake.group);
 return {group,tick(q,t){
  mat.uniforms.time.value=t;mat.uniforms.hot.value=q.hot??1;
  center.rotation.set(.18,t*2.3,t*.8);
  wake.group.position.y=-.68;wake.group.scale.setScalar(.82);
  wake.paint({mode:'release',age:.45,heading:(q.heading??0)+PI,reach:2.05,fade:.85},t);
 }};
}
function flash(o){
 const group=new T.Group();group.name=o.id;
 const core=add(group,new T.IcosahedronGeometry(.72,1),glow('#fffef1',.93,true));
 const shell=add(group,new T.TorusGeometry(1,.073,7,19),glow('#e5362c',.75));
 const lamp=new T.PointLight('#fff2cf',110,24,2);group.add(lamp);
 return {group,tick(q,t){
  const fade=q.fade??1;core.material.opacity=fade;shell.material.opacity=.74*fade;
  core.rotation.y=t*9;shell.rotation.set(t*4.1,.6,t*3.3);lamp.intensity=110*fade;
 }};
}
function ground(o){
 const group=new T.Group();group.name=o.id;
 const skin=add(group,new T.CircleGeometry(.95,17),glow('#4e211a',.7));skin.rotation.x=-PI/2;
 const coals=[];
 for(let i=0;i<12;i++){
  const a=i*2.39996,r=(i+.8)/13*.94;
  const s=add(group,new T.PlaneGeometry(.035+(i%3)*.032,.2+(i%4)*.097),glow(i%3?'#ff7526':'#ffcb78',.8,true));
  s.rotation.set(-PI/2,0,a);s.position.set(sin(a)*r,.022+i*.001,cos(a)*r);
  coals.push(s);
 }
 return {group,tick(q,t){
  skin.material.opacity=(q.fade??1)*.58;
  coals.forEach((o,i)=>{o.material.opacity=(q.fade??1)*(.41+.25*sin(Math.floor(t*11)/11*9+i))});
 }};
}

export const emberPerformanceModels={
 'ember-cast-ribbons':ribbons,'ember-live-coal':coal,'ember-cast-light':flash,'ember-ground':ground
};

// Skeletal attachments follow the actual hands even when the player changes
// view, weapon, or jump pose. Each side has its own phase and local shutter.
export function emberCostume(){
 const rigs=new WeakMap();
 return (hero,cue,time)=>{
  const bones=hero.userData.bones;
  if(!bones)return 0;
  let rig=rigs.get(hero);
  if(!rig&&cue){
   const parts=[];
   function mount(host,role,side,xyz,count){
    if(!host)return;
    const f=flames(count);
    f.group.position.set(...xyz);host.add(f.group);
    parts.push({f,role,side});
   }
   for(const side of ['-','+']){
    mount(bones['hand'+side],'hand',side,[0,-.18,.07],3);
    mount(bones['forearm'+side],'forearm',side,[0,-.43,.07],3);
    mount(bones['upper'+side],'shoulder',side,[0,-.19,.07],2);

   }
   mount(hero.userData.sword,'blade','+',[0,.35,0],3);
   rig=parts;rigs.set(hero,rig);
  }
  let visible=0;
  for(const {f,role,side} of rig||[]){
   const active=cue?.side==='both'||cue?.side===side;
   const flicker=.5+.5*Math.sin(time*4.7+(side==='-'?1.7:0));
   const level=role==='hand'&&active?cue?.hand:role==='forearm'&&active?cue?.forearm:
    role==='shoulder'&&cue?.shoulders?Math.pow(flicker,2)*.57:role==='blade'?cue?.blade:0;
   f.group.visible=(level||0)>.025;
   if(!f.group.visible)continue;
   visible++;
   f.group.scale.setScalar(.64+level*.88);
   f.paint({mode:'bone',reach:.72+level*.92,age:.35,boneSign:role==='hand'||role==='forearm'?-1:1,fade:.37+level*.62},time);
  }
  return visible;
 };
}
