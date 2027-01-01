'use strict';
// 036: a short committed dodge, not a sprint. State is transient and never saved.
{
const P=Play, duration=.44, distance=16, rest=.28;
let spring=null,chain=null;
const chained=(land)=>chain&&land===chain.land&&P.cave===chain.cave&&P.time-chain.last<1.65;
P.rollCost=()=>chained(P.land())&&chain.count>=2?30:18;
P.rollReady=(air=false,transition=false,grace=0)=>!!((P.on||P.roam)&&P.land()&&!P.busy()&&!P.vault&&!P.ride&&!P.ship?.trip&&(!P.ship?.aboard||!!P.cave?.plan?.boarding)&&!atlas&&!book.open&&(!jumpTime||air)&&!P.dodge&&!(P.rollRest>grace)&&(transition||P.wait<=0||P.swing>=.65));
P.rollStart=(entry=0,transition=false,heading=null)=>{
 if(!P.rollReady(entry>0,transition))return false;
 P.cutlassCancel?.();
 const [x,z]=heading||P.rollInput(),a=Math.atan2(z,x),m=P.me(),b=P.land();
 chain={land:b,cave:P.cave,count:chained(b)?Math.min(3,chain.count+1):1,last:P.time};
 P.dodge={a,t:0,d:0,b,cave:P.cave,entry,entryFor:entry,wet:!P.cave&&!!P.wade?.(m.x,m.z),blocked:false,cut:false,evaded:false};
 P.motionMark?.(entry?'tumble':'roll');
 dir=a;walking=false;groundSpeed=0;P.stride=0;P.push.x=P.push.z=0;P.swing=0;P.wait=0;P.facing=P.time+.8;dirty=true;P.sound('swing');
 return true
};
P.rollCancel=()=>{if(!P.dodge)return;P.dodge=null;P.rollRest=Math.max(P.rollRest||0,rest);walking=false;dirty=true};
P.rollInvulnerable=()=>!!(P.dodge&&P.dodge.t>=.09-1e-8&&P.dodge.t<duration-.10-1e-8);
P.rollEvade=source=>{
 if(!P.rollInvulnerable())return false;
 const r=P.dodge;
 if(!r.evaded){r.evaded=true;P.evade?.()}
 // Last-moment dodge: first 90 ms of the ordinary protection window.
 // Never award twice on the same roll even against two simultaneous hits.
 if(!r.perfect&&r.t<.18-1e-8){
  r.perfect=true;
  if(Number.isFinite(P.cutlassBalance))P.cutlassBalance=Math.min(100,P.cutlassBalance+6);
  if(source&&!source.engine&&source.hp>0&&P.foes?.includes(source)){source.open=Math.max(source.open||0,.84);if(source.state==='dash')source.rollCounterUntil=P.time+1.2}
  P.sound?.('counter');P.ui?.note?.('Perfect roll',700)
 }
 return true
};
P.rollBuffer=()=>{
 if(!P.dodge)return false;
 if(P.requestMotion&&P.requestMotion('cut'))return true;
 P.dodge.cut=true;return true
};
// A body that already brushes another may retreat, but may not move closer.
// Cache the nearby moving bodies for the small sweep of this single tick.
function obstacles(){
 const all=P.cave?[]:(P.bodies?.()||[]);
 for(const f of P.foes)if(f.hp>0&&f.state!=='under'&&!P.airy?.has(f.kind))
  all.push([f.x,f.z,f.k?.man?1.1:Math.min(5,.9+(f.size||1)*1.05)]);
 return all
}
function path(r,amount){
 const n=Math.max(1,Math.ceil(amount/.4)),v=amount/n,dx=Math.cos(r.a)*v,dz=Math.sin(r.a)*v,all=obstacles();
 for(let i=0;i<n;i++){
  const m=P.me(),x=m.x+dx,z=m.z+dz;
  if(r.cave? r.cave.solid(x,z) :
    (P.footAt||islandAt)(x,z)!==r.b||(!r.wet&&islandAt(x,z)!==r.b)||vista.blocked(x,z)||P.strayFootClear&&!P.strayFootClear(x,z)||
    Math.abs(P.walkHeight(x,z)-P.walkHeight(m.x,m.z))>.72){r.blocked=true;return}
  if(all.some(([u,w,q])=>{const rr=q+1.15,d=(x-u)**2+(z-w)**2;return d<rr*rr&&d<(m.x-u)**2+(m.z-w)**2-1e-7})){r.blocked=true;return}
  if(r.cave)P.put(x,z);else P.moveFeet(x,z)
 }
}
const track=u=>u*u*(3-2*u);
P.springPath=roll=>{spring={...roll,remaining:.27,blocked:false}};
P.springCancel=()=>{spring=null};
P.springAdvance=dt=>{
 if(!spring)return false;
 if(P.cave!==spring.cave||P.land()!==spring.b||spring.blocked||!jumpTime){spring=null;return false}
 const elapsed=Math.min(dt,spring.remaining);
 path(spring,elapsed*31);
 spring.remaining-=elapsed;
 if(spring.remaining<=1e-8||spring.blocked)spring=null;
 dirty=true;walking=false;return true
};
P.rollAdvance=dt=>{
 P.rollRest=Math.max(0,(P.rollRest||0)-dt);
 const r=P.dodge;if(!r)return false;
 if(P.busy()||atlas||book.open||P.cave!==r.cave||P.land()!==r.b||P.ship?.trip||P.ship?.aboard&&!P.cave?.plan?.boarding||P.vault||P.ride){P.rollCancel();return false}
 if(r.entry){
  const lead=Math.min(r.entry,dt);
  if(!r.blocked)path(r,lead*26);
  r.entry-=lead;dt-=lead;
  if(r.entry>1e-8){dirty=true;return true}
  r.entry=0
 }
 r.t=Math.min(duration,r.t+dt);
 const phase=r.t/duration;
 // Preserve the tumble's forward entry speed across touchdown, and keep
 // the same grounded distance and protection window as an ordinary roll.
 const target=distance*track(phase)+(r.entryFor?26*duration*phase*(1-phase)**2:0);
 if(!r.blocked)path(r,target-r.d);
 r.d=target;dir=r.a;walking=false;P.facing=P.time+.3;dirty=true;
 // Two brief ground puffs, at contact, not a continuous screen-filling trail.
 if(!r.dust&&r.t>=.11){r.dust=true;const m=P.me();const wet=r.wet||P.wade?.(m.x,m.z),snow=/snow|ice|tundra/i.test(r.b?.biome||r.b?.weather||'');
   vista.stage.burst(m.x,P.walkHeight(m.x,m.z)+.22,m.z,8,wet?'#b9eaff':snow?'#effcff':'#cbb49a',4,4,.34)}
 if(r.t>=duration-1e-8){
  P.dodge=null;P.rollRest=rest;P.facing=P.time+.3;
  P.motionMark?.('unroll');
  if(r.cut){P.wait=0;P.strike(true)}
 }
 return true
};
}
