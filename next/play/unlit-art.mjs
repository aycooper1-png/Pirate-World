// 089 · The Unlit (V8, the owner's Keep): a ragged cloak darker than the night behind it, no feet, nothing in the hood but lamps very far away; a small dark sun on his staff.
// Only a look so far; the rules are written apart.
import {Group,Mesh,SphereGeometry,TorusGeometry,CylinderGeometry,MeshBasicMaterial,MeshLambertMaterial,BufferGeometry,Float32BufferAttribute,ShaderMaterial,PlaneGeometry,DoubleSide} from 'three';
import {kinds,ball,limb,both,skinOf} from './half-beast.mjs';
import {wholeBeast} from './whole-beast.mjs';
import {leave} from './sculpted.mjs';
import {rags} from './hollow-art.mjs';
const {sin,cos,PI,max,min,abs,exp}=Math,sat=v=>max(0,min(1,v)),ease=v=>{v=sat(v);return v*v*(3-2*v)};
kinds.unlit={scale:1,belt:false,smooth:1,crisp:40,box:[[-2.9,1.2,-2.2],[2.9,10.2,2.2]],cell:.12,
 fur:{cloth:'#23222c',edge:'#4a4860',hole:'#010103',light:'#23222c',pelt:'#23222c'},
 forms:[limb('robe','cloth',[0,6.6,-.1],[0,2.4,-.2],.72,1.15,.4),...[0,1,2,3,4,5].map(i=>limb('robe','cloth',[sin(i*1.05+.4)*.5,6.4,cos(i*1.05+.4)*.4],[sin(i*1.05+.4)*1.25,2.1,cos(i*1.05+.4)*1.1-.15],.3,.42,.3)),
  ball('chest','cloth',[0,7.1,-.12],[1.25,.62,.78],.45),...both(s=>[limb('chest','cloth',[s*.5,7.5,-.1],[s*1.35,6.8,-.15],.42,.34,.3),limb('chest','cloth',[s*1.2,7.0,-.1],[s*1.75,7.45,-.45],.16,.03,.12),limb('chest','cloth',[s*.9,7.4,-.25],[s*1.3,8.0,-.75],.14,.03,.12)]),
  // the hood: a deep pointed cowl whose rim stands out round a hole
  ball('head','cloth',[0,8.55,-.22],[.72,.88,.78],.3),limb('head','cloth',[0,9.1,-.3],[0,9.75,-1.0],.42,.08,.3),limb('head','cloth',[0,7.75,.1],[0,7.3,.2],.62,.7,.3),...Array.from({length:10},(_,i)=>{const a=i/10*2*PI,b=(i+1)/10*2*PI,p=v=>[sin(v)*.60,8.40+cos(v)*.86,.62+.26*cos(v)];return limb('head','cloth',p(a),p(b),.15,.15,.10)}),
  ...both((s,k)=>[limb('upper'+k,'cloth',[s*1.2,6.9,-.1],[s*2.0,5.4,.1],.36,.40,.2),limb('fore'+k,'cloth',[s*2.0,5.35,.1],[s*2.35,4.1,.5],.40,.52,.15),ball('fore'+k,'hole',[s*2.38,3.95,.62],[.36,.2,.36],.04)])],
 joints:{robe:[0,6.6,-.1],chest:[0,6.6,-.1],head:[0,7.6,-.05],...Object.fromEntries(both((s,k)=>[['upper'+k,[s*1.2,6.9,-.1]],['fore'+k,[s*2.0,5.38,.1]]]))},
 above:{chest:'robe',head:'chest',...Object.fromEntries(both((s,k)=>[['upper'+k,'chest'],['fore'+k,'upper'+k]]))},claws:[],tufts:[],
 dress:(x,y,z,n,f,C)=>{if(f.col!=='cloth')return null;const w=.5+.5*sin(x*4.2+sin(y*1.3)*2.2+z*3.1);return {col:C.cloth.clone().lerp(C.edge,.10+.34*max(0,n[1])*w).multiplyScalar(.7+.5*w),up:.05*w}}};
const halo=()=>new ShaderMaterial({transparent:true,depthWrite:false,side:DoubleSide,uniforms:{t:{value:0},k:{value:1}},vertexShader:'varying vec2 v;void main(){v=uv*2.-1.;vec4 c=modelViewMatrix*vec4(0.,0.,0.,1.);float s=length(modelMatrix[0].xyz);c.xy+=position.xy*s;gl_Position=projectionMatrix*c;}',
 fragmentShader:'varying vec2 v;uniform float t,k;void main(){float r=length(v),a=atan(v.y,v.x);float rim=smoothstep(.40,.43,r)*(1.-smoothstep(.43,.50,r));float ray=(.5+.5*sin(a*7.+t*.6))*(.5+.5*sin(a*3.-t*.9));float glow=(1.-smoothstep(.43,.95,r))*smoothstep(.40,.44,r)*(.18+.32*ray);vec3 c=mix(vec3(.52,.46,.95),vec3(1.,.96,.86),rim);float in_=1.-smoothstep(.39,.41,r);gl_FragColor=vec4(mix(c,vec3(.004,.003,.01),in_),max(in_,(rim+glow)*k));\n#include <colorspace_fragment>\n}'});
export function makeUnlit(painted){
 const s=wholeBeast('unlit',painted,{}),mat=skinOf(painted),b=s.bones;s.root.name='The Unlit';
 s.hem=[rags(mat,30,1.42,2.5,-4.0,['#201f28','#191820','#2b2934'],1),rags(mat,18,1.12,3.0,-3.2,['#15141b','#201f28'],3)];for(const h of s.hem)b.robe.add(h.mesh);
 s.cuffs=['-','+'].map((k,i)=>{const r=rags(mat,10,.5,1.3,-1.25,['#201f28','#15141b'],4+i);r.mesh.position.set((k==='-'?-1:1)*.35,0,.42);b['fore'+k].add(r.mesh);return r});
 // staff: held by nobody's hand, it simply stays beside the empty sleeve
 const staff=s.staff=new Group(),wood=new MeshLambertMaterial({color:'#2c2830',emissive:'#0c0b12'}),iron=new MeshLambertMaterial({color:'#4b4757',emissive:'#15131d'}),add=(g,m,x,y,z)=>{const q=new Mesh(g,m);q.position.set(x,y,z);q.castShadow=true;staff.add(q);return q};
 for(let i=0;i<5;i++){const q=add(new CylinderGeometry(.095-.004*i,.10-.004*i,2.15,7),wood,.05*sin(i*2.1),1.05+i*2.05,.05*cos(i*1.7));q.rotation.z=.03*sin(i*3);if(i)add(new CylinderGeometry(.15,.15,.12,7),iron,0,i*2.06,0)}
 const ring=add(new TorusGeometry(.95,.075,7,30,PI*1.62),iron,0,11.35,0);ring.rotation.z=-PI*.31;for(const d of [-1,1]){const q=add(new CylinderGeometry(.01,.08,.8,5),iron,d*.86,12.05,0);q.rotation.z=d*.5}
 s.sun=new Mesh(new PlaneGeometry(2.9,2.9),halo());s.sun.position.set(0,11.35,0);s.sun.renderOrder=6;staff.add(s.sun);staff.position.set(2.75,0,.95);s.body.add(staff);
 const dark=new Mesh(new SphereGeometry(1,16,12),new MeshBasicMaterial({color:'#010104',fog:false}));dark.scale.set(.56,.80,.36);dark.position.set(0,.80,.40);b.head.add(dark);
 // lamps far inside the hood: each a point that shifts against the others when you walk past
 s.lamps=[];const dot=new SphereGeometry(.022,5,4);for(let i=0;i<9;i++){const m=new Mesh(dot,new MeshBasicMaterial({color:'#ffcf87',transparent:true}));const a=i*2.4,r=.07+.036*i;m.position.set(sin(a)*r*.75,.84+cos(a)*r*1.05,.80-.30*(r*r)*3+.02);m.scale.setScalar(.45+.7*abs(sin(i*5.3)));b.head.add(m);s.lamps.push(m)}
 s.free=()=>leave(s,...[...s.hem,...s.cuffs].map(r=>r.mesh.geometry),mat,wood,iron,s.sun.material,...s.lamps.map(m=>m.material));s.last=null;s.go=0;return s
}
// cue: {kind:'idle'|'walk'|'drink'|'caught', phase 0..1}
export function poseUnlit(s,t,cue={}){
 const b=s.bones,k=cue.kind||'idle',p=cue.phase||0,dt=s.last===null?0:max(0,min(.1,t-s.last));s.last=t;s.go+=((k==='walk'?1:0)-s.go)*(1-exp(-dt*3));const w=s.go,d=k==='drink'?ease(p*2.4)*ease((1-p)*3.5):0,c=k==='caught'?1:0;
 for(const n in b)b[n].rotation.set(0,0,0);
 s.body.position.y=.25+.22*sin(t*.9)-.9*c;b.robe.rotation.x=.05+.16*w-.10*d+.22*c;b.chest.rotation.x=.04*sin(t*.8)+.10*d+.3*c;b.head.rotation.set(.12+.05*sin(t*.6)-.25*d+.4*c,.25*sin(t*.33),.08*sin(t*.47));
 b['upper+'].rotation.set(-.18-.9*d,0,.06);b['fore+'].rotation.set(-.25-.5*d,0,0);b['upper-'].rotation.set(.1*sin(t*.7)-.5*d,0,.14);b['fore-'].rotation.set(-.15-.2*d,0,0);
 s.staff.position.set(2.75-.5*d,.15*sin(t*.9)+.5*d,.95+1.6*d);s.staff.rotation.set(.06*sin(t*.5)+.42*d+.10*w,0,-.04+.25*c);s.sun.material.uniforms.t.value=t;s.sun.material.uniforms.k.value=(.85+.15*sin(t*3))*(1-.65*c);s.sun.scale.setScalar(1+.55*d+.03*sin(t*2.3));
 s.lamps.forEach((m,i)=>{m.material.opacity=(.35+.65*sat(.5+.7*sin(t*(.7+.13*i)+i*2)))*(i<3+6*(cue.lamps??1)?1:0)});for(const h of s.hem)h.move(t*1.25,.35+w*1.2);for(const r of s.cuffs)r.move(t,.3+w)
}
// A lamp of the ring: an iron post with a glass; lit it throws a warm pool, dark it is only a shape.
export function makeLamp(){
 const g=new Group(),iron=new MeshLambertMaterial({color:'#3a3d48',emissive:'#0b0c12'}),glass=new MeshLambertMaterial({color:'#50505a',emissive:'#ffb34d',emissiveIntensity:0}),put=(geo,m,y,x=0,z=0)=>{const q=new Mesh(geo,m);q.position.set(x,y,z);q.castShadow=true;g.add(q);return q};
 put(new CylinderGeometry(.55,.75,.5,8),iron,.25);put(new CylinderGeometry(.13,.2,5,7),iron,2.9);put(new CylinderGeometry(.5,.28,.25,6),iron,5.4);put(new CylinderGeometry(.42,.34,1.25,6),glass,6.1);put(new CylinderGeometry(.06,.62,.55,6),iron,7.0);for(let i=0;i<6;i++)put(new CylinderGeometry(.035,.035,1.3,4),iron,6.1,sin(i*PI/3)*.44,cos(i*PI/3)*.44);
 const pool=new Mesh(new PlaneGeometry(2,2),new ShaderMaterial({transparent:true,depthWrite:false,uniforms:{k:{value:0}},vertexShader:'varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 v;uniform float k;void main(){float r=length(v);float a=pow(max(0.,1.-r),1.6)*.62*k;gl_FragColor=vec4(1.,.68,.30,a);\n#include <colorspace_fragment>\n}'}));pool.rotation.x=-PI/2;pool.position.y=.12;pool.scale.setScalar(9);pool.renderOrder=2;g.add(pool);
 let k=0,last=null;return {group:g,pose(o,t){const dt=last===null?0:max(0,min(.1,t-last));last=t;k+=((o.lit?1:0)-k)*(1-exp(-dt*(o.lit?9:4)));const f=k*(.93+.07*sin(t*9+(o.x||0)));glass.emissiveIntensity=1.5*f;pool.material.uniforms.k.value=f}}
}
