// Turns free animations of a fox and a horse into moves for our own four-legged animals (play/four-legs.mjs).
// Source: Mesh2Motion, rigs and animations CC0. Nothing of theirs is drawn: only how far each joint turns from its rest.
// node tools/animal-moves.mjs path/to/mesh2motion-app/static/assets  →  animal-data.js
import {writeFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {Quaternion as Q} from 'three';
import {load,sampler} from './glb-read.mjs';
const src=process.argv[2],pinned='342da14956893dab0d2a4687588c2ce09f423e01',FPS=14;
const at=execFileSync('git',['-C',src,'rev-parse','HEAD']).toString().trim();if(at!==pinned)console.warn('Another state of Mesh2Motion than the one we used: '+at);
// ours: [animal, file, from, to in seconds]
const want={'paw-walk':['fox','walk'],'paw-run':['fox','run'],'paw-idle':['fox','idle'],'paw-low':['fox','sneak'],'paw-bite':['fox','bite'],'paw-shake':['fox','shake-off',.3,2.9],'paw-howl':['fox','howl'],
 'hoof-walk':['horse','walk'],'hoof-run':['horse','run'],'hoof-idle':['horse','idle'],'hoof-eat':['horse','eating'],'hoof-butt':['horse','headbut'],'hoof-rear':['horse','rear']};
const parent={hips:null,spine:'hips',chest:'spine',neck:'chest',head:'neck',tail:'hips',tip:'tail'},side={'-':'r','+':'l'};
for(const k of ['-','+'])for(const [e,up] of [['f','chest'],['b','hips']]){parent[e+'up'+k]=up;parent[e+'low'+k]=e+'up'+k;parent[e+'foot'+k]=e+'low'+k}
const JOINTS=Object.keys(parent),from=a=>{const f={hips:'hips',spine:'spine_2',chest:a==='fox'?'spine_3':'spine_4',neck:a==='fox'?'spine_5':'spine_6',head:'head',tail:'tail_1',tip:'tail_3'};
 for(const [k,e] of Object.entries(side))for(const [o,n] of [['f','front'],['b','back']])Object.assign(f,{[o+'up'+k]:`${n}_leg_upper_${e}`,[o+'low'+k]:`${n}_leg_lower_${e}`,[o+'foot'+k]:`${n}_leg_ankle_${e}`});return f};
const data={},rows=[];
for(const [name,[animal,file,a=0,z]] of Object.entries(want)){
 const s=sampler(load(`${src}/${animal}/animations/${file}.glb`)),rest=s.pose(null),f=from(animal);for(const j of JOINTS)if(!rest[f[j]])throw Error(name+' has no '+f[j]);
 const leg=rest[f['bup+']].p.y,end=z??s.end,n=Math.max(2,Math.round((end-a)*FPS)+1),buf=new Int16Array(n*(JOINTS.length*4+3)),last={};let k=0;
 for(let i=0;i<n;i++){const now=s.pose(a+(end-a)*i/(n-1)),W={};
  for(const j of JOINTS)W[j]=now[f[j]].q.clone().multiply(rest[f[j]].q.clone().invert());
  for(const j of JOINTS){const q=parent[j]?W[parent[j]].clone().invert().multiply(W[j]):W[j].clone();if(last[j]&&last[j].dot(q)<0)q.set(-q.x,-q.y,-q.z,-q.w);last[j]=q;for(const c of q.normalize().toArray())buf[k++]=Math.round(c*32767)}
  for(const c of now.hips.p.clone().sub(rest.hips.p).divideScalar(leg).toArray())buf[k++]=Math.round(c*8000)}
 // How fast the ground goes by, in leg lengths a second: the middle speed of the feet while they stand.
 const speeds=[],toes=['front_leg_foot_l','front_leg_foot_r','back_leg_foot_l','back_leg_foot_r'];
 for(const t of toes){let low=9;for(let i=0;i<=60;i++)low=Math.min(low,s.pose(s.end*i/60)[t].p.y);for(let i=0;i<60;i++){const p=s.pose(s.end*i/60)[t].p,q=s.pose(s.end*(i+1)/60)[t].p;if(Math.max(p.y,q.y)<low+.06)speeds.push((p.z-q.z)/(s.end/60)/leg)}}
 speeds.sort((x,y)=>x-y);const pace=/walk|run/.test(name)?+speeds[speeds.length>>1].toFixed(3):0;
 data[name]=[+(end-a).toFixed(3),n,pace,Buffer.from(buf.buffer).toString('base64')];rows.push(`${name} ${(end-a).toFixed(2)} s, ${n} pictures, pace ${pace}`)}
const text='// Made by tools/animal-moves.mjs from Mesh2Motion (CC0). Don\'t edit.\n// name: [seconds, pictures, leg lengths a second, turns of nineteen joints and the way of the hips, as 16-bit numbers]\nexport const joints='+JSON.stringify(JOINTS)+';\nexport const parent='+JSON.stringify(parent)+';\nexport const moves='+JSON.stringify(data)+';\n';
writeFileSync(new URL('../animal-data.js',import.meta.url),text);console.log(rows.join('\n')+'\n'+Math.round(text.length/1024)+' KB');
