// 122 · Original, phone-first shoulder-camera framing study. Pure geometry
// and smoothing: no input ownership, collision is handled by the world boom.
const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));
const lerp=(a,b,t)=>a+(b-a)*t;
export function shoulderProfile({aspect=2.16,pitch=.185,zoom=1,run=0,fight=0,near=0,tall=1,side=1,calm=false}={}){
 const portrait=aspect<.8,combat=clamp(fight,0,1),crowd=clamp(near,0,1),tower=clamp((tall-1)/2,0,1);
 const distance=(lerp(portrait?12.2:10.8,portrait?12.6:10.35,combat)+2*clamp(run,0,1)*(1-combat)+3.4*crowd+4.4*tower)/clamp(zoom,.5,2);
 // The ordinary pitch is the player's idle reference; their swipe still
 // has the same travel range. Automatic elevation is small and disabled
 // in the calmer camera. Portrait allows greater clearance for both bodies.
 const elevation=clamp(pitch-.185+.10-.10*combat-.12*tower,-.50,1.15);
 const shoulder=(lerp(portrait?1.2:1.55,portrait?1.65:2.05,combat)*Math.sign(side||1))/Math.sqrt(clamp(zoom,.5,2));
 const eyeHeight=5.3-.5*combat-.5*tower;
 const targetHeight=4.05+.40*combat+(calm?0:2.6*tower);
 const lead=2.7+2.1*combat+2.0*tower;
 const fov=portrait?64:60;
 return {distance:Math.max(5.9,distance),elevation,shoulder,eyeHeight,targetHeight,lead,fov};
}
export function easeShoulder(previous,target,dt){
 if(!previous)return {...target};
 const t=1-Math.exp(-Math.max(0,Math.min(.12,dt))*6);
 return Object.fromEntries(Object.keys(target).map(k=>[k,lerp(previous[k],target[k],t)]));
}
export function shoulderPose(p,{x,z,y,yaw}){
 const sn=Math.sin(yaw),cs=Math.cos(yaw),horizontal=p.distance*Math.cos(p.elevation);
 return {eye:{x:x-sn*horizontal+cs*p.shoulder,y:y+p.eyeHeight+Math.sin(p.elevation)*p.distance,z:z+cs*horizontal+sn*p.shoulder},
  target:{x:x+sn*p.lead+cs*p.shoulder*.74,y:y+p.targetHeight,z:z-cs*p.lead+sn*p.shoulder*.74}};
}
