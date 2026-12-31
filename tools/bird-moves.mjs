// Mesh2Motion bird clips (art and animations CC0), sampled as rest-relative joint rotations.
// Original Pirate World mesh and dimensions are kept. Source pinned to 342da14956893dab0d2a4687588c2ce09f423e01.
// node next/tools/bird-moves.mjs /path/to/mesh2motion-app/static/assets
import {writeFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {load,sampler} from './glb-read.mjs';
const src=process.argv[2];if(!src)throw Error('Pass Mesh2Motion static/assets directory');
const pin='342da14956893dab0d2a4687588c2ce09f423e01';
const map={hips:'hips',body:'spine_1',head:'head',tail:'tail_1',left:'wing_1_L',leftMid:'wing_3_L',leftTip:'wing_5_L',right:'wing_1_R',rightMid:'wing_3_R',rightTip:'wing_5_R'};
const parent={hips:null,body:'hips',head:'body',tail:'hips',left:'body',leftMid:'left',leftTip:'leftMid',right:'body',rightMid:'right',rightTip:'rightMid'};
const joints=Object.keys(map),data={},hashes={};const fps=18;
for(const name of ['flap','glide','idle','take-off','land']){
 const path=src+'/bird/animations/'+name+'.glb',clip=sampler(load(path)),rest=clip.pose(null),n=Math.round(clip.end*fps)+1,pictures=new Int16Array(n*joints.length*4),last={};
 hashes[name]=execFileSync('git',['hash-object',path],{encoding:'utf8'}).trim();let at=0;
 for(let i=0;i<n;i++){
  const frame=clip.pose(clip.end*i/(n-1)),world={};
  for(const j of joints){const k=map[j];if(!rest[k]||!frame[k])throw Error('Missing '+k);world[j]=frame[k].q.clone().multiply(rest[k].q.clone().invert()).normalize()}
  for(const j of joints){const q=parent[j]?world[parent[j]].clone().invert().multiply(world[j]).normalize():world[j].clone();
   if(last[j]&&last[j].dot(q)<0)q.set(-q.x,-q.y,-q.z,-q.w);last[j]=q;for(const v of q.toArray())pictures[at++]=Math.round(v*32767)}
 }
 // Explicit little endian so the output does not depend on the build machine.
 const bytes=Buffer.alloc(pictures.length*2);for(let i=0;i<pictures.length;i++)bytes.writeInt16LE(pictures[i],i*2);
 data[name]=[+clip.end.toFixed(5),n,bytes.toString('base64')];console.log(name,n,'frames',hashes[name]);
}
writeFileSync(new URL('../bird-data.js',import.meta.url),'// Generated from Mesh2Motion CC0, pinned '+pin+'; rotations only.\nexport const joints='+JSON.stringify(joints)+';\nexport const parent='+JSON.stringify(parent)+';\nexport const sourceBlobs='+JSON.stringify(hashes)+';\nexport const moves='+JSON.stringify(data)+';\n');
