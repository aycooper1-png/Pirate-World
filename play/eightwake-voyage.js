'use strict';

function eightwakeVoyage(P,{owned,eligible,bearing,spend}){
 const island='Nacre Key';
 let builtFor=null,work=null,travel=null;
 const at=(p,a,d)=>({x:p.x+Math.sin(a)*d,z:p.z+Math.cos(a)*d});
 const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
 const flags=()=>P.save.flags.eightwakeSalvage||0;
 const dry=(b,p,r=1.25)=>islandAt(p.x,p.z)===b&&!P.wade?.(p.x,p.z)&&vista.strayFit(p.x,p.z,r);
 const actors=()=>P.foes.filter(f=>f.hp>0&&!f.hidden&&f.state!=='under'&&!f.asleep&&!P.airy?.has(f.kind));
 function occupied(p){
  return P.bodies().some(([x,z,r])=>distance(p,{x,z})<r+1.1)||
   actors().some(f=>distance(p,f)<(f.size||1)+1.4);
 }
 function visible(a,b){
  const d=distance(a,b),n=Math.ceil(d/.8);
  for(let i=1;i<n;i++){
   const t=i/n,x=a.x+(b.x-a.x)*t,z=a.z+(b.z-a.z)*t;
   if(vista.walled?.(x,z,.55))return false;
  }
  return true
 }
 function salvage(b=P.land()){
  if(b?.name!==island)return null;
  if(builtFor===b)return work;
  builtFor=b;work=null;
  const p=P.shore(b),theta=P.seed('eightwake:salvage')()*Math.PI*2;
  for(const d of [48,66,84,108,132])for(let i=0;i<28;i++){
   const a=theta+Math.PI*i/14,q=at({x:p.x,z:p.y},a,d);
   const keeper=at(q,a+Math.PI,5),crate=at(q,a+.8,7),token={...q};
   if([keeper,crate,token].some(s=>!dry(b,s,1.5)||b.sites?.some(k=>distance(s,{x:b.x+k.x,z:b.y+k.z})<21)))continue;
   const h=P.ground(q.x,q.z);
   if([keeper,crate].some(s=>Math.abs(P.ground(s.x,s.z)-h)>2.8))continue;
   work={keeper,crate,token,poles:null};return work
  }
  return work
 }
 // Both anchors have dry footing on the same island. A real water interval lies between them.
 function findMoorings(b=P.land()){
  const s=salvage(b);if(!s)return null;
  if(s.poles!==null)return s.poles||null;
  const home=P.shore(b),origin={x:home.x,z:home.y};
  let best=null,bestD=Infinity;
  for(let i=0;i<28;i++){
   const a=i*Math.PI/14;
   for(let d=24;d<245&&d<bestD;d+=7){
    const left=at(origin,a,d);
    if(!dry(b,left,1.45)||distance(s.keeper,left)<8)continue;
    for(const turn of [-2.6,-2.15,-1.65,-1.25,-.8,-.4,0,.4,.8,1.25,1.65,2.15,2.6,Math.PI]){
     const angle=a+turn;
     for(const width of [13,19,26,34,43,50]){
      const right=at(left,angle,width);
      if(!dry(b,right,1.45)||Math.abs(P.ground(left.x,left.z)-P.ground(right.x,right.z))>4)continue;
      let gap=0,clear=true;
      for(let k=1;k<9;k++){
       const q=at(left,angle,width*k/9);
       if(!islandAt(q.x,q.z))gap++;
       else if(islandAt(q.x,q.z)!==b||vista.walled?.(q.x,q.z,.6)){clear=false;break}
      }
      if(!clear||gap<2||d>=bestD)continue;
      const badge=(foot,mate)=>{
       const a=Math.atan2(mate.x-foot.x,mate.z-foot.z);
       for(const turn of [Math.PI/2,-Math.PI/2,Math.PI])for(const dist of [3.3,4.5]){
        const post=at(foot,a+turn,dist);
        if(dry(b,post,.9))return post
       }
       return null
      };
      const nearPost=badge(left,right),farPost=badge(right,left);
      if(!nearPost||!farPost)continue;
      best={left,right,nearPost,farPost};bestD=d
     }
    }
   }
  }
  s.poles=best||false;return best
 }
 function course(p,yaw){
  const b=P.land(),poles=findMoorings(b);
  const facing=(q,t=.67)=>Math.abs(P.turn(yaw,Math.atan2(q.x-p.x,-(q.z-p.z))))<t;
  if(poles)for(const [entry,exit] of [[poles.left,poles.right],[poles.right,poles.left]]){
   if(distance(p,entry)<4.7&&facing(exit)&&dry(b,exit)&&!occupied(exit))
    return {kind:'cross',from:{...p},to:exit,b};
  }
  if(!(vista.blocked(p.x+Math.sin(yaw)*2.9,p.z-Math.cos(yaw)*2.9)))return null;
  vista.measure(5);
  for(const reach of [10,13,16,19,22])for(const turn of [0,.28,-.28]){
   const q=at(p,Math.PI-yaw+turn,reach);
   if(!dry(b,q)||occupied(q))continue;
   const c=vista.climb(p.x,p.z,q.x,q.z);
   if(c&&c.top>=3&&c.top<28)return {kind:'climb',from:{...p},to:q,b,over:c}
  }
  return null
 }
 function move(a,u){
  // Keep the save and collision origin on the departure footing until a valid landing.
  // The renderer follows this world-space offset across the intermediate arc.
  if(!dry(a.b,a.to)||occupied(a.to)){travel=null;return false}
  const {from,to,over}=a,ease=t=>t*t*(3-2*t);
  let f=ease(u),lift=3.8*Math.sin(Math.PI*u);
  if(over){
   if(u<.42){
    const t=ease(u/.42);f=over.from*t;lift=(over.top+.8)*t
   }else if(u<.75){
    const t=ease((u-.42)/.33);f=over.from+(over.to-over.from)*t;lift=over.top+.8
   }else{
    const t=ease((u-.75)/.25);f=over.to+(1-over.to)*t;lift=(over.top+.8)*(1-t);
   }
  }
  travel=u<1?{x:(to.x-from.x)*f,z:(to.z-from.z)*f,
   lift:lift+(P.ground(to.x,to.z)-P.ground(from.x,from.z))*f}:null;
  if(u>=1){P.put(to.x,to.z);walking=false;P.keep()}
  return true
 }
 const E=eightwakeEngine({
  me:P.me,bearing,rank:()=>P.save.stray?.rank||1,balance:()=>P.cutlassBalance,targets:actors,
  ready:()=>owned()&&eligible()&&!P.falling,
  clear:visible,traverse:course,follow:move,leave:()=>{travel=null},
  spend,refuse:()=>P.ui.note('Take aim at a foe, a climbable wall or the second mooring.',1300),
  start(a){
   P.cutlassCancel?.();P.rollCancel?.();P.push.x=P.push.z=0;P.calm=0;
   P.sound('rivet');P.ui.note({flick:'Tether Flick',crown:'Eightfold Sweep',cross:'Two Moorings',climb:'Eightfold Climb',meeting:'Meeting · Catch Line'}[a.mode],1300)
  },
  hit(f,how){
   const before=f.hp,dmg={push:1.6,take:1.9,collision:2.65,sweep:3.25}[how];
   if(how==='take')f.leap=null;
   P.wound(f,dmg*(f.boss?.59:1),how!=='take');
   if(f.hp>=before||f.hp<=0)return;
   if(!f.boss){f.wind=0;f.state='rest';f.t=Math.max(f.t||0,.54);f.open=Math.max(f.open||0,.36)}
   P.shake=Math.max(P.shake,.41);
   vista.stage.burst(f.x,P.ground(f.x,f.z)+3,f.z,10,'#e1a985',7,5,.48)
  },
  moveFoe(f,x,z){return P.move(f,x,z,false)}
 });
 const engine=Object.assign(E,{getTravel:()=>travel,arms:eightwakeArms,sites:salvage,moorings:findMoorings});
 const discover=()=>eligible()&&!P.save.stray?.id;
 function offer(q,label,n,words){
  const d=P.far(q.x,q.z);
  if(d<6&&(!P.near||d<P.near.d))P.near={label,d,fn(){
   if(!discover()||flags()!==n-1||P.far(q.x,q.z)>=6)return;
   P.save.flags.eightwakeSalvage=n;P.keep();P.sound('tap');P.ui.note(words,2450)
  }}
 }
 return {engine,point:b=>flags()===2?salvage(b)?.token:null,
  tick(dt){
   if(owned())E.tick(dt);else if(E.action||E.throwing||E.cooldown)E.reset();
   if(!discover())return;
   const s=salvage();if(!s)return;
   if(flags()===0)offer(s.keeper,'Speak to the salvage diver',1,'Her crate came up with eight wet lines tied to it. Bring it to the stone.');
   if(flags()===1)offer(s.crate,'Unlash the wet salvage crate',2,'The lines slip free and gather around a small dark shell.');
  },
  draw(list){
   const s=salvage();
   if(discover()&&s){
    list.push({id:'eight-diver',kind:'person',...s.keeper,tint:'#64628f',size:1,talk:true});
    if(flags()<2)list.push({id:'eight-crate',kind:'crate',...s.crate,tint:'#a46f69',size:1.35});
   }
   const posts=owned()&&!P.cave&&!P.ship?.aboard&&!P.ship?.trip&&s?findMoorings():null;
   if(posts)for(const key of ['nearPost','farPost'])
    list.push({id:'eight-pole-'+key,kind:'post',...posts[key],tint:'#dca88b',size:1.52});
   if(owned()&&E.action?.anchor)for(const [i,p] of [E.action.anchor.from,E.action.anchor.to].entries())
    list.push({id:'eight-anchored-'+i,kind:'mark',...p,tint:'#e6b19e',size:3,fill:.52});
  }
 }
}
