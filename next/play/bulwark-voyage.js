'use strict';

function bulwarkVoyage(P,{owned,eligible,bearing,visible,spend}){
 const islandName='Ravenport',flags=()=>P.save.flags?.bulwarkYard||0;
 let previousIsland=null,yard=null;
 const land=()=>P.land(),active=()=>owned()&&!!land()&&!P.cave&&!P.ship?.aboard&&!P.ship?.trip&&!P.falling;
 const targets=()=>P.foes.filter(f=>f.hp>0&&!f.hidden&&f.state!=='under'&&!P.airy?.has(f.kind));
 const dry=(b,q,r)=>islandAt(q.x,q.z)===b&&!P.wade?.(q.x,q.z)&&vista.strayFit(q.x,q.z,r);
 function worksite(b=land()){
  if(b?.name!==islandName)return null;
  if(b===previousIsland&&yard)return yard;
  previousIsland=b;yard=null;
  const home=P.shore(b),offset=P.seed('bulwark:quay')()*Math.PI*2;
  for(const reach of [74,94,116,140])for(let i=0;i<28;i++){
   const a=offset+i*Math.PI/14,x=home.x+Math.cos(a)*reach,z=home.y+Math.sin(a)*reach;
   const candidate={
    keeper:{x:x-6,z},first:{x:x+4,z:z+4},second:{x:x+4,z:z-5},plinth:{x,z}
   };
   if(Object.values(candidate).some(q=>!dry(b,q,2.6)||
     b.sites?.some(s=>Math.hypot(q.x-b.x-s.x,q.z-b.y-s.z)<34)))continue;
   const h=P.ground(x,z);
   if(Object.values(candidate).some(q=>Math.abs(P.ground(q.x,q.z)-h)>3.5))continue;
   yard=candidate;return yard;
  }
  return null;
 }
 const reasons={'bad footing':'Find broad, dry ground.','access point':'Leave the approach to the landmark open.',
  'body in the footprint':'Wait for people to clear the line.','blocks a way out':'Leave a route around the wall.'};
 const engine=bulwarkEngine({
  me:P.me,bearing,ready:()=>active()&&eligible(),active,spend,foes:targets,
  notice:t=>P.ui.note(reasons[t]||t,1350),
  occupied(s){
   if(BulwarkPlacement.slabContains(s,P.me(),1.15))return true;
   return P.bodies().some(([x,z,r])=>BulwarkPlacement.slabContains(s,{x,z},r));
  },
  cast:w=>P.ui.note(w.kind==='wall'?'Slipwall':w.kind==='strike'?'Up they go!':w.kind==='step'?'Three stairs · jump from the top':'Crossbrace',1100),
  check(w){
   if(w.kind==='strike')return islandAt(w.x,w.z)!==land()||P.wade?.(w.x,w.z)?'bad footing':null;
   const b=land(),p=P.me(),h=P.ground(w.x,w.z);
   // Stairs shut nobody in: you can walk over them. They only need ground to stand on.
   if(w.kind==='step'){
    const c=Math.cos(w.angle),n=Math.sin(w.angle);
    for(const u of [-.33,0,.33]){const q={x:w.x+w.length*u*c,z:w.z+w.length*u*n};if(islandAt(q.x,q.z)!==b||P.wade?.(q.x,q.z)||vista.solid(q.x,q.z,1.6,1)||Math.abs(P.ground(q.x,q.z)-h)>3.4)return 'bad footing'}
    return null;
   }
   const docks=P.shore(b);
   const protectedPoints=[{x:docks.x,z:docks.y,radius:9},...(b.sites||[]).map(s=>({x:b.x+s.x,z:b.y+s.z,radius:6}))];
   const occupants=P.bodies().filter(([x,z])=>Math.hypot(x-w.x,z-w.z)<25).map(([x,z,radius])=>({x,z,radius}));
   occupants.push({...p,radius:1.15});
   const clear=(q,r)=>dry(b,q,r);
   const c=Math.cos(w.angle),n=Math.sin(w.angle);
   for(const u of [-.5,-.25,0,.25,.5]){
    if(Math.abs(P.ground(w.x+w.length*u*c,w.z+w.length*u*n)-h)>2.4)return 'bad footing';
   }
   return BulwarkPlacement.safeWall(w,{clear,protectedPoints,occupants,gate:19});
  },
  hit(f,w){
   (f.bulwarkHits??={})[w.kind]=w.serial;
   const heavy=f.boss||f.size>1.8;
   const old=P.me(),dx=f.x-old.x,dz=f.z-old.z,d=Math.hypot(dx,dz)||1;
   P.wound(f,(w.kind==='strike'?6.4:w.kind==='wall'?4:1.35)*(f.boss?.55:1),true);
   if(f.hp<=0)return;
   if(f.boss)f.open=Math.max(f.open||0,.5);else{f.state='rest';f.wind=0;f.leap=null;f.t=Math.max(f.t||0,w.kind==='strike'?1.5:.95)}
   if(!heavy){
    f.bulwarkLift=P.time+(f.bulwarkSpan=w.kind==='strike'?1.05:.64);f.bulwarkHigh=w.kind==='strike'?10.5:4.8;
    const k=w.kind==='strike'?6.5:6;P.move(f,dx/d*k,dz/d*k,false);
   }
  },
  rise(s,w){
   P.shake=Math.max(P.shake,w.kind==='wall'?.9:w.kind==='strike'?1:.35);
   P.sound(w.kind==='meeting'?'counter':'stomp');
   vista.stage.burst(s.x,P.ground(s.x,s.z)+.15,s.z,w.kind==='wall'?20:10,'#d9ae81',7,5,.48);
  }
 },BulwarkPlacement);
 const rawTick=engine.tick;
 engine.tick=dt=>{
  const b=land();
  if(active()&&b===engine.island){rawTick(dt);return}
  engine.reset();engine.island=b;
 };
 function cast(big){
  const aimed=P.focus?.casting?.target,p=P.me(),a=bearing(),fx=Math.sin(a),fz=-Math.cos(a);
  const foe=targets().filter(f=>{
   const x=f.x-p.x,z=f.z-p.z,d=Math.hypot(x,z);
   return d<=(big?18:30)&&x*fx+z*fz>=d*.62&&visible(p,f);
  }).sort((u,v)=>(v===aimed)-(u===aimed)||P.far(u.x,u.z)-P.far(v.x,v.z))[0];
  engine.island=land();return engine.cast(big?'wall':'step',foe);
 }
 function save(n,note){
  P.save.flags??={};P.save.flags.bulwarkYard=n;P.keep();P.sound('tap');P.ui.note(note,2250);
 }
 function offer(p,label,fn){
  const d=P.far(p.x,p.z);if(d<6.8&&(!P.near||d<P.near.d))P.near={label,d,fn}
 }
 const open=()=>!P.save.stray?.id;
 return {engine,cast,sites:worksite,
  point:b=>flags()===3?worksite(b)?.plinth:null,
  tick(){
   if(!open()||!eligible())return;
   const s=worksite();if(!s)return;
   if(flags()===0)offer(s.keeper,'Speak to the quay mason',()=>save(1,'Set two spare stones. Leave the painted way through.'));
   if(flags()===1)offer(s.first,'Set the low stone',()=>save(2,'The first stone is level. Walk round it to the next.'));
   if(flags()===2)offer(s.second,'Turn the end stone',()=>save(3,'There is room to pass. A restless stone waits on the plinth.'));
  },
  draw(list){
   if(open()&&!P.cave&&!P.ship?.aboard&&!P.ship?.trip){
    const s=worksite();
    if(s){
     list.push({id:'bulwark-mason',kind:'person',...s.keeper,tint:'#397374',size:1.0,talk:true});
     for(const [i,q] of [s.first,s.second].entries()){
      list.push({id:'bulwark-quay-'+i,kind:'stone',...q,tint:flags()>i+1?'#5baba1':'#848583',size:1.3});
     }
    }
   }
   if(!active()||engine.island!==land())return;
   for(const w of engine.live.values())for(const s of w.parts){
    if(!s.rise)continue;
    list.push({id:'bulwark-'+w.serial+'-'+s.index,kind:'bulwark-slab',x:s.x,z:s.z,rot:-s.angle,
     height:s.height,length:s.length,width:s.width,drawRise:s.rise});
   }
  }
 };
}
