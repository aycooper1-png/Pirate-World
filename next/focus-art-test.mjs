import assert from 'node:assert/strict';
import {focusModels} from './play/focus-art.mjs';
const hill=(x,z)=>2+.16*x+.08*z;
for(const shape of ['line','cone','spot','ring']){
 const o={shape,x:0,z:0,reach:30,width:shape==='cone'?.5:4,way:.8};
 const m=focusModels['sp-aim'](o);m.tick(o,1,2,hill);
 assert.equal(m.group.children.length,3);
 for(const mesh of m.group.children.slice(1)){
  const a=mesh.geometry.attributes.position;
  const n=mesh.geometry.drawRange.count;assert(n>0&&n<=a.count&&n%3===0);
  for(let i=0;i<n;i++)assert(Number.isFinite(a.getX(i)+a.getY(i)+a.getZ(i)));
 }
 console.log(shape,m.group.children.map(x=>x.geometry.drawRange.count));
}
const lock=focusModels['sp-lock']();lock.tick({},3);assert.equal(lock.group.children[0].children.length,8);
console.log('Focus marker geometry OK');
