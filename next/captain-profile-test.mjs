import assert from 'node:assert/strict';
import {colors,labels,trims,normalizeCaptain,captainChoices,fitTones} from './painted-cast/captain-profile.mjs';
import {captainHeadwear} from './painted-cast/captain-headwear.mjs';
import {atelier} from './painted-cast/character-mesh.js';
const old={name:'Seafarer',face:2,skin:3,hair:4,coat:2};
assert.deepEqual(normalizeCaptain(old),{...old,headwear:0,iris:0});
assert.deepEqual(normalizeCaptain({name:23,face:3,hair:-2,skin:1.1,coat:'2',headwear:23,iris:null}),{name:'',face:0,skin:0,hair:0,coat:0,headwear:0,iris:0});
const base=normalizeCaptain(null),natural={skin:['#cc8862','#e6b594','#a9683f','#7d4a2e','#4f2f22'],hair:['#4a2733','#1d1a22','#8a3d20','#c99a52','#b9bcc0']};
assert(base.none);assert.deepEqual(captainChoices(base,natural),{});
for(const tones of [fitTones(),fitTones(natural)])for(const k of ['skin','hair','coat','iris'])assert.equal(tones[k].length,labels[k].length);
assert.equal(trims.length,colors.coat.length);
let count=0;
for(let face=0;face<3;face++)for(let skin=0;skin<8;skin++)for(let hair=0;hair<8;hair++)for(let coat=0;coat<8;coat++)for(let headwear=0;headwear<5;headwear++)for(let iris=0;iris<6;iris++){
 const p=normalizeCaptain({name:'Fit',face,skin,hair,coat,headwear,iris});
 for(const own of [undefined,natural]){const c=captainChoices(p,own),m=captainChoices(p,own,7);
  assert(c.skin&&c.hair&&c.uniform.every(Boolean));
  assert.equal(c.headwear,headwear);assert.equal(m.headwear,0);assert.equal(m.marineRank,7);
  assert.deepEqual(m.uniform,['#edf0e6','#274b63']);assert.deepEqual(m.iris,c.iris);
  if(iris)assert.equal(c.iris,colors.iris[iris]);else assert.equal(c.customIris,undefined);
 }
 count++
}
for(const real of [false,true])for(const kind of [0,1,2,3,4]){
 const M=atelier();captainHeadwear(M,{hero:true,headwear:kind},real);const g=M.finish(),n=g.attributes.position.count;
 if(kind<2){assert.equal(n,0);continue}
 assert(n>200&&n<15000);assert(g.attributes.position.array.every(Number.isFinite));assert(g.attributes.normal.array.every(Number.isFinite));
 assert(g.userData.bones.every(v=>v==='head'));g.computeBoundingBox();assert(g.boundingBox.min.y>5.45&&g.boundingBox.max.y<6.7);
}
console.log('PASS',count,'wardrobe combinations in both palettes and active Marine override; legacy, malformed saves and head-bound mesh checks');
