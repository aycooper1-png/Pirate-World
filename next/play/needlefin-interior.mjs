// Needlefin: one small fishing boat in one piece, 8 m x 3.2 m.
// Nobody stands upright below the deck of a boat this size (the captain is 5.5 tall, her whole hull 4.8 deep).
// So she has what such boats have: an open fish well amidships with steps down, and a low cuddy to look into.
import {visitPlan,deckBlocked} from './fleet-layout.js';

export const ID='needlefin',VERSION=1,open=true; // open: sky above every place you can stand
const legacy=visitPlan(ID);
export const outline=legacy.outline,bodyRadius=.95,bodyHeight=5.5;
const C=outline.center;
export const FLOOR=-1.7;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
export const BRIDGE=Object.freeze({z:8.4,half:1.35,quayX:-.6,deckX:3.5,quayY:.42,deckY:0});
export const QUAY=Object.freeze({minX:-4.6,maxX:BRIDGE.quayX,z:BRIDGE.z,half:2.1,y:BRIDGE.quayY});
// The well lies a little to starboard, so that a side deck to the bow stays free to port. The steps begin before the mast.
export const WELL=Object.freeze({x:C+.9,half:1.8,top:14.8,bottom:18.2});
export const STAIRS=Object.freeze({x:WELL.x,top:WELL.top,bottom:16.3,half:WELL.half,upperY:0,lowerY:FLOOR});
const item=(kind,x,z,w,d,h,tint)=>({kind,x,z,w,d,h,tint,rot:0});
export const fixtures=Object.freeze([]); // the catch stands round the well, out of your way
export const deckFixtures=Object.freeze(legacy.fixtures.filter(f=>f.kind!=='deckhatch'&&f.kind!=='fishhatch').map(f=>f.kind==='fishnet'?{...f,z:11.4}:f));
export function stairAt(z){const t=clamp((z-STAIRS.top)/(STAIRS.bottom-STAIRS.top),0,1);return {x:STAIRS.x,t,y:STAIRS.upperY+(STAIRS.lowerY-STAIRS.upperY)*t}}
const stairLane=x=>Math.abs(x-STAIRS.x)<=STAIRS.half-bodyRadius;
const bridgeLane=z=>Math.abs(z-BRIDGE.z)<=BRIDGE.half-bodyRadius;
const blocked=(list,x,z)=>list.some(f=>Math.abs(x-f.x)<f.w/2+bodyRadius&&Math.abs(z-f.z)<f.d/2+bodyRadius);
const deckPlan={...legacy,radius:bodyRadius,fixtures:deckFixtures};
export function deckSurface(x,z){
 if(!Number.isFinite(x)||!Number.isFinite(z)||deckBlocked(deckPlan,x,z))return null;
 // Nobody falls into the well: its coaming stops you on every side but the steps.
 const lane=stairLane(x)&&z<=WELL.top;
 if(!lane&&Math.abs(x-WELL.x)<WELL.half+bodyRadius-.25&&z>WELL.top-bodyRadius&&z<WELL.bottom+bodyRadius)return null;
 return 0;
}
export function holdSurface(x,z){
 if(!Number.isFinite(x)||!Number.isFinite(z)||z<STAIRS.bottom-.05||z>WELL.bottom-bodyRadius||Math.abs(x-WELL.x)>WELL.half-bodyRadius)return null;
 return blocked(fixtures,x,z)?null:FLOOR;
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
 else if(s.level==='hold'&&s.z>=STAIRS.bottom-.05&&z<STAIRS.bottom-.05&&stairLane(x))target='stairs';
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
export function roomAt(s){return {hold:'Fish well',stairs:'Fish well',bridge:'Boarding plank',quay:'Your ship'}[s.level]||'Fishing deck'}
export function restore(r){
 if(r?.layoutVersion!==VERSION)return r?.level==='deck'?stateAt('deck',r.x,r.z)||deckLanding():deckLanding();
 return stateAt(r.level,r.x,r.z)||deckLanding();
}
export function plan(){return {...legacy,layoutVersion:VERSION,fixtures:deckFixtures,
 boardingGate:{side:-1,z:BRIDGE.z,half:BRIDGE.half},hatch:null,hatchStand:null,stairs:WELL,bridge:BRIDGE,quay:QUAY,
 interiorId:ID,exit:{x:entry().x,z:entry().z}}}
