// 108: Physical land-camera boom, independent of movement and combat.
// Clear geometry wins immediately going in. Ease out in real elapsed time
// to avoid pops when an edge leaves the view. No time-based player motion.
export function boomLength(previous,desired,clear,dt,reset=false){
 const target=Math.max(.35,Math.min(desired,clear));
 if(reset||!Number.isFinite(previous)||target<=previous)return target;
 const h=Math.min(.1,Math.max(0,dt));
 const next=previous+(target-previous)*(1-Math.exp(-7*h));
 return target-next<.025?target:next
}
// Broad phase only: a round building footprint may nominate a ray; never
// shortens the boom until actual rendered district triangles confirm it.
export function boomNearCircle(ax,az,bx,bz,x,z,r){
 const vx=bx-ax,vz=bz-az,t=Math.max(0,Math.min(1,((x-ax)*vx+(z-az)*vz)/Math.max(.0001,vx*vx+vz*vz)));
 return Math.hypot(x-ax-t*vx,z-az-t*vz)<=r
}
