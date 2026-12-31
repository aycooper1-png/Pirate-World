import * as T from 'three';

// Clip the rendered captain through the impact axis. The body material stays
// opaque outside the moving cylinder and neither collision nor hit state changes.
export function elementCutout(){
 const rigs=new WeakMap();
 const keys={
  open:'elementWoundOpen', center:'elementWoundCenter', axis:'elementWoundAxis', rim:'elementWoundRim', grit:'elementWoundGrit'
 };
 return (hero,wound)=>{
  if(!hero?.userData.bones)return false;
  let rig=rigs.get(hero);
  if(wound&&!rig){
   const uniforms={
    [keys.open]:{value:[0,0,0]},[keys.center]:{value:Array.from({length:3},()=>new T.Vector3())},
    [keys.axis]:{value:Array.from({length:3},()=>new T.Vector3())},
    [keys.rim]:{value:new T.Color('#ff7731')},[keys.grit]:{value:[0,0,0]}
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
       uniform float elementWoundOpen[3],elementWoundGrit[3];
       uniform vec3 elementWoundCenter[3],elementWoundAxis[3],elementWoundRim;
       `+shader.fragmentShader.replace('#include <opaque_fragment>',`
        for(int i=0;i<3;i++){
         float opened=elementWoundOpen[i];
         if(opened>0.001){
          vec3 direction=elementWoundAxis[i];
          vec3 offset=elementWoundWorld-elementWoundCenter[i];
          vec3 rim=offset-direction*dot(offset,direction);
          float w=length(rim),grit=elementWoundGrit[i];
          if(grit>0.0){
           float a=atan(rim.y,dot(rim,vec3(direction.z,0.0,-direction.x)));
           w+=0.022*sin(a*12.0-grit*9.0);
          }
          if(w<opened)discard;
          float edge=1.0-smoothstep(opened,opened+0.13,w);
          vec3 rimLight=elementWoundRim*(grit>0.0?1.18+0.32*sin(w*46.0-grit*7.5):1.6);
          outgoingLight=mix(outgoingLight,rimLight,edge);
         }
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
  const wounds=Array.isArray(wound)?wound:[wound];
  let active=0;
  for(let i=0;i<3;i++){
   const mark=wounds[i],bone=hero.userData.bones['upper'+(mark?.side||'+')];
   rig[keys.open].value[i]=0;
   rig[keys.grit].value[i]=0;
   if(!mark||mark.open<=.008||!bone)continue;
   active++;
   const radius=(Number.isFinite(mark.height)?.31:.48)*(mark.grain?1.33:1);
   rig[keys.open].value[i]=radius*mark.open;
   rig[keys.grit].value[i]=mark.grain?.01+(mark.age||0):0;
   bone.updateWorldMatrix(true,false);
   const center=rig[keys.center].value[i];
   center.set(0,-.13,0).applyMatrix4(bone.matrixWorld);
   const a=mark.a;
   if(Number.isFinite(mark.height)){
    const lateral=Math.max(-.56,Math.min(.56,mark.lateral||0));
    center.set(hero.position.x+Math.cos(a)*lateral,hero.position.y+Math.max(2.12,Math.min(4.72,mark.height)),
     hero.position.z+Math.sin(a)*lateral);
   }
   rig[keys.axis].value[i].set(Math.sin(a),.08,-Math.cos(a)).normalize();
   rig[keys.rim].value.set(mark.rim||'#ff7731');
  }
  return active;
 };
}
