// 027 cutlass motion. Uses the CC0 move data
// credited in 040. Existing captain models and gameplay sword are unchanged.
import {Euler,Quaternion,Vector3} from 'three';
import {bones,moves} from './moves-data.js';
import {playMove} from './moves.js';
import {weaponProfile,attackSet} from './weapon-data.js';
const clamp=v=>Math.max(0,Math.min(1,v)),smooth=v=>{v=clamp(v);return v*v*(3-2*v)};
const mix=(a,b,t)=>a+(b-a)*t;
// Keep the consecutive sections of the same take to avoid pose discontinuity.
// Seconds and contact phases are our own, timed for responsive gameplay.
export const ATTACKS=Object.freeze([
 Object.freeze({clip:'combo',from:0,to:.155,seconds:.34,impact:.52,name:'Rising cross'}),
 Object.freeze({clip:'combo',from:.155,to:.34,seconds:.37,impact:.47,name:'Returning sweep'}),
 Object.freeze({clip:'combo',from:.34,to:.63,seconds:.49,impact:.70,name:'Anchor cut'}),
 Object.freeze({clip:'aircut',from:.15,to:.25,seconds:.40,impact:.49,name:'Skyward cut'}),
 Object.freeze({clip:'heavy',from:.25,to:.78,seconds:.66,impact:.32,name:'Mast cut'})
]);
const upper=new Set(['chest','head','upper-','upper+','forearm-','forearm+','hand-','hand+']);
const opposite=b=>/[+-]$/.test(b)?b.slice(0,-1)+(b.endsWith('+')?'-':'+'):b;
const scratch={userData:{bones:Object.fromEntries(bones.map(b=>[b,{quaternion:new Quaternion(),position:new Vector3(),userData:{anchor:new Vector3(0,b==='hips'?3.08:0,0)}}]))}};
const mirrored=new Quaternion(),vertex=new Vector3();
const cache=new WeakMap(),dirs=[];
for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++)for(let z=-1;z<=1;z++)if(x||y||z)dirs.push([x,y,z]);
// Same extrema principle as 036 roll. Cheap per-frame subset, a one-time
// cache per skinned outfit; combat never owns movement or world collisions.
function contactVerts(mesh){
 if(cache.has(mesh))return cache.get(mesh);
 const a=mesh.geometry.attributes,p=a.position,weights=a.skinWeight,indices=a.skinIndex,groups=new Map();
 for(let i=0;i<p.count;i++){
  const ws=[weights.getX(i),weights.getY(i),weights.getZ(i),weights.getW(i)],id=indices.getComponent(i,ws.indexOf(Math.max(...ws)));
  if(!groups.has(id))groups.set(id,dirs.map(()=>[-Infinity,0]));
  const group=groups.get(id),x=p.getX(i),y=p.getY(i),z=p.getZ(i);
  for(let k=0;k<dirs.length;k++){const [a,b,c]=dirs[k],dot=x*a+y*b+z*c;if(dot>group[k][0])group[k]=[dot,i]}
 }
 const list=[...new Set([...groups.values()].flat().map(v=>v[1]))];cache.set(mesh,list);return list
}
function lowest(g,mesh){g.updateMatrixWorld(true);let min=Infinity;for(const i of contactVerts(mesh)){mesh.getVertexPosition(i,vertex).applyMatrix4(mesh.matrixWorld);min=Math.min(min,vertex.y)}return min}
const sets={cutlass:ATTACKS,twins:attackSet(ATTACKS,'twins'),greatblade:attackSet(ATTACKS,'greatblade')};
export const weaponAttacks=id=>Object.hasOwn(sets,id)?sets[id]:ATTACKS;
export function attackPhase(index,elapsed,weapon='cutlass'){
 const p=Number.isInteger(index)&&weaponAttacks(weapon)[index];
 if(!p||!Number.isFinite(elapsed))return null;
 const phase=clamp(elapsed/p.seconds);
 return {p,phase,source:mix(p.from,p.to,phase),impactAt:p.seconds*p.impact,done:elapsed>=p.seconds}
}
// A caller ticks its existing idle/run pose first. Chain=true preserves full
// weight at the segment boundary; blend in/out is explicit, not a wall-clock timer.
export function combatPose(g,index,elapsed,{running=false,air=false,rise=false,chainIn=false,chainOut=false,weight=1,charge=null,weapon='cutlass'}={}){
 const a=attackPhase(index,elapsed,weapon),B=g?.userData?.bones;
 if(!a||!B||!Number.isFinite(weight)||weight<=0||!Object.hasOwn(moves,a.p.clip))return false;
 const {phase,source,p}=a;
 const preparing=charge!==null;
 const blend=clamp(weight)*(preparing?smooth(charge):(chainIn?1:smooth(phase/.17))*(chainOut?1:smooth((1-phase)/.23)));
 if(blend===0)return true;
 const mesh=g.children?.find(o=>o.isSkinnedMesh);
 const before=!running&&!air&&mesh?lowest(g,mesh):null;
 if(!playMove(scratch,p.clip,preparing?source*mix(.25,1,charge):source,1))return false;
 for(const k of bones){
  if((running||air)&&!upper.has(k))continue;
  const q=scratch.userData.bones[opposite(k)].quaternion;
  // Reflect X, interchange left/right; keep the existing hand+ sword.
  mirrored.set(q.x,-q.y,-q.z,q.w);
  B[k]?.quaternion.slerp(mirrored,blend);
 }
 if(index===0&&phase>.70){
  const follow=Math.sin(Math.PI*(phase-.70)/.30)*blend;
  B['forearm+']?.rotateX(.24*follow);
  B['hand+']?.rotateZ(.18*follow);
 }
 if(weapon==='twins'){
  const active=Math.sin(Math.PI*phase)*blend, lead=index===1?-1:1, sweep=phase*2-1;
  B.chest?.rotateY(lead*active*.25);
  B['upper-']?.rotateX((-1.05+.65*sweep)*active);B['upper-']?.rotateY((-1.2+2.2*sweep)*active);
  B['forearm-']?.rotateX(-.19*active);B['hand-']?.rotateZ(-.22*active);
  if(index===1){B['upper+']?.rotateY(-.48*active);B['upper-']?.rotateY(1.05*active)}
  if(index===4){B['upper-']?.rotateY(-.7*active);B['upper+']?.rotateY(.65*active)}
 }
 if(air){
  const tuck=Math.sin(Math.PI*phase)*blend;
  B['thigh+']?.rotateX(-.64*tuck);B['thigh-']?.rotateX(-.48*tuck);
  B['shin+']?.rotateX(.82*tuck);B['shin-']?.rotateX(.62*tuck);
  B.chest?.rotateX((.40*phase-.19)*tuck);
 }
 if(rise){
  const spring=1-smooth(phase/.42);
  B.chest?.rotateX(.28*spring);B['forearm+']?.rotateX(.22*spring);
 }
 if(!running&&!air&&B.hips){
  const y=scratch.userData.bones.hips.position.y-3.08;
  B.hips.position.y+=Math.max(-1,Math.min(1,y))*blend;
  if(mesh){let after=lowest(g,mesh);if(Number.isFinite(after)&&Number.isFinite(before))g.position.y+=before-after}
 }
 if(weapon==='greatblade'){
  // Raise the steel into view early, returning to the original contact path.
  if(index===2||index===4){const high=preparing?blend:blend*(1-smooth((phase-(p.impact-.27))/.14));raiseGreatblade(g,high)}
  greatGrip(g,blend);
 }
 return true
}
// A two-bone CCD hold keeps the off hand near the extended hilt. No arm
// stretching or altering the model's rest lengths, and all sampling uses this pose.
const aimFrom=new Vector3(),aimTo=new Vector3(),aimPivot=new Vector3(),aimWorld=new Quaternion(),aimParent=new Quaternion(),aimDelta=new Quaternion(),gripTarget=new Vector3();
function raiseGreatblade(g,amount){
 if(amount<=0)return;
 const b=g.userData.bones,hand=b['hand+'];if(!hand?.parent)return;
 b['upper+']?.rotateX(-.40*amount);b['forearm+']?.rotateX(-.32*amount);
 g.updateMatrixWorld(true);
 hand.getWorldQuaternion(aimWorld);aimFrom.set(0,0,1).applyQuaternion(aimWorld);
 g.getWorldQuaternion(aimParent);aimTo.set(.16,.96,-.12).normalize().applyQuaternion(aimParent);
 aimDelta.setFromUnitVectors(aimFrom.normalize(),aimTo.normalize());
 hand.parent.getWorldQuaternion(aimParent).invert();
 aimWorld.premultiply(aimDelta).premultiply(aimParent);hand.quaternion.slerp(aimWorld,amount);
}
function greatGrip(g,blend=1){
 const b=g.userData.bones,left=b['hand-'],right=b['hand+'];if(!left||!right)return;
 g.updateMatrixWorld(true);gripTarget.set(.03,-.2,-.72);right.localToWorld(gripTarget);
 for(let pass=0;pass<4;pass++)for(const key of ['forearm-','upper-']){
  const joint=b[key];if(!joint?.parent)continue;
  joint.getWorldPosition(aimPivot);left.getWorldPosition(aimFrom).sub(aimPivot);aimTo.copy(gripTarget).sub(aimPivot);
  if(aimFrom.lengthSq()<.001||aimTo.lengthSq()<.001)continue;
  aimDelta.setFromUnitVectors(aimFrom.normalize(),aimTo.normalize());joint.getWorldQuaternion(aimWorld);joint.parent.getWorldQuaternion(aimParent).invert();
  aimWorld.premultiply(aimDelta).premultiply(aimParent);joint.quaternion.slerp(aimWorld,Math.min(1,blend*.85));joint.updateMatrixWorld(true)
 }
}
export function weaponHoldPose(g,weapon){if(weapon==='greatblade')greatGrip(g,1)}
// Actual sword geometry from stage: base, edge and tip in the hand's frame.
// The live integrator will attach the blade there and sweep these endpoints,
// not draw an imaginary slash disconnected from the weapon.
export function combatBlade(g,weapon='cutlass',side='+'){
 const hand=g?.userData?.bones?.['hand'+side];if(!hand)return null;
 const z=weaponProfile(weapon).scale[2],x=side==='+'?.03:-.03;
 g.updateMatrixWorld(true);
 return {side,base:hand.localToWorld(new Vector3(x,-.2,.1)),tip:hand.localToWorld(new Vector3(x,-.2,.1+3.45*z))}
}
export function combatBlades(g,weapon='cutlass'){
 return (weapon==='twins'?['+','-']:['+']).map(side=>combatBlade(g,weapon,side)).filter(Boolean)
}

// Use separate fight motions for the two human opponents and the captain's guard.
const upperJoints=[...upper];
// On guard, readable from behind: knees bent, shoulders turned, sword arm high. hit: 1 as a blow lands, fading to 0.
const stance=new Quaternion(),angles=new Euler();
export function cutlassGuardPose(g,{held=1,hit=0,walking=false,weapon='cutlass'}={}){
 playMove(g,'block',.63,.83,upperJoints);
 const B=g.userData.bones;if(!B)return;const w=smooth(held/.12),k=hit*hit,
  turn=(name,x,y=0,z=0)=>{if(B[name])B[name].quaternion.slerp(stance.setFromEuler(angles.set(x,y,z)),w)};
 if(!walking){turn('thigh+',-.62-.10*k,0,.16);turn('shin+',.86+.12*k);turn('thigh-',.20+.16*k,0,-.20);turn('shin-',.60)}
 if(weapon==='greatblade')return;
 turn('chest',.16-.24*k,-.34);turn('head',-.10+.12*k,.30);
 turn('upper+',-1.34+.34*k,-.10,.44);turn('forearm+',-.92-.30*k,0,0);
 if(weapon==='twins'){turn('upper-',-1.34+.34*k,.10,-.44);turn('forearm-',-.92-.30*k)}else{turn('upper-',-.50,0,-.62);turn('forearm-',-1.05)}
}
// Where the blade lies then: slanting up across the body, the point above the other shoulder. In the captain's own frame, +z ahead.
export const guardBlade=(side,hit=0)=>new Vector3((side==='+'?-1:1)*.80,.66-.18*hit*hit,.20-.20*hit);
export function cutlassReaction(g,elapsed,fall=false,direction=1){
 const length=fall?.64:.31;
 const progress=Math.max(0,Math.min(1,elapsed/length));
 if(progress>=1)return;
 const mesh=g.children.find(o=>o.isSkinnedMesh);
 const before=mesh&&fall?lowest(g,mesh):0,position=g.position.y;
 playMove(g,fall?'thrown':'hit',.06+.82*progress,Math.sin(Math.PI*progress),fall?undefined:upperJoints);
 const chest=g.userData.bones?.chest;
 if(chest)chest.rotation.z+=direction*Math.sin(Math.PI*progress)*(fall?.14:.24);
 if(mesh&&fall){
  const moved=lowest(g,mesh);
  g.position.y=position+(Number.isFinite(moved)?Math.max(-1.4,Math.min(2.5,before-moved)):0)
 }
}
export function opponentCutlassPose(g,time,wind,style){
 if(wind)playMove(g,'block',.12+.45*wind,Math.min(.88,wind*2),upperJoints);
 else if(time>=0&&time<.28){
  const t=time/.28;
  playMove(g,style==='duelist'?'cut2':'cut1',.30+.49*t,1-smooth((t-.64)/.36),upperJoints);
 }
}
