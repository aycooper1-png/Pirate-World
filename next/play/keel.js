'use strict';
// 033 · Keel. Sailors say it of some people. Nobody gives it to you and you can't buy it: it wakes by how you live.
// Five sides, three depths. No new button, no numbers. Everything it does is paid for out of balance, the thin line under the hearts.
{
const P=Play,K=P.keel={},steps=[6,22,60];
const sides={
 listen:{name:'Listening',of:'You hear a blow before it’s struck.',wake:['You were out of the way before you knew why.','You hear the breath they take first. Every time.','Walls don’t stop it any more. You know where they’re standing.']},
 hold:{name:'Holding',of:'You plant your feet, and the blow goes through you into the ground.',wake:['You didn’t step back. Something in you noticed.','It went through you like a wave through a pier, and the pier stood.','The ground gives before you do.']},
 press:{name:'Pressing',of:'Guard, and stand quite still: whoever has no reason to stay, leaves.',wake:['You looked at them, and one of them looked away.','They remember, all at once, that they’ve somewhere to be.','Even the great ones breathe in, now, before they start with you.']},
 carry:{name:'Carrying',of:'Your friends don’t let you fall. Once in a while.',wake:['Somebody has written your name on a cup.','You’re tired, and you find that you’re being held up.','You couldn’t go down now if you tried. There are too many hands.']},
 let:{name:'Letting be',of:'Sorrow and the Slack find less to hold on to.',wake:['You lost, and it was morning again, and you had breakfast.','It still comes. It sits down next to you. It doesn’t drive.','You can put things down, and they stay where you put them.']}};
const data=()=>{const s=P.save;if(!s.keel||typeof s.keel!=='object'||Array.isArray(s.keel))s.keel={};return s.keel},val=k=>Math.max(0,+data()[k]||0);
K.depth=k=>steps.filter(n=>val(k)>=n).length;
const deepest=()=>Object.keys(sides).filter(k=>val(k)>=steps[2]).length;
// Doing the same small thing over and over teaches nothing: each side listens again only after a pause.
const heard={};
K.grow=(k,n=1,pause=2.5)=>{
 if(!P.on||P.time<(heard[k]||0))return;heard[k]=P.time+pause;
 const was=K.depth(k);let v=val(k)+n;if(was<3&&v>=steps[2]&&deepest()>=3)v=steps[2]-1;// who you are shows: three sides reach the bottom
 data()[k]=Math.min(steps[2],v);const now=K.depth(k);
 if(now>was){const s=sides[k];P.sound('strand');P.shake=Math.max(P.shake,.35);P.log('Keel',s.wake[now-1]+' ('+s.name+')');
  const tell=()=>{if(P.busy()||P.foes.length)return setTimeout(tell,900);P.ui.say({name:'Keel',role:s.name},now===1?[s.wake[0],'Sailors have a word for it. *She’s got keel*, they say, and they don’t explain. '+s.of]:[s.wake[now-1]]);P.keep()};setTimeout(tell,700)}
};
K.page=()=>{const l=Object.keys(sides).filter(k=>K.depth(k));return l.length?'<h4>Keel</h4>'+l.map(k=>'<p><b>'+sides[k].name+'</b> '+'❘'.repeat(K.depth(k))+'<br><span class="dim">'+sides[k].of+'</span></p>').join(''):''};
const pay=n=>{if(P.cutlassBalance<n)return false;P.cutlassBalance-=n;P.cutlassBalanceUntil=P.time+1.2;return true};
const surface=()=>P.cave?.plan?.boarding?'deck':P.cave?'cave':'land';
const foot=()=>!!(P.cave||P.land())&&(!P.ship?.aboard||!!P.cave?.plan?.boarding)&&!P.ship?.trip&&!P.ride&&!P.knockFlight&&!P.knockPerch;
// ---- Listening
let ear=null,thick=0;
const roll=P.rollEvade;if(roll)P.rollEvade=(...a)=>{const y=roll(...a);if(y)K.grow('listen',1);return y};
K.slow=()=>thick>0?[1,.72,.5,.38][K.depth('listen')]:1;
// ---- Holding, Letting be
let held=-20,quake=null;
const block=P.cutlassBlock;if(block)P.cutlassBlock=(n,from,air)=>{
 const before=P.cutlassBalance,guarding=P.cutlassGuard?.(),y=block(n,from,air);
 if(y){K.grow('hold',1);return y}
 // The guard gave way. Whoever has keel doesn't.
 // Only a guard that really broke counts: a blow from behind, or one that can't be blocked, hurts as ever.
 const d=K.depth('hold');if(guarding&&!P.cutlassGuard?.()&&from&&!air&&d&&foot()&&!walking&&P.time-held>[0,14,9,6][d]){
  held=P.time;P.cutlassBalance=Math.max(6,before*.3);P.cutlassBalanceUntil=P.time+1.2;const m=P.me(),y0=P.ground(m.x,m.z);quake={x:m.x,z:m.z,t:P.time,r:12+5*d,floor:surface()};
  P.sound('crack');P.sound('breaker');P.shake=1+.3*d;vista.stage.burst(m.x,y0+.6,m.z,26,'#cbb9a0',13,8,.9);
  for(const f of P.foes)if(P.far(f.x,f.z)<quake.r&&!f.boss){f.state='rest';f.wind=0;f.t=Math.max(f.t||0,.9+.3*d);f.open=Math.max(f.open||0,.6)}
  if(from?.boss){from.open=Math.max(from.open||0,.5);from.dodged=true}P.ui.note('It went through you, into the ground.',1500);return true}
 return y
};
const hurt=P.hurt;P.hurt=(n,why,o={})=>{
 const d=K.depth('let'),slack=o.from&&['slack','shade','drowned','bride'].includes(o.from.kind);
 if(d&&slack){n*=[1,.7,.45,.25][d];if(d>1)P.slow=0}
 const near=P.save.hp<=1.5,y=hurt(n,why,o);if(y&&near&&P.save.hp>0)K.grow('hold',2,20);return y
};
// ---- Carrying
const fall=P.fall;P.fall=why=>{
 const d=K.depth('carry'),crew=P.save.crew||[];
 if(!P.roam&&!P.falling&&d&&crew.length&&P.save.secs-(P.save.caughtAt??-1e9)>[0,600,360,200][d]){
  P.save.caughtAt=P.save.secs;// kept: opening the game again doesn't bring them back sooner
  const who=P.crew[P.pick(crew)];P.save.hp=Math.min(P.hearts(),d);P.safe=3;P.sound('win');P.ui.flash('#fff0c0',.5);P.ui.stats();const m=P.me();vista.stage.burst(m.x,P.ground(m.x,m.z)+3,m.z,30,'#ffe6a8',8,9,1);
  for(const f of P.foes)if(!f.boss&&P.far(f.x,f.z)<20){f.state='rest';f.wind=0;f.t=1.4}
  P.ui.note(P.short(who.name)+': “Up. *Up.* Not today.”',2600);P.keep();return}
 const y=fall(why);if(!P.roam)K.grow('let',4,30);return y
};
const deed=P.deed;P.deed=(what,o)=>{deed?.(what,o);if(what==='tale'){if(P.save.crew?.length)K.grow('carry',3,1);if(P.save.tales[o.name]?.choice==='loose')K.grow('let',2,1)}if(what==='beat'&&o.boss)K.grow('press',3,1)};
// ---- Pressing: guard, and don't move
let still=0,ring=null,rested=0;
K.reason=f=>{// who has none to stay? People who have seen one of theirs go down, or are hurt; animals that aren't cornered
 if(f.boss)return true;const seen=(P.time-(K.lastBeat||-99))<25,weak=f.hp<=f.max*.6;return !(weak||seen||!f.k.man&&f.max<=3)};
const beat=P.wound;P.wound=(f,...a)=>{const alive=f.hp>0,y=beat(f,...a);if(alive&&f.hp<=0)K.lastBeat=P.time;return y};
function press(){
 const d=K.depth('press'),m=P.me(),near=P.foes.filter(f=>f.state!=='under'&&!f.hidden&&P.far(f.x,f.z)<20+7*d);
 if(!near.length)return;
 if(!d){// not yet: but standing there and looking is how it begins
  if(near.some(f=>f.boss||f.max>=5)||near.length>1)K.grow('press',1,8);return}
 if(!pay(26))return;rested=P.time+[0,9,7,5][d];ring={x:m.x,z:m.z,t:P.time,r:20+7*d,floor:surface()};P.sound('roar');P.shake=.7+.25*d;let gone=0;
 for(const f of near){
  if(f.boss){if(d>1){f.state='rest';f.wind=0;f.t=Math.max(f.t||0,.5+.35*d);f.open=Math.max(f.open||0,.4+.2*d)}continue}
  if(!K.reason(f)){f.fear=3.2;f.wind=0;gone++}else{f.state='rest';f.wind=0;f.t=Math.max(f.t||0,.55+.3*d)}
 }
 K.grow('press',gone?1:.5,6);P.ui.note(gone?gone===1?'One of them has somewhere else to be.':gone+' of them have somewhere else to be.':'They stop. They don’t know why.',1900)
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
 if(d>2&&foot())P.foes.forEach((f,i)=>{if((f.asleep||f.state==='under'||f.hidden)&&P.far(f.x,f.z)<70)l.push({id:'keel-far'+f.id,kind:'mark',x:f.x,z:f.z,size:2.2+.3*Math.sin(t*3+i),fill:.05,tint:'#cfe6ff'})});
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
