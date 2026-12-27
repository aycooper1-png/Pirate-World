// Copperflash isolated rough. The engine is independent of the renderer and can be exercised in Node.
'use strict';
function copperEngine(env){
 const C={energy:100,active:false,available:true,trail:[],route:[],beacons:[],marks:[],charge:0,cooldown:0,flash:0,thunder:0};
 const gap=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
 C.protected=()=>C.active&&C.large;
 function clear(a,b,walk=false){
  const d=gap(a,b),n=Math.max(1,Math.ceil(d/.4));let from=a;const bodies=walk?env.bodies?.()||[]:[];
  for(let i=1;i<=n;i++){const q={x:a.x+(b.x-a.x)*i/n,z:a.z+(b.z-a.z)*i/n};if(!env.pass(from,q)||bodies.some(([x,z,r])=>Math.hypot(x-q.x,z-q.z)<r+1.15))return false;from=q}
  return true
 }
 C.clear=clear;
 function pulse(at,large,seen){
  C.flash=.12;env.pulse(at,large);
  for(const f of env.targets()){
   if(seen.has(f)||gap(at,f)>(large?14:9)||!clear(at,f))continue;
   seen.add(f);env.hit(f,large?6:3.5)
  }
 }
 C.cancel=()=>{C.active=false;C.route=[];C.beacons=[];C.charge=0;C.trail=[];C.flash=0;C.thunder=0};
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
   if(visited.length>=(big?3:1))return;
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
  C.energy-=cost;C.cooldown=big?1.3:.5;C.charge=0;C.seen=new Set();C.route=route;C.active=true;C.t=.16;C.large=big;
  C.trail=[];C.thunder=0;pulse(at,big,C.seen);if(big)env.name('Harbour Circuit!');
  return true
 };
 C.evade=(ordinary,counter=false)=>{
  if(!C.active||(!C.large&&(!ordinary||counter)))return false;
  env.evade();return true
 };
 C.tick=dt=>{
  if(!env.ready()){C.cancel();return}
  if(!Number.isFinite(dt)||dt<=0)return;
  C.cooldown=Math.max(0,C.cooldown-dt);C.flash=Math.max(0,C.flash-dt);C.trail=C.trail.filter(s=>(s.life-=dt)>0);
  if(C.thunder>0&&(C.thunder-=dt)<=0){C.thunder=0;env.thunder?.()}
  if(!C.active){C.energy=Math.min(100,C.energy+dt*11);return}
  C.t-=dt;if(C.t>0)return;
  const dest=C.route.shift();
  if(!dest){C.active=false;C.beacons=[];if(C.large)C.thunder=.24;return}
  const at=env.me();if(!clear(at,dest,!C.large)||C.large&&env.landing?.(dest)===false){C.active=false;C.route=[];C.beacons=[];return}
  C.trail.push({a:at,b:dest,life:C.large?1.08:.48});env.put(dest);pulse(dest,C.large,C.seen);C.t=.19
 };
 return C
}
if(typeof Play!=='undefined'&&new URLSearchParams(location.search).has('copperflash')){
 const P=Play,baseHurt=P.hurt,fall=P.fall,pace=P.pace,tick=P.tick,strike=P.strike,shove=P.shove,canJump=P.canJump;
 const env={
  ready:()=>!!P.land()&&!P.cave&&!P.ship?.trip&&!P.ship?.aboard&&!P.busy()&&!atlas&&!book.open&&!jumpHeight(),
  me:P.me,put:q=>P.put(q.x,q.z),aim:()=>q=>Math.abs(P.turn(yaw,Math.atan2(q.x-player.x,player.y-q.z))),
  pass:(a,b)=>islandAt(a.x,a.z)===islandAt(b.x,b.z)&&!!islandAt(b.x,b.z)&&!vista.solid(b.x,b.z,1.15)&&Math.abs(P.ground(a.x,a.z)-P.ground(b.x,b.z))<.8,
  bearing:()=>yaw, landing:q=>!!islandAt(q.x,q.z)&&!vista.solid(q.x,q.z,1.7),
  bodies:()=>P.bodies?.()||[],
  targets:()=>P.foes.filter(f=>f.state!=='under'),hit:(f,d)=>{
   const hp=f.hp;P.wound(f,f.boss?d*.45:d,true);
   if(f.hp<hp&&d>=6){f.copperShock=P.time+.38;if(!f.boss&&f.hp>0){f.state='rest';f.t=Math.max(f.t,.72);f.wind=0}
    vista.stage.burst(f.x,P.ground(f.x,f.z)+2.7,f.z,10,'#788994',3,5,.8);
    vista.stage.burst(f.x,P.ground(f.x,f.z)+3,f.z,8,'#f2b775',8,5,.5)}
  },
  pulse:(p,big)=>{vista.stage.burst(p.x,P.ground(p.x,p.z)+2.6,p.z,big?22:12,'#ffc078',big?12:8,5,.48);P.sound('crack');P.shake=Math.max(P.shake,big?.45:.22)},
  thunder:()=>P.sound('thunder'),
  fizzle:()=>{P.sound('crack');P.ui.note('No clear ground for the circuit.',1100)},
  name:n=>{P.push.x=P.push.z=0;P.ui.note(n,1400)},evade:()=>P.sound('evade')
 };
 const C=P.copperflash=copperEngine(env);
 // Explicit preview only. Never load/write the regular voyage save.
 P.keep=()=>{};P.setMode=P.restart=()=>location.href=location.pathname;
 P.strike=()=>{if(!C.active)strike()};
 P.pace=(...a)=>C.active?0:pace(...a);
 P.shove=(...a)=>{if(!C.protected())return shove(...a)};
 P.canJump=()=>!C.protected()&&canJump();
 P.tick=(dt,time)=>{if(!env.ready()){C.cancel();reset()}return tick(dt,time)};
 P.hurt=(n,why,o={})=>{
  const direct=!!o.from&&!o.air;
  if(C.evade(direct,!!o.from?.copperCounter))return false;
  if(C.active&&o.from?.copperCounter)C.cancel();
  return baseHurt(n,why,o)
 };
 P.fall=why=>{if(!C.protected()){C.lose();fall(why)}};
 P.parts=P.parts.filter(p=>p.copperPilot);
 let button,heldId=null,downAt=0;
 const reset=()=>{heldId=null;C.charge=0};
 function release(id){if(heldId!==id)return;const big=performance.now()-downAt>=420;reset();C.fire(big)}
 P.parts.push({tick(dt){
  if(heldId!==null&&!env.ready())reset();
  C.tick(dt);
  if(button)button.textContent=C.available?(heldId!==null?'Release circuit':'Copperflash · '+Math.floor(C.energy)):'Stray lost · reload demo';
 },draw(l,t){
  for(const f of P.foes)if(f.copperShock>P.time){const actor=l.find(o=>o.id===f.id);if(actor){actor.roll=Math.sin(t*81)*.12*(f.copperShock-P.time)/.38;actor.hurt=Math.max(actor.hurt||0,.5)}}
  for(let i=0;i<C.marks.length;i++){const q=C.marks[i];l.push({id:'cu-mark'+i,kind:'mark',x:q.x,z:q.z,size:2.4,tint:'#edba67',fill:.18})}
  for(let i=0;i<C.beacons.length;i++){
   const q=C.beacons[i];
   if(C.marks.includes(q))continue;
   l.push({id:'cu-live'+i,kind:'mark',x:q.x,z:q.z,size:2.8,tint:'#b9edff',fill:.24});
  }

 }});
 P.begin=()=>{
  if(visit||!vista)return;
  P.save=P.fresh();P.save.name='Copperflash pilot';P.mode='voyage';P.on=true;P.roam=false;document.body.classList.add('voyage','copper-pilot');P.ui.start();
  P.ashore(P.isle('Petalwind'));const home=P.me();
  for(const radius of [23,17,12,29])for(let i=0;i<16&&C.marks.length<3;i++){
   const a=yaw+(i%2?1:-1)*(Math.floor(i/2)*.39+.2),q={x:home.x+radius*Math.sin(a),z:home.z-radius*Math.cos(a)};
   if(C.clear(home,q,true)&&C.marks.every(v=>Math.hypot(v.x-q.x,v.z-q.z)>8&&C.clear(v,q)))C.marks.push(q)
  }
  for(let i=0;i<C.marks.length;i++){const q=C.marks[i];const f=P.spawn(i===2?'brute':'wrecker',q.x,q.z,{group:'copper',t:2.9,hp:i===2?16:4});if(i===2)f.copperCounter=true}
  button=document.createElement('button');button.id='copper-action';button.textContent='Copperflash · 100';button.setAttribute('aria-label','Copperflash: tap arc, hold circuit');document.body.append(button);
  button.onpointerdown=e=>{e.preventDefault();if(heldId!==null||!C.available)return;heldId=e.pointerId;downAt=performance.now();button.setPointerCapture(e.pointerId)};
  button.onpointerup=e=>{e.preventDefault();release(e.pointerId)};
  button.onpointercancel=button.onlostpointercapture=reset;
  button.onclick=e=>{if(!e.detail&&heldId===null)C.fire(false)};
  addEventListener('keydown',e=>{if(e.key==='k'&&!e.repeat&&heldId===null){heldId='key';downAt=performance.now()}});
  addEventListener('keyup',e=>{if(e.key==='k')release('key')});
  addEventListener('blur',reset);addEventListener('resize',reset);document.addEventListener('visibilitychange',reset);
  P.ui.note('COPPERFLASH DEMO · Tap for an arc. Hold for Harbour Circuit. No voyage save.',3800)
 };
}
