'use strict';
// 086 · Transient rig and cannon clocks, shared by game and art. All times in seconds.
// Wind bearing convention is the helm's: relative side positive to starboard.
// Deployment/fill are normalized independently of the legacy trim slider (0..2).
{
 const unit=n=>Math.max(0,Math.min(1,Number.isFinite(n)?n:0));
 const bound=(n,a,b)=>Math.max(a,Math.min(b,n));
 const finite=n=>Number.isFinite(n)?n:0;
 const move=(n,target,d)=>n+bound(target-n,-d,d);
 const rigRules=Object.freeze({drop:1.25,reef:1.10,fill:.62,spill:.48,heelRate:3.8});
 function rig(initial=.5){
  return {target:unit(initial),deployed:unit(initial),fill:unit(initial),heel:0,side:0,luff:false};
 }
 function advance(r,dt,{target=r.target,side=0,wet=0,luff=false,working=true}={}){
  r.target=unit(target);r.side=bound(finite(side),-1,1);r.luff=!!luff;
  let left=bound(finite(dt),0,5);
  // Fixed small substeps keep the cloth/air coupling stable across 30/60/120 Hz.
  while(left>1e-9){
   const h=Math.min(left,1/120);left-=h;
   r.deployed=move(r.deployed,r.target,h/(r.target>r.deployed?rigRules.drop:rigRules.reef));
   const belly=Math.min(r.deployed,unit((r.deployed-.14)/.86))*(r.luff?.42:1);
   r.fill=move(r.fill,belly,h/(belly>r.fill?rigRules.fill:rigRules.spill));
   // A reefed rig has no sail heel. The ship's own rudder and wave heel remain separate.
   const want=working?r.side*(.05+unit(wet)*.10)*r.fill:0;
   r.heel+=(want-r.heel)*(1-Math.exp(-rigRules.heelRate*h));
  }
  return r
 }
 // A schedule is absolute on the sea's own monotonically advancing simulation clock.
 // No setTimeout, no browser frame dependency, no extra damage or extra guns.
 const interval=.18;
 const recoilRules=Object.freeze({back:.10,home:.80});
 // Unit displacement along a gun's own recoil axis. An art rig supplies
 // its actual travel distance; positive means back into the ship.
 function gunRecoil(age){
  if(!Number.isFinite(age)||age<=0||age>=recoilRules.back+recoilRules.home)return 0;
  if(age<recoilRules.back)return 1-(1-age/recoilRules.back)**3;
  const t=(age-recoilRules.back)/recoilRules.home;
  return Math.max(0,1-t*t*(3-2*t))
 }
 function broadsideTimes(count,start=0,spacing=interval){
  const n=Math.floor(bound(finite(count),0,24));
  return Array.from({length:n},(_,i)=>finite(start)+i*Math.max(0,finite(spacing)))
 }

 function broadside(){
  let clock=0,seq=0,queue=[],recent=[];
  function begin(owner,side,count,fire){
   if(typeof fire!=='function'||owner==null||queue.some(q=>q.owner===owner))return null;
   count=Math.floor(bound(finite(count),0,24));if(!count)return null;
   const times=broadsideTimes(count,clock);
   const id=++seq,sign=side<0?-1:1;
   for(let i=0;i<count;i++)queue.push({id,owner,side:sign,gun:i,time:times[i],fire});
   return {id,owner,side:sign,times}
  }
  function tick(dt=0,valid=()=>true){
   clock+=Math.max(0,finite(dt));recent=recent.filter(q=>clock-q.time<=1.5);
   queue.sort((a,b)=>a.time-b.time||a.id-b.id||a.gun-b.gun);
   const due=queue.filter(q=>q.time<=clock+1e-9);queue=queue.filter(q=>q.time>clock+1e-9&&valid(q.owner));
   const fired=[];
   for(const q of due)if(valid(q.owner)){
    const {fire,...event}=q;fire(event);recent.push(event);fired.push(event)
   }
   return fired
  }
  function cancel(owner){queue=queue.filter(q=>q.owner!==owner);recent=recent.filter(q=>q.owner!==owner)}
  function clear(){queue=[];recent=[]}
  return {begin,tick,cancel,clear,get time(){return clock},get pending(){return queue.map(({fire,...q})=>q)},get recent(){return recent.slice()}}
 }
 globalThis.pirateSailDynamics={rig,advance,rigRules,broadside,broadsideTimes,interval,gunRecoil,recoilRules}
}
