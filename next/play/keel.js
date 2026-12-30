'use strict';
// 098 Spirit · five depths. Save migration and progression rules in spirit-rules.mjs.
{
const P=Play,K=P.keel={},R=globalThis.pirateSpiritRules;
const sides={
 listen:{name:'Spirit Sense',of:'Feel who strikes next, see through walls, and perceive a blow before it lands.',wake:['You were out of the way before you knew why.','You hear the breath they take first.','Walls no longer hide them.','The whole island seems to breathe, and time stretches.','You saw the blow before it happened.']},
 hold:{name:'Warrior’s Spirit',of:'Your arms and blade grow hard; even a guard or armour can give way.',wake:['You didn’t step back.','The heavy blade rings with your will.','Every cut can carry it, at the cost of balance.','Your will reaches beyond the steel.','The blow lands inside the armour.']},
 press:{name:'King’s Spirit',of:'Guard and stand still: your will meets theirs.',wake:['One of them looked away.','The weakest cannot stand.','The ones fighting you feel it from far away.','Two wills meet and the air cracks.','It is in the blade now.']}};
const data=()=>R.migrate(P.save),depth=K.depth=k=>R.sides.includes(k)?R.tier(data()[k]):0;
K.names=R.names;K.of=R.of;K.whole=()=>R.sides.every(k=>depth(k)===5);
K.page=()=>{const l=R.sides.filter(k=>depth(k));return l.length?'<h4>Spirit</h4>'+l.map(k=>'<p><b>'+sides[k].name+'</b> · '+K.names[depth(k)]+'<br><span class="dim">'+sides[k].of+'</span></p>').join(''):''};
K.testTier=(k,n)=>{if(!P.test||!R.sides.includes(k))return false;data()[k]=R.tier(n);if(k==='listen')delete data().legacyForesee;P.keep();return true};
const load=P.load;if(load)P.load=(...a)=>{const y=load(...a);data();return y};
const pay=n=>{if(!n)return true;if(!Number.isFinite(P.cutlassBalance)||P.cutlassBalance<n)return false;P.cutlassBalance-=n;P.cutlassBalanceUntil=P.time+1.2;return true};
const surface=()=>P.cave?.plan?.boarding?'deck':P.cave?'cave':'land';
const foot=()=>!!(P.cave||P.land())&&(!P.ship?.aboard||!!P.cave?.plan?.boarding)&&!P.ship?.trip&&!P.ride&&!P.knockFlight&&!P.knockPerch;
const hostile=f=>f&&f.hp>0&&!f.hidden&&!f.asleep&&!f.friendly&&!f.ally&&!f.neutral&&f.state!=='under'&&!f.fear;
// Encounter ledger. Learning only after victory, never while farming a block,
// running away, repeatedly loading, or standing in front of a harmless NPC.
let fight=null,quiet=0;
const scope=()=>[P.save,P.land(),P.cave];
const same=(a,b)=>a.every((v,i)=>v===b[i]);
function active(){return P.foes.filter(f=>hostile(f)&&!f.engine&&P.far(f.x,f.z)<62)}
// Bosses with an engine of their own (Bracken, the Unlit) count for what a fight teaches. Nothing here strikes or stops them.
function giants(){return (P.giants||[]).map(q=>q()).filter(f=>f&&P.far(f.x,f.z)<90)}
function observe(f){
 if(!P.on||P.roam||P.test||P.falling||!foot()||P.busy())return null;
 const big=giants(),seen=[...active(),...big.filter(f=>f.hp>0)];if(f&&hostile(f)&&P.foes.includes(f)&&P.far(f.x,f.z)<62&&!seen.includes(f))seen.push(f);
 if(fight)for(const f of big)if(!(f.hp>0)&&fight.actors.has(f)&&!fight.beaten.includes(f)){fight.won=true;fight.beaten.push(f)}
 if(!seen.length)return fight;
 const here=scope();if(!fight||!same(fight.scope,here))fight={...R.newFight(),scope:here,actors:new Set()};
 const defending=[P.tale?.side,P.tale?.now].find(c=>c?.def?.do==='defend'&&c.step);if(defending&&seen.some(f=>f.group==='step'))fight.defend={c:defending,step:defending.step};
 for(const a of seen)fight.actors.add(a);
 if(P.save.hp>0&&P.save.hp<=P.hearts()*.4)fight.near=true;
 quiet=0;return fight;
}
function promiseRise(){
 if(!fight)return;const e=fight;fight=null;quiet=0;
 if(!e.won||!e.protect&&[...e.actors].some(f=>f.hp>0&&!(f.fear>0&&f.spiritRouted)))return;
 const gain=R.rising(P.save,e);if(!gain)return;
 const {side:k,depth:n}=gain,s=sides[k];data()[k]=n;
 P.save.hard=(P.save.hard||0)+1;P.keep();P.sound('strand');P.shake=Math.max(P.shake,.35);
 P.log('Spirit',s.wake[n-1]+' ('+s.name+' · '+K.names[n]+')');P.ui.note(s.name+' · '+K.names[n],3000);P.keep();
}
K.protect=()=>{if(fight&&fight.near&&(fight.stand||fight.dodge||fight.won)){fight.protect=true;fight.won=true}}; // completed real defence objective, while at risk
const roll=P.rollEvade;if(roll)P.rollEvade=(...a)=>{
 const y=roll(...a);if(y){const e=observe();if(e)e.dodge=true;if(depth('listen')>=4)thick=Math.max(thick,.6)}return y
};
let ear=null,thick=0,foresaw=-99;
const evade=P.evade;if(evade)P.evade=(...a)=>{const e=observe();if(e)e.dodge=true;if(depth('listen')>=4)thick=Math.max(thick,.6);return evade(...a)};
const foresee=o=>{
 if(!(depth('listen')===5||data().legacyForesee)||!o.from||o.air||P.time-foresaw<12||!foot()||!hostile(o.from))return false;
 const c=R.contest(depth('listen'),K.of(o.from).listen);if(K.of(o.from).listen&&(!c.wins||!pay(c.cost)))return false;
 foresaw=P.time;const m=P.me(),a=Math.atan2(m.x-o.from.x,m.z-o.from.z)+1.2;P.shove(Math.sin(a)*6,Math.cos(a)*6);P.safe=Math.max(P.safe,.7);o.from.open=Math.max(o.from.open||0,.9);o.from.dodged=true;
 P.evade?.();P.ui.flash('#cfe6ff',.35);P.ui.note('You had already seen it.',1300);return true
};
K.slow=()=>thick>0?[1,1,.65,.5,.38,.32][depth('listen')]:1;
// ---- Warrior's Spirit
let held=-20,quake=null,shine=-9;
const block=P.cutlassBlock;if(block)P.cutlassBlock=(n,from,air)=>{
 const before=P.cutlassBalance,guarding=P.cutlassGuard?.(),e=from&&observe(from),y=block(n,from,air);
 if(y){if(e){e.stand=true;if(R.best(from)>=5)e.strong=true}return y}
 const d=depth('hold'),c=R.contest(d,K.of(from).hold);
 if(guarding&&!P.cutlassGuard?.()&&from&&!air&&d&&c.wins&&foot()&&!walking&&P.time-held>R.blockRest(d)){
  // The broken guard is a limited exception; a one-tier contest consumes additional balance.
  if(before<c.cost)return false;
  held=P.time;P.cutlassBalance=Math.max(0,Math.max(6,before*.3)-c.cost);P.cutlassBalanceUntil=P.time+1.2;
  if(e){e.stand=true;if(R.best(from)>=5)e.strong=true}const m=P.me(),y0=P.ground(m.x,m.z);quake={x:m.x,z:m.z,t:P.time,r:12+3*d,floor:surface()};
  P.sound('crack');P.sound('breaker');P.shake=1+.18*d;vista.stage.burst(m.x,y0+.6,m.z,26,'#cbb9a0',13,8,.9);
  for(const f of active())if(P.far(f.x,f.z)<quake.r&&!f.boss&&R.best(f)<d){f.state='rest';f.wind=0;f.t=Math.max(f.t||0,.9+.15*d);f.open=Math.max(f.open||0,.6)}
  P.ui.note('It went through you, into the ground.',1500);return true}
 return y
};
const hurt=P.hurt;P.hurt=(n,why,o={})=>{
 const e=o.from&&observe(o.from),before=P.save.hp,falls=P.save.falls;
 if(P.safe<=0&&!P.busy()&&before>0&&foresee(o)){if(e)e.dodge=true;return false}
 const d=depth('listen'),h=depth('hold'),slack=o.from&&['slack','shade','drowned','bride'].includes(o.from.kind),foe=K.of(o.from);
 if(d&&slack){n*=[1,.85,.75,.5,.35,.3][d];if(d>=2)P.slow=0}
 if(h&&o.from&&h>=foe.hold)n*=R.defense(h);
 // Let existing power adapters see a stronger Spirit blow, but never leave
 // synthetic flags on an enemy or change environmental/projectile rules.
 const mark=o.from&&foe.hold>=2&&foe.hold>h,old=mark?{spirit:o.from.spirit,copperCounter:o.from.copperCounter}:null;
 if(mark){o.from.spirit=true;o.from.copperCounter=true}
 let y;try{y=hurt(n,why,o)}finally{if(mark)for(const k of Object.keys(old)){if(old[k]===undefined)delete o.from[k];else o.from[k]=old[k]}}
 if(y&&e&&fight===e&&P.save.falls===falls&&P.save.hp>0){if(!walking&&o.from){e.stand=true;if(R.best(o.from)>=5)e.strong=true}if(P.save.hp<=P.hearts()*.4)e.near=true}
 return y
};
const mist=new Set(['slack','shade','drowned','bride','wisp','jelly','slime']);
K.iron=index=>{const d=depth('hold');return foot()&&(d>=3||d>=2&&index===4)?d:0};
K.reach=index=>foot()?R.reach(depth('hold'),index):0;
let cut=null;
const wound=P.wound;
P.wound=(f,n,heavy,timed=false,source)=>{
 const e=observe(f),before=f.hp,c=cut?.f===f?cut:null;
 // Scripted bosses own their hit rules. Preserve the actual attack source
 // through this wrapper; they still count in the encounter ledger.
 if(f.engine){const y=wound(f,n,heavy,timed,source);if(before>0&&f.hp<=0&&e){e.won=true;e.beaten.push(f)}return y}
 if(c&&before>0&&!f.safe){
  const guard=f.guarded;
  if(c.iron.on)f.guarded=9;
  const factor=c.iron.bonus*(c.iron.on&&mist.has(f.kind)?1.5:1);
  // These optional foe fields are for element/armour-bearing opponents. Boss
  // scripted objectives and invulnerability still cannot be bypassed.
  const resistance=c.iron.pierce?1:Math.max(0,Math.min(1,Number.isFinite(f.resistance)?f.resistance:1));
  const amount=n*factor*resistance*(f.elemental&&!c.iron.on?0:1);
  let y;if(amount>0)y=wound(f,amount,heavy,timed,source);
  if(!(f.hp<before))f.guarded=guard;else if(c.iron.on){pay(c.iron.cost);c.hit=true}
  if(before>0&&f.hp<=0&&e){e.won=true;e.beaten.push(f)}
  return y
 }
 const y=wound(f,n,heavy,timed,source);
 if(before>0&&f.hp<=0&&e){e.won=true;e.beaten.push(f)}
 return y
};
const sword=P.cutlassWound;if(sword)P.cutlassWound=(f,index,echo,weapon)=>{
 if(!foot()||!hostile(f))return sword(f,index,echo,weapon);
 const d=depth('hold'),iron=R.iron(d,index,K.of(f).hold,P.cutlassBalance);
 if(K.of(f).hold>=d&&d>0)iron.bonus=1;
 const c={f,iron,hit:false},previous=cut;cut=c;
 let y;try{y=sword(f,index,echo,weapon)}finally{cut=previous}
 if(c.hit){const y0=P.ground(f.x,f.z);vista.stage.burst(f.x,y0+3,f.z,9+3*d,'#ffb45e',12,7,.4);P.sound('counter');shine=P.time}
 return y
};
K.shine=()=>P.time-shine<.45?1-(P.time-shine)/.45:P.cutlassProgress?.()&&depth('hold')>=2?P.cutlassProgress():0;
// ---- The crew holds you up, once in a while. Not Spirit: friends. The more of them, the sooner again.
const fall=P.fall;P.fall=why=>{
 const crew=P.save.crew||[],d=crew.length>7?3:crew.length>3?2:crew.length?1:0;
 if(!P.roam&&!P.falling&&d&&crew.length&&P.save.secs-(P.save.caughtAt??-1e9)>[0,600,360,200][d]){
  P.save.caughtAt=P.save.secs;// kept: opening the game again doesn't bring them back sooner
  const who=P.crew[P.pick(crew)];P.save.hp=Math.min(P.hearts(),d);P.safe=3;P.sound('win');P.ui.flash('#fff0c0',.5);P.ui.stats();const m=P.me();vista.stage.burst(m.x,P.ground(m.x,m.z)+3,m.z,30,'#ffe6a8',8,9,1);
  for(const f of P.foes)if(!f.boss&&!f.engine&&P.far(f.x,f.z)<20){f.state='rest';f.wind=0;f.t=1.4}
  P.ui.note(P.short(who.name)+': “Up. *Up.* Not today.”',2600);P.keep();return}
 return fall(why)
};
// A real defeat (including a crew rescue) ends the attempt, not learned Spirit.
const beaten=P.fall;P.fall=why=>{fight=null;quiet=0;return beaten(why)};
// ---- King's Spirit
let still=0,ring=null,rested=0;
const blade=P.cutlassWound;if(blade)P.cutlassWound=(f,index,...a)=>{
 const y=blade(f,index,...a);if(!y||index!==4||depth('press')<5||P.time<rested||!foot()||!pay(18))return y;
 rested=P.time+4;ring={x:f.x,z:f.z,t:P.time,r:17,floor:surface()};P.sound('breaker');P.shake=1.4;
 for(const o of active())if(o!==f&&Math.hypot(o.x-f.x,o.z-f.z)<17&&R.best(o)<5&&!P.wallBetween?.(f,o))P.wound(o,1.6,true);
 return y
};
function press(){
 const d=depth('press'),m=P.me(),near=active().filter(f=>P.far(f.x,f.z)<(d?R.radius(d):24));
 if(!near.length)return;
 const e=observe();if(e&&near.some(f=>R.best(f)>=Math.max(2,d+1)||f.boss))e.strong=true;
 if(!d||!pay(d===1?14:26))return;
 rested=P.time+[0,10,9,8,7,5][d];ring={x:m.x,z:m.z,t:P.time,r:R.radius(d),floor:surface()};P.sound('roar');P.shake=.7+.18*d;P.ui.flash('#5a2f6e',.25+.07*d);
 let dropped=0,clash=0;
 for(const f of near){
  const action=R.crown(d,f),gap=d-R.best(f);
  if(d>=4&&R.best(f)>=3&&gap<=1)clash++;
  if(action==='drop'){
   f.spiritRouted=true;P.wound(f,999,true);if(f.hp<=0)dropped++;continue;
  }
  if(action==='hesitate'||action==='falter'&&(gap>1||pay(8))){
   f.state='rest';f.wind=0;f.t=Math.max(f.t||0,action==='hesitate'?.9:1.5);f.open=Math.max(f.open||0,.4)
  }
 }
 if(clash){P.sound('breaker');P.shake=1.8;P.ui.flash('#d9b8f0',.28)}
 P.ui.note(clash?'Two wills meet, and the air cracks.':dropped?dropped+' fall where they stand.':'They hesitate.',1900)
}
P.parts.push({combat:true,tick(dt){
 if(!P.on||P.roam)return;
 if(fight&&(!same(fight.scope,scope())||P.falling||!foot())){fight=null;quiet=0}
 if(!P.busy()&&foot()){
  const e=observe();if(e&&P.save.hp>0&&P.save.hp<=P.hearts()*.4&&(active().length||giants().some(f=>f.hp>0)))e.near=true;
  if(fight&&!active().length&&!giants().some(f=>f.hp>0)&&(!fight.defend||fight.defend.c.step!==fight.defend.step)&&(quiet+=dt)>=1.6)promiseRise();
 }
 const d=depth('listen'),m=P.me();thick=Math.max(0,thick-dt);
 let next=null,best=.42;if(d>=2&&foot())for(const f of active())if(f.wind>best&&f.state==='wind'&&P.far(f.x,f.z)<30&&(d>=3||!P.wallBetween?.(m,f))){best=f.wind;next=f}
 if(next&&next!==ear){thick=.16+.07*d;P.sound('tap')}ear=d>=2?next:null;
 const g=P.cutlassGuard?.()&&foot()&&!walking&&!P.busy()&&P.time>rested;still=g?still+dt:0;if(still>.95){still=-9;press()}if(!g)still=0;
},draw(l,t){
 if(!P.on||P.roam)return;const d=depth('listen'),m=P.me();
 if(d>=2&&ear&&P.foes.includes(ear))l.push({id:'keel-ear',kind:'keel-listen',x:ear.x,z:ear.z,rot:Math.atan2(m.x-ear.x,m.z-ear.z),span:Math.max(2.65,3.05*ear.size),phase:ear.wind});
 if(d>=2&&foot()){
  const beat=(t%6)/2.4,far=[0,0,46,80,260,260][d],k=d>=4?1:beat<1?Math.sin(beat*Math.PI):0,visible=f=>P.far(f.x,f.z)<=far&&P.far(f.x,f.z)>=9&&(d>=3||!P.wallBetween?.(m,f));
  if(k>.05){
   P.foes.forEach((f,i)=>{if(!hostile(f)||!visible(f)||f===ear)return;l.push({id:'keel-far'+f.id,kind:'mark',x:f.x,z:f.z,size:(1.9+.25*Math.sin(t*3+i))*k*(f.size||1),fill:.05,tint:'#ff8a7a'})});
   for(const [n,p] of Object.entries(P.tale.now?.people||{}))if(!p.gone&&visible(p))l.push({id:'keel-kin'+n,kind:'mark',x:p.x,z:p.z,size:1.8*k,fill:.05,tint:'#cfe6ff'})
  }
 }
 const floor=surface();
 for(const [id,q,kind,life] of [['keel-quake',quake,'keel-crack',.7],['keel-press',ring,'keel-front',.85]]){
  const age=q?P.time-q.t:Infinity;
  if(age>=0&&age<life&&q.floor===floor&&P.far(q.x,q.z)<95)l.push({id,kind,x:q.x,z:q.z,radius:q.r,phase:age/life,floor})
 }
 if(still>.25&&P.foes.length&&depth('press'))l.push({id:'keel-still',kind:'keel-inhale',x:m.x,z:m.z,radius:6.7,phase:Math.min(1,still/.95),floor})
}});
}
