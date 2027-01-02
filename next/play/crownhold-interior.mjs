// Crownhold: one continuous visitor scene for the flagship deck, gun deck and
// command stern.  Coordinates use the existing 0.4 m/world-unit hull frame.
import {visitPlan,deckBlocked,vesselProfile} from './fleet-layout.js';

export const ID='crownhold',VERSION=1,scale=vesselProfile(ID).actorScale;
const legacy=visitPlan(ID),hull=legacy.outline;
// The stern is a real one: broad and square, where the old outline pinched in at the wheel.
const waist=hull.width(22),SQUARE=8.3;
export const outline={center:hull.center,stern:hull.stern,bow:hull.bow,
 width:z=>z<hull.stern||z>hull.bow?-1:z<22?SQUARE+(waist-SQUARE)*(z-hull.stern)/(22-hull.stern):hull.width(z),
 contains(x,z,r=0){for(let i=0;i<16;i++){const a=i*Math.PI/8;if(Math.abs(x+r*Math.cos(a)-hull.center)>outline.width(z+r*Math.sin(a)))return false}return true}};
const C=hull.center;
export const bodyRadius=legacy.radius,bodyHeight=5.5;
export const FLOOR=-8.2,ROOF=-.55,COMMAND_FLOOR=5,COMMAND_EDGE=19,LINER_FROM=14,LINER_TO=79;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
// Both stairs run beside the masts (x=C, z=22.9 / 44.5 / 66.9), never through one.
// The quarterdeck lies over the stern; its stair comes down forward of it.
export const COMMAND_STAIRS=Object.freeze({x:C-4.6,top:COMMAND_EDGE,bottom:29,half:1.9,upperY:COMMAND_FLOOR,lowerY:0});
export const STAIRS=Object.freeze({x:C+4.1,top:40,bottom:57,half:1.9,upperY:0,lowerY:FLOOR});
// The gangway lands between two guns.
export const BRIDGE=Object.freeze({z:34.9,half:2.1,quayX:10,deckX:23,quayY:.65,deckY:0});
export const QUAY=Object.freeze({minX:4,maxX:BRIDGE.quayX,z:BRIDGE.z,half:3.3,y:BRIDGE.quayY});
export const passage=3.2,bulkheads=Object.freeze([33,61]);
export const rooms=Object.freeze([
 {name:'Magazine',from:LINER_FROM,to:33,x:C-2.5,z:27},
 {name:'Gun deck',from:33,to:61,x:C-3.4,z:47},
 {name:'Crew quarters',from:61,to:LINER_TO,x:C-2.6,z:70}
]);
export const cargo=Object.freeze({x:C+5.4,z:37.4});
const item=(kind,x,z,w,d,h,tint,rot=0)=>({kind,x,z,w,d,h,tint,rot});
export const MASTS=Object.freeze(legacy.fixtures.filter(f=>f.kind==='deckmast').map(f=>Object.freeze({x:f.x,z:f.z})));
const mastFoot=MASTS.map(m=>item('mastfoot',m.x,m.z,1.9,1.9,9,'#c8aa78'));
export const fixtures=Object.freeze([
 item('shipdesk',C+4.4,19.5,2.2,1.7,2,'#95b0b9'),item('deckbarrels',C-4.9,21,2.65,2.1,2.1,'#71828d'),item('deckbarrels',C-5.6,29.6,2.65,2.1,2.1,'#71828d'),
 ...[39,46.5,54].map(z=>item('deckcannon',C-7.9,z,3.7,2.2,2.5,'#8fa5b1',-Math.PI/2)),
 ...[[47,6.2],[54.5,8.3]].map(([z,o])=>item('deckcannon',C+o,z,3.4,2.2,2.5,'#8fa5b1',Math.PI/2)),
 item('crate',C+8.3,38.6,2.5,2.4,2.5,'#8d7654'),item('crate',C+8.2,41.6,2.3,2.2,2.3,'#9b8763'),
 item('shipbunk',C-6.1,65.5,2.3,5.2,1.5,'#8299a5'),item('shipbunk',C+6.1,65.5,2.3,5.2,1.5,'#8299a5'),
 item('shipdesk',C+2.9,74,2.2,1.7,2,'#a89372'),item('crate',C-2.9,75.6,2,2,2,'#8d7654'),...mastFoot
]);
export const commandFixtures=Object.freeze([
 item('deckwheel',C,15.4,2.6,1,2,'#d7bb76'),item('shipdesk',C+5,8.6,2.2,1.7,2,'#95b0b9'),item('crate',C-5.4,7,2,2,2,'#8d7654')
]);
// The wheel stands on the quarterdeck; barrels make room for the landing.
export const deckFixtures=Object.freeze(legacy.fixtures.filter(f=>!['deckhatch','deckwheel','deckbarrels'].includes(f.kind)).map(f=>f.kind==='deckcannon'&&f.x>C&&[40.1,60.9].some(z=>Math.abs(f.z-z)<.1)?{...f,x:f.x+.85}:f).concat(item('deckbarrels',C+.2,75.5,2.65,2.1,2.1,'#a78d62')));
export const people=Object.freeze([
 ...legacy.people.map(q=>q.id==='gunner'?{...q,x:C-3.9,z:61}:{...q,x:C+3.4,z:29.4}),
 {id:'admiral',name:'Commodore Iven Hale',role:'Convoy commander',marine:true,seed:130,x:C+3,z:11.5,y:COMMAND_FLOOR,level:'command'}
]);
export const KEEL=legacy.waterDepth+2.8;
export function insideHalf(z,y=FLOOR){
 if(z<LINER_FROM||z>LINER_TO||!Number.isFinite(z)||!Number.isFinite(y)||y<-KEEL||y>0)return 0;
 return Math.max(0,outline.width(z)*(.52+.48*Math.sqrt(1+y/KEEL))-.45);
}
export const linerHalf=(z,y=FLOOR)=>insideHalf(z,y)+.16;
export const ceilingAt=z=>z>=LINER_FROM&&z<=LINER_TO?ROOF:null;
export function stairAt(z){const t=clamp((z-STAIRS.top)/(STAIRS.bottom-STAIRS.top),0,1);return{x:STAIRS.x,t,y:STAIRS.upperY+(STAIRS.lowerY-STAIRS.upperY)*t}}
export function commandStairAt(z){const t=clamp((z-COMMAND_STAIRS.top)/(COMMAND_STAIRS.bottom-COMMAND_STAIRS.top),0,1);return{x:COMMAND_STAIRS.x,t,y:COMMAND_STAIRS.upperY+(COMMAND_STAIRS.lowerY-COMMAND_STAIRS.upperY)*t}}
export const inStair=(x,z,extra=0)=>z>=STAIRS.top&&z<=STAIRS.bottom&&Math.abs(x-STAIRS.x)<=STAIRS.half+extra;
export const inCommandStair=(x,z,extra=0)=>z>=COMMAND_STAIRS.top&&z<=COMMAND_STAIRS.bottom&&Math.abs(x-COMMAND_STAIRS.x)<=COMMAND_STAIRS.half+extra;
const stairLane=x=>Math.abs(x-STAIRS.x)<=STAIRS.half-bodyRadius;
const commandLane=x=>Math.abs(x-COMMAND_STAIRS.x)<=COMMAND_STAIRS.half-bodyRadius;
const bridgeLane=z=>Math.abs(z-BRIDGE.z)<=BRIDGE.half-bodyRadius;
const blocked=(list,x,z)=>list.some(f=>!f.walkable&&Math.abs(x-f.x)<f.w/2+bodyRadius&&Math.abs(z-f.z)<f.d/2+bodyRadius);
const deckPlan={...legacy,outline,fixtures:deckFixtures};
export function deckSurface(x,z){
 if(deckBlocked(deckPlan,x,z))return null;
 if(z>STAIRS.top&&z<STAIRS.bottom+bodyRadius&&Math.abs(x-STAIRS.x)<STAIRS.half+bodyRadius)return null;
 // The stern castle and the flank of its stair are walls down here.
 if(z<COMMAND_EDGE+.3+bodyRadius||z<COMMAND_STAIRS.bottom&&Math.abs(x-COMMAND_STAIRS.x)<COMMAND_STAIRS.half+bodyRadius)return null;
 return 0;
}
export function holdSurface(x,z){
 if(!Number.isFinite(x)||!Number.isFinite(z))return null;
 for(let i=0;i<16;i++){const a=i*Math.PI/8,px=x+bodyRadius*Math.cos(a),pz=z+bodyRadius*Math.sin(a);if(pz<LINER_FROM||pz>LINER_TO||Math.abs(px-outline.center)>insideHalf(pz))return null}
 if(bulkheads.some(b=>Math.abs(z-b)<.24+bodyRadius&&Math.abs(x-outline.center)>passage-bodyRadius))return null;
 if(blocked(fixtures,x,z))return null;
 if(z>STAIRS.top-bodyRadius&&z<STAIRS.bottom&&Math.abs(x-STAIRS.x)<STAIRS.half+bodyRadius&&stairAt(z+bodyRadius).y-FLOOR<bodyHeight+.22)return null;
 return FLOOR;
}
export function commandSurface(x,z){
 if(!Number.isFinite(x)||!Number.isFinite(z)||z>COMMAND_EDGE||!outline.contains(x,z,bodyRadius))return null;
 // The rail along the forward edge is open only at the stair.
 if(z>COMMAND_EDGE-bodyRadius&&!commandLane(x))return null;
 return blocked(commandFixtures,x,z)?null:COMMAND_FLOOR;
}
export function stateAt(level,x,z){
 if(!Number.isFinite(x)||!Number.isFinite(z))return null;let y=null;
 if(level==='quay'&&x>=QUAY.minX+bodyRadius&&x<=QUAY.maxX&&Math.abs(z-QUAY.z)<=QUAY.half-bodyRadius)y=QUAY.y;
 if(level==='bridge'&&x>=BRIDGE.quayX&&x<=BRIDGE.deckX&&bridgeLane(z))y=BRIDGE.quayY*(BRIDGE.deckX-x)/(BRIDGE.deckX-BRIDGE.quayX);
 if(level==='deck')y=deckSurface(x,z);
 if(level==='stairs'&&stairLane(x)&&z>=STAIRS.top&&z<=STAIRS.bottom)y=stairAt(z).y;
 if(level==='hold')y=holdSurface(x,z);
 if(level==='commandStairs'&&commandLane(x)&&z>=COMMAND_STAIRS.top&&z<=COMMAND_STAIRS.bottom)y=commandStairAt(z).y;
 if(level==='command')y=commandSurface(x,z);
 return y==null?null:{level,x,z,y};
}
function moveOne(s,x,z){
 let target=s.level;
 if(s.level==='quay'&&x>BRIDGE.quayX&&bridgeLane(z))target='bridge';
 else if(s.level==='bridge'&&x<BRIDGE.quayX)target='quay';
 else if(s.level==='bridge'&&x>BRIDGE.deckX)target='deck';
 else if(s.level==='deck'&&s.x>=BRIDGE.deckX&&x<BRIDGE.deckX&&bridgeLane(z))target='bridge';
 else if(s.level==='deck'&&s.z<=STAIRS.top&&z>STAIRS.top&&stairLane(x))target='stairs';
 else if(s.level==='stairs'&&z<STAIRS.top)target='deck';
 else if(s.level==='stairs'&&z>STAIRS.bottom)target='hold';
 else if(s.level==='hold'&&s.z>=STAIRS.bottom&&z<STAIRS.bottom&&stairLane(x))target='stairs';
 else if(s.level==='deck'&&s.z>=COMMAND_STAIRS.bottom&&z<COMMAND_STAIRS.bottom&&commandLane(x))target='commandStairs';
 else if(s.level==='commandStairs'&&z>COMMAND_STAIRS.bottom)target='deck';
 else if(s.level==='commandStairs'&&z<COMMAND_STAIRS.top)target='command';
 else if(s.level==='command'&&s.z<=COMMAND_STAIRS.top&&z>COMMAND_STAIRS.top&&commandLane(x))target='commandStairs';
 const q=stateAt(target,x,z);return q&&Math.abs(q.y-s.y)<=.101?q:null;
}
export function walk(state,dx,dz){
 const initial=stateAt(state?.level,state?.x,state?.z);if(!initial||!Number.isFinite(dx)||!Number.isFinite(dz))return state;
 let s=initial;const n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.16));for(let i=0;i<n;i++){s=moveOne(s,s.x+dx/n,s.z)||s;s=moveOne(s,s.x,s.z+dz/n)||s}return s;
}
export const entry=()=>stateAt('quay',QUAY.minX+2,QUAY.z);
export const exit=s=>s?.level==='quay'&&s.x<=QUAY.minX+2.3;
export const deckLanding=()=>stateAt('deck',BRIDGE.deckX+.2,BRIDGE.z);
export function roomAt(s){if(s.level==='hold')return rooms.find(r=>s.z>=r.from&&s.z<=r.to)?.name;if(s.level==='command')return 'Command stern';if(s.level==='commandStairs')return 'Quarterdeck stair';if(s.level==='stairs')return 'Gun-deck stair';if(s.level==='bridge')return 'Gangway';if(s.level==='quay')return 'Boarding platform';return 'Main deck'}
export function restore(r){if(r?.layoutVersion!==VERSION)return deckLanding();return stateAt(r.level||'deck',r.x,r.z)||deckLanding();}
export function cabinEye(x,y,z,stairs=false){
 z=clamp(z,LINER_FROM+.24,LINER_TO-.24);
 const open=stairs&&inStair(x,z,-.18),roof=open?stairAt(z).y+bodyHeight:ROOF-.13;y=clamp(y,FLOOR+.3,roof);
 const edge=linerHalf(z,Math.min(ROOF,y))-.24;return {x:clamp(x,C-edge,C+edge),y,z};
}
export function plan(){return {...legacy,outline,people,lamps:[{x:C+10,z:34.9},{x:C-10.6,z:56}],layoutVersion:VERSION,fixtures:deckFixtures,holdFixtures:fixtures,holdRooms:rooms,boardingGate:{side:-1,z:BRIDGE.z,half:BRIDGE.half},hatch:null,hatchStand:null,stairs:STAIRS,commandStair:COMMAND_STAIRS,commandFloor:COMMAND_FLOOR,commandFixtures,bridge:BRIDGE,quay:QUAY,interiorId:ID,exit:{x:entry().x,z:entry().z}}}
