// 110 · Retarget the CC0 Mesh2Motion quadruped clips already used by ordinary animals.
// The bear is far heavier than the fox source. Its original foot placement, length,
// roar contact and distinct combat silhouettes win over the sampled joint turns.
import {Quaternion,Euler} from 'three';
import {joints,moves} from '../animal-data.js';
const index=Object.fromEntries(joints.map((k,i)=>[k,i])),stride=joints.length*4+3;
const clamp=x=>Math.max(0,Math.min(1,x)),wrap=x=>((x%1)+1)%1,soft=x=>{x=clamp(x);return x*x*(3-2*x)};
const cache=new Map(),qa=new Quaternion(),qb=new Quaternion(),ea=new Euler(0,0,0,'YXZ');
function clip(k){if(!cache.has(k)){const [time,n,,s]=moves[k],bytes=Uint8Array.from(atob(s),c=>c.charCodeAt(0)),v=new DataView(bytes.buffer),data=new Float32Array(bytes.length/2);for(let i=0;i<data.length;i++)data[i]=v.getInt16(i*2,true)/(i%stride<stride-3?32767:8000);cache.set(k,{time,n,data})}return cache.get(k)}
const byMotion={idle:'paw-idle',walk:'paw-walk',run:'paw-run',roar:'paw-howl',swipe:'paw-bite',strikeQuick:'paw-bite',strikeHeavy:'paw-bite',guard:'paw-low',land:'paw-low',jump:'paw-run',roll:'paw-low',hurt:'paw-shake',change:'paw-low'};
const rest=Object.create(null);
function sample(k,u,out){const {n,data}=clip(k),f=clamp(u)*(n-1),i=Math.min(n-2,Math.floor(f)),a=i*stride,b=a+stride,t=f-i;for(const j of joints){const off=index[j]*4;qa.fromArray(data,a+off).normalize().slerp(qb.fromArray(data,b+off).normalize(),t);ea.setFromQuaternion(qa,'YXZ');const e=out[j]||(out[j]=[0,0,0]);e[0]=ea.x;e[1]=ea.y;e[2]=ea.z}
 const h=out.hipsMove||(out.hipsMove=[0,0,0]);for(let j=0;j<3;j++)h[j]=data[a+stride-3+j]+(data[b+stride-3+j]-data[a+stride-3+j])*t;return out}
sample('paw-idle',0,rest);
export function bearClip(motion,phase,out={}){const k=byMotion[motion]||'paw-idle',loop=motion==='walk'||motion==='run'||motion==='idle',u=motion==='idle'?wrap(phase/clip(k).time):loop?wrap(phase):clamp(phase),v=sample(k,u,out);
 // Action curves fade at the endpoints; the game's contact and defensive windows are authoritative.
 const w=loop||motion==='guard'?1:soft(u*6)*soft((1-u)*5);for(const j of joints)for(let a=0;a<3;a++)v[j][a]=(v[j][a]-rest[j][a])*w;
 for(let a=0;a<3;a++)v.hipsMove[a]=(v.hipsMove[a]-rest.hipsMove[a])*w;
 return v
}
