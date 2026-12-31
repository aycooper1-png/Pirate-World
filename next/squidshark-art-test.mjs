import assert from 'node:assert/strict';
import {squidSharkArt} from './play/squidshark-art.mjs';
const rig=squidSharkArt();let checks=0;
const tail=rig.group.children[0].children.filter(x=>x.isInstancedMesh&&x.count===18);assert.equal(tail.length,3);
for(const mode of ['lure','aim','hold','belly'])for(let i=0;i<=60;i++){
 rig.seaMonster({mode,wind:i/60},i/30);rig.group.updateMatrixWorld(true);rig.group.traverse(m=>{if(m.geometry){assert(m.geometry.attributes.position.array.every(Number.isFinite));assert(m.matrixWorld.elements.every(Number.isFinite));if(m.isInstancedMesh)assert(m.instanceMatrix.array.every(Number.isFinite));checks++}});
 const angle=rig.group.children[0].rotation.z;assert(mode==='belly'?Math.abs(angle-Math.PI)<.12:Math.abs(angle)<.09);
}
console.log('PASS',checks,'mesh, transform and suction-cup frames; 3 distinct tails and exposed belly pose');
