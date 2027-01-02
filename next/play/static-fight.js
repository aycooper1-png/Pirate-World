'use strict';
// 202 · Static on Test Island. Story prerequisites are deliberately local to
// this signed encounter: no actual Ordo/Gale Abbey save flag or crew reward.
(function(g){
const S=Object.freeze({health:[18,27,36],touchTell:.9,hushTell:1.1,touchRange:7,halfCone:.62,hushRadius:11,hushTime:2.4,holdTime:1.2,step:5.1,shake:2}),names=Object.freeze(['vane','bell','bird']),reach=5;
const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z),valid=p=>Number.isFinite(p?.x)&&Number.isFinite(p?.z),turn=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a)),cap=x=>Math.max(0,Math.min(1,x));
function eligible({ordoFallen=false,defeated=false,abbeyMoving=false,likedChange=false}={}){return ordoFallen===true&&defeated===true&&abbeyMoving===true&&likedChange===true}
function create(x,z,tier=1){tier=Math.max(0,Math.min(2,tier|0));return {home:{x,z},pos:{x,z:z-8},face:0,tier,hp:S.health[tier],max:S.health[tier],stage:'locked',phase:'stand',age:0,rest:.9,attack:0,held:0,jumps:0,ordoFallen:false,defeated:false,abbeyMoving:false,likedChange:false,released:[],nodes:[{x:x-13,z:z+9},{x:x+13,z:z+9},{x,z:z-16}].map(p=>({...p,free:0}))}}
function unlock(s,explicit){if(!s||s.stage!=='locked'||explicit!==true)return false;s.ordoFallen=true;s.stage='duel';return true}
function defeat(s,proof){if(!s||s.stage!=='duel'||proof!==true||!s.ordoFallen)return false;s.defeated=true;s.stage=s.abbeyMoving?'show':'restore';s.phase='kneel';s.age=0;s.held=0;return true}
function release(s,i,m){if(!s||!['duel','restore'].includes(s.stage)||!Number.isInteger(i)||!s.nodes[i]||!valid(m)||s.released.includes(i))return false;
 // A normal engine hit supplies the struck object's contact point, not the player's location.
 if(dist(m,s.nodes[i])>reach)return false;s.released.push(i);if(s.stage==='duel'){s.phase='shaken';s.age=0;s.rest=S.shake}
 if(s.released.length===names.length){s.abbeyMoving=true;if(s.stage==='restore')s.stage='show'}return true}
function show(s,m,accepted){if(!s||s.stage!=='show'||!valid(m)||dist(m,s.home)>reach||accepted!==true||!s.abbeyMoving)return false;s.likedChange=true;s.stage='complete';s.phase='soft';return eligible(s)}
function hit(s,d){if(!s||s.stage!=='duel'||!Number.isFinite(d)||d<=0)return false;s.hp=Math.max(0,s.hp-d*(.25+.25*s.released.length));if(!s.hp)defeat(s,true);return true}
function jump(s){if(!s||s.held<=0)return false;if(++s.jumps>=3){s.held=0;s.jumps=0}return true}
function frozen(s,x,z){return s?.stage==='duel'&&s.phase==='hush'&&Number.isFinite(x)&&Number.isFinite(z)&&Math.hypot(x-s.pos.x,z-s.pos.z)<=S.hushRadius}
function stepTo(s,m,clear){const d=dist(s.pos,m);if(d<=4.2)return false;const n=Math.min(S.step,d-4.2),u=(m.x-s.pos.x)/d,v=(m.z-s.pos.z)/d;let moved=false;
 for(let t=.34;t<=n+.001;t+=.34){const x=s.pos.x+u*.34,z=s.pos.z+v*.34;if(!clear(x,z))break;s.pos={x,z};moved=true}return moved}
function advance(s,dt,m,{clear=()=>true,visible=()=>true,evade=false,air=false}={}){if(!s||!valid(m)||!Number.isFinite(dt)||dt<0)return [];dt=Math.min(dt,.1);const e=[];
 for(const i of s.released)s.nodes[i].free=cap(s.nodes[i].free+dt*2.5);s.held=Math.max(0,s.held-dt);if(!s.held)s.jumps=0;if(s.stage!=='duel')return e;
 s.age+=dt;
 if(s.phase==='stand'&&s.age>=s.rest){s.face=Math.atan2(m.x-s.pos.x,m.z-s.pos.z);const far=dist(s.pos,m)>8.5;
  if(far&&stepTo(s,m,clear)){s.phase='step';s.age=0;e.push('step')}
  else{s.phase=s.attack++%2?'hushTell':'touchTell';s.age=0;e.push(s.phase)}}
 else if(s.phase==='step'&&s.age>=.28){s.phase=s.attack++%2?'hushTell':'touchTell';s.face=Math.atan2(m.x-s.pos.x,m.z-s.pos.z);s.age=0;e.push(s.phase)}
 else if(s.phase==='touchTell'&&s.age>=S.touchTell){const d=dist(s.pos,m),a=Math.atan2(m.x-s.pos.x,m.z-s.pos.z);s.phase='touch';s.age=0;
  if(d<=S.touchRange&&Math.abs(turn(s.face,a))<=S.halfCone&&!air&&!evade&&visible(s.pos,m)){s.held=S.holdTime;s.jumps=0;e.push('caught')}else e.push('miss')}
 else if(s.phase==='hushTell'&&s.age>=S.hushTell){s.phase='hush';s.age=0;e.push('hush')}
 else if(s.phase==='touch'&&s.age>=.75||s.phase==='hush'&&s.age>=S.hushTime||s.phase==='shaken'&&s.age>=S.shake){s.phase='stand';s.age=0;s.rest=[1.3,1.05,.8][s.tier];e.push('open')}
 return e}
g.pirateStatic=Object.freeze({S,names,reach,eligible,create,unlock,defeat,release,show,hit,jump,frozen,advance,stepTo});
if(typeof Play==='undefined')return;
const P=Play,H=P.staticFight={on:false};let s=null,self=null,targets=[],told={};
const test=()=>P.test&&P.land()?.name==='Test Island'&&!P.cave&&!P.ship?.aboard;
const say=(k,msg)=>{if(!told[k]){told[k]=1;P.ui.note(msg,3000)}};
H.held=()=>!!(H.on&&test()&&s?.held>0&&!P.falling);H.jump=()=>{if(!H.held()||P.busy()||!jump(s))return false;P.sound('tap');P.ui.note(s.held?'Move your feet · '+(3-s.jumps)+' jumps left.':'Your legs are free.',900);return true};
H.frozen=(x,z)=>!!(H.on&&test()&&frozen(s,x,z));H.state=()=>s;H.foe=()=>self;H.nodes=()=>targets.slice();
const pace=P.pace,shove=P.shove;P.pace=(...a)=>H.held()?0:pace(...a);P.shove=(...a)=>H.held()?false:shove(...a);
H.stop=()=>{if(!H.on)return;H.on=false;P.engineFoe.gone(self);targets.forEach(P.engineFoe.gone);self=s=null;targets=[];P.ui.bar(null)};
H.start=(x,z,tier=1)=>{if(!test()||![x,z].every(Number.isFinite))return false;H.stop();for(const k of ['haganFight','magnusFight','brackenFight','hollowFight','unlitFight','idrisFight','osricFight','plumbFight','constantFight','fennTest'])P[k]?.stop();
 P.foes=[];P.shots=[];s=create(x,z,tier);H.on=true;told={};P.ui.note('Static remains loyal to Ordo. When Ordo has fallen, face him and return movement to the abbey.',4000);return true};
const wound=d=>{if(!hit(s,d))return false;P.sound('hit');if(s.defeated){P.engineFoe.gone(self);self=null;P.sound('win');P.ui.note(s.abbeyMoving?'The abbey moves again. Show him a change worth keeping.':'Static kneels. Free the remaining still things.',3000)}return true};
const liberate=i=>{if(!release(s,i,s.nodes[i]))return false;P.engineFoe.gone(targets[i]);targets[i]=null;P.sound('find');P.ui.note(s.abbeyMoving?'All three move again.':'Movement returns. Static is shaken.',1700);return true};
function retain(){if(!s||!H.on)return;
 if(s.stage==='duel'){self||=P.engineFoe({id:'static-keeper',kind:'static',boss:'Static',...s.pos,size:2.3,group:'test',wounded:wound});Object.assign(self,{...s.pos,rot:s.face,state:s.phase.endsWith('Tell')?'wind':'rest',wind:s.phase.endsWith('Tell')?Math.max(.01,cap(s.age/(s.phase==='touchTell'?S.touchTell:S.hushTell))):0});P.engineFoe.keep(self)}
 if(['duel','restore'].includes(s.stage))for(let i=0;i<s.nodes.length;i++)if(!s.released.includes(i)){targets[i]||=P.engineFoe({id:'static-still-'+names[i],kind:'stillthing',name:'Still '+names[i],x:s.nodes[i].x,z:s.nodes[i].z,size:1.5,group:'static-node',wounded:()=>liberate(i)});P.engineFoe.keep(targets[i])}
}
(P.giants||=[]).push(()=>H.on&&s?.stage==='duel'?self:null);
const offer=(label,fn)=>{if(!P.near||P.near.d>-1)P.near={label,d:-1,fn}};
P.parts.push({combat:true,tick(dt){if(!H.on)return;if(!test()||P.falling||dist(s.home,P.me())>85){H.stop();return}if(P.busy())return;const m=P.me();
 if(s.stage==='locked'&&dist(s.home,m)<=reach)offer('Test: Ordo has fallen',()=>{if(!unlock(s,true))return false;retain();P.ui.note('Strike the motionless vane, bell and bird to weaken Static. Leave his reach when he raises his hand.',3500);return true});
 if(s.stage==='duel'||s.stage==='restore'){retain();P.calm=0;for(const e of advance(s,dt,m,{clear:(x,z)=>P.land()===islandAt(x,z)&&!vista.blocked(x,z)&&!P.wallBetween(s.pos,{x,z}),visible:(a,b)=>!P.wallBetween(a,b),evade:!!P.dodge,air:jumpHeight()>1.2})){
  if(e==='touchTell'){P.sound('warn');say(e,'His hand is reaching for you. Leave the marked arc.')}
  if(e==='hushTell'){P.sound('warn');say(e,'His hands rise. Anything flying within the ring will hang still.')}
  if(e==='caught'){P.rollCancel?.();P.clearMotionRequest?.();P.push.x=P.push.z=0;P.ui.note('Your legs are held. Tap Jump three times, or wait.',1800)}
  if(e==='hush')P.sound('tap');
 }P.ui.bar(s.stage==='duel'?'Static · '+s.released.length+'/3 released':'Gale Abbey · '+s.released.length+'/3 moving',s.stage==='duel'?s.hp/s.max:s.released.length/3)}
 if(s.stage==='show'||s.stage==='complete')advance(s,dt,m);
 if(s.stage==='show'&&dist(s.home,m)<=reach)offer('Show him a change worth keeping',()=>{if(!show(s,P.me(),true))return false;P.ui.bar(null);P.sound('win');P.ui.note('The bells ring, the vane turns, and the birds move. Static is listening.',3500);return true});
 if(s.stage==='complete')P.ui.bar(null);
 },draw(l){if(!H.on||!s||!test())return;const kind=s.stage==='locked'?'stand':s.phase,span=kind==='hushTell'?S.hushTell:kind==='touchTell'?S.touchTell:kind==='shaken'?S.shake:kind==='hush'?S.hushTime:.75;
 l.push({id:'static-keeper-view',kind:'static',...s.pos,rot:s.face,cue:{kind,t:cap(s.age/span)}});
 for(let i=0;i<s.nodes.length;i++)l.push({id:'static-still-view-'+i,kind:'stillthing',what:names[i],x:s.nodes[i].x,z:s.nodes[i].z,free:s.nodes[i].free});
 if(s.stage==='locked'||s.stage==='show')l.push({id:'static-centre',kind:'mark',...s.home,size:4.5,tint:'#b1c8b2',fill:.5});
 if(kind==='touchTell')l.push({id:'static-touch-tell',kind:'lane',...s.pos,rot:s.face,size:S.touchRange,width:Math.sin(S.halfCone)*S.touchRange,tint:'#d9e9ee'});
 if(kind==='hushTell'||kind==='hush')l.push({id:'static-hush-ring',kind:'mark',...s.pos,size:S.hushRadius,tint:'#c9e8f1',fill:kind==='hush'?1:cap(s.age/S.hushTell)});
 if(s.held>0){const m=P.me();l.push({id:'static-held-legs',kind:'mark',...m,size:1.8,tint:'#c9e8f1',fill:s.held/S.holdTime})}
 }});
})(globalThis);
