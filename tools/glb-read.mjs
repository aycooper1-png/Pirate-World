// Reads one free animation (GLB) and says where every joint stands at a time. Used by moves.mjs (people) and animal-moves.mjs.
import {readFileSync} from 'node:fs';
import {Quaternion as Q,Vector3 as V,Matrix4 as M} from 'three';
import {MeshoptDecoder} from 'three/examples/jsm/libs/meshopt_decoder.module.js';
await MeshoptDecoder.ready;
const size={SCALAR:1,VEC3:3,VEC4:4,MAT4:16},kind={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array};
export function load(file){
 const b=readFileSync(file),n=b.readUInt32LE(12),j=JSON.parse(b.subarray(20,20+n)),bin=b.subarray(28+n),views=[];
 const view=i=>views[i]??=(()=>{const v=j.bufferViews[i],e=v.extensions?.EXT_meshopt_compression;if(!e)return bin.subarray(v.byteOffset||0,(v.byteOffset||0)+v.byteLength);
  const out=new Uint8Array(e.count*e.byteStride);MeshoptDecoder.decodeGltfBuffer(out,e.count,e.byteStride,bin.subarray(e.byteOffset||0,(e.byteOffset||0)+e.byteLength),e.mode,e.filter);return out})();
 const read=i=>{const a=j.accessors[i],T=kind[a.componentType],n=size[a.type],w=view(a.bufferView),stride=j.bufferViews[a.bufferView].byteStride||n*T.BYTES_PER_ELEMENT,dv=new DataView(w.buffer,w.byteOffset,w.byteLength),out=new Float32Array(a.count*n);
  const get={5120:'getInt8',5121:'getUint8',5122:'getInt16',5123:'getUint16',5125:'getUint32',5126:'getFloat32'}[a.componentType],max={5120:127,5121:255,5122:32767,5123:65535}[a.componentType];
  for(let k=0;k<a.count;k++)for(let c=0;c<n;c++){let x=dv[get]((a.byteOffset||0)+k*stride+c*T.BYTES_PER_ELEMENT,true);if(a.normalized)x=Math.max(-1,x/max);out[k*n+c]=x}return out};
 return {j,read}
}
export function sampler({j,read}){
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
