import * as T from 'three';

const {sin,cos,PI}=Math,TAU=PI*2;
const clamp=x=>Math.max(0,Math.min(1,x));
const originalSand=new T.Color('#d7c5a1'),originalLoam=new T.Color('#8d6849');
const sand=new T.Color('#f0d9a0'),loam=new T.Color('#b58a4c');
const random=i=>{const s=sin(i*127.1+41.17)*43758.5453;return s-Math.floor(s)};

function bands(group,count,steps=35,terrain=false){
 const n=count*steps*6,geometry=new T.BufferGeometry();
 const position=new T.BufferAttribute(new Float32Array(n*3),3).setUsage(T.DynamicDrawUsage);
 const uv=new T.BufferAttribute(new Float32Array(n*2),2);
 const color=new T.BufferAttribute(new Float32Array(n*3),3);
 const tint=new T.Color(),dune=new T.Color('#dcb673');
 let k=0;
 for(let i=0;i<count;i++)for(let s=0;s<steps;s++){
  const a=s/steps,b=(s+1)/steps;
  for(const [u,v] of [[a,0],[a,1],[b,0],[b,0],[a,1],[b,1]]){
   uv.setXY(k,u,v);
   if(terrain)tint.copy(i%2?originalSand:originalLoam).lerp(i%2?originalLoam:originalSand,.22+.25*random(i*50+s));
   else tint.copy(dune).lerp(i%3===0?loam:sand,.32+.18*random(i*50));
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
    ${terrain ? `
    float specks=grit(floor(vec2((p.x-wind)*232.,p.y*29.)));
    float strip=.78+.22*sin(p.x*135.+6.4*p.y+specks*1.2);
    float fade=smoothstep(0.,.12,p.y)*smoothstep(0.,.12,1.-p.y);
    float tip=smoothstep(0.,.065,p.x)*smoothstep(0.,.085,1.-p.x);
    if(opacity*fade*tip<.012)discard;
    gl_FragColor=vec4(c*(.81+.27*specks)*strip,opacity*fade*tip);
    ` : `
    vec2 flow=vec2(p.x-wind*.55,p.y);
    float streak=grit(floor(flow*vec2(19.,172.)));
    float grain=grit(floor(flow*vec2(123.,231.)));
    float edge=min(p.y,1.-p.y);
    float fade=smoothstep(.012,.17,edge+(streak-.46)*.075+(grain-.5)*.041);
    float tip=smoothstep(0.,.075,p.x)*smoothstep(0.,.11,1.-p.x);
    float veil=mix(.54,1.,smoothstep(.05,.31,edge));
    float alpha=opacity*fade*tip*veil;
    if(alpha<.018)discard;
    gl_FragColor=vec4(c*(.89+.12*streak+.15*grain),alpha);
    `}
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
 const m=o.palm?6:5,draw=bands(group,m,52);
 const mistMaterial=o.palm?null:new T.ShaderMaterial({
  transparent:true,depthWrite:false,side:T.DoubleSide,
  uniforms:{fade:{value:0},clock:{value:0}},
  vertexShader:`
   varying vec3 p,n,v;
   void main(){p=position;n=normalize(normalMatrix*normal);vec4 w=modelViewMatrix*vec4(position,1.);v=-w.xyz;gl_Position=projectionMatrix*w;}
  `,
  fragmentShader:`
   varying vec3 p,n,v;uniform float fade,clock;
   void main(){
    float middle=pow(abs(dot(normalize(n),normalize(v))),1.65);
    float lift=smoothstep(0.,.38,p.y+.5)*smoothstep(0.,.24,.5-p.y);
    float drift=.66+.34*sin(p.y*24.+atan(p.x,p.z)*3.-clock*2.8);
    gl_FragColor=vec4(.89,.70,.40,fade*middle*lift*drift*.20);
   }
  `
 });
 if(mistMaterial){
  const mist=new T.Mesh(new T.CylinderGeometry(5.5,.42,12.8,30,10,true),mistMaterial);
  mist.position.set(1.07,6.45,-.46);mist.renderOrder=6;group.add(mist);
 }
 const dust=o.palm?null:bands(group,5,32);
 const leaves=o.palm?[]:Array.from({length:16},(_,i)=>{
  const mesh=new T.Mesh(new T.PlaneGeometry(.21+random(i)*.22,.095+random(i+4)*.14),
   new T.MeshBasicMaterial({color:i%3?'#bda665':'#778649',side:T.DoubleSide,transparent:true,depthWrite:false}));
  mesh.renderOrder=8;group.add(mesh);return mesh;
 });
 return {group,tick(o,t){
  const age=o.age||0,fade=o.fade??1;
  draw((i,u,v)=>{
   const layer=i/(m-1),speed=o.palm?4:2.45+i*.47;
   const tier=clamp(layer+(u-.48)*(o.palm?.17:.36));
   const angle=t*speed+i*2.86+u*TAU*(o.palm?.91:1.13);
   const y=.12+tier*(o.palm?10:12.6);
   const r=(.42+5.8*tier**1.16)*(.92+.10*sin(angle*2-i))+v*.12;
   const bias=o.palm?0:tier*2.5;
   const width=(o.palm?.54:1.48)*sin(PI*u)**.53;
   return [cos(angle)*r+bias*clamp(age*3),Math.max(.03,y+v*width),sin(angle)*r-.54*bias];
  },t,fade);
  if(mistMaterial){mistMaterial.uniforms.fade.value=fade;mistMaterial.uniforms.clock.value=t}
  dust?.((i,u,v)=>{
   const a=t*2.8+i*1.68+u*4.7,r=.75+u*3.6+v*.51;
   return [cos(a)*r,.11+u*.49+v*.18,sin(a)*r];
  },t,fade*.54);
  for(let i=0;i<leaves.length;i++){
   const l=leaves[i],u=(age*.47+random(i+64))%1,a=t*(2.8+i*.043)+i*2.03,r=.29+4.5*u;
   l.position.set(cos(a)*r+u*1.9,.1+8.8*u*u,sin(a)*r);
   l.rotation.set(t*4+i,a,t*2-i);
   l.material.opacity=fade*clamp(u*10)*clamp((1-u)*4)*.75;
  }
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
   const crest=sin(PI*u),offset=(i-3)*.45;
   const width=(.55+1.36*crest)*(1-i*.046);
   const fold=.14*sin(t*2.65+u*6.5+i*.83);
   return [offset+v*width+.33*sin(u*PI*1.28+i*.4),.06+crest*(.95-i*.08)+fold,2.15-u*6.55+i*.12];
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
 const sheet=bands(group,2,49),exhaust=bands(group,6,32);
 return {group,tick(o,t){
  const rise=clamp((o.age-.20)*11),fade=o.fade??1;
  sheet((i,u,v)=>{
   const h=u**.82,tilt=.35*sin(h*3.1),width=(1-h)**.67*(i===0?1.97:1.39);
   return [v*width+tilt,15*h*rise,(i-.5)*.2+h*h*3.45+v*.21];
  },t,fade);
  exhaust((i,u,v)=>{
   const h=(.96-i*.132)*rise,spread=.23+.48*u;
   return [Math.sin(i*2.3+t*2.15+u*2.7)*spread+v*.28,
    Math.max(.08,14.25*h-u*u*(1.6+i*.52)),
    h*h*3.44-u*(2.2+i*.47)];
  },t,fade*.75);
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
