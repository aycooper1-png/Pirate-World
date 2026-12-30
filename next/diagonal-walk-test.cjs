// Source-level deterministic geometry regression (not a rendered playtest).
// next/: node diagonal-walk-test.cjs [optional old voyage.js path]
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const src=fs.readFileSync(process.argv[2]||path.join(__dirname,'voyage.js'),'utf8');
const begin=src.indexOf(' const X=next.x,Y=next.y;');
const end=src.indexOf(' if(vista&&foot){',begin);
assert(begin>=0&&end>begin,'movement collision block not found');
const run=new Function('next','player','vista','Play','ship','foot','v','ox','oy',src.slice(begin,end));
const foot={};
function sample({x=1,z=1,block=()=>false,shore=()=>foot,form=()=>true}={}){
 const player={x:0,y:0},Play={moveFeet:(x,y)=>Object.assign(player,{x,y}),footAt:shore,strayFootClear:form};
 run({x,y:z},player,{blocked:block},Play,{},foot,1,0,0);
 return [player.x,player.y,Play.wallStop];
}
for(const [x,z] of [[1,1],[-1,1],[-1,-1],[1,-1]]){
 const corridor=(u,v)=>Math.abs(u*x-v*z)>.25;
 assert.deepEqual(sample({x,z,block:corridor}),[x,z,false],'clear diagonal through narrow corridor');
 // A barrier on the actual diagonal (but not at the destination) must stop it.
 const middle=(u,v)=>corridor(u,v)||Math.hypot(u,v)>.4&&Math.hypot(u,v)<.9;
 assert.deepEqual(sample({x,z,block:middle}),[0,0,true],'no tunneling across the middle');
 assert.deepEqual(sample({x,z,block:corridor,shore:(u,v)=>Math.hypot(u,v)>.4&&Math.hypot(u,v)<.9?null:foot}),[0,0,true],'no shoreline bypass');
 assert.deepEqual(sample({x,z,block:corridor,form:(u,v)=>!(Math.hypot(u,v)>.4&&Math.hypot(u,v)<.9)}),[0,0,true],'no form clearance bypass');
}
assert.deepEqual(sample(),[1,1,false],'ordinary clear walk unchanged');
assert.deepEqual(sample({block:(x,z)=>x>.5}),[0,1,false],'ordinary wall slide unchanged');
assert.deepEqual(sample({x:1,z:0,block:x=>x>.5}),[0,0,true],'single-axis wall stays blocked');
console.log('108 diagonal walk: 19 fixed checks; 4 rotations, swept middle, shore, form, clear/slide/straight — PASS');
