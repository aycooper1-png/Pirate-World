// 055 · What powers look like in the air and on the ground: balls of fire, lightning, ice, sand. Each kind is built once and moved every frame.
import * as T from 'three';
import {REAL} from '../realism.js';
import {secondaryModels} from './second-art.mjs';
import {highreachEffectModels} from './highreach-effects.mjs';
import {tackskinEffectModels} from './tackskin-effects.mjs';
import {duskpoolEffectModels} from './duskpool-effects.mjs';
import {lanternstagEffectModels} from './lanternstag-effects.mjs';
import {eightwakeEffectModels} from './eightwake-effects.mjs';
import {rimewardPerformanceModels} from './rimeward-performance-art.mjs';
import {fourModels} from './four-art.mjs';
import {smokeArt} from './smoke-art.mjs';
import {focusModels} from './focus-art.mjs';
import {daylaceModels} from './daylace-art.mjs';
import {emberPerformanceModels} from './ember-performance-art.mjs';
import {driftgrainPerformanceModels} from './driftgrain-performance-art.mjs';
import {copperPerformanceModels} from './copper-performance-art.mjs';
const {sin,cos,PI,max,min,abs}=Math,noInk={blending:T.CustomBlending,blendEquation:T.AddEquation,blendSrc:T.SrcAlphaFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneMinusSrcAlphaFactor};
const add=(color,opacity=1)=>new T.MeshBasicMaterial({color,transparent:true,opacity,depthWrite:false,...noInk,blendDst:T.OneFactor,fog:false,side:T.DoubleSide}),
 flat=(color,opacity=1)=>new T.MeshBasicMaterial({color,transparent:opacity<1,opacity,fog:true,side:T.DoubleSide}),lit=(color,opacity=1)=>new T.MeshLambertMaterial({color,transparent:opacity<1,opacity,flatShading:true,side:T.DoubleSide});
const rnd=(i,k=1)=>abs(sin(i*127.1+k*311.7)*43758.5453)%1;
const tongue=(w,h)=>{const s=new T.Shape();s.moveTo(-w,0);s.quadraticCurveTo(-w*1.1,h*.45,-w*.15,h);s.quadraticCurveTo(w*.35,h*.6,w,0);return new T.ShapeGeometry(s,5)};
// Living matter: rolling noise in space, coloured from a white heart to a dark edge.
const real=REAL;
const noise=`float h3(vec3 p){p=fract(p*.3183+vec3(.1,.17,.13));p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){return .55*n3(p)+.29*n3(p*2.1+3.)+.16*n3(p*4.3+7.);}
vec3 ramp(float h,vec3 a,vec3 b,vec3 c,vec3 d){return h<.33?mix(a,b,h*3.):h<.66?mix(b,c,(h-.33)*3.):mix(c,d,min(1.,(h-.66)*3.));}`;
const heat=['#b81e08','#ff6a14','#ffc23a','#fff7cf'],rgb=c=>new T.Color().setStyle(c,T.LinearSRGBColorSpace);
const living=(vertex,fragment,colors=heat,extra={})=>new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,...noInk,blendDst:T.OneMinusSrcAlphaFactor,
 uniforms:{t:{value:0},fade:{value:1},real:{value:real?1:0},A:{value:rgb(colors[0])},B:{value:rgb(colors[1])},C:{value:rgb(colors[2])},D:{value:rgb(colors[3])},...extra},
 vertexShader:'uniform float t;varying vec3 vp,vn,vv;varying vec2 vu;varying float vs;'+noise+'void main(){vec3 p=position;vu=uv;vec4 o=modelMatrix*vec4(0.,0.,0.,1.);vs=fract(o.x*.13+o.z*.29)*9.;'+vertex+'vp=p;vec4 w=modelViewMatrix*vec4(p,1.);vn=normalMatrix*normal;vv=-w.xyz;gl_Position=projectionMatrix*w;}',
 fragmentShader:'uniform float t,fade,real;uniform vec3 A,B,C,D;varying vec3 vp,vn,vv;varying vec2 vu;varying float vs;'+noise+'void main(){float a=1.;vec3 c;'+fragment+'if(a*fade<.02)discard;if(real>.5)c=pow(c,vec3(2.2));gl_FragColor=vec4(c,a*fade);}'});
const ballGeo=new T.IcosahedronGeometry(1,5);ballGeo.userData.keep=true;
const flameGeo=new T.PlaneGeometry(1,1,1,6);flameGeo.translate(0,.5,0);flameGeo.userData.keep=true;
const flameMat=(colors)=>living('p.x+=sin(p.y*4.-t*7.+vs*5.)*.13*p.y;',`vec2 q=vec2(vu.x*2.-1.,vu.y);float n=fbm(vec3(q.x*1.7+vs*3.,q.y*2.3-t*2.6,vs+t*.4));float w=(1.-q.y)*(.55+.45*smoothstep(0.,.2,q.y));float h=w*1.25-abs(q.x)*.85+(n-.52)*1.05-.12*q.y;a=smoothstep(.02,.2,h);c=ramp(clamp(h*1.25,0.,1.),A,B,C,D);`,colors);
const makers={
 ...secondaryModels,
 ...eightwakeEffectModels,
 ...lanternstagEffectModels,
 ...highreachEffectModels,
 ...tackskinEffectModels,
 ...duskpoolEffectModels,
 ...daylaceModels,
 ...rimewardPerformanceModels,
 ...fourModels,smoke:smokeArt,
 ...focusModels,
 ...emberPerformanceModels,
 ...driftgrainPerformanceModels,
 ...copperPerformanceModels,
 // a ball with a white heart, a coloured skin and licking tongues; `sp-fire`
 'sp-fire'(o){
  const g=new T.Group(),lick='float n=fbm(p*1.7+vec3(vs,-t*2.4,t*.7));p*=1.+(n-.45)*.55;p.y+=max(0.,p.y)*(n*.75);',
   shell=living(lick,`float f=abs(dot(normalize(vn),normalize(vv)));float n=fbm(vp*2.3+vec3(vs,-t*3.,t));float h=f*.72+(n-.5)*1.15-.05;a=smoothstep(.04,.3,h);c=ramp(clamp(h*.95,0.,1.),A,B,C,D);`),
   core=living(lick,`float f=abs(dot(normalize(vn),normalize(vv)));float n=fbm(vp*3.1+vec3(-t*1.3,-t*2.,vs));float h=f*.85+(n-.5)*.7+.12;a=smoothstep(.1,.45,h);c=ramp(clamp(h*1.08,0.,1.),B,C,C,D);`);
  const a=new T.Mesh(ballGeo,shell),b=new T.Mesh(ballGeo,core);a.scale.setScalar(1.12);b.scale.setScalar(.8);a.renderOrder=3;b.renderOrder=4;g.add(a,b);
  return {group:g,tick(o,t){shell.uniforms.t.value=core.uniforms.t.value=t;shell.uniforms.fade.value=core.uniforms.fade.value=o.fade??1}}
 },
 // a rolling cloud: ink, darkness, dust. o.cols from edge to heart
 'sp-cloud'(o){
  const g=new T.Group(),M=living('float n=fbm(p*1.6+vec3(vs,t*.5,-t*.35));p*=1.+(n-.45)*.8;','float f=abs(dot(normalize(vn),normalize(vv)));float n=fbm(vp*2.1+vec3(vs,t*.7,t*.4));float h=f*.75+(n-.5)*1.1;a=smoothstep(.12,.5,h)*.93;c=ramp(clamp(h,0.,1.),A,B,C,D);',o.cols||['#05050f','#17173a','#2c2a5c','#4b4690']);
  const a=new T.Mesh(ballGeo,M);a.renderOrder=3;g.add(a);return {group:g,tick(o,t){M.uniforms.t.value=t;M.uniforms.fade.value=o.fade??1}}
 },
 // one great arm out of the water: o.up 0..1 how far it is out, o.bend 0..1 how far it leans over (+z), o.sway
 'sp-arm'(o){
  const N=22,R=12,geo=new T.CylinderGeometry(1,1,1,R,N,true),pos=geo.attributes.position,col=new Float32Array(pos.count*3),skin=[new T.Color('#7e2438'),new T.Color('#a63d4c')],pale=new T.Color('#e7b3a4'),c=new T.Color();
  for(let j=0;j<=N;j++)for(let i=0;i<=R;i++){const u=i/R*PI*2,inside=cos(u);c.copy(skin[0]).lerp(skin[1],.5+.5*sin(j*1.9+i*2.3));if(inside>.45)c.lerp(pale,.75);col.set([c.r,c.g,c.b],(j*(R+1)+i)*3)}
  geo.setAttribute('color',new T.BufferAttribute(col,3));const M=new T.MeshLambertMaterial({vertexColors:true}),m=new T.Mesh(geo,M),g=new T.Group();m.frustumCulled=false;m.castShadow=true;g.add(m);
  const disc=new T.CylinderGeometry(.5,.62,.3,9),dm=lit('#f3cfc0'),discs=[];for(let k=0;k<22;k++){const d=new T.Mesh(disc,dm);g.add(d);discs.push(d)}
  const at=new T.Vector3(),dirv=new T.Vector3(),yax=new T.Vector3(0,1,0),q=new T.Quaternion(),q2=new T.Quaternion();
  return {group:g,tick(o,t){const up=o.up??1,b=o.bend||0,L=34;const line=u=>{const lean=(.35+2.0*b)*u*u,curl=max(0,u-.62)*3.4;return [sin(t*1.7+u*4+(o.seed||0))*2.1*u*(1-.6*b),-5+up*L*(u-.42*b*u*u)*(1-.12*lean)-curl*curl*1.9*b,L*.42*lean*u+curl*curl*(1.3+2*b)*(b>.05?1:-.5)]},rad=u=>(2.35*(1-u)**.8+.16)*(1+.12*(o.hurt||0));
   for(let j=0;j<=N;j++){const u=1-j/N,p=line(u),p2=line(min(1,u+.02)),p1=line(max(0,u-.02));dirv.set(p2[0]-p1[0],p2[1]-p1[1],p2[2]-p1[2]).normalize();q.setFromUnitVectors(yax,dirv);const r=rad(u);for(let i=0;i<=R;i++){const a=i/R*PI*2;at.set(sin(a)*r,0,cos(a)*r).applyQuaternion(q);pos.setXYZ(j*(R+1)+i,p[0]+at.x,p[1]+at.y,p[2]+at.z)}}
   pos.needsUpdate=true;geo.computeVertexNormals();M.emissive.setRGB(.5*(o.hurt||0),.16*(o.hurt||0),.1*(o.hurt||0));
   discs.forEach((d,k)=>{const u=.16+.76*Math.floor(k/2)/11,p=line(u),p2=line(u+.02),r=rad(u),s=k%2?1:-1;dirv.set(p2[0]-p[0],p2[1]-p[1],p2[2]-p[2]).normalize();q.setFromUnitVectors(yax,dirv);at.set(s*r*.42,0,r*.9).applyQuaternion(q);d.position.set(p[0]+at.x,p[1]+at.y,p[2]+at.z);q2.setFromAxisAngle(new T.Vector3(1,0,0),PI/2);d.quaternion.copy(q).multiply(q2);d.scale.set(r*.62,1,r*.62)})}}
 },
 // a light under water: a small heart and a wide soft halo
 'sp-glow'(o){const g=new T.Group(),c=o.tint||'#46ffc4';if(o.shade){const m=new T.Mesh(new T.CircleGeometry(o.shade/3,24),flat('#03141f',.42));m.material.depthWrite=false;m.rotation.x=-PI/2;m.position.y=-.02;m.renderOrder=2;g.add(m)}for(const [r,op] of [[.35,1],[.75,.4],[1.5,.16]]){const m=new T.Mesh(new T.CircleGeometry(r,20),add(c,op));m.rotation.x=-PI/2;m.position.y=.02*r;m.renderOrder=3;g.add(m)}return {group:g,tick(){}}},
 // a slab of wet turquoise stone with coral seams
 'sp-slab'(o){
  const g=new T.Group(),A=lit('#4fa79a'),B=lit('#d58b72'),m=new T.Mesh(new T.BoxGeometry(4.6,1,.9),A);m.position.y=.5;g.add(m);for(let i=0;i<3;i++){const s=new T.Mesh(new T.BoxGeometry(4.7,.045,.95),B);s.position.y=.22+.28*i;g.add(s)}
  return {group:g,tick(o){g.scale.y=Math.max(.02,(o.high||6)*(o.grown??1))}}
 },
 // flames standing round a body or along the ground; o.size radius, o.high height
 'sp-flames'(o){
  const g=new T.Group(),n=o.n||22,list=[],M=flameMat();
  for(let i=0;i<n;i++){const p=new T.Group(),x=new T.Mesh(flameGeo,M);x.scale.set(1.7,2.9,1);x.renderOrder=3;p.add(x);g.add(p);list.push(p)}
  return {group:g,tick(o,t){M.uniforms.t.value=t;M.uniforms.fade.value=o.fade??1;const R=o.ring??1,H=o.high||1;list.forEach((p,i)=>{const u=i/n*PI*2+(o.spin||0)*t,r=R*(.86+.2*rnd(i));p.position.set(sin(u)*r,(o.climb||0)*((t*1.3+rnd(i,3))%1),cos(u)*r);p.rotation.set(-.12,u+PI*.5*(i%2),0);const k=(.55+.55*abs(sin(t*(7+3*rnd(i))+i*2.3)))*H;p.scale.set(o.wide||1,k,1)})}}
 },
 // jagged light from (x,y,z) to (x2,y2,z2), forked, redrawn many times a second
 'sp-bolt'(o){
  const g=new T.Group(),N=14,mk=(c,op,w)=>{const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(new Float32Array(N*4*18),3).setUsage(T.DynamicDrawUsage));const m=new T.Mesh(geo,add(c,op));m.frustumCulled=false;m.userData.w=w;g.add(m);return m};
  const layers=o.ink==='copper'?[mk('#dd651f',.5,.8),mk('#ffbc82',.82,.32),mk('#fff7e9',1,.13)]:[mk('#3f8dff',.38,.7),mk('#9fdcff',.75,.27),mk('#ffffff',1,.1)];let last=-1,pts=[];
  const strip=(m,paths)=>{const a=m.geometry.attributes.position,q=a.array;let k=0;const w=m.userData.w;for(const p of paths)for(let i=1;i<p.length;i++){const [A,B]=[p[i-1],p[i]],d=B.clone().sub(A),s1=new T.Vector3(-d.z,0,d.x).normalize().multiplyScalar(w*p.w),s2=new T.Vector3(0,w*p.w,0);
   for(const s of [s1,s2])for(const v of [A.clone().add(s),A.clone().sub(s),B.clone().add(s),B.clone().add(s),A.clone().sub(s),B.clone().sub(s)]){if(k>=q.length)return;q[k++]=v.x;q[k++]=v.y;q[k++]=v.z}}m.geometry.setDrawRange(0,k/3);a.needsUpdate=true};
  return {group:g,tick(o,t,y,sample){
   g.rotation.set(0,0,0);g.scale.set(1,1,1);const f=o.fade??1;layers[0].material.opacity=.38*f;layers[1].material.opacity=.85*f;layers[2].material.opacity=f;
   if(Math.floor(t*26)===last)return;last=Math.floor(t*26);const end=new T.Vector3(o.x2-o.x,(o.y2??y)-y,o.z2-o.z),L=end.length()||1,jag=(o.jag??.085)*L;
   const line=(a,b,n,j,w)=>{const p=[a];for(let i=1;i<n;i++){const v=a.clone().lerp(b,i/n);v.x+=(Math.random()-.5)*j;v.y+=(Math.random()-.5)*j;v.z+=(Math.random()-.5)*j;p.push(v)}p.push(b);p.w=w;return p};
   const main=line(new T.Vector3(),end,N-3,jag,o.size||1),paths=[main];for(let i=0;i<(o.forks??3);i++){const s=main[2+Math.floor(Math.random()*(main.length-3))],e=s.clone().add(new T.Vector3((Math.random()-.5)*L*.35,(Math.random()-.6)*L*.25,(Math.random()-.5)*L*.35));paths.push(line(s,e,4,jag*.6,(o.size||1)*.5))}
   for(const m of layers)strip(m,paths)}}
 },
 // a long clear splinter that flies point first (+z)
 'sp-shard'(o){
  const g=new T.Group(),a=new T.Mesh(new T.ConeGeometry(.34,2.7,5),lit('#bfeaff',.92)),b=new T.Mesh(new T.ConeGeometry(.17,2.1,4),flat('#ffffff')),c=new T.Mesh(new T.ConeGeometry(.6,3.3,5),add('#58b8ff',.28));for(const m of [a,b,c]){m.rotation.x=PI/2;g.add(m)}
  return {group:g,tick(o,t){g.rotation.z=t*7}}
 },
 // ice round a body that can't move
 'sp-case'(o){
  const g=new T.Group();for(let i=0;i<9;i++){const h=2.2+2.8*rnd(i),m=new T.Mesh(new T.ConeGeometry(.62+.3*rnd(i,2),h,5),lit(i%3?'#a9defa':'#e9fbff',.72));const u=i*.7;m.position.set(sin(u)*.95,h*.42,cos(u)*.95);m.rotation.set(cos(u)*.22,0,-sin(u)*.22);g.add(m)}
  const block=new T.Mesh(new T.CylinderGeometry(1.15,1.4,4.4,7),lit('#8fd4ff',.36));block.position.y=2.1;g.add(block);return {group:g,tick(){}}
 },
 // a field of frost, or gum, or sand: a sheet on the ground with crystals; o.ring radius
 'sp-frost'(o){
  const g=new T.Group(),sheet=new T.Mesh(new T.CircleGeometry(1,40),add('#9fdcff',.34)),rim=new T.Mesh(new T.RingGeometry(.9,1,44),add('#ffffff',.6));for(const m of [sheet,rim]){m.rotation.x=-PI/2;m.position.y=.22;m.renderOrder=2;g.add(m)}
  const list=[],A=lit('#cdeeff'),B=lit('#ffffff');A.emissive.set('#4f86a8');B.emissive.set('#7fb2cc');for(let i=0;i<54;i++){const m=new T.Mesh(new T.ConeGeometry(.3,1,4),i%3?A:B);g.add(m);list.push(m)}
  return {group:g,tick(o,t,y,sample){const R=o.ring;sheet.scale.set(R,R,1);rim.scale.set(R,R,1);list.forEach((m,i)=>{const u=i*2.4,r=R*Math.sqrt((i+.5)/54),h=(.5+1.9*rnd(i))*(o.high??1)*min(1,max(0,(o.grown??1)*1.6-r/R*.6));const X=sin(u)*r,Z=cos(u)*r;m.position.set(X,sample(o.x+X,o.z+Z)-y+h*.42,Z);m.scale.set(1+.5*rnd(i,4),max(.01,h),1+.5*rnd(i,5));m.rotation.set(sin(i)*.3,i,cos(i)*.3)})}}
 },
 // a front that runs outward: o.ring radius, colours by tint and tint2
 'sp-wave'(o){
  const g=new T.Group(),n=34,list=[],w=o.tint2||'#ffffff',M=flameMat([o.tint||'#ffffff',o.tint||'#ffffff',w,w]);for(let i=0;i<n;i++){const p=new T.Group(),a=new T.Mesh(flameGeo,M);a.scale.set(2.1,3.2,1);a.renderOrder=3;p.add(a);g.add(p);list.push(p)}
  return {group:g,tick(o,t,y,sample){M.uniforms.t.value=t;M.uniforms.fade.value=o.fade??1;list.forEach((p,i)=>{const u=i/n*PI*2,X=sin(u)*o.ring,Z=cos(u)*o.ring;p.position.set(X,max(-6,min(6,sample(o.x+X,o.z+Z)-y)),Z);p.rotation.set(.35,u,0);p.scale.set(max(.6,o.ring*.17),(o.high||1)*(.7+.5*abs(sin(t*13+i*1.7))),1)})}}
 },
 // a fin of sand that cuts along the ground (+z)
 'sp-blade'(o){
  const g=new T.Group(),mat=[lit('#e6c27a'),lit('#b98a48'),add('#fff0b8',.4)];
  for(let i=0;i<7;i++){const s=new T.Shape(),h=5.4-.62*i,l=2.7-.18*i;s.moveTo(-l,0);s.quadraticCurveTo(-l*.4,h*.35,l*.55,h);s.quadraticCurveTo(l*.75,h*.4,l,0);const m=new T.Mesh(new T.ShapeGeometry(s,6),mat[i%2]);m.rotation.y=-PI/2;m.position.set((i-3)*.17,-.3,-i*.75);g.add(m)}
  const e=new T.Mesh(new T.PlaneGeometry(.2,5),mat[2]);e.position.set(0,2.4,1.5);g.add(e);const grains=[];for(let i=0;i<26;i++){const m=new T.Mesh(new T.TetrahedronGeometry(.16+.16*rnd(i)),mat[i%2]);g.add(m);grains.push(m)}
  return {group:g,tick(o,t){grains.forEach((m,i)=>{const k=(t*1.7+rnd(i))%1;m.position.set((rnd(i,2)-.5)*(2+5*k),.3+4*k*(1-k)*3*rnd(i,3),-1-7*k)})}}
 },
 // a turning funnel; o.high height factor
 'sp-twister'(o){
  const g=new T.Group(),mats=[],cols=[o.tint2||'#7d5a2c',o.tint2||'#a87b3e',o.tint||'#d9b468','#fff3d2'];
  for(const [top,foot,k] of [[5.4,.9,1],[3.9,.5,1.7]]){const m=living('float y=p.y/13.;p.x+=sin(t*2.4+y*4.)*1.1*y;p.z+=cos(t*2.+y*4.)*1.1*y;p.xz*=1.+.16*(fbm(vec3(p.xz*.3,y*5.-t))-.5);','float y=vp.y/13.;float u=vu.x*6.2832;float s=u*2.+y*15.-t*'+(k*8).toFixed(1)+';float n=fbm(vec3(cos(s)*1.4+vs,y*6.-t*1.2,sin(s)*1.4));float band=.5+.5*sin(s*2.+n*5.);float h=n*.75+band*.42;a=smoothstep(.3,.62,h)*smoothstep(1.,.72,y)*(.55+.45*smoothstep(0.,.1,y))*.92;c=ramp(clamp(h*.95-.08,0.,1.),A,B,C,D);',cols);
   const c=new T.CylinderGeometry(top,foot,13,30,18,true);c.translate(0,6.5,0);const q=new T.Mesh(c,m);q.renderOrder=3;g.add(q);mats.push(m)}
  const bits=[],B=lit(o.tint||'#d9b468');for(let i=0;i<34;i++){const m=new T.Mesh(new T.TetrahedronGeometry(.16+.24*rnd(i)),B);g.add(m);bits.push(m)}
  return {group:g,tick(o,t){for(const m of mats)m.uniforms.t.value=t;bits.forEach((m,i)=>{const k=(t*.8+rnd(i))%1,u=t*7+i*2.1,r=1.6+5.2*k;m.position.set(sin(u)*r,13*k,cos(u)*r);m.rotation.set(u,u*1.3,0)})}}
 },
 // ground that turns and swallows; o.ring radius
 'sp-pit'(o){
  const g=new T.Group(),arms=[],A=lit('#caa05a',.9),B=lit('#8f6a37',.85),base=new T.Mesh(new T.CircleGeometry(1,40),flat('#a57d45',.72));base.rotation.x=-PI/2;base.position.y=.16;g.add(base);
  for(let i=0;i<22;i++){const m=new T.Mesh(new T.TorusGeometry(.12+.036*i,.013,3,14,2.1),i%2?A:B);m.rotation.x=-PI/2;const p=new T.Group();p.add(m);p.position.y=.2+.012*i;g.add(p);arms.push(p)}
  return {group:g,tick(o,t){const R=o.ring;g.scale.set(R,1,R);arms.forEach((p,i)=>p.rotation.y=t*(2.6-.09*i)+i*1.3)}}
 },
 // a body made of light: thin bolts dancing round where the captain is
 'sp-sparks'(o){
  const g=new T.Group(),mat=add(o.tint||'#cdeeff',.95),list=[];for(let i=0;i<16;i++){const m=new T.Mesh(new T.BoxGeometry(.07,.07,1),mat);g.add(m);list.push(m)}let last=-1;
  return {group:g,tick(o,t){if(Math.floor(t*22)===last)return;last=Math.floor(t*22);const R=o.ring||1.3;for(const m of list){const u=Math.random()*7,h=Math.random()*5.6;m.position.set(sin(u)*R*Math.random(),h,cos(u)*R*Math.random());m.rotation.set(Math.random()*7,Math.random()*7,0);m.scale.z=.5+Math.random()*1.7}}}
 }
};
export const isSpell=k=>!!makers[k];
export function spellArt(o){const a=makers[o.kind](o),g=a.group;return {group:g,spell:a.tick,pad:()=>g.traverse(m=>{m.geometry&&!m.geometry.userData.keep&&m.geometry.dispose();m.material?.dispose()})}}
