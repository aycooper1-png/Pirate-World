// Turns free animations into moves our own figures can play.
// Source: Mesh2Motion (github.com/Mesh2Motion/mesh2motion-app), rigs and animations CC0. Nothing of theirs is drawn: only how the joints turn.
// node tools/moves.mjs path/to/mesh2motion-app/static/assets  →  moves-data.js
import {readFileSync,writeFileSync} from 'node:fs';
import {Quaternion as Q,Vector3 as V,Matrix4 as M} from 'three';
import {MeshoptDecoder} from 'three/examples/jsm/libs/meshopt_decoder.module.js';
await MeshoptDecoder.ready;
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
const size={SCALAR:1,VEC3:3,VEC4:4,MAT4:16},kind={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array};
function load(file){
 const b=readFileSync(file),n=b.readUInt32LE(12),j=JSON.parse(b.subarray(20,20+n)),bin=b.subarray(28+n),views=[];
 const view=i=>views[i]??=(()=>{const v=j.bufferViews[i],e=v.extensions?.EXT_meshopt_compression;if(!e)return bin.subarray(v.byteOffset||0,(v.byteOffset||0)+v.byteLength);
  const out=new Uint8Array(e.count*e.byteStride);MeshoptDecoder.decodeGltfBuffer(out,e.count,e.byteStride,bin.subarray(e.byteOffset||0,(e.byteOffset||0)+e.byteLength),e.mode,e.filter);return out})();
 const read=i=>{const a=j.accessors[i],T=kind[a.componentType],n=size[a.type],w=view(a.bufferView),stride=j.bufferViews[a.bufferView].byteStride||n*T.BYTES_PER_ELEMENT,dv=new DataView(w.buffer,w.byteOffset,w.byteLength),out=new Float32Array(a.count*n);
  const get={5120:'getInt8',5121:'getUint8',5122:'getInt16',5123:'getUint16',5125:'getUint32',5126:'getFloat32'}[a.componentType],max={5120:127,5121:255,5122:32767,5123:65535}[a.componentType];
  for(let k=0;k<a.count;k++)for(let c=0;c<n;c++){let x=dv[get]((a.byteOffset||0)+k*stride+c*T.BYTES_PER_ELEMENT,true);if(a.normalized)x=Math.max(-1,x/max);out[k*n+c]=x}return out};
 return {j,read}
}
function sampler({j,read}){
 const up=j.nodes.map(()=>-1);j.nodes.forEach((n,i)=>n.children?.forEach(c=>up[c]=i));
 const an=j.animations[0],tr=an.channels.map(c=>{const s=an.samplers[c.sampler];return {node:c.target.node,path:c.target.path,t:read(s.input),v:read(s.output),step:s.interpolation==='STEP',how:s.interpolation||'LINEAR'}});
 for(const c of tr){if(!['LINEAR','STEP'].includes(c.how))throw Error('This way of blending is not read: '+c.how);if(!['rotation','translation','scale'].includes(c.path))throw Error('This channel is not read: '+c.path);
  if(c.path==='scale'&&c.v.some(x=>Math.abs(x-1)>.01))throw Error('A joint changes its size: '+j.nodes[c.node].name)}
 const end=Math.max(...tr.map(t=>t.t.at(-1)));
 return {end,pose(time){// time null: the rest pose
  const L=j.nodes.map(n=>({p:new V(...(n.translation||[0,0,0])),q:new Q(...(n.rotation||[0,0,0,1])),s:new V(...(n.scale||[1,1,1]))}));
  if(time!=null)for(const c of tr){let i=0;while(i<c.t.length-1&&c.t[i+1]<=time)i++;const k=i<c.t.length-1&&!c.step?Math.max(0,Math.min(1,(time-c.t[i])/(c.t[i+1]-c.t[i]))):0;
   if(c.path==='rotation'){const a=new Q().fromArray(c.v,i*4);if(k)a.slerp(new Q().fromArray(c.v,(i+1)*4),k);L[c.node].q=a.normalize()}
   else if(c.path==='translation'){const a=new V().fromArray(c.v,i*3);if(k)a.lerp(new V().fromArray(c.v,(i+1)*3),k);L[c.node].p=a}}
  const W=[];const world=i=>W[i]??=(()=>{const m=new M().compose(L[i].p,L[i].q,L[i].s);return up[i]<0?m:m.premultiply(world(up[i]))})();
  const out={};j.nodes.forEach((n,i)=>{const p=new V(),q=new Q(),s=new V();world(i).decompose(p,q,s);out[n.name]={p,q}});return out}}
}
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
