'use strict';
// 193 · a TEST memory of the Knot Maker, not a resurrected man or recruitment.
(function(g){
 const SIDES=['listen','hold','press'],R={tell:1.05,recover:2.9,rest:.55,radius:6.5,damage:2,reach:4.8},
  gap=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z),clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
 // "Most" means strictly more than half of the distinct authored strands.
 // Untying / letting go / destroying are not keeping or remaking. A remade
 // strand also has to survive at the time of the check. End is an explicit
 // story milestone, never inferred from a debug chapter or a total counter.
 function conditions({end=false,tiers={},records={},islands=[]}={}){
  const names=[...new Set(islands.filter(n=>typeof n==='string'&&n))];
  const kept=names.filter(n=>{const x=records[n];return x?.done&&(x.choice==='tie'||(!x.choice&&!x.made)||x.made&&['tie','loose','untie'].includes(x.choice))}).length;
  const whole=SIDES.every(k=>tiers[k]===5),most=names.length>0&&kept*2>names.length;
  return {eligible:end===true&&whole&&most,end:end===true,whole,most,kept,total:names.length};
 }
 function create(x,z){return {home:{x,z},nodes:[{x:x-15,z:z-10},{x:x+15,z:z-10},{x,z:z+15}],secured:[],phase:'rest',age:0,plan:null,cycle:0,done:false}}
 function advance(s,dt,m){
  if(!s||s.done||!Number.isFinite(dt)||dt<=0||!Number.isFinite(m?.x)||!Number.isFinite(m?.z))return [];
  const events=[];s.age+=Math.min(.1,dt);
  if(s.phase==='rest'&&s.age>=R.rest){const h=s.home,q={x:h.x+clamp(m.x-h.x,-24,24),z:h.z+clamp(m.z-h.z,-24,24)};
   s.plan=q;s.phase='tell';s.age=0;events.push({kind:'tell',...q})}
  else if(s.phase==='tell'&&s.age>=R.tell){const q=s.plan;s.phase='recover';s.age=0;s.cycle++;events.push({kind:'pulse',...q,hit:gap(q,m)<=R.radius,damage:R.damage})}
  else if(s.phase==='recover'&&s.age>=R.recover){s.phase='rest';s.age=0;s.plan=null}
  return events;
 }
 function secure(s,i,m){if(!s||s.done||s.phase!=='recover'||i!==s.secured.length||!s.nodes[i]||!Number.isFinite(m?.x)||!Number.isFinite(m?.z)||gap(s.nodes[i],m)>R.reach)return false;
  s.secured.push(i);if(s.secured.length===s.nodes.length){s.done=true;s.phase='done';s.plan=null}return true}
 g.pirateIdris=Object.freeze({R:Object.freeze(R),conditions,create,advance,secure});
 if(typeof Play==='undefined')return;
 const P=Play,H=P.idrisFight={on:false};let s=null;
 const test=()=>P.test&&P.land()?.name==='Test Island'&&!P.cave&&!P.ship?.aboard;
 H.stop=()=>{if(!H.on)return;H.on=false;s=null;P.ui.bar(null)};
 H.start=(x,z)=>{if(!test()||![x,z].every(Number.isFinite))return false;
  H.stop();for(const t of ['brackenFight','hollowFight','unlitFight','haganFight','magnusFight','osricFight'])P[t]?.stop();
  P.foes=[];P.shots=[];s=create(x,z);H.on=true;P.ui.note('Idris Sunmark · a memory of the rope. Leave the warning ring; secure the next knot when it goes quiet.',5000);return true};
 H.state=()=>s;
 // Read only; no new save fields, no granting Spirit/strand/crew.
 H.conditions=(end=false)=>conditions({end,tiers:Object.fromEntries(SIDES.map(k=>[k,P.keel.depth(k)])),records:P.save.tales,islands:Object.keys(P.tales)});
 P.parts.push({combat:true,tick(dt){
  if(!H.on)return;if(!test()||P.falling||gap(s.home,P.me())>68){H.stop();return}if(P.busy())return;
  const m=P.me();
  for(const e of advance(s,dt,m)){
   if(e.kind==='tell'){P.sound('warn');P.ui.note('The knot tightens — leave the gold circle.',1500)}
   else{P.sound('breaker');vista.stage.burst(e.x,P.ground(e.x,e.z)+1,e.z,18,'#ffd779',8,4,.45);if(e.hit)P.hurt(e.damage,'The rope memory snaps.',{air:true})}
  }
  if(P.falling||!H.on){H.stop();return}
  if(s.done){P.ui.bar(null);return}
  P.ui.bar('Idris · rope memory',1-s.secured.length/3);
  const i=s.secured.length,node=s.nodes[i];
  if(s.phase==='recover'&&gap(node,m)<=R.reach&&(!P.near||P.near.d>-1))
   P.near={label:'Secure the knot',d:-1,fn:()=>{if(!H.on||!secure(s,i,P.me()))return false;P.sound('strand');P.ui.note(s.done?'Three knots hold. Memory complete — no crew or story reward.':'Knot secured. Find the next one.',2200);return true}};
 },draw(l){if(!H.on||!s||!test())return;
  l.push({id:'idris-memory',kind:'idris',...s.home,rot:0,nodes:s.nodes.map(q=>[q.x-s.home.x,q.z-s.home.z]),cue:{kind:s.phase==='tell'?'tell':s.phase==='recover'?(s.age<.35?'pulse':'rest'):'weave',t:s.age/R.tell,tied:s.secured.length}});
  for(let i=0;i<s.nodes.length;i++){const q=s.nodes[i],done=s.secured.includes(i),active=i===s.secured.length;
   l.push({id:'idris-node'+i,kind:'mark',x:q.x,z:q.z,size:3.5,tint:done?'#75d99c':active?'#ffda70':'#758398',fill:done?1:active?.65:.15});
  }
  if(s.phase==='tell'&&s.plan)l.push({id:'idris-warn',kind:'mark',...s.plan,size:R.radius,tint:'#ffb43d',fill:clamp(s.age/R.tell,.12,1)});
 }});
})(globalThis);
