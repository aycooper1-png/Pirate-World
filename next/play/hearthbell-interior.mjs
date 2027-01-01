// Hearthbell: one coordinate frame, matching her own 21 m × 9.2 m sea hull.
// World units: 0.4 m/unit, deck y=0. Art must use these same openings/fixtures.
import {visitPlan,deckBlocked,vesselProfile} from './fleet-layout.js';
export const ID='hearthbell',VERSION=3,scale=vesselProfile(ID).actorScale;
const legacy=visitPlan(ID);
export const outline=legacy.outline,bodyRadius=legacy.radius,bodyHeight=5.5;
export const FLOOR=-6.8,ROOF=-.35,LINER_FROM=12,LINER_TO=53;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
export const STAIRS=Object.freeze({x:outline.center+4.3,top:30,bottom:45,half:1.95,upperY:0,lowerY:FLOOR});
export const BRIDGE=Object.freeze({z:14,half:2.1,quayX:9,deckX:19.7,quayY:.65,deckY:0});
export const QUAY=Object.freeze({minX:3,maxX:BRIDGE.quayX,z:BRIDGE.z,half:3.3,y:BRIDGE.quayY});
export const passage=3.1,bulkheads=Object.freeze([25,48]);
const C=outline.center;
export const rooms=Object.freeze([
 {name:'Galley',from:LINER_FROM,to:25,x:C,z:22},
 {name:'Trade stores',from:25,to:48,x:C-2.5,z:35},
 {name:'Cargo hold',from:48,to:LINER_TO,x:C,z:50.5}
]);
export const cargo=Object.freeze({x:C,z:50.5});
const item=(kind,x,z,w,d,h,tint)=>({kind,x,z,w,d,h,tint,rot:0});
export const MASTS=Object.freeze(legacy.fixtures.filter(f=>f.kind==='deckmast').map(f=>({x:f.x,z:f.z})));
const mastFeet=MASTS.map(m=>item('mastfoot',m.x,m.z,1.65,1.65,ROOF-FLOOR,'#d6bb8d'));
export const fixtures=Object.freeze([
 ...mastFeet,
 item('shipdesk',C-5,17,2.1,1.6,2,'#b58a54'),
 item('deckbarrels',C+5,18,2.1,1.8,2.1,'#b09054'),
 item('crate',C-5.5,32,1.8,1.8,2.2,'#b99462'),
 item('deckbarrels',C-5.5,38,2.1,1.8,2.1,'#956b45'),
 item('crate',C+4.5,26.5,1.8,1.8,2.1,'#ae7940'),
 item('crate',C-4.5,50,1.8,1.8,2.1,'#bf9659'),
 item('rope',C+4.3,50,2,1.8,1.0,'#dbb77d')
]);
// Keep the original square rig, guns, wheel and port furnishings.
// Relocate only the starboard cargo/desk which overlapped the new stair.
export const deckFixtures=Object.freeze(legacy.fixtures.filter(f=>f.kind!=='deckhatch').map(f=>{
 if(f.kind==='deckcannon')return {...f,x:C+Math.sign(f.x-C)*(f.z<25?7.3:8.65),w:3.85,d:1.8};
 if(f.kind==='shipdesk')return {...f,x:C+6,z:23.8};
 if(f.x>C&&f.kind==='deckbarrels')return {...f,x:C+5,z:13};
 if(f.x>C&&f.kind==='crate')return {...f,x:C+5.4,z:f.z<30?16:49};
 return f;
}));
export const lamps=Object.freeze([{x:C-5,z:26},{x:C-5,z:45}]);
export const people=Object.freeze(legacy.people.map(o=>({...o,level:'deck'})));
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
const bridgeLane=z=>Math.abs(z-BRIDGE.z)<=BRIDGE.half-bodyRadius;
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
export function roomAt(s){return s.level==='hold'?rooms.find(r=>s.z>=r.from&&s.z<=r.to)?.name:s.level==='stairs'?'Open cargo stair':s.level==='bridge'?'Merchant gangway':s.level==='quay'?'Boarding platform':'Merchant deck'}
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
 return {...legacy,waterDepth:WATER,people,lamps,layoutVersion:VERSION,fixtures:deckFixtures,holdFixtures:fixtures,holdRooms:rooms,
  boardingGate:{side:-1,z:BRIDGE.z,half:BRIDGE.half},hatch:null,hatchStand:null,
  stairs:STAIRS,bridge:BRIDGE,quay:QUAY,interiorId:ID,exit:{x:entry().x,z:entry().z}};
}
