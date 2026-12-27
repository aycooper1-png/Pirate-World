// Trial 043. Pose the captain and collision sweep from the same movement clips.
import {Quaternion,Vector3} from 'three';
import {weaponHoldPose} from './combat-pose.js';
import {applyStudyPose,sequences} from './tools/one-movement-poses.js';

const {PI,sin,max,min}=Math;
const clamp=x=>max(0,min(1,x)),ease=x=>{const t=clamp(x);return t*t*(3-2*t)};
const [jump,runJump,,tumble,spring,rise,turn,drop]=sequences;
const axis=new Vector3(0,1,0);
const direction=new Vector3(),blade=new Vector3();
const world=new Quaternion(),parent=new Quaternion(),rotation=new Quaternion();

function directBlade(g,bone,x,y,z,strength){
 const hand=g.userData.bones[bone];
 g.getWorldQuaternion(parent);
 direction.set(x,y,z).normalize().applyQuaternion(parent);
 hand.getWorldQuaternion(world);
 blade.set(0,0,1).applyQuaternion(world);
 rotation.setFromUnitVectors(blade,direction);
 hand.parent.getWorldQuaternion(parent).invert();
 world.premultiply(rotation).premultiply(parent);
 hand.quaternion.slerp(world,strength)
}

export function movementAttackPose(g,pose,facing){
 const {mode,weapon,impact}=pose;
 const phase=clamp(pose.phase);
 const split=clamp(impact??.5),before=min(1,phase/max(.01,split)),after=clamp((phase-split)/max(.01,1-split));
 let clip,progress,spin=0;
 if(mode==='rise'){clip=rise;progress=(2+5*phase)/7}
 else if(mode==='turn'){
  clip=turn;progress=phase;
  spin=2*PI*ease(phase/max(.25,split));
 }else if(mode==='drop'){
  clip=drop;
  progress=(phase<split?before*4:4+after*3)/7;
 }else return false;
 applyStudyPose(g,clip,progress,weapon);
 g.rotateOnWorldAxis(axis,facing+spin);
 const b=g.userData.bones;
 if(mode==='turn'){
  b.scarf.rotation.y=-sin(PI*before)*.9;
  b.tip.rotation.y=-sin(PI*before)*1.12;
  if(b.cape){b.cape.rotation.z=-sin(PI*before)*.6;b.hem.rotation.x=.68*sin(PI*before)}
 }
 if(mode==='rise'){
  // Low blade behind the hip, then through the forward contact, then high.
  const reach=ease(before);
  directBlade(g,'hand+',.25-.16*reach,-.72+.94*reach+.75*ease(after),-.65+1.63*reach-.75*ease(after),.83);
  if(weapon==='twins')directBlade(g,'hand-',-.3,-.25+.72*phase,.75,.7)
 }
 if(mode==='turn'){
  const show=sin(phase*PI);
  directBlade(g,'hand+',.75*(1-before),.11,.56+.43*before,show);
  if(weapon==='twins')directBlade(g,'hand-',-.7*(1-before),.15,.7,show)
 }
 if(weapon==='greatblade'&&(mode==='rise'||mode==='turn'))weaponHoldPose(g,weapon);
 return true
}

export function movementAirPose(g,motion,flight,facing,elapsed){
 const kind=motion?.kind;
 let clip,phase;
 if(kind==='jump'||kind==='run-jump'){
  if(!flight)return false;
  clip=kind==='jump'?jump:runJump;phase=flight.phase*.88
 }else if(kind==='spring'){
  if(!flight)return false;
  clip=spring;phase=(3+4*flight.phase)/7
 }else if(kind==='tumble'&&flight){clip=tumble;phase=min(2/7,flight.phase/3)}
 else if(kind==='land'&&elapsed<.17){clip=jump;phase=(6+elapsed/.17)/7}
 else return false;
 applyStudyPose(g,clip,phase,'cutlass');
 g.rotateOnWorldAxis(axis,facing);
 return true
}

// Cache the pose from the last rendered frame. Temporary blade contact samples
// never overwrite it. Captains changing outfit get a fresh capture.
export function movementBlend(){
 let previous=null,source=null,stamp=null;
 return {
  apply(g,motion,time){
   if(stamp!==motion){stamp=motion;source=previous?.g===g?previous:null}
   const age=time-(motion?.at??-Infinity);
   if(!source||source.g!==g||age<0||age>=.10)return false;
   const t=ease(age/.10),bones=g.userData.bones;
   g.quaternion.slerp(source.root,1-t);
   for(const key in source.joints)bones[key].quaternion.slerp(source.joints[key],1-t);
   bones.hips.position.y+=(source.hip-bones.hips.position.y)*(1-t);
   return true
  },
  capture(g){
   const bones=g.userData.bones;
   if(previous?.g!==g)previous={g,root:new Quaternion(),joints:Object.fromEntries(Object.keys(bones).map(k=>[k,new Quaternion()]))};
   // A new transition must not overwrite its own starting pose.
   if(previous===source)previous={g,root:new Quaternion(),joints:Object.fromEntries(Object.keys(bones).map(k=>[k,new Quaternion()]))};
   previous.root.copy(g.quaternion);previous.hip=bones.hips.position.y;
   for(const key in bones)previous.joints[key].copy(bones[key].quaternion)
  }
 }
}
