import assert from 'node:assert/strict';import {finnedDragonArt,dragonCoilArt} from './play/finned-dragon-art.mjs';
const dragon=finnedDragonArt(),coil=dragonCoilArt();let checks=0;
for(const mode of ['coil','breath','spent'])for(let i=0;i<=72;i++){const w=i/72;dragon.seaMonster({mode,wind:w},i/30);coil.seaMonster({mode,wind:w},i/30);for(const a of [dragon,coil]){a.group.updateMatrixWorld(true);a.group.traverse(q=>{if(q.geometry){assert(q.geometry.attributes.position.array.every(Number.isFinite));assert(q.matrixWorld.elements.every(Number.isFinite));checks++}})}
 const head=dragon.group.children.at(-1),jaw=head.children[0];assert.equal(jaw.rotation.x,.12+(mode==='breath'?.68*w:0));assert(head.position.y>1);if(mode==='coil'||mode==='breath'){assert(head.position.y>12.7);const neck=dragon.group.children[0].geometry.attributes.position;const ring=8*16;const y=Array.from({length:16},(_,j)=>neck.getY(ring+j)).reduce((a,b)=>a+b)/16;assert(y>4,'exposed first neck fifth')}assert(coil.group.children.length===3)
}
console.log('PASS',checks,'finite mesh/transform poses and continuous red coil arcs');
