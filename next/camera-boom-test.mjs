import {boomLength,boomNearCircle} from './play/camera-boom.mjs';
import assert from 'node:assert/strict';
let p=28;
for(let i=0;i<7200;i++){
 const d=12+(i%37),c=i%71<34?d*.31:d;
 const q=boomLength(p,d,c,1/60);
 assert(Number.isFinite(q)&&q<=Math.min(d,c)+1e-9&&q>=.35);
 if(p>Math.min(d,c))assert.equal(q,Math.min(d,c));
 if(p<Math.min(d,c))assert(q>=p);
 p=q
}
let a=4,b=4;
for(let k=0;k<30;k++)a=boomLength(a,27,27,1/30);
for(let k=0;k<60;k++)b=boomLength(b,27,27,1/60);
assert(Math.abs(a-b)<.025&&a>26.9);
assert.equal(boomLength(4,35,35,0,true),35);
assert(boomNearCircle(0,0,16,0,8,2,2));assert(!boomNearCircle(0,0,16,0,8,2.01,2));assert(!boomNearCircle(0,0,16,0,20,0,3.9));
console.log('PASS 7200 safe boom steps, equal 30/60Hz recovery, reset and broadphase',a,b);
