// The blade and its swept tip use the same world-space poses as the trail.
const clamp01=x=>Math.min(1,Math.max(0,x));
export function bladeContact(origin, foe, edges, blocked, ground, flying) {
 const radius=foe.k?.man?1.40:Math.min(4.8,1.6+(foe.size||1)*1.1);
 const floor=ground(foe.x,foe.z),rise=flying?(foe.state==='dash'?1.2:2.6):0;
 const d=Math.hypot(foe.x-origin.x,foe.z-origin.z);
 for(let step=.48;step<d;step+=.48){
  const x=origin.x+(foe.x-origin.x)*step/d,z=origin.z+(foe.z-origin.z)*step/d;
  if(blocked(x,z))return false
 }
 function meets(a,b){
  const dx=b.x-a.x,dz=b.z-a.z,t=clamp01(((foe.x-a.x)*dx+(foe.z-a.z)*dz)/(dx*dx+dz*dz||1));
  const y=a.y+(b.y-a.y)*t;
  return Math.hypot(foe.x-a.x-dx*t,foe.z-a.z-dz*t)<=radius&&
    y>=floor+rise-.5&&y<=floor+rise+radius*1.65+3.1
 }
 return edges.some((o,i)=>meets(o.base,o.tip)||i&&(edges[i-1].side??'+')===(o.side??'+')&&meets(edges[i-1].tip,o.tip))
}
