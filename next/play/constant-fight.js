'use strict';
// 206 · Constant, signed Test Island duel only. No canonical Ordo or crew flags.
(function(g){
const C=Object.freeze({health:[22,32,44],tell:{touch:1,back:1.25,give:.95,floor:1.2},range:{touch:7,back:32,give:9,floor:7},cone:.78,past:5,ageOne:16,ageTwo:40,echoDelay:1});
const cap=x=>Math.min(1,Math.max(0,x)),valid=q=>Number.isFinite(q?.x)&&Number.isFinite(q?.z),dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z),bearing=(a,b)=>Math.atan2(b.x-a.x,b.z-a.z),angle=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a)),front=(a,b,r)=>dist(a,b)<.01||Math.abs(angle(r,bearing(a,b)))<=C.cone;
const eligible=s=>s?.ordoFallen===true&&s.defeated===true&&Number.isFinite(s.petals)&&s.petals>0&&s.petals<=10&&s.age===0&&s.dayEndedGently===true;
function create(x,z,tier=1){tier=Math.max(0,Math.min(2,tier|0));return {home:{x,z},pos:{x,z:z-8},face:0,tier,hp:C.health[tier],max:C.health[tier],stage:'locked',phase:'stand',clock:0,age:0,ageTime:0,petals:10,elapsed:0,rest:1,attack:0,history:[],sample:-1,lastBlow:0,give:0,plan:null,echo:null,ordoFallen:false,defeated:false,dayEndedGently:false}}
function phase(s,p){s.phase=p;s.elapsed=0}
function unlock(s,proof){if(s?.stage!=='locked'||proof!==true)return false;s.stage='duel';s.ordoFallen=true;return true}
function finish(s){if(s.stage!=='duel')return false;s.defeated=true;s.stage=s.petals>0&&s.age===0?'end-day':'ineligible';s.plan=s.echo=null;phase(s,'spent');return true}
function endDay(s,m){if(s?.stage!=='end-day'||!valid(m)||dist(s.home,m)>5)return false;s.dayEndedGently=true;s.stage='complete';return eligible(s)}
function record(s,m,grounded){if(!valid(m)||s.clock-s.sample<.099)return;s.sample=s.clock;s.history.push({x:m.x,z:m.z,t:s.clock,safe:!!grounded});while(s.history.length&&s.history[0].t<s.clock-6)s.history.shift()}
function past(s){const want=s.clock-C.past;let best=null;for(const p of s.history)if(p.safe&&Math.abs(p.t-want)<=.16&&(!best||Math.abs(p.t-want)<Math.abs(best.t-want)))best=p;return best?{x:best.x,z:best.z}:null}
function hurt(s,d,m,{visible=true,smoke=false}={}){
 if(s?.stage!=='duel'||!valid(m)||!Number.isFinite(d)||d<=0)return false;
 s.lastBlow=d;
 // Undo works only while facing a visible attacker and not recovering.
 const active=s.phase==='stand'||s.phase.endsWith('Tell');
 if(s.age===0&&s.petals>0&&active&&visible&&!smoke&&front(s.pos,m,s.face)){
  s.petals--;s.plan=null;phase(s,'undo');if(!s.petals){s.age=1;s.ageTime=0}
  return 'undo';
 }
 s.hp=Math.max(0,s.hp-d);if(!s.hp)finish(s);return 'hit';
}
function perfect(s){if(s?.stage!=='duel'||!s.lastBlow)return false;s.give=s.lastBlow;return true}
function makePlan(s,type,m){const target=type==='back'?past(s):{x:m.x,z:m.z};if(!target)return null;const damage=(type==='give'?s.give:1+s.tier*.25)*(s.age===0?1:s.age===1?1.25:1.6);if(type==='give'){if(!s.give)return null;s.give=0}return {type,origin:{...s.pos},face:bearing(s.pos,target),target,damage}}
function hits(p,m){if(!p||!valid(m))return false;const d=dist(p.origin,m);return p.type==='back'?d<=C.range.back:p.type==='floor'?d<=C.range.floor:d<=C.range[p.type]&&front(p.origin,m,p.face)}
function advance(s,dt,m,{grounded=true,step=()=>false}={}){
 if(!s||s.stage!=='duel'||!valid(m)||!Number.isFinite(dt)||dt<=0)return [];dt=Math.min(.1,dt);s.clock+=dt;s.elapsed+=dt;record(s,m,grounded);
 const out=[];
 if(s.age){s.ageTime+=dt;if(s.age===1&&s.ageTime>=C.ageOne){s.age=2;s.ageTime=0;out.push({kind:'old'})}else if(s.age===2&&s.ageTime>=C.ageTwo){finish(s);return [{kind:'spent'}]}}
 if(s.echo){s.echo.elapsed+=dt;if(s.echo.elapsed+1e-9>=C.echoDelay&&!s.echo.fired){s.echo.fired=true;out.push({kind:'attack',plan:s.echo.plan,echo:true})}if(s.echo.elapsed>=C.echoDelay+.7)s.echo=null}
 if(s.phase==='stand'){
  if(dist(s.pos,m)>6)step(s,m,dt);s.face=bearing(s.pos,m);
  if(s.elapsed>=s.rest){
   let type=s.give?'give':(s.age?['touch','back','floor']:['touch','back'])[s.attack++%(s.age?3:2)];
   let p=makePlan(s,type,m);if(!p)p=makePlan(s,'touch',m);s.plan=p;s.face=p.face;phase(s,p.type+'Tell');out.push({kind:'tell',plan:p})
  }
 }else if(s.phase.endsWith('Tell')&&s.plan&&s.elapsed+1e-9>=C.tell[s.plan.type]){
  const p=s.plan;phase(s,p.type);out.push({kind:'attack',plan:p});
  if(s.age>=1){const e={...p,origin:{x:p.origin.x-3*Math.cos(p.face),z:p.origin.z+3*Math.sin(p.face)}};e.face=bearing(e.origin,e.target);s.echo={plan:e,elapsed:0,fired:false}}
 }else if(s.phase==='undo'&&s.elapsed>=.75||!s.phase.endsWith('Tell')&&s.phase!=='stand'&&s.elapsed>=1.25){s.plan=null;phase(s,'stand');s.rest=[1.35,1.1,.85][s.tier]}
 return out
}
g.pirateConstantBattle=Object.freeze({C,create,unlock,eligible,finish,endDay,record,past,hurt,perfect,makePlan,hits,advance,front});
if(typeof Play==='undefined')return;
const P=Play,H=P.constantFight={on:false};let s=null,self=null,notes={};
const test=()=>P.test&&P.land()?.name==='Test Island'&&!P.ship?.aboard&&!P.cave;
const smoke=(a,b)=>P.save.stray?.id==='chokewisp'&&!!P.strayPlug?.()?.obscures?.(a,b);
const visible=(a,b)=>!P.wallBetween(a,b)&&!smoke(a,b);
const safe=q=>valid(q)&&dist(q,s.home)<=70&&islandAt(q.x,q.z)===P.land()&&!P.wade?.(q.x,q.z)&&vista.free(q.x,q.z)&&!vista.solid(q.x,q.z,1.3)&&(!P.strayFootClear||P.strayFootClear(q.x,q.z))&&dist(q,s.pos)>3.5&&(P.bodies?.()||[]).every(([x,z,r])=>Math.hypot(q.x-x,q.z-z)>r+1.15);
const offer=(label,fn)=>{if(!P.near||P.near.d>-1)P.near={label,d:-1,fn}};
const note=(key,msg)=>{if(!notes[key]){notes[key]=true;P.ui.note(msg,3000)}};
H.state=()=>s;H.foe=()=>self;
H.stop=()=>{if(!H.on)return;H.on=false;P.engineFoe.gone(self);s=self=null;P.ui.bar(null)};
H.start=(x,z,tier=1)=>{if(!test()||![x,z].every(Number.isFinite))return false;H.stop();for(const k of ['haganFight','magnusFight','brackenFight','hollowFight','unlitFight','idrisFight','osricFight','staticFight','plumbFight','fennTest'])P[k]?.stop();P.foes=[];P.shots=[];s=create(x,z,tier);notes={};H.on=true;P.ui.note('When Ordo has fallen, face Constant. Leave her a petal and let the good day end gently.',3500);return true};
function wounded(d){const m=P.me(),result=hurt(s,d,m,{visible:!P.wallBetween(s.pos,m),smoke:smoke(s.pos,m)});if(!result)return false;
 if(result==='undo'){P.sound('counter');P.ui.note(s.petals?'She undid the blow · '+s.petals+' petals remain.':'The last petal falls. Her hair greys.',1800)}else P.sound('hit');return true}
function retain(){if(!s||s.stage!=='duel')return;self||=P.engineFoe({id:'constant-keeper',kind:'constant',boss:'Constant',...s.pos,size:1.7,group:'test',wounded});Object.assign(self,{...s.pos,rot:s.face,state:s.phase.endsWith('Tell')?'wind':'rest',wind:s.phase.endsWith('Tell')?cap(s.elapsed/C.tell[s.plan.type]):0});P.engineFoe.keep(self)}
function attack(p,echo){
 if(!hits(p,P.me())||!visible(p.origin,P.me())||p.type==='back'&&!safe(p.target))return;
 const before=P.dodge?.perfect,source=echo?{...self,...p.origin}:self;
 // Real engine damage/guard/roll. Perfect rolls arm exactly one returned blow.
 const hit=P.hurt(p.damage,'Constant turned the day back.',{from:source});
 if(!before&&P.dodge?.perfect&&!echo&&p.type!=='give'&&perfect(s))P.ui.note('She remembers your last blow. Her next return comes from the front.',2000);
 if(hit&&p.type==='back'&&!P.falling&&P.save.hp>0&&safe(p.target)){
  P.air?.cancel();jumpTime=0;P.rollCancel?.();P.cutlassCancel?.();P.springCancel?.();P.push.x=P.push.z=0;P.moveFeet(p.target.x,p.target.z);walking=false;P.ship?.sync?.();P.ui.flash('#fff1b0',.35);P.ui.note('Five seconds ago.',1400)
 }
}
(P.giants||=[]).push(()=>H.on&&s?.stage==='duel'?self:null);
P.parts.push({combat:true,tick(dt){
 if(!H.on)return;if(!test()||P.falling||dist(s.home,P.me())>85){H.stop();return}if(P.busy())return;
 const m=P.me();if(s.stage==='locked'&&dist(m,s.home)<=5)offer('Test: Ordo has fallen',()=>{if(!unlock(s,true))return false;retain();P.ui.note('Strike behind her, in smoke, or while she recovers. Keep at least one petal.',3000);return true});
 if(s.stage==='duel'){
  retain();P.calm=0;
  for(const e of advance(s,dt,m,{grounded:!P.air?.on&&jumpHeight()<.1&&safe(m),step:(s,m,dt)=>{const d=dist(s.pos,m),v=Math.min(d-5.5,8*dt),x=s.pos.x+(m.x-s.pos.x)*v/d,z=s.pos.z+(m.z-s.pos.z)*v/d;if(dist({x,z},s.home)<45&&islandAt(x,z)===P.land()&&vista.free(x,z)&&!vista.solid(x,z,1.1)&&!P.wallBetween(s.pos,{x,z}))s.pos={x,z}}})){
   if(e.kind==='tell'){P.sound('warn');note(e.plan.type,{touch:'Her hand reaches out. Step behind her or leave the arc.',back:'The golden mark is where you stood five seconds ago. Dodge or get out of sight.',give:'Your last blow comes back at you. Step aside.',floor:'Arrows rise around her hand. Leave the ring or jump.'}[e.plan.type])}
   if(e.kind==='attack')attack(e.plan,e.echo);
   if(e.kind==='old')P.ui.note('Her last age. Forty seconds remain.',3000)
  }
  if(s.stage==='duel')P.ui.bar('Constant · '+s.petals+'/10 petals'+(s.age===2?' · '+Math.ceil(C.ageTwo-s.ageTime)+'s':''),s.hp/s.max)
 }
 if(s.stage!=='duel'){if(self){P.engineFoe.gone(self);self=null;P.ui.bar(null);P.sound('win');P.ui.note(s.stage==='end-day'?'A petal remains. Let the good day end gently.':'Her petals are gone. The good day cannot be kept.',3000)}if(s.stage==='end-day'&&dist(m,s.home)<=5)offer('Let the good day end gently',()=>{if(!endDay(s,P.me()))return false;P.sound('win');P.ui.note('The good day ends gently.',3000);return true})}
},draw(l){
 if(!H.on||!s||!test())return;
 const kind=s.phase,span=kind.endsWith('Tell')?C.tell[s.plan?.type]:kind==='undo'?.75:1.25,t=cap(s.elapsed/(span||1));
 l.push({id:'constant-keeper-view',kind:'constant',...s.pos,rot:s.face,age:s.age,petals:s.petals,cue:{kind,t}});
 if(s.stage==='locked'||s.stage==='end-day')l.push({id:'constant-centre',kind:'mark',...s.home,size:4.5,tint:'#e6c775',fill:.5});
 function cue(p,t,id){if(!p)return;const k=p.type;if(k==='back')l.push({id:id+'past',kind:'mark',...p.target,size:2.5,tint:'#ffe4a0',fill:.65});else if(k==='floor'){l.push({id:id+'floor',kind:'oldarrow',...p.origin,size:1.8,t,rot:p.face});l.push({id:id+'ring',kind:'mark',...p.origin,size:C.range.floor,tint:'#f1d386',fill:.25})}else l.push({id:id+'lane',kind:'lane',...p.origin,rot:p.face,size:C.range[k],width:Math.sin(C.cone)*C.range[k],tint:'#f1d386'})}
 if(s.plan&&kind.endsWith('Tell'))cue(s.plan,t,'constant-');
 if(s.plan&&kind==='floor')cue(s.plan,.7+.3*cap(s.elapsed/.5),'constant-');
 if(s.echo){const e=s.echo,p=e.plan,t=cap(e.elapsed/C.echoDelay);l.push({id:'constant-echo',kind:'constant',...p.origin,rot:p.face,age:s.age,petals:s.petals,echo:true,cue:{kind:e.fired?p.type:p.type+'Tell',t:e.fired?cap((e.elapsed-C.echoDelay)/.7):t}});cue(p,e.fired?1:t,'constant-echo-')}
}});
})(globalThis);
