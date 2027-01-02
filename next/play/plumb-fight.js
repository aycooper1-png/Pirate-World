'use strict';
// 205 · Test Island only. The condition rehearsal is not a canonical quest.
(function(){
const P=Play,R=piratePlumbBattle,C=R.C,H=P.plumbFight={on:false};
let s=null,self=null,bob=null,work=[],said={};
const test=()=>P.test&&P.land()?.name==='Test Island'&&!P.cave&&!P.ship?.aboard;
const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z),cap=x=>Math.max(0,Math.min(1,x));
const active=()=>H.on&&s?.stage==='duel'&&test()&&!P.falling;
const near=(a,b,l,r)=>Math.max(a.x,b.x)+r>=l.x-l.len*.5&&Math.min(a.x,b.x)-r<=l.x+l.len*.5&&Math.max(a.z,b.z)+r>=l.z-l.len*.5&&Math.min(a.z,b.z)-r<=l.z+l.len*.5;
const lines=(a,b,r)=>active()?s.lines.filter(l=>!l.flat&&near(a,b,l,r)):[]; 
H.solid=(x,z,r=.65)=>{const p={x,z};return lines(p,p,r).some(l=>R.blocked(l,p,r))};
H.between=(a,b)=>lines(a,b,.2).some(l=>R.crosses(l,a,b,.2));
H.canMove=(a,b,r=.65)=>lines(a,b,r).every(l=>R.canMove(l,a,b,r));
// Ordinary walk, roll knockback and direct short power movement share the same
// barrier. Long map travel is not part of the test encounter; do not trap it.
const feet=P.moveFeet,put=P.put,wound=P.wound;
P.wound=(f,...a)=>H.between(P.me(),f)?false:wound(f,...a);
P.moveFeet=(x,z)=>H.canMove(P.me(),{x,z})?feet(x,z):false;
P.put=(x,z)=>{const a=P.me(),b={x,z};if(!active()||dist(s.home,b)>85||H.canMove(a,b))return put(x,z);return false};
const offer=(label,fn)=>{if(!P.near||P.near.d>-1)P.near={label,d:-1,fn}};
const say=(k,msg)=>{if(!said[k]){said[k]=1;P.ui.note(msg,3000)}};
const clearBob=()=>{P.engineFoe.gone(bob);bob=null};
const clearFoes=()=>{P.engineFoe.gone(self);self=null;clearBob()};
H.stop=()=>{if(!H.on)return;H.on=false;clearFoes();s=null;work=[];P.ui.bar(null)};
H.state=()=>s;H.foe=()=>self;H.weight=()=>bob;H.work=()=>work.slice();
H.start=(x,z,tier=0)=>{if(!test()||![x,z].every(Number.isFinite))return false;H.stop();
 for(const k of ['haganFight','magnusFight','brackenFight','hollowFight','unlitFight','idrisFight','osricFight','staticFight','constantFight','fennTest'])P[k]?.stop();
 P.foes=[];P.shots=[];s=R.create(x,z,tier);s.stage='locked';s.ordoFallen=false;s.defeated=false;s.rebuilt=false;s.withPeople=false;s.forMaster=true;
 work=[{x:x-12,z:z+10},{x:x+12,z:z+10},{x,z:z-15}].map((p,i)=>({...p,id:i,done:false}));said={};H.on=true;
 P.ui.note('Plumb will not turn against Ordo until Ordo has fallen.',3000);return true};
function catchWeight(){if(!active()||!R.catchWeight(s))return false;clearBob();P.sound('counter');P.ui.note('The weight is caught. Every Trueline falls · three seconds open.',2100);return true}
H.parried=source=>source===bob&&catchWeight();
function wounded(d){if(!active()||H.between(P.me(),s.pos)||!R.hit(s,d))return false;P.sound('hit');
 if(s.hp<=0){s.stage='rebuild';s.defeated=true;clearFoes();P.sound('win');P.ui.note('Plumb kneels. Build alongside the people, not for a master.',3500)}return true}
function retain(){if(!active())return;
 self||=P.engineFoe({id:'plumb-body',kind:'plumb',boss:'Plumb',...s.pos,size:2.3,group:'test',wounded});
 Object.assign(self,{...s.pos,rot:s.face,state:s.phase.endsWith('Tell')?'wind':'rest',wind:s.phase.endsWith('Tell')?Math.max(.02,cap(s.age/(s.phase==='cageTell'?C.cageTell:1))):0});P.engineFoe.keep(self);
 if(['swingTell','line'].includes(s.phase)){const q=R.weight(s);bob||=P.engineFoe({id:'plumb-weight',kind:'plumbweight',name:'Lead weight',x:q.x,z:q.z,size:.6,overhead:true,group:'test',wounded:()=>!H.between(P.me(),R.weight(s))&&catchWeight()});Object.assign(bob,{x:q.x,z:q.z,rot:s.face,state:s.phase==='swingTell'?'wind':'rest'});P.engineFoe.keep(bob)}else clearBob()
}
P.parts.push({combat:true,tick(dt){if(!H.on)return;if(!test()||P.falling||dist(s.home,P.me())>85){H.stop();return}if(P.busy())return;
 const m=P.me();
 if(s.stage==='locked'&&dist(s.home,m)<=5)offer('Test: Ordo has fallen',()=>{if(s.stage!=='locked')return false;s.ordoFallen=true;s.stage='duel';retain();P.ui.note('Strike the weight or catch it with a perfect guard; jump the low line, escape the cage before its last wall.',4000);return true});
 if(s.stage==='duel'){
  retain();P.calm=0;for(const e of R.advance(s,dt,m,{height:jumpHeight()})){
   if(e.endsWith('Tell')){P.sound('warn');say(e,e==='swingTell'?'The weight swings. A wall will rise.':e==='throwTell'?'A low line · jump or leave its lane.':'Three sides first. The last side is your way out.')}
   if(e==='line'){retain();const q=R.weight(s);if(dist(q,m)<2.9&&jumpHeight()<1.6&&bob){bob.dodged=false;P.hurt(1,'The lead weight struck you.',{from:bob})}P.sound('tap')}
   if(e==='flatHit')P.hurt(1,'The low Trueline struck you.',{air:1});
   if(e==='jumped')P.evade?.();
   if(e==='throw'||e==='cage')P.sound('tap')
  }retain();P.ui.bar('Plumb',s.hp/s.max)
 }
 if(s.stage==='rebuild'){P.ui.bar('Iron Locks rehearsal · '+work.filter(q=>q.done).length+'/3',work.filter(q=>q.done).length/3);
  for(const q of work)if(!q.done&&dist(q,m)<=5)offer('Build alongside the people',()=>{if(s.stage!=='rebuild'||q.done||dist(q,P.me())>5)return false;q.done=true;P.sound('find');
   if(work.every(q=>q.done)){s.rebuilt=s.withPeople=true;s.forMaster=false;s.stage='complete';P.ui.bar(null);P.ui.note('He builds with the people; not for a master. Rehearsal only.',3500)}return true})}
 if(s.stage==='complete')P.ui.bar(null)
},draw(l){if(!H.on||!s||!test())return;
 const kind=s.stage==='locked'?'stand':s.stage==='duel'?s.phase:'kneel',w=['swingTell','line'].includes(kind)?R.weight(s):null;
 l.push({id:'plumb-view',kind:'plumb',...s.pos,rot:s.face,cue:{kind,t:cap(s.age/(kind==='cageTell'?C.cageTell:kind==='open'?C.open:1)),...(w?{weight:w.local}:{})}});
 for(const q of s.lines)l.push({id:'plumb-line-'+q.id,kind:'trueline',x:q.x,z:q.z,rot:q.rot,len:q.len,flat:q.flat,age:Math.max(.07,Math.min(.9,q.age/q.life))});
 if(kind==='swingTell'||kind==='throwTell'){const a=s.face,d=kind==='swingTell'?5:3;
  l.push({id:'plumb-tell',kind:'lane',x:s.pos.x+Math.sin(a)*d,z:s.pos.z+Math.cos(a)*d,rot:kind==='swingTell'?a+Math.PI/2:a,size:kind==='swingTell'?C.wallLength/2:C.throwSpeed*C.throwLife,width:kind==='swingTell'?.5:C.throwLength/2,tint:'#b4d9ef'})}
 if(kind==='cageTell'&&s.plan){const q=s.plan.lines[3];l.push({id:'plumb-exit',kind:'lane',x:q.x,z:q.z,rot:q.rot+Math.PI/2,size:q.len/2,width:.4,tint:'#ffdb87'})}
 if(w)l.push({id:'plumb-weight-marker',kind:'mark',x:w.x,z:w.z,size:1.15,tint:'#ffdf86',fill:.32});
 if(s.stage==='locked')l.push({id:'plumb-centre',kind:'mark',...s.home,size:4.5,tint:'#b8a48a',fill:.5});
 if(s.stage==='rebuild'||s.stage==='complete')for(const q of work)l.push({id:'plumb-work-'+q.id,kind:'mark',x:q.x,z:q.z,size:3.5,tint:q.done?'#9ccc85':'#bc9a71',fill:q.done?1:.3})
}}); 
})();
