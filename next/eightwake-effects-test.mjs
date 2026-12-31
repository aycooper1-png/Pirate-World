import assert from 'node:assert/strict';
import {eightwakeEffectModels,whipCurve} from './play/eightwake-effects.mjs';
const [whip,ink]=['sp-eightwake-whip','sp-eightwake-ink'].map(k=>eightwakeEffectModels[k]());
const valid=g=>{g.traverse(m=>{if(m.isMesh){const p=m.geometry.attributes.position;assert([...p.array].every(Number.isFinite));if(m.isInstancedMesh)assert([...m.instanceMatrix.array].every(Number.isFinite));}})};
let n=0;
for(const bearing of [0,Math.PI/2,Math.PI,Math.PI*1.5])for(const side of [-1,1])for(let i=0;i<=60;i++){
 const progress=i/60;whip.tick({progress,side,bearing});valid(whip.group);
 const end=whipCurve(1,progress,side,bearing),length=Math.hypot(end[0],end[2]);assert(length<15.51);if(i===30)assert(length>15.4);
 n++;
}
for(let i=0;i<=150;i++){
 const age=i/30;ink.tick({x:14,z:22,age},age,2,(x,z)=>2+Math.sin(x/3)*.4+Math.cos(z/4)*.3);valid(ink.group);
 const m=ink.group.children[0],p=m.geometry.attributes.position;for(let j=0;j<p.count;j++){assert(Math.hypot(p.getX(j),p.getZ(j))<13.27);assert(Math.abs(p.getY(j)-(Math.sin((14+p.getX(j))/3)*.4+Math.cos((22+p.getZ(j))/4)*.3+.045))<.0001)}
 if(i===150)assert.equal(m.material.opacity,0);
 n++;
}
console.log('PASS',n,'finite articulated frames, full reach, bounded ink and terrain contact; expiry');
