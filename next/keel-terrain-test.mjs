import assert from 'node:assert/strict';
import {keelArt} from './play/keel-art.js';

const art=keelArt('keel-crack'),event={x:34,z:17,radius:28,phase:.4};
function triangles(sample){
 art.keel(event,sample(event.x,event.z),sample);
 const y0=sample(event.x,event.z),vertices=art.group.children[0].geometry.attributes.position.array,out=[];
 for(let i=0;i<vertices.length;i+=9){
  const triangle=[0,3,6].map(j=>[event.x+vertices[i+j],y0+vertices[i+j+1],event.z+vertices[i+j+2]]);
  if(triangle.every(p=>p[0]===event.x&&p[1]===y0&&p[2]===event.z))continue;
  out.push(triangle)
 }
 return out
}
const flat=triangles(()=>0);
assert(flat.length===160&&flat.every(tri=>tri.every(([,h])=>Math.abs(h-.12)<.00001)));
const ramp=(x,z)=>5+.21*x+.03*z;
const sloped=triangles(ramp);
assert(sloped.length===160&&sloped.every(tri=>tri.every(([x,y,z])=>Math.abs(y-ramp(x,z)-.12)<.001)));
const cliff=(x)=>x>=36.631?3:16;
const broken=triangles(cliff);
assert(broken.length<160&&broken.length>80);
assert(broken.every(tri=>tri.every(([x,y])=>Math.abs(y-cliff(x)-.12)<.001)));
assert(broken.every(tri=>tri.every(([x])=>(x>=36.631)===(tri[0][0]>=36.631))));
console.log('PASS flat deck, continuous slope, and no triangle bridging a stepped cliff');
