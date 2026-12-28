'use strict';
// 049 · Spirit (033 called it Keel, and the save still does). The strength of will some people have. You can't buy it: it wakes in hard moments.
// Three sides, three depths, beside whatever power you carry. No new button. What it does is paid for out of balance.
{
const P=Play,K=P.keel={},steps=[6,22,60];
const sides={
 listen:{name:'Spirit Sense',of:'You feel where friends and enemies are, and who strikes next. Later through walls, and from far away.',wake:['You were out of the way before you knew why.','You hear the breath they take first. Every time.','For a moment you see what happens next. And you’re not standing there.']},
 hold:{name:'Warrior’s Spirit',of:'Your arms and your blade turn hard as iron. Guards break on them, and even fire, sand and shadow can be struck.',wake:['You didn’t step back. Something in you noticed.','It runs along your arm like warm copper, and the blade rings.','The blow doesn’t stop at the armour any more. It lands inside.']},
 press:{name:'King’s Spirit',of:'Guard, and stand quite still: the weak can’t stay on their feet.',wake:['You looked at them, and one of them looked away.','They drop where they stand. The birds have stopped singing.','It’s in the blade now. The air splits before the steel does.']}};
const data=()=>{const s=P.save;if(!s.keel||typeof s.keel!=='object'||Array.isArray(s.keel))s.keel={};delete s.keel.carry;delete s.keel.let;return s.keel},val=k=>Math.max(0,+data()[k]||0);
K.depth=k=>steps.filter(n=>val(k)>=n).length;
// The Crown is rare. It doesn't come in the first part of any voyage, and only to those who stood up to somebody far stronger.
const grown=()=>P.save.strands>=15||(P.save.arc?.ch||0)>=3||P.save.chapter>90&&P.save.strands>=8;
// Doing the same small thing over and over teaches nothing: each side listens again only after a pause.
const heard={};
K.grow=(k,n=1,pause=2.5)=>{
 if(!P.on||!sides[k]||P.time<(heard[k]||0)||k==='press'&&!K.depth('press')&&!grown())return;heard[k]=P.time+pause;
 const was=K.depth(k);const v=val(k)+n;
 data()[k]=Math.min(steps[2],v);const now=K.depth(k);
 if(now>was){const s=sides[k];P.sound('strand');P.shake=Math.max(P.shake,.35);P.log('Spirit',s.wake[now-1]+' ('+s.name+')');
  const tell=()=>{if(P.busy()||P.foes.length)return setTimeout(tell,900);P.ui.say({name:'Spirit',role:s.name},now===1?[s.wake[0],'Sailors call it *spirit*. Most people never notice they have it. '+s.of]:[s.wake[now-1]]);P.keep()};setTimeout(tell,700)}
};
// The very highest there is: all three sides, all the way down.
K.whole=()=>Object.keys(sides).every(k=>K.depth(k)===3);
K.page=()=>{const l=Object.keys(sides).filter(k=>K.depth(k));return l.length?'<h4>Spirit</h4>'+l.map(k=>'<p><b>'+sides[k].name+'</b> '+'❘'.repeat(K.depth(k))+'<br><span class="dim">'+sides[k].of+'</span></p>').join(''):''};
const pay=n=>{if(P.cutlassBalance<n)return false;P.cutlassBalance-=n;P.cutlassBalanceUntil=P.time+1.2;return true};
const surface=()=>P.cave?.plan?.boarding?'deck':P.cave?'cave':'land';
const foot=()=>!!(P.cave||P.land())&&(!P.ship?.aboard||!!P.cave?.plan?.boarding)&&!P.ship?.trip&&!P.ride&&!P.knockFlight&&!P.knockPerch;
// ---- Listening
let ear=null,thick=0;
const roll=P.rollEvade;if(roll)P.rollEvade=(...a)=>{const y=roll(...a);if(y)K.grow('listen',1);return y};
// Fully grown: once in a while you have already seen the blow, and you're not there.
let foresaw=-99;
const foresee=o=>{
 if(K.depth('listen')<3||!o.from||o.air||P.time-foresaw<12||!foot())return false;
 foresaw=P.time;const m=P.me(),a=Math.atan2(m.x-o.from.x,m.z-o.from.z)+1.2;P.shove(Math.sin(a)*6,Math.cos(a)*6);P.safe=Math.max(P.safe,.7);o.from.open=Math.max(o.from.open||0,.9);o.from.dodged=true;
 P.evade?.();P.ui.flash('#cfe6ff',.35);P.ui.note('You had already seen it.',1300);return true
};
K.slow=()=>thick>0?[1,.72,.5,.38][K.depth('listen')]:1;
// ---- Iron
let held=-20,quake=null;
const block=P.cutlassBlock;if(block)P.cutlassBlock=(n,from,air)=>{
 const before=P.cutlassBalance,guarding=P.cutlassGuard?.(),y=block(n,from,air);
 if(y){K.grow('hold',1);return y}
 // The guard gave way. Whoever has Warrior’s Spirit doesn't.
 // Only a guard that really broke counts: a blow from behind, or one that can't be blocked, hurts as ever.
 const d=K.depth('hold');if(guarding&&!P.cutlassGuard?.()&&from&&!air&&d&&foot()&&!walking&&P.time-held>[0,14,9,6][d]){
  held=P.time;P.cutlassBalance=Math.max(6,before*.3);P.cutlassBalanceUntil=P.time+1.2;const m=P.me(),y0=P.ground(m.x,m.z);quake={x:m.x,z:m.z,t:P.time,r:12+5*d,floor:surface()};
  P.sound('crack');P.sound('breaker');P.shake=1+.3*d;vista.stage.burst(m.x,y0+.6,m.z,26,'#cbb9a0',13,8,.9);
  for(const f of P.foes)if(P.far(f.x,f.z)<quake.r&&!f.boss){f.state='rest';f.wind=0;f.t=Math.max(f.t||0,.9+.3*d);f.open=Math.max(f.open||0,.6)}
  if(from?.boss){from.open=Math.max(from.open||0,.5);from.dodged=true}P.ui.note('It went through you, into the ground.',1500);return true}
 return y
};
const hurt=P.hurt;P.hurt=(n,why,o={})=>{
 if(P.safe<=0&&!P.busy()&&P.save.hp>0&&foresee(o))return false;
 // The Slack finds less to hold on to in somebody who can feel it coming.
 const d=K.depth('listen'),slack=o.from&&['slack','shade','drowned','bride'].includes(o.from.kind);
 if(d&&slack){n*=[1,.75,.5,.35][d];if(d>1)P.slow=0}
 const near=P.save.hp<=1.5,y=hurt(n,why,o);if(y&&near&&P.save.hp>0)K.grow('hold',2,20);return y
};
// Iron in the blade. A heavy cut from the first depth on, every cut from the second: breaks guards, and hurts what has no body.
const mist=new Set(['slack','shade','drowned','bride','wisp','jelly','slime']);
K.iron=index=>{const d=K.depth('hold');return !d||!foot()?0:index===4||index===2&&d>1||d>2?d:0};
const wound=P.cutlassWound;if(wound)P.cutlassWound=(f,index,echo,weapon)=>{
 const d=K.iron(index);if(!d||!(f.hp>0))return wound(f,index,echo,weapon);
 const was=f.hp,guard=f.guarded;f.guarded=9;const y=wound(f,index,echo,weapon),lost=was-f.hp;
 if(!(lost>0)){f.guarded=guard;return y}// a blow that did nothing leaves the guard as it was
 if(y){const more=lost*((mist.has(f.kind)?.5:0)+[0,.1,.2,.35][d]);if(f.hp>0&&more>0){f.safe=0;P.wound(f,more,false)}
  const y0=P.ground(f.x,f.z);vista.stage.burst(f.x,y0+3,f.z,9+4*d,'#ffb45e',12,7,.4);P.sound('counter');shine=P.time;if(index===4&&f.hp>0&&!f.boss)f.t=Math.max(f.t||0,1)}
 return y
};
let shine=-9;K.shine=()=>P.time-shine<.45?1-(P.time-shine)/.45:P.cutlassProgress?.()&&K.depth('hold')?P.cutlassProgress():0;
// ---- The crew holds you up, once in a while. Not Spirit: friends. The more of them, the sooner again.
const fall=P.fall;P.fall=why=>{
 const crew=P.save.crew||[],d=crew.length>7?3:crew.length>3?2:crew.length?1:0;
 if(!P.roam&&!P.falling&&d&&crew.length&&P.save.secs-(P.save.caughtAt??-1e9)>[0,600,360,200][d]){
  P.save.caughtAt=P.save.secs;// kept: opening the game again doesn't bring them back sooner
  const who=P.crew[P.pick(crew)];P.save.hp=Math.min(P.hearts(),d);P.safe=3;P.sound('win');P.ui.flash('#fff0c0',.5);P.ui.stats();const m=P.me();vista.stage.burst(m.x,P.ground(m.x,m.z)+3,m.z,30,'#ffe6a8',8,9,1);
  for(const f of P.foes)if(!f.boss&&P.far(f.x,f.z)<20){f.state='rest';f.wind=0;f.t=1.4}
  P.ui.note(P.short(who.name)+': “Up. *Up.* Not today.”',2600);P.keep();return}
 return fall(why)
};
// What doesn't kill you. Whoever was nearly beaten and still stands when the fight is over grows, and the more so the worse it was.
let low=0,foe=0,calm=0;
P.parts.push({combat:true,tick(dt){
 if(!P.on||P.roam||P.busy())return;const s=P.save;
 if(P.fighting?.()){calm=0;foe=Math.max(foe,...P.foes.map(f=>f.boss?3:1));if(s.hp>0&&s.hp<=P.hearts()*.4)low=Math.max(low,s.hp<=1?2:1);return}
 if(!foe||(calm+=dt)<1.6)return;const n=low*foe;low=foe=calm=0;
 if(!n||P.falling||!(s.hp>0))return;
 s.hard=(s.hard||0)+1;for(const k of ['listen','hold'])K.grow(k,n+1,0);if(K.depth('press')||n>=3)K.grow('press',n,0);
 P.ui.note(n>=3?'You should be dead. Something in you has grown.':'That was close. You are stronger for it.',2600);P.keep()
}});
const beaten=P.fall;P.fall=why=>{low=foe=0;return beaten(why)};
const deed=P.deed;P.deed=(what,o)=>{deed?.(what,o);if(what==='beat'&&o.boss)K.grow('press',3,1)};
// ---- Crown: guard, and don't move
let still=0,ring=null,rested=0;
// Fully grown it goes into the blade: a heavy cut that lands sends the front ahead of it.
{const w=P.cutlassWound;if(w)P.cutlassWound=(f,index,...a)=>{
 const y=w(f,index,...a);if(!y||index!==4||K.depth('press')<3||P.time<rested||!foot()||!pay(18))return y;
 const m=P.me();rested=P.time+4;ring={x:f.x,z:f.z,t:P.time,r:17,floor:surface()};P.sound('breaker');P.shake=1.4;
 for(const o of P.foes.slice())if(o!==f&&!o.hidden&&Math.hypot(o.x-f.x,o.z-f.z)<17)P.wound(o,1.6,true);
 return y}}
K.reason=f=>{// who has none to stay? People who have seen one of theirs go down, or are hurt; animals that aren't cornered
 if(f.boss)return true;const seen=(P.time-(K.lastBeat||-99))<25,weak=f.hp<=f.max*.6;return !(weak||seen||!f.k.man&&f.max<=3)};
const beat=P.wound;P.wound=(f,...a)=>{const alive=f.hp>0,y=beat(f,...a);if(alive&&f.hp<=0)K.lastBeat=P.time;return y};
function press(){
 const d=K.depth('press'),m=P.me(),near=P.foes.filter(f=>f.state!=='under'&&!f.hidden&&P.far(f.x,f.z)<20+7*d);
 if(!near.length)return;
 if(!d){// not yet: but standing there and looking is how it begins
  if(near.some(f=>f.boss||f.max>=5)||near.length>1)K.grow('press',1,8);return}
 if(!pay(26))return;rested=P.time+[0,9,7,5][d];ring={x:m.x,z:m.z,t:P.time,r:20+7*d,floor:surface()};P.sound('roar');P.shake=.7+.25*d;let gone=0,clash=0;P.ui.flash('#5a2f6e',.25+.1*d);
 for(const f of near){
  if(f.boss){clash=1;if(d>1){f.state='rest';f.wind=0;f.t=Math.max(f.t||0,.5+.35*d);f.open=Math.max(f.open||0,.4+.2*d)}continue}
  const weak=f.max<=[0,3,5,8][d];
  if(d>1&&weak){// they drop where they stand
   if(f.k.man)f.recoil={at:P.time,side:1,fall:true};P.wound(f,999,true);gone++;continue}
  if(!K.reason(f)||weak){f.fear=3.2;f.wind=0;gone++}else{f.state='rest';f.wind=0;f.t=Math.max(f.t||0,.55+.3*d)}
 }
 if(clash&&d>1){// two strong wills: the sky feels it
  P.sound('breaker');P.shake=1.8;P.ui.flash('#d9b8f0',.28)}
 K.grow('press',gone?1:.5,6);P.ui.note(clash&&d>1?'Two wills meet, and the air cracks.':gone?d>1?gone===1?'One of them drops.':gone+' of them drop.':gone===1?'One of them backs away, and runs.':gone+' of them back away, and run.':'They stop. They don’t know why.',1900)
}
P.parts.push({combat:true,tick(dt){
 if(!P.on)return;const d=K.depth('listen'),m=P.me();thick=Math.max(0,thick-dt);
 // The one who strikes next. Everything else goes quiet.
 let next=null,best=.42;if(foot())for(const f of P.foes)if(f.wind>best&&f.state==='wind'&&P.far(f.x,f.z)<30){best=f.wind;next=f}
 if(next&&next!==ear&&d){thick=.16+.07*d;P.sound('tap')}ear=d?next:null;
 const g=P.cutlassGuard?.()&&foot()&&!walking&&P.time>rested;still=g?still+dt:0;if(still>.95){still=-9;press()}if(!g)still=0;
},draw(l,t){
 if(!P.on)return;const d=K.depth('listen'),m=P.me();
 if(ear&&P.foes.includes(ear)){
  l.push({id:'keel-ear',kind:'keel-listen',x:ear.x,z:ear.z,
   rot:Math.atan2(m.x-ear.x,m.z-ear.z),span:Math.max(2.65,3.05*ear.size),phase:ear.wind})
 }
 // Where everybody is. At first in waves, only as far as you can see; then through walls; then all the time, and much further.
 if(d&&foot()){
  const beat=(t%6)/2.4,far=[0,46,80,150][d],k=d>2?1:beat<1?Math.sin(beat*Math.PI):0;
  if(k>.05){
   P.foes.forEach((f,i)=>{const q=P.far(f.x,f.z);if(q>far||q<9||f===ear||d<2&&P.wallBetween?.(m.x,m.z,f.x,f.z))return;l.push({id:'keel-far'+f.id,kind:'mark',x:f.x,z:f.z,size:(1.9+.25*Math.sin(t*3+i))*k*(f.size||1),fill:.05,tint:'#ff8a7a'})});
   for(const [n,p] of Object.entries(P.tale.now?.people||{})){const q=P.far(p.x,p.z);if(p.gone||q>far||q<9||d<2&&P.wallBetween?.(m.x,m.z,p.x,p.z))continue;l.push({id:'keel-kin'+n,kind:'mark',x:p.x,z:p.z,size:1.8*k,fill:.05,tint:'#cfe6ff'})}
  }
 }
 const floor=surface();
 for(const [id,q,kind,life] of [['keel-quake',quake,'keel-crack',.7],['keel-press',ring,'keel-front',.85]]){
  const age=q?P.time-q.t:Infinity;
  if(age>=0&&age<life&&q.floor===floor&&P.far(q.x,q.z)<95)
   l.push({id,kind,x:q.x,z:q.z,radius:q.r,phase:age/life,floor})
 }
 if(still>.25&&P.foes.length&&K.depth('press'))
  l.push({id:'keel-still',kind:'keel-inhale',x:m.x,z:m.z,radius:6.7,phase:Math.min(1,still/.95),floor})

}});
}
