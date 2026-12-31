const assert=require('node:assert/strict');
const L=require('./marine-hq-layout.js');

assert.equal(L.roughWalkPathClear(),true,'rough HQ route intersects a solid block');
assert.deepEqual(L.roughWalkRoute.map(p=>p.name),[
 'inside-gate','lower-court','hall-approach','wall-overlook','wall-side','east-quay'
]);
for(const p of L.roughWalkRoute)assert.equal(L.navySolid(p.u,p.v,.8,false),false,`blocked route node ${p.name}`);
assert.equal(L.navySolid(0,278,.8,false),true,'closed sea gate lost its wall');
assert.equal(L.navySolid(0,278,.8,true),false,'open sea gate did not lift');
assert.equal(L.hullSolid(81,140,20,false),true,'east quay stopped being hull-blocking');
assert.equal(L.basin(0,180),true,'military basin footprint changed');
assert.equal(L.basin(0,-120),false,'lower court entered the basin footprint');
console.log(JSON.stringify({
 route:L.roughWalkRoute.map(p=>p.name),
 routeClear:true,closedGate:true,openGate:true,quayHullBlocked:true
}));
