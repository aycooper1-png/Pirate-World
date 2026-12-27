'use strict';
// Plates are fitted in order. A wet step drops the whole rig, and no plate
// can be lent, saved, or stacked with another Stray.
function rivetheartEngine(env){
 const L={plates:0,fitting:0,hand:0,cooldown:0,age:0,windup:0};
 L.cost=big=>big?34:14;
 L.reset=()=>{L.plates=L.fitting=L.hand=L.cooldown=L.age=L.windup=0};
 function start(big){
  if(!env.ready()||L.cooldown>0||L.fitting||L.windup||env.wet()||env.balance()<L.cost(big))return false;
  if(big&&L.plates>=3)return false;
  env.spend(L.cost(big));L.cooldown=big?1.35:.66;
  if(big){L.fitting=.22;L.age=0;env.start('coat')}
  else{L.hand=.63;L.windup=.26;env.start('joint')}
  return true
 }
 L.tap=()=>start(false);
 L.hold=()=>start(true);
 L.speed=()=>L.fitting?.48:[1,.88,.76,.62][L.plates];
 L.meeting=attacker=>{
  if(!L.plates||env.rank()<3||!env.ready()||env.wet()||env.balance()<10)return false;
  env.spend(10);env.shed(L.plates);L.plates--;
  L.fitting=0;L.cooldown=Math.max(L.cooldown,.65);env.redirect(attacker);return true
 };
 L.absorb=(damage,heavy,front)=>{
  if(!L.plates||!front||!env.ready()||env.wet()||env.balance()<6)return damage;
  if(heavy){env.shed(L.plates);L.plates--;L.fitting=0;return damage}
  env.spend(6);return damage*[1,.86,.74,.61][L.plates]
 };
 L.tick=dt=>{
  if(!env.ready()||env.wet()){
   if(L.plates)env.shed(L.plates);
   L.reset();return
  }
  const d=Math.max(0,Math.min(.1,dt));
  L.cooldown=Math.max(0,L.cooldown-d);L.hand=Math.max(0,L.hand-d);
  if(L.windup>0){
   L.windup-=d;
   if(L.windup<=0){L.windup=0;env.hit()}
  }
  if(L.fitting>0){
   L.fitting-=d;
   if(L.fitting<=0){
    L.plates++;env.seat(L.plates);
    L.fitting=L.plates<3?.29:0
   }
  }
  if(L.plates&&!L.fitting){
   L.age+=d;
   if(L.age>(env.rank()>=2?13:9)){env.shed(L.plates);L.plates=0}
  }
 };
 return L
}

function rivetheartOrigin(P,owned,eligible,armour){
 const keeper={name:'Berri Vane',role:'Iron Locks service keeper',look:{seed:438,coat:'#76514a',hair:'#ae8c61',style:8,body:'dwarf',female:true}};
 let points;
 const stage=()=>P.save.flags.rivetwork||0;
 function putMarker(b,o,radii,away){
  for(const r of radii)for(let j=0;j<28;j++){
   const a=j*2.399963,q={x:o.x+Math.cos(a)*r,z:o.z+Math.sin(a)*r};
   if(islandAt(q.x,q.z)!==b||vista.solid(q.x,q.z,2.3)||P.wade?.(q.x,q.z))continue;
   if(away&&Math.hypot(q.x-away.x,q.z-away.z)<33)continue;
   if([[-2,0],[2,0],[0,2],[0,-2]].some(([x,z])=>islandAt(q.x+x,q.z+z)!==b||Math.abs(P.ground(q.x+x,q.z+z)-P.ground(q.x,q.z))>1.25))continue;
   return q
  }
 }
 function sites(b=P.land()){
  if(b?.name!=='Iron Locks'||P.cave)return null;
  if(points)return points;
  const forge=P.at('forge',b),lock=P.at('windmill',b);
  const hand=putMarker(b,forge,[29,43,63]);
  const arm=hand&&putMarker(b,lock,[30,48,64],hand);
  if(!hand||!arm)return null;
  const chest=putMarker(b,arm,[12,17,24],hand);
  if(chest)points={keeper:hand,arm,chest};return points
 }
 function offer(q,label,fn){
  const d=P.far(q.x,q.z);
  if(d<8&&eligible()&&(!P.near||P.near.d>d))P.near={label,d,fn}
 }
 function mark(n){P.save.flags.rivetwork=n;P.keep()}
 function talk(){
  if(stage()>0){P.ui.say(keeper,['There are two ways of being useful here. Hold the arm while I count the turns, or let it go early and buy another set of gears.']);return}
  P.ui.say(keeper,['The arresting arm broke under the west lock. The old crew kept spares in a service chest.','Fit the wedge back under the arm. If it holds, you can have whatever’s rattling in the other compartment.'],null,[
   {say:'Take the spare wedge.',then:()=>{mark(1);P.ui.note('Walk the service path to the broken arm.',2300)}},
   {say:'Another time.'}
  ])
 }
 return {sites,point:b=>stage()>=2?sites(b)?.chest:null,tick(){
  const q=sites();if(!q||!P.on||P.roam)return;
  offer(q.keeper,'Speak to Berri',talk);
  if(stage()===1)offer(q.arm,'Seat the spare wedge',()=>{
   if(stage()!==1)return;mark(2);P.sound('rivet',1);P.ui.note('A heavy plate slipped loose inside the service chest.',2300)
  });
  if(stage()===2&&owned()&&armour.plates>=2)offer(q.arm,'Brace the brake arm',()=>{
   if(stage()!==2||armour.plates<2||P.cutlassBalance<12)return;
   P.cutlassBalance-=12;P.cutlassBalanceUntil=P.time+1;
   mark(3);P.coins(10);P.log('Iron Locks','You braced the arresting arm while Berri set its trim.');P.keep();P.sound('rivet',3);P.ui.note('The lock is back under load · +10 coins.',2500)
  });
 },draw(list){
  const q=sites();if(!q||!P.on||P.roam)return;
  if(P.far(q.keeper.x,q.keeper.z)<165)list.push({id:'rivet-keeper',kind:'person',...q.keeper,look:keeper.look,rot:.33});
  if(P.far(q.arm.x,q.arm.z)>270)return;
  list.push({id:'rivet-arm',kind:'rivetpress',...q.arm,size:1.48},
   {id:'rivet-chest',kind:'rimecrate',...q.chest,tint:'#727377',size:1.16});
  if(stage()===1)list.push({id:'rivet-arm-beam',kind:'beam',...q.arm,tint:'#edb88d'})
 }};
}
