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
// A single, versioned Stray slot. The former knots remain archived, not silently deleted.
// Other powers can use this same slot and recovery location when their reviews pass.
function strayState(save){
 if(save.stray?.v===1)return save.stray;
 const archive={learned:[...(save.knots||[])],worn:[...(save.worn||[])]};
 return save.stray={v:1,id:null,rank:0,uses:0,site:'Petalwind',archive,legacyOffer:!!archive.learned.length};
}
if(typeof Play!=='undefined'){
 const P=Play,baseHurt=P.hurt,fall=P.fall,pace=P.pace,tick=P.tick,strike=P.strike,shove=P.shove,canJump=P.canJump,
 advance=P.cutlassAdvance,press=P.cutlassPress,guardDown=P.cutlassGuardDown,rollStart=P.rollStart,begin=P.begin,load=P.load;
 const state=()=>P.save.stray,owned=()=>P.on&&state()?.id==='copperflash',bearOwned=()=>P.on&&state()?.id==='crownback',anyOwned=()=>owned()||bearOwned();
 const eligible=()=>!!P.on&&!P.roam&&!P.cave&&!P.vault&&!P.ride&&!P.dodge&&!P.ship?.trip&&!P.ship?.aboard&&!!islandAt(player.x,player.y)&&!P.busy()&&!atlas&&!book.open&&!jumpHeight();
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
  pass:(a,b)=>islandAt(a.x,a.z)===islandAt(b.x,b.z)&&!!islandAt(b.x,b.z)&&!vista.solid(b.x,b.z,1.15)&&Math.abs(P.ground(a.x,a.z)-P.ground(b.x,b.z))<.8,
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
 const kinds={copperflash:{name:'Copperflash',site:'Petalwind',tint:'#d8f7ff',rim:'#c97d42',prop:'jar'},crownback:{name:'Crownback',site:'Green Cathedral',tint:'#e4c09a',rim:'#a45d37',prop:'crown'}};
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
 const B=P.crownback=(typeof crownbackEngine==='function'?crownbackEngine({
  ready:()=>bearOwned()&&eligible(),me:P.me,clear:clearForm,balance:()=>P.cutlassBalance??100,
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
 // Existing tests run Copperflash in isolation, so a missing Crownback script
 // never breaks an old save. The real page always loads it before this file.
 let button,heldId=null,downAt=0,sitePoints=new Map(),siteIsland=null;
 const reset=()=>{heldId=null;C.charge=0;C.marks=[]};
 function point(id='copperflash'){
  const s=state(),b=P.land();
  if(!s||s.id||!b?.culture||b.name!==kindSite(id,s)||P.cave||P.ship?.aboard||P.ship?.trip||id==='crownback'&&!B)return null;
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
 function consume(id){
  const s=state(),q=point(id),k=kinds[id];
  if(!eligible()||s.id||!q||P.far(q.x,q.z)>8)return false;
  const recovered=(s.lostId||'copperflash')===id;
  s.id=id;s.site=null;s.rank=recovered?Math.max(1,s.rank):1;s.uses=s.rank===2?8:0;s.lostId=null;s.legacyOffer=!!s.legacyOffer;
  C.available=id==='copperflash';C.cancel();C.cooldown=0;B?.reset();reset();P.ui.note(k.name+' · one Stray for this life. Defeat will scatter it.',3500);
  P.sound('find');P.log?.(k.name,id==='crownback'?'Tap Stray to cycle human, hybrid and whole bear. Strike with claws or paws; hold Stray for Housebreaker Roar.':'A cold copper spark lives in your chest. Tap Stray for an arc; hold for Harbour Circuit. Both spend your combat Balance.');P.keep();return true
 }
 function mastery(){const s=state();s.uses++;s.rank=Math.max(s.rank,s.uses>=24?3:s.uses>=8?2:1);P.keep()}
 function bearCast(big){
  if(!B||!bearOwned()||!eligible())return false;
  const ok=big?B.attack(true):B.tap();
  if(ok){mastery();P.ui.note(big?'Gathering the roar…':['Crownback · human','Crownback · hybrid','Crownback · whole bear'][B.form],1000)}
  else P.ui.note('Crownback needs open ground and Balance.',1100);
  return ok
 }
 function cast(big){return bearOwned()?bearCast(big):fire(big)}
 function bearStrike(){
  if(!B?.form)return false;
  if(B.attack(false)){mastery();return true}
  return false
 }
 P.strayFootClear=(x,z)=>!B?.form||clearForm({x,z},B.radius(),true);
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
 function release(id,at=performance.now()){if(heldId!==id)return;const big=at-downAt>=420;reset();cast(big)}
 // Do not replace the existing voyage begin/load, normal combat, or input dispatch.
 P.load=()=>{load();if(P.mode==='voyage'){strayState(P.save);C.available=state().id==='copperflash';B?.reset()}};
 // While other Strays are unfinished, preserve the old knots for unpowered captains.
 // They cannot be combined with the new power, nor can a new power be stacked.
 const worn=P.worn;P.worn=k=>!anyOwned()&&worn(k);
 P.strike=(...a)=>{if(B?.form)return bearStrike();if(!C.active)return strike(...a)};
 if(press)P.cutlassPress=(...a)=>{if(B?.form){bearStrike();return false}return !C.active&&press(...a)};
 P.pace=(...a)=>C.active||B?.action?0:pace(...a)*(B?.form===2?.76:B?.form===1?1.18:1);
 P.shove=(dx,dz)=>{
  if(C.protected()||B?.action)return;
  if(!B?.form)return shove(dx,dz);
  const n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.5));for(let i=0;i<n;i++){const m=P.me(),x=m.x+dx/n,z=m.z+dz/n;if(!P.strayFootClear(x,z))break;P.put(x,z)}
 };
 P.canJump=()=>!C.active&&!B?.form&&canJump();
 if(guardDown)P.cutlassGuardDown=(...a)=>!C.active&&!B?.form&&guardDown(...a);
 if(rollStart)P.rollStart=(...a)=>!C.active&&!B?.form&&rollStart(...a);
 if(advance)P.cutlassAdvance=dt=>{if(!C.active&&!B?.form)advance(dt)};
 const actionReady=()=>anyOwned()&&eligible();
 P.tick=(dt,time)=>{if(!ready())C.cancel();if(!actionReady()){B?.reset();reset();if(button)button.hidden=true}return tick(dt,time)};
 P.hurt=(n,why,o={})=>{
  // Invulnerability is a finite transformed window, not immunity to water, hazards,
  // magic/energy or heavy grounded counters.
  const direct=!!o.from&&!o.air, counter=!!o.from?.copperCounter||!!o.from?.boss||['golem','archcrab'].includes(o.from?.kind);
  if(owned()&&direct&&!counter){
   // Tide-high: start a small arc in the instant of an incoming ordinary blow.
   // The 180 ms press window, clear land and normal Balance all still apply.
   if(state().rank>=3&&heldId!==null&&performance.now()-downAt<=180&&ready()&&fire(false)){
    reset();P.ui.note('Meeting · forked step',1000);return false
   }
   if(C.evade(true,false))return false
  }
  if(C.active&&(counter||!direct))C.cancel();
  return baseHurt(n,why,o)
 };
 P.fall=why=>{
  if(P.falling||P.roam)return P.roam?fall(why):undefined;
  if(anyOwned()){
   const s=state(),here=P.land()?.name,id=s.id;
   // Recovery remains reachable even if the captain has not visited another island.
   s.id=null;s.lostId=id;s.rank=Math.max(1,s.rank-1);s.uses=s.rank===2?8:0;
   s.site=here==='Petalwind'?'Green Cathedral':'Petalwind';C.lose();B?.reset();reset();sitePoints.clear();
   P.log?.(kinds[id].name,'The Stray drifted to '+s.site+'. Search near its landing to reclaim it.');
  }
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
 P.parts.push({tick(dt){
  if(anyOwned()){
   if(heldId!==null&&!actionReady())reset();
   if(owned())C.tick(dt);else B?.tick(dt);
  }else{
   C.cancel();B?.reset();
   for(const id of Object.keys(kinds)){const q=point(id);if(q){const d=P.far(q.x,q.z);if(d<8&&eligible()&&(!P.near||P.near.d>d))P.near={label:'Take '+kinds[id].name,d,fn:()=>consume(id)}}}
  }
  if(button){
   button.hidden=!actionReady();const label=heldId!==null?'Release':bearOwned()?['Human','Hybrid','Bear'][B.form]:'Stray';
   const icon=bearOwned()?'<path fill="currentColor" stroke="none" d="M12 10c3 0 6.5 4 6.5 6.7 0 1.9-2 3.1-4 2.4L12 18l-2.5 1.1c-2 .7-4-.5-4-2.4C5.5 14 9 10 12 10Z"/><ellipse cx="5" cy="8" rx="2" ry="3"/><ellipse cx="10" cy="5" rx="2" ry="3"/><ellipse cx="15" cy="5" rx="2" ry="3"/><ellipse cx="20" cy="8" rx="2" ry="3"/>':'<path d="M14 2 5 14h6l-1 8 9-12h-6z" fill="currentColor" stroke="none"/>';
   if(button._strayLabel!==label||button._strayOwner!==state()?.id){button._strayLabel=label;button._strayOwner=state()?.id;button.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+icon+'</svg><span>'+label+'</span>';button.setAttribute('aria-label',bearOwned()?'Crownback: tap to transform, hold for roar':'Copperflash: tap arc, hold circuit')}
  }
  if(button){button.classList.toggle('charging',heldId!==null);button.setAttribute('aria-disabled',String(bearOwned()?P.cutlassBalance<([9,16,0][B.form]):C.energy<18))}
 },draw(l,t){
  for(const [id,k] of Object.entries(kinds)){const q=point(id);if(q){const key=id==='copperflash'?'stray-copper':'stray-crown';l.push({id:key,kind:k.prop,x:q.x,z:q.z,lift:1.1+Math.sin(t*2)*.3,tint:k.tint,tint2:k.rim,size:1.1,rot:t*.5});l.push({id:key+'-beam',kind:'beam',x:q.x,z:q.z,tint:k.tint})}}
  if(bearOwned())for(const f of P.foes)if(f.crownDrop>P.time){l.push({id:'drop-'+f.id,kind:'looseblade',x:f.x+1.7,z:f.z+1.4,size:.85,rot:1.6,lift:.14,tint:'#d5c9b8'})}
  localBarrels().forEach((b,i)=>{if(!b.broken&&P.far(b.x,b.z)<150)l.push({id:'loose-dock-cargo-'+i,kind:'barrel',x:b.x,z:b.z,tint:'#c99665',rot:b.angle,size:1.27})});
  if(!owned())return;
  for(const f of P.foes)if(f.copperShock>P.time){const actor=l.find(o=>o.id===f.id);if(actor){actor.roll=Math.sin(t*81)*.12*(f.copperShock-P.time)/.38;actor.hurt=Math.max(actor.hurt||0,.5)}}
  for(let i=0;i<C.beacons.length;i++){const q=C.beacons[i];l.push({id:'cu-live'+i,kind:'mark',x:q.x,z:q.z,size:2.8,tint:'#b9edff',fill:.24})}
 }});
 P.strayStatus=()=>{const s=state();if(!s)return null;
  if(s.id==='copperflash')return 'Copperflash · '+(['','Borrowed','Yours — double arc','Tide-high — timed Meeting'][s.rank]||'Borrowed')+' · Tap for arc; hold for Harbour Circuit. Defeat scatters it.';
  if(s.id==='crownback')return 'Crownback · '+(['','Borrowed','Yours — wider Roar','Tide-high — stronger Roar'][s.rank]||'Borrowed')+' · Tap to cycle human, hybrid and whole bear; Strike for claws/paws; hold for Housebreaker Roar. Defeat scatters it.';
  return 'Copperflash: '+kindSite('copperflash',s)+'. Crownback: '+kindSite('crownback',s)+'. Only one Stray can be held in a life.'};
 P.begin=()=>{
  begin();
  if(!P.on)return;
  button=document.createElement('button');button.id='copper-action';button.hidden=true;button.textContent='Stray';button.setAttribute('aria-label','Copperflash: tap arc, hold circuit');document.body.append(button);
  button.onpointerdown=e=>{e.preventDefault();if(heldId!==null||!actionReady())return;heldId=e.pointerId;downAt=e.timeStamp??performance.now();// the press's own time: a stuttering picture must not turn a tap into a hold
   button.setPointerCapture(e.pointerId)};
  button.onpointerup=e=>{e.preventDefault();release(e.pointerId,e.timeStamp)};
  button.onpointercancel=button.onlostpointercapture=reset;
  button.onclick=e=>{if(!e.detail&&heldId===null)cast(false)};
  addEventListener('keydown',e=>{if(e.key.toLowerCase()==='k'&&!e.repeat&&heldId===null&&actionReady()){e.preventDefault();heldId='key';downAt=e.timeStamp??performance.now()}});
  addEventListener('keyup',e=>{if(e.key.toLowerCase()==='k')release('key',e.timeStamp)});
  addEventListener('blur',reset);addEventListener('resize',reset);document.addEventListener('visibilitychange',reset);
  if(!state().id&&!P.save.shown.stray&&(P.save.side||'adventure')==='adventure'){P.save.shown.stray=1;P.ui.note('A strange copper spark was found near the Petalwind landing. Look for its blue light.',4200);P.keep()}
 };
}
