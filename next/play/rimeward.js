'use strict';
// Rimeward glides only across swept, connected ground. Its wedge travels
// without the captain. The later glide retains its starting heading.
function rimewardEngine(env){
 const R={active:null,wedge:null,trail:[],cooldown:0};
 const costs={wedge:16,glide:38,meeting:22};
 const near=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
 R.cost=mode=>Math.ceil(costs[mode]*(env.hot()?1.35:1));
 R.cancel=()=>{R.active=R.wedge=null;R.trail.length=0;R.cooldown=0};
 function frost(q,path){
  if(path.last&&near(q,path.last)<2.2)return;
  path.last=q;
  if(R.trail.length>=32)R.trail.shift();
  const life=env.hot()?1.1:2.8;
  R.trail.push({...q,life,max:life,a:path.a,serial:env.serial()});
  if(path.mode==='glide')env.flurry?.(q,path.a);
 }
 R.cast=(mode='wedge')=>{
  if(R.active||R.wedge||R.cooldown>0||!env.ready()||env.balance()<R.cost(mode))return false;
  const p=env.me(),a=env.bearing()+(mode==='meeting'?Math.PI:0);
  const x=Math.sin(a),z=-Math.cos(a),q={x:p.x+x*.65,z:p.z+z*.65};
  if(!env.pass(p,q))return false;
  env.spend(R.cost(mode));
  const path={mode,a,x,z,at:p,last:null,hit:new Set(),distance:0,life:mode==='glide'?1.12:mode==='meeting'?.39:.72,
   max:mode==='glide'?1.12:mode==='meeting'?.39:.72,reach:mode==='glide'?(env.rank()>=2?32:25):mode==='meeting'?8:19};
  if(mode==='wedge')R.wedge=path;else R.active=path;
  frost(p,path);R.cooldown=mode==='glide'?1.65:.95;env.start(mode);
  return true
 };
 R.brake=foe=>{
  if(!R.active||R.active.mode!=='meeting'||!foe||near(R.active.at,foe)>10||!env.clear(R.active.at,foe))return;
  const point={x:foe.x,z:foe.z};
  frost(point,{a:R.active.a,last:null});
  R.active.hit.add(foe);env.skid(foe,'meeting',point,0,0)
 };
 R.tick=dt=>{
  if(!env.ready()){R.cancel();return}
  dt=Math.max(0,Math.min(.1,dt));
  R.cooldown=Math.max(0,R.cooldown-dt);
  for(const token of R.trail)token.life-=dt;
  R.trail=R.trail.filter(token=>token.life>0);
  const p=R.active||R.wedge;if(!p)return;
  p.life=Math.max(0,p.life-dt);
  const u=1-p.life/p.max,range=p.reach*(env.hot()?.65:1);
  // Ease down near the end, without granting a sharp turn or instant brake.
  const next=range*(p.mode==='wedge'?u:1-(1-u)**1.45);
  while(next-p.distance>.00001){
   const d=Math.min(.45,next-p.distance),q={x:p.at.x+p.x*d,z:p.at.z+p.z*d};
   if(!env.pass(p.at,q)){p.life=0;break}
   p.at=q;p.distance+=d;if(p.mode!=='wedge')env.put(q);
   frost(q,p);
   for(const foe of env.targets()){
    if(p.hit.has(foe)||near(q,foe)>2.6||!env.clear(q,foe))continue;
    p.hit.add(foe);env.skid(foe,p.mode,q,p.x,p.z)
   }
  }
  if(p.life<=0){if(p.mode==='wedge')R.wedge=null;else R.active=null}
 };
 return R
}

function rimewardOrigin(P,owned,eligible,spend){
 const guide={name:'Sefa Fen',role:'White Choir ferryhand',look:{seed:221,coat:'#536c82',hair:'#dccfb6',style:7,body:'giant'}};
 let island=null,points=null;
 const at=()=>P.save.flags.rimewardOrigin||0;
 const cool=()=>P.save.flags.rimewardCool===1;
 const reward=()=>{P.save.flags.rimewardCool=2;P.coins(8);P.log('The White Choir','You brought Sefa a chest of medicine still cold after the crossing.');P.keep();P.ui.note('Cold medicine delivered · +8 coins.',2500)};
 const close=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
 function place(b,base,radii,allow=()=>true){
  for(const r of radii)for(let i=0;i<32;i++){
   const a=i*2.399963,r0=r+(i%3)*1.8;
   const q={x:base.x+Math.cos(a)*r0,z:base.z+Math.sin(a)*r0};
   if(islandAt(q.x,q.z)!==b||!allow(q)||vista.solid(q.x,q.z,2.8))continue;
   if(![[-2,0],[2,0],[0,2],[0,-2]].every(([dx,dz])=>islandAt(q.x+dx,q.z+dz)===b&&Math.abs(P.ground(q.x+dx,q.z+dz)-P.ground(q.x,q.z))<1.7))continue;
   return q
  }
  return null
 }
 function sites(b=P.land()){
  if(b?.name!=='The White Choir'||P.cave)return null;
  if(island===b)return points;
  const shore=P.shore(b),home={x:shore.x,z:shore.y},bells=P.at('harp',b),town=P.at('town',b);
  const guideAt=place(b,home,[64,78,96],q=>close(q,bells)>42);
  const wreck=place(b,home,[190,215,245,280,170],q=>close(q,bells)>72&&close(q,town)>100);
  if(!guideAt||!wreck)return null;
  const receipt=place(b,wreck,[10,15,22]),box=place(b,wreck,[16,23],q=>!receipt||close(q,receipt)>10);
  if(!receipt||!box)return null;
  island=b;points={guide:guideAt,wreck,receipt,box};return points
 }
 const select=P.ui.say;
 function offer(pos,label,fn){
  const d=P.far(pos.x,pos.z);
  if(d<8&&eligible()&&(!P.near||P.near.d>d))P.near={label,d,fn};
 }
 function talk(){
  if(cool()){select(guide,['Still cold. The hill clinic will have this tonight.'],null,[{say:'Hand over the chest.',then:()=>{if(cool())reward()}}]);return}
  if(!at()){
   select(guide,['The ferry is up on a dry shelf beyond the harbor. It is my job to bring the medicine, and my job to account for the chest.','Start with the receipt. It has a blue seal and will still have my thumbprint on it.'],null,[
    {say:'Look for the wreck.',then:()=>{P.save.flags.rimewardOrigin=1;P.keep();P.ui.note('The ferry receipt is on the high shore.',2200)}},
    {say:'Another time.'}
   ]);return
  }
  select(guide,[at()===1?'Follow the broken mast. Bring the receipt with the blue seal.':owned()?'Cool the marked chest by the wreck. The medicine has to go back to the hill.':'You found it. The pin in the chest has been cold through three summers.']);
 }
 return {
  sites,
  point:b=>at()>=2?sites(b)?.box:null,
  chill(){
   const q=sites();if(!q||!owned()||P.save.flags.rimewardCool||P.far(q.box.x,q.box.z)>=9||P.cutlassBalance<12)return false;
   spend(12);P.save.flags.rimewardCool=1;P.keep();
   P.sound('find');P.ui.note('Medicine chilled. Take the chest back to Sefa.',2200);return true
  },
  tick(){
   const q=sites();if(!q||!P.on||P.roam)return;
   offer(q.guide,'Speak to Sefa',talk);
   if(at()===1)offer(q.receipt,'Read the ferry receipt',()=>{
    P.save.flags.rimewardOrigin=2;P.keep();
    P.sound('find');P.ui.note('A cold pin is sealed inside the medicine chest.',2200)
   });
  },
  draw(list){
   const q=sites();if(!q||!P.on||P.roam)return;
   if(P.far(q.guide.x,q.guide.z)<165)list.push({id:'rimeward-ferryhand',kind:'person',...q.guide,look:guide.look,rot:.2});
   if(P.far(q.wreck.x,q.wreck.z)>=360)return;
   list.push({id:'rimeward-wreck',kind:'wreck',...q.wreck,rot:.87,size:.92});
   if(at()===1)list.push({id:'rimeward-receipt',kind:'letter',...q.receipt,lift:.42,tint:'#a4d6ef',size:1.2},
    {id:'rimeward-receipt-beam',kind:'beam',...q.receipt,tint:'#aad6ec'});
   if(at()>0)list.push({id:'rimeward-clinic',kind:'rimecrate',...q.box,tint:cool()?'#81cadf':'#514844',size:1.25});
  }
 }
}
