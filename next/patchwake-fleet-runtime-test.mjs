import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import * as L from './play/fleet-layout.js';
import {visitorInterior} from './play/visitor-interiors.mjs';
const code=fs.readFileSync(new URL('play/fleet.js',import.meta.url),'utf8');
function game(enabled,saved=null){
 const player={x:500,y:500};let entered=0,left=0;
 const P={on:true,ship:{aboard:true,course:0},save:{flags:{patchwakeOrder:1},fleetVisit:saved},helm:{release(){}},
  parts:[],ui:{note(){},stats(){}},sea:{clear(){},danger:()=>false},tale:{},keep(){},sound(){},busy:()=>false,land:()=>null,
  me(){return this.cave?{x:this.cave.x,z:this.cave.z}:{x:player.x,z:player.y}},
  enterCave(b,{plan}){entered++;this.cave={plan,x:plan.rooms[0].x,z:plan.rooms[0].z}},
  leaveCave(){left++;this.cave=null},fade(f){f()}};
 const context={Play:P,player,pirateFleetLayout:L,pirateVisitorInteriors:{visitorInterior},vista:{stage:{supportsVisitorInterior:()=>enabled}},islandAt:()=>false,yaw:0,dir:0,pitch:0};
 vm.runInNewContext(code,context);
 return {P,tick(){P.near=null;P.parts[0].tick(.016)},counts:()=>({entered,left})}
}
const start=game(true);start.tick();assert(start.P.fleet.visit('patchwake',{x:500,y:500}));
const c=start.P.cave,I=c.interior;
assert.equal(c.level,'quay');assert.equal(start.P.save.fleetVisit.layoutVersion,3);assert(!start.P.fleet.goBelow());
const step=(level,x,z)=>{let s=I.stateAt(level,x,z);assert(s);Object.assign(c,s);start.tick()};
step('deck',27,29);assert.equal(start.P.near.label,'Talk to Captain Sabine Vell');
step('stairs',27,40);assert.equal(start.P.near,null);
step('hold',30.9,32);assert.equal(start.P.near.label,'Secure the cargo lashing');start.P.near.fn();assert.equal(start.P.save.flags.patchwakeSalvage,1);assert.equal(start.P.save.fleetVisit.level,'hold');
assert.deepEqual(start.counts(),{entered:1,left:0});
step('quay',6,13);assert(!start.P.cave&&!start.P.save.fleetVisit);assert.deepEqual(start.counts(),{entered:1,left:1});
const abort=game(true);abort.tick();abort.P.fleet.visit('patchwake',{x:500,y:500});Object.assign(abort.P.cave,I.stateAt('bridge',15,13));abort.tick();Object.assign(abort.P.cave,I.entry());abort.tick();assert(!abort.P.cave,'turn back before boarding');
const old=game(true,{kind:'patchwake',id:'dock',from:{x:500,y:500},course:0,x:9.6,z:14.4,level:'hold',layoutVersion:2});old.tick();assert.equal(old.P.cave.level,'deck');assert.equal(old.P.save.fleetVisit.layoutVersion,3);
const legacy=game(false);legacy.tick();assert(legacy.P.fleet.visit('patchwake',{x:500,y:500}));assert(!legacy.P.cave.interior&&legacy.P.cave.plan.hatch);
console.log('PASS fleet dispatcher, one stage, level-specific salvage quest, return on foot, old save migration, art opt-in');
