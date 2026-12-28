'use strict';

function bulwarkEngine(env, placement){
 const specs={
  step:{length:5,width:3.6,height:2.05,cost:14,life:13,count:1,hp:2},
  wall:{length:24,width:3,height:13.5,cost:34,life:14,count:6,hp:5},
  meeting:{length:5,width:1.8,height:4.3,cost:19,life:3,count:1,hp:1}
 };
 const live=new Map();
 let serial=0;
 const points=w=>w.parts.filter(s=>s.rise>.15);
 function cast(kind,foe){
  const s=specs[kind];if(!s||!env.ready())return false;
  const p=env.me(),yaw=env.bearing(),fx=Math.sin(yaw),fz=-Math.cos(yaw);
  const at=kind==='step'&&foe?{x:foe.x,z:foe.z}:{
   x:p.x+fx*(kind==='wall'?13:kind==='meeting'?3.1:5),
   z:p.z+fz*(kind==='wall'?13:kind==='meeting'?3.1:5)
  };
  const w={...s,...at,angle:yaw+(kind==='wall'?.31:0),kind};
  const reason=env.check(w);
  if(reason){env.notice(reason);return false}
  if(!env.spend(s.cost)){env.notice('Not enough Balance.');return false}
  w.age=0;w.serial=++serial;
  const length=w.length/w.count,c=Math.cos(w.angle),n=Math.sin(w.angle);
  w.parts=Array.from({length:w.count},(_,i)=>{
   const off=length*(i-(w.count-1)/2);
   return {x:w.x+off*c,z:w.z+off*n,length,width:w.width,height:w.height,
    angle:w.angle,rise:0,index:i,struck:false};
  });
  live.set(kind,w);env.cast?.(w);
  return true;
 }
 function step(dt){
  for(const [id,w] of live){
   w.age+=dt;
   if(w.age>=w.life||!env.active()){live.delete(id);continue}
   w.parts.forEach(s=>{
    const q=Math.min(1,Math.max(0,(w.age-s.index*.115)/(w.kind==='wall'?.25:.14)));
    if(q<=0||s.omitted)return;
    if(!s.struck&&env.occupied?.(s)){s.omitted=true;return}
    s.rise=1-Math.pow(1-q,3);
    if(s.struck)return;
    s.struck=true;
    if(w.kind!=='meeting')for(const f of env.foes()){
     if(placement.slabContains(s,f,.45)&&f.bulwarkHits?.[w.kind]!==w.serial)env.hit(f,w);
    }
    env.rise?.(s,w);
   });
  }
 }
 function block(x,z,r=.8,y=0){
  for(const w of live.values())for(const s of points(w)){
   if(y>s.height*s.rise+r||!placement.slabContains(s,{x,z},r))continue;
   return w;
  }
  return null;
 }
 return {cast,tick:step,live,reset:()=>live.clear(),block,
  walkBlock:(x,z,r=.8)=>[...live.values()].some(w=>w.kind!=='step'&&points(w).some(s=>placement.slabContains(s,{x,z},r))),
  top:(x,z)=>points(live.get('step')||{parts:[]}).reduce((h,s)=>placement.slabContains(s,{x,z})?Math.max(h,s.rise*s.height):h,0),
  absorb(w){if(w&&--w.hp<=0)live.delete(w.kind)},
  cost:kind=>specs[kind]?.cost??0};
}

if(typeof module!=='undefined')module.exports={bulwarkEngine};
