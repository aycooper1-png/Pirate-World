'use strict';
// 073 · Whom you mean. One place decides the target for blade, powers and camera:
//  · tap Strike or a power: the captain turns to the most fitting enemy by himself;
//  · the Lock button: tap = the next threat, hold = let go; the camera then keeps them in view;
//  · slide a finger on a power button: an outline on the ground, and the power goes there.
{
const P=Play,PI=Math.PI,sin=Math.sin,cos=Math.cos,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const F=P.focus={lock:null,manual:null,back:0,frame:null};
const REACH=52,LOSE=64;
const seen=f=>f&&f.hp>0&&!f.hidden&&f.state!=='under'&&P.foes.includes(f);
const angle=(m,f)=>Math.atan2(f.x-m.x,m.z-f.z);// 0 = the way the eye looks at yaw 0
const armed=()=>P.on&&(P.land()||P.cave)&&!P.ship?.aboard&&!P.ride&&!P.busy?.()&&!eyes;
const winding=f=>f.state==='wind'||f.state==='dash';
// How pressing somebody is. Small is urgent: near, in view, about to strike, or shooting from far away.
const weight=(f,m,front=yaw)=>P.far(f.x,f.z)-(f.size||1)+Math.abs(P.turn(front,angle(m,f)))*7-(winding(f)?10:0)-((f.attack||f.ai)==='shoot'?12:0)-(f.boss?8:0)+(f.fear>0?30:0);
F.threats=(range=REACH)=>{const m=P.me();return P.foes.filter(f=>seen(f)&&!f.asleep&&P.far(f.x,f.z)<range).sort((a,b)=>weight(a,m)-weight(b,m))};
let round=[];
F.next=()=>{
 const all=F.threats();if(!all.length){F.lock=null;P.ui.note('Nobody near enough to lock on to.',900);return null}
 round=round.filter(f=>all.includes(f));let f=all.find(q=>q!==F.lock&&!round.includes(q));
 if(!f){round=[];f=all.find(q=>q!==F.lock)||all[0]}
 round.push(f);F.lock=f;lost=0;P.sound('tap');return f
};
F.release=()=>{if(F.lock)P.sound('tap');F.lock=null;round=[]};
// For a power: the locked one, else somebody the eye can see, else nobody.
F.pick=(range=REACH)=>{
 if(seen(F.lock)&&P.far(F.lock.x,F.lock.z)<range+8)return F.lock;
 const m=P.me();return F.threats(range).find(f=>P.far(f.x,f.z)<13||Math.abs(P.turn(yaw,angle(m,f)))<1.15)||null
};
// Where somebody will be when a thing of this speed gets there. Every power that throws something aims with this.
// Constant-velocity interception, with a bounded time budget supplied by
// each projectile. A target faster than a shot may have no valid solution;
// keep a finite best-effort lead, never enlarge range or reverse a projectile.
F.lead=(f,speed,wait=0,from=P.me(),horizon=1)=>{
 const same={x:f.x,z:f.z},vx=Number.isFinite(f.pathX)?f.pathX:0,vz=Number.isFinite(f.pathZ)?f.pathZ:0;
 if(!(speed>0)||!Number.isFinite(speed)||f.lowstarFloat||f.frozen>0||Math.hypot(vx,vz)<.05||Math.hypot(vx,vz)>60)return same;
 horizon=clamp(Number.isFinite(horizon)?horizon:1,0,3);
 wait=clamp(Number.isFinite(wait)?wait:0,0,horizon);
 const rx=f.x-from.x+vx*wait,rz=f.z-from.z+vz*wait;
 const a=vx*vx+vz*vz-speed*speed,b=2*(rx*vx+rz*vz),c=rx*rx+rz*rz;
 let travel=Infinity;
 if(c<1e-10)travel=0;
 else if(Math.abs(a)<1e-8){if(b<0)travel=-c/b}
 else{
  const disc=b*b-4*a*c;
  if(disc>=0){const q=-.5*(b+Math.sign(b||1)*Math.sqrt(disc));
   for(const t of [q/a,q?c/q:Infinity])if(t>=0&&t<travel)travel=t}
 }
 const t=Math.min(horizon,wait+travel);
 return {x:f.x+vx*t,z:f.z+vz*t}
};
F.leadAngle=(f,speed,wait=0,from=P.me(),horizon=1)=>{const q=F.lead(f,speed,wait,from,horizon);return Math.atan2(q.x-from.x,from.z-q.z)};
// The limited bend follows the predicted intercept rather than the trailing
// position. Other callers may retain the old current-position steering.
F.chase=(b,dt,turn=1.6,speed=0,horizon=1)=>{const f=b.f;if(!seen(f))return;const q=speed?F.lead(f,speed,0,b,horizon):f,d=P.turn(b.a,Math.atan2(q.x-b.x,b.z-q.z));if(Math.abs(d)<1.2)b.a+=clamp(d,-turn*dt,turn*dt)};
const paths=dt=>{if(dt>0)for(const f of P.foes){if(f.pathAt!==undefined){const k=Math.min(1,dt*9),x=(f.x-f.wasX)/dt,z=(f.z-f.wasZ)/dt,v=Math.hypot(x,z),still=f.lowstarFloat||f.frozen>0||v>60;f.pathX+=((still?0:x)-f.pathX)*k;f.pathZ+=((still?0:z)-f.pathZ)*k}else f.pathX=f.pathZ=0;f.pathAt=1;f.wasX=f.x;f.wasZ=f.z;
  // Whatever froze, glued or caged somebody: when its time is over he is free, also if that power is gone by then.
  const till=Math.max(f.heldTill||0,f.iceTill||0,f.clayTill||0,f.mothTill||0,f.stuckTill||0);if(f.lowstarFloat&&till&&P.time>till+.6){f.lowstarFloat=false;f.lowstarLift=0;f.sunk=0;f.heldTill=f.iceTill=f.clayTill=f.mothTill=f.stuckTill=0}}};
// ---- What each power draws on the ground: [shape, reach, width]. 'self' = it happens round the captain, nothing to aim.
const line=(r,w=3)=>['line',r,w],cone=(r,w=.5)=>['cone',r,w],spot=(r,w)=>['spot',r,w],self=['self',0,0];
const shapes={
 copperflash:[[line(34),line(40,5)],[line(52),spot(52,11)]],emberwake:[[line(48),spot(52,8)],[self,self]],
 rimeward:[[cone(32),self],[line(48),line(40,4)]],driftgrain:[[line(46),line(36,6)],[line(34,4),self]],
 daylace:[[line(47),line(34,4)],[line(26),spot(33,7.5)]],chokewisp:[[spot(30,8.5),self],[line(34),self]],
 kilnclay:[[line(22,4),cone(25,.5)],[line(32),self]],mossmoth:[[cone(20,.6),self],[line(34),self]],
 crowncarapace:[[self,line(34,5)],[line(32),self]],tackskin:[[line(29),line(22)],[line(46),line(60)]],
 rivetheart:[[line(18,4),self],[line(32),self]],knockseed:[[line(24),line(24,6)],[line(16,5),self]],bulwarkhand:[[line(30,5),line(24,8)],[line(18),line(30)]],
 lowstar:[[line(30),line(30,6)],[line(30),self]],duskpool:[[line(32),line(26,8)],[line(30),self]],eightwake:[[line(28),cone(16,.8)],[cone(17,.8),self]],
 highreach:[[line(16,4),self],[self,line(24)]],lanternstag:[[line(16,5),self],[cone(46,.4),self]],cloudkeel:[[self,self],[cone(26,.5),self]],crownback:[[self,self],[self,self]]
};
F.shape=(id,slot,big)=>shapes[id]?.[slot]?.[big?1:0]||(slot>1?self:line(28));
// ---- A finger on a power button. dx,dy = how far it slid, in the game's own directions.
const START=16,FULL=74;
let hold=null;
F.press=(id,slot,x,y)=>{hold={id,slot,x,y,quick:null,t:performance.now()};F.manual=null};
F.slide=(x,y,held)=>{
 if(!hold)return false;const dx=x-hold.x,dy=y-hold.y,l=Math.hypot(dx,dy);
 if(!F.manual&&l<START)return false;
 if(hold.quick===null)hold.quick=held<.42;// slid at once: the quick one, aimed. Held first, then slid: the strong one.
 // Back on the button: you changed your mind, nothing goes off and nothing is spent.
 if(l<START*.8){F.manual=null;hold.off=true;return hold.quick}
 hold.off=false;
 const s=F.shape(hold.id,hold.slot,!hold.quick);if(s===self){F.manual=null;return false}
 F.manual={turn:Math.atan2(dx,-dy),far:clamp((l-START)/(FULL-START),.12,1),shape:s};return hold.quick
};
F.lift=()=>{hold=null;F.manual=null};
F.quick=()=>hold?.quick===true;F.off=()=>!!hold?.off;
// Where the stick points from while somebody is locked: straight at them, so that sideways is a circle round them.
F.facing=()=>{const m=P.me(),f=F.lock;return f&&P.far(f.x,f.z)>2?angle(m,f):yaw};
F.bearing=()=>F.casting?F.casting.angle:yaw+(F.manual?.turn||0);
F.point=()=>{const g=F.manual;if(!g||g.shape[0]!=='spot')return null;const m=P.me(),a=F.bearing(),d=Math.max(5,g.far*g.shape[1]);return {x:m.x+sin(a)*d,z:m.z-cos(a)*d}};
// Every power reads the way it goes from the eye. So for the one moment of the cast the eye looks where you mean.
F.aimed=(id,slot,big,cast)=>{
 const s=F.shape(id,slot,big),m=P.me(),f=F.manual||s===self||eyes?null:F.pick(s[1]+4);
 if(!F.manual&&!f)return cast();
 const old=yaw,a=F.manual?F.bearing():angle(m,f),roll=P.rollInput,input=roll?.(),was=F.manual;
 F.casting={id,slot,target:f,manual:!!was,angle:a};
 if(input)P.rollInput=()=>was?[sin(a),-cos(a)]:input;
 yaw=a;let ok=false;
 try{ok=cast()}finally{yaw=old;if(roll)P.rollInput=roll;F.casting=null}
 if(ok&&!P.air?.on){dir=a-PI/2;P.facing=Math.max(P.facing||0,P.time+.45)}
 else if(ok&&P.air.on&&!(P.air.burst>0)&&(f||was)){dir=a-PI/2;P.air.look=P.time+.4;P.facing=Math.max(P.facing||0,P.time+.4)}
 return ok
};
// ---- The camera. All tuneable shot numbers in one table; no teleport, FOV snap or input changes.
const camera=F.cameraRules=Object.freeze({
 parry:Object.freeze({seconds:.9,back:.54,shoulder:.24,rate:3.3,maxYaw:2.25,dead:.07,priority:2}),
 finish:Object.freeze({seconds:1.05,back:.72,shoulder:.24,rate:2.8,maxYaw:1.85,dead:.08,priority:3}),
 combo:Object.freeze({seconds:.8,back:.48,shoulder:.24,rate:2.6,maxYaw:1.8,dead:.08,priority:1}),
 lock:Object.freeze({back:.35,shoulder:.24,rate:5,maxYaw:3.4,dead:.03}),
 motion:Object.freeze({quiet:1.1,pullRate:3.2,returnRate:1.3,nearRange:24,nearAngle:.75,nearBack:.35,maxBack:1,eventRange:36})
});
let quiet=0,button=null,downAt=0,finger=null,let_=false,lost=0;
const still=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)');
const relaxed=()=>still?.matches||P.combatOptions?.calm;
F.moment=(f,event='combo')=>{
 // Older callers pass the original duration: .9 = parry, .8 = third cut.
 const name=event===.9?'parry':event===.8?'combo':typeof event==='string'?event:'combo',r=camera[name];
 if(!f||!r?.seconds||relaxed()||!armed()||drag||pinch||quiet||P.air?.on||F.manual||!Number.isFinite(f.x)||!Number.isFinite(f.z)||P.far(f.x,f.z)>camera.motion.eventRange)return false;
 if(F.frame&&P.time<F.frame.till&&camera[F.frame.name].priority>=r.priority)return false;
 // Always the same side: the opponent stands just right of the captain in the picture, whoever he is.
 F.frame={f,name,x:f.x,z:f.z,side:-1,till:P.time+r.seconds};return true
};
const eye=dt=>{
 const o=camera.motion;
 if(relaxed()){F.back=0;F.frame=null;quiet=0;return}
 if(drag||pinch){quiet=o.quiet;F.frame=null}else quiet=Math.max(0,quiet-dt);
 if(!armed()||P.air?.on||F.manual||F.frame&&P.time>=F.frame.till)F.frame=null;
 const m=P.me();let back=0,want=null,r=camera.lock;
 if(F.lock){back=r.back;
  const d=P.far(F.lock.x,F.lock.z);if(d>3){
   const a=angle(m,F.lock);want=a-Math.min(r.shoulder,3.4/d)}
 }
 if(F.frame){
  const s=F.frame,q=camera[s.name];
  if(seen(s.f)){s.x=s.f.x;s.z=s.f.z}
  if(P.far(s.x,s.z)>o.eventRange||s.name!=='finish'&&!seen(s.f))F.frame=null;
  else{
   back=Math.max(back,q.back);
   // A different explicit lock wins the direction. The finishing point remains
   // a coordinate even when P.wound removes the defeated opponent.
   if(!F.lock||F.lock===s.f){r=q;if(P.far(s.x,s.z)>3)want=angle(m,s)+s.side*q.shoulder}
  }
 }
 let near=0;for(const f of P.foes)if(seen(f)&&!f.asleep&&P.far(f.x,f.z)<o.nearRange&&Math.abs(P.turn(yaw,angle(m,f)))>o.nearAngle)near+=winding(f)?1:.5;
 back=Math.min(o.maxBack,back+near*o.nearBack);if(!armed())back=0;
 F.back+=(back-F.back)*(1-Math.exp(-Math.max(0,dt)*(back>F.back?o.pullRate:o.returnRate)));
 if(want!==null&&!quiet&&!P.air?.on&&!F.manual&&armed()){
  const q=P.turn(yaw,want),outside=Math.max(0,Math.abs(q)-r.dead);
  yaw+=Math.sign(q)*Math.min(outside*(1-Math.exp(-r.rate*dt)),r.maxYaw*dt);
 }
};
const icon='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="6.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg><span>Lock</span>';
const begin=P.begin;P.begin=()=>{begin();if(!P.on||button)return;
 button=document.createElement('button');button.id='lock';button.hidden=true;button.innerHTML=icon;button.title='Tap: next enemy. Hold: let go (Tab)';button.setAttribute('aria-label','Lock on: tap for the next enemy, hold to let go');document.body.append(button);
 button.onpointerdown=e=>{e.preventDefault();if(finger!==null)return;finger=e.pointerId;downAt=performance.now();let_=false;button.setPointerCapture(e.pointerId)};
 const up=e=>{if(finger!==e.pointerId)return;finger=null;if(!let_&&e.type==='pointerup')F.next()};
 button.onpointerup=button.onpointercancel=button.onlostpointercapture=up;
 button.onclick=e=>{if(!e.detail&&!e.pointerType)F.next()};
 addEventListener('keydown',e=>{if(P.combatOptions?.lock===false||e.key!=='Tab'||e.repeat||!armed()||!F.threats().length&&!F.lock)return;e.preventDefault();if(e.shiftKey)F.release();else F.next()})
};
P.parts.push({combat:true,tick(dt){
 paths(dt);
 if(finger!==null&&!let_&&performance.now()-downAt>=380){let_=true;F.release()}
 if(F.lock){
  const f=F.lock;
  if(!armed()||P.far(f.x,f.z)>LOSE||!P.foes.includes(f)&&!(f.hp<=0)){F.lock=null}
  else if(f.hp<=0||!P.foes.includes(f)){F.lock=F.threats(30)[0]||null;round=F.lock?[F.lock]:[]}
  else if(!seen(f)){lost+=dt;if(lost>2.5)F.lock=null}else lost=0
 }
 eye(dt);
 if(button){button.hidden=P.combatOptions?.lock===false||!armed()||!F.lock&&!F.threats().length;button.classList.toggle('on',!!F.lock)}
},draw(l){
 const f=F.lock,m=P.me();
 if(seen(f))l.push({id:'focus-lock',kind:'sp-lock',x:f.x,z:f.z,y:Math.max(0,P.ground(f.x,f.z)),size:1.5+(f.size||1),tint:'#ffd257'});
 const g=F.manual;if(!g)return;const a=F.bearing(),[k,r,w]=g.shape,at=Math.max(0,P.ground(m.x,m.z));
 if(k==='spot'){const p=F.point();l.push({id:'focus-range',kind:'sp-aim',shape:'ring',x:m.x,z:m.z,y:at,reach:r,width:.35,way:0,tint:'#bfeaff'},{id:'focus-spot',kind:'sp-aim',shape:'spot',x:p.x,z:p.z,y:Math.max(0,P.ground(p.x,p.z)),reach:w,width:w,way:0,tint:'#ffe08a'})}
 else l.push({id:'focus-'+k,kind:'sp-aim',shape:k,x:m.x,z:m.z,y:at,reach:r,width:w,way:a,tint:'#ffe08a'})
}});
}
