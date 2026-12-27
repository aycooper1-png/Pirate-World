'use strict';
// Emberwake is a living-fire route/area power, not a sword or a projectile.
// The engine is deterministic; movement and damage depend on actual swept land.
function emberwakeEngine(env){
 const E={active:null,patches:[],cooldown:0,seq:0};
 const gap=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
 E.cost=(big=false)=>Math.ceil((big?46:20)*(env.damp()?1.45:1));
 E.cancel=()=>{E.active=null;E.patches=[]};
 E.reset=()=>{E.cancel();E.cooldown=0};
 const damage=(cast,at,r,d)=>{for(const f of env.targets()){
  if(cast.hit.has(f)||gap(at,f)>r+(f.size||0)||!env.clear(at,f))continue;
  cast.hit.add(f);env.hit(f,d,at)
 }};
 function patch(c,q,size,life){
  if(!env.open(q)||E.patches.some(p=>p.serial===c.id&&gap(p,q)<2.9))return;
  if(E.patches.length>=24)E.patches.shift();
  E.patches.push({...q,id:++E.seq,serial:c.id,life,max:life,size,cast:c});
  env.flame(q,size)
 }
 E.cast=(big=false,meeting=false)=>{
  const cost=E.cost(big);
  if(E.active||E.cooldown>0||!env.ready()||env.balance()<cost)return false;
  const at=env.me(),rank=env.rank(),wet=env.damp(),a=env.bearing(),mode=meeting?'meeting':big?'hearth':'rush';
  const duration=meeting?.47:big?1.30:.83;
  const c={id:++E.seq,mode,t:0,duration,a,from:{...at},distance:0,reach:(rank>=2?32:24)*(wet?.65:1),radius:(rank>=2?34:27)*(wet?.68:1),hit:new Set(),trailHit:new Set(),last:{...at},wave:0};
  env.spend(cost);E.active=c;E.cooldown=big?1.65:.83;env.start(mode,wet);
  patch(c,at,meeting?2.4:1.6,wet?1.10:2.8);
  if(meeting){damage(c,at,8,4.8);env.wave(at,8,0)}
  return true
 };
 E.phase=()=>!!E.active&&E.active.t<Math.min(E.active.duration,env.damp()?.31:E.active.mode==='hearth'?.95:.67);
 E.evade=(ordinary,counter=false)=>!!(ordinary&&!counter&&E.phase());
 E.tick=dt=>{
  if(!env.ready()){E.cancel();return}
  if(!Number.isFinite(dt)||dt<=0)return;
  dt=Math.min(.1,dt);E.cooldown=Math.max(0,E.cooldown-dt);
  const c=E.active;
  if(c){
   c.t=Math.min(c.duration,c.t+dt);
   if(c.mode==='rush'){
    // A swept fiery sprint, stopping at rock, cliff or water. Do not teleport.
    const target=c.reach*(c.t/c.duration),need=Math.max(0,target-c.distance);
    let remaining=need;
    while(remaining>1e-6){const d=Math.min(.48,remaining),p=env.me(),q={x:p.x+Math.sin(c.a)*d,z:p.z-Math.cos(c.a)*d};
     if(!env.pass(p,q)){c.t=c.duration;break}
     env.put(q);c.distance+=d;remaining-=d;
     if(gap(c.last,q)>=4.0){patch(c,q,1.35,env.damp()?1.1:2.65);c.last={...q}}
     damage(c,q,5.4,env.damp()?3.4:5.2)
    }
   }else if(c.mode==='hearth'){
    // Three outward fronts from the player's position. Each foe receives one
    // big hit. Only unobstructed dry portions of a front acquire burning patches.
    const phases=[.16,.54,.92],radii=[.34,.67,1];
    while(c.wave<3&&c.t>=phases[c.wave]){
     const i=c.wave++,r=c.radius*radii[i],count=5+i*3;
     damage(c,c.from,r,(env.rank()>=3?9.8:8.2)*(env.damp()?.62:1));
     env.wave(c.from,r,i);
     for(let j=0;j<count;j++){
      const a=j*Math.PI*2/count+c.a+i*.37,q={x:c.from.x+Math.cos(a)*r,z:c.from.z+Math.sin(a)*r};
      if(env.clear(c.from,q))patch(c,q,1.8+.18*i,env.damp()?1.15:2.5)
     }
    }
   }
   if(c.t>=c.duration){E.active=null;env.finish(c.mode)}
  }
  for(const p of E.patches){
   p.life-=dt;
   if(p.life<=0)continue;
   // A foe can also take one smaller lingering burn per cast. Overlapping
   // flames never stack dozens of hits in a single frame.
   for(const f of env.targets()){
    if(p.cast.trailHit.has(f)||gap(p,f)>2.8*p.size+(f.size||0)||!env.clear(p,f))continue;
    p.cast.trailHit.add(f);env.hit(f,env.damp()?1:2.1,p)
   }
  }
  E.patches=E.patches.filter(p=>p.life>0)
 };
 return E
}
if(typeof module!=='undefined')module.exports={emberwakeEngine};
