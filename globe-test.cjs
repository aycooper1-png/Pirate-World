// Run with node globe-test.cjs. No browser needed for the projection checks.
const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const ctx=vm.createContext({assert,console,Path2D:class{lineTo(){} closePath(){}}});
for(const file of ['seas.js','globe.js'])vm.runInContext(fs.readFileSync(file,'utf8'),ctx,{filename:file});
vm.runInContext(`
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
let samples=0;
for(tilt of [-PI/2,-.6,0,.6,PI/2]){
 for(longitude of [-2,0,PI,5,8]){
  for(const {x,y} of worlds){
   const [u,v,d]=globePoint(x,y);
   if(d<.00001)continue;
   const [a,b]=globePick(u,v);
   assert(Math.hypot(x-a,y-b)<.001);samples++
  }
 }
}
assert(samples>1000);
assert.equal(globePick(1.01,0),null);
assert.equal(seaPosition(-9,42).x,W-9);
assert.equal(seaPosition(W+9,42).x,9);
assert.deepEqual(seaPosition(23,-8),{x:23+W/2,y:8,crossed:true});
assert.deepEqual(seaPosition(W-2,H+11),{x:W/2-2,y:H-11,crossed:true});
for(let y=0;y<1000;y+=.5)assert.equal(!!beltAt(y*unit),regionAt(0,y*unit)==='Stillwater Belt');
console.log(samples,'visible island projections, both poles, seam and belt bounds passed');
`,ctx)
