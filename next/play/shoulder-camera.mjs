// 179 · AJ, 1 January: in a fight the view stood far out to the side, and he lost track of who was where.
// So the fight camera stands BEHIND the captain: near the middle of the picture, a little above him, always over the
// same shoulder, far enough back to see the ground between him and his opponent.
// 122 · Original, phone-first shoulder-camera framing study. Pure geometry
// and smoothing: no input ownership, collision is handled by the world boom.
const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));
const lerp=(a,b,t)=>a+(b-a)*t;
export function shoulderProfile({aspect=2.16,pitch=.185,zoom=1,run=0,fight=0,near=0,tall=1,side=1,calm=false,foeDistance=12}={}){
 const portrait=aspect<.8,combat=clamp(fight,0,1),crowd=clamp(near,0,1),tower=clamp((tall-1)/2,0,1);
 // A giant at melee range needs extra vertical room, while ordinary
 // fights and distant giant shots retain the close shoulder framing.
 const giantClose=tower*combat*clamp((25-foeDistance)/16,0,1);
 const distance=(lerp(portrait?12.2:10.8,portrait?14.4:12.8,combat)+2*clamp(run,0,1)*(1-combat)+2.4*crowd+3*tower+6*giantClose)/clamp(zoom,.5,2);
 // The ordinary pitch is the player's idle reference; their swipe still
 // has the same travel range. Automatic elevation is small and disabled
 // in the calmer camera. Portrait allows greater clearance for both bodies.
 const elevation=clamp(pitch-.185+.035+.31*combat-.26*tower,-.50,1.15);
 const shoulder=((lerp(portrait?1.2:1.55,portrait?1.9:3,combat)+(portrait?.6:1.2)*giantClose)*Math.sign(side||1))/Math.sqrt(clamp(zoom,.5,2));
 const eyeHeight=4.7-.35*combat-.32*tower;
 const targetHeight=4.88-1.1*combat+(calm?0:2.35*tower+5*giantClose);
 const lead=lerp(2.7,clamp(foeDistance*.55,3,9),combat)+2.0*tower;
 const bias=lerp(.38,.5,combat);
 const fov=(portrait?64:60)+6*giantClose;
 return {distance:Math.max(5.9,distance),elevation,shoulder,eyeHeight,targetHeight,lead,bias,fov};
}
export function easeShoulder(previous,target,dt){
 if(!previous)return {...target};
 const t=1-Math.exp(-Math.max(0,Math.min(.12,dt))*5);
 return Object.fromEntries(Object.keys(target).map(k=>[k,lerp(previous[k],target[k],t)]));
}
export function shoulderPose(p,{x,z,y,yaw}){
 const sn=Math.sin(yaw),cs=Math.cos(yaw),horizontal=p.distance*Math.cos(p.elevation);
 return {eye:{x:x-sn*horizontal+cs*p.shoulder,y:y+p.eyeHeight+Math.sin(p.elevation)*p.distance,z:z+cs*horizontal+sn*p.shoulder},
  target:{x:x+sn*p.lead+cs*p.shoulder*p.bias,y:y+p.targetHeight,z:z-cs*p.lead+sn*p.shoulder*p.bias}};
}
