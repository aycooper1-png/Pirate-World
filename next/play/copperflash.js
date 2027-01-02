// Copperflash: bounded circuit engine, shared voyage Balance. The engine is independent of the renderer and can be exercised in Node.
'use strict';
function copperEngine(env){
 const C={energy:100,active:false,available:true,trail:[],route:[],beacons:[],marks:[],charge:0,cooldown:0,flash:0,blackout:0,thunder:0};
 const gap=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
 C.protected=()=>C.active&&C.large;
 function clear(a,b,walk=false){
  const d=gap(a,b),n=Math.max(1,Math.ceil(d/.4));let from=a;const bodies=walk?env.bodies?.()||[]:[];
  for(let i=1;i<=n;i++){const q={x:a.x+(b.x-a.x)*i/n,z:a.z+(b.z-a.z)*i/n};if(!env.pass(from,q)||bodies.some(([x,z,r])=>Math.hypot(x-q.x,z-q.z)<r+1.15))return false;from=q}
  return true
 }
 C.clear=clear;
 function pulse(at,large,seen){
  C.flash=.18;C.flashAt=at;env.pulse(at,large);
  for(const f of env.targets()){
   if(seen.has(f)||gap(at,f)>(large?14:9)||!clear(at,f))continue;
   seen.add(f);env.hit(f,large?6:3.5,at)
  }
 }
 C.cancel=()=>{C.active=false;C.route=[];C.beacons=[];C.charge=0;C.trail=[];C.flash=0;C.blackout=0;C.flashAt=null;C.thunder=0};
 C.lose=()=>{C.cancel();C.available=false};
 C.fire=(big=false)=>{
  if(!C.available||C.active||C.cooldown>0||!env.ready())return false;
  const cost=big?48:18;if(C.energy<cost)return false;
  const at=env.me(),direction=env.aim(),candidates=C.marks.filter(q=>gap(at,q)>=4&&gap(at,q)<=34&&(!big||env.landing?.(q)!==false)&&clear(at,q,!big));
  candidates.sort((a,b)=>direction(a)-direction(b)||gap(at,a)-gap(at,b));
  // Only three conductors exist in this pilot. Try all orders so the first
  // close, visible mark cannot leave a two-hop route behind an obstruction.
  let route=[];
  function find(from,visited){
   if(visited.length>route.length)route=visited;
   if(visited.length>=(big?3:(env.tapHops?.()||1)))return;
   for(const q of candidates)if(!visited.includes(q)&&gap(from,q)<=34&&clear(from,q,!big))find(q,[...visited,q]);
  }
  find(at,[]);
  if(big){
   // Grounded circuit marks belong to this cast only. First look near foes,
   // then use open space around the last safe position, with each link swept.
   const targets=env.targets().filter(q=>Number.isFinite(q.x)&&Number.isFinite(q.z));
   while(route.length<3){
    const from=route.at(-1)||at,possible=[];
    for(const target of targets){
     const d=gap(from,target);
     if(d<12||d>32)continue;
     const reach=Math.min(28,d-2);
     if(reach<12)continue;
     possible.push({x:from.x+(target.x-from.x)*reach/d,z:from.z+(target.z-from.z)*reach/d});
    }
    const clearMark=q=>gap(at,q)>=7&&route.every(p=>gap(p,q)>=7)&&env.landing?.(q)!==false&&clear(from,q);
    possible.sort((a,b)=>direction(a)-direction(b));
    let mark=possible.find(clearMark);
    const heading=env.bearing?.(from)??0;
    for(const radius of [19,13,27]){
     for(let i=0;!mark&&i<12;i++){
      const a=heading+(i%2?-1:1)*Math.ceil(i/2)*Math.PI/6;
      const q={x:from.x+Math.sin(a)*radius,z:from.z-Math.cos(a)*radius};
      if(clearMark(q))mark=q;
     }
     if(mark)break;
    }
    if(!mark)break;
    route.push(mark);
   }
   if(!route.length){env.fizzle?.();return false}
  }
  C.beacons=big?route.slice():[];
  C.energy-=cost;env.spent?.();C.cooldown=big?1.3:.5;C.charge=0;C.seen=new Set();C.route=route;C.active=true;C.t=.16;C.large=big;
  C.trail=[];C.thunder=0;C.blackout=big?.09:0;pulse(at,big,C.seen);if(big)env.name('Harbour Circuit!');
  return true
 };
 C.evade=(ordinary,counter=false)=>{
  if(!C.active||(!C.large&&(!ordinary||counter)))return false;
  env.evade();return true
 };
 C.tick=dt=>{
  if(!env.ready()){C.cancel();return}
  if(!Number.isFinite(dt)||dt<=0)return;
  C.cooldown=Math.max(0,C.cooldown-dt);C.flash=Math.max(0,C.flash-dt);C.blackout=Math.max(0,C.blackout-dt);C.trail=C.trail.filter(s=>(s.life-=dt)>0);
  if(C.thunder>0&&(C.thunder-=dt)<=0){C.thunder=0;env.thunder?.()}
  if(!C.active){if(!env.sharedBalance)C.energy=Math.min(100,C.energy+dt*11);return}
  C.t-=dt;if(C.t>0)return;
  const dest=C.route.shift();
  if(!dest){C.active=false;C.beacons=[];if(C.large)C.thunder=.24;return}
  const at=env.me();if(!clear(at,dest,!C.large)||C.large&&env.landing?.(dest)===false){C.active=false;C.route=[];C.beacons=[];return}
  C.trail.push({a:at,b:dest,life:C.large?1.08:.48});env.put(dest);pulse(dest,C.large,C.seen);C.t=.19
 };
 return C
}
// A single, versioned Stray slot.
// Other powers can use this same slot and recovery location when their reviews pass.
function strayState(save){
 if(save.stray?.v===1)return save.stray;
 return save.stray={v:1,id:null,rank:0,uses:0,site:'Petalwind'};
}
if(typeof Play!=='undefined'){
 const P=Play,baseHurt=P.hurt,fall=P.fall,pace=P.pace,tick=P.tick,strike=P.strike,shove=P.shove,canJump=P.canJump,
 advance=P.cutlassAdvance,press=P.cutlassPress,guardDown=P.cutlassGuardDown,rollStart=P.rollStart,begin=P.begin,load=P.load;
 // The small tales round a power ask only whether you have it, whichever engine drives it.
 const has=id=>P.on&&state()?.id===id;
 const state=()=>P.save.stray,lowOwned=()=>P.on&&state()?.id==='lowstar'&&!plugs.lowstar&&!!P.lowstar,owned=()=>P.on&&state()?.id==='copperflash'&&!plugs.copperflash,bearOwned=()=>P.on&&state()?.id==='crownback'&&!plugs.crownback&&!!P.crownback,knockOwned=()=>P.on&&state()?.id==='knockseed'&&!plugs.knockseed&&!!P.knockseed,emberOwned=()=>P.on&&state()?.id==='emberwake'&&!plugs.emberwake&&!!P.emberwake,rimeOwned=()=>P.on&&state()?.id==='rimeward'&&!plugs.rimeward&&!!P.rimeward,cloudOwned=()=>P.on&&state()?.id==='cloudkeel'&&!plugs.cloudkeel&&!!P.cloudkeel,rivetOwned=()=>P.on&&state()?.id==='rivetheart'&&!plugs.rivetheart&&!!P.rivetheart,highOwned=()=>P.on&&state()?.id==='highreach'&&!plugs.highreach&&!!P.highreach,driftOwned=()=>P.on&&state()?.id==='driftgrain'&&!plugs.driftgrain&&!!P.driftgrain,stagOwned=()=>P.on&&state()?.id==='lanternstag'&&!plugs.lanternstag&&!!P.lanternstag,wallOwned=()=>P.on&&state()?.id==='bulwarkhand'&&!plugs.bulwarkhand&&!!P.bulwark,duskOwned=()=>P.on&&state()?.id==='duskpool'&&!plugs.duskpool&&!!P.duskpool,eightOwned=()=>P.on&&state()?.id==='eightwake'&&!plugs.eightwake&&!!P.eightwake,plugs={},mores={},plug=()=>P.on&&plugs[state()?.id]||null,more=()=>P.on&&mores[state()?.id]||null,extra=()=>plug()||more(),anyOwned=()=>!!plug()||lowOwned()||duskOwned()||eightOwned()||wallOwned()||stagOwned()||driftOwned()||highOwned()||owned()||bearOwned()||knockOwned()||emberOwned()||rimeOwned()||cloudOwned()||rivetOwned();
 const eligible=()=>!!P.on&&!P.roam&&!P.cave&&!P.vault&&!P.ride&&!P.dodge&&!P.ship?.trip&&!P.ship?.aboard&&!!islandAt(player.x,player.y)&&!P.busy()&&!atlas&&!book.open&&(!jumpHeight()||P.air?.on);
 // Some powers may start in the middle of a jump: that is how a chain of flashes becomes flight.
 const jumping=()=>jumpTime>0&&!!P.on&&!P.roam&&!P.cave&&!P.vault&&!P.ride&&!P.dodge&&!P.ship?.trip&&!P.ship?.aboard&&!!islandAt(player.x,player.y)&&!P.busy()&&!atlas&&!book.open;
 // A shape stays while you jump, roll or talk. (It used to fall off you the moment your feet left the ground.)
 const shape=()=>!!P.on&&!P.roam&&!P.cave&&!P.ride&&!P.ship?.trip&&!P.ship?.aboard&&!P.falling&&!!islandAt(player.x,player.y);
 const ready=()=>owned()&&eligible();
 let barrelIsland=null,barrels=[],barrelSites=[];
 const placedBarrels=new Set();
 function localBarrels(){
  const b=P.land();
  if(!b?.culture||P.cave)return [];
  if(b!==barrelIsland){
   barrelIsland=b;barrels=[];placedBarrels.clear();
   barrelSites=[['dock',P.shore(b)],['town',P.at?.('town',b)]]
  }
  // Loose dock cargo: separate from buildings, quest props and land collisions.
  for(const [id,q] of barrelSites){
   const z=q?.z??q?.y;
   if(!q||P.far(q.x,z)>160||placedBarrels.has(id))continue;
   placedBarrels.add(id);
   const nearby=P.bodies(),rng=P.seed('cargo:'+b.name+id),offset=rng()*Math.PI*2;
   for(let i=0,n=0;i<24&&n<3;i++){
    const a=offset+i*2.39996,r=11+i*.53,x=q.x+r*Math.cos(a),y=z+r*Math.sin(a);
    if(islandAt(x,y)!==b||vista.solid(x,y,2.3)||nearby.some(([u,v,w])=>Math.hypot(u-x,v-y)<w+2.5)||barrels.some(p=>Math.hypot(p.x-x,p.z-y)<5))continue;
    barrels.push({x,z:y,angle:a});n++;
   }
  }
  return barrels
 }
 const env={
  sharedBalance:true,tapHops:()=>state()?.rank>=2?2:1,ready,me:P.me,put:q=>P.put(q.x,q.z),
  aim:()=>q=>Math.abs(P.turn(yaw,Math.atan2(q.x-player.x,player.y-q.z))),
  pass:(a,b)=>(!P.plumbFight||P.plumbFight.canMove(a,b))&&islandAt(a.x,a.z)===islandAt(b.x,b.z)&&!!islandAt(b.x,b.z)&&!vista.solid(b.x,b.z,1.15)&&Math.abs(P.ground(a.x,a.z)-P.ground(b.x,b.z))<.8,
  bearing:()=>yaw,landing:q=>!!islandAt(q.x,q.z)&&!vista.solid(q.x,q.z,1.7),
  bodies:()=>P.bodies?.()||[],
  targets:()=>P.foes.filter(f=>f.hp>0&&!f.hidden&&f.state!=='under'),
  hit:(f,d,from)=>{
   const hp=f.hp;P.wound(f,f.boss?d*.45:d,true);
   if(f.hp<hp&&d>=6){f.copperShock=P.time+.38;if(!f.boss&&f.hp>0){
    const a=Math.atan2(f.z-from.z,f.x-from.x),throwBy=f.size>2?3:6.8;
    P.move(f,Math.cos(a)*throwBy,Math.sin(a)*throwBy,false);
    f.state='rest';f.t=Math.max(f.t||0,.72);f.wind=0;
    if(f.k?.man)f.recoil={at:P.time,side:Math.sign(Math.cos(a))||1,fall:true};
   }
    vista.stage.burst(f.x,P.ground(f.x,f.z)+2.7,f.z,10,'#788994',3,5,.8);
    vista.stage.burst(f.x,P.ground(f.x,f.z)+3,f.z,8,'#f2b775',8,5,.5)}
  },
  pulse:(p,big)=>{
   vista.stage.burst(p.x,P.ground(p.x,p.z)+2.6,p.z,big?22:12,'#ffc078',big?12:8,5,.48);
   P.sound('crack');P.shake=Math.max(P.shake,big?.62:.22);
   if(big)for(const b of localBarrels())if(!b.broken&&Math.hypot(p.x-b.x,p.z-b.z)<13&&C.clear(p,b)){
    b.broken=true;
    const y=P.ground(b.x,b.z);
    vista.stage.burst(b.x,y+1.6,b.z,24,'#c38b57',11,5,.85);
    vista.stage.burst(b.x,y+.52,b.z,12,'#716052',5,3,.47)
   }
  },
  thunder:()=>P.sound('thunder'),fizzle:()=>{P.sound('crack');P.ui.note('No clear ground for the circuit.',1100)},
  spent:()=>{P.cutlassBalanceUntil=P.time+1},
  name:n=>{P.push.x=P.push.z=0;P.ui.note(n,1400)},evade:()=>P.sound('evade')
 };
 const C=P.copperflash=copperEngine(env);
 Object.defineProperty(C,'energy',{get:()=>P.cutlassBalance??100,set:v=>{P.cutlassBalance=v}});
 C.available=false;
 // Crownback uses the same saved power slot, shared balance and input.
 const kinds={lowstar:{name:'Lowstar',site:'Copperlight',tint:'#ead9b6',rim:'#a08b6e',prop:'gear'},duskpool:{name:'Duskpool',site:'Low Lantern',tint:'#a193f0',rim:'#454066',prop:'jar'},eightwake:{name:'Eightwake',site:'Nacre Key',tint:'#8e86cc',rim:'#ecb689',prop:'shell'},bulwarkhand:{name:'Bulwarkhand',site:'Ravenport',tint:'#76ccba',rim:'#d58b72',prop:'bulwark-token'},lanternstag:{name:'Lanternstag',site:'Stag Hill',tint:'#ffe7ad',rim:'#c1d1d7',prop:'stag-tine'},copperflash:{name:'Copperflash',site:'Petalwind',tint:'#d8f7ff',rim:'#c97d42',prop:'jar'},crownback:{name:'Crownback',site:'Green Cathedral',tint:'#e4c09a',rim:'#a45d37',prop:'crown'},knockseed:{name:'Knockseed',site:'Smugglers Bell',tint:'#deb06d',rim:'#ca533b',prop:'pod'},emberwake:{name:'Emberwake',site:'Coconut Cay',tint:'#ffad49',rim:'#cb3d23',prop:'emberstray'},rimeward:{name:'Rimeward',site:'The White Choir',tint:'#b7edff',rim:'#314d6d',prop:'rimepin'},cloudkeel:{name:'Cloudkeel',site:'Springtide',tint:'#e4e8d4',rim:'#b87956',prop:'cloudcase'},rivetheart:{name:'Rivetheart',site:'Iron Locks',tint:'#99acac',rim:'#554958',prop:'rivetcase'},highreach:{name:'Highreach',site:'Giantfoot',tint:'#e2b374',rim:'#59463e',prop:'highreachring'},driftgrain:{name:'Driftgrain',site:'Sunspill',tint:'#c8bba1',rim:'#337291',prop:'driftgrain-vessel'}};
 // 054 · The socket. Newer powers are one file each: strayPower('id',{name,site,tint,rim,prop,word,label,icon,cost,how,ranks},tools=>engine).
 // engine: cast(big), meet(from), tick(dt), draw(list,t), cancel(), reset(), busy() while it moves the captain, pose() for the body, blow(n,o)→false when a blow misses.
 const strayFiles=globalThis.strayPowers||[];
 for(const f of strayFiles)kinds[f.id]={...kinds[f.id],...f.about};
 const kindSite=(id,s)=>s.lostId===id?s.site:id==='copperflash'&&!s.lostId?(s.site||kinds[id].site):kinds[id].site;
 const clearForm=(q,r,moving=false)=>{
  const b=islandAt(q.x,q.z);if(!b||P.cave||P.ship?.trip||P.ship?.aboard)return false;
  if(vista.strayFit?!vista.strayFit(q.x,q.z,r):vista.solid(q.x,q.z,r))return false;
  const h=P.ground(q.x,q.z);
  for(let i=0;i<8;i++){const a=i*Math.PI/4,x=q.x+r*Math.cos(a),z=q.z+r*Math.sin(a);
   if(islandAt(x,z)!==b||Math.abs(P.ground(x,z)-h)>(r>5?5:2.8))return false}
  if(!moving&&(P.bodies?.()||[]).some(([x,z,d])=>Math.hypot(x-q.x,z-q.z)<r+d))return false;
  return true
 };
 const spendRime=n=>{P.cutlassBalance-=n;P.cutlassBalanceUntil=P.time+1};
 let rimeSerial=0;
 const R=P.rimeward=typeof rimewardEngine==='function'?rimewardEngine({
  ready:()=>rimeOwned()&&eligible()&&!P.wade?.(player.x,player.y),
  balance:()=>P.cutlassBalance,rank:()=>state()?.rank||1,hot:()=>P.land()?.weather==='ember'||P.land()?.weather==='dust',
  me:P.me,bearing:()=>yaw,serial:()=>++rimeSerial,spend:spendRime,targets:env.targets,clear:(a,b)=>C.clear(a,b),
  pass:(a,b)=>env.pass(a,b)&&!P.wade?.(b.x,b.z)&&!(P.bodies?.()||[]).some(([x,z,r])=>Math.hypot(x-b.x,z-b.z)<r+1.05),
  put:q=>P.put(q.x,q.z),
  flurry:(q,a)=>{
   for(const side of [-1,1]){
    const x=q.x+Math.cos(a)*side*1.2,z=q.z+Math.sin(a)*side*1.2;
    vista.stage.burst(x,P.ground(x,z)+.22,z,4,'#dceef2',6,3,.48)
   }
  },
  skid:(f,mode,spot,x,z)=>{
   const hp=f.hp;P.wound(f,f.boss?1.2:mode==='glide'?4:2.5,mode==='glide');
   if(f.hp<hp&&!f.boss&&f.hp>0){P.move(f,x*3,z*3,false);f.state='rest';f.wind=0;f.t=Math.max(f.t||0,.63);f.open=Math.max(f.open||0,.35)}
   vista.stage.burst(spot.x,P.ground(spot.x,spot.z)+.5,spot.z,11,'#baeaff',4,3,.5)
  },
  start:mode=>{
   if(mode!=='wedge'){P.cutlassCancel?.();P.push.x=P.push.z=0}
   P.sound(mode==='glide'?'breaker':'crack');
   P.ui.note(mode==='meeting'?'Meeting · Last Brake':mode==='glide'?'Cold Keel':'Rime Wedge',1100)
  }
 }):null;
 const origin=R?rimewardOrigin(P,()=>has('rimeward'),eligible,spendRime):null;
 if(R)R.sites=origin.sites;
 const beforeCloudLand=P.land;
 const cloudRegatta=()=>P.tale.current?.def?.do==='regatta'||P.helm?.regatta;
 const cloudFit=(q,b)=>!!b&&islandAt(q.x,q.z)===b&&!vista.solid(q.x,q.z,1.5)&&!P.wade?.(q.x,q.z);
 const A=P.cloudkeel=typeof cloudkeelEngine==='function'?cloudkeelEngine({
  ready:()=>cloudOwned()&&eligible()&&!cloudRegatta(),
  flyReady:()=>cloudOwned()&&!P.busy()&&!P.cave&&!P.ship?.aboard&&!P.ship?.trip&&!P.ride&&!P.falling&&!atlas&&!book.open&&!cloudRegatta(),
  balance:()=>P.cutlassBalance,spend:spendRime,rank:()=>state()?.rank||1,
  me:P.me,bearing:()=>yaw,landHere:beforeCloudLand,fit:cloudFit,pass:(q,b)=>!!b&&islandAt(q.x,q.z)===b,
  clearAbove:(q,h)=>!vista.solid(q.x,q.z,1.5)||Number.isFinite(vista.roofAt?.(q.x,q.z)?.y)&&vista.roofAt(q.x,q.z).y+.8<h,
  height:q=>P.ground(q.x,q.z),
  put:q=>{P.put(q.x,q.z);walking=false},
  land:q=>{P.put(q.x,q.z);vista.landAt?.(player);P.keep()},
  space:()=>clearForm(P.me(),3.6),
  wet:()=>!!P.wade?.(player.x,player.y)||P.land()?.weather==='squall'||(P.sea?.storm||0)>.65,
  wind:a=>-Math.cos(P.turn(a-Math.PI/2,P.helm.windAt(player.x,player.y,P.time))),
  change:form=>{P.cutlassCancel?.();P.sound('jump');P.ui.note(['Cloudkeel · human','Cloudkeel · hybrid','Cloudkeel · albatross'][form],1300)},
  start:(mode,form)=>{P.cutlassCancel?.();P.push.x=P.push.z=0;P.sound('jump');P.ui.note(mode==='bank'?'Meeting · Crosswind Fold':['Cloudkeel hop','Cloudkeel glide','Cloudkeel lift'][form],1300)},
  hit:(at,move)=>{
   let best=6,target=null;
   for(const f of env.targets()){
    const u=f.x-at.x,v=f.z-at.z,d=Math.hypot(u,v);
    if(d>=best||Math.abs(P.turn(dir,Math.atan2(v,u)))>1.07||!C.clear(at,f))continue;
    best=d;target=f
   }
   if(target&&(!A.flight||A.flight.h<(target.size||1)*3+3)){
    P.wound(target,(move==='dive'?7:4)*(target.boss?.58:1),move==='dive');
    vista.stage.burst(target.x,P.ground(target.x,target.z)+2,target.z,12,'#d5ebea',5,4,.55);P.sound('hit')
   }else P.sound('swing');
  }
 }):null;
 const cliff=A?cloudkeelOrigin(P,()=>has('cloudkeel'),eligible):null;
 if(A)A.sites=cliff.sites;
 P.cloudAdvance=dt=>{if(!A?.flight)return false;A.tick(Math.min(.08,dt));return true};
 const V=P.rivetheart=typeof rivetheartEngine==='function'?rivetheartEngine({
  ready:()=>rivetOwned()&&eligible(),wet:()=>!!P.wade?.(player.x,player.y),rank:()=>state()?.rank||1,balance:()=>P.cutlassBalance,spend:spendRime,
  start:mode=>{P.cutlassCancel?.();P.sound(mode==='joint'?'swing':'tap');P.ui.note(mode==='coat'?'Stove Coat · seating plates':'Hammer Joint',1350)},
  seat:plate=>{P.sound('rivet',plate);const p=P.me();vista.stage.burst(p.x,P.ground(p.x,p.z)+2+plate*.34,p.z,8,'#ed9a54',4,4,.44)},
  shed:plate=>{P.sound('rivet',plate+1);const p=P.me();vista.stage.burst(p.x,P.ground(p.x,p.z)+1,p.z,12,'#788991',7,5,.55)},
  hit:()=>{
   const p=P.me();let gap=7.8,target=null;
   for(const foe of env.targets()){
    const x=foe.x-p.x,z=foe.z-p.z,d=Math.hypot(x,z);
    if(d>=gap||Math.abs(P.turn(dir,Math.atan2(z,x)))>1.05||!C.clear(p,foe))continue;
    gap=d;target=foe
   }
   if(target){P.wound(target,target.boss?3.1:6.2,true);P.sound('rivet',2);if(!target.boss){target.wind=0;target.state='rest';target.t=Math.max(.58,target.t||0)}}
   vista.stage.slash?.(p.x,p.z,Math.PI/2-dir,'#e6c4a7',1.1,4.5)
  },
  redirect:f=>{if(f&&!f.boss){f.wind=0;f.state='rest';f.t=Math.max(f.t||0,.52)}P.sound('counter');P.ui.note('Meeting · Throw the Rivet',1200)}
 }):null;
 const service=V?rivetheartOrigin(P,rivetOwned,eligible,V):null;
 if(V)V.sites=service.sites;
 const damp=()=>{const m=P.me(),b=P.land();return !!(b?.weather==='rain'||b?.weather==='squall'||b?.cold||P.wade?.(m.x,m.z))};
 const E=P.emberwake=typeof emberwakeEngine==='function'?emberwakeEngine({
  ready:()=>emberOwned()&&eligible()&&!P.wade?.(player.x,player.y),balance:()=>P.cutlassBalance,rank:()=>state()?.rank||1,damp,
  me:P.me,bearing:()=>yaw,spend:n=>{P.cutlassBalance-=n;P.cutlassBalanceUntil=P.time+1},put:q=>P.put(q.x,q.z),
  open:q=>!!islandAt(q.x,q.z)&&islandAt(q.x,q.z)===P.land()&&!vista.solid(q.x,q.z,1.2),
  pass:(a,b)=>env.pass(a,b),clear:(a,b)=>C.clear(a,b),targets:env.targets,
  start:(mode,wet)=>{P.cutlassCancel?.();P.push.x=P.push.z=0;P.calm=0;P.sound('emberWake');P.ui.note(mode==='hearth'?'Hearthstorm!':mode==='meeting'?'Meeting · flare aside':'Cinder Rush!'+(wet?' · damp air weakens the flame':''),1400)},
  flame:(q,size)=>{vista.stage.burst(q.x,P.ground(q.x,q.z)+1,q.z,Math.ceil(size*6),'#ff9746',6,8,.60)},
  wave:(m,r,i)=>{P.sound('emberWave',i);P.shake=Math.max(P.shake,.4+i*.34);P.scatterCrowd={x:m.x,z:m.z,at:P.time,range:r}},
  hit:(f,d,a)=>{const old=f.hp;P.wound(f,f.boss?d*.52:d,d>=4);if(f.hp<old&&!f.boss&&f.hp>0&&d>=4){f.open=Math.max(.3,f.open||0);f.state='rest';f.wind=0;f.t=Math.max(f.t||0,.55);const x=f.x-a.x,z=f.z-a.z,n=Math.hypot(x,z)||1;P.move?.(f,x/n*4,z/n*4,false)}},
  finish:()=>{}
 }):null;
 const B=P.crownback=(typeof crownbackEngine==='function'?crownbackEngine({
  // Whoever stands near makes way; only walls and cliffs can refuse a shape.
  ready:()=>bearOwned()&&shape(),me:P.me,clear:(q,r)=>clearForm(q,r,true),balance:()=>P.cutlassBalance??100,
  spend:n=>{P.cutlassBalance=Math.max(0,P.cutlassBalance-n);P.cutlassBalanceUntil=P.time+1},
  recharge:n=>{P.cutlassBalance=Math.min(100,P.cutlassBalance+n)},
  changed:form=>{P.cutlassCancel?.();P.push.x=P.push.z=0;P.sound('roar');const m=P.me();vista.stage.burst(m.x,P.ground(m.x,m.z)+2, m.z,18,'#d2ab7c',12,6,.5);P.ui.note(form===2?'Crownback · whole bear':'Crownback · hybrid',1200)},
  reverted:()=>P.ui.note('Crownback · human form',900),
  windup:action=>{P.cutlassCancel?.();P.push.x=P.push.z=0;P.sound(action==='roar'?'roar':'swing');P.calm=0},
  impact:action=>{
   const at=P.me(),level=state()?.rank||1,roar=action==='roar',whole=action==='swipe',range=roar?30+(level>=2?7:0):whole?21:9.2;
   const dir0=Math.PI/2-dir;
   for(const f of P.foes.slice()){
    if(f.hidden||f.state==='under'||f.hp<=0)continue;
    const d=Math.hypot(f.x-at.x,f.z-at.z),angle=Math.abs(P.turn(dir0,Math.atan2(f.x-at.x,f.z-at.z)));
    if(d>range+(f.size||1)||!roar&&d>4&&angle>1.23||!C.clear(at,f))continue;
    const old=f.hp,damage=roar?10+(level>=3?4:0):whole?5.8:3.2;
    P.wound(f,f.boss?damage*.48:damage,true);
    if(f.hp<old&&!f.boss&&f.hp>0){
     const a=Math.atan2(f.x-at.x,f.z-at.z),push=roar?16:whole?8:4;
     P.move?.(f,Math.sin(a)*push,Math.cos(a)*push,false);
     f.state='rest';f.t=Math.max(f.t||0,roar&&f.hp<=5?2.2:.85);f.wind=0;
     if(f.k?.man){f.recoil={at:P.time,side:1,fall:roar};if(roar&&f.hp<=5&&f.look?.armed){f.crownDrop=P.time+2.2}}
    }
   }
   if(roar){
    B.impact={x:at.x,z:at.z,at:P.time,range};
    P.shake=Math.max(P.shake,2.2);P.sound('thunder');P.ui.note('Housebreaker Roar!',1500);
    P.scatterLoose?.(at,range);P.scatterCrowd={x:at.x,z:at.z,at:P.time,range};
    for(let i=0;i<8;i++){const a=i*Math.PI/4,r=9,x=at.x+Math.sin(a)*r,z=at.z+Math.cos(a)*r;
     if(islandAt(x,z)===P.land()&&!vista.solid(x,z,1))vista.stage.burst(x,P.ground(x,z)+.4,z,15,'#bfa17c',16,7,1.1)}
   }else{
    P.shake=Math.max(P.shake,whole?.8:.42);vista.stage.slash?.(at.x,at.z,dir0,'#e9b18a',whole?2.4:1.1,whole?8:4);P.sound('hit')
   }
  }
 }):null);
 // Knockseed is the third occupant of the same slot. Its fuse is independent
 // of the sword clock and follows a moving hostile hull only when attached.
 const Kapi=globalThis.pirateKnockseed,land0=P.land;
 const knockReady=()=>knockOwned()&&!P.roam&&!P.cave&&!P.vault&&!P.ride&&!P.dodge&&!P.ship?.trip&&!P.busy()&&!atlas&&!book.open&&!P.knockFlight&&!P.knockPerch&&(!!land0()||!!P.ship?.aboard)&&!jumpHeight();
 const knockReach=(a,b)=>a.id||b.id?true:C.clear(a,b);
 const resolveSeed=p=>{if(!p.id)return p;const e=P.sea.hullById?.(p.id);return e?{...p,x:e.x,z:e.z}:null};
 P.knockImpacts=[];P.knockFlight=null;P.knockPerch=null;
 // On wide wings out over the water you still belong to the last island you were above.
 P.land=()=>P.knockFlight?.land||A?.flight?.land||land0()||(P.air?.on&&P.air.wing?.sea?P.air.land:null);
 P.knockCancelFlight=()=>{const f=P.knockFlight||P.knockPerch;if(!f)return false;P.knockFlight=P.knockPerch=null;const safe=f.safe||f.from;P.put(safe.x,safe.z);vista.landAt?.(player);return true};
 function landingClear(q){return !!islandAt(q.x,q.z)&&!vista.solid(q.x,q.z,1.8)&&(!vista.free||vista.free(q.x,q.z))&&!(P.bodies?.()||[]).some(([x,z,r])=>Math.hypot(q.x-x,q.z-z)<r+1.5)}
 function launch(user,p){
  if(P.ship?.aboard||P.knockFlight||!land0()||P.cave||Math.hypot(user.x-p.x,user.z-p.z)>8)return false;
  let ax=user.x-p.x,az=user.z-p.z,n=Math.hypot(ax,az);if(p.self||n<.6){ax=p.ax;az=p.az;n=Math.hypot(ax,az)||1}ax/=n;az/=n;
  const max=state().rank>=2?54:42,start=land0(),y0=P.ground(user.x,user.z);let target=null;
  // A downward seed can put you on a real broad roof in the aim direction.
  // Test just the three straight-ahead candidates, then use the original safe-ground search.
  if(p.self&&vista.roofAt)for(const d of [max,max-8,max-16]){
   const q={x:user.x+ax*d,z:user.z+az*d},roof=vista.roofAt(q.x,q.z);
   if(!roof||Math.abs(roof.y-y0)>12||islandAt(q.x,q.z)!==start)continue;
   target={...q,roof};break
  }
  for(const d of [max,max-8,max-16,24,16,9])for(const off of [0,.23,-.23,.45,-.45]){
   const a=Math.atan2(az,ax)+off,q={x:user.x+Math.cos(a)*d,z:user.z+Math.sin(a)*d};if(target||!landingClear(q)||Math.abs(P.ground(q.x,q.z)-y0)>12)continue;
   // Check low obstruction at the beginning and end, and allow a bounded arc
   // over a gap only when the destination is a supported, clear landing.
   let clear=true;for(let j=1;j<12;j++){const t=j/12,x=user.x+(q.x-user.x)*t,z=user.z+(q.z-user.z)*t,lift=14*4*t*(1-t);if(lift<5.3&&vista.solid(x,z,1.0,lift<2.2?1:4)){clear=false;break}}if(clear)target=q
  }
  if(!target){P.ui.note('No clear landing for the seed leap.',1200);return false}
  P.cutlassCancel?.();P.push.x=P.push.z=0;P.safe=Math.max(P.safe,1.4);P.knockFlight={from:{x:user.x,z:user.z},to:target,land:start,t:0,h:0,fromY:y0};P.sound('jump');return true
 }
 // Standing on the broad checked patch, not on the building's collision floor.
 // Jump returns to the last supported ground by a visible arc. Saves also use
 // that ground, so a reload or a map/menu interrupt never strands the player.
 P.knockLeaveRoof=()=>{const r=P.knockPerch;if(!r)return false;const m=P.me();P.knockPerch=null;P.knockFlight={from:m,to:r.safe,safe:r.safe,land:r.land,t:0,h:r.h,fromY:r.y};P.sound('jump');return true};
 P.knockRoofStep=(x,z,dt)=>{
  const r=P.knockPerch;if(!r)return false;const m=P.me(),u=m.x+x*dt*13,v=m.z+z*dt*13;
  if(Math.hypot(u-r.x,v-r.z)<=.8){P.put(u,v);return true}
  // Re-read the actual broad surface no more than three times a second.
  // A modest walk along the roof is allowed; the safe ground stays in leap range.
  if(Math.hypot(u-r.entry.x,v-r.entry.z)<8&&(r.check||0)<P.time){
   r.check=P.time+.33;const q=vista.roofAt?.(u,v);if(q&&Math.abs(q.y-r.y)<.52){Object.assign(r,{x:u,z:v,y:q.y,h:q.h});P.put(u,v);return true}
  }
  if(!r.note||P.time-r.note>2){r.note=P.time;P.ui.note('Jump to descend from this roof.',1000)}return true
 };
 P.knockAdvance=dt=>{const f=P.knockFlight;if(!f)return false;if(P.busy()||atlas||book.open||P.falling){P.knockCancelFlight();return false}f.t=Math.min(1,f.t+dt/1.05);const a=f.t,x=f.from.x+(f.to.x-f.from.x)*a,z=f.from.z+(f.to.z-f.from.z)*a,y0=f.fromY??P.ground(f.from.x,f.from.z),y1=f.to.roof?.y??P.ground(f.to.x,f.to.z);f.h=Math.max(0,y0+(y1-y0)*a+14*4*a*(1-a)-P.ground(x,z));P.put(x,z);P.safe=Math.max(P.safe,.25);walking=false;
  if(a===1){if(f.to.roof){const roof=vista.roofAt?.(f.to.x,f.to.z);if(!roof){P.knockCancelFlight();return true}P.knockPerch={x:f.to.x,z:f.to.z,y:roof.y,h:roof.h,safe:f.from,entry:{x:f.to.x,z:f.to.z},land:f.land};P.knockFlight=null;P.ui.note('Up on the roof. Jump to descend.',2600);P.keep();P.sound('tap');return true}
   if(!landingClear(f.to)){P.knockCancelFlight();return true}P.knockFlight=null;vista.landAt?.(player);P.keep();P.sound('tap')}
  return true
 };
 const K=P.knockseed=Kapi?.make({user:P.me,balance:()=>P.cutlassBalance??100,spend:n=>{P.cutlassBalance-=n;P.cutlassBalanceUntil=P.time+1},radius:()=>Kapi.config.radius+(state()?.rank>=3?3:state()?.rank>=2?1.5:0),
  reach:knockReach,surface:p=>p.id?!!P.sea.hullById?.(p.id):!!islandAt(p.x,p.z)&&!vista.solid(p.x,p.z,.75),resolve:resolveSeed,
  targets:()=>P.foes.filter(f=>f.hp>0&&!f.hidden&&f.state!=='under'),
  armed:n=>{P.sound('knockFuse');P.ui.note(n===5?'Fivefold · listen to the fuse':'Knockseed planted · step back',1700)},
  blast:p=>{const radius=Kapi.config.radius+(state()?.rank>=2?2:0);P.sound('knockBurst',p.order);P.shake=Math.max(P.shake,1.25);if(p.id){P.sea.knockHull?.(p.id);return}
   P.knockImpacts.push({x:p.x,z:p.z,at:P.time,range:radius});if(P.knockImpacts.length>5)P.knockImpacts.shift();P.scatterLoose?.(p,radius);P.scatterCrowd={x:p.x,z:p.z,at:P.time,range:radius};
   vista.stage.burst(p.x,P.ground(p.x,p.z)+.7,p.z,62,'#d5b08b',23,14,1.2);vista.stage.burst(p.x,P.ground(p.x,p.z)+.3,p.z,27,'#967d63',13,7,1.3);P.ui.note(p.order===5?'Fivefold complete!':'Pressure burst '+p.order,650)},
  strike:(actor,p)=>{const old=actor.hp,amount=state()?.rank>=3?7:5;P.wound(actor,actor.boss?amount*.45:amount,true);if(!actor.boss&&actor.hp>0&&actor.hp<old){const a=Math.atan2(actor.z-p.z,actor.x-p.x);P.move?.(actor,Math.cos(a)*8,Math.sin(a)*8,false);actor.state='rest';actor.t=Math.max(actor.t||0,.85);actor.wind=0;if(actor.k?.man)actor.recoil={at:P.time,side:1,fall:true}}},recoil:launch
 });
 // A joined trial may accidentally load an engine after this dispatcher. Fail visibly,
 // keep the saved ownership, and hide an unavailable action instead of dereferencing null.
 const H=P.highreach=typeof highreachEngine==='function'?highreachEngine({
  ready:()=>highOwned()&&!!islandAt(player.x,player.y)&&!P.cave&&!P.ship?.aboard&&!P.ship?.trip&&!P.falling&&!P.ride&&!P.vault,
  me:P.me,bearing:()=>yaw,rank:()=>state()?.rank||1,balance:()=>P.cutlassBalance,
  spend:n=>{if(P.cutlassBalance<n)return false;spendRime(n);return true},
  fit:(q,r)=>clearForm(q,r,!!H?.giant)&&!!islandAt(q.x,q.z)&&!P.wade?.(q.x,q.z)&&!vista.roofAt?.(q.x,q.z),
  put:q=>P.put(q.x,q.z),
  leapGround:(p,q)=>islandAt(p.x,p.z)===islandAt(q.x,q.z)&&Math.abs(P.ground(p.x,p.z)-P.ground(q.x,q.z))<.55,
  leapStart:()=>{P.cutlassCancel?.();P.push.x=P.push.z=0;P.sound('jump');P.motionMark?.('giant-leap');P.ui.note('Highreach · Giant Leap',850)},
  targets:()=>P.foes.filter(f=>f.hp>0&&!P.airy?.has(f.kind)&&!f.airy),
  clear:(a,b)=>C.clear(a,b),
  strike:(f,p,big)=>{
   const before=f.hp;P.wound(f,(big?4.8:3.6)*(f.boss?.58:1),big);
   if(f.hp>=before||f.hp<=0||f.boss)return;
   const x=f.x-p.x,z=f.z-p.z,n=Math.hypot(x,z)||1;
   P.move?.(f,x/n*(big?5:3.8),z/n*(big?5:3.8),false);
   f.wind=0;f.state='rest';f.t=Math.max(.55,f.t||0);
  },
  enter:()=>{P.cutlassCancel?.();P.push.x=P.push.z=0;P.sound('stomp')},
  step:p=>{P.shake=Math.max(P.shake,.48);P.sound('stomp');vista.stage.burst(p.x,P.ground(p.x,p.z)+.25,p.z,9,'#aa8b66',5,2,.38)},
  note:line=>P.ui.note(line,1250)
 }):null;
 const hoist=H?highreachOrigin(P,eligible,()=>!!H.giant):null;
 if(H)H.sites=hoist.sites;
 const drift=typeof driftgrainVoyage==='function'&&typeof driftgrainEngine==='function'?driftgrainVoyage(P,{owned:()=>has('driftgrain'),eligible,bearing:()=>yaw,visible:(a,b)=>C.clear(a,b)}):null;
 const D=P.driftgrain=drift?.engine||null;
 if(D){D.sites=drift.origin.sites;D.point=drift.origin.point;D.surface=drift.surface}
 const trail=typeof lanternstagVoyage==='function'&&typeof lanternstagEngine==='function'?lanternstagVoyage(P,{
  owned:stagOwned,eligible,bearing:()=>yaw,fit:clearForm,visible:(a,b)=>C.clear(a,b),
  spend:n=>{if(P.cutlassBalance<n)return false;spendRime(n);return true}
 }):null;
 const L=P.lanternstag=trail?.engine||null;
 if(L)L.sites=trail.sites;
 const masonry=typeof bulwarkVoyage==='function'&&typeof bulwarkEngine==='function'&&typeof BulwarkPlacement==='object'?bulwarkVoyage(P,{
  owned:wallOwned,eligible,bearing:()=>yaw,visible:(a,b)=>C.clear(a,b),
  spend:n=>{if(P.cutlassBalance<n)return false;spendRime(n);return true}
 }):null;
 const M=P.bulwark=masonry?.engine||null;
 if(M)M.sites=masonry.sites;
 const nightwatch=typeof duskpoolVoyage==='function'?duskpoolVoyage(P,{
  owned:duskOwned,eligible,bearing:()=>yaw,spend:spendRime
 }):null;
 const S=P.duskpool=nightwatch?.engine;
 if(nightwatch)P.duskpoolSites=nightwatch.sites;
 const salvage=typeof eightwakeVoyage==='function'?eightwakeVoyage(P,{
  owned:eightOwned,eligible,bearing:()=>yaw,spend:spendRime
 }):null;
 const U=P.eightwake=salvage?.engine;
 const plumbyard=typeof lowstarVoyage==='function'?lowstarVoyage(P,{
  owned:lowOwned,eligible,bearing:()=>yaw,spend:spendRime,cargo:localBarrels
 }):null;
 const G=P.lowstar=plumbyard?.engine;
 const lowMoving=()=>G?.action?.mode==='tilt'||!!extra()?.busy?.();
 const strayEngines={lowstar:G,duskpool:S,eightwake:U,bulwarkhand:M,lanternstag:L,driftgrain:D,copperflash:C,crownback:B,knockseed:K,emberwake:E,rimeward:R,cloudkeel:A,rivetheart:V,highreach:H};
 for(const f of strayFiles)try{(f.more?mores:plugs)[f.id]=f.make({P,cast:big=>cast(big,0),wet:()=>/rain|storm|sleet|drizzle/.test(P.land()?.weather||'')||!!P.wade?.(player.x,player.y),owned:()=>P.on&&state()?.id===f.id,eligible,ready:()=>P.on&&state()?.id===f.id&&(eligible()||f.about.air&&jumping())&&!P.falling&&!P.wade?.(player.x,player.y),
  bearing:()=>yaw,spend:spendRime,rank:()=>state()?.rank||1,balance:()=>P.cutlassBalance,targets:env.targets,clear:(a,b)=>C.clear(a,b),pass:env.pass,cargo:localBarrels,push:(x,z)=>shove(x,z),// P.shove stands still while a power moves the captain; this one doesn't
  ahead:(range,arc=1)=>{const m=P.me(),aim=P.focus?.casting;if(aim?.manual)arc=Math.min(arc,.24);const list=env.targets().filter(q=>{const d=Math.hypot(q.x-m.x,q.z-m.z);return d<range&&Math.abs(P.turn(yaw,Math.atan2(q.x-m.x,m.z-q.z)))<arc&&C.clear(m,q)}).sort((u,v)=>P.far(u.x,u.z)-P.far(v.x,v.z)),i=list.indexOf(aim?.target);if(i>0)list.unshift(...list.splice(i,1));return list}})}
 catch(e){console.error('[Strays] '+f.id,e);if(!f.more&&!strayEngines[f.id])delete kinds[f.id]}
 P.strayOrigin=origin;
 P.strayPlug=plug;P.strayMore=more;P.strayBusy=()=>!!extra()?.busy?.();P.strayPose=()=>extra()?.pose?.(heldId!==null&&which===1?Math.max(.001,(performance.now()-downHandledAt)/1000):0)||null;
 // What a power always does, without any button. Elements let blows through; beasts are quicker, stronger, and heal.
 const beasts=new Set(['crownback','cloudkeel','eightwake','lanternstag',...strayFiles.filter(f=>f.about?.beast).map(f=>f.id)]),beast=()=>P.on&&beasts.has(state()?.id);
 P.strayMight=()=>(beast()?1.15:1)*(extra()?.might?.()||1);
 const plugsOff=()=>{if(P.air?.on)P.air.stop();for(const o of [plugs,mores])for(const k in o)o[k].reset?.()};
 for(const [id,engine] of Object.entries(strayEngines))if(!engine)console.warn(`[Strays] ${id} engine missing. Load its script before play/copperflash.js; its saved ownership is preserved.`);
 function knockCast(big){
  // From the air a seed falls and bursts where it lands; held, three of them side by side.
  if(P.air?.on&&P.air.drop){const cost=big?34:16;if(!eligible()||(P.cutlassBalance??100)<cost)return false;P.cutlassBalance-=cost;P.cutlassBalanceUntil=P.time+1;P.sound('knockFuse');for(const s of big?[0,-8,8]:[0])P.air.drop({side:s,wait:Math.abs(s)*.015,radius:big?8:9,damage:big?6:6.5});mastery();return true}
  if(!K||!knockReady())return false;
  if(P.ship?.aboard){if(big){P.ui.note('One seed at a time on a moving hull.',1200);return false}const h=P.sea.nearHull?.();if(!h){if(P.cutlassBalance>=19){P.cutlassBalance-=19;P.cutlassBalanceUntil=P.time+1;P.sound('knockFuse');P.ui.note('The seed hisses out on your own wet deck.',1200)}return false}
   const m=P.me(),a=Math.atan2(h.z-m.z,h.x-m.x),d=Math.min(12,P.far(h.x,h.z));const result=K.tap({x:m.x+Math.cos(a)*d,z:m.z+Math.sin(a)*d,id:h.id});if(result==='armed'){mastery();return true}return false
  }
  const m=P.me(),a=yaw-Math.PI/2,ax=Math.cos(a),az=Math.sin(a),self=pitch>.56&&!big;
  const aim={x:m.x+ax*(self?.2:11),z:m.z+az*(self?.2:11),self,ax,az};const ok=(big?K.hold(aim):K.tap(aim))==='armed';if(ok){mastery();return true}P.ui.note('Find an open patch of ground and enough Balance.',1100);return false
 }
 // Existing tests run Copperflash in isolation, so a missing Crownback script
 // never breaks an old save. The real page always loads it before this file.
 let button,heldId=null,downAt=0,downHandledAt=0,sitePoints=new Map(),siteIsland=null,pendingPower=null,heldPower=null;
 const reset=kept=>{if(kept!==true){pendingPower=null;if(heldId!==null){extra()?.let?.();P.focus?.lift()}}heldId=null;heldPower=null;C.charge=0;C.marks=[]};
 function point(id='copperflash'){
  const s=state(),b=P.land();
  if(!s||s.id||!b?.culture||b.name!==kindSite(id,s)||P.cave||P.ship?.aboard||P.ship?.trip||id==='crownback'&&!B||id==='knockseed'&&!K||id==='emberwake'&&!E||id==='rimeward'&&!R||id==='cloudkeel'&&!A||id==='rivetheart'&&!V||id==='highreach'&&!H||id==='driftgrain'&&!D||id==='lanternstag'&&!L||id==='bulwarkhand'&&!M||id==='duskpool'&&!S||id==='eightwake'&&!U||id==='lowstar'&&!G)return null;
  if(id==='lowstar'&&s.lostId!==id)return plumbyard.point(b);
  if(id==='duskpool'&&s.lostId!==id)return nightwatch.point(b);
  if(id==='eightwake'&&s.lostId!==id)return salvage.point(b);
  if(id==='bulwarkhand'&&s.lostId!==id)return masonry.point(b);
  if(id==='rimeward'&&s.lostId!==id)return origin.point(b);
  if(id==='cloudkeel'&&s.lostId!==id)return cliff.point(b);
  if(id==='rivetheart'&&s.lostId!==id)return service.point(b);
  if(id==='highreach'&&s.lostId!==id)return hoist.point(b);
  if(id==='lanternstag'&&s.lostId!==id)return trail.point(b);
  if(id==='driftgrain'&&s.lostId!==id)return drift.origin.point(b);
  if(s.lostId!==id&&plugs[id]?.point)return plugs[id].point(b);
  if(siteIsland!==b){siteIsland=b;sitePoints.clear()}
  const home=P.shore(b);
  if(P.far(home.x,home.y)>230)return null;
  if(sitePoints.has(id))return sitePoints.get(id);
  const rng=P.seed('stray:'+b.name+(id==='copperflash'?'':':'+id));
  const angle=rng()*Math.PI*2;
  for(const radius of [14,23,32,8,48])for(let i=0;i<16;i++){
   const a=angle+i*Math.PI/8,q={x:home.x+Math.sin(a)*radius,z:home.y+Math.cos(a)*radius};
   if(islandAt(q.x,q.z)===b&&!vista.solid(q.x,q.z,2.5)&&P.bodies().every(([x,z,r])=>Math.hypot(x-q.x,z-q.z)>r+2)&&[...sitePoints.values()].every(p=>Math.hypot(p.x-q.x,p.z-q.z)>9)){
    sitePoints.set(id,q);return q
   }
  }
  return null
 }
 // The test island hands you any power, or none, whenever you like. Nothing else calls this.
 P.giveStray=(id,rank=3)=>{
  if(!P.test||id&&!kinds[id])return false;const s=state();s.id=id||null;s.site=null;s.lostId=null;s.rank=rank;s.uses=24;
  C.available=id==='copperflash';C.cancel();C.cooldown=0;B?.reset();K?.cancel();E?.reset();R?.cancel();A?.reset(false);V?.reset();H?.reset();D?.reset();L?.reset();M?.reset();S?.reset();U?.reset();G?.reset();plugsOff();reset();P.cutlassBalance=100;return true
 };
 P.strayKinds=kinds;
 function consume(id){
  const s=state(),q=point(id),k=kinds[id];
  if(!eligible()||s.id||!q||P.far(q.x,q.z)>8)return false;
  const recovered=(s.lostId||'copperflash')===id;
  s.id=id;s.site=null;s.rank=recovered?Math.max(1,s.rank):1;s.uses=s.rank===2?8:0;s.lostId=null;
  C.available=id==='copperflash';C.cancel();C.cooldown=0;B?.reset();K?.cancel();E?.reset();R?.cancel();A?.reset(false);V?.reset();H?.reset();D?.reset();L?.reset();M?.reset();S?.reset();U?.reset();G?.reset();plugsOff();reset();P.ui.note(k.name+' · one Stray for this life. Defeat will scatter it.',3500);
  P.sound('find');P.log?.(k.name,k.how||(id==='lowstar'?'Tap Keelweight to raise light foes and loose cargo. Hold Sideways Pull to fall along clear ground and carry everything near you.':id==='duskpool'?'Tap Night Margin to cross one connected shadow. Hold for three sink-and-rise strikes. Sunlit ground and lit lamps break the path.':id==='eightwake'?'Tap Tether Flick to throw a light foe. Hold for Eightfold Sweep, or aim at a climbable wall or the far mooring to travel.':id==='bulwarkhand'?'Tap for Set the Step. Hold for the tall Slipwall. At tide-high use a timed press for Crossbrace.':id==='lanternstag'?'Tap to catch a front blow as the captain. Hold for the whole stag and Lantern Run. Hold again to return. A precisely timed Meeting unlocks at rank three.':id==='driftgrain'?'Tap Sill Slip, hold Divide the Lee. Follow dry ground; strong crosswind scatters the sand. Tide-high unlocks Catch the Grit and the quarry Survey.':id==='highreach'?'Tap for Shoulder Brace; hold to grow or shrink. Find open ground before growing. Your giant strides spend Balance.':id==='rivetheart'?'Tap for Hammer Joint. Hold to fit Stove Coat plates. Deep water sheds the plates.':id==='cloudkeel'?'Tap to cycle shapes, hold for flight. In full form, take off into the wind and use Strike with the beak.':id==='rimeward'?'Tap for Rime Wedge or to chill Sefa’s chest. Hold to glide as Cold Keel. Heat shortens the ice.':id==='emberwake'?'Become living fire: tap Cinder Rush to sweep forward and leave hot ground; hold Hearthstorm for three expanding fire fronts. Rain and cold cost more, water extinguishes it.':id==='knockseed'?'Tap to plant a delayed seed, hold for Fivefold. Aim down at your feet to launch yourself, or plant on a nearby hostile hull.':id==='crownback'?'Tap Stray to cycle human, hybrid and whole bear. Strike with claws or paws; hold Stray for Housebreaker Roar.':'A cold copper spark lives in your chest. Tap Stray for an arc; hold for Harbour Circuit. Both spend your combat Balance.'));P.keep();return true
 }
 function mastery(){const s=state();s.uses++;s.rank=Math.max(s.rank,s.uses>=24?3:s.uses>=8?2:1);P.keep()}
 function bearCast(big){
  if(!B||!bearOwned()||!eligible())return false;
  const ok=big?B.attack(true):B.tap();
  if(ok){mastery();P.ui.note(big?'Gathering the roar…':['Crownback · human','Crownback · hybrid','Crownback · whole bear'][B.form],1000)}
  else P.ui.note('Crownback needs open ground and Balance.',1100);
  return ok
 }
 function emberCast(big,meeting=false){if(!E||!emberOwned()||!eligible())return false;const ok=E.cast(big,meeting);if(ok)mastery();else P.ui.note('Emberwake needs dry ground, time and Balance.',950);return ok}
 function rimeCast(big,meeting=false){
  if(!R||!rimeOwned()||!eligible())return false;
  const ok=!big&&!meeting&&origin.chill()||R.cast(meeting?'meeting':big?'glide':'wedge');
  if(ok)mastery();else P.ui.note('Rimeward needs room and Balance.',950);
  return ok
 }
 function cloudCast(big,meeting=false){
  if(!A||!cloudOwned()||!eligible()||cloudRegatta())return false;
  const ok=meeting?A.meeting():big?A.launch():A.tap();
  if(ok)mastery();
  else P.ui.note(A.form===2?'Find a clear headwind and enough room to take off.':'Cloudkeel needs open dry ground and Balance.',1300);
  return ok
 }
 function rivetCast(big){
  if(!V||!rivetOwned()||!eligible())return false;
  const ok=big?V.hold():V.tap();if(ok)mastery();else P.ui.note('Rivetheart needs time, dry footing and Balance.',1150);return ok
 }
 function highCast(big){
  if(!highOwned()||!eligible())return false;
  const was=H.giant,ok=big?H.hold():H.attack();
  if(ok&&(!big||!was)){P.cutlassCancel?.();mastery()}
  return ok
 }
 function driftCast(big){
  if(!driftOwned()||!eligible())return false;
  const ok=D.cast(big?'divide':'slip');if(ok)mastery();return ok
 }
 // The antlers are not only a shield: they hook whoever stands in front and toss him back.
 let tines=0;
 P.parts.push({combat:true,tick(dt){if(!(tines>0)||(tines-=dt)>0)return;tines=0;const m=P.me(),a=Math.PI/2-dir;for(const f of env.targets()){const d=P.far(f.x,f.z);if(d>9.5+(f.size||1)*.6||Math.abs(P.turn(a,Math.atan2(f.x-m.x,f.z-m.z)))>1.15||!C.clear(m,f))continue;P.wound(f,(f.boss?.55:1)*4.2,true);if(f.hp>0&&!f.boss){f.state='rest';f.wind=0;f.t=Math.max(f.t||0,1);P.move(f,Math.sin(a)*9,Math.cos(a)*9,false)}P.shake=Math.max(P.shake,.5);P.sound('hit')}}});
 function stagCast(big){
  if(!stagOwned())return false;
  const ok=big?L.hold():L.tap();
  if(ok&&!big)tines=.16;
  if(ok&&ok!=='shrink')mastery();
  return !!ok
 }
 function duskCast(big,meeting=false){
  if(!duskOwned()||!S.cast(big,meeting))return false;
  mastery();return true
 }
 function lowCast(mode){
  if(!lowOwned()||!G.cast(mode))return false;
  mastery();return true
 }
 // A blow at arm's length first closes the gap: one quick step to whoever you mean, never through a wall.
 const nearMoves={rivetheart:[[5,20],0],knockseed:[0,0,[7,17]],highreach:[[4.5,17],0,[7,19]],lanternstag:[[6,17],0],crownback:[0,0,[7,20]],crowncarapace:[[4,17],0]};
 let closing=null;
 function stepIn(which,big){const [gap,reach]=(!big&&nearMoves[state()?.id]?.[which*2])||[];if(!gap||P.air?.on||H?.giant||L?.form)return;const f=P.focus?.casting?.target||P.focus?.pick(reach);if(!f||P.focus?.casting?.manual)return;const d=P.far(f.x,f.z)-(f.size||1)*.6;if(d>gap&&d<reach)closing={f,gap,t:.17}}
 P.parts.push({combat:true,tick(dt){const c=closing;if(!c)return;const f=c.f,d=P.far(f.x,f.z)-(f.size||1)*.6,m=P.me();if((c.t-=dt)<-.05||!(f.hp>0)||d<=c.gap||P.busy()||P.dodge){closing=null;return}const v=Math.min(d-c.gap,95*dt)/(P.far(f.x,f.z)||1);shove((f.x-m.x)*v,(f.z-m.z)*v);dir=Math.atan2(f.z-m.z,f.x-m.x);P.facing=Math.max(P.facing||0,P.time+.3)}});
 function cast(big,which=0,held=0){const ok=cast0(big,which,held);if(ok)stepIn(which,big);return ok}
 function cast0(big,which=0,held=0){const x=which?extra():plug();if(which&&!x)return false;if(x){if(!eligible()&&!(kinds[state().id].air&&jumping())||!x.cast(big,which,held))return false;mastery();return true}if(lowOwned())return lowCast(big?'tilt':'float');if(duskOwned())return duskCast(big);if(eightOwned()){if(!U.cast(big))return false;mastery();return true}if(wallOwned()){if(!masonry.cast(big))return false;mastery();return true}return stagOwned()?stagCast(big):driftOwned()?driftCast(big):highOwned()?highCast(big):rivetOwned()?rivetCast(big):cloudOwned()?cloudCast(big):rimeOwned()?rimeCast(big):emberOwned()?emberCast(big):knockOwned()?knockCast(big):bearOwned()?bearCast(big):fire(big)}
 function bearStrike(){
  if(!B?.form||P.busy()||P.dodge||P.vault)return false;
  if(B.attack(false)){mastery();return true}
  return false
 }
 P.strayFootClear=(x,z)=>!P.watch?.blocked(x,z,.9)&&(!B?.form||clearForm({x,z},B.radius(),true))&&(!H||H.clear(x,z))&&(!L||L.clear(x,z));
 // Make three short-lived grounding points on actual open land. Aim orders them, just
 // as the tested pilot did; it is still the swept route, not a teleport loophole.
 function mark(){
  C.marks=[];const home=P.me();
  for(const radius of [23,17,12,29])for(let i=0;i<16&&C.marks.length<3;i++){
   const a=yaw+(i%2?1:-1)*(Math.floor(i/2)*.39+.2),q={x:home.x+radius*Math.sin(a),z:home.z-radius*Math.cos(a)};
   if(env.landing(q)&&C.clear(home,q,true)&&C.marks.every(v=>Math.hypot(v.x-q.x,v.z-q.z)>8&&C.clear(v,q)))C.marks.push(q)
  }
 }
 function fire(big){
  if(!ready()||C.active||C.cooldown>0||C.energy<(big?48:18))return false;
  P.cutlassCancel?.();mark();
  const cast=C.fire(big);
  if(cast){mastery();P.push.x=P.push.z=0}
  C.marks=[];return cast
 }
 let which=0;const buttons=[];
 // Remember the released gesture, not a held key. A later press cancels it.
 const powerRoom=()=>!!P.on&&P.save.hp>0&&!P.roam&&!P.cave&&!P.vault&&!P.ride&&!P.falling&&!P.ship?.trip&&!P.ship?.aboard&&!!islandAt(player.x,player.y)&&!P.busy()&&!atlas&&!book.open;
 const powerContext=()=>({save:state(),id:state()?.id,land:P.land()});
 const samePower=q=>q&&state()===q.save&&state()?.id===q.id&&P.land()===q.land;
 const canBuffer=()=>powerRoom()&&anyOwned()&&!P.air?.on&&!!(P.dodge||jumpTime>0);
 const inputReady=w=>actionReady(w)||canBuffer();
 function performPower(q){
  const F=P.focus;
  // Restore the released manual bearing relative to the current camera, not the old world position.
  if(F&&q.manual)F.manual={...q.manual,turn:q.manual.turn+q.yaw-yaw};
  try{return F?F.aimed(q.id,q.slot,q.big,()=>cast(q.big,q.slot,q.held)):cast(q.big,q.slot,q.held)}
  finally{F?.lift()}
 }
 function requestPower(q){
  pendingPower=null;
  if(!samePower(q))return false;
  if(actionReady(q.slot))return performPower(q);
  if(canBuffer()){pendingPower={...q,expires:P.time+1.05};return true}
  return false
 }
 function advancePower(){
  const q=pendingPower;if(!q)return;
  if(!samePower(q)||!powerRoom()||P.time>q.expires){pendingPower=null;return}
  if(actionReady(q.slot)){pendingPower=null;performPower(q)}
  else if(!canBuffer())pendingPower=null
 }
 function beginPower(id,w,at){
  if(heldId!==null||!inputReady(w))return false;
  pendingPower=null;heldPower=powerContext();which=w;heldId=id;downHandledAt=performance.now();downAt=at??downHandledAt;return true
 }
 function release(id,at=performance.now()){
  if(heldId!==id)return;
  const F=P.focus,quick=F?.quick();if(F?.off()||!samePower(heldPower)){reset();return}
  const long=quick?0:Math.max(0,at-downAt),q={...heldPower,slot:which,big:long>=420,held:long/1000,manual:F?.manual?{...F.manual}:null,yaw};
  reset(true);F?.lift();requestPower(q)
 }
 // The finger slides while it is down: that aims.
 const aimPress=(e,slot)=>{const g=gamePoint(e);P.focus?.press(state()?.id,slot,g.clientX,g.clientY)},slide=e=>{if(heldId!==e.pointerId||!P.focus)return;const g=gamePoint(e);
  // A delayed frame must not change which branch the player's finger selected.
  const held=Math.max(0,((e.timeStamp??performance.now())-downAt)/1000);
  if(P.focus.slide(g.clientX,g.clientY,held))extra()?.let?.()}
 // Do not replace the existing voyage begin/load, normal combat, or input dispatch.
 P.load=()=>{reset();load();if(P.mode==='voyage'){strayState(P.save);C.available=state().id==='copperflash';B?.reset();K?.cancel();E?.reset();R?.cancel();A?.reset(false);V?.reset();H?.reset();D?.reset();L?.reset();M?.reset();S?.reset();U?.reset();G?.reset();plugsOff();P.knockFlight=P.knockPerch=null}};
 P.strike=(...a)=>{if(extra()?.strike&&!P.busy()){const k=extra().strike();if(k!==undefined)return k}if(P.air?.on)return P.air.dive4?.()||false;if(lowMoving()||S?.action||U?.action||P.knockFlight||P.knockPerch||D?.form)return false;if(L?.form)return L.strike();if(A?.form===2)return A.strike();if(A?.flight)return false;if(H?.giant)return highCast(false);if(H?.action)return false;if(B?.form)return bearStrike();if(!C.active&&!E?.active&&!R?.active)return strike(...a)};
 if(press)P.cutlassPress=(...a)=>{if(extra()?.strike&&!P.busy()&&extra().strike()!==undefined)return false;if(P.air?.on){P.air.dive4?.();return false}if(lowMoving()||S?.action||U?.action||P.knockFlight||P.knockPerch||D?.form)return false;if(L?.form)return L.strike();if(A?.form===2){A.strike();return false}if(A?.flight)return false;if(H?.giant){highCast(false);return false}if(H?.action)return false;if(B?.form){bearStrike();return false}return !C.active&&!E?.active&&!R?.active&&press(...a)};
 P.pace=(...a)=>lowMoving()||S?.action||U?.action||C.active||E?.active||R?.active||B?.action?0:pace(...a)*(B?.form===2?.76:B?.form===1?1.18:A?.form===2?.82:1)*(rivetOwned()?V?.speed()??1:1)*(H?.pace()??1)*(D?.pace()??1)*(L?.pace()??1)*(beast()?1.1:1)*(extra()?.pace?.()??1);
 P.shove=(dx,dz)=>{
  if(lowMoving()||S?.action||U?.action||A?.flight||C.protected()||E?.phase()||B?.action||P.knockFlight||P.knockPerch)return;
  if(rivetOwned()&&V?.plates){const m=[1,.87,.69,.53][V.plates];dx*=m;dz*=m}
  if(H?.action?.mode==='leap')return;
  if(H?.anchor>0){dx*=.16;dz*=.16}
  if(!B?.form&&!H?.giant&&!L?.form)return shove(dx,dz);
  const n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.5));for(let i=0;i<n;i++){const m=P.me(),x=m.x+dx/n,z=m.z+dz/n;if(!P.strayFootClear(x,z))break;P.put(x,z)}
 };
 P.canJump=()=>!extra()?.walkOnly?.()&&!P.air?.on&&!lowMoving()&&!S?.action&&!U?.action&&!D?.form&&!H?.giant&&!H?.action&&!C.active&&!E?.active&&!R?.active&&!A?.flight&&!B?.action&&!P.knockFlight&&!P.knockPerch&&canJump();
 if(guardDown)P.cutlassGuardDown=(...a)=>!lowMoving()&&!P.air?.on&&!S?.action&&!U?.action&&!D?.form&&!H?.action&&!C.active&&!E?.active&&!R?.active&&!A?.flight&&!B?.action&&!P.knockFlight&&!P.knockPerch&&guardDown(...a);
 if(rollStart)P.rollStart=(...a)=>!extra()?.walkOnly?.()&&!lowMoving()&&!P.air?.on&&!S?.action&&!U?.action&&!D?.form&&!H?.action&&!C.active&&!E?.active&&!R?.active&&!A?.flight&&!B?.action&&!P.knockFlight&&!P.knockPerch&&rollStart(...a);
 const normalRollReady=P.rollReady;
 if(normalRollReady)P.rollReady=(...a)=>!extra()?.walkOnly?.()&&!lowMoving()&&!P.air?.on&&!S?.action&&!U?.action&&!D?.form&&!H?.action&&normalRollReady(...a);
 // A power may turn the roll into something of its own: a burning body throws itself through the air.
 P.strayRoll=()=>!!extra()?.roll?.();
 if(advance)P.cutlassAdvance=dt=>{if(!lowMoving()&&!S?.action&&!U?.action&&H?.action?.mode!=='leap'&&!D?.form&&!C.active&&!E?.active&&!R?.active&&!A?.flight)advance(dt)};
 const actionReady=(slot=0)=>!P.dodge&&(!jumpTime||P.air?.on||plug()&&kinds[state().id].air)&&!G?.action&&!S?.action&&!U?.action&&(
  plug()&&kinds[state().id].air&&jumping()?true:
  stagOwned()&&L.form?!P.busy():cloudOwned()?eligible()&&!cloudRegatta():
  emberOwned()?eligible()&&!P.wade?.(player.x,player.y):
  knockOwned()?(P.air?.on?eligible():knockReady()):anyOwned()&&eligible()
 );
 P.tick=(dt,time)=>{if(L&&(L.form||L.spark)&&(!stagOwned()||P.cave||P.ship?.aboard||P.ship?.trip||P.falling||P.ride))L.reset();if(D&&(D.form||D.grit||D.survey)&&(!has('driftgrain')||!eligible()))D.reset();if(H?.giant&&(!highOwned()||P.ship?.aboard||P.ship?.trip||P.cave))H.reset();if(A?.flight&&(atlas||book.open||P.busy()||!cloudOwned()))A.reset();if(cloudOwned()&&!A?.flight&&(P.ship?.aboard||P.ship?.trip||P.cave||cloudRegatta()))A?.reset(false);if(rivetOwned()&&(P.cave||P.ship?.aboard||P.ship?.trip))V?.reset();if(!ready())C.cancel();if(emberOwned()&&!actionReady())E?.cancel();if(bearOwned()&&!shape())B?.reset();if(heldId!==null&&(!inputReady(which)||!samePower(heldPower)))reset();advancePower();for(let i=0;i<buttons.length;i++)if(buttons[i]&&!inputReady(i))buttons[i].hidden=true;if(knockOwned()&&!P.knockFlight&&(!knockReady()||P.busy()))K?.cancel();return tick(dt,time)};
 P.hurt=(n,why,o={})=>{
  // Invulnerability is a finite transformed window, not immunity to water, hazards,
  // magic/energy or heavy grounded counters.
  const direct=!!o.from&&!o.air, counter=!!o.from?.copperCounter||!!o.from?.boss||['golem','archcrab'].includes(o.from?.kind);
  if(plug()&&which===0&&direct&&!counter&&state().rank>=3&&heldId!==null&&performance.now()-downHandledAt<=180&&plug().meet?.(o.from)){mastery();reset();return false}
  if((P.safe||0)<=0&&extra()?.blow?.(n,o,String(why||''))===false)return false;
  if(P.safe>0&&o.projectile)extra()?.passedShot?.(o.projectile);
  if(lowOwned()&&direct&&!counter&&state().rank>=3&&heldId!==null&&performance.now()-downAt<=180&&lowCast('meeting')){
   reset();return false
  }
  if(duskOwned()&&direct&&!counter&&state().rank>=3&&heldId!==null&&
   performance.now()-downAt<=180&&duskCast(false,true)){
   reset();return false
  }
  if(S?.action&&direct&&!counter&&S.sink()>.52)return false;
  if(eightOwned()&&direct&&!counter&&state().rank>=3&&heldId!==null&&performance.now()-downAt<=180&&U.cast(false,o.from)){
   mastery();reset();return false
  }
  if(owned()&&direct&&!counter){
   // Tide-high: start a small arc in the instant of an incoming ordinary blow.
   // The 180 ms press window, clear land and normal Balance all still apply.
   if(state().rank>=3&&heldId!==null&&performance.now()-downAt<=180&&ready()&&fire(false)){
    reset();P.ui.note('Meeting · forked step',1000);return false
   }
   if(C.evade(true,false))return false
  }
  if(emberOwned()){
   const douse=counter||!direct||/ice|water|frost|rain|sea|wave/i.test(String(why))||/ice|frost|snow|slack/.test(o.from?.kind||'');
   if(!douse&&state().rank>=3&&heldId!==null&&performance.now()-downAt<=180&&emberCast(false,true)){reset();return false}
   if(E?.evade(direct,douse)){P.sound('emberWake');return false}
   if(douse&&E?.active)E.cancel()
  }
  if(cloudOwned()&&direct&&!counter&&state().rank>=3&&heldId!==null&&performance.now()-downAt<=180&&cloudCast(false,true)){
   reset();return false
  }
  if(A?.flight&&(counter||!direct))A.reset();
  if(rimeOwned()&&direct&&!counter&&state().rank>=3&&heldId!==null&&performance.now()-downAt<=180&&rimeCast(false,true)){
   R.brake(o.from);reset();return false
  }
  if(R?.active&&(counter||!direct))R.cancel();
  if(C.active&&(counter||!direct))C.cancel();
  if(driftOwned()&&D&&direct&&state().rank>=3&&heldId!==null&&performance.now()-downAt<=180&&D.meet(o.from,{timed:true,heavy:counter||n>=3})){
   mastery();reset();return false
  }
  if(wallOwned()&&direct&&(P.safe||0)<=0){
   const p=P.me(),f=o.from,a=Math.atan2(f.x-p.x,-(f.z-p.z));
   const front=Math.abs(P.turn(yaw,a))<.8;
   const d=Math.hypot(f.x-p.x,f.z-p.z),nSteps=Math.ceil(d/.5);
   let screen;
   if(d<=26)for(let i=1;i<nSteps&&!screen;i++)screen=M.block(p.x+(f.x-p.x)*i/nSteps,p.z+(f.z-p.z)*i/nSteps,.15,2.3);
   if(screen){M.absorb(screen);if(screen.kind!=='meeting'||front&&!counter&&n<3)return false}
   if(front&&!counter&&n<3&&state().rank>=3&&heldId!==null&&performance.now()-downHandledAt<=180&&M.cast('meeting')){
    mastery();reset();P.sound('counter');return false
   }
  }
  if(stagOwned()&&direct&&!counter&&n<3&&(P.safe||0)<=0){
   const timed=state().rank>=3&&heldId!==null&&performance.now()-downAt<=180;
   if(L.catch(o.from,timed)){if(timed){mastery();reset()}return false}
  }
  if(highOwned()&&direct&&!counter&&heldId!==null&&performance.now()-downAt<=180&&H.meeting(n>=3)){
   mastery();reset(); // Heel Anchor reduces displacement, while baseHurt still applies damage.
  }
  if(rivetOwned()&&V&&direct){
   const p=P.me(),front=Math.abs(P.turn(dir,Math.atan2(o.from.z-p.z,o.from.x-p.x)))<1.42;
   if(front&&!counter&&heldId!==null&&performance.now()-downAt<=180&&V.meeting(o.from)){
    mastery();reset();return false
   }
   if(!P.cutlassGuard?.())n=V.absorb(n,counter||n>=3,front)
  }
  const hurt=baseHurt(n,why,o);if(hurt&&S?.action)S.cancel();if(hurt&&U?.action)U.clear();if(hurt&&lowMoving()){G?.cancel();extra()?.cancel?.()}if(hurt&&D)D.tick(.001,true);return hurt
 };
 // A lost power doesn't go far: it turns up on the nearest island where you can land in open water.
 const nearby=b=>worlds.filter(w=>w!==b&&w.culture&&w.port&&w.name!=='Test Island'&&!beltAt(w.y)).sort((u,v)=>Math.hypot(u.x-(b?.x??player.x),u.y-(b?.y??player.y))-Math.hypot(v.x-(b?.x??player.x),v.y-(b?.y??player.y)))[0]?.name||'Petalwind';
 P.fall=why=>{
  if(P.falling||P.roam)return P.roam?fall(why):undefined;
  if(P.air?.on&&P.air.wing?.sea)P.air.cancel?.();
  // The first loss of every voyage is forgiven, once.
  if(anyOwned()&&!P.save.flags.spared){P.save.flags.spared=1;C.cancel();P.log?.(kinds[state().id].name,'You were beaten, and it stayed with you. This once. The next time it will leave.');const kept=state().id;setTimeout(()=>state().id===kept&&P.ui.note(kinds[kept].name+' stayed with you. It won’t a second time.',5200),4200)}
  else if(anyOwned()){
   const s=state(),here=P.land(),id=s.id;
   // Recovery remains reachable even if the captain has not visited another island.
   s.id=null;s.lostId=id;s.rank=Math.max(1,s.rank-1);s.uses=s.rank===2?8:0;
   s.site=nearby(here);C.lose();B?.reset();K?.cancel();E?.reset();R?.cancel();A?.reset(false);V?.reset();H?.reset();D?.reset();L?.reset();M?.reset();S?.reset();U?.reset();G?.reset();P.knockCancelFlight();sitePoints.clear();
   P.log?.(kinds[id].name,'The Stray drifted to '+s.site+'. Search near its landing to reclaim it.');
  }
  plugsOff();reset();
  return fall(why)
 };
 // Crownback and Copperflash share the same real, non-quest dock cargo.
 P.scatterLoose=(at,range)=>{
  for(const o of localBarrels()){
   if(o.broken||Math.hypot(o.x-at.x,o.z-at.z)>range||!C.clear(at,o))continue;
   const a=Math.atan2(o.z-at.z,o.x-at.x);o.broken=true;o.flyAge=0;o.dx=Math.cos(a)*9;o.dz=Math.sin(a)*9;
   vista.stage.burst(o.x,P.ground(o.x,o.z)+1,o.z,12,'#ad8860',12,6,.8)
  }
 };
 P.parts.push({tick(dt){if(P.land()===barrelIsland&&!P.cave)for(const o of barrels)if(o.flyAge!==undefined)o.flyAge+=dt},draw(l){
  if(P.land()!==barrelIsland||P.cave)return;
  for(const [i,o] of barrels.entries())if(o.flyAge!==undefined&&o.flyAge<.85){const a=o.flyAge,x=o.x+o.dx*a,z=o.z+o.dz*a;
   if(islandAt(x,z)===barrelIsland&&!vista.solid(x,z,1))l.push({id:'flying-cargo-'+i,kind:'barrel',x,z,size:1.27,tint:'#c99665',lift:4.2*Math.sin(Math.PI*a/.85),roll:a*6,rot:o.angle+a*3})}
 }});
 let healed=0;
 P.parts.push({tick(dt){
  origin?.tick();cliff?.tick();service?.tick();hoist?.tick();drift?.origin.tick();trail?.tick();masonry?.tick();M?.tick(dt);nightwatch?.tick(dt);salvage?.tick(dt);plumbyard?.tick(dt);extra()?.tick?.(dt);
  if(heldId!==null&&actionReady(which)&&!P.focus?.quick())extra()?.hold?.((performance.now()-downAt)/1000,which);
  if(P.air?.on)P.near=null;
  if(beast()&&P.save.hp>0&&P.save.hp<P.hearts()&&(healed+=dt)>(P.calm>4?7:13)){healed=0;P.heal(.5)}
  if(anyOwned()){
   if(heldId!==null&&(!inputReady(which)||!samePower(heldPower)))reset();
   if(stagOwned()){L.tick(dt);if(L.form)P.near=null}else if(owned())C.tick(dt);else if(bearOwned())B?.tick(dt);else if(knockOwned()&&K)K.tick(dt);else if(emberOwned())E?.tick(dt);else if(rimeOwned())R?.tick(dt);else if(cloudOwned()&&!A?.flight)A?.tick(dt);else if(rivetOwned())V?.tick(dt);else if(highOwned())H?.tick(dt);else if(has('driftgrain')&&D){D.tick(dt);if(D.form)P.near=null}P.knockImpacts=P.knockImpacts.filter(p=>P.time-p.at<1.4);
  }else{
   C.cancel();B?.reset();E?.cancel();R?.cancel();D?.reset();L?.reset();M?.reset();
   for(const id of Object.keys(kinds)){const q=point(id);if(q){const d=P.far(q.x,q.z);if(d<8&&eligible()&&(!P.near||P.near.d>d))P.near={label:'Take '+kinds[id].name,d,fn:()=>consume(id)}}}
  }
  if(button){
   button.hidden=!inputReady(0);const label=heldId!==null&&which===0?P.focus?.off()?'Cancel':'Release':pendingPower?.slot===0?'Queued':plug()?kinds[state().id].label:lowOwned()?'Pull':duskOwned()?'Shade':eightOwned()?'Arms':wallOwned()?'Wall':stagOwned()?(L.form?'Stag':'Tines'):bearOwned()?['Human','Hybrid','Bear'][B.form]:knockOwned()?'Seed':emberOwned()?'Flame':rimeOwned()?'Rime':cloudOwned()?['Cloud','Glide','Wing'][A.form]:rivetOwned()?'Plate':highOwned()?(H.giant?'Giant':'Grow'):driftOwned()?'Sand':'Stray';
   const icon=plug()?kinds[state().id].icon:lowOwned()?'<path d="M4 17h16M8 17l4-11 4 11M5 6h14M12 3v3" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>':duskOwned()?'<path d="M3 17c6-2 8-9 15-11-3 4-3 9 3 11-5 3-13 3-18 0Z" fill="currentColor"/>':eightOwned()?'<path d="M12 4v8m0-4C9 4 5 8 3 11m9-3c3-4 7 0 9 3m-9-1c-5 1-4 6-9 8m9-8c5 1 4 6 9 8m-9-6c-2 5-3 6-4 8m4-8c2 5 3 6 4 8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>':wallOwned()?'<path d="M3 20V7h5v13m0 0V3h8v17m0 0V9h5v11M2 20h20" fill="none" stroke="currentColor" stroke-width="1.6"/>':stagOwned()?'<path d="M12 21v-6M12 15C5 14 3 10 3 4m4 9L6 5m4 10L9 8m3 7c7-1 9-5 9-11m-4 9 1-8m-4 10 1-7" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>':driftOwned()?'<path d="M2 9c5-4 9-4 13-2l6 2M2 14c6-4 12 2 20-2M4 19c5-3 11 1 16-2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>':highOwned()?'<circle cx="12" cy="4" r="2"/><path d="M12 7v8m-6-5 6-3 6 3m-6 5-4 6m4-6 4 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>':rivetOwned()?'<path d="M4 5h16l-2 13-6 3-6-3Z" fill="none"/><circle cx="8" cy="9" r="1"/><circle cx="16" cy="9" r="1"/>':cloudOwned()?'<path fill="currentColor" stroke="none" d="M1 5c4 0 8 3 11 9 3-6 7-9 11-9-2 5-6 8-11 13C7 13 3 10 1 5Z"/>':rimeOwned()?'<path d="M12 2v20M3 7l18 10M3 17l18-10M8 5l4 4 4-4M8 19l4-4 4 4" fill="none"/>':emberOwned()?'<path d="M12 2c3 5 1 6 5 8 4 3 4 7 1 10-3 3-9 3-12-1-3-4 0-8 3-11 0 4 1 5 3 5-1-4 4-6 0-11Z" fill="currentColor" stroke="none"/>':knockOwned()?'<path fill="currentColor" d="M5 10c0-4 3-6 7-6s7 2 7 6c0 5-3 9-7 10-4-1-7-5-7-10z"/><path d="M12 4c0-3 2-3 4-3" fill="none" stroke="currentColor" stroke-width="2"/>':bearOwned()?'<path fill="currentColor" stroke="none" d="M12 10c3 0 6.5 4 6.5 6.7 0 1.9-2 3.1-4 2.4L12 18l-2.5 1.1c-2 .7-4-.5-4-2.4C5.5 14 9 10 12 10Z"/><ellipse cx="5" cy="8" rx="2" ry="3"/><ellipse cx="10" cy="5" rx="2" ry="3"/><ellipse cx="15" cy="5" rx="2" ry="3"/><ellipse cx="20" cy="8" rx="2" ry="3"/>':'<path d="M14 2 5 14h6l-1 8 9-12h-6z" fill="currentColor" stroke="none"/>';
   if(button._strayLabel!==label||button._strayOwner!==state()?.id){button._strayLabel=label;button._strayOwner=state()?.id;button.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+icon+'</svg><span>'+label+'</span>';button.setAttribute('aria-label',plug()?kinds[state().id].name+': '+kinds[state().id].how:lowOwned()?'Lowstar: tap Keelweight, hold Sideways Pull':duskOwned()?'Duskpool: tap Night Margin, hold Threefold Undertow':eightOwned()?'Eightwake: tap Tether Flick, hold sweep or traverse':wallOwned()?'Bulwarkhand: tap for step, hold for Slipwall':stagOwned()?'Lanternstag: tap for tines, hold to run or return':driftOwned()?'Driftgrain: tap Sill Slip, hold Divide the Lee':highOwned()?'Highreach: tap Shoulder Brace, hold to grow or shrink':rivetOwned()?'Rivetheart: tap Hammer Joint, hold to fit plates':cloudOwned()?'Cloudkeel: tap form, hold flight':rimeOwned()?'Rimeward: tap wedge, hold Cold Keel':emberOwned()?'Emberwake: tap Cinder Rush, hold Hearthstorm':knockOwned()?'Knockseed: aim down for leap; tap seed, hold five':bearOwned()?'Crownback: tap to transform, hold for roar':'Copperflash: tap arc, hold circuit')}
  }
  for(let i=1;i<3;i++){const e=buttons[i],q=extra()&&kinds[state().id].buttons?.[i-(plug()?0:1)];if(!e)continue;
   e.hidden=!q||!inputReady(i);if(!q)continue;const key=state().id+i,label=heldId!==null&&which===i?P.focus?.off()?'Cancel':'Release':pendingPower?.slot===i?'Queued':q.label;
   if(e._key!==key+label){e._key=key+label;e.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+q.icon+'</svg><span>'+label+'</span>';e.setAttribute('aria-label',kinds[state().id].name+': '+q.how)}
   e.classList.toggle('charging',heldId!==null&&which===i);e.setAttribute('aria-disabled',String(P.cutlassBalance<q.cost))}
  if(button){button.classList.toggle('charging',heldId!==null&&which===0);button.setAttribute('aria-disabled',String(plug()?P.cutlassBalance<kinds[state().id].cost:lowOwned()?P.cutlassBalance<21:duskOwned()?P.cutlassBalance<17:eightOwned()?P.cutlassBalance<19:wallOwned()?P.cutlassBalance<M.cost('step'):stagOwned()?P.cutlassBalance<L.cost():driftOwned()?P.cutlassBalance<18:highOwned()?!H.giant&&P.cutlassBalance<H.cost(false):rivetOwned()?P.cutlassBalance<(V?.cost(false)||14):cloudOwned()?P.cutlassBalance<(A?.price(false)||0):rimeOwned()?P.cutlassBalance<(R?.cost('wedge')||16):emberOwned()?P.cutlassBalance<(E?.cost(false)||20):knockOwned()?P.cutlassBalance<19:bearOwned()?P.cutlassBalance<([9,16,0][B.form]):C.energy<18))}
 },draw(l,t){
  origin?.draw(l);cliff?.draw(l);service?.draw(l);hoist?.draw(l);drift?.origin.draw(l);trail?.draw(l);masonry?.draw(l);nightwatch?.draw(l);salvage?.draw(l);plumbyard?.draw(l);extra()?.draw?.(l,t);
  if(L?.action?.kind==='run'&&L.action.time<.36){const a=L.action;for(let d=5;d<a.reach;d+=5)l.push({id:'stag-lane-'+d,kind:'mark',x:a.at.x+a.d.x*d,z:a.at.z+a.d.z*d,tint:'#ffd688',size:1.5,fill:.24})}
  if(has('driftgrain')&&D){
   const F=D.form;
   if(F){
    const progress=F.distance/F.reach,angle=Math.atan2(F.dx,-F.dz)+Math.PI;
    for(const [i,q] of (F.lanes.length?F.lanes:[F.origin]).entries())
     l.push({id:'sand-body-'+i,kind:'driftgrain-ridge',x:q.x,z:q.z,rot:angle,mode:F.mode,progress,age:F.elapsed});
    if(progress<.31||progress>.72)l.push({id:'sand-breakup',kind:'driftgrain-breakup',...P.me(),rot:angle,progress,age:F.elapsed});
   }
   for(const [i,q] of D.wake.entries())l.push({id:'sand-track-'+i,kind:'driftgrain-track',x:q.x,z:q.z,rot:q.a||0,size:q.mode==='divide'?1.12:.6,heat:Math.min(1,q.life/.7)});
   if(D.grit){const f=D.grit.foe;l.push({id:'sand-grit',kind:'driftgrain-ridge',x:f.x,z:f.z,size:.64,heat:1})}
   if(D.survey)for(const [i,q] of D.survey.marks.entries())l.push({id:'sand-sign-'+i,kind:'mark',...q,tint:'#9ee2e6',size:1.7,fill:.33});
  }
  if(rivetOwned()&&V&&(V.plates||V.hand)&&!eyes){
   const p=P.me(),rot=Math.PI/2-dir;
   if(V.plates>=1||V.hand)l.push({id:'rivet-forearms',kind:'rivetarms',...p,rot});
   if(V.plates>=2)l.push({id:'rivet-breastplate',kind:'rivetcoat',...p,rot});
   if(V.plates>=3)l.push({id:'rivet-shoulders',kind:'rivetshoulders',...p,rot});
  }
  if(cloudOwned()&&A?.form&&!eyes){
   const m=P.me(),rot=A.flight?Math.PI-A.flight.a:Math.PI/2-dir;
   l.push({id:'cloudkeel-player',kind:A.form===2?'cloudbird':'cloudwings',x:m.x,z:m.z,rot,lift:A.flight?.h||0,y:P.walkHeight(m.x,m.z),
    airborne:!!A.flight,size:A.form===2?2.08:.72,roll:A.flight?Math.sin(Math.PI*A.flight.t/A.flight.duration)*.22:0})
  }
  if(rimeOwned()&&R){
   if(R.active&&!eyes){const m=P.me();l.push({id:'rimeward-body',kind:'rimebody',x:m.x,z:m.z,rot:Math.PI-R.active.a,size:1.15})}
   if(R.wedge)l.push({id:'rimeward-wedge',kind:'rimebody',...R.wedge.at,rot:Math.PI-R.wedge.a,size:.43});
   for(const frost of R.trail)l.push({id:'rime-track-'+frost.serial,kind:'rimeskid',x:frost.x,z:frost.z,rot:-frost.a,fade:frost.life/frost.max});
  }
  for(const [id,k] of Object.entries(kinds)){const q=point(id);if(q){const key=plugs[id]?'stray-'+id:id==='lowstar'?'stray-low':id==='duskpool'?'stray-dusk':id==='eightwake'?'stray-eight':id==='lanternstag'?'stray-stag':id==='copperflash'?'stray-copper':id==='crownback'?'stray-crown':id==='emberwake'?'stray-ember':id==='rimeward'?'stray-rime':id==='cloudkeel'?'stray-cloud':id==='rivetheart'?'stray-rivet':id==='highreach'?'stray-highreach':id==='driftgrain'?'stray-driftgrain':'stray-knock';l.push({id:key,kind:k.prop,x:q.x,z:q.z,lift:1.1+Math.sin(t*2)*.3,tint:k.tint,tint2:k.rim,size:1.1,rot:t*.5});l.push({id:key+'-beam',kind:'beam',x:q.x,z:q.z,tint:k.tint})}}
  if(bearOwned())for(const f of P.foes)if(f.crownDrop>P.time){l.push({id:'drop-'+f.id,kind:'looseblade',x:f.x+1.7,z:f.z+1.4,size:.85,rot:1.6,lift:.14,tint:'#d5c9b8'})}
  localBarrels().forEach((b,i)=>{if(!b.broken&&P.far(b.x,b.z)<150)l.push({id:'loose-dock-cargo-'+i,kind:'barrel',x:b.x,z:b.z,lift:b.lowstarLift||0,tint:'#c99665',rot:b.angle,size:1.27})});
  if(knockOwned())for(const p of K?.pending()||[]){l.push({id:'knock-seed-'+p.order,kind:'seed',x:p.x,z:p.z,lift:p.id?3:.25,tint:p.left<.3?'#ffb195':'#d78c50',tint2:'#fce1a4',size:1.4,rot:t*2});if(!p.id)l.push({id:'knock-ring-'+p.order,kind:'mark',x:p.x,z:p.z,size:5,tint:'#f9a059',fill:Math.max(.08,1-p.left/1.15)})}
  if(emberOwned()&&E){
   if(E.active&&!eyes){const m=P.me();l.push({id:'ember-body',kind:'emberbody',x:m.x,z:m.z,rot:Math.PI/2-dir,size:E.active.mode==='hearth'?1.25:1.05})}
   for(const p of E.patches)l.push({id:'ember-patch-'+p.id,kind:'emberpatch',x:p.x,z:p.z,size:p.size,seed:p.id,heat:Math.max(0,Math.min(1,p.life/.45))});
  }
  if(!owned())return;
  for(const f of P.foes)if(f.copperShock>P.time){const actor=l.find(o=>o.id===f.id);if(actor){actor.roll=Math.sin(t*81)*.12*(f.copperShock-P.time)/.38;actor.hurt=Math.max(actor.hurt||0,.5)}}
  for(let i=0;i<C.beacons.length;i++){const q=C.beacons[i];l.push({id:'cu-live'+i,kind:'mark',x:q.x,z:q.z,size:2.8,tint:'#b9edff',fill:.24})}
 }});
 P.strayStatus=()=>{const s=state();if(!s)return null;if(s.id&&Object.hasOwn(strayEngines,s.id)&&!strayEngines[s.id])return (kinds[s.id]?.name||s.id)+' · temporarily unavailable; reload after an update. Ownership kept.';
  if(plugs[s.id]){const k=kinds[s.id];return k.name+' · '+['','Borrowed','Yours',k.ranks||'Tide-high'][s.rank]+' · '+k.how}
  if(s.id==='lowstar')return 'Lowstar · '+(['','Borrowed','Yours — wider lift','Tide-high — Quiet Plumb Meeting'][s.rank]||'Borrowed')+' · Tap Keelweight; hold Sideways Pull.';
  if(s.id==='duskpool')return 'Duskpool · '+(['','Borrowed','Yours — longer shadow path','Tide-high — Last Wick Meeting'][s.rank]||'Borrowed')+' · Tap Night Margin; hold Threefold Undertow.';
  if(s.id==='eightwake')return 'Eightwake · '+(['','Borrowed','Yours — longer arm reach','Tide-high — Catch Line Meeting'][s.rank]||'Borrowed')+' · Tap Tether Flick; hold Eightfold Sweep or traverse.';
  if(s.id==='bulwarkhand')return 'Bulwarkhand · '+(['','Borrowed','Yours','Tide-high'][s.rank]||'Borrowed')+' · tap Set the Step, hold Slipwall; rank three opens Crossbrace.';
  if(s.id==='lanternstag')return 'Lanternstag · '+(['','Borrowed','Yours — longer run','Tide-high — Between the Tines Meeting'][s.rank]||'Borrowed')+' · Tap to catch; hold for the stag or return.';
  if(s.id==='driftgrain')return 'Driftgrain · '+(['','Borrowed','Yours — longer split','Tide-high — Catch the Grit and Buried Survey'][s.rank]||'Borrowed')+' · Tap Sill Slip; hold Divide the Lee. Wet ground and crosswind stop it.';
  if(s.id==='highreach')return 'Highreach · '+(['','Borrowed','Yours','Tide-high — Heel Anchor'][s.rank]||'Borrowed')+' · Tap Shoulder Brace; hold to grow or shrink. Jump as the giant on open ground. Defeat scatters it.';
  if(s.id==='rivetheart')return 'Rivetheart · '+(['','Borrowed','Yours — coat lasts longer','Tide-high — Throw the Rivet'][s.rank]||'Borrowed')+' · Tap Hammer Joint; hold Stove Coat. Plates slow you down.';
  if(s.id==='cloudkeel')return 'Cloudkeel · '+(['','Borrowed','Yours — longer lift','Tide-high — Crosswind Fold'][s.rank]||'Borrowed')+' · Tap for forms; hold to fly into a headwind. Defeat scatters it.';
  if(s.id==='rimeward')return 'Rimeward · '+(['','Borrowed','Yours — longer Cold Keel','Tide-high — Last Brake'][s.rank]||'Borrowed')+' · Tap for the Wedge; hold to glide. Heat weakens the ice.';
  if(s.id==='emberwake')return 'Emberwake · '+(['','Borrowed','Yours — longer rush and wider storm','Tide-high — timed flame Meeting'][s.rank]||'Borrowed')+' · Tap Cinder Rush; hold Hearthstorm. Rain and cold cost more. Defeat scatters it.';
  if(s.id==='copperflash')return 'Copperflash · '+(['','Borrowed','Yours — double arc','Tide-high — timed Meeting'][s.rank]||'Borrowed')+' · Tap for arc; hold for Harbour Circuit. Defeat scatters it.';
  if(s.id==='knockseed')return 'Knockseed · '+(['','Borrowed','Yours — longer leap','Tide-high — wider burst'][s.rank]||'Borrowed')+' · Tap seed; aim down for a leap; hold Fivefold. Defeat scatters it.';
  if(s.id==='crownback')return 'Crownback · '+(['','Borrowed','Yours — wider Roar','Tide-high — stronger Roar'][s.rank]||'Borrowed')+' · Tap to cycle human, hybrid and whole bear; Strike for claws/paws; hold for Housebreaker Roar. Defeat scatters it.';
  return Object.keys(plugs).map(id=>kinds[id].name+': '+kindSite(id,s)+'. ').join('')+'Lowstar: '+kindSite('lowstar',s)+'. Duskpool: '+kindSite('duskpool',s)+'. Eightwake: '+kindSite('eightwake',s)+'. Copperflash: '+kindSite('copperflash',s)+'. Crownback: '+kindSite('crownback',s)+'. Knockseed: '+kindSite('knockseed',s)+'. Emberwake: '+kindSite('emberwake',s)+'. Rimeward: '+kindSite('rimeward',s)+'. Cloudkeel: '+kindSite('cloudkeel',s)+'. Rivetheart: '+kindSite('rivetheart',s)+'. Highreach: '+kindSite('highreach',s)+'. Driftgrain: '+kindSite('driftgrain',s)+'. Lanternstag: '+kindSite('lanternstag',s)+'. Bulwarkhand: '+kindSite('bulwarkhand',s)+'. Only one Stray can be held in a life.'};
 P.begin=()=>{
  begin();
  if(!P.on)return;
  button=document.createElement('button');button.id='copper-action';button.hidden=true;button.textContent='Stray';button.setAttribute('aria-label','Copperflash: tap arc, hold circuit');document.body.append(button);
  buttons[0]=button;
  for(let i=1;i<3;i++){const e=buttons[i]=document.createElement('button');e.id='copper-action-'+(i+1);e.className='stray-more';e.hidden=true;document.body.append(e);
   e.onpointerdown=v=>{v.preventDefault();if(!beginPower(v.pointerId,i,v.timeStamp))return;e.setPointerCapture(v.pointerId);aimPress(v,i)};e.onpointermove=slide;
   e.onpointerup=v=>{v.preventDefault();release(v.pointerId,v.timeStamp)};e.onpointercancel=e.onlostpointercapture=v=>{if(heldId===v.pointerId)reset()};
   e.onclick=v=>{if(!v.detail&&!v.pointerType&&heldId===null&&inputReady(i))requestPower({...powerContext(),slot:i,big:false,held:0,yaw})}}
  button.onpointerdown=e=>{e.preventDefault();if(!beginPower(e.pointerId,0,e.timeStamp))return;// the press's own time: a stuttering picture must not turn a tap into a hold
   button.setPointerCapture(e.pointerId);aimPress(e,0)};button.onpointermove=slide;
  button.onpointerup=e=>{e.preventDefault();release(e.pointerId,e.timeStamp)};
  button.onpointercancel=button.onlostpointercapture=e=>{if(heldId===e.pointerId)reset()};
  button.onclick=e=>{if(!e.detail&&!e.pointerType&&heldId===null&&inputReady(0))requestPower({...powerContext(),slot:0,big:false,held:0,yaw})};
  addEventListener('keydown',e=>{const w='klo'.indexOf(e.key.toLowerCase());if(e.key.length===1&&w>=0&&!buttons[w]?.hidden&&!e.repeat&&!/INPUT|TEXTAREA/.test(e.target?.tagName)&&heldId===null&&beginPower('key'+w,w,e.timeStamp)){e.preventDefault()}});
  addEventListener('keyup',e=>{const w='klo'.indexOf(e.key.toLowerCase());if(e.key.length===1&&w>=0)release('key'+w,e.timeStamp)});
  addEventListener('blur',reset);addEventListener('resize',reset);document.addEventListener('visibilitychange',reset);
  if(!state().id&&!P.save.shown.stray&&(P.save.side||'adventure')==='adventure'){P.save.shown.stray=1;P.ui.note('A strange copper spark was found near the Petalwind landing. Look for its blue light.',4200);P.keep()}
 };
}
