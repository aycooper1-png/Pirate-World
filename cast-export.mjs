// Offline only. See CAST.md for pinned CC0 inputs and command.
import {MeshoptDecoder} from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {Vector3,MeshBasicMaterial} from 'three';
import fs from 'node:fs';
import assert from 'node:assert/strict';

global.self=global;
for(const [file,name,key,count] of [
 ['chars/players/rogue','Rogue_LegLeft','boot',930],
 ['creatures/stag','Stag_Horns','rack',808],
 ['creatures/bull','Cow_7','horn',136]
]){
 const bytes=fs.readFileSync(process.argv[2]+'/'+file+'.glb');
 const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
 loader.register(()=>({name:'untextured',loadMaterial:()=>Promise.resolve(new MeshBasicMaterial())}));
 const {scene}=await loader.parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'');
 scene.updateMatrixWorld(true);
 const mesh=scene.getObjectByName(name),g=mesh.geometry;
 const v=Array.from({length:g.attributes.position.count},(_,i)=>
  mesh.getVertexPosition(i,new Vector3()).applyMatrix4(mesh.matrixWorld));
 // Weld UV seams, split disconnected halves and export only one side.
 const p=v.map(a=>a.toArray().map(n=>n.toFixed(4)).join(','));
 const parent=new Map(),root=a=>parent.has(a)?root(parent.get(a)):a,tri=[];
 for(let i=0;i<g.index.count;i+=3){
  const ids=Array.from(g.index.array.slice(i,i+3));
  tri.push(ids);
  for(const k of ids){
   const a=root(p[k]),b=root(p[ids[0]]);
   if(a!==b)parent.set(a,b)
  }
 }
 const groups={};
 for(const t of tri)(groups[root(p[t[0]])]??=[]).push(t);
 const parts=Object.values(groups).sort((a,b)=>b.length-a.length);
 assert.equal(parts[0].length,count);
 const points=[],index=[],lookup=new Map();
 for(const i of parts[0].flat()){
  if(!lookup.has(p[i])){
   lookup.set(p[i],points.length/3);
   points.push(...v[i].toArray().map(n=>Math.round(n*1000)))
  }
  index.push(lookup.get(p[i]))
 }
 console.log('export const '+key+'=['+JSON.stringify(points)+','+JSON.stringify(index)+'];')
}
