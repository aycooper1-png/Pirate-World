const assert=require('node:assert/strict');
const {seaBoot,antlers,horns,townBoot}=require('./outfitter.js');
function collect(build){
 const points=[];
 build({tri(a,b,c,dye){
  assert.ok(dye);
  for(const v of [a,b,c]){
   assert.equal(v.length,3);
   assert.ok(v.every(Number.isFinite));
   points.push(v)
  }
 },part(){}});
 return points
}
for(const [build,axis,count] of [
 [(b,s)=>seaBoot(b,s,'ink','oak','hide','gold'),0,930],
 [(b,s)=>antlers(b,s,0,0,1,'root','tip'),2,808],
 [(b,s)=>horns(b,s,0,0,false,'root','tip'),2,136],
 [(b,s)=>horns(b,s,0,0,true,'root','tip'),0,136]
]){
 const left=collect(b=>build(b,-1)),right=collect(b=>build(b,1));
 assert.equal(left.length,count*3);
 assert.equal(right.length,left.length);
 for(let i=0;i<left.length;i++)for(let j=0;j<3;j++)
  assert.ok(Math.abs(left[i][j]-(j===axis?-1:1)*right[i][j])<1e-6);
 if(count===930){
  const sole=Math.min(...left.map(p=>1.77+p[1]));
  assert.ok(sole>=0&&sole<.03)
 }
}
const town=collect(b=>townBoot(b,0,0,'ink','skin','gold'));
assert.ok(town.every(p=>p[1]>=0&&p[1]<.5));
console.log('Matched left and right cast parts and checked shoe clearance');
