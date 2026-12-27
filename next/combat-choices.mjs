// 028 mechanics sketch. Original fictional-game timings in seconds and trial
// world units. Not imported by Play. No localStorage or actual game mutation.
import {weapons as studyWeapons,input as studyInput,studyContact,guardStudy,guardCost,released} from './play/weapon-study.js';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const freeze=o=>{for(const v of Object.values(o))if(v&&typeof v==='object'&&!Object.isFrozen(v))freeze(v);return Object.freeze(o)};
// Adapt the six reviewed-for-study timings, never fork them. Seconds and
// radians serve the simulator; the original ms / degree envelope is retained.
const adapt=(m,mode='sweep')=>{
 const wind=m.contact/1000,active=Math.min(.11,(m.duration-m.contact)*.00045);
 return {name:m.name,wind,active,rest:m.duration/1000-wind-active,reach:m.reach,near:m.inner,arc:m.arc*Math.PI/360,damage:m.damage,poise:m.poise/10,cost:m.cost,mode,envelope:m}
};
const tuning={cutlass:{guard:.75,unlock:'Starter'},twins:{guard:.50,unlock:'Proposed port reward'},greatblade:{guard:.86,unlock:'Proposed late smith'},boathook:{guard:.68,unlock:'Proposed shipwright reward'},chain:{guard:.40,unlock:'Proposed salvage reward'},fists:{guard:.58,unlock:'Always available'}};
const kits=Object.fromEntries(Object.entries(studyWeapons).map(([k,w])=>[k,{name:w.name,weakness:w.weaker,...tuning[k],cuts:w.light.map(m=>adapt(m,k==='boathook'?'thrust':'sweep')),heavy:adapt(w.heavy,k==='boathook'?'thrust':'sweep')}]));
// Optional seventh kit for review, not part of #24's first-six tuning.
const bolt=(name,duration,contact,reach,inner,arc,damage,poise,cost)=>adapt({name,duration,contact,reach,inner,arc,damage,poise,cost},'bolt');
kits.pistol={name:'Signal pistol',guard:.30,weakness:'Single-shot recovery; poor in a crowd',unlock:'Proposed fleet reward',cuts:[
 bolt('Signal',1040,230,33,5,18,1.6,8,18),bolt('Second signal',1070,270,33,5,18,1.6,8,18),bolt('Last signal',1180,260,34,5,19,1.7,11,20)],heavy:bolt('Bright flare',1610,510,35,6,24,2.2,23,38)};
export const WEAPONS=freeze(kits);
export const ROLL_COST=studyInput.rollCost*.06;
export const TAP=studyInput.guardAt/1000, HEAVY=studyInput.heavyAt/1000, PARRY=studyInput.parryFor/1000, COMBO_GAP=.45;
const own=(o,k)=>Object.hasOwn(o,k);
export const weapon=k=>own(WEAPONS,k)?WEAPONS[k]:WEAPONS.cutlass;
export const duration=m=>m.wind+m.active+m.rest;
export const phase=(m,t)=>t<m.wind?'wind':t<m.wind+m.active?'contact':'recover';
export function canReach(m,d,angle,clear=true){
 return studyContact(m?.envelope,d,angle*180/Math.PI,!clear);
}
// Two touch or key actions and existing jump. Hold guard becomes active after
// TAP; a tap requests the existing 036 roll on release, never duplicates it.
export class Controls{
 constructor(){this.cancel()}
 cancel(){this.hold={strike:null,guard:null};this.guardAge=-1}
 down(key){if(!own(this.hold,key)||this.hold[key]!==null)return false;this.hold[key]=0;return true}
 step(dt){if(!Number.isFinite(dt)||dt<0)return;
  for(const k of Object.keys(this.hold))if(this.hold[k]!==null)this.hold[k]+=dt;
  this.guardAge=this.hold.guard===null||this.hold.guard<TAP?-1:this.hold.guard-TAP
 }
 up(key){
  if(!own(this.hold,key)||this.hold[key]===null)return null;
  const t=this.hold[key];this.hold[key]=null;
  if(key==='guard'){this.guardAge=-1;return released('defend',t*1000)}
  const result=released('strike',t*1000);return result==='quick'?'strike':result
 }
 get guarding(){return this.guardAge>=0}
 get parrying(){return this.guarding&&this.guardAge<PARRY}
}
// Simulation clock only: one contact per swing even if a long dt crosses it.
// One buffered input during recovery; no queued attacks after cancel.
export class WeaponFlow{
 constructor(k='cutlass'){this.set(k)}
 set(k){this.k=own(WEAPONS,k)?k:'cutlass';this.cancel()}
 cancel(){this.move=null;this.t=0;this.index=-1;this.gap=Infinity;this.queued=null;this.hit=false}
 next(action){const w=weapon(this.k);return action==='heavy'?w.heavy:w.cuts[this.move?(this.index+1)%3:this.gap<=COMBO_GAP?(this.index+1)%3:0]}
 start(action){
  if(action!=='strike'&&action!=='heavy')return false;
  if(this.move){if(phase(this.move,this.t)!=='recover'||this.queued)return false;this.queued=action;return true}
  const w=weapon(this.k);
  this.index=action==='heavy'?-1:this.gap<=COMBO_GAP?(this.index+1)%3:0;
  this.move=action==='heavy'?w.heavy:w.cuts[this.index];this.t=0;this.hit=false;return true
 }
 step(dt){
  const out=[];if(!Number.isFinite(dt)||dt<=0)return out;
  while(dt>1e-10){
   if(!this.move){this.gap+=dt;break}
   const m=this.move,end=duration(m),from=this.t,d=Math.min(dt,end-from);this.t+=d;dt-=d;
   if(!this.hit&&this.t+1e-9>=m.wind){this.hit=true;out.push({type:'contact',move:m})}
   if(this.t+1e-9>=end){const q=this.queued;this.move=null;this.t=0;this.queued=null;this.gap=0;out.push({type:'finish',move:m});if(q)this.start(q)}
   else break
  }
  return out
 }
}
// Incoming threat profiles. A different sign and outline, not just colour.
// 'air' ignores guard but can be jumped or dodged. 'heavy' can consume brace.
const blow=(name,wind,rest,reach,arc,damage,poise,tell,kind='normal')=>({name,wind,rest,reach,arc,damage,poise,tell,kind});
export const MOVES=freeze({
 jab:blow('Jab',.44,.62,8,.58,1,1.0,'Point'),
 cross:blow('Cross cut',.67,.70,10,1.2,1.2,1.65,'Fan'),
 answer:blow('Answer',.56,.83,10,.8,1.4,1.85,'Point'),
 crush:blow('Crush',1.08,1.15,12,1.25,2.2,3.3,'Double fan','heavy'),
 ring:blow('Ground ring',1.12,1.30,13,Math.PI,1.85,3,'Ring','air'),
 lunge:blow('Lunge',.82,1.05,16,.38,1.8,2.4,'Long lane','heavy'),
 shot:blow('Signal shot',.90,1.4,28,.25,1.4,1.3,'Line'),
 low:blow('Low sweep',.79,1.0,11,1.45,1.3,1.6,'Low ring','air'),
 feint:blow('False start',.83,.75,9,.72,1.25,1.4,'Broken fan'),
 hook:blow('Hook turn',.70,.92,11,1.38,1.3,2.2,'Curved fan'),
 chase:blow('Chase',.61,.80,10,.60,1.15,1.25,'Lane')
});
const style=(name,stance,open,normal,low,taunt,poise,tier,miss)=>({name,stance,open,normal,low,taunt,poise,tier,miss});
export const STYLES=freeze({
 cutter:style('Company cutter','Square, uniform still','cross',['cross','jab','answer'],['answer','lunge'],'In order, please.',5,1,'answer'),
 gunner:style('Gunner','Sideways, keeps distance','shot',['shot','jab'],['chase','shot'],'Back from the rail!',3.2,1,'jab'),
 wrecker:style('Wrecker','Forward, loose shoulders','chase',['chase','hook','cross'],['hook','crush'],'The quay is ours!',4.3,1,'chase'),
 brute:style('Brute','Set feet, raised shoulders','crush',['crush','ring','cross'],['ring','crush'],'Here I stand.',8,2,'ring'),
 duelist:style('Duelist','Narrow side stance','jab',['jab','feint','answer'],['feint','lunge'],'Again, if you please.',5.2,2,'feint'),
 guard:style('Guard','Braced behind weapon','answer',['answer','cross','jab'],['cross','hook'],'No farther.',6.3,1,'cross'),
 monk:style('Monk','Open palms, quiet feet','low',['low','jab','chase'],['hook','low'],'Breathe, then move.',4.8,2,'low'),
 hunter:style('Hunter','Keeps an outside lane','shot',['shot','lunge','chase'],['lunge','shot'],'That was close.',4,2,'shot'),
 inspector:style('The Night Inspector','Motionless until a decision','feint',['feint','answer','lunge'],['answer','crush','feint'],'Let us be exact.',7.5,3,'lunge'),
 still:style('The Still Man','Wide stance, slowly gathers weight','ring',['ring','crush','hook'],['crush','ring','lunge'],'Now you notice.',10,2,'crush'),
 abbot:style('The First Abbot','One hand folded, one open','answer',['answer','low','jab'],['low','feint','answer'],'Listen to the floor.',7.4,3,'jab'),
 whistler:style('The Whistler','Hums in a three-beat sway','lunge',['lunge','hook','feint'],['feint','lunge','jab'],'You missed the third beat.',7,3,'hook')
});
const names=freeze({'The Night Inspector':'inspector','The Still Man':'still','The First Abbot':'abbot','The Whistler':'whistler'});
export const styleFor=(kind,name)=>(own(names,name)?names[name]:null)|| (own(STYLES,kind)?kind:'cutter');
export function chooseMove(s,turn,hpRatio=1,d=8,lastMiss=false){
 const seq=hpRatio<.35?s.low:s.normal;
 if(lastMiss&&hpRatio>=.35&&own(MOVES,s.miss))return s.miss;
 if(turn===0&&hpRatio>=.35)return own(MOVES,s.open)?s.open:seq[0];
 const i=(Math.max(0,Math.floor(turn)-1))%seq.length,chosen=seq[i];
 if(d>18&&seq.includes('shot'))return 'shot';
 return chosen
}
export function threat(id,tier=1){
 const m=own(MOVES,id)?MOVES[id]:MOVES.jab;tier=Number.isFinite(tier)?clamp(Math.round(tier),1,3):1;const factor=[1,1,.88,.79][tier];
 return {...m,wind:m.wind*factor,rest:m.rest*(tier===1?1.12:tier===3?.86:1)}
}
export function resolveIncoming({move,controls,weaponId='cutlass',angle=0,dodging=false,jumping=false,brace=6}){
 const n=clamp(Number.isFinite(brace)?brace:0,0,6);
 if(dodging||(jumping&&move.kind==='air'))return {type:'evade',damage:0,brace:n};
 if(move.kind==='air')return {type:'hit',damage:move.damage,brace:n};
 const held=controls.guarding?(controls.guardAge+TAP)*1000:0,pressure=move.poise*(move.kind==='heavy'?1.55:1),balance=n/6*100;
 const outcome=guardStudy(held,angle*180/Math.PI,balance,pressure);
 if(outcome==='hit')return {type:'hit',damage:move.damage,brace:n};
 if(outcome==='parry')return {type:'parry',damage:0,brace:Math.max(0,n-studyInput.parryCost*.06)};
 if(outcome==='break')return {type:'break',damage:move.damage*.85,brace:0};
 return {type:'block',damage:move.damage*(1-weapon(weaponId).guard),brace:Math.max(0,n-guardCost(pressure)*.06)}
}
export function hitPoise(current,max,m,open=false){
 const p=clamp(current-m.poise*(open?1.25:1),0,max);
 return {poise:p,broken:p===0,open:p===0?1.35:0}
}
// One enemy owns its wind/contact slot; FIFO gives surrounding attackers turns.
// Owner releases on contact, defeat, abort or leaving the arena.
export class AttackSlots{
 constructor(){this.owner=null;this.wait=[]}
 request(id){if(id===null||id===undefined)return false;if(this.owner===id)return true;
  if(!this.wait.includes(id))this.wait.push(id);
  if(this.owner===null&&this.wait[0]===id){this.owner=this.wait.shift();return true}return false}
 release(id){if(this.owner===id)this.owner=null;this.wait=this.wait.filter(k=>k!==id)}
 retain(ids){const live=new Set(ids);if(!live.has(this.owner))this.owner=null;this.wait=this.wait.filter(k=>live.has(k))}
}
