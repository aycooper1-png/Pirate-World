// 027 animation sketch, not yet wired to live combat. Uses the CC0 move data
// credited in 040. Existing captain models and gameplay sword are unchanged.
import {Quaternion,Vector3} from 'three';
import {bones,moves} from './moves-data.js';
import {playMove} from './moves.js';
const clamp=v=>Math.max(0,Math.min(1,v)),smooth=v=>{v=clamp(v);return v*v*(3-2*v)};
const mix=(a,b,t)=>a+(b-a)*t;
// Keep the consecutive sections of the same take to avoid pose discontinuity.
// Seconds and contact phases are our own, timed for responsive gameplay.
export const ATTACKS=Object.freeze([
 Object.freeze({clip:'combo',from:0,to:.155,seconds:.38,impact:.55,name:'Rising cross'}),
 Object.freeze({clip:'combo',from:.155,to:.34,seconds:.40,impact:.50,name:'Returning sweep'}),
 Object.freeze({clip:'combo',from:.34,to:.63,seconds:.54,impact:.70,name:'Anchor cut'}),
 Object.freeze({clip:'aircut',from:.15,to:.25,seconds:.43,impact:.55,name:'Skyward cut'})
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
export function attackPhase(index,elapsed){
 const p=Number.isInteger(index)&&ATTACKS[index];
 if(!p||!Number.isFinite(elapsed))return null;
 const phase=clamp(elapsed/p.seconds);
 return {p,phase,source:mix(p.from,p.to,phase),impactAt:p.seconds*p.impact,done:elapsed>=p.seconds}
}
// A caller ticks its existing idle/run pose first. Chain=true preserves full
// weight at the segment boundary; blend in/out is explicit, not a wall-clock timer.
export function combatPose(g,index,elapsed,{running=false,air=false,chainIn=false,chainOut=false,weight=1}={}){
 const a=attackPhase(index,elapsed),B=g?.userData?.bones;
 if(!a||!B||!Number.isFinite(weight)||weight<=0||!Object.hasOwn(moves,a.p.clip))return false;
 const {phase,source,p}=a;
 let blend=clamp(weight)*(chainIn?1:smooth(phase/.17))*(chainOut?1:smooth((1-phase)/.23));
 if(blend===0)return true;
 const mesh=g.children?.find(o=>o.isSkinnedMesh);
 const before=!running&&!air&&mesh?lowest(g,mesh):null;
 if(!playMove(scratch,p.clip,source,1))return false;
 for(const k of bones){
  if((running||air)&&!upper.has(k))continue;
  const q=scratch.userData.bones[opposite(k)].quaternion;
  // Reflect X, interchange left/right; keep the existing hand+ sword.
  mirrored.set(q.x,-q.y,-q.z,q.w);
  B[k]?.quaternion.slerp(mirrored,blend);
 }
 if(!running&&!air&&B.hips){
  const y=scratch.userData.bones.hips.position.y-3.08;
  B.hips.position.y+=Math.max(-1,Math.min(1,y))*blend;
  if(mesh){let after=lowest(g,mesh);if(Number.isFinite(after)&&Number.isFinite(before))g.position.y+=before-after}
 }
 return true
}
// Actual sword geometry from stage: base, edge and tip in the hand's frame.
// The live integrator will attach the blade there and sweep these endpoints,
// not draw an imaginary slash disconnected from the weapon.
export function combatBlade(g){
 const hand=g?.userData?.bones?.['hand+'];if(!hand)return null;
 g.updateMatrixWorld(true);
 return {base:hand.localToWorld(new Vector3(.03,-.2,.1)),tip:hand.localToWorld(new Vector3(.03,-.2,3.55))}
}
