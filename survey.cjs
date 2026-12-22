// Headless survey of the navigable chart and each district's architecture.
const fs=require('node:fs'),assert=require('node:assert/strict');
const {buildDistrict}=require('./districts.js');
const {settlement}=require('./settlements.js'),{wonderSite}=require('./wonders.js');
class Path2D{lineTo(){}closePath(){}}
class Blueprint{
 constructor(){this.blocks=[]}
 bar(){}tri(){}part(){}
}
const {worlds,coastDistance,rand,riverX,islandAt,planRoads,roadDistance,quay}=new Function('Path2D',fs.readFileSync(__dirname+'/seas.js','utf8')+';return {worlds,coastDistance,rand,riverX,islandAt,planRoads,roadDistance,quay}')(Path2D);
Object.assign(global,{coastDistance,roadDistance});
const islands=worlds.filter(b=>b.type!=='ridge'),times=[];
let channels=0,sites=0,homes=0,markets=0;
assert.equal(new Set(islands.map(b=>b.name)).size,119);
assert.equal(new Set(islands.map(b=>b.culture)).size,32);
assert.equal(new Set(islands.filter(b=>b.type!==b.biome).map(b=>b.biome)).size,8);
for(const b of islands){
 assert.ok(b.culture&&b.ecology&&b.road&&Number.isFinite(b.paving),b.name);
 const onLand=(x,z)=>islandAt(b.x+x,b.y+z)===b;
 assert.ok(onLand(0,0),b.name);
 planRoads(b);assert.ok(!b.disconnected,b.name+' road broken');
 for(const line of b.roads)for(let i=1;i<line.length;i++){
  const [x,z]=line[i-1],[u,v]=line[i],n=Math.ceil(Math.hypot(u-x,v-z)/3);
  for(let j=0;j<=n;j++)assert.ok(onLand(x+(u-x)*j/n,z+(v-z)*j/n),b.name+' flooded road')
 }
 if(b.port){
  const {shore,sign}=b.port;
  assert.ok(onLand(0,shore+65*sign)&&!onLand(0,shore+85*sign),b.name+' dock')
 }
 times.push((b.points[0][0]-b.points[50][0])/43);
 for(const [i,s] of b.sites.entries()){
  sites++;
  assert.ok(s.name&&onLand(s.x,s.z),b.name+' '+s.kind);
  const r=rand(b.id*7919+i*3517+6931),B=new Blueprint();
  if(['port','capital','manor','farm'].includes(s.kind)){
   buildDistrict(B,b,s,()=>0,r,true,settlement,()=>{});
   if(s.kind==='capital')assert.ok(!B.blocks.some(([x,z,r])=>Math.abs(x-s.x)<r&&z>s.z-60),b.name+' gate obstructed')
  }
  else if(s.kind==='town')settlement(B,b,s.x,s.z,()=>0,r,true);
  else if(s.kind!=='center')wonderSite(B,b,s.x,s.z,()=>0,r,true,s.kind);
  else if(['town','canal','desert','sakura'].includes(b.type)){
   for(const sign of [-1,1])for(let j=0;j<(b.type==='sakura'?2:3);j++){
    const X=sign*(87+(b.type==='canal'?24:0)),Z=(j-1)*119;
    if(coastDistance(b,X,Z)>=134)settlement(B,b,X,Z,()=>0,rand(32191+b.id*179+j*691+sign),true)
   }
  }
  if(s.kind==='town'){
   const plots=B.blocks.filter(p=>p[2]>8);
   homes+=plots.length;markets++;
   for(const [i,[x,z,k]] of plots.entries())for(const [u,v,r] of plots.slice(i+1))
    assert.ok(Math.hypot(x-u,z-v)>k+r,b.name+' overlapping lots');
  }
  for(const [X,Z,k] of B.blocks)assert.ok(roadDistance(b,X,Z)>=k,b.name+" road through "+s.name);
  for(const [x,z,k] of B.blocks)for(let j=0;j<8;j++){
   const a=Math.PI*j/4;
   assert.ok(onLand(x+k*Math.cos(a),z+k*Math.sin(a)),b.name+' '+s.name+' has wet foundations')
  }
 }
 for(const r of b.channels){
  channels++;
  for(let j=0;j<=150;j++){
   const z=r.z+r.sign*b.h*1.55*j/150;
   assert.ok(!onLand(riverX(b,r,z),z),b.name+' has an obstructed channel')
  }
 }
}
console.log(homes,'market buildings in',markets,'towns');
assert.equal(sites,864);assert.equal(channels,47);
console.log('Chart verified',islands.length,'islands,',sites,'sites,',channels,'channels. Median east-west span in seconds',times.sort((a,b)=>a-b)[59].toFixed(1));

// Verify ground paths against the actual town footprints over a full orbit.
const {regionalWildlife}=require('./fauna.js'),T=require('three');
global.coastDistance=coastDistance;
class AnimalBatch extends Blueprint{
 finish(){return new T.Mesh()}
}
const scene=new T.Scene(),nearby=new Map(),animate=regionalWildlife(AnimalBatch,scene,()=>0,nearby);
const mixes=new Set();
for(const b of islands){
 const s=b.sites.find(site=>site.kind==='town')||b.sites[0],B=new Blueprint();
 if(s.kind==='town')settlement(B,b,s.x,s.z,()=>0,rand(b.id+1),true);
 nearby.set(b,B);
 for(let t=0;t<16;t+=.5){
  animate(t,b,b.x+s.x,b.y+s.z+59);
  assert.equal(scene.children.length,3);
  for(const animal of scene.children.slice(0,2)){
   if(s.kind==='town')assert.ok(animal.visible,b.name);
   if(!animal.visible)continue;
   const {x,z}=animal.position;
   assert.ok(islandAt(x,z)===b&&B.blocks.every(([u,v,r])=>Math.hypot(x-b.x-u,z-b.y-v)>r+2),b.name)
  }
 }
 mixes.add(scene.children.map(o=>o.name).join(' '));
}
assert.equal(mixes.size,32);
animate(0,null,0,0);
assert.equal(scene.children.length,0);
console.log('Regional wildlife verified',mixes.size,'mixes and offshore cleanup');
