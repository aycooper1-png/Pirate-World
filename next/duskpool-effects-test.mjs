import assert from 'node:assert/strict';
import * as T from 'three';
import {duskpoolEffectModels as models} from './play/duskpool-effects.mjs';
let checks=0;
const samples=(o,m,y=0,ground)=>{m.tick(o,o.age,y,ground);m.group.updateMatrixWorld(true);m.group.traverse(x=>{if(x.geometry){const p=x.geometry.attributes.position.array;assert(p.every(Number.isFinite),x.name);assert(x.matrixWorld.elements.every(Number.isFinite));checks++}})};
const h=models['sp-dusk-hand']();for(const [x,z] of [[0,0],[0,26],[26,0],[-12,-17]])for(const y of [-10,0,18])for(const size of [.5,1,2.5])for(let i=0;i<=22;i++){samples({x:0,z:0,y:3,x2:x,z2:z,y2:y,age:i*.05,targetSize:size},h)}
const c=models['sp-dusk-current'](),e=models['sp-dusk-erupt'](),ground=(x,z)=>2+.03*x-.04*z;
for(let i=0;i<=44;i++){samples({x:0,z:0,radius:13.5*Math.min(1,i/8),age:i*.05,fade:Math.max(0,1-i/44)},c,2,ground);
const p=c.group.children[0].geometry.attributes.position;for(let j=0;j<p.count;j++)assert(Math.abs(p.getY(j)-(ground(p.getX(j),p.getZ(j))-2))<.45);
if(i<=14)samples({x:0,z:0,age:i*.05},e,2,ground)}
// In a full grip the palm really reaches the target's near flank, not a
// decorative fixed location on the caster.
h.tick({x:0,z:0,y:3,x2:18,z2:0,y2:5,age:.65,targetSize:1},.65);assert(h.group.children[0].position.x>16&&h.group.children[0].position.x<18);
console.log('PASS',checks,'finite hand mesh / terrain / expulsion samples, vertical and zero-length paths, reach-to-target');
