// Mesh2Motion CC0 spider clip rotations at 342da14956893dab0d2a4687588c2ce09f423e01.
// Retarget the same eight limbs of Pirate World's original spider, with a joint chain for each.
import {writeFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {load,sampler} from './glb-read.mjs';
const src=process.argv[2];if(!src)throw Error('Pass Mesh2Motion static/assets directory');
const pin='342da14956893dab0d2a4687588c2ce09f423e01';
const map={hips:'hips',body:'spine_2',head:'head',abdomen:'tail_1'};
const parent={hips:null,body:'hips',head:'body',abdomen:'hips'};
for(const side of ['r','l'])for(const l of ['a','b','c','d'])for(let i=1;i<=3;i++){const j=side+l+i;map[j]='leg_'+l+'_'+i+'_'+side;parent[j]=i===1?'body':side+l+(i-1)}
const joints=Object.keys(map),data={},hashes={};
for(const name of ['idle','walk','attack','threat-display']){
 const path=src+'/spider/animations/'+name+'.glb',clip=sampler(load(path)),rest=clip.pose(null),n=Math.round(clip.end*18)+1,pictures=new Int16Array(n*joints.length*4),last={};
 hashes[name]=execFileSync('git',['hash-object',path],{encoding:'utf8'}).trim();let at=0;
 for(let i=0;i<n;i++){
  const frame=clip.pose(clip.end*i/(n-1)),world={};
  for(const j of joints){const k=map[j];if(!rest[k]||!frame[k])throw Error('Missing '+k);world[j]=frame[k].q.clone().multiply(rest[k].q.clone().invert()).normalize()}
  for(const j of joints){const q=parent[j]?world[parent[j]].clone().invert().multiply(world[j]).normalize():world[j].clone();if(last[j]&&last[j].dot(q)<0)q.set(-q.x,-q.y,-q.z,-q.w);last[j]=q;for(const v of q.toArray())pictures[at++]=Math.round(v*32767)}
 }
 const bytes=Buffer.alloc(pictures.length*2);for(let i=0;i<pictures.length;i++)bytes.writeInt16LE(pictures[i],i*2);
 data[name]=[+clip.end.toFixed(5),n,bytes.toString('base64')];console.log(name,n,'frames',hashes[name]);
}
writeFileSync(new URL('../spider-data.js',import.meta.url),'// Generated from Mesh2Motion CC0, pinned '+pin+'; rotations only.\nexport const joints='+JSON.stringify(joints)+';\nexport const parent='+JSON.stringify(parent)+';\nexport const sourceBlobs='+JSON.stringify(hashes)+';\nexport const moves='+JSON.stringify(data)+';\n');
