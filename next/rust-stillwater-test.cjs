const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const sandbox={URLSearchParams,Path2D:class{lineTo(){}closePath(){}},assert,console};vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(__dirname+'/seas.js','utf8')+'\n'+fs.readFileSync(__dirname+'/globe.js','utf8')+`
const keep=worlds.find(b=>b.rustKeep),s=keep.rustKeep;
assert.equal(keep.id,126);assert.equal(keep.x,695*unit);assert.equal(keep.y,521*unit);assert.equal(worlds.filter(b=>b.rustKeep).length,1);
assert.equal(keep.sites[0].name,'The Divide');assert.equal(islandAt(keep.x+s.x,keep.y+s.z),keep);
for(let x=-125;x<=125;x+=5)for(let z=-150;z<=150;z+=5){
 assert(coastDistance(keep,s.x+x,s.z+z)>250);
 assert.equal(islandAt(keep.x+s.x+x,keep.y+s.z+z),keep);
 assert(!worlds.some(o=>o!==keep&&Math.abs(keep.x+s.x+x-o.x)<o.w*1.25&&Math.abs(keep.y+s.z+z-o.y)<o.h*1.25&&coastDistance(o,keep.x+s.x+x-o.x,keep.y+s.z+z-o.y)>=0))
}
for(const line of keep.roads)for(let i=1;i<line.length;i++)for(let j=0;j<=100;j++){const f=j/100,x=line[i-1][0]*(1-f)+line[i][0]*f,z=line[i-1][1]*(1-f)+line[i][1]*f;assert(coastDistance(keep,x,z)>10);assert.equal(islandAt(keep.x+x,keep.y+z),keep)}
for(const b of belts){assert.equal(stillWaterDrive(b.low-1),1);assert.equal(stillWaterDrive(b.high+1),1);assert.equal(stillWaterDrive(b.low),1);assert.equal(stillWaterDrive(b.high),1);
 const mid=(b.low+b.high)/2;assert(Math.abs(stillWaterDrive(mid)-.16)<1e-12);
 for(let y=b.low;y<mid;y+=2){assert(stillWaterDrive(y)>=.16-1e-12&&stillWaterDrive(y)<=1);assert(stillWaterDrive(y+2)<=stillWaterDrive(y)+1e-12);assert(Math.abs(stillWaterDrive(y+2)-stillWaterDrive(y))<.005);assert(Math.abs(stillWaterDrive(y)-stillWaterDrive(2*mid-y))<1e-9)}
}
console.log('PASS: one original site on the unchanged central ridge; 3111 dry/unique court survey points, dry road samples, both continuous 16% central drive envelopes');
`,sandbox);
