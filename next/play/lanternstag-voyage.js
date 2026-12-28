'use strict';

function lanternstagVoyage(P,{owned,eligible,bearing,fit,visible,spend}){
 const dry=()=>{const q=P.me();return !!islandAt(q.x,q.z)&&!P.wade?.(q.x,q.z)};
 const clear=(q,r,moving)=>fit(q,r,moving)&&!P.wade?.(q.x,q.z)&&!vista.roofAt?.(q.x,q.z);
 const pass=(p,q,r)=>islandAt(p.x,p.z)===islandAt(q.x,q.z)&&clear(q,r,true)&&
  Math.abs(P.ground(q.x,q.z)-P.ground(p.x,p.z))<Math.max(.7,Math.hypot(q.x-p.x,q.z-p.z)*.83);
 const messages={tines:'Between the Tines · catch a light blow from the front',run:'Lantern Run · keep the lane clear',
  catch:'Between the Tines',meeting:'Meeting · Between the Tines',human:'Lanternstag · captain',
  room:'The stag needs a broad, dry lane.',balance:'Lantern Run needs 28 Balance.'};
 const engine=lanternstagEngine({
  me:P.me,put:q=>P.put(q.x,q.z),bearing,ready:()=>owned()&&eligible()&&dry(),dry,
  rank:()=>P.save.stray?.rank||1,fit:clear,pass,visible,spend,
  targets:()=>P.foes.filter(f=>f.hp>0&&!f.hidden&&!P.airy?.has(f.kind)&&f.state!=='under'),
  hit:f=>P.wound(f,f.boss?1.4:2.7,true),
  counter:(f,timed)=>{f.wind=0;f.state='rest';f.t=Math.max(f.t||0,timed?.62:.35)},
  signal:kind=>{
   if(messages[kind])P.ui.note(messages[kind],1350);
   if(['tines','catch','meeting','run','strike'].includes(kind)){
    P.cutlassCancel?.();P.push.x=P.push.z=0;
    P.sound(kind==='catch'||kind==='meeting'?'counter':kind==='run'?'stomp':'tap');
   }
  }
 });

 const islandName='Stag Hill';
 let routeIsland,route;
 function sites(b=P.land()){
  if(b?.name!==islandName)return null;
  if(routeIsland===b&&route)return route;
  routeIsland=b;
  const home=P.shore(b),rng=P.seed('lanternstag:ridge-walk'),angle=rng()*Math.PI*2;
  const drySpot=q=>islandAt(q.x,q.z)===b&&vista.strayFit(q.x,q.z,2.5)&&!P.wade?.(q.x,q.z);
  // The circuit sits inland and leaves the existing hunt and settlement alone.
  const sites=b.sites||[];
  for(const reach of [90,115,140,70])for(let i=0;i<24;i++){
   const a=angle+i*Math.PI/12,c={x:home.x+Math.cos(a)*reach,z:home.y+Math.sin(a)*reach};
   const lamps=Array.from({length:3},(_,j)=>{
    const t=a+.33+j*Math.PI*2/3;
    return {x:c.x+Math.cos(t)*17,z:c.z+Math.sin(t)*17};
   });
   const posts=[c,...lamps];
   if(posts.some(q=>!drySpot(q)||sites.some(s=>Math.hypot(q.x-b.x-s.x,q.z-b.y-s.z)<29)))continue;
   if(lamps.some(q=>!Array.from({length:13},(_,j)=>j/12).every(f=>{
    const p={x:c.x+(q.x-c.x)*f,z:c.z+(q.z-c.z)*f};
    return drySpot(p)&&Math.abs(P.ground(p.x,p.z)-P.ground(c.x,c.z))<5;
   })))continue;
   const keeper={x:c.x+Math.sin(a)*5,z:c.z-Math.cos(a)*5};
   if(!drySpot(keeper))continue;
   route={keeper,cradle:c,lamps};return route;
  }
  return null;
 }
 const flags=()=>P.save.flags?.lanternstagTrail||0;
 const available=()=>!P.save.stray?.id&&!P.save.stray?.lostId;
 function mark(bit){
  P.save.flags??={};
  P.save.flags.lanternstagTrail=flags()|bit;P.keep();
 }
 function offer(p,label,fn){
  const d=P.far(p.x,p.z);
  if(d<7&&(!P.near||d<P.near.d))P.near={label,d,fn};
 }
 return {engine,sites,point:b=>available()&&flags()===15?sites(b)?.cradle:null,
  tick(){
   if(!available()||P.cave||!eligible())return;
   const s=sites();if(!s)return;
   offer(s.keeper,'Speak to the ridge keeper',()=>{
    mark(1);P.ui.note('The ridge keeper · Relight the three trail lanterns. Look for the silver tine in their cradle.',3700);
   });
   if(!(flags()&1))return;
   s.lamps.forEach((q,i)=>{
    const bit=2<<i;
    if(!(flags()&bit))offer(q,'Light trail lantern '+(i+1),()=>{
     mark(bit);P.sound('tap');
     P.ui.note(flags()===15?'All three lamps burn. Look in the lantern cradle.':'A lamp lights the path to the cradle.',2350);
    });
   });
  },
  draw(list){
   if(P.cave||P.ship?.aboard||P.ship?.trip||flags()===15&&!available())return;
   const s=sites();if(!s)return;
   list.push({id:'lanternstag-keeper',kind:'person',...s.keeper,tint:'#3c5158',size:1.03,talk:true});
   s.lamps.forEach((q,i)=>{
    const lit=Boolean(flags()&(2<<i));
    list.push({id:'stag-trail-'+i,kind:'stag-lamp',...q,lit,tint:lit?'#ffb75b':'#766262'});
    if(lit)list.push({id:'stag-trail-beam-'+i,kind:'beam',...q,tint:'#ffb75b',size:.57});
   });
  }
 };
}
