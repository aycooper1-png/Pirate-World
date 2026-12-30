// Mesh2Motion CC0 snake clips at 342da14956893dab0d2a4687588c2ce09f423e01.
// Retarget world rotations to our nine overlapping body sections, with a real jaw joint.
// node next/tools/snake-moves.mjs /path/to/mesh2motion-app/static/assets
import {writeFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {load,sampler} from './glb-read.mjs';
const src=process.argv[2];if(!src)throw Error('Pass Mesh2Motion static/assets directory');
const pin='342da14956893dab0d2a4687588c2ce09f423e01';
const joints=['head','jaw',...Array.from({length:9},(_,i)=>'spine'+i)],map={head:'head',jaw:'mouth',...Object.fromEntries(Array.from({length:9},(_,i)=>['spine'+i,'tail'+String(1+Math.round(i*19/8)).padStart(2,'0')]))};
const parent={head:'spine0',jaw:'head',spine0:null,...Object.fromEntries(Array.from({length:8},(_,i)=>['spine'+(i+1),'spine'+i]))};
const data={},hashes={};
for(const name of ['idle','sidewinding','bite']){
 const path=src+'/snake/animations/'+name+'.glb',clip=sampler(load(path)),rest=clip.pose(null),n=Math.round(clip.end*18)+1,pictures=new Int16Array(n*joints.length*4),last={};
 hashes[name]=execFileSync('git',['hash-object',path],{encoding:'utf8'}).trim();let at=0;
 for(let i=0;i<n;i++){
  const frame=clip.pose(clip.end*i/(n-1)),world={};
  for(const j of joints){const k=map[j];if(!rest[k]||!frame[k])throw Error('Missing '+k);world[j]=frame[k].q.clone().multiply(rest[k].q.clone().invert()).normalize()}
  for(const j of joints){const q=parent[j]?world[parent[j]].clone().invert().multiply(world[j]).normalize():world[j].clone();if(last[j]&&last[j].dot(q)<0)q.set(-q.x,-q.y,-q.z,-q.w);last[j]=q;for(const v of q.toArray())pictures[at++]=Math.round(v*32767)}
 }
 const bytes=Buffer.alloc(pictures.length*2);for(let i=0;i<pictures.length;i++)bytes.writeInt16LE(pictures[i],i*2);
 data[name]=[+clip.end.toFixed(5),n,bytes.toString('base64')];console.log(name,n,'frames',hashes[name]);
}
writeFileSync(new URL('../snake-data.js',import.meta.url),'// Generated from Mesh2Motion CC0, pinned '+pin+'; rotations only.\nexport const joints='+JSON.stringify(joints)+';\nexport const parent='+JSON.stringify(parent)+';\nexport const sourceBlobs='+JSON.stringify(hashes)+';\nexport const moves='+JSON.stringify(data)+';\n');
