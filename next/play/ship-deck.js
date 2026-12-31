'use strict';
// Captain movement is local to the hull. The global player's coordinates
// continue to be the vessel's centre used by navigation and naval encounters.
{
 const P=Play,S=P.ship,L=globalThis.pirateDeckLayout,I=globalThis.pirateCutterInterior;
 if(L){
 const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
 const worldPoint=()=>({x:player.x,y:player.y});
 const setDeck=(q,cruise=0)=>{S.deck={x:q.x,z:q.z,y:L.deckSurface(q.x,q.z),cruise,face:S.course};return S.deck};
 S.boardDeck=q=>{setDeck(q);S.deck.face=S.course;dir=S.course;priorInput=null};
 S.leaveWheel=()=>{
  if(!P.on||!S.aboard||S.trip||P.cave||S.deck||P.busy())return false;
  setDeck(L.WHEEL,Math.min(1,S.speed/(202*Math.max(.55,P.helm?.trim||1))));
  walking=false;priorInput=null;
  P.keep();return true
 };
 S.takeWheel=()=>{
  if(!S.deck||S.deck.level||S.deck.climb||distance(S.deck,L.WHEEL)>1.32||P.cave||S.moor&&S.moor.t<1)return false;
  S.castOff?.();
  S.deck=null;dir=S.course;walking=false;priorInput=null;P.helm?.atWheel();P.keep();return true
 };
 S.climbLookout=()=>{
  const d=S.deck;if(!d||P.cave||P.busy()||d.climb||d.level&&d.level!=='lookout'||distance(d,L.LADDER)>1.15)return false;
  const up=d.level!=='lookout';Object.assign(d,{x:L.LADDER.x,z:L.LADDER.z,y:up?L.deckSurface(L.LADDER.x,L.LADDER.z):L.LOOKOUT.y});
  d.climb={t:0,up,from:d.y,to:up?L.LOOKOUT.y:L.deckSurface(L.LADDER.x,L.LADDER.z)};
  d.face=S.course;yaw=S.course+Math.PI/2;pitch=.19;walking=false;priorInput=null;
  P.ui.note(up?'Up the rope ladder to the masthead.':'Back down to the main deck.',1750);P.sound('tap');P.keep();return true
 };
 S.deckWalk=(dt,x,z,time)=>{
  const d=S.deck;if(!d)return false;
  const course=S.course,k=d.cruise;
  if(S.lie?.(dt)){if((x||z)&&!d.climb&&!d.level&&d.z<-7.45&&S.stepOff(x,z))return true}
  else S.sail(dt,Math.cos(course)*k,Math.sin(course)*k,time);
  if(d.climb){
   const q=d.climb;q.t=Math.min(1,q.t+dt/4.6);const old=d.y;d.y=q.from+(q.to-q.from)*(q.t*q.t*(3-2*q.t));d.face=S.course;dir=d.face;
   gait+=Math.abs(d.y-old)*3.7;walking=true;dirty=true;
   if(q.t===1){d.level=q.up?'lookout':null;d.climb=null;walking=false;P.sound('tap');P.keep()}return true
  }
  const a=Math.PI/2-S.course,c=Math.cos(a),s=Math.sin(a),len=Math.max(1,Math.hypot(x,z));
  const u=(x*c-z*s)*dt*4.6/len,v=(x*s+z*c)*dt*4.6/len;
  const start={...d,level:d.level||'deck'};
  const next=d.level==='lookout'?L.lookoutStep(d,u*.62,v*.62):I?I.walk(start,u,v):L.deckStep(d,u,v),moved=Math.hypot(next.x-d.x,next.z-d.z);
  if(next.level==='deck')next.level=null;
  Object.assign(d,next);walking=moved>.001;
  if(walking){d.face=Math.atan2(z,x);gait+=moved*5.5}
  dir=d.face;dirty=true;return true
 };
 S.saveDeck=()=>{
  const d=S.deck;if(!d||!S.aboard||S.trip||P.boarded||P.falling)return null;
  const level=d.climb?(d.climb.up?null:'lookout'):d.level;return {...worldPoint(),u:d.x,v:d.z,course:S.course,anchor:!!P.helm?.anchor,below:!!P.cave?.ownShip,level,moor:S.moor?{x:S.moor.g.x,y:S.moor.g.y,to:{x:S.moor.x,y:S.moor.y,course:S.moor.course}}:null};
 };
 S.restoreDeck=()=>{
  const r=P.save.ownDeck;if(!P.on||!r||!Number.isFinite(r.course)||Math.hypot(r.x-player.x,r.y-player.y)>2)return;
  const q=r.level==='lookout'?(L.lookoutSurface(r.u,r.v)!=null?{x:r.u,z:r.v,y:L.LOOKOUT.y,level:'lookout'}:null):I?I.restore(r):(L.deckSurface(r.u,r.v)!=null?{x:r.u,z:r.v,y:L.deckSurface(r.u,r.v),level:null}:null);if(!q)return;
  S.course=r.course;if(P.helm)P.helm.anchor=!!r.anchor;
  if(r.moor&&islandAt(r.moor.x,r.moor.y)){S.gangway={x:r.moor.x,y:r.moor.y};
   // Closed while she was still swinging? Then she has finished it meanwhile.
   const to=r.moor.to;if(to&&Number.isFinite(to.x)&&Number.isFinite(to.y)&&Number.isFinite(to.course)&&!P.footAt(to.x,to.y)&&Math.hypot(to.x-player.x,to.y-player.y)<90){player.x=to.x;player.y=to.y;S.course=to.course}
   S.moor={g:{x:r.moor.x,y:r.moor.y},x:player.x,y:player.y,course:S.course,t:1};S.x=player.x;S.y=player.y}
  setDeck(q);Object.assign(S.deck,q,{level:q.level==='deck'?null:q.level});dir=S.deck.face;walkReset();
  // Old pseudo-cave saves migrate to the top of the real stairs. New
  // hull-local deck, stair, hold and masthead states restore in place.
 };
 function walkReset(){walking=false;priorInput=null}
 S.deckPrompt=()=>{
  if(!S.aboard||S.trip||!P.on||P.cave)return false;
  if(P.near?.d<0)return !!S.deck;
  const d=S.deck;
  if(!d)return false;
  if(d.climb)return true;
  if(d.level==='lookout'){
   if(distance(d,L.LADDER)<1.1)P.near={label:'Climb down',d:-1,fn:S.climbLookout};
   return true
  }
  if(d.level==='hold'||d.level==='stairs'||S.atPlank?.())return true;
  if(distance(d,L.LADDER)<1.15)P.near={label:'Climb to the lookout',d:-1,fn:S.climbLookout};
  else if(distance(d,L.WHEEL)<1.32)P.near={label:'Take the wheel',d:-1,fn:S.takeWheel};
  return true
 };
 }
}
