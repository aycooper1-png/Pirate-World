// Plays a move on one of our figures: the turns of its joints, blended over whatever the figure is doing.
import {Quaternion} from 'three';
import {bones,moves} from './moves-data.js';
import {moves as more} from './folk-data.js';
const open=new Map(),a=new Quaternion(),b=new Quaternion(),W=bones.length*4+3;
const get=name=>{if(!open.has(name)){const m=moves[name]||more[name];if(!m)return null;const s=atob(m[2]),u=new Uint8Array(s.length);for(let i=0;i<u.length;i++)u[i]=s.charCodeAt(i);open.set(name,{time:m[0],n:m[1],v:new Int16Array(u.buffer)})}return open.get(name)};
export const moveTime=name=>get(name)?.time||0;
// g: a figure with userData.bones · at: 0 to 1 through the move · weight: 0 to 1 · only: a list of joints, if not the whole body
export function playMove(g,name,at,weight=1,only){
 const m=get(name),B=g?.userData?.bones;if(!m||!B||!Number.isFinite(at)||!(weight>0))return false;weight=Math.min(1,weight);
 const f=Math.max(0,Math.min(1,at))*(m.n-1),i=Math.min(m.n-2,Math.floor(f)),k=f-i,p=i*W,q=p+W,v=m.v;
 for(let j=0;j<bones.length;j++){
  const o=B[bones[j]];if(!o||only&&!only.includes(bones[j]))continue;
  a.set(v[p+j*4],v[p+j*4+1],v[p+j*4+2],v[p+j*4+3]);b.set(v[q+j*4],v[q+j*4+1],v[q+j*4+2],v[q+j*4+3]);
  a.normalize().slerp(b.normalize(),k);weight<1?o.quaternion.slerp(a,weight):o.quaternion.copy(a)
 }
 if(!only&&B.hips?.userData.anchor){const h=B.hips,r=h.userData.anchor,c=p+W-3,d=q+W-3,z=e=>(v[c+e]+(v[d+e]-v[c+e])*k)/1000;
  h.position.x+=(r.x+z(0)-h.position.x)*weight;h.position.y+=(r.y+z(1)-h.position.y)*weight;h.position.z+=(r.z+z(2)-h.position.z)*weight}
 return true
}
