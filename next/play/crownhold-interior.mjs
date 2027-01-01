// Crownhold: one continuous visitor scene for the flagship deck, gun deck and
// command stern.  Coordinates use the existing 0.4 m/world-unit hull frame.
import {visitPlan,deckBlocked,vesselProfile} from './fleet-layout.js';

export const ID='crownhold',VERSION=1,scale=vesselProfile(ID).actorScale;
const legacy=visitPlan(ID);
export const outline=legacy.outline,bodyRadius=legacy.radius,bodyHeight=5.5;
export const FLOOR=-10,ROOF=-.55,COMMAND_FLOOR=2.8,COMMAND_ROOF=8.2;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
// Aft command stair and forward gun-deck stair are open ramps, not teleports.
export const COMMAND_STAIRS=Object.freeze({x:outline.center-4,top:19,bottom:27,half:2.15,upperY:0,lowerY:COMMAND_FLOOR});
export const STAIRS=Object.freeze({x:outline.center,top:43,bottom:63,half:2.25,upperY:0,lowerY:FLOOR});
export const BRIDGE=Object.freeze({z:15,half:2.6,quayX:10,deckX:27,quayY:.65,deckY:0});
export const QUAY=Object.freeze({minX:4,maxX:BRIDGE.quayX,z:BRIDGE.z,half:3.8,y:BRIDGE.quayY});
// The gun-deck compartments are visually separated by the art pass; keeping
// the axial lane open here lets a real player reach every room without a
// hidden wall at a bulkhead seam.
export const passage=3.4,bulkheads=Object.freeze([]);
export const rooms=Object.freeze([
 {name:'Magazine',from:16,to:35,x:31.5,z:23},
 {name:'Gun deck',from:35,to:58,x:31.5,z:46},
 {name:'Crew quarters',from:58,to:82,x:31.5,z:70}
]);
export const cargo=Object.freeze({x:31.5,z:46});
const item=(kind,x,z,w,d,h,tint)=>({kind,x,z,w,d,h,tint,rot:0});
export const fixtures=Object.freeze([
 item('shipdesk',25.5,23,2.2,1.7,2.0,'#95b0b9'),
 item('crate',38,25,2.5,2.4,2.5,'#8d7654'),
 item('deckbarrels',25,43,2.7,2.2,2.2,'#71828d'),
 item('deckcannon',38,49,2.2,3.8,2.5,'#8fa5b1'),
 item('shipbunk',25,68,2.3,5.2,1.5,'#8299a5'),
 item('shipbunk',38,68,2.3,5.2,1.5,'#8299a5'),
 item('crate',38,77,2.2,2.0,2.0,'#8d7654')
]);
export const deckFixtures=Object.freeze(legacy.fixtures.filter(f=>f.kind!=='deckhatch'));
export const KEEL=legacy.waterDepth+2.8;
export function insideHalf(z,y=FLOOR){
 if(z<16||z>82||!Number.isFinite(z)||!Number.isFinite(y)||y<-KEEL||y>0)return 0;
 return Math.max(0,outline.width(z)*(.52+.48*Math.sqrt(1+y/KEEL))-.45);
}
export const linerHalf=(z,y=FLOOR)=>insideHalf(z,y)+.16;
export const ceilingAt=z=>z>=16&&z<=82?ROOF:null;
export function stairAt(z){const t=clamp((z-STAIRS.top)/(STAIRS.bottom-STAIRS.top),0,1);return{x:STAIRS.x,t,y:STAIRS.upperY+(STAIRS.lowerY-STAIRS.upperY)*t}}
export function commandStairAt(z){const t=clamp((z-COMMAND_STAIRS.top)/(COMMAND_STAIRS.bottom-COMMAND_STAIRS.top),0,1);return{x:COMMAND_STAIRS.x,t,y:COMMAND_STAIRS.upperY+(COMMAND_STAIRS.lowerY-COMMAND_STAIRS.upperY)*t}}
export const inStair=(x,z,extra=0)=>z>=STAIRS.top&&z<=STAIRS.bottom&&Math.abs(x-STAIRS.x)<=STAIRS.half+extra;
export const inCommandStair=(x,z,extra=0)=>z>=COMMAND_STAIRS.top&&z<=COMMAND_STAIRS.bottom&&Math.abs(x-COMMAND_STAIRS.x)<=COMMAND_STAIRS.half+extra;
const stairLane=x=>Math.abs(x-STAIRS.x)<=STAIRS.half-bodyRadius;
const commandLane=x=>Math.abs(x-COMMAND_STAIRS.x)<=COMMAND_STAIRS.half-bodyRadius;
const bridgeLane=z=>Math.abs(z-BRIDGE.z)<=BRIDGE.half-bodyRadius;
const blocked=(list,x,z)=>list.some(f=>!f.walkable&&Math.abs(x-f.x)<f.w/2+bodyRadius&&Math.abs(z-f.z)<f.d/2+bodyRadius);
const deckPlan={...legacy,fixtures:deckFixtures};
export function deckSurface(x,z){
 if(deckBlocked(deckPlan,x,z))return null;
 if((z>STAIRS.top&&z<STAIRS.bottom+bodyRadius&&Math.abs(x-STAIRS.x)<STAIRS.half+bodyRadius)||
    (z>COMMAND_STAIRS.top-bodyRadius&&z<COMMAND_STAIRS.bottom&&Math.abs(x-COMMAND_STAIRS.x)<COMMAND_STAIRS.half+bodyRadius))return null;
 return 0;
}
export function holdSurface(x,z){
 if(!Number.isFinite(x)||!Number.isFinite(z))return null;
 for(let i=0;i<16;i++){const a=i*Math.PI/8,px=x+bodyRadius*Math.cos(a),pz=z+bodyRadius*Math.sin(a);if(pz<16||pz>82||Math.abs(px-outline.center)>insideHalf(pz))return null}
 if(bulkheads.some(b=>Math.abs(z-b)<.24+bodyRadius&&Math.abs(x-outline.center)>passage-bodyRadius))return null;
 if(blocked(fixtures,x,z))return null;
 if(z>STAIRS.top-bodyRadius&&z<STAIRS.bottom&&Math.abs(x-STAIRS.x)<STAIRS.half+bodyRadius&&stairAt(z+bodyRadius).y-FLOOR<bodyHeight+.22)return null;
 return FLOOR;
}
export function commandSurface(x,z){
 if(!Number.isFinite(x)||!Number.isFinite(z)||z<27||z>47||Math.abs(x-outline.center)>6.1)return null;
 if(blocked(commandFixtures,x,z))return null;
 return COMMAND_FLOOR;
}
const commandFixtures=Object.freeze([
 item('shipdesk',35,31,2.2,1.7,2,'#95b0b9'),item('deckwheel',31.5,42,2.6,1,2,'#d7bb76'),item('crate',27,38,2.2,2,2,'#8d7654')
]);
export function stateAt(level,x,z){
 if(!Number.isFinite(x)||!Number.isFinite(z))return null;let y=null;
 if(level==='quay'&&x>=QUAY.minX+bodyRadius&&x<=QUAY.maxX&&Math.abs(z-QUAY.z)<=QUAY.half-bodyRadius)y=QUAY.y;
 if(level==='bridge'&&x>=BRIDGE.quayX&&x<=BRIDGE.deckX&&bridgeLane(z))y=BRIDGE.quayY*(BRIDGE.deckX-x)/(BRIDGE.deckX-BRIDGE.quayX);
 if(level==='deck')y=deckSurface(x,z);
 if(level==='stairs'&&stairLane(x)&&z>=STAIRS.top-bodyRadius&&z<=STAIRS.bottom)y=stairAt(z).y;
 if(level==='hold')y=holdSurface(x,z);
 if(level==='commandStairs'&&commandLane(x)&&z>=COMMAND_STAIRS.top-bodyRadius&&z<=COMMAND_STAIRS.bottom)y=commandStairAt(z).y;
 if(level==='command')y=commandSurface(x,z);
 return y==null?null:{level,x,z,y};
}
function moveOne(s,x,z){
 let target=s.level;
 if(s.level==='quay'&&x>BRIDGE.quayX&&bridgeLane(z))target='bridge';
 else if(s.level==='bridge'&&x<BRIDGE.quayX)target='quay';
 else if(s.level==='bridge'&&x>BRIDGE.deckX)target='deck';
 else if(s.level==='deck'&&s.x>=BRIDGE.deckX&&x<BRIDGE.deckX&&bridgeLane(z))target='bridge';
 else if(s.level==='deck'&&s.z<=STAIRS.top&&z>STAIRS.top-bodyRadius&&stairLane(x))target='stairs';
 else if(s.level==='stairs'&&z<STAIRS.top-bodyRadius)target='deck';
 else if(s.level==='stairs'&&s.z>=STAIRS.bottom&&(z>STAIRS.bottom||Math.abs(x-STAIRS.x)>STAIRS.half-bodyRadius))target='hold';
 else if(s.level==='hold'&&s.z>=STAIRS.bottom&&z<STAIRS.bottom&&stairLane(x))target='stairs';
 else if(s.level==='deck'&&s.z<=COMMAND_STAIRS.top&&z>COMMAND_STAIRS.top-bodyRadius&&commandLane(x))target='commandStairs';
 else if(s.level==='commandStairs'&&z<COMMAND_STAIRS.top-bodyRadius)target='deck';
 else if(s.level==='commandStairs'&&z>COMMAND_STAIRS.bottom)target='command';
 else if(s.level==='command'&&s.z<=COMMAND_STAIRS.bottom&&z<COMMAND_STAIRS.bottom&&commandLane(x))target='commandStairs';
 const q=stateAt(target,x,z);return q&&Math.abs(q.y-s.y)<=.101?q:null;
}
export function walk(state,dx,dz){
 const initial=stateAt(state?.level,state?.x,state?.z);if(!initial||!Number.isFinite(dx)||!Number.isFinite(dz))return state;
 let s=initial;const n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.16));for(let i=0;i<n;i++){s=moveOne(s,s.x+dx/n,s.z)||s;s=moveOne(s,s.x,s.z+dz/n)||s}return s;
}
export const entry=()=>stateAt('quay',QUAY.minX+2,QUAY.z);
export const exit=s=>s?.level==='quay'&&s.x<=QUAY.minX+2.3;
export const deckLanding=()=>stateAt('deck',BRIDGE.deckX+.2,BRIDGE.z);
export function roomAt(s){if(s.level==='hold')return rooms.find(r=>s.z>=r.from&&s.z<=r.to)?.name;if(s.level==='command')return s.z<36?'Command stern':'Gun platform';if(s.level==='commandStairs')return 'Command stair';if(s.level==='stairs')return 'Gun-deck stair';if(s.level==='bridge')return 'Boarding bridge';if(s.level==='quay')return 'Boarding platform';return 'Main deck'}
export function restore(r){if(r?.layoutVersion!==VERSION)return deckLanding();return stateAt(r.level||'deck',r.x,r.z)||deckLanding();}
export function cabinEye(x,y,z,stairs=false){const ramp=stairs&&inStair(x,z,-.18),roof=ramp?stairAt(z).y+bodyHeight:ROOF-.13;return{x:clamp(x,outline.center-(linerHalf(z)-.25),outline.center+(linerHalf(z)-.25)),y:clamp(y,FLOOR+.3,roof),z};}
export function plan(){return {...legacy,layoutVersion:VERSION,fixtures:deckFixtures,holdFixtures:fixtures,holdRooms:rooms,boardingGate:{side:-1,z:BRIDGE.z,half:BRIDGE.half},hatch:null,hatchStand:null,stairs:STAIRS,commandStair:COMMAND_STAIRS,commandStand:stateAt('command',outline.center,31),bridge:BRIDGE,quay:QUAY,interiorId:ID,exit:{x:entry().x,z:entry().z}}}
