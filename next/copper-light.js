// Copperflash demo only. One pooled, camera-facing, ribbon mesh.
// The thin white core sits inside a low-opacity blue halo and copper edge.
import * as T from 'three';
const tau=Math.PI*2,clamp=v=>Math.max(0,Math.min(1,v));
const random=(seed,i)=>{const x=Math.sin(seed*12.9898+i*78.233)*43758.5453;return x-Math.floor(x)};
const point=(x,y,z)=>({x,y,z});
const dist=(a,b)=>Math.hypot(b.x-a.x,b.y-a.y,b.z-a.z);
export const MAX_SEGMENTS=256;
export function copperArcs(C,origin,t,height,blocked=()=>false){
 const out=[];if(!C)return out;
 const epoch=Math.floor(t*24),seed=epoch+1;
 function zig(a,b,n,amp,width,alpha,s,fork=false){
  let last=a;
  const taper=k=>Math.min(1,.035+4*(1-k));
  for(let i=1;i<=n;i++){
   const k=i/n,f=i===n?0:amp*Math.sin(Math.PI*k);
   const q=i===n?b:point(a.x+(b.x-a.x)*k+(random(s,i*3)-.5)*f,a.y+(b.y-a.y)*k+(random(s,i*3+1)-.5)*f,a.z+(b.z-a.z)*k+(random(s,i*3+2)-.5)*f);
   if(dist(last,q)>.001&&out.length<MAX_SEGMENTS)out.push({a:last,b:q,width:width*taper((i-1)/n),endWidth:width*taper(k),alpha,endAlpha:alpha*Math.min(1,.035+5*(1-k))});
   if(fork&&i===Math.ceil(n*.5)){
    const q2=point(q.x+(b.x-q.x)*.6+(random(s,81)-.5)*2,q.y+(b.y-q.y)*.7+(random(s,83)-.5)*2,q.z+(b.z-q.z)*.6+(random(s,82)-.5)*2);
    zig(q,q2,2,amp*.54,width*.58,alpha*.82,s+77);
   }last=q;
  }
 }
 if(C.active){
  // 10 irregular body-to-world branches. Clip a long arm to the first solid,
  // so the branches appear to attach to nearby walls as well as the ground.
  for(let i=0;i<10;i++){
   const s=seed*17+i*71,angle=i*tau/10+(random(s,3)-.5)*.5;
   const h=origin.y+[.6,2.1,3.3,4.7,5.8][i%5];
   const a=point(origin.x+Math.cos(angle)*.7,h,origin.z+Math.sin(angle)*.7);
   const radius=5.4+random(s,4)*7.9;let r=radius,hit=false;
   for(let q=1.3;q<radius;q+=.6)if(blocked(origin.x+Math.cos(angle)*q,origin.z+Math.sin(angle)*q)){r=q;hit=true;break}
   const x=origin.x+Math.cos(angle)*r,z=origin.z+Math.sin(angle)*r;
   const y=height(x,z)+ (hit?2.2+random(s,7)*3.8:i%4===0?3.2: .27);
   zig(a,point(x,y,z),5,2.3,.41+random(s,8)*.19,.86+random(s,9)*.14,s,i%2===0);
  }
 }
 for(const [i,p] of C.trail.entries()){
  const a=point(p.a.x,height(p.a.x,p.a.z)+3.2,p.a.z),b=point(p.b.x,height(p.b.x,p.b.z)+3.2,p.b.z);
  const alpha=clamp(p.life/.48),n=Math.min(18,Math.max(6,Math.ceil(dist(a,b)/2)));
  // The circuit keeps every completed hop in place; regenerate the fine
  // detail, not the endpoints, to leave a coherent afterimage.
  zig(a,b,n,2.1,.72,alpha,seed*13+i*193,true);
  if(C.large)zig(a,b,n,3.3,.31,alpha*.82,seed*29+i*193,true);
 }
 return out
}
export function copperLight(scene){
 const geometry=new T.BufferGeometry(),pos=new Float32Array(MAX_SEGMENTS*18),uv=new Float32Array(MAX_SEGMENTS*12),opacity=new Float32Array(MAX_SEGMENTS*6);
 const pa=new T.BufferAttribute(pos,3).setUsage(T.DynamicDrawUsage),ua=new T.BufferAttribute(uv,2).setUsage(T.DynamicDrawUsage),oa=new T.BufferAttribute(opacity,1).setUsage(T.DynamicDrawUsage);
 geometry.setAttribute('position',pa);geometry.setAttribute('uv',ua);geometry.setAttribute('strength',oa);
 const material=new T.ShaderMaterial({transparent:true,depthWrite:false,depthTest:true,side:T.DoubleSide,blending:T.NormalBlending,toneMapped:false,
 vertexShader:'attribute float strength; varying vec2 v; varying float a; void main(){v=uv;a=strength;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec2 v;varying float a;void main(){
 float x=abs(v.x);
 float core=1.-smoothstep(.19,.36,x);
 float blue=1.-smoothstep(.34,.82,x);
 float edge=(1.-smoothstep(.77,1.,x))*.27;
 float copper=smoothstep(.64,.71,x)*(1.-smoothstep(.76,.87,x))*.25;
 float end=smoothstep(0.,.035,v.y)*(1.-smoothstep(.965,1.,v.y));
 vec3 c=mix(vec3(.12,.32,.61),vec3(.47,.77,1.),blue);
 c=mix(c,vec3(1.,.66,.37),copper);
 c=mix(c,vec3(1.,.995,.98),core);
 gl_FragColor=vec4(c,a*end*max(edge,max(core,blue*.71))); }`});
 const mesh=new T.Mesh(geometry,material);mesh.frustumCulled=false;mesh.visible=false;mesh.renderOrder=5;scene.add(mesh);
 const a=new T.Vector3(),b=new T.Vector3(),d=new T.Vector3(),side=new T.Vector3(),view=new T.Vector3(),mid=new T.Vector3();
 let glowing=null,original=null;
 function restore(){if(glowing){glowing.emissive.copy(original.color);glowing.emissiveIntensity=original.intensity;glowing=null;original=null}}
 function update(C,hero,cam,t,height,blocked){
  const active=!!C?.active;const current=hero?.children.find(o=>o.isSkinnedMesh)?.material;
  if(glowing&&(!active||glowing!==current))restore();
  if(active&&current?.emissive){
   if(!glowing){glowing=current;original={color:current.emissive.clone(),intensity:current.emissiveIntensity}}
   current.emissive.setRGB(.65,.85,1);current.emissiveIntensity=.52+(C.flash||0)*2.5;
  }
  const arcs=copperArcs(C,hero.position,t,height,blocked);let n=0;
  for(const o of arcs){
   a.set(o.a.x,o.a.y,o.a.z);b.set(o.b.x,o.b.y,o.b.z);d.subVectors(b,a);
   mid.addVectors(a,b).multiplyScalar(.5);view.subVectors(cam.position,mid);
   side.crossVectors(d,view);if(side.lengthSq()<1e-8)side.crossVectors(d,new T.Vector3(0,1,0));
   if(side.lengthSq()<1e-8)continue;
   side.normalize(); // halo half width; core ~1/5.
   const corners=[[a,-1,-1,0],[a,1,1,0],[b,1,1,1],[a,-1,-1,0],[b,1,1,1],[b,-1,-1,1]];
   for(const [p,k,u,v] of corners){
    const w=k*(v?o.endWidth:o.width);
    pos[3*n]=p.x+side.x*w;pos[3*n+1]=p.y+side.y*w;pos[3*n+2]=p.z+side.z*w;
    uv[2*n]=u;uv[2*n+1]=v;opacity[n]=v?o.endAlpha:o.alpha;n++
   }
  }
  geometry.setDrawRange(0,n);pa.needsUpdate=ua.needsUpdate=oa.needsUpdate=true;mesh.visible=n>0;
  return {segments:n/6,heroCharged:!!glowing,flash:C?.flash||0,trail:C?.trail.length||0}
 }
 return {update,restore,mesh}
}

