import assert from 'node:assert/strict';
import {deepOneArt,deepHeadArt} from './play/deepone-art.mjs';
const main=deepOneArt(),head=deepHeadArt();let samples=0;
const verify=g=>{g.updateMatrixWorld(true);g.traverse(m=>{if(m.geometry){assert(m.geometry.attributes.position.array.every(Number.isFinite));assert(m.matrixWorld.elements.every(Number.isFinite));samples++}})};
for(const mode of ['below','heads','maw'])for(let i=0;i<=90;i++){
 const w=i/90,o={wind:w,mode,rot:1.23};main.seaMonster(o,i/30);head.seaMonster(o,i/30);verify(main.group);verify(head.group);
 const rim=main.group.getObjectByName('maw opening');assert(mode==='maw'?rim.scale.y>=.64:rim.scale.y===.24);
 const h=head.group.children[0];assert(h.position.y>10&&h.position.y<16);assert(Math.abs(h.children[0].rotation.x-(.08+.76*w))<1e-9);
}
console.log('PASS',samples,'finite mesh transforms incl. articulated necks and jaws');
