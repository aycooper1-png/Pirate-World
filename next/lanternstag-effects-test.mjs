import assert from 'node:assert/strict';
import {lanternstagEffectModels as models} from './play/lanternstag-effects.mjs';
import {makeStag,poseStag} from './play/whole-beast.mjs';
import {Vector3} from 'three';
const validate=g=>g.traverse(m=>{if(m.isMesh){for(const v of m.geometry.attributes.position.array)assert(Number.isFinite(v));if(m.isInstancedMesh)for(const v of m.instanceMatrix.array)assert(Number.isFinite(v));}});
let count=0;
const C=models['sp-stag-comet'](), R=models['sp-stag-dawn'](), T=models['sp-stag-tines'](), B=models['sp-stag-blind']();
for(let i=0;i<=120;i++){
 const age=i/100,angle=age*6,trail=Array.from({length:16},(_,j)=>[-j*.4*Math.sin(angle-j*.08),j*.09,j*.4*Math.cos(angle-j*.08)]);
 C.tick({trail:i?trail:[[0,0,0]],bearing:angle,age,seed:4},age);validate(C.group);
 const v=C.group.children[0].geometry.attributes.position;for(let j=0;j<v.count;j++)assert(Math.hypot(v.getX(j),v.getY(j),v.getZ(j))<7);
 const ground=(x,z)=>2+Math.sin(x*.16)*.45+Math.cos(z*.17)*.45;
 R.tick({x:8,z:10,age:age/2},age,2,ground);validate(R.group);
 const p=R.group.children[0].geometry.attributes.position;for(let j=0;j<p.count;j++){assert(Math.hypot(p.getX(j),p.getZ(j))<19);assert(Math.abs(p.getY(j)-(ground(8+p.getX(j),10+p.getZ(j))-2+.08+(j%4===1?.035:0)))<.0001)}
 T.tick({charge:Math.sin(Math.PI*age/1.2),wide:1.7},age);validate(T.group);
 B.tick({left:3*(1-age/1.2)},age);validate(B.group);
 count+=4;
}
for(const painted of [true,false]){
 const s=makeStag(painted);let top=0,down=Infinity;
 for(let i=0;i<=90;i++){const t=i/100,r=t<.45?t/.45:Math.max(0,1-(t-.45)/.29);poseStag(s,t,false,null,{kind:'idle'},{stagRear:r,stagLand:0,stagCharge:r});s.root.updateMatrixWorld(true);
  const p=s.bones['fhoof-'].getWorldPosition(new Vector3());const h=s.bones['hhoof-'].getWorldPosition(new Vector3());top=Math.max(top,p.y);down=Math.min(down,h.y);assert(Number.isFinite(h.y)&&Number.isFinite(p.y));if(r>.18)assert(Math.abs(h.y-.92)<.06);
  if(i===45)assert(s.bones.core.rotation.x<-.75);
  count++;
 }console.log('Stag rear measured forefoot highest',top.toFixed(2),'hindfoot lowest',down.toFixed(2));assert(top>3);
}
console.log('PASS',count,'comet, terrain ring, tines, blind and whole-body frames');
