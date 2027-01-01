// Blue Cant: one coordinate frame, matching her own 22 m × 6.4 m sea hull.
// World units: 0.4 m/unit, deck y=0. Art must use these same openings/fixtures.
import {visitPlan,deckBlocked,vesselProfile} from './fleet-layout.js';
export const ID='bluecant',VERSION=3,scale=vesselProfile(ID).actorScale;
const legacy=visitPlan(ID);
export const outline=legacy.outline,bodyRadius=legacy.radius,bodyHeight=5.5;
export const FLOOR=-6.75,ROOF=-.35,LINER_FROM=13,LINER_TO=53;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
export const STAIRS=Object.freeze({x:outline.center,top:23,bottom:38,half:1.95,upperY:0,lowerY:FLOOR});
export const BRIDGE=Object.freeze({z:14,half:2.1,quayX:5,deckX:15.3,quayY:.65,deckY:0});
export const QUAY=Object.freeze({minX:-1,maxX:BRIDGE.quayX,z:BRIDGE.z,half:3.3,y:BRIDGE.quayY});
export const passage=3.45,bulkheads=Object.freeze([22,46]);
const C=outline.center;
export const rooms=Object.freeze([
 {name:'Watch quarters',from:LINER_FROM,to:22,x:C,z:16.5},
 {name:'Armoury',from:22,to:46,x:C-3.5,z:35},
 {name:'Custody berth',from:46,to:LINER_TO,x:C,z:49.5}
]);
export const cargo=Object.freeze({x:C,z:49.5});
const item=(kind,x,z,w,d,h,tint,rot=0)=>({kind,x,z,w,d,h,tint,rot});
// The old visitor mast at z25 didn't match the sea foremast. Match both actual
// schooner mast stations; the open centre stair spans the gap between them.
export const MASTS=Object.freeze(vesselProfile(ID).masts.map(m=>({x:C,z:outline.stern+(outline.bow-outline.stern)*(m.z+.5)})));
const mastFeet=MASTS.map(m=>item('mastfoot',m.x,m.z,1.65,1.65,ROOF-FLOOR,'#d6d9d4'));
export const fixtures=Object.freeze([
 ...mastFeet,
 // She is narrow: everything heavy stands against the two end walls, so that you walk through rooms and not along a line.
 item('shipdesk',C,13.9,2.1,1.6,2,'#bcb9a5'),
 item('crate',C-4.7,42.2,1.6,1.6,2.1,'#82959c'),
 item('shipbunk',C,52,3.5,1.8,1.4,'#99afb7')
]);
// Narrow inspection cutter: stagger the original three guns outside the
// longitudinal stair cutout. Clear both walk-around lanes on the weather deck.
const originalGuns=legacy.fixtures.filter(f=>f.kind==='deckcannon');
export const deckFixtures=Object.freeze([
 ...legacy.fixtures.filter(f=>!['deckhatch','deckmast','deckcannon','deckbarrels','shipdesk'].includes(f.kind)),
 ...MASTS.map(m=>item('deckmast',m.x,m.z,1.65,1.65,0,'#dfe9e6')),
 item('shipdesk',C+3,19.6,2.1,1.6,2,'#95b0b9'),
 {...originalGuns[0],x:C-5.2,z:40.7,w:3.85,d:1.8},
 {...originalGuns[1],x:C+3.3,z:16.5,w:3.85,d:1.8},
 {...originalGuns[2],x:C+4.6,z:46,w:3.85,d:1.8},
 item('deckbarrels',C-3.7,47.5,2.65,2.1,2.3,'#a78d62')
]);
export const lamps=Object.freeze([{x:C+2.3,z:11.5},{x:C+3.2,z:51}]);
export const people=Object.freeze(legacy.people.map(o=>o.id==='inspector'?{...o,x:C+3.8,z:22.8,level:'deck'}:{...o,x:C-4,z:37.4,level:'deck'}));
export const deckRooms=Object.freeze(legacy.rooms.map(o=>o.kind==='captain'?{...o,x:C+3.3,z:39.5}:o));
// The existing visitor shell uses 0.52 + 0.48 sqrt(1 - level) as its
// width fraction, keel=waterDepth+2.8; a continuous liner stays inside it.
// She rides a little higher when you visit: the sea must lie below the floor of her hold, or it stands in it.
export const WATER=-FLOOR+.75,KEEL=WATER+2.8;
export function insideHalf(z,y=FLOOR){
 if(z<LINER_FROM||z>LINER_TO||!Number.isFinite(z)||!Number.isFinite(y)||y< -KEEL||y>0)return 0;
 return Math.max(0,outline.width(z)*(.52+.48*Math.sqrt(1+y/KEEL))-.35);
}
export const linerHalf=(z,y=FLOOR)=>insideHalf(z,y)+.14;
export const ceilingAt=z=>z>=LINER_FROM&&z<=LINER_TO?ROOF:null;
export function stairAt(z){const t=clamp((z-STAIRS.top)/(STAIRS.bottom-STAIRS.top),0,1);return {x:STAIRS.x,t,y:STAIRS.upperY+(STAIRS.lowerY-STAIRS.upperY)*t}}
export function inStair(x,z,extra=0){return z>=STAIRS.top&&z<=STAIRS.bottom&&Math.abs(x-STAIRS.x)<=STAIRS.half+extra}
const stairLane=x=>Math.abs(x-STAIRS.x)<=STAIRS.half-bodyRadius+1e-9;
const bridgeLane=z=>Math.abs(z-BRIDGE.z)<=BRIDGE.half-bodyRadius+1e-9;
const blocked=(list,x,z)=>list.some(f=>Math.abs(x-f.x)<f.w/2+bodyRadius&&Math.abs(z-f.z)<f.d/2+bodyRadius);
const deckPlan={...legacy,fixtures:[...deckFixtures,...lamps.map(l=>({...l,kind:'lamp',w:.95,d:.95}))]};
export function deckSurface(x,z){
 if(deckBlocked(deckPlan,x,z))return null;
 // Do not walk sideways into the open stairwell or through its far railing.
 if(z>STAIRS.top&&z<STAIRS.bottom+bodyRadius&&Math.abs(x-STAIRS.x)<STAIRS.half+bodyRadius)return null;
 return 0;
}
export function holdSurface(x,z){
 if(!Number.isFinite(x)||!Number.isFinite(z))return null;
 // Check the full body footprint against the liner, including tapered ends.
 for(let i=0;i<16;i++){const a=i*Math.PI/8,px=x+bodyRadius*Math.cos(a),pz=z+bodyRadius*Math.sin(a);
  if(pz<LINER_FROM||pz>LINER_TO||Math.abs(px-outline.center)>insideHalf(pz))return null}
 if(bulkheads.some(b=>Math.abs(z-b)<.2+bodyRadius&&Math.abs(x-outline.center)>passage-bodyRadius))return null;
 if(blocked(fixtures,x,z))return null;
 // The underside of the stairs is not a second shortcut. A standing
 // player cannot enter any portion with less than full body clearance.
 if(z>STAIRS.top-bodyRadius&&z<STAIRS.bottom&&Math.abs(x-STAIRS.x)<STAIRS.half+bodyRadius&&stairAt(z+bodyRadius).y-FLOOR<bodyHeight+.18)return null;
 return FLOOR;
}
export function stateAt(level,x,z){
 if(!Number.isFinite(x)||!Number.isFinite(z))return null;
 let y=null;
 if(level==='quay'&&x>=QUAY.minX+bodyRadius&&x<=QUAY.maxX&&Math.abs(z-QUAY.z)<=QUAY.half-bodyRadius)y=QUAY.y;
 if(level==='bridge'&&x>=BRIDGE.quayX&&x<=BRIDGE.deckX&&bridgeLane(z))y=BRIDGE.quayY*(BRIDGE.deckX-x)/(BRIDGE.deckX-BRIDGE.quayX);
 if(level==='deck')y=deckSurface(x,z);
 if(level==='stairs'&&stairLane(x)&&z>=STAIRS.top&&z<=STAIRS.bottom)y=stairAt(z).y;
 if(level==='hold')y=holdSurface(x,z);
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
 const q=stateAt(target,x,z);
 // The only altitude changes are the two continuous ramps; no teleport.
 return q&&Math.abs(q.y-s.y)<=.101?q:null;
}
export function walk(state,dx,dz){
 const initial=stateAt(state?.level,state?.x,state?.z);
 if(!initial||!Number.isFinite(dx)||!Number.isFinite(dz)||!Number.isFinite(Math.hypot(dx,dz)))return state;
 let s=initial;const n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.16));
 for(let i=0;i<n;i++){s=moveOne(s,s.x+dx/n,s.z)||s;s=moveOne(s,s.x,s.z+dz/n)||s}
 return s;
}
export const entry=()=>stateAt('quay',QUAY.minX+2,QUAY.z);
export const exit=s=>s?.level==='quay'&&s.x<=QUAY.minX+2.3;
export const deckLanding=()=>stateAt('deck',BRIDGE.deckX+.2,BRIDGE.z);
export function roomAt(s){return s.level==='hold'?rooms.find(r=>s.z>=r.from&&s.z<=r.to)?.name:s.level==='stairs'?'Open armoury stair':s.level==='bridge'?'Inspection gangway':s.level==='quay'?'Boarding platform':'Inspection deck'}
export function restore(r){
 // A legacy hold save used a separate grid: never reinterpret those x/z.
 // Old geometry may have walkable coordinates now isolated by a fixture.
 // Migrate to the accessible physical gangway, retaining the rest of the visit.
 if(r?.layoutVersion!==VERSION)return deckLanding();
 return stateAt(r.level,r.x,r.z)||deckLanding();
}
export function cabinEye(x,y,z,stairs=false){
 z=clamp(z,LINER_FROM+.24,LINER_TO-.24);
 const open=stairs&&inStair(x,z,-.18),roof=open?stairAt(z).y+bodyHeight:ROOF-.13;
 y=clamp(y,FLOOR+.3,roof);
 const edge=linerHalf(z,Math.min(ROOF,y))-.24;
 return {x:clamp(x,outline.center-edge,outline.center+edge),y,z};
}
// Renderer contract: build this plan once, not a separate stage on descent.
// The stairwell is an actual cutout and the hull liner encloses the whole hold.
export function plan(){
 return {...legacy,ownMasts:true,waterDepth:WATER,rooms:deckRooms,people,lamps,layoutVersion:VERSION,fixtures:deckFixtures,holdFixtures:fixtures,holdRooms:rooms,
  boardingGate:{side:-1,z:BRIDGE.z,half:BRIDGE.half},hatch:null,hatchStand:null,
  stairs:STAIRS,bridge:BRIDGE,quay:QUAY,interiorId:ID,exit:{x:entry().x,z:entry().z}};
}
