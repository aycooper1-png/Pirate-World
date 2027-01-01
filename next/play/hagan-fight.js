'use strict';
// 134 · Hagan Spitt: Test Island only. No recruitment, story, persistent combat state.
// The ground hazard starts at the physical skewer endpoint, never during the tell.
{
const P=Play,R=()=>globalThis.pirateHagan,H=P.haganFight={on:false};
let s=null,self=null,home=null,he=null,rest=0,flight=[],spent=[],water=[],punch=null,melee=0,lock=0,death=0,told={},heldWater=false,walking=0;
const distance=(a,b=P.me())=>Math.hypot(a.x-b.x,a.z-b.z),clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const test=()=>P.test&&P.land()?.name==='Test Island'&&!P.cave&&!P.ship?.aboard;
const say=(key,msg,ms=2800)=>{if(!told[key]){told[key]=1;P.ui.note(msg,ms)}};
const inCourt=q=>({x:home.x+clamp(q.x-home.x,-31,31),z:home.z+clamp(q.z-home.z,-28,30)});
const burst=(q,y,count,tint,spread=5)=>vista.stage.burst(q.x,P.ground(q.x,q.z)+y,q.z,count,tint,spread,5,.5);
const wipe=()=>{P.engineFoe.gone(self);self=null;flight=[];spent=[];water=[];punch=null;lock=0;melee=0;heldWater=false;P.ui.bar(null);document.getElementById('hit')?.classList.remove('hagan-fists')};
H.stop=()=>{if(!H.on)return;H.on=false;wipe();s=he=home=null;death=0};
H.start=(x,z)=>{
 if(!test())return false;
 H.stop();P.brackenFight?.stop();P.hollowFight?.stop();P.unlitFight?.stop();P.magnusFight?.stop();P.foes=[];P.shots=[];
 s=R().create();home={x,z};he={x,z:z-18,rot:0,windSide:0};rest=1.25;death=0;told={};water=[{x:x-24,z:z+19,dry:0},{x:x+24,z:z+19,dry:0}];H.on=true;
 say('start','Hagan Spitt · watch the iron. Keep clear of the hot ground. Water at either side.',3700);P.sound('warn');return true
};
H.state=()=>s;H.he=()=>he;H.flights=()=>flight;H.water=()=>water;H.metalHot=()=>H.on&&!!s&&s.disarmedUntil>s.clock&&!death;
H.punchPose=()=>punch?clamp((s.clock-punch.start)/.42,0,1):null;
(P.giants||=[]).push(()=>{
 if(!H.on||!s||!he||s.hp<=0)return null;
 self||=P.engineFoe({id:'hagan-spitt',kind:'hagan',boss:'Hagan Spitt',x:he.x,z:he.z,size:3.2,group:'test',wounded:hit});
 self.x=he.x;self.z=he.z;self.rot=he.rot;return self
});
function hit(d,heavy,source){
 if(!H.on||death||!s||s.hp<=0)return false;
 if(source==='power'){const power=P.save.stray?.id;
  if(power==='rimeward'){R().cool(s,'cold');say('cold','The cold steals his heat.')}
  else if(power==='emberwake')R().heatContact(s,12);
 }
 const amount=R().normalHit(s,Math.min(8,Math.max(0,d))*(s.phase==='tired'?1.35:1));
 if(!amount)return false;P.sound('hit');P.shake=Math.max(P.shake,.3);burst(he,3,8,'#ffe7b8');
 if(s.hp<=0){death=2.1;P.engineFoe.gone(self);self=null;flight=[];spent=[];punch=null;lock=0;s.hotspots=[];s.disarmedUntil=0;P.ui.bar(null);P.sound('win');P.ui.note('Hagan drops his skewers. The trial is over.',2500)}
 return true
}
// The original cutlass control remains the same outside the temporary hot-metal window.
// During it a strike uses a short planted punch, roll is still available, metal guard cannot block.
const normalStrike=P.cutlassStrike,normalBlock=P.cutlassBlock;
if(normalStrike)P.cutlassStrike=(rise,heavy=false,...rest)=>{
 if(!H.metalHot())return normalStrike(rise,heavy,...rest);
 if(P.busy()||P.dodge||P.wait>0||punch||jumpHeight()>1.2||!test()||P.cutlassGuard?.())return false;
 const a=P.me(),dx=he.x-a.x,dz=he.z-a.z;P.attackAngle=Math.atan2(dx,dz);dir=Math.PI/2-P.attackAngle;P.facing=P.time+.42;
 punch={start:s.clock,landed:false};P.wait=.43;P.swing=0;P.sound('swing');return true
};
if(normalBlock)P.cutlassBlock=(...args)=>H.metalHot()?false:normalBlock(...args);
function choose(m,d){
 if(s.phase!=='idle'||rest>0||melee>0)return;
 if(s.heat>=88||s.stored===0){R().vent(s,true);P.sound('warn');rest=1.2;lock=.9;return}
 if(d<7.4){R().heatContact(s,18);if(s.phase!=='vent'){melee=.48;lock=.6;rest=1.35;P.sound('warn')}return}
 const target=inCourt(m);if(d<49&&R().tap(s,target.x,target.z)){rest=1.6;lock=.85;
 // Side step away from the captain's camera line during the tell, without
 // changing the committed ground target. Use the side with actual clearance.
 const side=Math.atan2(m.x-he.x,m.z-he.z),L=inCourt({x:he.x+Math.cos(side)*6,z:he.z-Math.sin(side)*6}),Q=inCourt({x:he.x-Math.cos(side)*6,z:he.z+Math.sin(side)*6});
 const free=q=>!vista.solid?.(q.x,q.z)&&!P.wallBetween(he,q);
 he.windSide=free(L)?1:free(Q)?-1:0;he.windAngle=side;he.windStep=0;P.sound('warn')}
}
P.parts.push({combat:true,tick(dt){
 if(!H.on)return;if(!test()||P.falling||distance(home)>105){H.stop();return}if(P.busy())return;
 if(death>0){death-=dt;if(death<=0)H.stop();return}
 walking=0;const m=P.me(),d=distance(he),to=Math.atan2(m.x-he.x,m.z-he.z);rest=Math.max(0,rest-dt);lock=Math.max(0,lock-dt);
 for(const b of water)b.dry=Math.max(0,b.dry-dt);
 if(s.phase==='idle'&&!melee&&!lock){he.rot+=P.turn(he.rot,to)*(1-Math.exp(-dt*7));
  if(d>25&&d<105){const q=inCourt({x:he.x+Math.sin(to)*5.8*dt,z:he.z+Math.cos(to)*5.8*dt});
   if(!vista.solid?.(q.x,q.z)&&!P.wallBetween(he,q)){he.x=q.x;he.z=q.z;walking=P.time*7}}
 }
 if(melee>0){melee-=dt;if(melee<=0){melee=0;if(d<8.4&&Math.abs(P.turn(he.rot,to))<1.1){P.hurt(2,'A hot fist.',{from:self});burst(he,3,9,'#ff853b')}}}
 const old=s.phase,wasHot=H.metalHot();
 choose(m,d);
 if(s.phase==='throw'&&s.attack&&he.windSide&&he.windStep<5.8){
  const step=Math.min(5.8-he.windStep,10.5*dt),a=he.windAngle,q=inCourt({x:he.x+he.windSide*Math.cos(a)*step,z:he.z-he.windSide*Math.sin(a)*step});
  if(!vista.solid?.(q.x,q.z)&&!P.wallBetween(he,q)){he.windStep+=distance(q,he);he.x=q.x;he.z=q.z;}
  else he.windSide=0;
  he.rot+=P.turn(he.rot,Math.atan2(s.attack.x-he.x,s.attack.z-he.z))*(1-Math.exp(-dt*12));
 }
 for(const e of R().step(s,dt,{distance:d,metal:true})){
  if(e.kind==='skewer'){
   const a=he.rot,from={x:he.x+Math.cos(a)*1.45+Math.sin(a)*.8,z:he.z-Math.sin(a)*1.45+Math.cos(a)*.8};
   flight.push(R().launch(e,from.x,from.z,4.8));P.sound('swing');
  }else if(e.kind==='heat-pulse'){P.hurt(e.damage,'A wave of heat.',{air:true});P.sound('breaker')}
  else if(e.kind==='metal-too-hot'){P.cutlassCancel?.();punch=null;P.ui.note('The metal is burning. Fists for a moment!',2100)}
 }
 if(old==='vent'&&s.phase==='tired'){burst(he,.8,34,'#ffb052',16);say('tired','Cold and tired — now is your opening.');rest=1.2}
 for(const p of flight){
  const a=R().flying(p),landed=R().advance(p,dt),b=R().flying(p),dx=b.x-a.x,dz=b.z-a.z;
  const u=clamp(((m.x-a.x)*dx+(m.z-a.z)*dz)/(dx*dx+dz*dz||1),0,1),x=a.x+dx*u,z=a.z+dz*u,y=a.lift+(b.lift-a.lift)*u;
  if(!p.touched&&Math.hypot(m.x-x,m.z-z)<2.4&&Math.abs((jumpHeight()+3)-y)<2.7){p.touched=true;P.hurt(p.damage,'A glowing skewer.',{from:self,air:true})}
  if(landed&&R().impact(s,p)){spent.push({id:p.id,x:p.x,z:p.z});burst(p,.5,15,'#ff9b33',5);P.sound('fall');
   if(!p.touched&&distance(p)<3.1)P.hurt(p.damage,'A glowing skewer.',{from:self})}
 }
 if(P.falling){H.stop();return}flight=flight.filter(p=>!p.landed);spent=spent.filter(p=>s.hotspots.some(q=>q.id===p.id));
 if(R().hotAt(s,m.x,m.z))P.hurt(1,'The ground is hot.');
 if(P.falling||!H.on||distance(home)>105){H.stop();return}
 if(punch){const age=s.clock-punch.start;if(!punch.landed&&age>=.18){punch.landed=true;if(distance(he)<6.7&&!P.wallBetween(P.me(),he)&&self)P.wound(self,1.4,false,false,'fist')}if(age>=.42)punch=null}
 P.giants.forEach(g=>g());if(self){self.state=s.phase==='throw'||s.phase==='vent'||melee?'wind':'rest';self.wind=s.attack?Math.max(.01,s.attack.age/s.attack.windup):melee?1-melee/.48:0;P.engineFoe.keep(self)}
 if(wasHot!==H.metalHot())document.getElementById('hit')?.classList.toggle('hagan-fists',H.metalHot());
 P.ui.bar('Hagan Spitt · '+(H.metalHot()?'fists':s.phase==='tired'?'tired':R().temperature(s)),s.hp/R().SHEET.health);
 if(!P.near||P.near.d>-1){const b=water.find(b=>b.dry<=0&&distance(b)<6);
  if(heldWater&&d<17)P.near={label:'Throw the water',d:-1,fn:()=>{if(!H.on||!heldWater)return;heldWater=false;R().cool(s,'water');burst(he,3.8,25,'#9de5ff',7);P.sound('splash');say('water','Water quiets the heat.')}};
  else if(b&&!heldWater)P.near={label:'Fill the bucket',d:-1,fn:()=>{if(!H.on||b.dry>0)return;heldWater=true;b.dry=8;P.sound('splash')}}}
},draw(l){
 if(!H.on||!s||!he||!test())return;
 const phase=melee?1-melee/.48:s.attack?clamp(s.attack.age/s.attack.windup,0,1)*.64:lock>0&&oldThrow()? .64+.36*(1-clamp(lock/.38,0,1)):0;
 const kind=death?'tired':s.phase==='vent'?'vent':s.phase==='tired'?'tired':s.phase==='throw'?'throw':melee?'punch':lock>0&&oldThrow()?'throw':'idle';
 l.push({id:'hagan-spitt',kind:'hagan',x:he.x,z:he.z,rot:he.rot,size:1,cue:{kind,phase,heat:kind==='throw'?Math.max(s.heat,s.attack?.heat||0):s.heat,stored:s.stored,walk:walking},whole:death?Math.max(.001,death/2.1):1});
 if(!death){for(const [i,b] of water.entries()){l.push({id:'hagan-water'+i,kind:'barrel',x:b.x,z:b.z,size:1.3});l.push({id:'hagan-water-rim'+i,kind:'mark',x:b.x,z:b.z,size:3.2,tint:'#77d8ff',fill:b.dry?.06:.4})}
  for(const p of flight){const a=R().flying(p);l.push({id:'hagan-flight'+p.id,kind:'haganskewer',x:a.x,z:a.z,lift:a.lift,rot:Math.atan2(p.x-p.fromX,p.z-p.fromZ),angle:a.angle,size:1})}
  for(const p of s.hotspots){l.push({id:'hagan-floor'+p.id,kind:'mark',x:p.x,z:p.z,size:p.r,fill:Math.min(1,p.life),tint:'#ff5c1d'});l.push({id:'hagan-iron'+p.id,kind:'haganskewer',x:p.x,z:p.z,stuck:true,angle:.25,size:1})}
  if(s.attack&&s.phase==='throw')l.push({id:'hagan-tell',kind:'mark',x:s.attack.x,z:s.attack.z,size:4.5,tint:'#ffd572',fill:clamp(s.attack.age/s.attack.windup,0,1)});
  if(s.phase==='vent')l.push({id:'hagan-vent',kind:'mark',x:he.x,z:he.z,size:10+s.heat*.05,fill:clamp(s.attack.age/s.attack.windup,0,1),tint:'#ffc268'})
 }
}});
function oldThrow(){return flight.length>0}
}
