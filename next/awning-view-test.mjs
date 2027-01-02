import assert from 'node:assert/strict';
import {clothRay,clothOpacity} from './play/awning-view.mjs';
let count=0;
// Local ray, arbitrary directions, front/behind and disjoint protected geometry.
for(let i=0;i<32;i++){
 const a=i*Math.PI/16,eye=[0,9,0],hero=[16*Math.sin(a),3,16*Math.cos(a)],d=hero.map((v,j)=>v-eye[j]);
 for(const t of [-.4,0,.02,.1,.25,.5,.86,.92,.99,1.1,2])for(const e of [0,.6,1.65,2,3.1,4.15,5,10]){
  const surface=[t*d[0]+Math.cos(a)*e,eye[1]+t*d[1],t*d[2]-Math.sin(a)*e];
  const f=clothRay(eye,surface,hero);assert(Number.isFinite(f)&&f>=0&&f<=1);
  assert.equal(clothOpacity({marked:false,active:true,eye,surface,hero}),1);
  assert.equal(clothOpacity({marked:true,active:false,eye,surface,hero}),1);
  if(t<=0||t>=1||e>4.2)assert(f<1e-9);
  if(t>=.1&&t<=.86&&e<=1.65)assert(f>.99999);
  count++
 }
}
assert.equal(clothOpacity({marked:true,active:true,eye:[0,8,0],hero:[0,3,20],foe:[12,3,20],surface:[6,5.5,10]}),0);
console.log('PASS',count,'ray cases + foe ray; unmarked and disabled always opaque');
