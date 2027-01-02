'use strict';
// The island supplies the end of the gangway, the sea supplies the other.
// Reconstruct the anchorage on arrival so old saves need no migration.
{
 const P=Play,S=P.ship={x:0,y:0,aboard:false,course:0,speed:0,heel:0};
 const point=(p,a,r)=>({x:p.x+r*Math.cos(a),y:p.y+r*Math.sin(a)});
 const at=p=>islandAt(p.x,p.y),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
 const hull=()=>globalThis.pirateDeckLayout?.CUTTER;
 const sternReach=()=>hull()?hull().stern*hull().scale:18.23;
 const bowReach=()=>hull()?hull().bow*hull().scale:19.08;
 // Inside the original shoreline, tidal channels can be crossed on foot.
 // Keep islandAt unchanged for the mesh, map and open-water checks.
 const rivers=worlds.filter(b=>b.channels?.length);
 function shallows(x,y){
  return rivers.find(b=>Math.abs(x-b.x)<1.25*b.w&&Math.abs(y-b.y)<1.25*b.h&&
   coastDistance(b,x-b.x,y-b.y,true)>=0)
 }
 P.footAt=(x,y)=>islandAt(x,y)||shallows(x,y);
 P.wade=(x,y)=>!islandAt(x,y)&&!!shallows(x,y);
 const clear=(p,b)=>at(p)===b&&!vista.blocked(p.x,p.y);
 function berth(b){
  const port=b.port,base=port?{x:b.x+port.x+19,y:b.y+port.shore}:player;
  const bearing=port?port.sign*Math.PI/2:Math.atan2(player.y-b.y,player.x-b.x);
  // Keep the centre of a pier clear. On a bare coast search outwards from
  // the actual arrival point, with the shortest accessible path preferred.
  let best,score=Infinity;
  for(let i=0;i<24;i++){
   const a=bearing+Math.ceil(i/2)*(i%2?1:-1)*Math.PI/12;
   const from=i===0&&port?base:player;
   let r=from===base?-55:0;
   for(;r<Math.min(score,2*Math.max(b.w,b.h)+150)&&P.footAt(from.x+Math.cos(a)*r,from.y+Math.sin(a)*r)===b;r+=10){}
   const hull=point(from,a,r+Math.ceil(sternReach()+4));
   if(P.footAt(hull.x,hull.y)||!hqBerthClear(hull))continue;
   for(let j=13;j<=72;j+=4){
    const g=point(from,a,r-j);
    if(!clear(g,b)||!hqPlankPass(g,hull))continue;
    const cost=dist(player,g)+j+(i?50:0);
    if(cost<score){best={x:hull.x,y:hull.y,course:a,gangway:g};score=cost}
    break
   }
   if(!i&&port&&best&&score<350)break
  }
  if(best)Object.assign(S,best);
  return !!best
 }
 function shore(){
  for(let k=0;k<12;k++){
   const a=S.course+k*Math.PI/6;
   for(const d of [14,28,43]){
    const g=point(S,a,d),b=at(g);
    if(b&&clear(g,b))return g
   }
  }
 }
 S.sync=()=>{
  if(!vista||P.cave||S.trip||P.air?.on)return;// in the air you are on nobody's deck
  const b=P.footAt(player.x,player.y);
  if(b){
   if(b!==S.island||S.aboard||!S.gangway){
    P.helm?.release();S.deck=null;S.moor=null;P.save.ownDeck=null;S.aboard=false;S.speed=S.heel=0;S.gangway=null;S.island=berth(b)?b:null
   }
  }else{
   if(!S.aboard){S.aboard=true;S.course=dir;S.speed=S.heel=0;S.restoreDeck?.();P.helm?.atWheel()}
   S.aboard=true;S.x=player.x;S.y=player.y
  }
 };
 function climb(g,up){
  if(S.trip||P.vault)return;
  P.helm?.release();
  const start={...player},end=up?{x:S.x,y:S.y}:g;
  S.gangway=g;S.deck=null;P.save.ownDeck=null;S.speed=0;S.heel=0;P.near=null;stop();
  S.trip={start,end,up,t:0,duration:Math.max(1.25,dist(start,end)/38)};
  if(P.on)P.sound('tap')
 }
 S.cross=dt=>{
  const c=S.trip;
  c.t=Math.min(1,c.t+dt/c.duration);
  const u=c.t*c.t*(3-2*c.t);
  player.x=c.start.x+(c.end.x-c.start.x)*u;player.y=c.start.y+(c.end.y-c.start.y)*u;
  walking=true;dir=Math.atan2(c.end.y-c.start.y,c.end.x-c.start.x);gait+=dt*10;
  if(c.t>=1){
   S.trip=null;S.aboard=c.up;walking=false;priorInput=null;
   if(!c.up)S.island=at(player);else{dir=S.course;P.helm?.atWheel()}
   if(P.on)P.keep();else save()
  }
 };
 // ---- Walking aboard. The plank is a way like any other: the stick carries you along it, and back again if you change your mind.
 const unit=(a,b)=>{const l=dist(a,b)||1;return {x:(b.x-a.x)/l,y:(b.y-a.y)/l,l}};
 const canBoard=()=>{const g=S.gangway;return P.on&&!S.aboard&&!S.trip&&g&&!P.vault&&!jumpTime&&!P.dodge&&dist(player,g)<=5.5&&globalThis.pirateDeckLayout};
 const board=(auto=false)=>{
  if(!canBoard())return false;const g=S.gangway;
  P.helm?.release();S.deck=null;P.near=null;S.speed=S.heel=0;
  S.trip={walked:true,up:true,start:{...g},end:{x:S.x,y:S.y},t:0,auto:auto?1:0,flip:!!P.rule?.flip,off:{x:player.x-g.x,y:player.y-g.y}};P.sound('tap');return true
 };
 S.stepOn=(x,y)=>{
  if(!canBoard())return false;const g=S.gangway,u=unit(g,S);
  if((x*u.x+y*u.y)/(Math.hypot(x,y)||1)<.65||Math.abs((player.x-g.x)*u.y-(player.y-g.y)*u.x)>2.4)return false;
  return board()
 };
 S.plankWalk=(dt,x,y)=>{
  const c=S.trip,u=unit(c.start,c.end);if(Math.hypot(x,y)>.08)c.auto=0;
  const along=c.auto||clamp(x*u.x+y*u.y,-1,1);
  c.t=clamp(c.t+along*dt*16/Math.max(12,u.l-sternReach()),0,1);
  walking=Math.abs(along)>.08;if(walking){dir=Math.atan2(u.y,u.x)+(along<0?Math.PI:0);gait+=dt*9*Math.abs(along)}
  const k=Math.max(0,1-c.t*7);player.x=c.start.x+(c.end.x-c.start.x)*c.t+c.off.x*k;player.y=c.start.y+(c.end.y-c.start.y)*c.t+c.off.y*k;dirty=true;
  if(c.t>=1){// On her deck, behind the wheel. She stays where she lies until somebody takes it.
   S.trip=null;S.aboard=true;player.x=c.end.x;player.y=c.end.y;S.moor={g:c.start,x:S.x,y:S.y,course:S.course,t:1};S.boardDeck({x:0,z:-7.9});walking=false;P.keep()
  }else if(c.t<=0&&along<0){S.trip=null;S.aboard=false;S.moor=null;S.deck=null;P.save.ownDeck=null;player.x=c.start.x+c.off.x;player.y=c.start.y+c.off.y;S.gangway={...c.start};S.island=at(player);walking=false;P.keep()}
 };
 // From the deck back on to the plank.
 S.atPlank=()=>!!(S.moor&&S.moor.t>=1&&S.deck&&!S.deck.climb&&!S.deck.level&&S.deck.z<-7.45&&Math.abs(S.deck.x)<.72);
 S.stepOff=(x,y,auto=false)=>{
  const m=S.moor;if(!S.atPlank()||S.trip)return false;const u=unit(m.g,m);if(!auto&&(x*u.x+y*u.y)/(Math.hypot(x,y)||1)>-.55)return false;
  S.trip={walked:true,up:true,start:{...m.g},end:{x:S.x,y:S.y},t:1,auto:auto?-1:0,fromDeck:{x:S.deck.x,y:S.deck.y,z:S.deck.z},off:{x:0,y:0}};S.deck=null;P.near=null;P.sound('tap');return true
 };
 // She swings her stern to the shore by herself, and the plank goes out.
 S.moorAt=g=>{
  if(S.trip||S.moor)return false;const base=Math.atan2(S.y-g.y,S.x-g.x);let to=null;
  const nearest=Math.ceil(sternReach()+6);
  const wet=p=>!P.footAt(p.x,p.y),from={x:S.x,y:S.y,course:S.course};
  const sweep=globalThis.pirateSailingAssist?.wetSwing;
  for(let k=0;k<13&&!to;k++){const a=base+Math.ceil(k/2)*(k%2?1:-1)*Math.PI/13;for(const d of [nearest,nearest+5,nearest+11,nearest+18]){
   const h=point(g,a,d),bow=point(h,a,bowReach()),candidate={...h,course:a};
   if(wet(h)&&wet(bow)&&hqPass(from,h)&&hqPass(h,bow)&&hqPlankPass(g,h)&&
      sweep?.(from,candidate,bowReach(),wet,hqPass)) {to=candidate;break}
  }}
  if(!to){P.ui.note('No clear swinging berth. Steer a little farther from the shore and try again.',2400);return false}
  P.helm?.cancelMatch?.();
  S.speed=0;P.near=null;stop();S.gangway={...g};S.moor={g:{...g},...to,from,t:0};
  if(P.helm){P.helm.anchor=true;P.helm.pivot=0}S.boardDeck(pirateDeckLayout.WHEEL);P.sound('splash');if(!P.tale.current?.step?.sea)P.sea?.clear?.();
  P.ui.note('She turns her stern to the shore. Walk down the plank.',3000);P.keep();return true
 };
 S.lie=dt=>{// Moored: no sailing, only the last of the swing.
  const m=S.moor;if(!m)return false;S.speed=0;S.heel*=Math.exp(-4*dt);
  if(m.t<1){m.t=Math.min(1,m.t+dt/1.7);const u=m.t*m.t*(3-2*m.t),f=m.from;player.x=S.x=f.x+(m.x-f.x)*u;player.y=S.y=f.y+(m.y-f.y)*u;S.course=f.course+P.turn(f.course,m.course)*u;dirty=true;if(m.t===1){S.course=m.course;P.keep()}}
  return true
 };
 S.castOff=()=>{if(!S.moor)return;S.moor=null;S.gangway=null;P.helm?.release()};
 S.prompt=()=>{
  if(S.trip||P.vault||atlas||!vista||P.busy())return;
  if(P.cave){S.deckPrompt?.();return}
  S.sync();if(S.deckPrompt?.())return;
  const g=S.aboard?shore():S.gangway;
  if(!g||(!S.aboard&&dist(player,g)>15)){if(S.aboard&&P.on&&!P.burning?.on&&!(P.near?.d<0))P.near={label:'Leave the wheel',d:0,fn:S.leaveWheel};return}
  if(P.near?.d<0)return;
  const up=!S.aboard;
  if(P.on&&S.moorAt&&globalThis.pirateDeckLayout){
   if(up)return; // Walk the physical plank in either direction; no action prompt. 
   P.near={label:'Drop anchor',d:0,fn:()=>S.moorAt(g)};return
  }
  P.near={label:up?'Climb aboard':'Drop anchor',d:0,fn:()=>climb(g,up)}
 };
 // The military basin is not a beach: use the swept hull clearance
 // against the surveyed masonry and piers, even when the bow is at sea.
 const hq=()=>{const L=globalThis.pirateMarineHQ,b=L&&worlds[L.HQ.island];return b?.marineHQ?{L,b}:null};
 const hqPass=(a,c,r=20,commit=false)=>{
  const h=hq();if(!h)return true;
  const [u,v]=h.L.local(a.x,a.y,h.b),[U,V]=h.L.local(c.x,c.y,h.b);
  if(Math.max(Math.abs(u),Math.abs(U))>3200||Math.max(Math.abs(v),Math.abs(V))>3200){if(commit)S.hqGateOpen=false;return true;}
  const from={u,v},to={u:U,v:V},open=h.L.exitGateOpen(from,to,r);
  const clear=h.L.hullPath(from,to,r,open);if(commit)S.hqGateOpen=(clear&&open&&v>210)||(S.hqGateOpen&&Math.abs(u)<41-r&&v>249&&v<309+r);return clear
 };
 const hqBerthClear=a=>{const h=hq();if(!h)return true;const [u,v]=h.L.local(a.x,a.y,h.b);return !h.L.hullSolid(u,v,20,false)};
 const hqPlankPass=(a,c)=>{
  const h=hq();if(!h)return true;
  const [u,v]=h.L.local(a.x,a.y,h.b),[U,V]=h.L.local(c.x,c.y,h.b);
  if(Math.max(Math.abs(u),Math.abs(U))>3200||Math.max(Math.abs(v),Math.abs(V))>3200)return true;
  const n=Math.max(1,Math.ceil(Math.hypot(U-u,V-v)));
  for(let i=0;i<=n;i++){const t=i/n;if(h.L.navySolid(u+(U-u)*t,v+(V-v)*t,.8,false))return false}return true
 };
 // A saved captain may be sitting where new masonry now stands. Recover
 // only at voyage boot, never during steering or ordinary gate contact.
 S.recoverHQSave=()=>{
  const h=hq(),pos=P.save.pos;if(!h||P.cave)return false;
  // A pre-HQ voyage may have saved in open water where we now have a pier.
  // After a first load, legitimate new pier saves remain on foot.
  const legacy=P.save.hqLayout!==1;
  P.save.hqLayout=1;
  if(!pos)return false;
  const {L,b}=h,[u,v]=L.local(player.x,player.y,b);
  const old={x:player.x,y:player.y},deck=P.save.ownDeck;
  const own=deck&&Math.hypot(deck.x-old.x,deck.y-old.y)<=2;
  const newPier=legacy&&hqQuay(b,old.x-b.x,old.y-b.y)&&coastDistance(b,old.x-b.x,old.y-b.y,true)<0;
  if(P.footAt(old.x,old.y)&&!newPier&&!own)return false;
  // A saved swinging berth can itself have become a wall, even if the
  // vessel centre has not. Never let restoreDeck jump back into masonry.
  if(own&&deck.moor&&Math.abs(u)<400&&Math.abs(v)<400){
   const m=deck.moor,t=m.to;
   if(!hqBerthClear(old)||!t||!hqBerthClear(t)||!hqPlankPass(m,t)||!hqPass(old,t))deck.moor=null;
  }
  if(!L.hullSolid(u,v,20,false)&&!newPier)return false;
  const gate=Math.abs(u)<=21&&v>=249&&v<=307;
  // A save midway through the one-way gate resumes outside, not across
  // the shut gate into the military basin. Else prefer the nearest safe
  // water; ties favour the outside of the basin.
  let best=null;
  const clear=(x,y)=>!P.footAt(x,y)&&hqBerthClear({x,y});
  const consider=(x,y)=>{
   if(!clear(x,y))return;const d=Math.hypot(x-old.x,y-old.y),local=L.local(x,y,b),outside=!L.basin(...local);
   if(!best||d<best.d-.0001||Math.abs(d-best.d)<.0001&&outside&&!best.outside)best={x,y,d,outside}
  };
  if(gate){for(let d=0;d<=80&&!best;d+=2)consider(b.x+L.HQ.x+u,b.y+L.HQ.shore+L.HQ.sign*(309+d))}
  else for(let r=2;r<=100&&!best;r+=2)for(let i=0;i<48;i++){
   const a=i*Math.PI/24;consider(old.x+Math.cos(a)*r,old.y+Math.sin(a)*r)
  }
  if(!best)return false;
  if(own){deck.x=best.x;deck.y=best.y;deck.moor=null}
  player.x=best.x;player.y=best.y;P.save.pos={x:best.x,y:best.y};
  return true
 };
 S.hqPass=hqPass;
 S.hqPlankPass=hqPlankPass;
 S.sail=(dt,x,y,time,wheel=null)=>{
  const power=Math.min(1,Math.hypot(x,y)),want=Math.atan2(y,x);
  if(!power||Math.abs(P.turn(want,S.intent))>.42)S.scrape=0;
  const manual=Number.isFinite(wheel),input=manual?wheel:power?P.turn(S.course,want):0;
  const match=P.helm?.matchPlan?.(power,input);
  const turn=match?P.turn(S.course,match.course):manual&&!S.scrape?Math.max(-1,Math.min(1,wheel))*1.12:power?P.turn(S.course,S.scrape?S.escape:want):0;
  const trim=P.helm?.update(dt,power,turn);
  const anchorTurn=trim?.pivot?Math.sign(P.helm.lastTurn)*2.85*dt:0;
  const rudder=trim?.anchor?anchorTurn:manual&&!S.scrape&&!match?Math.max(-1,Math.min(1,wheel))*2.5*dt:clamp(turn,-2.5*dt,2.5*dt);
  S.course+=rudder;dir=S.course;
  S.heel+=(clamp(rudder/Math.max(.001,dt),-2,2)*.095+(trim?.heel||0)-S.heel)*(1-Math.exp(-5*dt));
  const top=258*(P.on?P.pace(null,power,dt):1);
  const drive=power*top*(trim?.drive??1)*(S.scrape>0?.62:1)*Math.max(S.scrape>0?.45:.12,Math.cos(turn));
  const carry=P.sea?.sternCarry?.(S.course)??0;
  const resistance=stillWaterDrive(player.y);
  // Include favorable waves and pace boosts: neither can bypass the belt.
  // A full sail retains positive way even in the deepest calm, so the
  // captain can always turn back rather than be permanently stranded.
  const inStill=resistance<.88;
  if(P.on&&inStill&&!S.still&&power>.15)P.ui.note('The wind is dying. Keep sail trimmed; the Stillwater Belt is slow and dangerous.',4300);
  S.still=inStill;
  const available=(drive+carry)*resistance;
  const target=trim?.anchor?0:match?Math.min(available,match.speed):available;
  S.speed+=(target-S.speed)*(1-Math.exp(-dt*(trim?.anchor?5.2:power?2.8:2.35)));
  if(S.speed<.6&&(!power||trim?.anchor))S.speed=0;
  walking=S.speed>0;
  // Follow a shallow angle along the bank. Keep the chosen side while
  // rubbing the shore so a head-on input cannot alternate left and right.
  S.scrape=Math.max(0,(S.scrape||0)-dt);
  let left=S.speed*dt,contact=false;
  while(left>0){
   const d=Math.min(5,left),next=point(player,dir+(trim?.slip||0),d),q=seaPosition(next.x,next.y);
   if(!hqPass(player,q,20,true)){S.speed=0;walking=false;if(P.on&&time>(S.hqNotice||0)){S.hqNotice=time+3000;P.ui.note('The Marine harbour gate or breakwater blocks the ship.',2400)}break}
   if(P.footAt(q.x,q.y)){
    let escape=null,best=-Infinity;
    // Look beyond a single step to clear jetties and the inside of bends.
    // Keep steering around the same side unless the player changes course.
    for(let i=1;i<=12;i++)for(const sign of [1,-1]){
     const a=dir+sign*i*Math.PI/12,h=point(player,a,d);
     if(P.footAt(h.x,h.y)||!hqPass(player,h))continue;
     let score=Math.cos(a-want)+1.8*Math.cos(a-(S.scrape?S.escape:dir));
     for(const r of [10,25,55,96]){
      const probe=point(player,a,r);
      if(P.footAt(probe.x,probe.y)||!hqPass(player,probe))break;
      score+=1.1
     }
     if(score>best){escape=h;best=score;escape.course=a}
    }
    if(escape&&!contact){
     if(!S.scrape){
      S.speed*=.67;S.intent=want;
      P.sound('splash');vista.stage.burst(player.x,1,player.y,18,'#d4efee',8,8,.7)
     }
     S.escape=escape.course;S.scrape=.65;contact=true;
     S.course+=clamp(P.turn(dir,S.escape),-dt*3.4,dt*3.4);dir=S.course
    }
    if(!escape)break;
    player.x=escape.x;player.y=escape.y;left-=d;continue
   }
   player.x=q.x;player.y=q.y;left-=d;
   if(q.crossed){S.course+=Math.PI;dir=S.course;heading+=Math.PI;yaw+=Math.PI}
  }
  S.x=player.x;S.y=player.y;
  if(time>saveAt||!walking&&S.moving){save();saveAt=time+2000}
  S.moving=walking
 };
 S.edge=()=>{
  if(S.warned)return;
  S.warned=true;
  const note='Your ship waits at the shore. Walk up her plank to go aboard.';
  if(P.on)P.ui.note(note);else{$('tip').textContent=note;$('tip').hidden=false}
 };
}
