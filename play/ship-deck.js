'use strict';
// Captain movement is local to the hull. The global player's coordinates
// continue to be the vessel's centre used by navigation and naval encounters.
{
 const P=Play,S=P.ship,L=globalThis.pirateDeckLayout;
 if(L){
 const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
 const worldPoint=()=>({x:player.x,y:player.y});
 const setDeck=(q,cruise=0)=>{S.deck={x:q.x,z:q.z,y:L.deckSurface(q.x,q.z),cruise,face:S.course};return S.deck};
 S.boardDeck=q=>{setDeck(q);S.deck.face=S.course;dir=S.course;priorInput=null};
 S.leaveWheel=()=>{
  if(!P.on||!S.aboard||S.trip||P.cave||S.deck||P.busy())return false;
  setDeck(L.WHEEL,Math.min(1,S.speed/(202*Math.max(.55,P.helm?.trim||1))));
  walking=false;priorInput=null;P.ui.note('Walk down the starboard stairs. The hatch is on the main deck; the wheel stays behind you.',4200);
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
  const next=d.level==='lookout'?L.lookoutStep(d,u*.62,v*.62):L.deckStep(d,u,v),moved=Math.hypot(next.x-d.x,next.z-d.z);
  Object.assign(d,next);walking=moved>.001;
  if(walking){d.face=Math.atan2(z,x);gait+=moved*5.5}
  dir=d.face;dirty=true;return true
 };
 S.saveDeck=()=>{
  const d=S.deck;if(!d||!S.aboard||S.trip||P.boarded||P.falling)return null;
  const level=d.climb?(d.climb.up?null:'lookout'):d.level;return {...worldPoint(),u:d.x,v:d.z,course:S.course,anchor:!!P.helm?.anchor,below:!!P.cave?.ownShip,level,moor:S.moor?{x:S.moor.g.x,y:S.moor.g.y,to:{x:S.moor.x,y:S.moor.y,course:S.moor.course}}:null};
 };
 S.restoreDeck=()=>{
  const r=P.save.ownDeck;if(!P.on||!r||!Number.isFinite(r.course)||Math.hypot(r.x-player.x,r.y-player.y)>2||(r.level==='lookout'?L.lookoutSurface(r.u,r.v):L.deckSurface(r.u,r.v))==null)return;
  S.course=r.course;if(P.helm)P.helm.anchor=!!r.anchor;
  if(r.moor&&islandAt(r.moor.x,r.moor.y)){S.gangway={x:r.moor.x,y:r.moor.y};
   // Closed while she was still swinging? Then she has finished it meanwhile.
   const to=r.moor.to;if(to&&Number.isFinite(to.x)&&Number.isFinite(to.y)&&Number.isFinite(to.course)&&!P.footAt(to.x,to.y)&&Math.hypot(to.x-player.x,to.y-player.y)<90){player.x=to.x;player.y=to.y;S.course=to.course}
   S.moor={g:{x:r.moor.x,y:r.moor.y},x:player.x,y:player.y,course:S.course,t:1};S.x=player.x;S.y=player.y}
  setDeck({x:r.u,z:r.v});if(r.level==='lookout'){S.deck.level='lookout';S.deck.y=L.LOOKOUT.y}dir=S.deck.face;walkReset();
  // Reload at the hatch, not in an unloaded interior; the ship and route
  // remain at their saved coordinates, the inside can be entered again.
  if(r.below)P.ui.note('Back on the deck beside the hatch.',1900)
 };
 function walkReset(){walking=false;priorInput=null}
 S.enterHold=()=>{
  if(!S.deck||S.deck.level||S.deck.climb||distance(S.deck,L.HATCH)>1.38||P.cave||S.speed>1||P.sea.danger()||P.tale.current?.step?.sea||P.falling)return false;
  if(P.helm){P.helm.anchor=true;P.helm.pivot=0}S.speed=0;S.deck.cruise=0;
  // A named, shaped interior rather than a randomized shore dungeon.
  const plan=L.holdPlan(),b={id:0,name:'Your ship',sites:[],x:player.x,y:player.y,w:1,h:1};
  P.fade(()=>{P.enterCave(b,{name:'Captain’s cabin',theme:'hold',plan,ownShip:true});yaw=Math.PI;dir=Math.PI/2;pitch=.42;P.keep()});return true
 };
 S.leaveHold=()=>{
  if(!P.cave?.ownShip||distance(P.me(),P.cave.plan.exit)>3.0)return false;
  P.fade(()=>{P.leaveCave();walkReset();P.keep()});return true
 };
 S.deckPrompt=()=>{
  if(P.cave?.ownShip){
   const plan=P.cave.plan,m=P.me();
   const room=plan.rooms[Math.min(2,m.z<3*plan.cell?0:m.z<6*plan.cell?1:2)];
   P.cave.name=room.name;
   if(distance(m,plan.exit)<3.0)P.near={label:'Climb back to deck',d:-2,fn:S.leaveHold};
   return true
  }
  if(!S.aboard||S.trip||!P.on||P.cave)return false;
  if(P.near?.d<0)return !!S.deck;
  const d=S.deck;
  if(!d)return false;
  if(d.climb)return true;
  if(d.level==='lookout'){
   if(distance(d,L.LADDER)<1.1)P.near={label:'Climb down',d:-1,fn:S.climbLookout};
   return true
  }
  if(S.atPlank?.())P.near={label:'Go ashore',d:-1,fn:()=>S.stepOff(0,0,true)};
  else if(distance(d,L.LADDER)<1.15)P.near={label:'Climb to the lookout',d:-1,fn:S.climbLookout};
  else if(distance(d,L.WHEEL)<1.32)P.near={label:'Take the wheel',d:-1,fn:S.takeWheel};
  else if(distance(d,L.HATCH)<1.38)P.near={label:S.speed>1||P.sea.danger()||P.tale.current?.step?.sea?'Hatch · anchor in calm water':'Go below deck',d:-1,fn:()=>{if(!S.enterHold())P.ui.note('Stop in calm water before opening the hatch.',1600)}};
  return true
 };
 }
}
