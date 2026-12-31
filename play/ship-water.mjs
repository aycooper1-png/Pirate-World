// 086 · What a hull does to the water, after the owner's ship clips: a torn white wave at the bow, a foaming road behind that bends with the course,
// and spray when the bow drops into a sea. Only a look: it reads where the ship is and never moves it.
import * as T from 'three';
import {REAL} from '../realism.js';
const {sin,cos,min,max,abs,hypot,exp}=Math,sat=v=>max(0,min(1,v)),MOST=44,LIFE=6.2;
const noise=`float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
 float fb(vec2 p){return n2(p)*.58+n2(p*2.3+7.)*.28+n2(p*5.1-3.)*.14;}`;
const soft=REAL?'.16':'.03';
const mat=body=>new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4,
 blending:T.CustomBlending,blendSrc:T.SrcAlphaFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneMinusSrcAlphaFactor,
 uniforms:{t:{value:0},go:{value:0},day:{value:1}},vertexShader:'attribute vec3 q;varying vec3 vq;varying vec2 vw;void main(){vq=q;vw=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 vq;varying vec2 vw;uniform float t,go,day;${noise} void main(){vec3 c;float a;${body} if(a<.02)discard;gl_FragColor=vec4(c*day,a);\n#include <colorspace_fragment>\n}`});
const white=REAL?'vec3(.80,.87,.89)':'vec3(.93,.985,1.)',blue=REAL?'vec3(.30,.50,.56)':'vec3(.46,.80,.90)';
export function shipWater(scene,first){
 const api={height:first},height=(x,z)=>api.height(x,z);
 const ships=new Map();
 function make(){
  // the road: pairs of points across the course; q = (side -1..1, age 0..1, speed there)
  const g=new T.BufferGeometry(),n=MOST*3,pos=new T.BufferAttribute(new Float32Array(n*3),3).setUsage(T.DynamicDrawUsage),q=new T.BufferAttribute(new Float32Array(n*3),3).setUsage(T.DynamicDrawUsage),ix=[];
  for(let i=0;i<MOST-1;i++)for(let j=0;j<2;j++){const a=i*3+j;ix.push(a,a+1,a+3,a+1,a+4,a+3)}g.setAttribute('position',pos);g.setAttribute('q',q);g.setIndex(ix);
  const M=mat(`float s=abs(vq.x),n=fb(vw*.13+vec2(0.,t*.10)),m=fb(vw*.62-vec2(t*.22,0.)),l=abs(n2(vw*.36+vec2(3.,t*.16))*2.-1.);float ss=s+(n-.5)*.34*(.3+vq.y);float rim=smoothstep(.40,.80,ss)*(1.-smoothstep(.82,1.,ss))*(.55+.9*m),mid=(1.-smoothstep(.30,.95,ss))*(1.-vq.y*.6);
   float N=n*.30+m*.42+l*.28,body=(rim*.55+mid)*(.45+.55*vq.z)*(1.-.72*vq.y);float f=body*1.18-(.24+1.62*N)*(.70+.52*vq.y);float w=smoothstep(.10-${soft},.10+${soft},f);a=max(w*.92,smoothstep(-.30,.12,f)*.30*(1.-vq.y))*(1.-smoothstep(.8,1.,vq.y));c=mix(${blue},${white},w);`);
  const road=new T.Mesh(g,M);road.frustumCulled=false;road.renderOrder=3;
  // the bow wave: one sheet a side; q = (back 0..1, up 0..1, side)
  const U=20,V=5,bg=new T.BufferGeometry(),bn=2*(U+1)*(V+1),bp=new T.BufferAttribute(new Float32Array(bn*3),3).setUsage(T.DynamicDrawUsage),bq=new T.BufferAttribute(new Float32Array(bn*3),3),bi=[];
  let k=0;for(const s of [-1,1])for(let i=0;i<=U;i++)for(let j=0;j<=V;j++){bq.setXYZ(k,i/U,j/V,s);if(i<U&&j<V)bi.push(k,k+1,k+V+1,k+1,k+V+2,k+V+1);k++}bg.setAttribute('position',bp);bg.setAttribute('q',bq);bg.setIndex(bi);
  const B=mat(`vec2 p=vec2(vq.x*9.-t*3.4,vq.y*2.6+vq.z*5.);float n=fb(p),m=fb(p*vec2(.6,2.2)+vec2(-t*1.7,3.));float f=1.38-vq.y*.90-vq.x*.78-n*1.0+.20*go;float w=smoothstep(.20-${soft},.20+${soft},f);a=w*smoothstep(0.,.12,go)*(1.-smoothstep(.86,1.,vq.x));c=mix(${blue},${white},smoothstep(.36-${soft},.36+${soft},m+.22*vq.y));`);
  const bow=new T.Mesh(bg,B);bow.frustumCulled=false;bow.renderOrder=4;scene.add(road,bow);
  return {road,bow,pos,q,bp,bq,trail:[],swing:0,was:null,home:null,plunge:0,wasGap:null,vy:0,cool:0,seen:0,U,V}
 }
 const drop=s=>{scene.remove(s.road,s.bow);for(const m of [s.road,s.bow]){m.geometry.dispose();m.material.dispose()}};
 // list: {id,x,z,a (nose = sin a, cos a),speed,L (half length),B (half beam),bowY?}
 // Out here the world counts in hundreds of thousands; a phone's chip rounds that off. So every mesh is laid out round a buoy of its own.
 let before=null;
 function update(list,t,light=1,spray){const dt=before===null?0:max(0,min(.1,t-before));before=t;
  for(const o of list){
   let s=ships.get(o.id);if(!s){s=make();ships.set(o.id,s)}s.seen=t;const fx=sin(o.a),fz=cos(o.a),way=sat(o.speed/165),go=max(way,.55*(o.rough||0)),tr=s.trail;if(!s.home||hypot(o.x-s.home[0],o.z-s.home[1])>1400){s.home=[o.x,o.z];s.road.position.set(o.x,0,o.z);s.bow.position.set(o.x,0,o.z);tr.length=0}const last=tr.at(-1),[hx,hz]=s.home;
   for(const p of tr)p.t+=dt;while(tr.length&&tr[0].t>LIFE)tr.shift();
   {const d=s.was==null?0:Math.atan2(sin(o.a-s.was),cos(o.a-s.was));s.was=o.a;if(dt>0)s.swing+=(max(-1,min(1,d/dt/1.1))-s.swing)*min(1,dt*3)}/* in a turn the stern slides out: a broad fan of foam on the outer side */
   const x=o.x-fx*o.L*.60,z=o.z-fz*o.L*.60;if(last&&hypot(x-last.x,z-last.z)>o.L*6)tr.length=0;
   if(!last||hypot(x-last.x,z-last.z)>max(3,o.L*.24)){tr.push({x,z,a:o.a,t:0,go:way,w:s.swing});if(tr.length>MOST-1)tr.shift()}
   // newest point is the stern itself, so the road never lags behind the ship
   const pts=[...tr.filter(p=>p.t>0),{x,z,a:o.a,t:0,go:way,w:s.swing}],n=pts.length;
   for(let i=0;i<MOST;i++){const p=pts[max(0,n-1-i)],W=o.B*(.95+.22*p.t+.055*p.t*p.t)*(1+.25*p.go);for(let j=0;j<3;j++){const v=j-1,K=W*(1+(v*p.w<0?1.5*abs(p.w)*min(1,.35+p.t*.6):0)),X=p.x+cos(p.a)*v*K,Z=p.z-sin(p.a)*v*K;s.pos.setXYZ(i*3+j,X-hx,height(X,Z)+.32,Z-hz);s.q.setXYZ(i*3+j,v,i>=n?1:p.t/LIFE,min(1,p.go+.35*abs(p.w)*p.go))}}
   s.pos.needsUpdate=s.q.needsUpdate=true;s.road.visible=n>2;s.road.material.uniforms.t.value=s.bow.material.uniforms.t.value=t;s.road.material.uniforms.day.value=s.bow.material.uniforms.day.value=light;
   // how fast the bow falls towards the water
   const bx=o.x+fx*o.L*.86,bz=o.z+fz*o.L*.86,water=height(bx,bz);s.cool-=dt;s.plunge=max(0,s.plunge-dt*1.5);
   if(o.bowY!=null&&dt>0){const gap=o.bowY-water;if(s.wasGap!=null){const v=(gap-s.wasGap)/dt;s.vy+=(v-s.vy)*min(1,dt*9);if(s.vy<-3.2&&go>.22&&s.cool<=0){const k=sat((-s.vy-2)/9)*(.5+.5*go);s.plunge=max(s.plunge,.45+k);s.cool=.9;spray?.(bx,bz,water,o,k)}}s.wasGap=gap}
   const H=(2.0+7.2*go)*o.B*.2*(1+1.5*s.plunge)*(go>.04?1:0);let k=0;
   for(const sd of [-1,1])for(let i=0;i<=s.U;i++)for(let j=0;j<=s.V;j++){const u=i/s.U,v=j/s.V,back=o.L*(1.0-1.25*u),hull=o.B*(.16+1.02*sat(u*1.9)**.62)+.35,h=H*(1.05*sin(min(1,u*2.6+.18)*1.571)*exp(-u*1.35)+.06)*(1+.16*sin(u*17-t*7+sd)),out=hull+v*(.45+1.3*u)*H*.55+v*v*(.7+2.6*u)*H*.7,X=o.x+fx*back+fz*sd*out,Z=o.z+fz*back-fx*sd*out;s.bp.setXYZ(k++,X-hx,height(X,Z)+.1+h*(v-.42*v*v*v),Z-hz)}
   s.bp.needsUpdate=true;s.bow.visible=go>.04;s.bow.material.uniforms.go.value=go
  }
  for(const [id,s] of ships)if(!list.some(o=>o.id===id)){s.bow.visible=false;for(const p of s.trail)p.t+=dt;if(t-s.seen>1.2){drop(s);ships.delete(id)}}
 }
 return Object.assign(api,{update,ships})
}
