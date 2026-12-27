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
 advance=P.cutlassAdvance,guardDown=P.cutlassGuardDown,rollStart=P.rollStart,begin=P.begin,load=P.load;
 const state=()=>P.save.stray,owned=()=>P.on&&state()?.id==='copperflash';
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
 let button,heldId=null,downAt=0,sitePoint=null,siteIsland=null;
 const reset=()=>{heldId=null;C.charge=0;C.marks=[]};
 function point(){
  const s=state(),b=P.land();
  if(!s||s.id||!b?.culture||b.name!==s.site||P.cave||P.ship?.aboard||P.ship?.trip)return null;
  if(siteIsland!==b){siteIsland=b;sitePoint=null}
  const home=P.shore(b);
  if(P.far(home.x,home.y)>230)return null;
  if(sitePoint)return sitePoint;
  const rng=P.seed('stray:'+b.name);
  const angle=rng()*Math.PI*2;
  for(const radius of [14,23,32,8,48])for(let i=0;i<16;i++){
   const a=angle+i*Math.PI/8,q={x:home.x+Math.sin(a)*radius,z:home.y+Math.cos(a)*radius};
   if(islandAt(q.x,q.z)===b&&!vista.solid(q.x,q.z,2.5)&&P.bodies().every(([x,z,r])=>Math.hypot(x-q.x,z-q.z)>r+2)){
    sitePoint=q;return q
   }
  }
  return null
 }
 function consume(){
  const s=state(),q=point();
  if(!eligible()||s.id||!q||P.far(q.x,q.z)>8)return false;
  s.id='copperflash';s.site=null;s.rank=Math.max(1,s.rank);s.uses=s.rank===2?8:0;s.legacyOffer=!!s.legacyOffer;
  C.available=true;C.cancel();C.cooldown=0;reset();P.ui.note('Copperflash · one Stray for this life. Defeat will scatter it.',3500);
  P.sound('find');P.log?.('Copperflash','A cold copper spark lives in your chest. Tap Stray for an arc; hold for Harbour Circuit. Both spend your combat Balance.');P.keep();return true
 }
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
  if(cast){const s=state();s.uses++;s.rank=Math.max(s.rank,s.uses>=24?3:s.uses>=8?2:1);P.push.x=P.push.z=0;P.keep()}
  C.marks=[];return cast
 }
 function release(id){if(heldId!==id)return;const big=performance.now()-downAt>=420;reset();fire(big)}
 // Do not replace the existing voyage begin/load, normal combat, or input dispatch.
 P.load=()=>{load();if(P.mode==='voyage'){strayState(P.save);C.available=state().id==='copperflash'}};
 // While other Strays are unfinished, preserve the old knots for unpowered captains.
 // They cannot be combined with the new power, nor can a new power be stacked.
 const worn=P.worn;P.worn=k=>!owned()&&worn(k);
 P.strike=(...a)=>{if(!C.active)return strike(...a)};
 P.pace=(...a)=>C.active?0:pace(...a);
 P.shove=(...a)=>{if(!C.protected())return shove(...a)};
 P.canJump=()=>!C.active&&canJump();
 if(guardDown)P.cutlassGuardDown=(...a)=>!C.active&&guardDown(...a);
 if(rollStart)P.rollStart=(...a)=>!C.active&&rollStart(...a);
 if(advance)P.cutlassAdvance=dt=>{if(!C.active)advance(dt)};
 P.tick=(dt,time)=>{if(!ready()){C.cancel();reset();if(button)button.hidden=true}return tick(dt,time)};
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
  if(owned()){
   const s=state(),here=P.land()?.name;
   // Recovery remains reachable even if the captain has not visited another island.
   s.id=null;s.rank=Math.max(1,s.rank-1);s.uses=s.rank===2?8:0;
   s.site=here==='Petalwind'?'Green Cathedral':'Petalwind';C.lose();reset();sitePoint=null;
   P.log?.('Copperflash','The Stray drifted to '+s.site+'. Search near its landing to reclaim it.');
  }
  return fall(why)
 };
 P.parts.push({tick(dt){
  if(owned()){
   if(heldId!==null&&!ready())reset();
   C.tick(dt);
  }else{
   C.cancel();const q=point();
   if(q){const d=P.far(q.x,q.z);if(d<8&&eligible()&&(!P.near||P.near.d>d))P.near={label:'Take Copperflash',d,fn:consume}}
  }
  if(button){button.hidden=!ready();button.classList.toggle('charging',heldId!==null);button.setAttribute('aria-disabled',String(C.energy<18))}
 },draw(l,t){
  const q=point();if(q){l.push({id:'stray-copper',kind:'jar',x:q.x,z:q.z,lift:1.1+Math.sin(t*2)*.3,tint:'#d8f7ff',tint2:'#c97d42',size:1.1,rot:t*.5});l.push({id:'stray-copper-beam',kind:'beam',x:q.x,z:q.z,tint:'#9ddfff'})}
  localBarrels().forEach((b,i)=>{if(!b.broken&&P.far(b.x,b.z)<150)l.push({id:'loose-dock-cargo-'+i,kind:'barrel',x:b.x,z:b.z,tint:'#c99665',rot:b.angle,size:1.27})});
  if(!owned())return;
  for(const f of P.foes)if(f.copperShock>P.time){const actor=l.find(o=>o.id===f.id);if(actor){actor.roll=Math.sin(t*81)*.12*(f.copperShock-P.time)/.38;actor.hurt=Math.max(actor.hurt||0,.5)}}
  for(let i=0;i<C.beacons.length;i++){const q=C.beacons[i];l.push({id:'cu-live'+i,kind:'mark',x:q.x,z:q.z,size:2.8,tint:'#b9edff',fill:.24})}
 }});
 P.strayStatus=()=>{const s=state();return s?.id?'Copperflash · '+(['','Borrowed','Yours — double arc','Tide-high — timed Meeting'][s.rank]||'Borrowed')+' · Tap for arc; hold for Harbour Circuit. Defeat scatters it.':s?.site?'A cold copper spark was sighted near the landing at '+s.site+'.':null};
 P.begin=()=>{
  begin();
  if(!P.on)return;
  button=document.createElement('button');button.id='copper-action';button.hidden=true;
  button.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 2L4 14h7l-1 8 10-12h-7z" fill="currentColor"/></svg><span>Stray</span>';
  button.setAttribute('aria-label','Copperflash: tap arc, hold circuit');document.body.append(button);
  button.onpointerdown=e=>{e.preventDefault();if(heldId!==null||!ready())return;heldId=e.pointerId;downAt=performance.now();button.setPointerCapture(e.pointerId)};
  button.onpointerup=e=>{e.preventDefault();release(e.pointerId)};
  button.onpointercancel=button.onlostpointercapture=reset;
  button.onclick=e=>{if(!e.detail&&heldId===null)fire(false)};
  addEventListener('keydown',e=>{if(e.key.toLowerCase()==='k'&&!e.repeat&&heldId===null&&ready()){e.preventDefault();heldId='key';downAt=performance.now()}});
  addEventListener('keyup',e=>{if(e.key.toLowerCase()==='k')release('key')});
  addEventListener('blur',reset);addEventListener('resize',reset);document.addEventListener('visibilitychange',reset);
  if(!state().id&&!P.save.shown.stray&&(P.save.side||'adventure')==='adventure'){P.save.shown.stray=1;P.ui.note('A strange copper spark was found near the Petalwind landing. Look for its blue light.',4200);P.keep()}
 };
}
