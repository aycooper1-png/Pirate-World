// Clip only outside-world fragments intersecting the actual moving own hull.
// Coordinates reconstructed at the render target, so all exterior materials
// (including displaced water, foam, instanced plants and custom shaders) use
// the same full inverse hull transform. Never clip the captain or ship.
import * as T from 'three';
import {RIBS,upperSurface,ribAt} from './cutter-interior.mjs';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export function inProtectedHull(x,y,z){
 if(z<-8.62||z>9.02||y<-1.43||y>7.8)return false;
 const r=ribAt(clamp(z,-8.6,9)),h=clamp((y+1.3)/(r.y+1.3),0,1);
 const width=r.w*(.47+.45*h+.49*Math.sin(Math.PI*h)*(.59+h*.75))+.065;
 if(y<=r.y+.09&&Math.abs(x)<=width)return true;
 // The raised stern and actual walkable main deck, with standing clearance.
 const walk=upperSurface(x,z);return walk!=null&&y>=r.y-.10&&y<=walk+2.15;
}
function glNumber(n){const s=String(n);return s.includes('.')?s:s+'.';}
const rib=RIBS.map(([z,w,y])=>[z,w,y].map(glNumber));
const profile=rib.slice(1).map(([z,w,y],i)=>{
 const [a,b,c]=rib[i];return `${i?'else ':''}if(p.z<=${z}){float u=clamp((p.z-(${a})) / (${z}-(${a})),0.,1.); w=mix(${b},${w},u);top=mix(${c},${y},u);}`
}).join('\n');
const shaderCode=`
uniform mat4 pirateNdcToHull;
uniform vec2 pirateHullPixels;
uniform vec2 pirateHullDepth;
uniform float pirateHullDebug;
bool pirateInsideHull(vec3 p){
 if(p.z< -8.62||p.z>9.02||p.y< -1.43||p.y>7.8)return false;
 float w=0.,top=3.85;
 ${profile}
 float h=clamp((p.y+1.3)/(top+1.3),0.,1.);
 float width=w*(.47+.45*h+.49*sin(3.14159265*h)*(.59+h*.75))+.065;
 if(p.y<=top+.09&&abs(p.x)<=width)return true;
 float deck=-100.;
 if(p.z>=-8.03&&p.z<=-3.84&&abs(p.x)<=2.05) deck=5.62;
 else if(p.z>=-4.05&&p.z<=-1.04&&p.x>=.74&&p.x<=1.84)deck=min(5.62,2.35+(-1.04-p.z)*1.12);
 else if(p.z>=-1.15&&p.z<=6.1){
  float dw=p.z<2.9?2.65:2.65-(p.z-2.9)*.43;
  if(abs(p.x)<=dw&&!(abs(p.x)<.61&&abs(p.z)<.63))
    deck=p.z<=-1.?1.90:p.z<=2.9?1.85+(p.z+1.)*.028:1.96+(p.z-2.9)*.165;
 }
 return deck> -99.&&p.y>=top-.10&&p.y<=deck+2.15;
}
bool pirateClipFragment(){
 if(gl_FragCoord.z<pirateHullDepth.x||gl_FragCoord.z>pirateHullDepth.y)return false;
 vec4 ndc=vec4(gl_FragCoord.xy/pirateHullPixels*2.-1.,gl_FragCoord.z*2.-1.,1.);
 vec4 h=pirateNdcToHull*ndc;
 return abs(h.w)>.000001&&pirateInsideHull(h.xyz/h.w);
}
`;
const main=/void\s+main\s*\(\s*(?:void)?\s*\)\s*\{/;
export function patchFragment(source){
 if(!main.test(source))throw Error('Exterior material has no GLSL main');
 return source.replace(main,m=>shaderCode+'\n'+m+'\n if(pirateClipFragment()){if(pirateHullDebug>.5){gl_FragColor=vec4(1.,0.,1.,1.);return;}discard;}\n');
}
export function cutterExteriorClip(){
 const inverse=new T.Matrix4(),ndc=new T.Matrix4(),pixels=new T.Vector2(),depth=new T.Vector2(),debug={value:0};
 const uniforms={pirateNdcToHull:{value:ndc},pirateHullPixels:{value:pixels},pirateHullDepth:{value:depth},pirateHullDebug:debug};
 const materials=new WeakMap(),changed=[],cloned=new Set(),local=new T.Vector3(),proj=new T.Vector3(),sphere=new T.Sphere();
 let stats={active:false,objects:0,materials:0,custom:0,debug:0};
 function clone(source){
   let entry=materials.get(source);
   if(!entry){
     const m=source.clone();m.userData=source.userData;
     const original=source.onBeforeCompile,cache=source.customProgramCacheKey.bind(source);
     m.onBeforeCompile=(shader,renderer)=>{original.call(source,shader,renderer);Object.assign(shader.uniforms,uniforms);shader.fragmentShader=patchFragment(shader.fragmentShader)};
     m.customProgramCacheKey=()=>cache()+'|dry-cutter-155';
     if(m.isShaderMaterial){m.uniforms={...source.uniforms,...uniforms};}
     entry={m,v:source.version};materials.set(source,entry);
   }
   const {m}=entry;
   if(entry.v!==source.version){entry.v=source.version;m.needsUpdate=true;}
   for(const key of ['opacity','transparent','depthWrite','depthTest','alphaTest','visible','side','wireframe','blending','polygonOffset','polygonOffsetFactor','polygonOffsetUnits','emissiveIntensity','roughness','metalness','size'])if(key in source)m[key]=source[key];
   for(const key of ['color','emissive'])if(source[key]&&m[key])m[key].copy(source[key]);
   if(m.isShaderMaterial){for(const key in source.uniforms)m.uniforms[key]=source.uniforms[key];}
   return m;
 }
 // The projected depth range rejects distant pixels before evaluating the rib profile.
 function setup(boat,cam,renderer){
   boat.updateWorldMatrix(true,false);cam.updateMatrixWorld();
   inverse.copy(boat.matrixWorld).invert();ndc.multiplyMatrices(inverse,cam.matrixWorld).multiply(cam.projectionMatrixInverse);
   const target=renderer.getRenderTarget();pixels.set(target?target.width:renderer.domElement.width,target?target.height:renderer.domElement.height);
   let min=1,max=0;
   for(const x of [-4.8,4.8])for(const y of [-1.5,8])for(const z of [-8.7,9.1]){
     proj.set(x,y,z).applyMatrix4(boat.matrixWorld).applyMatrix4(cam.matrixWorldInverse);
     if(proj.z>=-cam.near){min=0;continue;}
     proj.applyMatrix4(cam.projectionMatrix);const d=proj.z*.5+.5;min=Math.min(min,d);max=Math.max(max,d);
   }
   depth.set(Math.max(0,min-.0002),Math.min(1,max+.0002));
 }
 function begin(scene,boat,cam,renderer,exempt,enabled){
   stats={active:!!enabled,objects:0,materials:0,custom:0,debug:debug.value};if(!enabled)return;
   setup(boat,cam,renderer);scene.updateMatrixWorld();
   cloned.clear();
   const skip=new Set(exempt.filter(Boolean));skip.add(boat);
   function visit(o){
     if(skip.has(o)||!o.visible)return;
     if(o.material&&o.geometry){
       // Ordinary rigid meshes far from the ship cannot enter it. Displaced
       // shader surfaces, animated bodies and particle systems bypass this cull.
       let relevant=true;const g=o.geometry,ms=Array.isArray(o.material)?o.material:[o.material];
       if(o.isMesh&&!o.isSkinnedMesh&&!o.isInstancedMesh&&!ms.some(m=>m.isShaderMaterial)){
         if(!g.boundingSphere)g.computeBoundingSphere();if(g.boundingSphere){
           sphere.copy(g.boundingSphere).applyMatrix4(o.matrixWorld);
           local.copy(sphere.center).applyMatrix4(inverse);
           const r=sphere.radius/boat.scale.x;relevant=local.x+r>=-4.8&&local.x-r<=4.8&&local.y+r>=-1.5&&local.y-r<=8&&local.z+r>=-8.7&&local.z-r<=9.1;
         }
       }
       if(relevant){
         const src=o.material;const next=ms.map(m=>{if(m.isShaderMaterial)stats.custom++;cloned.add(m);return clone(m)});
         changed.push([o,src]);o.material=Array.isArray(src)?next:next[0];stats.objects++;
       }
     }
     for(const c of o.children)visit(c);
   }
   for(const o of scene.children)visit(o);stats.materials=cloned.size;
 }
 function end(){for(let i=changed.length-1;i>=0;i--){const [o,m]=changed[i];o.material=m}changed.length=0;}
 return {begin,end,probe:()=>({...stats,depth:depth.toArray(),pixels:pixels.toArray()}),debug:v=>debug.value=v?1:0,inside:p=>inProtectedHull(...p)};
}
