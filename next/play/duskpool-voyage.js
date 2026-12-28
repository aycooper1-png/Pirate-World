'use strict';

function duskpoolVoyage(P,{owned,eligible,bearing,spend}){
 const site='Low Lantern';
 let current=null,watch=null;
 const lit=()=>P.save.flags.duskpoolWatch||0;
 const available=()=>owned()&&eligible()&&!P.falling&&!P.wade?.(player.x,player.y);
 const home=P.land;
 const pointDistance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
 const targets=()=>P.foes.filter(f=>f.hp>0&&!f.hidden&&!f.asleep&&f.state!=='under'&&!P.airy?.has(f.kind));
 const footprint=(b,q,r)=>islandAt(q.x,q.z)===b&&!P.wade?.(q.x,q.z)&&vista.strayFit(q.x,q.z,r);
 function sites(b=home()){
  if(b?.name!==site)return null;
  if(b===current&&watch)return watch;
  current=b;watch=null;
  const landing=P.shore(b),seed=P.seed('duskpool:watch')()*Math.PI*2;
  for(const radius of [78,95,118,150])for(let i=0;i<24;i++){
   const a=seed+i*Math.PI/12,x=landing.x+Math.cos(a)*radius,z=landing.y+Math.sin(a)*radius;
   const q={keeper:{x:x-6,z:z-5},one:{x:x+6,z:z-6},two:{x:x+7,z:z+7},token:{x,z}};
   if(Object.values(q).some(p=>!footprint(b,p,2.3)||
    b.sites?.some(s=>Math.hypot(p.x-b.x-s.x,p.z-b.y-s.z)<28)||
    Math.abs(P.ground(p.x,p.z)-P.ground(x,z))>2.6))continue;
   watch=q;return q
  }
  return null
 }
 const closedLamp=(q,key)=>lit()>key&&pointDistance(q,sites()?.[key===1?'one':'two']||{x:Infinity,z:Infinity})<7;
 function shaded(q){
  const phase=P.clock(P.time*1000,home())/360000*Math.PI*2;
  const altitude=Math.cos(phase),w=sites();
  if(w&&lit()>0){
   if(lit()<2&&pointDistance(q,w.one)<4.5||lit()<3&&pointDistance(q,w.two)<4.5)return false;
   if(closedLamp(q,1)||closedLamp(q,2)||lit()===3&&pointDistance(q,w.token)<10)return true
  }
  if(altitude<.12||P.rule?.dark>.35)return true;
  const x=.47-.38*Math.sin(phase),z=-.88;
  return [2,4,6.5].some(d=>vista.walled?.(q.x+x*d,q.z+z*d,.3));
 }
 function line(a,b,shadow){
  const n=Math.ceil(pointDistance(a,b)/.75),h=P.ground(a.x,a.z),b0=home();
  if(!b0||!n)return false;
  for(let i=0;i<=n;i++){
   const t=i/n,x=a.x+(b.x-a.x)*t,z=a.z+(b.z-a.z)*t,q={x,z};
   if(shadow){
    if(!footprint(b0,q,.85)||Math.abs(P.ground(x,z)-h)>3||!shaded(q))return false
   }else if(islandAt(x,z)!==b0||vista.walled?.(x,z,.22))return false
  }
  return true
 }
 const engine=duskpoolEngine({
  me:P.me,bearing,ready:available,rank:()=>P.save.stray?.rank||1,balance:()=>P.cutlassBalance,
  spend,visible:(a,b)=>line(a,b,false),clear:(a,b)=>line(a,b,true),targets,
  landing(q){
   return P.bodies().every(([x,z,r])=>pointDistance(q,{x,z})>r+1.1)&&
    targets().every(f=>pointDistance(q,f)>f.size+1.4)
  },
  blocked:()=>P.ui.note('Find a continuous shadow and clear footing.',1350),
  start(a){
   P.cutlassCancel?.();P.push.x=P.push.z=0;P.calm=0;
   if(a.target)P.fighting();
   P.ui.note(a.meeting?'Meeting · Last Wick':a.big?'Threefold Undertow':'Night Margin',1200);
  },
  put(p,f){
   P.put(p.x,p.z);
   if(f){dir=Math.atan2(f.z-p.z,f.x-p.x);P.facing=P.time+.35}
   walking=false;
  },
  hit(f,meeting,repeat){
   const before=f.hp;
   P.wound(f,f.boss?repeat?.82:1.85:repeat?1.35:3.2,!repeat,meeting);
   if(f.hp>=before||f.hp<=0||f.boss)return;
   f.open=Math.max(f.open||0,.32);f.duskRim=P.time+.49;
  },
  pulse(p,mode){
   P.sound(mode==='rise'?'evade':'wind');
   const y=P.ground(p.x,p.z);
   vista.stage.burst(p.x,y+.24,p.z,mode==='rise'?20:14,mode==='rise'?'#ada8ff':'#33295a',mode==='rise'?10:4,6,.55)
  }
 });
 const discover=()=>!P.save.stray?.id&&eligible();
 function offer(q,label,next,message){
  const d=P.far(q.x,q.z);if(d>=6||P.near&&P.near.d<=d)return;
  P.near={label,d,fn(){
   if(!discover()||P.far(q.x,q.z)>=6||lit()!==next-1)return;
   P.save.flags.duskpoolWatch=next;P.keep();P.sound('tap');P.ui.note(message,2200)
  }}
 }
 return {engine,sites,point:b=>lit()===3?sites(b)?.token:null,
  tick(dt){
   if(owned())engine.tick(dt);else if(engine.action||engine.fades.length||engine.cooldown)engine.reset();
   if(!discover())return;
   const w=sites();if(!w)return;
   if(lit()===0)offer(w.keeper,'Speak to watchkeeper Ila',1,'Lower the shutters on both practice lamps. Follow their violet stones.');
   if(lit()===1)offer(w.one,'Shutter the first watch lamp',2,'One pool of shadow. Shutter the second lamp.');
   if(lit()===2)offer(w.two,'Shutter the second watch lamp',3,'The two pools meet across the slate. Something stirs there.');
  },
  draw(list){
   if(discover()){
    const w=sites();
    if(w){
     list.push({id:'dusk-watchkeeper',kind:'person',...w.keeper,size:1,tint:'#424365',talk:true});
     [w.one,w.two].forEach((p,i)=>{
      const closed=lit()>i+1;
      list.push({id:'dusk-watch-lamp-'+i,kind:'lamp',...p,tint:closed?'#3c344f':'#ffc980',size:1.4});
      if(lit()===i+1)list.push({id:'dusk-watch-beacon-'+i,kind:'beam',...p,tint:'#ad91ed'})
     });
    }
   }
   if(!owned())return;
   const a=engine.action;
   if(a){
    const p=a.moved?a.to:a.from;
    list.push({id:'dusk-mouth',kind:'mark',...p,size:4.4,tint:'#9d80f5',fill:.12+.64*engine.sink()});
    list.push({id:'dusk-other-mouth',kind:'mark',...(a.moved?a.from:a.to),size:3.2,tint:'#4e377c',fill:.23});
   }
   engine.fades.forEach((p,i)=>list.push({id:'dusk-residue-'+i,kind:'mark',...p,size:3.2+(1-p.life/.52)*2.6,tint:'#9a70ee',fill:p.life*.64}));
   for(const f of P.foes)if(f.duskRim>P.time)list.push({id:'dusk-silhouette-'+f.id,kind:'mark',x:f.x,z:f.z,size:3.4,tint:'#d9c9ff',fill:.44});
  }
 }
}
