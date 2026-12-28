// Headless survey of the navigable chart and each district's architecture.
const fs=require('node:fs'),assert=require('node:assert/strict');
const {berth}=require('./waterfront.js');
const {buildDistrict}=require('./districts.js');
const {settlement}=require('./settlements.js'),{wonderSite}=require('./wonders.js');
const {buildFort}=require('./marine-fort.js');
const {buildFortressPort,fortressLayout}=require('./fortress-port.js');
class Path2D{lineTo(){}closePath(){}}
class Blueprint{
 constructor(){this.blocks=[]}
 bar(){}tri(){}
 part(kind,color,x,y,z,w,h,d){
  assert.ok([x,y,z,w,h,d].every(Number.isFinite),'invalid '+kind+' dimensions');
  if(kind==='box'&&w===14&&h===.12&&d===1.92)(this.planks??=[]).push([x,y,z])
 }
}
const {worlds,coastDistance,rand,riverX,islandAt,planRoads,roadDistance,quay}=new Function('Path2D',fs.readFileSync(__dirname+'/seas.js','utf8')+';return {worlds,coastDistance,rand,riverX,islandAt,planRoads,roadDistance,quay}')(Path2D);
Object.assign(global,{coastDistance,roadDistance});
const islands=worlds.filter(b=>b.type!=='ridge'),times=[];
let berths=0,piers=0,channels=0,sites=0,homes=0,markets=0;
assert.equal(new Set(islands.map(b=>b.name)).size,129);
assert.equal(new Set(islands.map(b=>b.culture)).size,42);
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
  assert.ok(onLand(b.port.x,shore+65*sign)&&!onLand(b.port.x,shore+85*sign),b.name+' dock')
 }
 times.push((b.points[0][0]-b.points[50][0])/43);
 for(const [i,s] of b.sites.entries()){
  sites++;
  assert.ok(s.name&&onLand(s.x,s.z),b.name+' '+s.kind);
  const r=rand(b.id*7919+i*3517+6931),B=new Blueprint();
  if(s.kind==='fortress-port'){
   assert.equal(b.name,fortressLayout.island);
   assert.ok(onLand(s.x,s.z+177*s.sign)&&!onLand(s.x,s.z+210*s.sign));
   assert.ok(fortressLayout.path.every(([u,v])=>onLand(s.x+u,s.z+s.sign*v)));
   buildFortressPort(B,s,()=>7,true);
  }
  if(['port','capital','manor','farm'].includes(s.kind)){
   buildDistrict(B,b,s,()=>0,r,true,settlement,()=>{});
   if(s.kind==='port'){
    piers++;
    assert.equal(B.planks.length,50);
    B.planks.forEach(([x,y,z],i)=>{
     assert.ok(Math.abs(x-s.x)<1e-6&&y===2.39&&Math.abs(z-s.shore-(-23+2*i)*s.sign)<1e-6,b.name+' misaligned deck')
    });
    for(const side of [-1,1])if(berth(B,b,s,side))berths++
   }
   if(s.kind==='capital')assert.ok(!B.blocks.some(([x,z,r])=>Math.abs(x-s.x)<r&&z>s.z-60),b.name+' gate obstructed')
  }
  else if(s.kind==='fort')buildFort(B,b,s,()=>0,true);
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
console.log(piers,'piers aligned,',berths,'boats moored');
console.log(homes,'market buildings in',markets,'towns');
assert.equal(sites,877+piers); // Breakwater and Greyglass add sites, with stable island IDs.
assert.equal(channels,49);
console.log('Chart verified',islands.length,'islands,',sites,'sites,',channels,'channels. Median east-west span in seconds',times.sort((a,b)=>a-b)[64].toFixed(1));

// Verify ground paths against the actual town footprints over a full orbit.
const {regionalWildlife}=require('./fauna.js'),T=require('three');
global.coastDistance=coastDistance;
class AnimalBatch extends Blueprint{
 finish(){return new T.Mesh()}
}
const scene=new T.Scene(),nearby=new Map(),animate=regionalWildlife(AnimalBatch,scene,()=>0,nearby);
const mixes=new Set(),flyers=new Set();
for(const b of islands){
 const s=b.sites.find(site=>site.kind==='town')||b.sites[0],B=new Blueprint();
 if(s.kind==='town')settlement(B,b,s.x,s.z,()=>0,rand(b.id+1),true);
 nearby.set(b,B);
 for(let t=0;t<16;t+=.5){
  const quality=t<4?'lite':t<12?'balanced':'ultra';
  animate(t,b,b.x+s.x,b.y+s.z+59,undefined,quality);
  assert.equal(scene.children.length,6);
  const flyer=scene.children[5];flyers.add(flyer.name);
  assert.ok(flyer.visible&&Number.isFinite(flyer.position.y)&&islandAt(flyer.position.x,flyer.position.z)===b,b.name)
  for(const animal of scene.children.slice(0,2)){
   if(s.kind==='town')assert.ok(animal.visible,b.name);
   if(!animal.visible)continue;
   const {x,z}=animal.position;
   assert.ok(islandAt(x,z)===b&&B.blocks.every(([u,v,r])=>Math.hypot(x-b.x-u,z-b.y-v)>r+2),b.name)
  }
 }
 mixes.add(scene.children.slice(0,5).map(o=>o.name).join(' '));
}
assert.equal(mixes.size,70);
assert.deepEqual([...flyers].sort(),['Cloud ray','Dusk wyvern','Frost owl','Lantern koi','Petal fox','Sun scarab']);
animate(0,null,0,0);
assert.equal(scene.children.length,0);
console.log('Regional wildlife verified',mixes.size,'mixes,',flyers.size,'sky species, three quality levels and offshore cleanup');
const {realm,routeNames}=require('./realms.js');
const all=new Set();
let maxStep=0;
for(const b of islands){
 const names=routeNames(b).split(' · ');
 assert.equal(new Set(names).size,3,b.name);
 const {u,v}=b.zones;
 const reached=new Set();
 for(let j=-700;j<=700;j++){
  const x=j*.001*b.w*u,z=j*.001*b.h*v;
  const m=realm(b,x,z);
  if(coastDistance(b,x,z)>0){reached.add(m.name);all.add(m.name)}
  for(const key of ['dark','magic','power','red','play','mist','speed'])assert.ok(Number.isFinite(m[key]));
  if(j<700){
   const q=realm(b,x+.001*b.w*u,z+.001*b.h*v);
   for(const key of ['dark','magic','red','play','speed'])maxStep=Math.max(maxStep,Math.abs(m[key]-q[key]))
  }
 }
 assert.equal(reached.size,3,b.name);
}
assert.equal(all.size,9);assert.ok(maxStep<.012);
console.log('Regions verified',all.size,'types, maximum transition step',maxStep);

// All sighting viewpoints should be afloat and separated from land.
const {population}=require('./waterfront.js');
const {legend,habitats}=require('./bestiary.js');
const climate=new Function('Path2D',fs.readFileSync(__dirname+'/seas.js','utf8')+';return climateAt')(Path2D);
const sightings=habitats(islands,climate);
assert.equal(sightings.length,31);
assert.equal(sightings.filter(p=>p.kind==='mermaid').length,2);
for(const {kind,x,z} of sightings){
 const mer=kind==='mermaid',shark=kind==='shark';
 assert.ok(!islandAt(x+(mer?16:shark?42:51),z+(mer?18:shark?46:93)));
 for(let i=0;i<32;i++)assert.ok(!islandAt(x+95*Math.sin(i),z+95*Math.cos(i)))
}
assert.equal(new Set(islands.map(population)).size,23);
assert.equal(new Set(islands.map(legend).filter(Boolean)).size,3);
console.log('Populations, legendary animals and',sightings.length,'water viewpoints verified');

const {wardBuildings}=require('./settlements.js');
// Exercise the same triangle sampler used for walking and foundations.
const source=fs.readFileSync(__dirname+'/scenery.js','utf8');
const elevation=new Function('realm','coastDistance',
 'const {sin,cos,sqrt,hypot,atan2,pow,abs,max,min,PI}=Math;'+
 source.slice(source.indexOf('const smooth=t=>'),source.indexOf('// Neighboring sections'))+
 ';return elevation')(realm,coastDistance);
let lanes=0,lots=0;
for(const b of islands){
 const built=[];
 for(const w of b.wards){
  assert.ok(roadDistance({...b,roads:b.roads.slice(0,-b.wards.length)},...w.point(0))<.01,b.name+' lost junction');
  const B=new Blueprint();
  wardBuildings(B,b,w,()=>0,true);
  assert.equal(B.blocks.length,w.n*2);
  for(const [x,z,r] of B.blocks){
   assert.ok(coastDistance(b,x,z)>r&&roadDistance(b,x,z)>r+5,b.name+' obstructed side street');
   assert.ok(built.every(([a,c,k])=>Math.hypot(x-a,z-c)>k+r),b.name+' overlapping side street');
   const level=elevation(b,x,z);
   for(const i of [-9,9])for(const j of [-9,9]){
    const delta=Math.abs(elevation(b,x+i,z+j)-level);
    assert.ok(delta<.65,b.name+' uneven footing '+delta)
   }
   built.push([x,z,r]);lots++
  }
  lanes++
 }
}
console.log(lanes,'connected side streets,',lots,'new buildings on',islands.filter(b=>b.wards.length).length,'islands');
assert.ok(lanes>100);
