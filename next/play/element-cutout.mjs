import * as T from 'three';

// Clip the rendered captain through the impact axis. The body material stays
// opaque outside the moving cylinder and neither collision nor hit state changes.
export function elementCutout(){
 const rigs=new WeakMap();
 const keys={
  open:'elementWoundOpen', center:'elementWoundCenter', axis:'elementWoundAxis', rim:'elementWoundRim'
 };
 return (hero,wound)=>{
  if(!hero?.userData.bones)return false;
  let rig=rigs.get(hero);
  if(wound&&!rig){
   const uniforms={
    [keys.open]:{value:0},[keys.center]:{value:new T.Vector3()},[keys.axis]:{value:new T.Vector3()},
    [keys.rim]:{value:new T.Color('#ff7731')}
   };
   const patched=new Map();
   hero.traverse(o=>{
    if(!o.isMesh||!o.material)return;
    const patch=material=>{
     if(patched.has(material))return patched.get(material);
     const m=material.clone();
     m.onBeforeCompile=function(shader,renderer){
      material.onBeforeCompile?.call(this,shader,renderer);
      if(!shader.vertexShader.includes('#include <project_vertex>') ||
         !shader.fragmentShader.includes('#include <opaque_fragment>'))return;
      Object.assign(shader.uniforms,uniforms);
      shader.vertexShader='varying vec3 elementWoundWorld;\n'+shader.vertexShader.replace(
       '#include <project_vertex>',
       'elementWoundWorld=(modelMatrix*vec4(transformed,1.0)).xyz;\n#include <project_vertex>');
      shader.fragmentShader=`
       varying vec3 elementWoundWorld;
       uniform float elementWoundOpen;
       uniform vec3 elementWoundCenter,elementWoundAxis,elementWoundRim;
       `+shader.fragmentShader.replace('#include <opaque_fragment>',`
        if(elementWoundOpen>0.001){
         vec3 offset=elementWoundWorld-elementWoundCenter;
         float w=length(offset-elementWoundAxis*dot(offset,elementWoundAxis));
         if(w<elementWoundOpen)discard;
         float edge=1.0-smoothstep(elementWoundOpen,elementWoundOpen+0.14,w);
         outgoingLight=mix(outgoingLight,elementWoundRim*1.6,edge);
        }
        #include <opaque_fragment>`);
     };
     const baseKey=material.customProgramCacheKey?.()||'';
     m.customProgramCacheKey=()=>baseKey+':element-wound-v1';
     patched.set(material,m);return m;
    };
    if(o===hero.userData.sword)return;
    for(let parent=o.parent;parent&&parent!==hero;parent=parent.parent)if(parent===hero.userData.sword)return;
    o.material=Array.isArray(o.material)?o.material.map(patch):patch(o.material);
   });
   rig=uniforms;rigs.set(hero,rig);
  }
  if(!rig)return false;
  const bone=hero.userData.bones['upper'+(wound?.side||'+')];
  const active=wound&&wound.open>.008&&bone;
  rig[keys.open].value=active?.48*wound.open:0;
  if(!active)return false;
  bone.updateWorldMatrix(true,false);
  rig[keys.center].value.set(0,-.13,0).applyMatrix4(bone.matrixWorld);
  rig[keys.axis].value.set(Math.sin(wound.a),.08,-Math.cos(wound.a)).normalize();
  rig[keys.rim].value.set(wound.rim||'#ff7731');
  return true;
 };
}
