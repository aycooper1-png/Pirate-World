import assert from 'node:assert/strict';
import {inProtectedHull} from './play/cutter-exterior-clip.mjs';
import {FLOOR,linerHalf,ceilingAt,upperSurface} from './play/cutter-interior.mjs';
let interior=0,deck=0,outside=0;
for(let z=-6.8;z<=5.55;z+=.05)for(let y=FLOOR;y<=ceilingAt(z);y+=.05){let edge=linerHalf(z,y);for(let f=-1;f<=1.0001;f+=.1){assert(inProtectedHull(edge*f,y,z),JSON.stringify({x:edge*f,y,z}));interior++;}}
for(let z=-8.0;z<=6.1;z+=.1)for(let x=-4;x<=4;x+=.1){let y=upperSurface(x,z);if(y===null)continue;for(let i=0;i<=2.1;i+=.1){assert(inProtectedHull(x,y+i,z),JSON.stringify({x,y,z,i}));deck++;}}
for(let z=-10;z<=10;z+=.1)for(let y=-2;y<=9;y+=.1){for(let x of [-5,5]){assert(!inProtectedHull(x,y,z));outside++;}}
console.log('PASS CPU profile samples',JSON.stringify({interior,deck,outside}));
