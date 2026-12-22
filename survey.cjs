// Headless survey of the navigable chart and each district's architecture.
const fs=require('node:fs'),assert=require('node:assert/strict');
const {settlement}=require('./settlements.js'),{wonderSite}=require('./wonders.js');
class Path2D{lineTo(){}closePath(){}}
class Blueprint{
 constructor(){this.blocks=[]}
 bar(){}tri(){}part(){}
}
const {worlds,coastDistance,rand,riverX,islandAt}=new Function('Path2D',fs.readFileSync(__dirname+'/seas.js','utf8')+';return {worlds,coastDistance,rand,riverX,islandAt}')(Path2D);
const islands=worlds.filter(b=>b.type!=='ridge'),times=[];
let channels=0,sites=0;
assert.equal(new Set(islands.map(b=>b.name)).size,119);
for(const b of islands){
 const onLand=(x,z)=>islandAt(b.x+x,b.y+z)===b;
 assert.ok(onLand(0,0),b.name);
 times.push((b.points[0][0]-b.points[50][0])/43);
 for(const [i,s] of b.sites.entries()){
  sites++;
  assert.ok(s.name&&onLand(s.x,s.z),b.name+' '+s.kind);
  const r=rand(b.id*7919+i*3517+6931),B=new Blueprint();
  if(s.kind==='town')settlement(B,b,s.x,s.z,()=>0,r,true);
  else if(s.kind!=='center')wonderSite(B,b,s.x,s.z,()=>0,r,true,s.kind);
  else if(['town','canal','desert','sakura'].includes(b.type)){
   for(const sign of [-1,1])for(let j=0;j<(b.type==='sakura'?2:3);j++){
    const X=sign*(87+(b.type==='canal'?24:0)),Z=(j-1)*119;
    if(coastDistance(b,X,Z)>=134)settlement(B,b,X,Z,()=>0,rand(32191+b.id*179+j*691+sign),true)
   }
  }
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
assert.equal(sites,785);assert.equal(channels,47);
console.log('Chart verified',islands.length,'islands,',sites,'sites,',channels,'channels. Median east-west span in seconds',times.sort((a,b)=>a-b)[59].toFixed(1));
