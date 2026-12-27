// Isolated event clock for 027. Later Play.tick drives this, so a pause,
// defeat, ship transition, dodge or reset can cancel pending contact. Never
// use real-time setTimeout for a hit.
import {ATTACKS} from './combat-pose.js';
export class AttackTimeline{
 constructor(attacks=ATTACKS){this.attacks=attacks;this.cancel()}
 configure(attacks){if(this.active||!Array.isArray(attacks)||attacks.length!==5)return false;this.attacks=attacks;return true}
 cancel(){this.index=-1;this.elapsed=0;this.hit=false;this.queued=false;this.chainIn=false}
 get active(){return this.index>=0}
 get phase(){return this.active?this.elapsed/this.attacks[this.index].seconds:0}
 start(index=0){
  if(this.active||!this.attacks[index])return false;
  this.index=index;this.elapsed=0;this.hit=false;this.queued=false;this.chainIn=index===4;return true
 }
 buffer(){
  if(!this.active||this.index>1||this.queued||this.phase<.25)return false;
  this.queued=true;return true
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
