'use strict';
const assert=require('node:assert/strict');
const {slabContains,safeWall}=require('./bulwark-placement.js');

const base={x:0,z:0,angle:0,length:12,width:1.4};
const occupant={x:0,z:3,radius:.7};
const fixture={clear:()=>true,protectedPoints:[],occupants:[occupant]};
assert(slabContains(base,{x:6.4,z:.83},.5),'rounded corner overlaps the actual rectangle');
assert(!slabContains(base,{x:6.4,z:1.1},.5),'diagonal clearance remains usable');
assert.equal(safeWall(base,fixture),null,'a flank remains reachable on open ground');
assert.equal(safeWall(base,{...fixture,protectedPoints:[{x:4,z:1.5,radius:1}]}),'access point');
assert.equal(safeWall(base,{...fixture,occupants:[{x:3,z:1.2,radius:.7}]}),'body in the footprint');
assert.equal(safeWall(base,{...fixture,clear:p=>p.x<5}),'bad footing');
assert.equal(safeWall(base,{...fixture,clear:(p,r)=>Math.abs(p.x)+r<=6.4&&p.z+r<=8}),'blocks a way out');
assert.equal(safeWall({...base,length:8},{...fixture,clear:(p,r)=>Math.abs(p.x)+r<=6.4&&p.z+r<=8}),null);
console.log('PASS Bulwarkhand placement draft: rotated slab clearance, protected access, occupied footprint, shore, sealed pocket and valid flank');
