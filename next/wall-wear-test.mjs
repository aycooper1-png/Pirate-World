import assert from 'node:assert/strict';
import {makeWallWear,wearMasks,wearBlend,WALL_WEAR_SIZE as n} from './wall-wear.mjs';
const a=makeWallWear(),b=makeWallWear(),other=makeWallWear(923),sums=[0,0,0,0],counts=[0,0,0,0];
assert.equal(a.length,65536);assert.deepEqual(a,b);assert.notDeepEqual(a,other);
let vertical=0,horizontal=0,maxDelta=0;
for(let y=0;y<n;y++)for(let x=0;x<n;x++){
 const i=4*(y*n+x),m=Array.from(a.subarray(i,i+4),v=>v/255);
 for(let c=0;c<4;c++){sums[c]+=m[c];counts[c]+=m[c]>.1}
 const xx=4*(y*n+(x+1)%n),yy=4*(((y+1)%n)*n+x);
 horizontal+=Math.abs(a[i+1]-a[xx+1]);vertical+=Math.abs(a[i+1]-a[yy+1]);
 const q=wearBlend(m,0,3);assert(q.wet>=0&&q.wet<=.37&&q.lichen<=.12&&q.chalk<=.075&&q.roughness>=-.17&&q.roughness<=.34);
 assert.equal(wearBlend(m,1,2).w,0);assert.equal(wearBlend(m,0,340).w,0);
 assert(wearBlend(m,0,150).w>=wearBlend(m,0,250).w);
 const uv=[(x+.5)/n,(y+.5)/n],p=wearMasks(...uv),r=wearMasks(uv[0]+1,uv[1]-1);
 for(let c=0;c<4;c++)maxDelta=Math.max(maxDelta,Math.abs(p[c]-r[c]))
}
assert(maxDelta<1e-10);assert(horizontal>vertical*2.2);
for(let c=0;c<4;c++)assert(counts[c]>n*n*.005&&counts[c]<n*n*.99);
console.log('PASS',JSON.stringify({pixels:n*n,bytes:a.length,maxDelta,means:sums.map(x=>x/(n*n)),visibleMaskPixels:counts,streakAspect:horizontal/vertical}));
