// Verify both detail levels and catch invalid vertices before WebGL uploads.
const assert=require('node:assert/strict');
const {specimen}=require('./wild-plants.js');
const {photoGrass,photoTree}=require('./photo-trees.js');
const check=g=>{
 const n=g.attributes.position.count;
 assert(n>0&&n%3===0);
 for(const key of ['position','color','uv','normal','mat']){
  const a=g.attributes[key];
  assert.equal(a.count,n);
  assert(a.array.every(Number.isFinite),key)
 }
 g.computeBoundingSphere();
 assert(g.boundingSphere.radius<100);
 return n/3
};
for(const kind of ['palm','bamboo','spore','cactus']){
 for(let style=0;style<5;style++){
  const triangles=[false,true].map(near=>{
   const g=specimen(kind,style*77+kind.length*13+5,near,style);
   assert(g.attributes.mat.array.every(x=>x===9||x===12.75||Math.abs(x-13.1)<.001));
   return check(g)
  });
  assert(triangles[0]<triangles[1]);
  if(!style)console.log(kind,'far / near triangles',triangles)
 }
}
for(const habitat of ['','scrub','fern','bush','bog','meadow','frost','palm']){
 const r=()=>.37;
 const n=check(photoGrass(r,{habitat,flower:'#fed65e'}));
 assert(n<180)
}
for(const kind of ['oak','ash','aspen','pine','spread','blossom','bare','column']){
 for(const near of [true,false])check(photoTree(kind,71,near,{marsh:kind==='spread'}))
}
console.log('Realistic plant buffers passed');
