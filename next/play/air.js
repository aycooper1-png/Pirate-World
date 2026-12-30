'use strict';
// 055 · The captain in the air: bursts that can be chained into flight, and wings that truly fly.
// h = height above the ground here, y = height above the sea. Over a house you need more height than the house.
{
const P=Play,A=P.air={on:false,h:0,y:0,v:0,vx:0,vz:0,wing:null,t:0,burst:0,up:false,glide:0};
P.airborne=()=>A.on?A.h:0;
const roof=(x,z)=>{if(!vista.solid(x,z,.8))return 0;vista.measure?.(4);return vista.standing?.(x,z)||17};
const free=(x,z)=>!vista.solid(x,z,1.2);
const shoreAt=(x,z)=>(P.footAt||islandAt)(x,z);
const settle=()=>{// down on the nearest free spot, never inside a wall
 const p={x:player.x,y:player.y};if(!player.fortressDeck&&!free(p.x,p.y))vista.landAt(p);player.x=p.x;player.y=p.y
};
A.start=()=>{if(A.on)return;A.on=true;A.t=0;A.h=typeof jumpHeight==='function'?Math.max(0,jumpHeight()):0;A.y=P.walkHeight(player.x,player.y)+A.h;player.fortressDeck=false;A.v=A.vx=A.vz=0;A.land=P.land();jumpTime=0;P.rollCancel?.();P.cutlassCancel?.();P.push.x=P.push.z=0};
A.cancel=()=>{
 if(A.wing?.sea&&P.cloudkeel)P.cloudkeel.flight=null;
 A.plunge=null;A.on=A.over=A.up=A.dive=false;A.wing=A.last=A.land=A.allow=null;A.h=A.wind=A.burst=0;
};
A.stop=(soft=true)=>{if(!A.on)return;if(A.wing?.sea&&!shoreAt(player.x,player.y)&&!P.cave){A.splash();return}const fast=A.v<-26;const deck=vista.flightDeck?.(player.x,player.y);player.fortressDeck=deck!=null&&A.y>=deck-.25;A.cancel();settle();const m=P.me();if(fast||!soft){P.sound('stomp');P.shake=Math.max(P.shake,.5)}else P.sound('tap');vista.stage.burst(m.x,P.walkHeight(m.x,m.z)+.2,m.z,10,'#cbb49a',5,3,.4);P.motionMark?.('land')};
// A dive ends where it hits: see air-blows.js.
const touch=()=>{const p=A.plunge;A.stop();if(p){A.plunge=p;A.landed()}};
// A burst: speed along a heading (0 = north, like yaw) and a push upwards. Again before you land, and you go higher.
A.go=({a,speed=62,lift=17,time=.26,hold=24,allow=null})=>{A.start();A.allow=allow;A.burst=time;A.lift=lift;A.hold=hold;A.vx=Math.sin(a)*speed;A.vz=-Math.cos(a)*speed;lift*=Math.max(.15,1-Math.max(0,A.h-26)/22);A.lift=lift;A.v=Math.max(Math.min(A.v,lift),lift);A.glide=.7;dir=a-Math.PI/2;P.facing=P.time+.6};
// Wings: {speed, climb, sink, top}. The stick steers, Jump climbs, letting go of Jump glides.
A.fly=w=>{A.start();A.allow=null;A.wing=w;if(w.sea)A.last=P.me();A.v=w.climb*1.5;A.glide=0};
// Down in the water: your own ship is there to fish you out.
A.splash=()=>{const S=P.ship,m=P.me();A.cancel();vista.stage.burst(m.x,1,m.z,44,'#dffaff',12,14,1);P.sound('splash');
 if(S){S.aboard=false;S.gangway=S.deck=S.moor=null;S.island=null;S.sync?.();S.speed=20}
 P.ui.note('Your crew was following. They haul you out, laughing.',3000);P.keep()};
A.advance=(dt,stick)=>{
 if(!A.on)return false;
 const wide=!!A.wing?.sea,here=wide?shoreAt(player.x,player.y):islandAt(player.x,player.y);
 if(wide&&here)A.land=here;A.over=wide&&!here;
 const b=A.land;if(P.falling){A.cancel();return false}if(P.cave||P.busy()&&P.fading||P.land()!==b&&!here){A.stop();return false}
 if(P.busy())return true;
 A.t+=dt;const [sx,sz]=stick,len=Math.min(1,Math.hypot(sx,sz)),ux=len?sx/len:0,uz=len?sz/len:0;
 if(A.plunge)A.steer(dt);
 else if(A.wing){
  // Out at sea the wind takes hold of long wings: from island to island in about the time a ship needs.
  if(wide)A.wind=Math.max(0,Math.min(1,(A.wind||0)+dt*(A.over&&len>.6?.22:-.9)));
  const w=A.wing,k=Math.min(1,dt*2.6),v=(w.speed+(wide?200*(A.wind||0):0))*len;A.vx+=(ux*v-A.vx)*k;A.vz+=(uz*v-A.vz)*k;
  const want=A.up&&A.h<w.top?w.climb:A.dive?-w.climb*1.7:-w.sink;A.v+=(want-A.v)*Math.min(1,dt*4)
 }else if((A.burst-=dt)>0)A.v=A.lift;
 else{
  // After a burst the body falls slowly at first: there is time to chain the next one.
  A.glide=Math.max(0,A.glide-dt);A.v-=dt*(A.glide>0?22:46);A.v=Math.max(A.v,-46);
  const k=Math.min(1,dt*3);A.vx+=(ux*A.hold*len-A.vx)*k;A.vz+=(uz*A.hold*len-A.vz)*k
 }
 const n=Math.max(1,Math.ceil(Math.hypot(A.vx,A.vz)*dt/.8));let hit=false;
 for(let i=0;i<n;i++){
  const x=player.x+A.vx*dt/n,z=player.y+A.vz*dt/n;
  const can=(X,Z)=>{const l=islandAt(X,Z);return (l===b||wide)&&(!A.allow||A.allow(player.x,player.y,X,Z))&&A.y>P.ground(X,Z)+(l?roof(X,Z):0)-.4};
  if(wide){
   const q=seaPosition(x,z);
   if(q.crossed||q.x!==x){
    if(!can(q.x,q.y)){hit=true;A.vx*=.2;A.vz*=.2;break}
    player.x=q.x;player.y=q.y;
    if(q.crossed){A.vx*=-1;A.vz*=-1;yaw+=Math.PI;break}
    continue;
   }
  }
  if(can(x,z)){player.x=x;player.y=z}else if(can(x,player.y)){player.x=x;A.vz*=.4}else if(can(player.x,z)){player.y=z;A.vx*=.4}else{hit=true;A.vx*=.2;A.vz*=.2;break}
 }
 if(hit&&!A.wing)A.burst=0;
 const dry=!wide||shoreAt(player.x,player.y),deck=dry?vista.flightDeck?.(player.x,player.y):null;
 const above=deck!=null&&A.y>=deck-.05;
 const floor=above?deck:dry?P.ground(player.x,player.y):0,top=dry&&!above?roof(player.x,player.y):0;
 const priorY=A.y;
 A.y+=A.v*dt;
 if(above&&A.y<deck)A.y=deck;
 // Do not rise through a nearby house: stop at the roof and let horizontal steering continue above it.
 if(!above&&top>0&&A.v>0&&priorY<floor+top&&A.y>=floor+top){A.y=floor+top+.3;A.v=0;A.burst=0}
 if(!above&&deck!=null&&deck>floor+12&&A.v>0&&A.y>deck-7){A.y=deck-7;A.v=0}
 A.h=A.y-floor;
 // The body looks where it really flies; only when it hardly moves, where the stick points. A throw or a blow turns it for a moment.
 if(!A.plunge&&!(A.burst>0)&&!(A.look>P.time)){const v=Math.hypot(A.vx,A.vz);if(v>7)dir=Math.atan2(A.vz,A.vx);else if(len)dir=Math.atan2(uz,ux)}walking=false;dirty=true;P.calm=Math.min(P.calm,8);
 if(!dry&&A.h<=.3&&A.v<=0){A.splash();return true}
 if(A.h<=top+.05&&A.v<=0&&A.t>.12){
  if(top>0){// over a roof there is nowhere to stand: slide off it to the nearest free ground
   const p={x:player.x,y:player.y};vista.landAt(p);const d=Math.hypot(p.x-player.x,p.y-player.y);A.y=floor+top+.3;A.v=Math.max(A.v,-1);
   if(d>1.2){A.vx=(p.x-player.x)/d*26;A.vz=(p.y-player.y)/d*26;const X=player.x+A.vx*dt,Z=player.y+A.vz*dt;if(islandAt(X,Z)===b&&(!A.allow||A.allow(player.x,player.y,X,Z))){player.x=X;player.y=Z}}else if(!A.allow||A.allow(player.x,player.y,p.x,p.y)){player.x=p.x;player.y=p.y}
   A.plunge=null;return true}
  touch()
 }
 return true
};
// Jump held down means up. Works with a thumb and with the space bar.
addEventListener('DOMContentLoaded',()=>{const j=document.getElementById('jump');if(!j)return;j.addEventListener('pointerdown',()=>A.up=true);for(const e of ['pointerup','pointercancel','lostpointercapture','pointerleave'])j.addEventListener(e,()=>A.up=false)});
addEventListener('keydown',e=>{if(e.key===' ')A.up=true});addEventListener('keyup',e=>{if(e.key===' ')A.up=false});addEventListener('blur',()=>A.up=false);
}
