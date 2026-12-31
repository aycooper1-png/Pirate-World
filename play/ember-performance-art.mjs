import * as T from 'three';
import {flameRibbons as flames} from './flame-ribbons.mjs';

const {sin,cos,PI}=Math,TAU=PI*2;
const palette=['#a82224','#fb5a21','#fff2a6'].map(c=>new T.Color(c));
const glow=(color,opacity=1,add=false)=>new T.MeshBasicMaterial({
 color,opacity,transparent:true,depthWrite:false,side:T.DoubleSide,toneMapped:false,
 blending:add?T.AdditiveBlending:T.NormalBlending
});
function add(group,geo,mat){
 const mesh=new T.Mesh(geo,mat);group.add(mesh);return mesh;
}

function ribbons(o){
 const count=o.count||(o.mode==='front'?30:o.mode==='bed'?38:o.mode==='bank'?20:o.mode==='feed'?3:o.mode==='dash'?5:o.mode==='tail'?3:5);
 const f=flames(count,o.dark);f.group.name=o.id;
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
 uniform float time,hot,dark;
 void main(){
  vec3 q=p+vec3(time*.16,-time*.13,time*.08);
  float fold=abs(sin(q.x*12.7+sin(q.z*7.6)*3.1)*cos(q.y*11.7+q.x*5.6));
  float crack=1.-smoothstep(.018,.185,fold);
  float crust=smoothstep(.30,.79,abs(sin(q.z*8.+q.x*13.)*sin(q.y*8.2-q.x*4.1)));
  float rim=pow(1.-abs(n.z),3.6);
  vec3 ink=mix(vec3(.19,.018,.029),vec3(.46,.046,.055),crust);
  ink=mix(ink,vec3(1.,.15,.031),clamp(rim*.72+crack*.62,0.,1.));
  ink=mix(ink,vec3(1.,.82,.41),clamp(hot*crack*.81+rim*.18,0.,1.));
  if(dark>.5){ink=mix(vec3(.004,.003,.010),vec3(.10,.075,.24),clamp(rim*.8+crack*.34,0.,1.));ink=mix(ink,vec3(.55,.52,.80),clamp(rim*.30*hot+crack*.10,0.,1.));}
  gl_FragColor=vec4(ink,1.);
 }`;
const coalMaterial=dark=>new T.ShaderMaterial({uniforms:{time:{value:0},hot:{value:1},dark:{value:dark?1:0}},vertexShader:coalVert,fragmentShader:coalFrag});
function coal(o){
 const group=new T.Group();group.name=o.id;
 const mat=coalMaterial(o.dark);
 const center=add(group,new T.IcosahedronGeometry(1,3),mat);
 const wake=flames(3,o.dark);group.add(wake.group);
 return {group,tick(q,t){
  mat.uniforms.time.value=t;mat.uniforms.hot.value=q.hot??1;
  center.rotation.set(.18,t*2.3,t*.8);
  wake.group.position.y=-.68;wake.group.scale.setScalar(.82);
  wake.paint({mode:'tail',age:.45,heading:q.heading??0,reach:3.4,fade:.93},t);
 }};
}
function flash(o){
 const group=new T.Group();group.name=o.id;
 const core=add(group,new T.IcosahedronGeometry(.72,1),glow(o.dark?'#d9d4ff':'#fffef1',o.dark?.6:.93,true));
 const shell=add(group,new T.TorusGeometry(1,.073,7,19),glow(o.dark?'#5a4fc0':'#e5362c',.75));
 const lamp=new T.PointLight('#fff2cf',110,24,2);group.add(lamp);
 return {group,tick(q,t){
  const fade=q.fade??1;core.material.opacity=fade;shell.material.opacity=.74*fade;
  core.rotation.y=t*9;shell.rotation.set(t*4.1,.6,t*3.3);lamp.intensity=o.dark?0:110*fade;
 }};
}
function ground(o){
 const group=new T.Group();group.name=o.id;
 const skin=add(group,new T.CircleGeometry(.95,17),glow(o.dark?'#07060f':'#4e211a',.7));skin.rotation.x=-PI/2;
 const coals=[];
 for(let i=0;i<12;i++){
  const a=i*2.39996,r=(i+.8)/13*.94;
  const s=add(group,new T.PlaneGeometry(.035+(i%3)*.032,.2+(i%4)*.097),glow(o.dark?(i%3?'#4b42a0':'#a9a4d6'):i%3?'#ff7526':'#ffcb78',.8,true));
  s.rotation.set(-PI/2,0,a);s.position.set(sin(a)*r,.022+i*.001,cos(a)*r);
  coals.push(s);
 }
 return {group,tick(q,t){
  skin.material.opacity=(q.fade??1)*.58;
  coals.forEach((o,i)=>{o.material.opacity=(q.fade??1)*(.41+.25*sin(Math.floor(t*11)/11*9+i))});
 }};
}

// Pale crescents that circle inwards, as if light itself were drawn in.
function streaks(o){
 const group=new T.Group(),arcs=[];group.name=o.id;
 for(let i=0;i<9;i++){const len=.5+(i*37%10)/10*1.1,geo=new T.RingGeometry(.965,1,26,1,0,len),p=geo.attributes.position;for(let k=0;k<p.count;k++){const u=(k%27)/26,w=Math.sin(u*PI),x=p.getX(k),y=p.getY(k),l=Math.hypot(x,y),r=l<.98?1-.035*w:1;p.setXY(k,x/l*r,y/l*r)}
  const m=add(group,geo,glow(i%3?'#cfcbe6':'#ffffff',.9));m.renderOrder=9;m.rotation.x=-PI/2;arcs.push(m)}
 return {group,tick(q,t){const R=q.reach||6,f=q.fade??1;arcs.forEach((m,i)=>{const u=((t*.85+i*.37)%1),s=R*(1.05-.95*u*u);m.scale.setScalar(s);m.rotation.z=-(i*2.4+t*(1.6+2.6*u));m.position.y=.25+(q.rise||0)*(i%4)/3*(1-.5*u);m.material.opacity=f*sin(u*PI)*.85})}};
}
export const emberPerformanceModels={'dusk-streaks':streaks,
 'ember-cast-ribbons':ribbons,'ember-live-coal':coal,'ember-cast-light':flash,'ember-ground':ground
};

// Skeletal attachments follow the actual hands even when the player changes
// view, weapon, or jump pose. Each side has its own phase and local shutter.
export function emberCostume(dark=false){
 const rigs=new WeakMap(),weapons=new WeakMap();
 const anchor=new T.Vector3(),hand=new T.Vector3();
 const coalGeometry=new T.IcosahedronGeometry(1,1);
 coalGeometry.userData.keep=true;
 function attach(host,count,xyz){
  const f=flames(count,dark);f.group.position.set(...xyz);host.add(f.group);
  return f;
 }
 function darkCoal(host,xyz,dimensions){
  const m=add(host,coalGeometry,coalMaterial(dark));
  m.position.set(...xyz);m.scale.set(...dimensions);m.visible=false;return m;
 }
 function warmCoal(m,time,heat){
  m.visible=heat>.06;
  if(m.visible){m.material.uniforms.time.value=time;m.material.uniforms.hot.value=Math.min(1,heat+.34)}
 }
 function swordFlame(weapon,cue,t){
  if(!weapon)return 0;
  let fx=weapons.get(weapon);
  if(cue?.blade&&!fx){
   fx={coal:darkCoal(weapon,[0,.03,2.08],[.24,.18,2.0]),flames:attach(weapon,3,[0,.04,.25])};
   weapons.set(weapon,fx);
  }
  if(!fx)return 0;
  const heat=weapon.visible?(cue?.blade||0):0;
  warmCoal(fx.coal,t,heat);
  fx.flames.group.visible=heat>.05;
  if(heat>.05)fx.flames.paint({mode:'blade',reach:2.52+heat*2.22,fade:.65+.29*heat,pale:.33+heat*.39},t);
  return heat>.05?1:0;
 }
 const dress=(hero,cue,time)=>{
  const bones=hero.userData.bones;if(!bones)return {parts:0,source:null};
  let rig=rigs.get(hero);
  if(!rig&&cue){
   rig=[];
   for(const side of ['-','+']){
    if(bones['hand'+side]){
     const host=bones['hand'+side];
     rig.push({f:attach(host,3,[0,-.21,.08]),coal:darkCoal(host,[0,-.11,.04],[.22,.30,.23]),role:'hand',side});
    }
    if(bones['forearm'+side])rig.push({f:attach(bones['forearm'+side],2,[0,-.48,.08]),role:'forearm',side});
    if(bones['upper'+side])rig.push({f:attach(bones['upper'+side],2,[0,-.20,.11]),role:'shoulder',side});
   }
   rigs.set(hero,rig);
  }
  let parts=0;
  for(const {f,coal,role,side} of rig||[]){
   const active=cue?.side==='both'||cue?.side===side;
   const stagger=.5+.5*sin(time*4.2+(side==='-'?2.13:0));
   const level=role==='hand'&&active?cue?.hand:role==='forearm'&&active?cue?.forearm:
    role==='shoulder'&&cue?.shoulders?Math.min(1,stagger**1.5*.42+cue.rush*.63):0;
   const heat=level||0;
   if(coal)warmCoal(coal,time,cue?.shoulders?heat:0);
   f.group.visible=heat>.03;
   if(!f.group.visible)continue;
   parts++;
   f.group.scale.setScalar(.66+heat*.61);
   f.paint({mode:'bone',reach:.52+heat*1.44+(cue?.rush||0)*1.45,age:.30,boneSign:role==='hand'||role==='forearm'?-1:1,
    fade:.50+heat*.47,pale:cue?.shoulders?.34:0},time);
  }
  let source=null;
  if(cue?.visualMode==='overhead'&&bones['hand+']){
   bones['hand+'].getWorldPosition(hand);hero.getWorldPosition(anchor);
   source={x:hand.x,y:hand.y,z:hand.z,raise:hand.y-anchor.y};
  }
  return {parts,source};
 };
 dress.blades=(parts,cue,time)=>parts.reduce((count,weapon)=>count+swordFlame(weapon,cue,time),0);
 return dress;
}
