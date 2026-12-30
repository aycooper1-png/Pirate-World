import assert from 'node:assert/strict';
import {tackskinEffectModels as M} from './play/tackskin-effects.mjs';
const D=M['sp-tack-dart'](),R=M['sp-tack-rope'](),B=M['sp-tack-bind'](),ground=(x,z)=>2+.4*Math.sin(x/2)+.4*Math.cos(z/3);
const check=g=>g.traverse(m=>{if(m.isMesh){assert([...m.geometry.attributes.position.array].every(Number.isFinite));if(m.isInstancedMesh)assert([...m.instanceMatrix.array].every(Number.isFinite));}});
let n=0;
for(const [dx,dy,dz] of [[0,0,0],[0,12,0],[5,2,11],[-12,-3,7]])for(let j=0;j<=60;j++){
 const u=j/60;D.tick({dx:dx*u,dy:dy*u,dz:dz*u,progress:u},u);check(D.group);
 R.tick({x:4,z:6,x2:4+dx*u,z2:6+dz*u,y2:2+dy*u,age:.5*u},u,2);check(R.group);
 B.tick({x:4,z:6,radius:1.45+u,left:3*(1-u),age:u},u,2,ground);check(B.group);
 const p=B.group.children[0].geometry.attributes.position;for(let i=0;i<p.count;i++)assert(p.getY(i)>=ground(4+p.getX(i),6+p.getZ(i))-2-.0001);
 n+=3;
}
console.log('PASS',n,'finite elastic dart, rope, ground-following collar frames and vertical/zero-length cases');
