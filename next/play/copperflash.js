// Copperflash isolated rough. The engine is independent of the renderer and can be exercised in Node.
'use strict';
function copperEngine(env){
 const C={energy:100,active:false,available:true,trail:[],route:[],marks:[],charge:0,cooldown:0};
 const gap=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
 function clear(a,b,walk=false){
  const d=gap(a,b),n=Math.max(1,Math.ceil(d/.4));let from=a;const bodies=walk?env.bodies?.()||[]:[];
  for(let i=1;i<=n;i++){const q={x:a.x+(b.x-a.x)*i/n,z:a.z+(b.z-a.z)*i/n};if(!env.pass(from,q)||bodies.some(([x,z,r])=>Math.hypot(x-q.x,z-q.z)<r+1.15))return false;from=q}
  return true
 }
 C.clear=clear;
 function pulse(at,large,seen){
  env.pulse(at,large);
  for(const f of env.targets()){
   if(seen.has(f)||gap(at,f)>(large?14:9)||!clear(at,f))continue;
   seen.add(f);env.hit(f,large?6:3.5)
  }
 }
 C.cancel=()=>{C.active=false;C.route=[];C.charge=0;C.trail=[]};
 C.lose=()=>{C.cancel();C.available=false};
 C.fire=(big=false)=>{
  if(!C.available||C.active||C.cooldown>0||!env.ready())return false;
  const cost=big?48:18;if(C.energy<cost)return false;
  const at=env.me(),direction=env.aim(),candidates=C.marks.filter(q=>gap(at,q)>=4&&gap(at,q)<=34&&clear(at,q,true));
  candidates.sort((a,b)=>direction(a)-direction(b)||gap(at,a)-gap(at,b));
  const route=[];let last=at;for(const q of candidates){if(route.length>=(big?3:1))break;if(clear(last,q,true)){route.push(q);last=q}}
  C.energy-=cost;C.cooldown=big?1.3:.5;C.charge=0;C.seen=new Set();C.route=route;C.active=true;C.t=.16;C.large=big;
  C.trail=[];pulse(at,big,C.seen);if(big)env.name('Harbour Circuit!');
  return true
 };
 C.evade=(ordinary)=>{
  if(!C.active||!ordinary)return false;
  env.evade();return true
 };
 C.tick=dt=>{
  if(!env.ready()){C.cancel();return}
  C.cooldown=Math.max(0,C.cooldown-dt);C.trail=C.trail.filter(s=>(s.life-=dt)>0);
  if(!C.active){C.energy=Math.min(100,C.energy+dt*11);return}
  C.t-=dt;if(C.t>0)return;
  const dest=C.route.shift();
  if(!dest){C.active=false;return}
  const at=env.me();if(!clear(at,dest,true)){C.active=false;C.route=[];return}
  C.trail.push({a:at,b:dest,life:.48});env.put(dest);pulse(dest,C.large,C.seen);C.t=.19
 };
 return C
}
if(typeof Play!=='undefined'&&new URLSearchParams(location.search).has('copperflash')){
 const P=Play,baseHurt=P.hurt,fall=P.fall,pace=P.pace,tick=P.tick,strike=P.strike;
 const env={
  ready:()=>!!P.land()&&!P.cave&&!P.ship?.trip&&!P.ship?.aboard&&!P.busy()&&!atlas&&!book.open&&!jumpHeight(),
  me:P.me,put:q=>P.put(q.x,q.z),aim:()=>q=>Math.abs(P.turn(yaw,Math.atan2(q.x-player.x,player.y-q.z))),
  pass:(a,b)=>islandAt(a.x,a.z)===islandAt(b.x,b.z)&&!!islandAt(b.x,b.z)&&!vista.solid(b.x,b.z,1.15)&&Math.abs(P.ground(a.x,a.z)-P.ground(b.x,b.z))<.8,
  bodies:()=>P.bodies?.()||[],
  targets:()=>P.foes.filter(f=>f.state!=='under'),hit:(f,d)=>P.wound(f,f.boss?d*.45:d,true),
  pulse:(p,big)=>{vista.stage.burst(p.x,P.ground(p.x,p.z)+3,p.z,big?46:20,'#daffff',big?28:15,17,.65);P.sound(big?'counter':'hit');P.shake=Math.max(P.shake,big?.85:.35)},
  name:n=>P.ui.note(n,1400),evade:()=>P.sound('evade')
 };
 const C=P.copperflash=copperEngine(env);
 // Explicit preview only. Never load/write the regular voyage save.
 P.keep=()=>{};P.setMode=P.restart=()=>location.href=location.pathname;
 P.strike=()=>{if(!C.active)strike()};
 P.pace=(...a)=>C.active?0:pace(...a);
 P.tick=(dt,time)=>{if(!env.ready()){C.cancel();reset()}return tick(dt,time)};
 P.hurt=(n,why,o={})=>{if(C.active&&o.from?.copperCounter)C.cancel();else if(C.evade(!!o.from&&!o.air))return false;return baseHurt(n,why,o)};
 P.fall=why=>{C.lose();fall(why)};
 P.parts=P.parts.filter(p=>p.copperPilot);
 let button,heldId=null,downAt=0;
 const reset=()=>{heldId=null;C.charge=0};
 function release(id){if(heldId!==id)return;const big=performance.now()-downAt>=420;reset();C.fire(big)}
 P.parts.push({tick(dt){
  if(heldId!==null&&!env.ready())reset();
  C.tick(dt);
  if(button)button.textContent=C.available?(heldId!==null?'Release circuit':'Copperflash · '+Math.floor(C.energy)):'Stray lost · reload demo';
 },draw(l,t){
  const m=P.me();for(let i=0;i<C.marks.length;i++){const q=C.marks[i];l.push({id:'cu-mark'+i,kind:'mark',x:q.x,z:q.z,size:2.4,tint:'#edba67',fill:.18})}
  function zig(id,a,b,y1,y2,thick){
   let last={...a,y:y1};for(let i=1;i<=7;i++){
    const f=i/7,side=i===7?0:Math.sin(i*8.1+t*21)*thick,q={x:a.x+(b.x-a.x)*f+side,z:a.z+(b.z-a.z)*f-side,y:y1+(y2-y1)*f+side*.65};
    l.push({id:id+i,kind:'line',x:last.x,z:last.z,y:last.y,x2:q.x,z2:q.z,y2:q.y,tint:i%3?'#e4ffff':'#ffbe68',size:1.6});last=q
   }
  }
  if(C.active){let h=P.ground(m.x,m.z);for(let i=0;i<4;i++)zig('cu-body'+i,{x:m.x+.5*Math.sin(i*2),z:m.z+.5*Math.cos(i*2)},{x:m.x+Math.sin(i*2)*1.5,z:m.z+Math.cos(i*2)*1.5},h+.15,h+6.2,1.1)}
  for(let i=0;i<C.trail.length;i++){const p=C.trail[i];zig('cu-trail'+i,p.a,p.b,P.ground(p.a.x,p.a.z)+3,P.ground(p.b.x,p.b.z)+3,1.9)}
 }});
 P.begin=()=>{
  if(visit||!vista)return;
  P.save=P.fresh();P.save.name='Copperflash pilot';P.mode='voyage';P.on=true;P.roam=false;document.body.classList.add('voyage','copper-pilot');P.ui.start();
  P.ashore(P.isle('Petalwind'));const home=P.me();
  for(const radius of [23,17,12,29])for(let i=0;i<16&&C.marks.length<3;i++){
   const a=yaw+(i%2?1:-1)*(Math.floor(i/2)*.39+.2),q={x:home.x+radius*Math.sin(a),z:home.z-radius*Math.cos(a)};
   if(C.clear(home,q,true)&&C.marks.every(v=>Math.hypot(v.x-q.x,v.z-q.z)>8))C.marks.push(q)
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
