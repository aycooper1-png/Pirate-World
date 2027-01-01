// Needlefin: one continuous small fishing boat, matching the 8 m x 3.2 m hull.
// The deck, low cuddy and fish hold share one coordinate frame; no hatch teleport.
import {visitPlan,deckBlocked,vesselProfile} from './fleet-layout.js';

export const ID='needlefin',VERSION=1,scale=vesselProfile(ID).actorScale;
const legacy=visitPlan(ID);
// Needlefin is the smallest visitor; use a slightly tighter actor envelope so
// the physical body fits the real 3.2 m beam without clipping the gunwale.
export const outline=legacy.outline,bodyRadius=.95,bodyHeight=1.9;
export const FLOOR=-2.9,ROOF=-.28,LINER_FROM=5.5,LINER_TO=20.5;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
// The short boarding bridge lands aft of the mast. The stair is forward of the
// mast, so a player never has to pass through a mast or net to reach the hold.
export const BRIDGE=Object.freeze({z:8.3,half:1.25,quayX:1.0,deckX:3.5,quayY:.42,deckY:0});
export const QUAY=Object.freeze({minX:-1.8,maxX:BRIDGE.quayX,z:BRIDGE.z,half:1.7,y:BRIDGE.quayY});
// Keep the ladder just to port of the mast.  At the actor envelope used by
// the deck collision plan, a nominal centreline ladder would be swallowed by
// the mast's clearance disk and make the continuous hold unreachable.
export const STAIRS=Object.freeze({x:outline.center-1.4,top:14,bottom:16.8,half:1.25,upperY:0,lowerY:FLOOR});
export const passage=1.5,bulkheads=Object.freeze([10.5,15.5]);
export const rooms=Object.freeze([
 {name:'Low cuddy',from:LINER_FROM,to:10.5,x:outline.center,z:8},
 {name:'Fish hold',from:10.5,to:15.5,x:outline.center,z:12.5},
 {name:'Catch boxes',from:15.5,to:18.2,x:outline.center,z:16.5}
]);
export const cargo=Object.freeze({x:outline.center,z:12.5});
const item=(kind,x,z,w,d,h,tint)=>({kind,x,z,w,d,h,tint,rot:0});
export const fixtures=Object.freeze([
 item('fishberth',outline.center-2.6,8.2,1.35,3.0,1.0,'#839c7e'),
 item('fishbox',outline.center+1.35,11.7,1.25,1.5,1.0,'#a78255'),
 item('fishbox',outline.center+1.35,18.7,1.25,1.5,1.0,'#95734b')
]);
export const deckFixtures=Object.freeze(legacy.fixtures.filter(f=>f.kind!=='deckhatch'));
export const KEEL=legacy.waterDepth+2.8;
export function insideHalf(z,y=FLOOR){
 if(z<LINER_FROM||z>LINER_TO||!Number.isFinite(z)||!Number.isFinite(y)||y<-KEEL||y>0)return 0;
 return Math.max(0,outline.width(z)*(.52+.48*Math.sqrt(1+y/KEEL))-.34);
}
export const linerHalf=(z,y=FLOOR)=>insideHalf(z,y)+.12;
export const ceilingAt=z=>z>=LINER_FROM&&z<=LINER_TO?ROOF:null;
export function stairAt(z){const t=clamp((z-STAIRS.top)/(STAIRS.bottom-STAIRS.top),0,1);return {x:STAIRS.x,t,y:STAIRS.upperY+(STAIRS.lowerY-STAIRS.upperY)*t}}
export function inStair(x,z,extra=0){return z>=STAIRS.top&&z<=STAIRS.bottom&&Math.abs(x-STAIRS.x)<=STAIRS.half+extra}
const stairLane=x=>Math.abs(x-STAIRS.x)<=STAIRS.half-bodyRadius;
const bridgeLane=z=>Math.abs(z-BRIDGE.z)<=BRIDGE.half-bodyRadius;
const blocked=(list,x,z)=>list.some(f=>Math.abs(x-f.x)<f.w/2+bodyRadius&&Math.abs(z-f.z)<f.d/2+bodyRadius);
const deckPlan={...legacy,radius:bodyRadius,fixtures:deckFixtures};
export function deckSurface(x,z){
 if(deckBlocked(deckPlan,x,z))return null;
 if(z>STAIRS.top&&z<STAIRS.bottom+bodyRadius&&Math.abs(x-STAIRS.x)<STAIRS.half+bodyRadius)return null;
 return 0;
}
export function holdSurface(x,z){
 if(!Number.isFinite(x)||!Number.isFinite(z))return null;
 for(let i=0;i<16;i++){const a=i*Math.PI/8,px=x+bodyRadius*Math.cos(a),pz=z+bodyRadius*Math.sin(a);
  if(pz<LINER_FROM||pz>LINER_TO||Math.abs(px-outline.center)>insideHalf(pz))return null;
 }
 if(bulkheads.some(b=>Math.abs(z-b)<.18+bodyRadius&&Math.abs(x-outline.center)>passage-bodyRadius))return null;
 if(blocked(fixtures,x,z))return null;
 if(z>STAIRS.top-bodyRadius&&z<STAIRS.bottom-.05&&Math.abs(x-STAIRS.x)<STAIRS.half-bodyRadius&&stairAt(z+bodyRadius).y-FLOOR<bodyHeight+.12)return null;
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
 else if(s.level==='stairs'&&z>=STAIRS.bottom-.05)target='hold';
 else if(s.level==='hold'&&s.z>=STAIRS.bottom&&z<STAIRS.bottom&&stairLane(x))target='stairs';
 const q=stateAt(target,x,z);
 // The fishing boat's short stair is steep but continuous; permit its
 // measured ramp rise while still rejecting any discontinuous level jump.
 return q&&Math.abs(q.y-s.y)<=Math.hypot(x-s.x,z-s.z)*1.25+.05?q:null;
}
export function walk(state,dx,dz){
 const initial=stateAt(state?.level,state?.x,state?.z);if(!initial||!Number.isFinite(dx)||!Number.isFinite(dz))return state;
 let s=initial;const n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.12));
 for(let i=0;i<n;i++){s=moveOne(s,s.x+dx/n,s.z)||s;s=moveOne(s,s.x,s.z+dz/n)||s}
 return s;
}
export const entry=()=>stateAt('quay',QUAY.minX+2*bodyRadius,QUAY.z);
export const exit=s=>s?.level==='quay'&&s.x<=QUAY.minX+2.3;
export const deckLanding=()=>stateAt('deck',BRIDGE.deckX+.2,BRIDGE.z);
export function roomAt(s){return s.level==='hold'?rooms.find(r=>s.z>=r.from&&s.z<=r.to)?.name:s.level==='stairs'?'Fish-hold stair':s.level==='bridge'?'Boarding plank':s.level==='quay'?'Fishing quay':'Fishing deck'}
export function restore(r){
 if(r?.layoutVersion!==VERSION)return r?.level==='deck'?stateAt('deck',r.x,r.z)||deckLanding():deckLanding();
 return stateAt(r.level,r.x,r.z)||deckLanding();
}
export function cabinEye(x,y,z,stairs=false){
 z=clamp(z,LINER_FROM+.18,LINER_TO-.18);const open=stairs&&inStair(x,z,-.16),roof=open?stairAt(z).y+bodyHeight:ROOF-.10;
 y=clamp(y,FLOOR+.24,roof);const edge=linerHalf(z,Math.min(ROOF,y))-.20;
 return {x:clamp(x,outline.center-edge,outline.center+edge),y,z};
}
export function plan(){return {...legacy,layoutVersion:VERSION,fixtures:deckFixtures,holdFixtures:fixtures,holdRooms:rooms,
 boardingGate:{side:-1,z:BRIDGE.z,half:BRIDGE.half},hatch:null,hatchStand:null,stairs:STAIRS,bridge:BRIDGE,quay:QUAY,
 interiorId:ID,exit:{x:entry().x,z:entry().z}}}
