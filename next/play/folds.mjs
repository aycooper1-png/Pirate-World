// 096 · Folds in cloth, grain in leather, strands in hair: one picture from Blender (tools/blender/folds.py) for everybody who wears something.
// It lies on the body at rest, so it moves along with arms and legs. Until it has come, or without it, people look as before.
import {TextureLoader,DataTexture,RepeatWrapping,LinearMipmapLinearFilter,NoColorSpace} from 'three';
const FOLDS=1,grey=new DataTexture(new Uint8Array([128,128,128,255]),1,1);grey.needsUpdate=true;
export const folds={value:grey},foldsIn={value:0};let asked=false;globalThis.pirateFolds=()=>foldsIn.value===1;
export function askFolds(base='sculpt/'){
 if(asked||typeof document==='undefined')return;asked=true;
 new TextureLoader().loadAsync(base+'folds.jpg?v='+FOLDS).then(t=>{t.wrapS=t.wrapT=RepeatWrapping;t.colorSpace=NoColorSpace;t.minFilter=LinearMipmapLinearFilter;t.anisotropy=2;t.needsUpdate=true;folds.value=t;foldsIn.value=1}).catch(e=>console.warn('folds: '+e.message))
}
const TIP=`  // how the height changes across the screen tips the surface; the differences are taken for every point, wherever folds end
  highp vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition);highp float hx=dFdx(foldH),hy=dFdy(foldH);
  highp vec3 r1=cross(py,normal),r2=cross(normal,px);highp float area=dot(px,r1);
  if(foldK>0.&&abs(area)>1e-7){
   highp vec3 tip=(hx*r1+hy*r2)*(foldK/area);highp float steep=max(max(abs(tip.x),abs(tip.y)),abs(tip.z));
   if(steep<1e3){tip*=min(1.,.95/max(length(tip),1e-4));normal=normalize(normal-tip);}
  }
`;
// s: the shader in onBeforeCompile, after the finishes (k) are known in <color_fragment>. deep: how far the light bends in the folds.
export function wearFolds(s,deep=1){
 askFolds();s.uniforms.folds=folds;s.uniforms.foldsIn=foldsIn;
 s.vertexShader='varying vec3 restNormal;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n restNormal=normal;');
 s.fragmentShader='varying vec3 restNormal; uniform sampler2D folds; uniform float foldsIn; float foldH=.5,foldK=0.;\n'+s.fragmentShader
 .replace('#include <lights_lambert_fragment>',`
  vec3 bodyNormal=normal;
${TIP}  #include <lights_lambert_fragment>`)
 // Glints and the bright rim follow the body, not every wrinkle.
 .replace('#include <lights_fragment_end>','#include <lights_fragment_end>\n normal=bodyNormal;');
 const at='float k=finishIdV;';
 s.fragmentShader=s.fragmentShader.replace(at,at+`
  float cloth=float(k<.5||k>6.5&&k<7.5),hide=float(abs(k-3.)<.5||abs(k-8.)<.5),strand=float(abs(k-4.)<.5);
  if(foldsIn>.5&&cloth+hide+strand>.5){
   vec3 rn=abs(normalize(restNormal)),q3=restPoint;float side=smoothstep(.35,.65,rn.x/(rn.x+rn.z+1e-4)),size=cloth*.36+hide*.75+strand*.62;
   // sleeves and legs lie to the left and the right, and each has folds of its own
   vec2 a=vec2(q3.x*size+.13*q3.y*cloth,q3.y*size*(cloth*.72+hide+strand*.55)),b=vec2(q3.z*size+.41-.10*q3.y*cloth,a.y+.27);
   vec3 h3=mix(texture2D(folds,a,.5).rgb,texture2D(folds,b,.5).rgb,side);
   float h=dot(h3,vec3(cloth,hide,strand)),near=1.-smoothstep(.05,.16,length(fwidth(q3)));
   foldH=h;foldK=near*(cloth*1.25+hide*.10+strand*.22)*${deep.toFixed(2)}*(1.-.6*smoothstep(.75,.98,rn.y));
   diffuseColor.rgb*=mix(1.,(cloth*(.24+1.46*h)+hide*(.45+1.05*h)+strand*(.30+1.35*h)),.35+.65*near);
  }`)
}

// Skins that bend point by point (a sea serpent, the arms of a squid, the wings of a manta) get wrinkled hide. The geometry needs uv: one round the body, one along it.
export function wearHide(m,round,along,deep=1){
 m.onBeforeCompile=s=>{askFolds();s.uniforms.folds=folds;s.uniforms.foldsIn=foldsIn;s.vertexShader='varying vec2 hideAt;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n hideAt=uv;');
  s.fragmentShader='varying vec2 hideAt; uniform sampler2D folds; uniform float foldsIn; float foldH=.5,foldK=0.;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
  {vec3 a=texture2D(folds,hideAt*vec2(${round.toFixed(2)},${along.toFixed(2)})).rgb,b=texture2D(folds,hideAt.yx*vec2(${(along*.23).toFixed(2)},${(round*1).toFixed(2)})).rgb;foldH=mix(.5,.72*a.g+.28*b.r,foldsIn);foldK=foldsIn*${(.55*deep).toFixed(2)};diffuseColor.rgb*=.42+1.16*foldH;}`)
  .replace('#include <lights_lambert_fragment>','vec3 bodyNormal=normal;\n'+TIP+'\n#include <lights_lambert_fragment>')};
 m.customProgramCacheKey=()=>'hide'+[round,along,deep];return m
}
