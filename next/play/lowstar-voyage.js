'use strict';

function lowstarVoyage(P,{owned,eligible,bearing,spend,cargo}){
 const site='Copperlight';
 const progress=()=>P.save.flags.lowstarPlumb||0;
 const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
 let surveyed=null,rig=null,rolling=0;
 const dry=(b,q,r)=>islandAt(q.x,q.z)===b&&!P.wade?.(q.x,q.z)&&vista.strayFit(q.x,q.z,r);
 function layout(b=P.land()){
  if(b?.name!==site)return null;
  if(b===surveyed&&rig)return rig;
  surveyed=b;
  const start=P.shore(b),offset=P.seed('lowstar:yard')()*Math.PI*2;
  for(const reach of [75,96,119,145])for(let i=0;i<24;i++){
   const a=offset+i*Math.PI/12,x=start.x+Math.cos(a)*reach,z=start.y+Math.sin(a)*reach;
   const q={pin:{x:x-6,z:z-4},balance:{x:x-3,z:z+5},token:{x,z},crate:{x:x+6,z:z-2}};
   if(Object.values(q).some(p=>!dry(b,p,1.8)||b.sites?.some(s=>Math.hypot(p.x-b.x-s.x,p.z-b.y-s.z)<25)||
    Math.abs(P.ground(p.x,p.z)-P.ground(x,z))>2.7))continue;
   rig=q;return q
  }
  rig=null;return null
 }
 const foes=()=>P.foes.filter(f=>f.hp>0&&!f.hidden&&!f.asleep&&f.state!=='under'&&!P.airy?.has(f.kind));
 const activeCargo=()=>{
  const q=layout()?.crate;
  return q&&owned()?[...cargo(),q]:cargo()
 };
 const subject=(actor,crate)=>({
  actor,crate,light:crate||!actor.boss&&(actor.size||1)<1.7&&actor.ai!=='slam',radius:crate?1.25:Math.max(.75,actor.size||1),
  get x(){return actor.x},get z(){return actor.z},get hp(){return actor.hp},get broken(){return actor.broken}
 });
 const enters=(p,q,x,z,r)=>Math.hypot(q.x-x,q.z-z)<Math.min(r,Math.hypot(p.x-x,p.z-z)-.001);
 function clearStep(b,p,q,r,except){
  if(!dry(b,q,r)||Math.abs(P.ground(p.x,p.z)-P.ground(q.x,q.z))>.9)return false;
  if(P.bodies().some(([x,z,rad])=>enters(p,q,x,z,r+rad)&&
   (!except||distance(except,{x,z})>.12)))return false;
  if(foes().some(f=>f!==except&&enters(p,q,f.x,f.z,r+(f.size||1))))return false;
  return true
 }
 function move(p,dx,dz,r,except,put){
  const b=P.land(),n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.45));
  let q={x:p.x,z:p.z},ok=true;
  for(let i=0;i<n;i++){
   const to={x:q.x+dx/n,z:q.z+dz/n};
   if(!clearStep(b,q,to,r,except)){ok=false;break}
   q=to
  }
  put(q);return ok
 }
 const ready=()=>owned()&&eligible()&&!P.falling&&!P.wade?.(player.x,player.y);
 const G=lowstarEngine({
  ready,me:P.me,bearing,rank:()=>P.save.stray?.rank||1,balance:()=>P.cutlassBalance,
  subjects:()=>[...foes().map(f=>subject(f,false)),...activeCargo().filter(b=>!b.broken).map(o=>subject(o,true))],
  clear:(a,b)=>!P.wallBetween?.(a,b)&&islandAt(a.x,a.z)===islandAt(b.x,b.z),
  canTilt(p,v){
   const b=P.land();
   return [.7,1.4,2.1,2.8].every(d=>clearStep(b,p,{x:p.x+v.x*d,z:p.z+v.z*d},1.15))
  },
  spend,
  blocked:()=>P.ui.note('Aim along a dry street, or tap beside something light.',1500),
  start(a){
   P.cutlassCancel?.();P.rollCancel?.();P.push.x=P.push.z=0;P.calm=0;
   if(foes().some(f=>P.far(f.x,f.z)<a.radius+12))P.fighting();
   P.ui.note(a.mode==='float'?'Keelweight':a.mode==='tilt'?'Sideways Pull':'Meeting · Quiet Plumb',1300);
  },
  pulse(a){
   P.sound(a.mode==='tilt'?'rivet':'wind');
   const {x,z}=a.center;
   vista.stage.burst(x,P.ground(x,z)+.45,z,20,'#e6cea2',9,5,.65);
  },
  capture(s){
   if(s.crate||s.actor.engine)return;
   const f=s.actor;f.lowstarFloat=true;f.wind=0;f.leap=null;f.state='rest';f.t=Math.max(f.t,.24);
  },
  hover(s,h){
   if(!s.actor.engine)s.actor.lowstarLift=h;
  },
  release(s,o){
   const f=s.actor;
   if(f.engine)return;
   f.lowstarLift=0;f.lowstarFloat=false;
   if(!s.crate&&f.hp>0){
    f.state='rest';f.t=Math.max(f.t,o.interrupted?.12:.39);
    if(o.landed)f.open=Math.max(f.open||0,.32);
   }
  },
  tip(){rolling=.24},
  steady(){rolling=0},
  fallPlayer(dx,dz){
   walking=false;
   return move(P.me(),dx,dz,1.15,null,q=>P.put(q.x,q.z))
  },
  fallSubject(s,dx,dz){
   const f=s.actor;
   if(f.engine)return false; // hits can land, but the boss owns its position
   if(!s.crate&&!f.boss&&Math.hypot(dx,dz)>.03){
    f.wind=0;f.leap=null;f.state='rest';f.t=Math.max(f.t,.21);
   }
   return move(f,dx,dz,s.radius,f,q=>{f.x=q.x;f.z=q.z})
  },
  bump(s){
   const f=s.actor;
   if(!s.crate&&f.hp>0)P.wound(f,f.boss?.7:1.65,true);
   vista.stage.burst(f.x,P.ground(f.x,f.z)+.65,f.z,9,'#c8a774',5,5,.45)
  }
 });
 const engine=Object.assign(G,{sites:layout,bank:()=>rolling});
 const discover=()=>eligible()&&!P.save.stray?.id;
 function offer(q,label,n,word){
  const d=P.far(q.x,q.z);
  if(d<6&&(!P.near||d<P.near.d))P.near={label,d,fn(){
   if(!discover()||progress()!==n-1||P.far(q.x,q.z)>=6)return;
   P.save.flags.lowstarPlumb=n;P.keep();P.sound('tap');P.ui.note(word,2300)
  }}
 }
 return {engine,point:b=>progress()===2?layout(b)?.token:null,
  tick(dt){
   if(owned())G.tick(dt);else if(G.action||G.cooldown)G.reset();
   if(!discover())return;
   const q=layout();if(!q)return;
   if(progress()===0)offer(q.pin,'Pull the salvage pin',1,'The loose weight tugs toward the chalk mark.');
   if(progress()===1)offer(q.balance,'Set the salvage weight level',2,'A plumb bead breaks away and rolls uphill.');
  },
  draw(list){
   const q=layout();
   if(q&&(owned()||discover())){
    const crate=q.crate;
    list.push({id:'lowstar-salvage-crate',kind:'crate',x:crate.x,z:crate.z,lift:crate.lowstarLift||0,tint:'#bfac86',size:1.12});
    if(!owned()&&progress()<2){
     const p=progress()===0?q.pin:q.balance;
     list.push({id:'lowstar-plumb-rig',kind:'post',...p,tint:'#a98966',size:1.12});
     list.push({id:'lowstar-plumb-guide',kind:'beam',...p,tint:'#f3cf99'});
    }
   }
   const a=owned()&&G.action;if(!a)return;
   if(a.mode==='tilt'){
    list.push({id:'lowstar-sidefall',kind:'lane',...a.center,rot:Math.PI-a.bearing,width:6,size:14,tint:'#ffce91'});
   }else list.push({id:'lowstar-plumb-circle',kind:'mark',...a.center,size:a.radius,tint:'#deca9c',fill:.34+(a.active?.29:0)});
  }
 }
}
