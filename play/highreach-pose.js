import {Mesh,MeshStandardMaterial,TorusGeometry} from 'three';
import {beat,ease} from './beast-performance.js';

export function highreachCostume(){
 const outfits=new WeakMap();
 let previous;
 function get(group){
  if(outfits.has(group))return outfits.get(group);
  const bones=group.userData.bones;
  const joints=['upper-','upper+','forearm-','forearm+','shin-','shin+'];
  const shades=[new MeshStandardMaterial({color:0xe3ae66,emissive:0x804219,emissiveIntensity:.65}),
   new MeshStandardMaterial({color:0xae7539,roughness:.46,metalness:.48})];
  const seams=joints.flatMap(name=>shades.map((material,index)=>{
   const radius=name.startsWith('upper')?.39:name.startsWith('forearm')?.285:.28;
   const mesh=new Mesh(new TorusGeometry(radius,.028,6,18),material);
   mesh.position.y=-.17-index*.15;mesh.rotation.x=Math.PI/2;
   mesh.visible=false;bones[name].add(mesh);
   return {name,mesh};
  }));
  const kit={group,bones,seams,scale:group.scale.clone(),sizes:joints.map(name=>[name,bones[name].scale.clone()])};
  outfits.set(group,kit);
  return kit;
 }
 return (group,state,cue)=>{
  if(previous){
   previous.group.scale.copy(previous.scale);
   for(const [name,scale] of previous.sizes)previous.bones[name].scale.copy(scale);
   for(const {mesh} of previous.seams)mesh.visible=false;
   previous=null;
  }
  if(!group||!state||!state.giant&&!state.action&&!state.anchor)return;
  const kit=get(group),b=kit.bones;
  previous=kit;
  if(state.giant){group.scale.multiplyScalar(3);group.scale.x*=1.10;b['upper-'].rotation.z-=.14;b['upper+'].rotation.z+=.14}
  if(state.action){
   const {mode,elapsed,duration}=state.action,u=Math.min(1,elapsed/duration),pulse=Math.sin(Math.PI*u);
   if(mode==='leap'){
    b.chest.rotation.x+=.28*pulse;
    for(const side of ['-','+']){
     b['upper'+side].rotation.x-=.63*pulse;
     b['forearm'+side].rotation.x-=.38*pulse;
     b['thigh'+side].rotation.x-=.62*pulse;
     b['shin'+side].rotation.x+=1.18*pulse;
    }
   }else{
    b.chest.rotation.y+=(mode==='sweep'?-.68:-.34)*pulse;
    b['upper+'].rotation.x-=.84*pulse;b['forearm+'].rotation.x-=.63*pulse;
    if(mode==='shoulder')b['upper+'].scale.set(1+.48*pulse,1+.1*pulse,1+.42*pulse);
   }
  }
  if(state.giant&&!state.action&&cue){
   const {kind,phase}=cue;
   const crouch=kind==='land'?beat(phase,.13,.69):kind==='guard'?.46:kind==='change'?1-ease(phase):0;
   const hurt=kind==='hurt'?beat(phase,.1,.54):0;
   const strike=kind==='strikeHeavy'?beat(phase,.49,.37):kind==='strikeQuick'?beat(phase,.29,.46):0;
   b.hips.position.y-=.63*crouch;
   b.chest.rotation.x+=.36*crouch-.25*hurt;
   b.chest.rotation.y+=.33*strike;
   b.head.rotation.z+=.18*hurt;
   for(const side of ['-','+']){
    b['thigh'+side].rotation.x-=.35*crouch;
    b['shin'+side].rotation.x+=.67*crouch;
   }
  }
  if(state.anchor)b['shin-'].scale.set(1.32,1,1.32);
  for(const {name,mesh} of kit.seams)mesh.visible=state.giant||state.action?.mode==='shoulder'&&['upper+','forearm+'].includes(name)||!!state.anchor&&name==='shin-';
 };
}
