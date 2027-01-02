'use strict';
// 193 · Test Island rules-only staging with existing generic frost figures.
// No canonical encounter, spear inventory, Hadrak branch, crew or permanent loss.
{
const P=Play,O=pirateOsric,H=P.osricFight={on:false};let s=null,self=null,retainers=[],queue=0,spear=null,told={},lastHp=0;
const gap=(a,b=P.me())=>Math.hypot(a.x-b.x,a.z-b.z),tiers=()=>Object.fromEntries(['listen','hold','press'].map(k=>[k,P.keel.depth(k)])),
 test=()=>P.test&&P.land()?.name==='Test Island'&&!P.cave&&!P.ship?.aboard;
const say=(k,msg)=>{if(!told[k]){told[k]=1;P.ui.note(msg,3300)}};
const burst=(p,tint='#b9e5ff')=>vista.stage.burst(p.x,P.ground(p.x,p.z)+1,p.z,18,tint,8,4,.5);
H.stop=()=>{if(!H.on)return;H.on=false;P.engineFoe.gone(self);P.clearFoes('osric-retinue');self=s=spear=null;retainers=[];P.ui.bar(null)};
H.start=(x,z)=>{if(!test()||![x,z].every(Number.isFinite))return false;H.stop();
 for(const k of ['haganFight','magnusFight','brackenFight','hollowFight','unlitFight','idrisFight'])P[k]?.stop();
 P.foes=[];P.shots=[];s=O.create(x,z);retainers=[];queue=0;spear={...s.pos};told={};lastHp=P.save.hp;H.on=true;
 P.ui.note('Osric Vardane · frozen. Removing the spear wakes the king and his retinue.',3500);return true};
H.state=()=>s;H.retainers=()=>retainers.slice();
function awaken(){if(!H.on||!O.take(s))return false;spear=null;P.sound('crack');P.ui.note('The ice breaks. The spear is a burden as well as a weapon.',3300);return true}
function wound(d){if(!H.on||!O.hit(s,d))return false;P.sound('hit');burst(s.pos);
 if(!s.hp){P.engineFoe.gone(self);self=null;P.ui.note('The king falls. Finish the retinue, then hold his spear at the centre.',3200)}return true}
(P.giants||=[]).push(()=>{if(!H.on||!s||s.hp<=0||s.phase==='frozen')return null;
 self||=P.engineFoe({id:'osric-memory',kind:'ice',boss:'Osric Vardane · test',...s.pos,size:3,group:'test',spiritTiers:{listen:4,hold:4,press:4},wounded:wound});
 self.x=s.pos.x;self.z=s.pos.z;self.state=s.phase==='tell'?'wind':'rest';self.wind=s.phase==='tell'?Math.min(1,s.age/O.S.tell):0;return self});
function nextWave(){
 if(queue>=O.roster.length||retainers.some(f=>f.hp>0))return;
 const count=queue===0?3:4;
 for(let i=0;i<count;i++){const name=O.roster[queue++],a=(i-(count-1)/2)*.63,x=s.home.x+Math.sin(a)*20,z=s.home.z-19+Math.cos(a)*7;
 const f=P.spawn(i===0?'guard':'duelist',x,z,{name,hp:6,group:'osric-retinue',size:1.12,look:{coat:'#5d7c93',hair:'#e8f5fd',skin:'#b9d6e6'}});
 if(f)retainers.push(f);else{queue--;break}}
}
P.parts.push({combat:true,tick(dt){
 if(!H.on)return;if(!test()||P.falling||gap(s.home)>90){H.stop();return}if(P.busy())return;
 const m=P.me(),t=tiers(),hurt=P.save.hp<lastHp;lastHp=P.save.hp;
 if(s.phase==='frozen'){if(gap(s.pos,m)<8&&(!P.near||P.near.d>-1))P.near={label:'Take the frozen spear',d:-1,fn:awaken};return}
 if(s.result){P.ui.bar(null);return}
 for(const f of retainers)if(f.hp<=0)O.retinue(s,f.name);
 nextWave();P.giants.forEach(f=>f());if(self)P.engineFoe.keep(self);
 for(const e of O.advance(s,dt,m,t,{hurt})){
  if(e.kind==='tell'){P.sound('warn');say(e.plan.kind,e.plan.kind==='thrust'?'The spear draws back. Leave the lane.':'Frost gathers beneath you. Leave the circle.')}
  if(e.kind==='thrust'||e.kind==='frost'){P.sound('crack');burst(e);if(e.hit)P.hurt(e.damage,e.kind==='frost'?'The winter breaks underfoot.':'Osric’s winter spear.',{from:self,air:e.kind==='frost'})}
  if(e.kind==='drop'){spear={...m};P.ui.note('The spear slips from your grasp. Set it down to recover.',2500)}
  if(e.kind==='restored'){P.sound('win');P.ui.note('The man returns. Test complete; no recruitment.',3600)}
  if(e.kind==='failed'){P.sound('fall');P.ui.note('You could not hold the spear. This test is lost.',3600)}
 }
 if(!H.on||P.falling){H.stop();return}
 if(s.burden>=35)say('burden','The ancient spirits are taking your humanity. Put the spear down.');
 if(s.burden>=70)say('burden2','Your crew’s voices fade. Let go before the spear takes everything.');
 if(!s.result){const title=s.phase==='hold'?'Hold the spear · '+Math.ceil(O.S.holdTime-s.hold)+'s':s.phase==='fallen'?'Retinue '+s.defeated.length+'/15':'Osric Vardane · '+Math.round(s.burden)+'% burden';
 P.ui.bar(title,s.phase==='hold'?s.hold/O.S.holdTime:s.phase==='fallen'?s.defeated.length/15:s.hp/O.S.health)}
 const offer=(label,fn)=>{if(!P.near||P.near.d>-1)P.near={d:-1,label,fn}};
 if(s.result)return;
 if(!s.carried&&spear&&s.burden<80&&gap(spear,m)<5)offer('Lift the spear again',()=>{if(!H.on||!O.recoverSpear(s))return false;spear=null;return true});
 else if(s.phase==='fallen'&&s.defeated.length===15&&s.carried&&gap(s.home,m)<=6)offer('Hold the spear in his place',()=>{if(!H.on||!O.beginHold(s,P.me()))return false;P.ui.note('Hold this ground. All three sides of Spirit need tier four.',3200);return true});
 else if(s.carried&&s.burden>=30&&s.phase!=='hold')offer('Put the spear down',()=>{if(!H.on||!O.drop(s))return false;spear={...P.me()};return true});
 else if(s.carried&&s.phase==='recover'&&s.hp>0&&gap(s.pos,m)<25&&!P.wallBetween(m,s.pos)&&s.throwRest<=0)offer('Throw the borrowed spear',()=>{if(!H.on||!O.toss(s,tiers()))return false;burst(s.pos);wound(5);return true});
},draw(l){
 if(!H.on||!s||!test())return;
 // The king himself: still on his throne until you take the spear, a man again once you have held it for him.
 const cold=s.phase==='frozen',k=s.plan?.kind,m=P.me();
 const cue=cold?{kind:'throne'}:s.phase==='restored'?{kind:'man'}:s.hp<=0?{kind:'kneel'}:s.phase==='tell'?{kind:k+'Tell',t:s.age/O.S.tell}:s.phase==='recover'&&s.age<.5?{kind:k}:{kind:'ready'};
 l.push({id:'osric-king',kind:'osric',...s.pos,rot:cold?0:k==='thrust'&&(s.phase==='tell'||s.phase==='recover')?Math.atan2(s.plan.ux,s.plan.uz):Math.atan2(m.x-s.pos.x,m.z-s.pos.z),cue});
 l.push({id:'osric-throne',kind:'osricthrone',x:s.home.x,z:s.home.z-12-(cold?0:5.5),rot:0});
 if(cold)l.push({id:'osric-spear',kind:'winterspear',x:s.pos.x-2.75,z:s.pos.z+1.95,tilt:.05,rot:0});
 else if(spear)l.push({id:'osric-spear',kind:'winterspear',...spear,tilt:.16,rot:0});
 else if(s.carried){const a=Math.PI/2-dir+1.15;l.push({id:'osric-spear',kind:'winterspear',x:m.x-Math.sin(a)*1.35,z:m.z-Math.cos(a)*1.35,rot:Math.PI/2-dir,lean:.22,lift:P.air?.on?0:undefined})}
 if(s.phase==='frozen')for(let i=0;i<15;i++){const side=i%2?1:-1,n=(i>>1),row=n%2;l.push({id:'osric-frozen'+i,kind:'courtier',role:i===0?'captain':i===1?'standard':i===2?'cupbearer':'rider',x:s.pos.x+side*(7+n*2.9),z:s.pos.z-1-row*4+n*.9,rot:-side*(.12+n*.05)})}
 if(spear)l.push({id:'osric-spear-mark',kind:'mark',...spear,size:3.5,tint:'#84ddff',fill:.7});
 if(s.phase==='tell'&&s.plan){const q=s.plan;
  if(q.kind==='frost')l.push({id:'osric-tell',kind:'mark',x:q.x,z:q.z,size:O.S.frostRadius,tint:'#7ddcff',fill:s.age/O.S.tell});
  else l.push({id:'osric-tell',kind:'lane',x:q.x,z:q.z,rot:Math.atan2(q.ux,q.uz),size:O.S.reach,width:O.S.width,tint:'#9de6ff'})}
 if(s.phase==='fallen'||s.phase==='hold')l.push({id:'osric-hold-place',kind:'mark',...s.home,size:6,tint:'#d7f2ff',fill:s.phase==='hold'?s.hold/O.S.holdTime:.2});
}});
}
