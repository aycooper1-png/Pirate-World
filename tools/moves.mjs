// Turns free animations into moves our own figures can play.
// Source: Mesh2Motion (github.com/Mesh2Motion/mesh2motion-app), rigs and animations CC0. Nothing of theirs is drawn: only how the joints turn.
// node tools/moves.mjs path/to/mesh2motion-app/static/assets  →  moves-data.js
import {readFileSync,writeFileSync} from 'node:fs';
import {Quaternion as Q,Vector3 as V} from 'three';
import {load,sampler} from './glb-read.mjs';
// A second set: node tools/moves.mjs path tools/folk-moves.json folk-data.js 10
const src=process.argv[2],LIST=process.argv[3]||'tools/moves.json',OUT=process.argv[4]||'moves-data.js',FPS=+(process.argv[5]||20);
// ours: [name in the file, from, to] · from and to in seconds, if only a part is wanted
const want=JSON.parse(readFileSync(new URL('../'+LIST,import.meta.url)));
const anchor={hips:[0,3.08,0],chest:[0,3.48,0],head:[0,5.21,0]};
for(const [s,k] of [[-1,'-'],[1,'+']])Object.assign(anchor,{['thigh'+k]:[s*.335,3.08,0],['shin'+k]:[s*.35,1.668,.07],['foot'+k]:[s*.36,.296,0],['upper'+k]:[s*.755,4.765,0],['forearm'+k]:[s*.951,3.853,-.06],['hand'+k]:[s*1.035,3.05,.122]});
const parent={chest:'hips',head:'chest'},to={},from={hips:'pelvis',chest:'spine_03',head:'head'};
for(const [k,e] of [['-','r'],['+','l']]){
 Object.assign(parent,{['thigh'+k]:'hips',['shin'+k]:'thigh'+k,['foot'+k]:'shin'+k,['upper'+k]:'chest',['forearm'+k]:'upper'+k,['hand'+k]:'forearm'+k});
 Object.assign(from,{['thigh'+k]:'thigh_'+e,['shin'+k]:'calf_'+e,['foot'+k]:'foot_'+e,['upper'+k]:'upperarm_'+e,['forearm'+k]:'lowerarm_'+e,['hand'+k]:'hand_'+e});
 Object.assign(to,{['thigh'+k]:'shin'+k,['shin'+k]:'foot'+k,['upper'+k]:'forearm'+k,['forearm'+k]:'hand'+k})
}
export const BONES=['hips','chest','head',...['-','+'].flatMap(k=>['thigh','shin','foot','upper','forearm','hand'].map(n=>n+k))];
const data={},rows=[];
// The state of their repository that these moves were taken from.
const pinned='342da14956893dab0d2a4687588c2ce09f423e01';
const {execFileSync}=await import('node:child_process');
const at=execFileSync('git',['-C',src,'rev-parse','HEAD']).toString().trim();if(at!==pinned)console.warn('Another state of Mesh2Motion than the one we used: '+at);
for(const [name,[file,a=0,z]] of Object.entries(want)){
 const s=sampler(load(src+'/'+file+'.glb')),rest=s.pose(null);for(const b of BONES)if(!rest[from[b]])throw Error(name+' has no '+from[b]);const grow=3.08/rest.pelvis.p.y;
 const lay={};for(const b of BONES){const c=to[b];lay[b]=new Q();if(c)lay[b].setFromUnitVectors(new V(...anchor[c]).sub(new V(...anchor[b])).normalize(),rest[from[c]].p.clone().sub(rest[from[b]].p).normalize())}
 const end=z??s.end,n=Math.max(2,Math.round((end-a)*FPS)+1),buf=new Int16Array(n*(BONES.length*4+3));let k=0;const last={};
 for(let f=0;f<n;f++){
  const now=s.pose(a+(end-a)*f/(n-1)),W={};
  for(const b of BONES)W[b]=now[from[b]].q.clone().multiply(rest[from[b]].q.clone().invert()).multiply(lay[b]);
  for(const b of BONES){const q=parent[b]?W[parent[b]].clone().invert().multiply(W[b]):W[b].clone();if(last[b]&&last[b].dot(q)<0)q.set(-q.x,-q.y,-q.z,-q.w);last[b]=q;for(const c of q.normalize().toArray())buf[k++]=Math.round(c*32767)}
  const h=now.pelvis.p.clone().sub(rest.pelvis.p).multiplyScalar(grow);for(const c of h.toArray()){const x=Math.round(c*1000);if(Math.abs(x)>32767)throw Error(name+' leaves its place by '+c);buf[k++]=x}
 }
 data[name]=[+(end-a).toFixed(3),n,Buffer.from(buf.buffer).toString('base64')];rows.push(name+' '+(end-a).toFixed(2)+' s, '+n+' pictures')
}
const text='// Made by tools/moves.mjs from Mesh2Motion (CC0). Don\'t edit: change '+LIST+' and run it again.\n// name: [seconds, pictures, turns of fifteen joints and the way of the hips, as 16-bit numbers]\nexport const bones='+JSON.stringify(BONES)+';\nexport const moves='+JSON.stringify(data)+';\n';
writeFileSync(new URL('../'+OUT,import.meta.url),text);console.log(rows.join('\n')+'\n'+Math.round(text.length/1024)+' KB');
