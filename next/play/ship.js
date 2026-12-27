'use strict';
// The island supplies the end of the gangway, the sea supplies the other.
// Reconstruct the anchorage on arrival so old saves need no migration.
{
 const P=Play,S=P.ship={x:0,y:0,aboard:false,course:0,speed:0,heel:0};
 const point=(p,a,r)=>({x:p.x+r*Math.cos(a),y:p.y+r*Math.sin(a)});
 const at=p=>islandAt(p.x,p.y),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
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
   const hull=point(from,a,r+22);
   if(P.footAt(hull.x,hull.y))continue;
   for(let j=13;j<=72;j+=4){
    const g=point(from,a,r-j);
    if(!clear(g,b))continue;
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
  if(!vista||P.cave||S.trip)return;
  const b=P.footAt(player.x,player.y);
  if(b){
   if(b!==S.island||S.aboard||!S.gangway){
    P.helm?.release();S.deck=null;P.save.ownDeck=null;S.aboard=false;S.speed=S.heel=0;S.gangway=null;S.island=berth(b)?b:null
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
 S.prompt=()=>{
  if(S.trip||P.vault||atlas||!vista||P.busy())return;
  if(P.cave){S.deckPrompt?.();return}
  S.sync();if(S.deckPrompt?.())return;
  const g=S.aboard?shore():S.gangway;
  if(!g||(!S.aboard&&dist(player,g)>15)){if(S.aboard&&P.on&&!(P.near?.d<0))P.near={label:'Leave the wheel',d:0,fn:S.leaveWheel};return}
  if(P.near?.d<0)return;
  const up=!S.aboard;
  P.near={label:up?'Climb aboard':'Drop anchor',d:0,fn:()=>climb(g,up)}
 };
 S.sail=(dt,x,y,time)=>{
  const power=Math.min(1,Math.hypot(x,y)),want=Math.atan2(y,x);
  if(!power||Math.abs(P.turn(want,S.intent))>.42)S.scrape=0;
  const turn=power?P.turn(S.course,S.scrape?S.escape:want):0;
  const trim=P.helm?.update(dt,power,turn);
  const anchorTurn=trim?.pivot?Math.sign(P.helm.lastTurn)*2.85*dt:0;
  const rudder=trim?.anchor?anchorTurn:clamp(turn,-2.5*dt,2.5*dt);
  S.course+=rudder;dir=S.course;
  S.heel+=(clamp(rudder/Math.max(.001,dt),-2,2)*.095+(trim?.heel||0)-S.heel)*(1-Math.exp(-5*dt));
  const fast=sailFast&&!(P.on&&P.sea.danger())?clamp((climateAt(player.x,player.y).offshore-180)/680,0,1):0;
  const top=202*(1+fast*4)*(P.on?P.pace(null,power,dt):1);
  const target=trim?.anchor?0:power*top*(trim?.drive??1)*(S.scrape>0?.62:1)*Math.max(S.scrape>0?.45:.12,Math.cos(turn));
  S.speed+=(target-S.speed)*(1-Math.exp(-dt*(trim?.anchor?5.2:power?2.8:2.35)));
  if(S.speed<.6&&(!power||trim?.anchor))S.speed=0;
  walking=S.speed>0;
  // Follow a shallow angle along the bank. Keep the chosen side while
  // rubbing the shore so a head-on input cannot alternate left and right.
  S.scrape=Math.max(0,(S.scrape||0)-dt);
  let left=S.speed*dt,contact=false;
  while(left>0){
   const d=Math.min(5,left),next=point(player,dir+(trim?.slip||0),d),q=seaPosition(next.x,next.y);
   if(P.footAt(q.x,q.y)){
    let escape=null,best=-Infinity;
    // Look beyond a single step to clear jetties and the inside of bends.
    // Keep steering around the same side unless the player changes course.
    for(let i=1;i<=12;i++)for(const sign of [1,-1]){
     const a=dir+sign*i*Math.PI/12,h=point(player,a,d);
     if(P.footAt(h.x,h.y))continue;
     let score=Math.cos(a-want)+1.8*Math.cos(a-(S.scrape?S.escape:dir));
     for(const r of [10,25,55,96]){
      const probe=point(player,a,r);
      if(P.footAt(probe.x,probe.y))break;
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
  const note='Your ship waits at the shore. Find the striped hull to board.';
  if(P.on)P.ui.note(note);else{$('tip').textContent=note;$('tip').hidden=false}
 };
}
