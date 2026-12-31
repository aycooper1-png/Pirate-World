// Test-Island duel movement contract. Original Keep 120 character.
// No story/recruitment, no Stray. All distances are game world units.
// Provisional values are exposed for later arena balance/QC.
import {springPlan,springAt,counterWindow} from './magnus-study.mjs';
export const DUEL=Object.freeze({health:34,bow:.8,measure:.58,tell:.54,lunge:.26,lungeRecover:.68,springTell:.45,springRecover:.55,lungeAdvance:3.0,rapierReach:6.0,lungeWidth:1.15,damage:2});
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const unit=(a,b)=>{const d=distance(a,b);return d>.001?{x:(b.x-a.x)/d,z:(b.z-a.z)/d}:null};
const point=(a,d,r)=>({x:a.x+d.x*r,z:a.z+d.z*r});
const segmentDistance=(p,a,b)=>{const x=b.x-a.x,z=b.z-a.z,u=clamp(((p.x-a.x)*x+(p.z-a.z)*z)/(x*x+z*z||1),0,1);return distance(p,{x:a.x+x*u,z:a.z+z*u})};
export function startDuel(pos){return {hp:DUEL.health,phase:'bow',age:0,pos:{...pos},face:0,lift:0,attacks:0,side:1,plan:null,hit:false,invited:true}}
function phase(s,p){s.phase=p;s.age=0}
export function woundDuel(s,amount,playerLift=0){
 if(!Number.isFinite(amount)||amount<=0||s.phase==='done'||s.phase==='bow'||s.hp<=0)return 0;
 if(s.phase==='spring'&&Math.abs(s.lift-playerLift)>3)return 0;
 const d=Math.min(s.hp,Math.min(8,amount)*(s.phase==='recover'?1.2:1));s.hp-=d;if(s.hp<=0)phase(s,'done');return d;
}
export function advanceDuel(s,dt,player,clear=()=>true){
 if(!Number.isFinite(dt)||dt<=0||s.phase==='done')return [];
 const events=[];let remain=dt;
 // Small fixed simulation substeps prevent skipping the committed rapier
 // contact or touchdown during a slow frame. Player position is this step's.
 while(remain>1e-8&&s.phase!=='done'){
  const step=Math.min(.025,remain);remain-=step;s.age+=step;
  const dir=unit(s.pos,player);
  if(s.phase==='bow'){if(s.age>=DUEL.bow){phase(s,'measure');events.push({kind:'salute'})}continue;}
  if(s.phase==='measure'){
   if(dir)s.face=Math.atan2(dir.x,dir.z);
   if(!dir||s.age<DUEL.measure)continue;
   const d=distance(s.pos,player);let jump=null;
   if(d<=14&&(s.attacks%3===2||d>DUEL.rapierReach+DUEL.lungeAdvance)){
    jump=springPlan(s.pos,player,s.side,clear)||springPlan(s.pos,player,-s.side,clear);
   }
   if(jump){s.plan=jump;s.side=-jump.side;phase(s,'springTell');events.push({kind:'spring-tell',land:jump.land});}
   else if(d<=DUEL.rapierReach+DUEL.lungeAdvance){let end=point(s.pos,dir,DUEL.lungeAdvance);if(!clear(end.x,end.z,.95))end={...s.pos};s.plan={from:{...s.pos},end,direction:dir};s.hit=false;phase(s,'tell');events.push({kind:'lunge-tell',from:s.pos,tip:point(end,dir,DUEL.rapierReach)});}
   else{const q=point(s.pos,dir,Math.min(d-6,4.5*step));if(clear(q.x,q.z,.95))s.pos=q}
   continue;
  }
  if(s.phase==='tell'){if(s.age>=DUEL.tell){++s.attacks;phase(s,'lunge')}continue;}
  if(s.phase==='lunge'){
   const p=s.plan,u=clamp(s.age/DUEL.lunge,0,1),old={...s.pos};s.pos={x:p.from.x+(p.end.x-p.from.x)*u,z:p.from.z+(p.end.z-p.from.z)*u};
   const bladeA=old,bladeB=point(s.pos,p.direction,DUEL.rapierReach);
   if(!s.hit&&Math.abs(player.lift||0)<2.1&&segmentDistance(player,bladeA,bladeB)<=DUEL.lungeWidth&&distance(s.pos,player)<=DUEL.rapierReach+DUEL.lungeAdvance){s.hit=true;events.push({kind:'rapier',damage:DUEL.damage})}
   if(u>=1){s.recovery=DUEL.lungeRecover;phase(s,'recover');events.push({kind:'counter-open'})}continue;
  }
  if(s.phase==='springTell'){if(s.age>=DUEL.springTell){++s.attacks;phase(s,'spring');events.push({kind:'takeoff'})}continue;}
  if(s.phase==='spring'){
   const p=s.plan,q=springAt(p,s.age);s.pos={x:q.x,z:q.z};s.lift=q.lift;
   // No unavoidable contact in midair: the landing is a punishable opening.
   if(q.u>=1){s.lift=0;s.recovery=DUEL.springRecover;phase(s,'recover');events.push({kind:'land',at:s.pos,counter:counterWindow(p)})}continue;
  }
  if(s.phase==='recover'&&s.age>=s.recovery){phase(s,'measure');s.plan=null;}
 }
 return events;
}
