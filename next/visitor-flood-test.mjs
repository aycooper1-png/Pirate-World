// Whole walkable surfaces, not only room centers. Use each ship's actual
// stateAt/walk geometry and a lattice aligned to the physical entry.
import assert from 'node:assert/strict';
import {visitorInterior} from './play/visitor-interiors.mjs';
const failures=[];const STEP=Number(process.env.STEP)||.25,dirs=[[STEP,0],[-STEP,0],[0,STEP],[0,-STEP],[STEP,STEP],[STEP,-STEP],[-STEP,STEP],[-STEP,-STEP]];
for(const id of (process.env.IDS||"needlefin,patchwake,crownhold,hearthbell,bluecant").split(",")){
 const I=visitorInterior(id),seed=I.entry(),levels=['quay','bridge','deck','stairs','hold',...(I.COMMAND_STAIRS?['command','commandStairs']:[])];
 const key=s=>[s.level,Math.round((s.x-seed.x)/STEP),Math.round((s.z-seed.z)/STEP)].join(':'),queue=[seed],seen=new Set([key(seed)]),counts={};let edges=0;
 for(let i=0;i<queue.length;i++){const s=queue[i];for(const [dx,dz] of dirs){edges++;const q=I.walk(s,dx,dz);if(!q||Math.hypot(q.x-s.x-dx,q.z-s.z-dz)>1e-6)continue;const k=key(q);if(seen.has(k))continue;seen.add(k);queue.push(q)}}
 const bounds=[I.QUAY.minX-1,I.outline.center+Math.max(...Array.from({length:100},(_,i)=>I.outline.width(I.outline.stern+(I.outline.bow-I.outline.stern)*i/99)))+1,I.outline.stern-2,I.outline.bow+2];
 const cells=new Map(),unseen=new Map();
 for(const level of levels){const row=counts[level]={legal:0,reached:0};for(let a=Math.floor((bounds[0]-seed.x)/STEP);a<=Math.ceil((bounds[1]-seed.x)/STEP);a++)for(let b=Math.floor((bounds[2]-seed.z)/STEP);b<=Math.ceil((bounds[3]-seed.z)/STEP);b++){const x=seed.x+a*STEP,z=seed.z+b*STEP,s=I.stateAt(level,x,z);if(!s)continue;row.legal++;const k=key(s);cells.set(k,s);if(seen.has(k))row.reached++;else unseen.set(k,s)}}
 const islands=[];while(unseen.size){const first=unseen.values().next().value,component=[first];unseen.delete(key(first));for(let i=0;i<component.length;i++){const s=component[i];for(const [dx,dz] of dirs){const q=I.walk(s,dx,dz);if(!q||Math.hypot(q.x-s.x-dx,q.z-s.z-dz)>1e-6)continue;const k=key(q);if(!unseen.has(k))continue;component.push(unseen.get(k));unseen.delete(k)}}islands.push({n:component.length,level:first.level,x:first.x,z:first.z,bounds:[Math.min(...component.map(p=>p.x)),Math.max(...component.map(p=>p.x)),Math.min(...component.map(p=>p.z)),Math.max(...component.map(p=>p.z))]})}
 const rooms=I.rooms||I.plan().holdRooms||[],coverage=rooms.map(r=>{const points=[...cells.values()].filter(s=>s.level==='hold'&&s.z>=r.from&&s.z<=r.to),hit=points.filter(s=>seen.has(key(s))).length;return {name:r.name,legal:points.length,hit,ratio:points.length?hit/points.length:null}});
 console.log(JSON.stringify({id,edges,counts,coverage,largest:islands.sort((a,b)=>b.n-a.n).slice(0,6)}));
 assert(seen.size>0);for(const row of coverage)if(!(row.hit>0&&row.ratio>=.90))failures.push({id,row});
 for(const o of I.people||I.plan().people||[])assert(queue.some(s=>s.level===(o.level||'deck')&&Math.hypot(s.x-o.x,s.z-o.z)<1.1),'person inaccessible '+id+' '+o.name);
}

if(failures.length){console.error(JSON.stringify({failures}));process.exitCode=1}
