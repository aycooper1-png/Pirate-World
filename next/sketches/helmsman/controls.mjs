// Original isolated steering/aim geometry study, no world hook.
export const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));
export const angleDelta=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
export const wheelAngle=(x,y)=>Math.atan2(x,-y);
export const wheelMove=(angle,previous,current)=>clamp(angle+angleDelta(current,previous),-1.65,1.65);
export const steering=angle=>clamp(angle/1.65,-1,1);
export const spring=(angle,dt)=>Math.abs(angle)<.002?0:angle*Math.exp(-Math.max(0,dt)*11);
export function trimAt(y,top,bottom){const p=clamp((bottom-y)/(bottom-top),0,1);return [0,.5,1].find(s=>Math.abs(p-s)<.045)??p}
export const directions=['bow','starboard','stern','port'];
export function aimAt(x,y,radius,heading){const d=Math.hypot(x,y)/radius;if(d<.37||d>1.35)return null;const a=wheelAngle(x,y)-heading;return directions[((Math.round(a/(Math.PI/2))%4)+4)%4]}
export function reloadFraction(now,last,seconds){return clamp((now-last)/seconds,0,1)}
