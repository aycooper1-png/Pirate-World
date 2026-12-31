'use strict';
// 170 · Sir Magnus Kasparov: a fair duel, Test Island only (AI: Claude; rules by GPT in magnus-duel-rules.mjs).
// He asks your name before anything else. Every attack shows itself first. He leaps over you and always lands
// two steps on and one to the side: stand where he comes down and he stumbles. Nobody dies here.
{
const P=Play,R=()=>globalThis.pirateMagnus,H=P.magnusFight={on:false};
const HALF=30;let s=null,self=null,home=null,ask=0,end=0,spared=false,told={},steps=0,was=null,fallen=0;
const gap=(a,b=P.me())=>Math.hypot(a.x-b.x,a.z-b.z),clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const test=()=>P.test&&P.land()?.name==='Test Island'&&!P.cave&&!P.ship?.aboard;
const say=(k,t,ms=3000)=>{if(!told[k]){told[k]=1;P.ui.note(t,ms)}};
const you=()=>(P.save.name||'').trim()||'Captain';
const clear=(x,z,r=1)=>Math.abs(x-home.x)<=HALF&&Math.abs(z-home.z)<=HALF&&!vista.solid?.(x,z,r)&&!P.wallBetween(s.pos,{x,z});
const dust=(q,n,tint='#e9e2d0')=>vista.stage.burst(q.x,P.ground(q.x,q.z)+.5,q.z,n,tint,6,5,.5);
const drop=()=>{P.engineFoe.gone(self);self=null;P.ui.bar(null)};
H.stop=()=>{if(!H.on)return;H.on=false;drop();s=home=was=null;end=ask=0};
H.start=(x,z)=>{
 if(!test())return false;
 H.stop();P.brackenFight?.stop();P.hollowFight?.stop();P.unlitFight?.stop();P.haganFight?.stop();P.foes=[];P.shots=[];
 home={x,z};s=R().startDuel({x,z:z-9});ask=.001;end=0;spared=false;told={};steps=fallen=0;was={x,z:z-9};H.on=true;
 say('hello','“Sir Magnus Kasparov. May I have your name?”',4200);P.sound('page');return true
};
H.state=()=>s;H.asking=()=>H.on&&ask>0;H.beaten=()=>H.on&&end>0;
H.name=()=>{if(!H.asking())return false;ask=0;s.phase='bow';s.age=0;P.sound('page');P.ui.note('“'+you()+'. I shall remember it. On guard!”',2400);return true};
(P.giants||=[]).push(()=>{
 if(!H.on||!s||s.phase==='done')return null;
 self||=P.engineFoe({id:'sir-magnus',kind:'magnus',boss:'Sir Magnus Kasparov',x:s.pos.x,z:s.pos.z,size:2.4,group:'test',wounded:hit});
 self.x=s.pos.x;self.z=s.pos.z;self.rot=s.face;self.overhead=s.phase==='spring';return self
});
function hit(d,heavy){
 if(!H.on||!s)return false;
 if(ask>0){say('first','He steps aside. “First your name, if you please.”');return false}
 const n=R().woundDuel(s,Math.max(0,d),jumpHeight());if(!n)return false;
 P.sound('hit');P.shake=Math.max(P.shake,.22);vista.stage.burst(s.pos.x,P.ground(s.pos.x,s.pos.z)+4+(s.lift||0),s.pos.z,8,'#dcefff',5,5,.4);
 if(s.phase==='done'){end=.001;s.lift=0;drop();P.sound('win');P.ui.note('Sir Magnus goes down on one knee. “Well fought. I yield.”',3600)}
 return true
}
P.parts.push({combat:true,tick(dt){
 if(!H.on)return;if(!test()||P.falling||gap(home)>105){H.stop();return}if(P.busy())return;
 const m=P.me(),d=gap(s.pos),face=Math.atan2(m.x-s.pos.x,m.z-s.pos.z);
 if(end>0){
  end+=dt;s.face+=P.turn(s.face,face)*(1-Math.exp(-dt*5));
  if(!spared&&d<8&&(!P.near||P.near.d>-1))P.near={label:'Help him up',d:-1,fn:()=>{if(!H.beaten()||spared)return;spared=true;end=20;P.sound('strand');P.ui.note('“You could have ended it, '+you()+', and you did not. Thank you.”',3600)}};
  if(!spared&&end>14){spared=true;end=20}
  if(end>23.2)H.stop();return
 }
 if(ask>0){
  ask+=dt;s.face+=P.turn(s.face,face)*(1-Math.exp(-dt*6));P.giants.forEach(g=>g());if(self){self.state='rest';P.engineFoe.keep(self)}
  if(d<26&&(!P.near||P.near.d>-1))P.near={label:'Say your name',d:-1,fn:()=>H.name()};
  P.ui.bar('Sir Magnus Kasparov',1);return
 }
 if(fallen>0){fallen-=dt;s.age=0;if(fallen>0){finish();return}}
 for(const e of R().advanceDuel(s,dt,{x:m.x,z:m.z,lift:jumpHeight()},clear)){
  if(e.kind==='lunge-tell'){P.sound('warn');say('lunge','He draws back: a lunge. Guard, or step to the side.')}
  else if(e.kind==='spring-tell'){P.sound('warn');say('spring','He crouches: he will leap over you. Watch where he lands.')}
  else if(e.kind==='takeoff'){P.sound('jump');dust(s.pos,12)}
  else if(e.kind==='rapier'){if(P.hurt(e.damage,'Sir Magnus’s rapier.',{from:self})===false)P.sound('clash')}
  else if(e.kind==='land'){P.sound('land');dust(s.pos,14);P.shake=Math.max(P.shake,.18);
   if(gap(s.pos)<3.4){fallen=1.35;const v=s.plan?.direction;if(v){const q={x:s.pos.x+v.x*2.6,z:s.pos.z+v.z*2.6};if(clear(q.x,q.z,1))s.pos=q}say('stood','You stood where he came down. He stumbles!');P.sound('hit')}
  }
 }
 if(!H.on||P.falling){H.stop();return}finish();
 function finish(){
  const go=gap(s.pos,was);steps=s.phase==='measure'&&go>.01?steps+go*1.05:0;was={...s.pos};
  P.giants.forEach(g=>g());if(self){const T=R().DUEL,t=s.phase==='tell'?s.age/T.tell:s.phase==='springTell'?s.age/T.springTell:0;self.state=t?'wind':'rest';self.wind=t;P.engineFoe.keep(self)}
  P.ui.bar('Sir Magnus Kasparov'+(fallen>0||s.phase==='recover'?' · open':''),s.hp/R().DUEL.health)
 }
},draw(l){
 if(!H.on||!s||!test())return;const T=R().DUEL,m=P.me();let cue={kind:'ready'},whole=1;
 if(end>0){cue=spared?(end<21.6?{kind:'bow',t:clamp((end-20)*1.6,0,1)}:{kind:'ready'}):{kind:'kneel',t:clamp(end*1.8,0,1)};if(end>22.2)whole=clamp(23.2-end,.001,1)}
 else if(ask>0)cue={kind:'bow',t:ask<1.5?clamp(ask*1.7,0,1):clamp(1-(ask-1.5)*1.6,0,1)};
 else if(fallen>0)cue={kind:'kneel',t:clamp(Math.min(1,fallen*2.2),0,1)};
 else if(s.phase==='bow')cue={kind:'bow',t:Math.sin(clamp(s.age/T.bow,0,1)*Math.PI)};
 else if(s.phase==='tell')cue={kind:'coil',t:clamp(s.age/(T.tell*.7),0,1)};
 else if(s.phase==='lunge')cue={kind:'lunge',t:.12+.36*clamp(s.age/T.lunge,0,1),fast:true};
 else if(s.phase==='springTell')cue={kind:'spring',t:0};
 else if(s.phase==='spring')cue={kind:'spring',t:clamp(s.age/s.plan.time,0,1),fast:true};
 else if(s.phase==='recover')cue=s.plan?.land?(s.age<.28?{kind:'spring',t:1}:{kind:'ready'}):{kind:'lunge',t:.5+.5*clamp(s.age/T.lungeRecover,0,1)};
 else if(steps)cue={kind:'ready',walk:steps};
 l.push({id:'sir-magnus',kind:'magnus',x:s.pos.x,z:s.pos.z,rot:s.face,lift:s.lift||0,size:1,cue,whole});
 if(end||ask)return;
 if(s.phase==='tell'&&s.plan){const v=s.plan.direction;l.push({id:'magnus-lunge',kind:'lane',x:s.pos.x,z:s.pos.z,rot:Math.atan2(v.x,v.z),width:T.lungeWidth,size:T.lungeAdvance+T.rapierReach,tint:'#ffd572'})}
 if((s.phase==='springTell'||s.phase==='spring')&&s.plan){const q=s.plan.land;l.push({id:'magnus-land',kind:'mark',x:q.x,z:q.z,size:2.6,tint:'#bfe4ff',fill:s.phase==='spring'?clamp(s.age/s.plan.time,0,1):.12})}
}});
}
