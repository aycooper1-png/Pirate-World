'use strict';
// An optional, bounded course-and-speed command. All movement remains in ship.sail;
// the fleet's existing dwell, overlap and boarding checks remain authoritative.
(function(g){
 const clamp=(n,a,b)=>Math.min(b,Math.max(a,n)),turn=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a));
 function plan(ship,t,L,engaged=false){
  const q=L.alongside(ship,t),p=L.vesselProfile(t?.kind);
  if(!p||!Number.isFinite(q.wide)||q.overlap||q.wide<=q.gap+2||q.wide>95||
     Math.abs(q.fore)>(engaged?80:55)||q.angle>(engaged?1.15:.72)||ship.speed<8)return null;
  // Target a lane with clearance on BOTH sides. Avoid steering sharply into a hull
  // when already close; correction is in the moving vessel's local frame.
  const lane=(q.gap+2+p.alongsideLimit)/2;
  const toward=Math.sign(q.signed)*(Math.cos(ship.course)*q.uz-Math.sin(ship.course)*q.ux)<0;
  // Heading across the target's side at high speed? Don't offer an assist
  // whose turn radius could carry the bow into the other ship.
  if(!engaged&&toward&&q.wide-q.gap<4+ship.speed*(1-Math.cos(q.angle))/2.5)return null;
  const lateral=clamp((Math.sign(q.signed)*lane-q.signed)*.045,-.32,.32);
  const course=Math.atan2(q.uz-lateral*q.ux,q.ux+lateral*q.uz);
  // Never ask the sail to create speed that the actual wind cannot supply.
  const speed=clamp(t.speed-q.fore*.55,21,t.speed+28);
  return {course,speed,lane,q};
 }
 // Check the exact swept arc, with the hull's forward clearance rather than
 // only checking destination center. No shortcut when the center crosses land.
 function wetSwing(from,to,bowReach,wet,canPass=()=>true){
  const d=Math.hypot(to.x-from.x,to.y-from.y),a=turn(from.course,to.course),n=Math.max(1,Math.ceil((d+bowReach*Math.abs(a))/2));
  let prev={x:from.x,y:from.y},prevBow={x:from.x+Math.cos(from.course)*bowReach,y:from.y+Math.sin(from.course)*bowReach};
  // A ship may already have an overhanging bow from old center-only sailing.
  // Permit moving out of it, but not a new contact after first reaching water.
  let bowWet=wet(prevBow);
  if(!wet(prev))return false;
  for(let i=1;i<=n;i++){
   const k=i/n,c={x:from.x+(to.x-from.x)*k,y:from.y+(to.y-from.y)*k},course=from.course+a*k,b={x:c.x+Math.cos(course)*bowReach,y:c.y+Math.sin(course)*bowReach},clear=wet(b);
   if(!wet(c)||!canPass(prev,c)||bowWet&&!clear||clear&&bowWet&&!canPass(prevBow,b))return false;
   bowWet=bowWet||clear;prev=c;prevBow=b;
  }
  return wet(prevBow)&&canPass(prev,prevBow);
 }
 g.pirateSailingAssist={plan,wetSwing};
 if(typeof Play==='undefined')return;
 const P=Play,S=P.ship,H=P.helm,L=g.pirateFleetLayout;if(!S||!H||!L)return;
 let lock=null;
 const safe=()=>P.on&&S.aboard&&!S.trip&&!S.deck&&!S.moor&&!S.scrape&&!P.cave&&!P.busy()&&!P.land()&&!P.sea.danger()&&!P.tale.current?.step?.sea&&!H.anchor&&!P.knockFlight&&!P.knockPerch&&!atlas&&!book.open;
 const state=()=>({x:player.x,z:player.y,course:S.course,speed:S.speed});
 H.cancelMatch=()=>{lock=null};
 H.matching=()=>!!lock;
 H.matchPlan=(power,turnInput)=>{
  if(!lock)return null;
  const t=P.fleet?.target;
  if(!safe()||t!==lock||power<.15||Math.abs(turnInput)>.15){H.cancelMatch();return null}
  const p=plan(state(),t,L,true);
  if(!p){H.cancelMatch();return null}
  return p;
 };
 P.parts.push({tick(){
  const t=P.fleet?.target;
  if(lock&&(!safe()||t!==lock||!plan(state(),t,L,true)))H.cancelMatch();
  if(!t||!safe()||t.ready||P.near?.d<0)return;
  const p=plan(state(),t,L);
  if(lock){P.near={d:-1,label:'Resume manual steering',fn:H.cancelMatch};return}
  if(p)P.near={d:-1,label:'Match course and speed',fn:()=>{
   if(!safe()||P.fleet?.target!==t||!plan(state(),t,L))return false;
   lock=t;P.ui.note('Matching her course. Turn the wheel or adjust sails to take over.',2200);return true
  }};
 }});
})(globalThis);
