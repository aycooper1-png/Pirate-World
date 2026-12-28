// Isolated event clock for 027. Later Play.tick drives this, so a pause,
// defeat, ship transition, dodge or reset can cancel pending contact. Never
// use real-time setTimeout for a hit.
import {ATTACKS} from './combat-pose.js';
// Seconds: how early the next cut can be queued and how far past blade
// contact a committed light cut may yield to a defensive action.
export const INPUT_TIMING=Object.freeze({
 cutlass:Object.freeze({buffer:.30,roll:.040,guard:.055}),
 twins:Object.freeze({buffer:.23,roll:.025,guard:.045}),
 greatblade:Object.freeze({buffer:.38,roll:.090,guard:.115})
});
const timing=id=>INPUT_TIMING[id]||INPUT_TIMING.cutlass;
export class AttackTimeline{
 constructor(attacks=ATTACKS,weapon="cutlass"){this.attacks=attacks;this.weapon=weapon;this.cancel()}
 configure(attacks,weapon=this.weapon){if(this.active||!Array.isArray(attacks)||attacks.length!==5)return false;this.attacks=attacks;this.weapon=weapon;return true}
 cancel(){this.index=-1;this.elapsed=0;this.hit=false;this.queued=false;this.chainIn=false}
 get active(){return this.index>=0}
 get phase(){return this.active?this.elapsed/this.attacks[this.index].seconds:0}
 start(index=0){
  if(this.active||!this.attacks[index])return false;
  this.index=index;this.elapsed=0;this.hit=false;this.queued=false;this.chainIn=index===4;return true
 }
 buffer(){
  if(!this.active||this.index>1||this.queued||this.phase<.05||this.attacks[this.index].seconds-this.elapsed>timing(this.weapon).buffer+1e-9)return false;
  this.queued=true;return true
 }
 clearBuffer(){this.queued=false}
 get bufferSeconds(){return timing(this.weapon).buffer}
 canRecover(kind='roll'){
  if(!this.active||!this.hit||this.index>2)return false;
  const p=this.attacks[this.index];
  return this.elapsed>=p.seconds*p.impact+timing(this.weapon)[kind]-1e-9
 }
 // Return a bounded ordered list of simulation events; zero dt does nothing.
 advance(dt){
  const events=[];if(!Number.isFinite(dt)||dt<=0)return events;
  while(this.active&&dt>0){
   const p=this.attacks[this.index],left=p.seconds-this.elapsed,step=Math.min(left,dt),prior=this.elapsed;
   this.elapsed+=step;dt-=step;
   const impact=p.seconds*p.impact;
   if(!this.hit&&prior<impact&&this.elapsed>=impact){this.hit=true;events.push({type:'impact',index:this.index})}
   if(this.elapsed>=p.seconds-1e-9){
    const from=this.index,next=this.queued&&from<2?from+1:-1;
    events.push({type:'finish',index:from});
    this.cancel();
    if(next<0)break;
    this.index=next;this.chainIn=true;events.push({type:'start',index:next})
   }
  }
  return events
 }
}
