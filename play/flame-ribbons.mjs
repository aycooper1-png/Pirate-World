import * as T from 'three';
import {REAL} from '../realism.js';

const {sin,cos,PI}=Math,TAU=PI*2;
const clamp=x=>Math.max(0,Math.min(1,x));
const fragments=`
 varying vec2 flameUV;
 varying float flameSeed;
 uniform float clock,fade,softEdge,paleness,dark,pull;
 float random2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453123);}
 float noise2(vec2 p){
  vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);
  return mix(mix(random2(i),random2(i+vec2(1,0)),f.x),
   mix(random2(i+vec2(0,1)),random2(i+vec2(1,1)),f.x),f.y);
 }
 void main(){
  float h=flameUV.y,x=flameUV.x*2.0-1.0;
  float t=floor(clock*12.0)/12.0*(1.0-2.0*pull);
  vec2 p=vec2(x*2.2+flameSeed*9.0,h*3.0-t*4.4);
  float bend=(noise2(vec2(flameSeed*3.0,h*3.0-t*3.0))-.5)*1.37*h*h;
  float belly=.64+.30*sin(h*3.141593)-.83*pow(h,1.55);
  float tear=noise2(p)*.42+noise2(p*2.51+vec2(4.2,-t*.9))*.23;
  float field=(belly-abs(x-bend))*1.13+.39-tear;
  float ember=pow(max(0.0,noise2(p*vec2(1.4,2.8))-.67)*2.97,1.7);
  field+=ember*smoothstep(.49,1.0,h)*.50;
  float a=softEdge>0.0?smoothstep(.25-softEdge,.25+softEdge,field):step(.25,field);
  a*=fade*smoothstep(0.0,.09,h)*(1.0-smoothstep(.87,1.0,h));
  if(a<.014)discard;
  float mid=softEdge>0.0?smoothstep(.50-softEdge,.50+softEdge,field):step(.50,field);
  float hot=softEdge>0.0?smoothstep(.75-softEdge,.75+softEdge,field):step(.75,field);
  vec3 fire=mix(vec3(.62,.025,.03),vec3(1.0,.265,.025),mid);
  fire=mix(fire,vec3(1.0,.87,.43),hot);
  fire=mix(fire,vec3(1.,.69,.205),paleness*.50);
  if(dark>.5){// the same tongues in black: a thin violet edge, a pitch black body, a few cold streaks that run along it
   float body=smoothstep(.29,.29+max(softEdge*2.0,.07),field);
   float vein=smoothstep(.70,.80,noise2(vec2(x*5.0+flameSeed*21.0,h*2.3-t*3.1)))*smoothstep(.42,.60,field);
   fire=mix(vec3(.115,.085,.23),vec3(.0035,.003,.009),body);
   fire=mix(fire,vec3(.20,.19,.33),vein*.62);
   a=min(1.0,a*1.25);
  }
  gl_FragColor=vec4(fire,a);
  #include <colorspace_fragment>
 }`;
const vertex=`
 attribute vec3 tangent;
 attribute float ribbonWidth,seed;
 varying vec2 flameUV;
 varying float flameSeed;
 void main(){
  vec4 eye=modelViewMatrix*vec4(position,1.0);
  vec3 axis=normalize(mat3(modelViewMatrix)*tangent);
  vec3 sight=normalize(-eye.xyz);
  vec3 side=cross(axis,sight);
  float m=length(side);
  side=m>0.015?side/m:vec3(1,0,0);
  float s=length(modelViewMatrix[0].xyz);
  eye.xyz+=side*(uv.x*2.0-1.0)*ribbonWidth*s;
  flameUV=uv;flameSeed=seed;
  gl_Position=projectionMatrix*eye;
 }`;

export function flameRibbons(count,dark=false){
 const steps=17,n=count*steps*6,group=new T.Group(),geometry=new T.BufferGeometry();
 const pos=new T.BufferAttribute(new Float32Array(n*3),3).setUsage(T.DynamicDrawUsage);
 const tan=new T.BufferAttribute(new Float32Array(n*3),3).setUsage(T.DynamicDrawUsage);
 const width=new T.BufferAttribute(new Float32Array(n),1).setUsage(T.DynamicDrawUsage);
 const uv=new T.BufferAttribute(new Float32Array(n*2),2),seed=new T.BufferAttribute(new Float32Array(n),1);
 let k=0;
 for(let i=0;i<count;i++)for(let j=0;j<steps;j++){
  const u=j/steps,v=(j+1)/steps;
  for(const [s,h] of [[0,u],[1,u],[0,v],[0,v],[1,u],[1,v]]){uv.setXY(k,s,h);seed.setX(k++,Math.abs(sin(8.59*i+.62)));}
 }
 geometry.setAttribute('position',pos);geometry.setAttribute('tangent',tan);geometry.setAttribute('ribbonWidth',width);
 geometry.setAttribute('uv',uv);geometry.setAttribute('seed',seed);
 const material=new T.ShaderMaterial({
  transparent:true,depthWrite:false,side:T.DoubleSide,
  uniforms:{clock:{value:0},fade:{value:1},softEdge:{value:REAL?.060:0},paleness:{value:0},dark:{value:dark?1:0},pull:{value:0}},
  vertexShader:vertex,fragmentShader:fragments
 });
 const mesh=new T.Mesh(geometry,material);
 mesh.renderOrder=8;mesh.frustumCulled=false;group.add(mesh);
 function paint(q,time){
  const {mode}=q,t=Math.floor(time*12)/12,age=q.age||0,a=q.heading||0,reach=q.reach||1;
  const front=mode==='front',bank=mode==='bank',bed=mode==='bed',feed=mode==='feed',
   spark=mode==='spark',dash=mode==='dash',bone=mode==='bone',blade=mode==='blade',tail=mode==='tail';
  const source=q.source||null;
  function line(i,u){
   const salt=i*2.39996,phase=salt+t*4.2,spine=sin(u*PI),twist=phase+u*4.9;
   if(front||bank||bed||spark){
    const sector=i*TAU/count+a,ageR=bed?(.28+.72*((i*7)%count)/count):1;
    const r=reach*ageR + u*(front?1.6:bank?.85:.93)+.17*sin(phase);
    const lean=sector+sin(twist)*u*u*(bed?.38:.23);
    const h=(front?4.9:bank?1.50:bed?.98:2.26)*(.63+.39*sin(salt)**2)*u;
    return [sin(lean)*r,h+.14,cos(lean)*r,front?1.53:bed?.93:bank?.65:.68];
   }
   if(feed){
    const p=source||[.39,reach,0];
    const r=(.29+1.16*spine)*(i%2===0?1.17:.68);
    const angle=phase+u*(5.1+i*2.4);
    return [p[0]*u+sin(angle)*r,p[1]*u,p[2]*u+cos(angle)*r,.53+(.31*sin(salt)**2)];
   }
   if(blade)return [sin(twist)*u*.65,cos(twist)*u*.34, .22+u*reach,.29+.22*sin(salt)**2];
   if(bone){
    const lift=(q.boneSign||1)*reach*u*(.73+.22*sin(salt));
    return [sin(twist)*(.19+.48*u),lift,cos(twist)*(.12+.4*u),.38+.14*sin(salt)**2];
   }
   const aim=a+(dash||tail?PI:(i-(count-1)*.5)*.46),len=reach*u*(.63+.27*sin(salt)**2);
   const sway=sin(twist)*(.26+.71*u);
   const h=(dash||tail?.82:1.78)*spine+.28*len+.22*sin(twist);
   return [sin(aim)*len+cos(aim)*sway,h,-cos(aim)*len+sin(aim)*sway, (dash?1.29:tail?1.03:.82)+.25*sin(salt)**2];
  }
  let k=0;
  // One direction per point, shared by the pieces on both sides of it: else a bent tongue gets teeth like a comb.
  for(let i=0;i<count;i++){
   const at=[];for(let j=0;j<=steps;j++)at.push(line(i,j/steps));
   const way=at.map((_,j)=>{const A=at[Math.max(0,j-1)],B=at[Math.min(steps,j+1)],dx=B[0]-A[0],dy=B[1]-A[1],dz=B[2]-A[2],l=Math.hypot(dx,dy,dz)||1;return [dx/l,dy/l,dz/l]});
   for(let j=0;j<steps;j++)for(const h of [j,j,j+1,j+1,j,j+1]){const p=at[h],d=way[h];pos.setXYZ(k,p[0],p[1],p[2]);tan.setXYZ(k,d[0],d[1],d[2]);width.setX(k++,p[3]);}
  }
  pos.needsUpdate=tan.needsUpdate=width.needsUpdate=true;
  material.uniforms.clock.value=time+age*.53;material.uniforms.pull.value=q.pull?1:0;
  material.uniforms.fade.value=clamp(q.fade??1);
  material.uniforms.paleness.value=bed?.62:q.pale||0;
 }
 return {group,paint};
}
