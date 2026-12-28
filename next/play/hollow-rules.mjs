// 087 · Mother Hollow. Serializable rules only, no rendering, game hooks or story.
// Caller supplies stable crew IDs and their known answers; never remove a real crew member.
// Use gameplay seconds (not visual time), copy only validated foe/Stray IDs; never give engine access to player abilities.
export const HOLLOW=Object.freeze({impostorSeconds:90,accusationLock:12,wrongTrust:1,swapSeconds:.9,copySeconds:8,surviveSeconds:25,windSeconds:1.1,recoverSeconds:1.5,maxHP:24});
const validID=x=>typeof x==='string'&&x.length>0&&x.length<=80;
const clamp=(x,l,h)=>Math.max(l,Math.min(h,x));
const seconds=dt=>Number.isFinite(dt)&&dt>0?Math.min(dt,120):0; // discard excessive suspended time
const random01=r=>clamp(Number.isFinite(r)?r:0,0,1-Number.EPSILON);
const tellNames=['answer','footprint','reflection'];
export function startImpostor(crew,roll=0){
 const ids=[...new Set((Array.isArray(crew)?crew:[]).filter(validID))];
 if(ids.length<2)return null;
 return {version:1,kind:'impostor',ids,falseID:ids[Math.floor(random01(roll)*ids.length)],time:0,lock:0,trustLost:0,evidence:{},result:null};
}
// Present the same observations on repeat, and only on actually available samples.
export function inspectCrew(s,id,tell,{available=true,answerKnown=false}={}){
 if(!s||s.result||!s.ids.includes(id)||!tellNames.includes(tell)||!available||tell==='answer'&&!answerKnown)return null;
 const suspicious=id===s.falseID;
 if(suspicious){s.evidence[id]??=[];if(!s.evidence[id].includes(tell))s.evidence[id].push(tell)}
 return {id,tell,suspicious};
}
export function accuseCrew(s,id){
 if(!s||s.result||!s.ids.includes(id)||s.lock>0)return {accepted:false};
 if(id===s.falseID){s.result='revealed';return {accepted:true,correct:true,trustLost:0}}
 s.lock=HOLLOW.accusationLock;s.trustLost+=HOLLOW.wrongTrust;
 return {accepted:true,correct:false,trustLost:HOLLOW.wrongTrust};
}
export function tickImpostor(s,dt){
 if(!s||s.result)return s;
 const n=seconds(dt);s.time=Math.min(HOLLOW.impostorSeconds,s.time+n);s.lock=Math.max(0,s.lock-n);
 if(s.time>=HOLLOW.impostorSeconds)s.result='vanished';return s;
}
// The returned copy is a descriptor, not a trigger. No raw executable ability data.
export function chooseHollowCopy({lastEnemy=null,captainPower=null,foeIDs=[],powerIDs=[],preferCaptain=false}={}){
 const foe=validID(lastEnemy)&&foeIDs.includes(lastEnemy)?{type:'enemy',id:lastEnemy}:null;
 const captain=validID(captainPower)&&powerIDs.includes(captainPower)?{type:'stray',id:captainPower}:null;
 return (preferCaptain?captain||foe:foe||captain)||{type:'body',id:'reach'};
}
function beginSwap(s,copy){s.state='swap';s.phaseTime=0;s.pending=copy;s.copy=null;s.copyLeft=0;s.face=(s.face+1)%4}
export function startHollowFight(options={}){
 const first=options.first!==false;
 const s={version:1,kind:'hollowFight',first,time:0,phaseTime:0,state:'idle',hp:HOLLOW.maxHP,copy:null,pending:null,copyLeft:0,face:0,cycle:0,result:null,hits:0};
 beginSwap(s,chooseHollowCopy(options));return s;
}
export function hollowCue(s){
 if(!s||s.result)return {kind:'idle',phase:0,face:s?.face??0,vulnerable:false};
 const duration=s.state==='swap'?HOLLOW.swapSeconds:s.state==='wind'?HOLLOW.windSeconds:s.state==='recover'?HOLLOW.recoverSeconds:HOLLOW.copySeconds;
 return {kind:s.state==='swap'?'swap':s.state==='wind'?'reach':s.state==='recover'?'look':'walk',phase:clamp(s.phaseTime/duration,0,1),face:s.face,vulnerable:s.state==='swap'};
}
// Tick returns discrete attack/swap events; no retroactive hit is applied to a player.
// Boundaries are exact and large frame gaps use only gameplay dt supplied by caller.
export function tickHollowFight(s,dt,options={}){
 const events=[];if(!s||s.result)return events;let left=seconds(dt);
 while(left>1e-8&&!s.result){
  const duration=s.state==='swap'?HOLLOW.swapSeconds:s.state==='walk'?HOLLOW.copySeconds:s.state==='wind'?HOLLOW.windSeconds:HOLLOW.recoverSeconds;
  const untilFirst=s.first?HOLLOW.surviveSeconds-s.time:Infinity;
  const step=Math.min(left,Math.max(0,duration-s.phaseTime),Math.max(0,untilFirst));
  s.time+=step;s.phaseTime+=step;left-=step;s.copyLeft=Math.max(0,s.copyLeft-step);
  if(s.copyLeft<=1e-8){s.copyLeft=0;s.copy=null}
  if(s.first&&s.time>=HOLLOW.surviveSeconds-1e-8){s.result='survived';s.state='ended';s.copy=s.pending=null;events.push({type:'survived'});break}
  if(s.phaseTime<duration-1e-8)break;
  s.phaseTime=0;
  if(s.state==='swap'){s.copy=s.pending;s.pending=null;s.copyLeft=HOLLOW.copySeconds;s.state='wind';events.push({type:'copy',copy:{...s.copy}})}
  else if(s.state==='wind'){events.push({type:'attack',copy:s.copy?{...s.copy}:{type:'body',id:'reach'}});s.state='recover'}
  else if(s.state==='recover'){
   if(s.copyLeft>HOLLOW.windSeconds){s.state='wind'}
   else{s.cycle++;beginSwap(s,chooseHollowCopy({...options,preferCaptain:s.cycle%2===1}));events.push({type:'swap',face:s.face})}
  }else{s.state='wind'}
 }
 return events;
}
export function strikeHollow(s,damage){
 if(!s||s.result||s.state!=='swap'||!Number.isFinite(damage)||damage<=0)return {hit:false,damage:0};
 const old=s.hp;s.hp=Math.max(s.first?1:0,s.hp-damage);const applied=old-s.hp;s.hits++;
 if(!s.hp){s.result='beaten';s.state='ended';s.copy=s.pending=null}
 return {hit:true,damage:applied,result:s.result};
}
export function leaveHollowFight(s){
 if(!s||s.result)return false;s.result='fled';s.state='ended';s.copy=s.pending=null;return true;
}
