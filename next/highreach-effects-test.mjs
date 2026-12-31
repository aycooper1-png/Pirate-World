import assert from 'node:assert/strict';
import {highreachEffectModels as models} from './play/highreach-effects.mjs';
const a=models['sp-hr-impact'](),b=models['sp-hr-toss']();
let n=0;
for(const range of [7,12,24])for(let i=0;i<=84;i++){
 const age=i/100,ground=(x,z)=>.5*Math.sin(x/2)+.5*Math.cos(z/3)+2;
 a.tick({x:20,z:5,age,range},age,2,ground);
 a.group.traverse(m=>{if(m.isMesh){assert([...m.geometry.attributes.position.array].every(Number.isFinite));if(m.isInstancedMesh)assert([...m.instanceMatrix.array].every(Number.isFinite))}});
 const p=a.group.children[0].geometry.attributes.position;
 for(let j=0;j<p.count;j++){assert(Math.hypot(p.getX(j),p.getZ(j))<range*1.16);assert(p.getY(j)>=ground(20+p.getX(j),5+p.getZ(j))-2-.0001)}
 n++;
}
for(let i=0;i<=66;i++){
 const age=.6+i/100,trail=Array.from({length:Math.min(15,1+i)},(_,j)=>[0,j*.15,j*1.3]);b.tick({age,bearing:0,trail});
 assert([...b.group.children[0].geometry.attributes.position.array].every(Number.isFinite));n++;
}
console.log('PASS',n,'finite terrain-impact and throw trajectory frames');
