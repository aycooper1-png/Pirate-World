import assert from 'node:assert/strict';
import {rockHeight,rockContact} from './play/rock-contact.mjs';
const geom={attributes:{position:{array:new Float32Array([0,10,0,10,20,0,0,10,10,0,40,0,10,50,0,0,40,10,-70,6,-70,-55,6,-70,-70,6,-55])}}};
assert.equal(rockHeight(geom,2,2),42);assert.equal(rockHeight(geom,10,10),-Infinity);assert.equal(rockHeight(geom,-68,-68),6);assert.equal(rockHeight(geom,NaN,0),-Infinity);
assert.equal(rockContact(geom,2,2,.1,()=>20)>20,true);assert.equal(rockContact(geom,12,10,1,()=>0),0);assert.equal(rockContact(geom,2,2,.1,()=>100),0);
console.log('rock triangle highest layer, negative index, bounds, finite guard, radius and ground-relative height pass');
