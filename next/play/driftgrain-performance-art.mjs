import * as T from 'three';

const {sin,cos,sqrt,PI}=Math,TAU=PI*2;
const clamp=x=>Math.max(0,Math.min(1,x));
const sand=new T.Color('#d7c5a1'),loam=new T.Color('#8d6849');
const random=i=>{const s=sin(i*127.1+41.17)*43758.5453;return s-Math.floor(s)};

function bands(group,count,steps=35,terrain=false){
 const n=count*steps*6,geometry=new T.BufferGeometry();
 const position=new T.BufferAttribute(new Float32Array(n*3),3).setUsage(T.DynamicDrawUsage);
 const uv=new T.BufferAttribute(new Float32Array(n*2),2);
 const color=new T.BufferAttribute(new Float32Array(n*3),3);
 const tint=new T.Color();
 let k=0;
 for(let i=0;i<count;i++)for(let s=0;s<steps;s++){
  const a=s/steps,b=(s+1)/steps;
  for(const [u,v] of [[a,0],[a,1],[b,0],[b,0],[a,1],[b,1]]){
   uv.setXY(k,u,v);
   tint.copy(i%2?sand:loam).lerp(i%2?loam:sand,.22+.25*random(i*50+s));
   color.setXYZ(k++,tint.r,tint.g,tint.b);
  }
 }
 geometry.setAttribute('position',position);geometry.setAttribute('uv',uv);geometry.setAttribute('tone',color);
 const material=new T.ShaderMaterial({
  transparent:true,depthWrite:false,side:T.DoubleSide,polygonOffset:terrain,polygonOffsetFactor:-1,
  uniforms:{opacity:{value:1},wind:{value:0}},
  vertexShader:`
   attribute vec3 tone;
   varying vec2 p; varying vec3 c;
   void main(){p=uv;c=tone;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,
  fragmentShader:`
   varying vec2 p; varying vec3 c;
   uniform float opacity,wind;
   float grit(vec2 v){return fract(sin(dot(v,vec2(12.93,81.72)))*43758.5453);}
   void main(){
    float specks=grit(floor(vec2((p.x-wind)*232.,p.y*29.)));
    float strip=.78+.22*sin(p.x*135.+6.4*p.y+specks*1.2);
    float fade=smoothstep(0.,.12,p.y)*smoothstep(0.,.12,1.-p.y);
    float tip=smoothstep(0.,.065,p.x)*smoothstep(0.,.085,1.-p.x);
    if(opacity*fade*tip<.012)discard;
    gl_FragColor=vec4(c*(.81+.27*specks)*strip,opacity*fade*tip);
    #include <colorspace_fragment>
   }
  `
 });
 const mesh=new T.Mesh(geometry,material);
 mesh.frustumCulled=false;mesh.renderOrder=terrain?4:8;
 group.add(mesh);
 return (fn,t,opacity)=>{
  let k=0;
  for(let i=0;i<count;i++)for(let s=0;s<steps;s++){
   const a=s/steps,b=(s+1)/steps;
   const A=fn(i,a,-1),B=fn(i,a,1),C=fn(i,b,-1),D=fn(i,b,1);
   for(const p of [A,B,C,C,B,D])position.setXYZ(k++,...p);
  }
  position.needsUpdate=true;
  material.uniforms.opacity.value=opacity;
  material.uniforms.wind.value=t*.18;
 };
}
function funnel(o){
 const group=new T.Group();group.name=o.id;
 const m=o.palm?6:11,draw=bands(group,m,42);
 return {group,tick(o,t){
  const a=o.age||0;
  draw((i,u,v)=>{
   const tier=i/(m-1),angle=t*(o.palm?4:3.4)+i*1.54+u*TAU*.93;
   const y=.53+tier*(o.palm?9:12)+u*(o.palm?1.3:2.7);
   const r=(.58+6.0*tier**1.18)*(.88+.12*sin(angle*2-i)) + v*.10;
   const bias=o.palm?0:tier*2.55;
   const width=(o.palm?.48:.89)*sin(PI*u)**.67;
   return [cos(angle)*r+bias*clamp(a*3),y+v*width,sin(angle)*r-.6*bias];
  },t,o.fade??1);
 }};
}
function stream(o){
 const group=new T.Group();group.name=o.id;
 const n=o.orbit?9:7,draw=bands(group,n,38);
 return {group,tick(o,t){
  draw((i,u,v)=>{
   if(o.orbit){
    const a=t*(1.45+i*.07)+i*1.93+u*TAU*.72;
    const r=1.01+.31*sin(i*.81)+.22*sin(a*2.25+i);
    const y=.68+i*.49+u*.85+v*.31*sin(PI*u);
    return [sin(a)*r,y,cos(a)*r];
   }
   const a=i*.86+t*3.36+u*5.9,r=.55+sin(PI*u)*.92;
   const fold=cos(a)*r*.42;
   const width=.23+sin(PI*u)*.42;
   return [sin(a)*r+v*width,.17+sin(PI*u)*(.61+i*.47)+fold,2.0-u*6.3+cos(a)*r*.42];
  },t,o.fade??1);
 }};
}
function lip(o){
 const group=new T.Group();group.name=o.id;
 const draw=bands(group,4,29);
 return {group,tick(o,t){
  draw((i,u,v)=>{
   const a=i*1.5+u*TAU*.74+t*5.2,rad=.45+i*.085+u*.21+v*.075;
   return [sin(a)*rad,cos(a)*rad,(i-2)*.145-.43*u*u+v*.055];
  },t,o.fade??1);
 }};
}
function knife(o){
 const group=new T.Group();group.name=o.id;
 const draw=bands(group,6,35);
 return {group,tick(o,t){
  const peak=14.5, form=clamp((o.age-.20)*11);
  draw((i,u,v)=>{
   const t=u**.82,tilt=.37*sin(i*1.36+t*2.4);
   const height=(peak-i*1.12)*t*form;
   const taper=(1-t)**.73*(.24+.76*sin(PI*u*.92));
   const x=(i-2.5)*.15*(1-t)+tilt*t+v*taper*(i>1?.62:.45);
   const z=-i*.35 + t*t*2.62+sin(t*6+i*.73)*.28+v*(1-t)*.21;
   return [x,height,z];
  },t,o.fade??1);
 }};
}
function scar(o){
 const group=new T.Group();group.name=o.id;
 const draw=bands(group,3,19,true);
 return {group,tick(o,t,y,sample){
  const heading=o.heading, along=[sin(heading),-cos(heading)],cross=[cos(heading),sin(heading)];
  draw((i,u,v)=>{
   const s=(u-.5)*5.9, w=(i-1)*.41 + v*.32*sin(PI*u);
   const x=along[0]*s+cross[0]*w,z=along[1]*s+cross[1]*w;
   const dy=sample(o.x+x,o.z+z)-y;
   return [x,dy+(.045+i*.016),z];
  },0, (o.fade??1)*.77);
 }};
}
function field(o){
 const group=new T.Group();group.name=o.id;
 const rings=bands(group,13,53,true);
 const forks=bands(group,12,20,true);
 const N=40,mats=new T.MeshBasicMaterial({
  transparent:true,opacity:0,depthWrite:false,side:T.DoubleSide,color:'#986e48',
  polygonOffset:true,polygonOffsetFactor:-1
 });
 const skin=new T.BufferGeometry(),pos=new T.BufferAttribute(new Float32Array(N*4*9),3).setUsage(T.DynamicDrawUsage);
 skin.setAttribute('position',pos);
 const ground=new T.Mesh(skin,mats);ground.renderOrder=3;ground.frustumCulled=false;group.add(ground);
 return {group,tick(o,t,y,sample){
  const r=o.ring*o.spread,opacity=o.fade??1;
  const d=(a,d,h)=>{
   const x=sin(a)*d,z=cos(a)*d;
   return [x,sample(o.x+x,o.z+z)-y+h,z];
  };
  let k=0;
  for(let i=0;i<N;i++)for(let j=0;j<2;j++){
   const a=i/N*TAU,b=(i+1)/N*TAU,s=r*j*.5,e=r*(j+1)*.5;
   const A=d(a,s,.04),B=d(b,s,.04),C=d(a,e,.04),D=d(b,e,.04);
   for(const p of [A,B,C,C,B,D])pos.setXYZ(k++,...p);
  }
  pos.needsUpdate=true;mats.opacity=opacity*.59;
  forks((i,u,v)=>{
   const arc=i*TAU/12+sin(u*11+i)*.045+(i%3===0?sin(u*3)*.08:0);
   return d(arc+v*.009,r*(.13+u*(.82+.06*sin(i))),.08);
  },0,opacity*.85);
  rings((i,u,v)=>{
   const a=o.heading+i*2.4+u*TAU*.94-t*(i%3===0?.8:.42);
   const q=r*(.16+i*.066+v*(i%3===0?.03:.012)+sin(a*3+i)*.025);
   return d(a,q,.105+i*.009);
  },t,opacity*.82);
 }};
}
export const driftgrainPerformanceModels={
 'sand-funnel':funnel,'sand-stream':stream,'sand-lip':lip,'sand-knife':knife,'sand-scar':scar,'sand-field':field
};
