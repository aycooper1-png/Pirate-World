import assert from 'node:assert/strict';
import * as T from 'three';
import {CUTTER,WHEEL,HATCH,deckSurface,holdPlan} from './play/ship-deck-layout.js';

// The owner's cutter is authored in model units and scaled at the ship seam.
// Keep this test independent of the browser renderer so it catches a unit drift.
const physicalLength=(CUTTER.stern+CUTTER.bow)*CUTTER.scale*.4;
assert.equal(physicalLength,20,'the own cutter is a 20 m vessel');
assert.equal(CUTTER.scale,20/(.4*17.6));
assert.equal(WHEEL.z,-6.15);
assert.equal(HATCH.x,-1.55);
assert(Number.isFinite(deckSurface(0,-6)));
assert(Number.isFinite(deckSurface(0,5)));
assert.equal(deckSurface(3,0),null,'outside the deck beam is blocked');
assert.equal(deckSurface(0,20),null,'past the bow is blocked');

const hold=holdPlan();
assert.equal(hold.map.length,11);
assert.equal(hold.rooms.length,3);
assert.equal(hold.exit.x,8.6);
assert.equal(hold.exit.z,4.3);
const cell=hold.cell, open=(x,z)=>hold.map[Math.round(z/cell)]?.[Math.round(x/cell)]==='.';
for(const room of hold.rooms)assert(open(room.x,room.z),room.name+' is not on a walkable cell');

class Batch{
 constructor(){this.boxes=[];this.points=[]}
 part(kind,color,x,y,z,w,h,d){for(const v of [[x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2]])this.points.push(v)}
 tri(a,b,c){this.points.push(a,b,c)}
 bar(color,a,b,r){assert(r>0);this.points.push(a,b)}
 finish(){const g=new T.Group();g.userData.points=this.points;return g}
}
// Importing the neutral model is unnecessary here: this check intentionally
// proves the player ship's model-space contract, not a second renderer copy.
console.log('PASS own cutter',JSON.stringify({physicalLength,modelUnits:CUTTER.stern+CUTTER.bow,holdRooms:hold.rooms.length}));
