'use strict';
// First live 027/028 pass. The timeline runs with the voyage, not the renderer.
// Balance and defensive inputs are transient, so older saves load as before.
{
const P=Play, clock=window.pirateCutlassClock?.(), weapons=window.pirateWeapons;
const fallback={cost:[3,3,4,3,24],reach:11,regen:16,guard:1,heavyAt:.30,lock:.77,damage:[1,1.15,1.6,1,2.25],poise:[0,0,1,0,2]};
const guardAt=.175, parryFor=.24, guardTurn=7.0;
const bladeSpace={cutlass:4.4,twins:3.7,greatblade:5.8};
P.weaponOwned=id=>id==='cutlass'||!!weapons&&Object.hasOwn(weapons.profiles,id)&&Array.isArray(P.save.weapons)&&P.save.weapons.includes(id);
P.weaponId=()=>P.weaponOwned(P.save.weapon)?P.save.weapon:'cutlass';
P.weaponProfile=(id=P.weaponId())=>weapons?.profile(id)||fallback;
P.weaponCatalog=()=>weapons?.profiles||{};
P.weaponSafe=()=>!P.roam&&P.land()&&!P.cave&&!P.talking&&!P.fading&&!P.ship?.trip&&!P.ship?.aboard&&!P.ride&&!P.crownback?.form&&!P.dodge&&!jumpTime&&!clock?.active&&!charge&&!guard&&!P.foes.some(f=>!f.hidden&&P.far(f.x,f.z)<50);
P.equipWeapon=id=>{
 if(!P.weaponOwned(id)||!P.weaponSafe())return false;
 P.cutlassCancel?.();P.save.weapon=id;P.keep();return true
};
P.buyWeapon=(id,port)=>{
 const catalog=P.weaponCatalog(),spec=Object.hasOwn(catalog,id)?catalog[id]:null;if(!spec||P.weaponOwned(id)||!port||!P.weaponSafe()||P.save.coins<spec.price)return false;
 P.save.weapons=[...new Set([...(Array.isArray(P.save.weapons)?P.save.weapons:[]),'cutlass',id])];P.coins(-spec.price);P.keep();P.sound('win');return true
};
const activeWeapon=()=>session?.weapon||P.weaponId(),profile=()=>P.weaponProfile(activeWeapon()),costs=()=>profile().cost,heavyAt=()=>profile().heavyAt;
const spend=n=>{
 if(P.cutlassBalance<n)return false;
 P.cutlassBalance-=n;
 P.cutlassBalanceUntil=P.time+1;
 return true
};
P.cutlassSpend=spend;
// An ordinary cut takes a little balance when there is some, and is never refused for want of it. Heavy cuts, guards, rolls and powers are.
const cut=index=>index===4?spend(costs()[4]):(P.cutlassBalance=Math.max(0,P.cutlassBalance-costs()[index]),true);
P.cutlassActive=()=>!!clock?.active;
P.cutlassPastContact=(kind='roll')=>!!clock?.canRecover(kind);
// Whoever cuts at somebody behind him plants his feet for it: he never slides backwards along with the run.
const pace=P.pace;
P.pace=(...a)=>{
 const v=pace(...a);
 if(clock?.active&&(clock.index===4||activeWeapon()==='greatblade')&&clock.phase<profile().lock)return activeWeapon()==='twins'?v*.32:0;
 return clock?.active&&P.time<P.facing&&Math.abs(P.turn(P.attackAngle,Math.PI/2-dir))>1.4?v*.08:v
};
P.cutlassBalance=100;
let guard=null,session=null,charge=null,freeze=0,wanted=null,later=null;
const getLand=()=>P.cave||P.land();
const allowed=()=>!!(getLand()&&!P.busy()&&!atlas&&!book.open&&!P.vault&&!P.ride&&!P.ship?.trip&&(!P.ship?.aboard||!!P.cave?.plan?.boarding));
// What the picture needs to know: how long the blade has been up, which way, and how fresh the last blow or parry on it is (1 to 0).
P.cutlassGuardState=()=>P.cutlassGuard()?{held:guard.blocked?Math.max(.12,guard.held):Math.max(0,guard.held-guardAt),angle:guard.angle,hit:Math.max(0,1-(P.time-(guard.hitAt??-9))/.26),parry:Math.max(0,1-(P.time-(guard.parryAt??-9))/.42)}:null;
P.cutlassGuard=()=>guard&&!guard.tapOnly&&(guard.held>=guardAt||guard.blocked);
P.cutlassCancel=()=>{
 wanted=null;
 if(!clock?.active&&!session&&!guard&&!charge&&!freeze)return;
 clock?.cancel();session=null;guard=null;charge=null;freeze=0;
 P.swing=0;P.wait=0
};
// A thumb can't aim a shield: the guard turns to whoever is about to strike, or else to the nearest.
const faceThreat=(dt=0,instant=false)=>{
 const m=P.me(),urgent=f=>f.state==='wind'||f.state==='dash',valid=f=>f&&f.hp>0&&!f.hidden&&!f.asleep&&!(f.fear>0)&&f.state!=='under'&&P.foes.includes(f)&&P.far(f.x,f.z)<=34;
 let best=valid(guard.target)&&urgent(guard.target)?guard.target:null,most=1e9;
 // Keep the already-winding threat through its blow; don't whip between
 // two windups every frame. A fresh input can aim instantly.
 if(!best)for(const f of P.foes){if(!valid(f))continue;const v=P.far(f.x,f.z)-(urgent(f)?40:0);if(v<most){most=v;best=f}}
 if(best){
  guard.target=best;const a=Math.atan2(best.x-m.x,best.z-m.z);
  guard.angle=instant?a:guard.angle+Math.max(-guardTurn*dt,Math.min(guardTurn*dt,P.turn(guard.angle,a)));
  dir=Math.PI/2-guard.angle
 }
};
P.cutlassGuardDown=()=>{
 // A finger that goes down on Guard in the middle of a roll guards as soon as the roll is over, if it is still down.
 if(clock&&allowed()&&P.dodge&&!guard){later={land:getLand(),t:P.time};return true}
 if(!clock||!allowed()||P.dodge||guard)return false;
 later=null;
 charge=null;wanted=null;clock.clearBuffer();P.clearMotionRequest?.();
 guard={held:0,readyAge:0,land:getLand(),angle:Math.PI/2-dir,tapOnly:!!(jumpTime||clock.active),blocked:false,parried:false,contacts:new WeakMap()};
 if(!guard.tapOnly)faceThreat(0,true);
 return true
};
P.cutlassGuardUp=(cancel=false)=>{
 if(later){const quick=P.time-later.t<guardAt;later=null;if(!cancel&&quick)return !!P.requestMotion?.('roll');if(!guard)return false}
 if(!guard)return false;
 const tap=guard.held<guardAt&&!guard.blocked;
 guard=null;
 if(cancel||!tap)return false;
 if(P.requestMotion?.('roll'))return true;
 if(!P.rollReady()||!spend(P.rollCost?.()??18))return false;
 return P.rollStart()
};
P.cutlassBlock=(damage,source,air)=>{
 if(!guard||guard.tapOnly||!allowed()||air||!source||!Number.isFinite(source.x)||!Number.isFinite(source.z)||!Number.isFinite(damage))return false;
 const m=P.me(),bearing=Math.atan2(source.x-m.x,source.z-m.z);
 const apart=Math.abs(P.turn(guard.angle,bearing));
 if(apart>Math.PI/3)return false;
 // One contact cannot drain Balance repeatedly within a single collision
 // window; distinct attackers still each cost a block. One parry per press.
 if(!source.engine&&P.foes.includes(source)&&P.time-(guard.contacts.get(source)??-Infinity)<.17)return true;
 const parry=!guard.parried&&apart<=Math.PI/5&&guard.readyAge<parryFor&&P.cutlassBalance>=8;
 if(!spend(parry?8:Math.ceil(16*damage*profile().guard))){
  guard=null;P.cutlassBalance=0;P.cutlassBalanceUntil=P.time+1;
  P.ui.note('Guard broken',800);return false
 }
 guard.blocked=true;guard.hitAt=P.time;if(parry)guard.parryAt=P.time;guard.contacts.set(source,P.time);source.dodged=true;
 if(parry){
  guard.parried=true;P.plumbFight?.parried(source);
  source.state='rest';source.wind=0;source.open=Math.max(source.open||0,.68);
  source.t=Math.max(source.t||0,.68);freeze=.044;P.focus?.moment(source,.9)
 }
 P.sound(parry?'counter':'tap');
 vista.stage.burst(m.x,P.ground(m.x,m.z)+3.2,m.z,parry?9:5,'#ffe5a7',6,6,.28);
 return true
};
if(clock){
 // Whom a cut is meant for: the nearest, but rather somebody the captain is already turned to than somebody behind.
 function aim(){
  const m=P.me(),front=dir,lock=P.focus?.lock,air=jumpHeight()>1.2||!!P.airMotion?.();let best=null;
  // A ground lunge cannot cross walls. Prefer an accessible foe, even when a
  // lock or a nearer decoy is on the other side. Air targeting is unchanged.
  const reachable=f=>air||!P.wallBetween(m,f);
  // Somebody you locked on to, if a lunge can reach them; else the nearest.
  if(lock&&lock.hp>0&&!lock.hidden&&lock.state!=='under'&&P.far(lock.x,lock.z)-(lock.size||1)<profile().reach+(air?7:12)&&reachable(lock))return lock;
  for(const f of P.foes){
   if(f.hp<=0||f.state==='under'||f.hidden||f.fear>0)continue;
   const distance=P.far(f.x,f.z)-(f.size||1),off=Math.abs(P.turn(front,Math.atan2(f.z-m.z,f.x-m.x)));
   if(distance>=profile().reach+(air?7:9)||!reachable(f))continue;
   // Who runs away from somebody is not pulled back to them.
   if(walking&&off>1.75&&distance>profile().reach)continue;
   const v=distance+off*(walking?3.2:1.4);
   if(!best||v<best.v)best={f,v}
  }
  return best?.f||null
 }
 P.cutlassAim=aim;
 // Every cut of a combo finds its enemy anew and carries the captain up to them, step by step, until the blade lands.
 function follow(dt){
  const f=session?.target;if(!f||f.hp<=0||f.hidden||session.mode==='rise'||clock.hit)return;
  const m=P.me(),d=P.far(f.x,f.z),gap=d-(f.size||1)-(bladeSpace[activeWeapon()]??4.4);
  if(!session.air&&P.wallBetween(m,f))return; // do not turn or pull into newly interposed cover
  dir=Math.atan2(f.z-m.z,f.x-m.x);P.attackAngle=Math.PI/2-dir;
  if(!session.air&&gap>0&&d<profile().reach+17+(f.size||1)){
   const budget=Math.min(20,profile().reach+5+(P.focus?.lock===f?2:0));
   let s=Math.min(gap,budget-(session.lunged||0),(clock.index===4?gap>9?64:34:gap>7?104:58)*dt);
   // Another body between you and the target is not a tunnel. Use the
   // same short ground sweeps as the roll; allow a touching body to retreat.
   while(s>1e-7){
    const step=Math.min(.5,s),a=P.me(),x=a.x+Math.cos(dir)*step,z=a.z+Math.sin(dir)*step;
    if(P.foes.some(o=>o!==f&&o.hp>0&&!o.hidden&&o.state!=='under'&&!P.airy?.has(o.kind)&&
      (x-o.x)**2+(z-o.z)**2<(1.15+(o.k?.man?1.1:Math.min(5,.9+(o.size||1)*1.05)))**2&&
      (x-o.x)**2+(z-o.z)**2<(a.x-o.x)**2+(a.z-o.z)**2-1e-7))break;
    P.shove(x-a.x,z-a.z);const b=P.me(),moved=Math.hypot(b.x-a.x,b.z-a.z);
    session.lunged=(session.lunged||0)+moved;s-=step;if(moved<step*.1)break
   }
  }
 }
 function place(mode,air,audible=true){
  const best=mode==='rise'?null:aim(),m=P.me();
  if(best)dir=Math.atan2(best.z-m.z,best.x-m.x);
  else if(mode!=='rise'&&eyes)dir=yaw-Math.PI/2;
  P.attackAngle=Math.PI/2-dir;
  P.facing=P.time+Math.max(.53,clock.attacks[clock.index].seconds);
  session={land:getLand(),weapon:P.weaponId(),air,rise:mode==='rise',mode,target:best,struck:new Set(),lunged:0};
  if(mode)P.motionMark?.(mode);
  P.swing=Math.max(.001,clock.phase);P.wait=clock.attacks[clock.index].seconds-clock.elapsed;if(audible)P.sound('swing');
 }
 P.cutlassStrike=(rise,heavy=false,resumeAt=0,resumeLunged=0)=>{
  if(!allowed()||P.cutlassGuard())return false;
  if(clock.active){
   if(heavy||!clock.buffer())return false;
   wanted=null;P.clearMotionRequest?.();
   return true
  }
  if(P.wait>0)return false;
  const flight=P.airMotion?.(),air=!!flight||jumpHeight()>1.2;
  const drop=!!(heavy&&flight&&flight.phase>=.5);
  if(heavy&&air&&!drop)return false;
  const index=heavy?4:air?3:0,mode=drop?'drop':flight?'turn':rise?'rise':null;
  if(weapons){
   const attacks=weapons.attacks(P.weaponId()).slice();
   if(drop){
    const landing=Math.max(.07,flight.remaining),seconds=landing+Math.max(.42,attacks[4].seconds*.63);
    attacks[4]={...attacks[4],seconds,impact:landing/seconds};
   }
   if(!clock.configure(attacks,P.weaponId()))return false
  }
  if(!cut(index)||!clock.start(index))return false;
  wanted=null;P.clearMotionRequest?.();
  charge=null;guard=null;
  if(index===0&&resumeAt>0)clock.elapsed=Math.min(resumeAt,clock.attacks[0].seconds*clock.attacks[0].impact-.012);
  place(mode,air,!resumeAt||index!==0);
  if(index===0&&resumeAt>0)session.lunged=resumeLunged;
  return true
 };
 // The cut starts with the finger, not when it lifts. Only a finger that stays down turns the beginning cut into a heavy one.
 // A tap that comes too early is remembered for a moment instead of being lost.
 const tap=()=>{
  if(P.strike()){wanted=null;return true}
  // Remember one press, not a repeating command; retries never renew expiry.
  // An already queued cut cannot become a second, unintended cut.
  if(!clock.queued&&!P.dodge)wanted={until:P.time+clock.bufferSeconds,land:getLand(),weapon:P.weaponId()};
  return false
 };
 P.cutlassPress=()=>{
  if(!allowed()||guard||charge)return false;
  P.clearMotionRequest?.();
  const busy=clock.active||!!(P.dodge||P.wait>0),air=!!P.airMotion?.();
  charge={land:getLand(),held:0,lightOnly:busy,begun:false,done:false};
  if(!air||busy){const c=charge;tap();charge=c;c.done=true;c.begun=!busy&&clock.active&&clock.index===0}
  return true
 };
 P.cutlassProgress=()=>charge&&!charge.lightOnly&&!charge.done?Math.min(1,Math.max(0,(charge.held-.08)/(heavyAt()-.08))):0;
 P.cutlassRelease=(cancel=false)=>{
  const pending=charge;charge=null;
  if(!pending||cancel||!allowed()||getLand()!==pending.land)return false;
  if(pending.done)return true;
  if(pending.held<heavyAt()){
   // A held finger that lifted before the heavy threshold was still a
   // light cut. Resume its already played wind-up, not a second full swing.
   if(pending.resume>0&&!P.dodge&&!P.airMotion?.()&&jumpHeight()<=1.2&&P.cutlassStrike(false,false,pending.resume,pending.lunged))return true;
   return tap()
  }
  if(pending.lightOnly||P.dodge)return false;
  if(P.cutlassBalance<costs()[4]){P.ui.note('Catch your breath for a heavy cut',950);return false}
  return P.cutlassStrike(false,true)
 };
 P.cutlassPose=()=>clock.active&&session?{index:clock.index,elapsed:clock.elapsed,weapon:session.weapon,air:session.air,rise:session.rise,mode:session.mode,
  chainIn:clock.chainIn,chainOut:clock.queued,phase:clock.phase,impact:clock.attacks[clock.index].impact}:P.cutlassProgress()>0?
  {index:4,elapsed:0,weapon:P.weaponId(),charge:P.cutlassProgress(),
   mode:jumpTime?'drop':null,impact:.45,phase:jumpTime ? .05+.15*P.cutlassProgress() : 0}:null;
 // In reach, in front, and nothing solid between: that is a hit, also when the enemy steps in just after the blade.
 const spiritReach=()=>P.keel?.reach?.(clock.index)||0;
 // Normal cuts must contact only the forward half-plane, including at body-contact range.
 // The explicit mid-air turning attack has a wider authored arc; do not turn
 // a close-range fallback or blade edge sample into a second hit behind us.
 const frontContact=(o,f)=>{
  const d=Math.hypot(f.x-o.x,f.z-o.z);if(d<.001)return true;
  return Math.abs(P.turn(P.attackAngle,Math.atan2(f.x-o.x,f.z-o.z)))<=(session.mode==='turn'?2.4:Math.PI/2+1e-6)
 };
 const inReach=(o,f)=>{
  if(!frontContact(o,f))return false;
  const d=Math.hypot(f.x-o.x,f.z-o.z);if(d-(f.size||1)>profile().reach-1+spiritReach())return false;
  if(d>3.4&&Math.abs(P.turn(P.attackAngle,Math.atan2(f.x-o.x,f.z-o.z)))>(session.mode==='turn'?2.4:1.12))return false;
  if(!P.airy.has(f.kind)&&Math.abs(P.ground(f.x,f.z)-P.ground(o.x,o.z))>7)return false;
  if(P.wallBetween(o,f))return false;
  return true
 };
 function late(){
  const casting=session,o=P.me();let any=false;
  for(const f of P.foes.slice()){
   if(f.hidden||f.state==='under'||casting.struck.has(f)||!inReach(o,f))continue;
   casting.struck.add(f);any=P.cutlassWound(f,clock.index,false,casting.weapon)||any;if(session!==casting)return
  }
  if(any)freeze=Math.max(freeze,.03)
 }
 function hit(index,chainIn,chainOut){
  const casting=session;if(!casting)return;
  const origin=P.me(),attack=clock.attacks[index],phase=attack.impact;
  const edges=vista.cutlassSweep?.(index,phase,{air:session.air,rise:session.rise,mode:session.mode,impact:attack.impact,weapon:session.weapon,chainIn,chainOut});
  let struck=false;
  for(const target of P.foes.slice()){
   if(target.hidden||target.state==='under'||P.far(target.x,target.z)>profile().reach+(target.size||1)+spiritReach())continue;
   if(casting.struck.has(target)||!frontContact(origin,target)||!inReach(origin,target)&&!(edges?.length&&vista.cutlassReaches(origin,target,edges)))continue;
   casting.struck.add(target);struck=P.cutlassWound(target,index,false,session.weapon)||struck;
   if(session!==casting)return
  }
  if(struck)freeze=index===4?.074:index===2?.056:.036;
  for(const part of P.parts)if(P.on||part.combat)part.struck?.(origin,P.attackAngle)
 }
 P.cutlassAdvance=dt=>{
  if(later&&!P.dodge){const q=later;later=null;if(allowed()&&getLand()===q.land&&P.cutlassGuardDown()&&P.time-q.t>guardAt)guard.held=guardAt}
  if(!allowed()){later=null;P.cutlassCancel();return}
  if(charge){
   if(getLand()!==charge.land||(!charge.lightOnly&&P.dodge))charge=null;
   else{
    charge.held+=dt;
    if(charge.begun&&clock.active&&clock.index===0&&!clock.hit&&!clock.queued&&charge.held>=Math.min(.165,clock.attacks[0].seconds*clock.attacks[0].impact-.012)){
     charge.resume=clock.elapsed;charge.lunged=session?.lunged||0;clock.cancel();session=null;P.wait=0;P.swing=0;P.cutlassBalance=Math.min(100,P.cutlassBalance+costs()[0]);charge.begun=charge.done=false
    }
    if(P.cutlassProgress()>0)P.attackAngle=Math.PI/2-dir
   }
  }
  if((session||guard)&&(getLand()!==(session?.land??guard.land)||P.dodge)){P.cutlassCancel();return}
  if(guard){
   const wasReady=!guard.tapOnly;guard.held+=dt;if(wasReady)guard.readyAge+=dt;
   if(guard.tapOnly&&!jumpTime&&guard.held>=guardAt){
    if(clock.canRecover('guard')){
     // The blade has landed. End only the remaining recovery, preserving
     // this held shield input, and never fire the buffered next contact.
     clock.cancel();session=null;charge=null;wanted=null;freeze=0;P.swing=0;P.wait=0;
    }
    if(!clock.active){guard.tapOnly=false;guard.readyAge=0;faceThreat(0,true)}
   }
   if(!guard.tapOnly&&(guard.held>=guardAt||guard.blocked)){faceThreat(dt);P.facing=P.time+.1}
  }
  if(!guard&&(!charge||charge.done&&!charge.begun)&&clock.index!==4)P.cutlassBalance=Math.min(100,P.cutlassBalance+dt*profile().regen*(clock.active?.6:1.25));
  let remaining=dt;
  if(freeze>0){const pause=Math.min(freeze,remaining);freeze-=pause;remaining-=pause;if(remaining<=1e-9)return}
  if(wanted){
   if(P.time>wanted.until||getLand()!==wanted.land||P.weaponId()!==wanted.weapon||guard)wanted=null;
   else if(!P.dodge&&(!charge||charge.done)&&(clock.active||P.wait<=0)){
    if(P.strike())wanted=null
   }
  }
  if(!clock.active){if(session)session=null;return}
  // Split a frame at actual contact and attack boundaries. A 20/30 Hz
  // tick no longer rounds hit-pause up to an extra whole frame, or lunges
  // past the contact sample. A frozen blade consumes only the pause time.
  while(clock.active&&session&&remaining>1e-9){
   const attack=clock.attacks[clock.index],next=clock.hit?attack.seconds:attack.seconds*attack.impact;
   const slice=Math.min(remaining,Math.max(1e-9,next-clock.elapsed));
   follow(slice);remaining-=slice;
   const chainIn=clock.chainIn,chainOut=clock.queued;
   for(const e of clock.advance(slice)){
    if(e.type==='impact')hit(e.index,chainIn,chainOut);
    if(!session)break;
    if(e.type==='start'){cut(e.index);if(e.index===2)P.focus?.moment(session.target,.8);P.sound('swing');P.wait=clock.attacks[e.index].seconds;session.rise=false;session.mode=null;session.air=false;session.struck=new Set();session.target=aim();session.lunged=0;P.facing=P.time+Math.max(.53,clock.attacks[e.index].seconds)}
    if(e.type==='finish'&&!clock.active){P.wait=0;if(session.mode)P.motionMark?.('recover')}
   }
   if(freeze>0){const pause=Math.min(freeze,remaining);freeze-=pause;remaining-=pause}
  }
  if(session&&clock.active&&clock.hit&&clock.phase<clock.attacks[clock.index].impact+.26)late();
  P.swing=clock.active?Math.max(.001,clock.phase):0;
  if(!clock.active&&!session?.echo)session=null
 };
}
}
