'use strict';
// First live 027/028 pass. The timeline runs with the voyage, not the renderer.
// Balance and defensive inputs are transient, so older saves load as before.
{
const P=Play, clock=window.pirateCutlassClock?.(), weapons=window.pirateWeapons;
const fallback={cost:[5,6,8,6,24],reach:11,regen:16,guard:1,heavyAt:.30,lock:.77,damage:[1,1.15,1.6,1,2.25],poise:[0,0,1,0,2]};
const guardAt=.175, parryFor=.145;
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
P.cutlassActive=()=>!!clock?.active;
P.cutlassPastContact=()=>!!(clock?.active&&clock.hit&&clock.phase>=clock.attacks[clock.index].impact+.07);
// Whoever cuts at somebody behind him plants his feet for it: he never slides backwards along with the run.
const pace=P.pace;
P.pace=(...a)=>{
 const v=pace(...a);
 if(clock?.active&&(clock.index===4||activeWeapon()==='greatblade')&&clock.phase<profile().lock)return activeWeapon()==='twins'?v*.32:0;
 return clock?.active&&P.time<P.facing&&Math.abs(P.turn(P.attackAngle,Math.PI/2-dir))>1.4?v*.08:v
};
P.cutlassBalance=100;
let guard=null,session=null,charge=null,freeze=0;
const getLand=()=>P.cave||P.land();
const allowed=()=>!!(getLand()&&!P.busy()&&!atlas&&!book.open&&!P.vault&&!P.ride&&!P.ship?.trip&&(!P.ship?.aboard||!!P.cave?.plan?.boarding));
P.cutlassGuard=()=>guard&&!guard.tapOnly&&guard.held>=guardAt;
P.cutlassCancel=()=>{
 if(!clock?.active&&!session&&!guard&&!charge&&!freeze)return;
 clock?.cancel();session=null;guard=null;charge=null;freeze=0;
 P.swing=0;P.wait=0
};
P.cutlassGuardDown=()=>{
 if(!clock||!allowed()||P.dodge||guard)return false;
 charge=null;
 guard={held:0,land:getLand(),angle:Math.PI/2-dir,tapOnly:!!(jumpTime||clock.active)};
 return true
};
P.cutlassGuardUp=(cancel=false)=>{
 if(!guard)return false;
 const tap=guard.held<guardAt;
 guard=null;
 if(cancel||!tap)return false;
 if(P.requestMotion?.('roll'))return true;
 if(!P.rollReady()||!spend(P.rollCost?.()??18))return false;
 return P.rollStart()
};
P.cutlassBlock=(damage,source,air)=>{
 if(!P.cutlassGuard()||!allowed()||air||!source||!Number.isFinite(damage))return false;
 const m=P.me(),bearing=Math.atan2(source.x-m.x,source.z-m.z);
 const apart=Math.abs(P.turn(guard.angle,bearing));
 if(apart>Math.PI/3)return false;
 const parry=apart<=Math.PI/5&&guard.held<guardAt+parryFor&&P.cutlassBalance>=8;
 if(!spend(parry?8:Math.ceil(16*damage*profile().guard))){
  guard=null;P.cutlassBalance=0;P.cutlassBalanceUntil=P.time+1;
  P.ui.note('Guard broken',800);return false
 }
 source.dodged=true;
 if(parry){
  source.state='rest';source.wind=0;source.open=Math.max(source.open||0,.68);
  source.t=Math.max(source.t||0,.68);freeze=.044
 }
 P.sound(parry?'counter':'tap');
 vista.stage.burst(m.x,P.ground(m.x,m.z)+3.2,m.z,parry?9:5,'#ffe5a7',6,6,.28);
 return true
};
if(clock){
 function place(mode,air){
  const m=P.me();
  let best,nearest=profile().reach+4;
  for(const f of P.foes){
   const distance=P.far(f.x,f.z)-(f.size||1);
   if(f.state!=='under'&&!f.hidden&&distance<nearest){best=f;nearest=distance}
  }
  if(mode!=='rise'&&best){
   dir=Math.atan2(best.z-m.z,best.x-m.x);
   if(!air&&activeWeapon()!=='greatblade'&&clock.index!==4&&nearest>4.2&&nearest<12)P.shove(Math.cos(dir)*Math.min(3,nearest-4),Math.sin(dir)*Math.min(3,nearest-4))
  }else if(mode!=='rise'&&eyes)dir=yaw-Math.PI/2;
  P.attackAngle=Math.PI/2-dir;
  P.facing=P.time+Math.max(.53,clock.attacks[clock.index].seconds);
  session={land:getLand(),weapon:P.weaponId(),air,rise:mode==='rise',mode,echo:null};
  if(mode)P.motionMark?.(mode);
  P.swing=.001;P.wait=clock.attacks[clock.index].seconds;P.sound('swing');
 }
 P.cutlassStrike=(rise,heavy=false)=>{
  if(!allowed()||P.cutlassGuard())return false;
  if(clock.active){
   if(heavy||!clock.buffer())return false;
   P.clearMotionRequest?.();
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
   if(!clock.configure(attacks))return false
  }
  if(!spend(costs()[index])||!clock.start(index))return false;
  P.clearMotionRequest?.();
  charge=null;guard=null;place(mode,air);
  return true
 };
 P.cutlassPress=()=>{
  if(!allowed()||guard||charge)return false;
  P.clearMotionRequest?.();
  charge={land:getLand(),held:0,lightOnly:clock.active||!!(P.dodge||P.wait>0)};
  return true
 };
 P.cutlassProgress=()=>charge&&!charge.lightOnly?Math.min(1,Math.max(0,(charge.held-.08)/(heavyAt()-.08))):0;
 P.cutlassRelease=(cancel=false)=>{
  const pending=charge;charge=null;
  if(!pending||cancel||!allowed()||getLand()!==pending.land)return false;
  if(pending.held<heavyAt())return P.strike();
  if(pending.lightOnly||P.dodge)return false;
  if(P.cutlassBalance<costs()[4]){P.ui.note('Catch your breath for a heavy cut',950);return false}
  return P.cutlassStrike(false,true)
 };
 P.cutlassPose=()=>clock.active&&session?{index:clock.index,elapsed:clock.elapsed,weapon:session.weapon,air:session.air,rise:session.rise,mode:session.mode,
  chainIn:clock.chainIn,chainOut:clock.queued,phase:clock.phase,impact:clock.attacks[clock.index].impact}:P.cutlassProgress()>0?
  {index:4,elapsed:0,weapon:P.weaponId(),charge:P.cutlassProgress(),
   mode:jumpTime?'drop':null,impact:.45,phase:jumpTime ? .05+.15*P.cutlassProgress() : 0}:null;
 function hit(index,chainIn,chainOut,echo=false){
  const casting=session;if(!casting)return;
  const origin=P.me(),attack=clock.attacks[index],phase=attack.impact;
  const edges=vista.cutlassSweep?.(index,phase,{air:session.air,rise:session.rise,mode:session.mode,impact:attack.impact,weapon:session.weapon,chainIn,chainOut});
  if(!edges?.length)return;
  if(echo)vista.stage.bladeEcho?.(edges);
  let struck=false;
  for(const target of P.foes.slice()){
   if(target.hidden||target.state==='under'||P.far(target.x,target.z)>profile().reach+(target.size||1))continue;
   if(!vista.cutlassReaches(origin,target,edges))continue;
   struck=P.cutlassWound(target,index,echo,session.weapon)||struck;
   if(session!==casting)return
  }
  if(!echo){
   if(struck)freeze=index===4?.074:index===2?.056:.039;
   if(P.worn('echo'))session.echo={index,chainIn,chainOut,time:P.time+.20}
  }
  for(const part of P.parts)if(P.on||part.combat)part.struck?.(origin,P.attackAngle)
 }
 P.cutlassAdvance=dt=>{
  if(!allowed()){P.cutlassCancel();return}
  if(charge){
   if(getLand()!==charge.land||(!charge.lightOnly&&P.dodge))charge=null;
   else{
    charge.held+=dt;
    if(P.cutlassProgress()>0)P.attackAngle=Math.PI/2-dir
   }
  }
  if((session||guard)&&(getLand()!==(session?.land??guard.land)||P.dodge)){P.cutlassCancel();return}
  if(guard){
   guard.held+=dt;
   if(guard.tapOnly&&!jumpTime&&!clock.active&&guard.held>=guardAt)guard.tapOnly=false;
   if(!guard.tapOnly&&guard.held>=guardAt)P.facing=P.time+.1
  }
  if(!clock.active&&!guard&&!charge)P.cutlassBalance=Math.min(100,P.cutlassBalance+dt*profile().regen);
  if(freeze>0){freeze=Math.max(0,freeze-dt);return}
  if(session?.echo&&P.time>=session.echo.time){
   const e=session.echo;session.echo=null;hit(e.index,e.chainIn,e.chainOut,true)
  }
  if(!clock.active){if(session&&!session.echo)session=null;return}
  if(clock.queued&&P.cutlassBalance<costs()[clock.index+1])clock.queued=false;
  const chainIn=clock.chainIn,chainOut=clock.queued;
  for(const e of clock.advance(dt)){
   if(e.type==='impact')hit(e.index,chainIn,chainOut);
   if(!session)break;
   if(e.type==='start'){spend(costs()[e.index]);P.sound('swing');P.wait=clock.attacks[e.index].seconds;session.rise=false;session.mode=null;session.air=false;P.facing=P.time+Math.max(.53,clock.attacks[e.index].seconds)}
   if(e.type==='finish'&&!clock.active){P.wait=0;if(session.mode)P.motionMark?.('recover')}
  }
  P.swing=clock.active?Math.max(.001,clock.phase):0;
  if(!clock.active&&!session?.echo)session=null
 };
}
}
