// Plays tales the way a person has to: walks on real legs into real walls, fights with the sword, gets hurt, washes ashore.
// node walk-test.cjs 0 12 · reports minutes, blows taken and times washed ashore. Slower than tale-test, and more honest.
const {chromium}=require('playwright');
(async()=>{
const [first=0,last=0]=process.argv.slice(2).map(Number);
const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p=await b.newPage();const errors=new Set();p.on('pageerror',e=>errors.add(e.message+(e.stack||'').split('\n')[1]));
if(process.env.NO_DRAW)await p.addInitScript(()=>{window.requestAnimationFrame=()=>0});
await p.goto('http://localhost:8765/?look=painted');await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on);
await p.evaluate(v=>{window.V=v},process.env.V||'');
const ids=await p.evaluate(({first,last})=>worlds.filter(b=>b.culture&&Play.tales[b.name]&&b.id>=first&&b.id<=last).map(b=>b.id),{first,last});
let bad=0;
for(const id of ids){
 const r=await p.evaluate(async id=>{const process_v=' '+(window.V||'')!==' ';
  document.querySelector('#tailor')?.close();Play.bot=true;Play.panel=false;Play.save=Object.assign(Play.fresh(),{name:'Bot',coins:60,chapter:99});Play.fade=(m)=>m();
  let hits=0;if(!Play.hurt0){Play.hurt0=Play.hurt}Play.hurt=(...a)=>{const y=Play.hurt0(...a);if(y){hits++}return y};
  const w=worlds[id];let now=(window.now0||1e4)+1e4;let sh=0;if(!window.pn){window.pn=performance.now.bind(performance);performance.now=()=>pn()+(window.shift0||0)}
  const timers=[];window.setTimeout0=window.setTimeout0||window.setTimeout;window.setTimeout=(f,ms)=>{timers.push([now+ms,f]);return 1};
  player.x=w.x+w.w*3;player.y=w.y+w.h*3;if(islandAt(player.x,player.y))player.x+=5000;Play.tick(.05,now+=50);player.x=w.x;player.y=landing(w);Play.ashore(w);Play.tick(.05,now+=50);
  let hold=0,hand=1,t=0,stuck=0,side=0,lx=0,lz=0,look=0,lastStage='',since=0,why='',shownStage=[],steps={};
  for(t=0;t<36000;t++){
   now+=50;for(let i=timers.length;i--;)if(timers[i][0]<=now){const f=timers.splice(i,1)[0][1];f()}
   if(Play.talking){window.shift0=(window.shift0||0)+600;const c=[...document.querySelectorAll('#choices button')].filter(x=>!x.disabled);if(c.length)c[Play.tale.current?.def?.do==='answer'?0:0].click();else Play.ui.next(true);t+=20;continue}
   if(Play.panel){Play.ui.close();Play.panel=false}
   if(Play.done(w.name)&&!Play.talking)break;
   const T=Play.tale.current,s=T?.step,d=T?.def?.do||'strand',m=Play.me();
   const key=T?.rec.i+d+(T?.stack[0]?.i??'')+(s?.goal?.count||'').replace(/\d+ s.*/,'');if(key!==lastStage){lastStage=key;since=t}
   steps[d]=(steps[d]||0)+.05;
   if(t-since>5200){why='stuck at '+d+' “'+(s?.goal?.text||'')+'” '+(s?.goal?.count||'')+' far '+(Play.goal?.x!=null?Math.round(Play.far(Play.goal.x,Play.goal.z)):'?')+(process_v?' me '+JSON.stringify([m,look.way?.slice(0,3),Play.rule?.speed,Play.rule?.meter?.up,Play.ruleState().m,hold,[0,1,2,3,4,5,6,7].map(k=>vista.blocked(m.x+3*Math.sin(k*.785),m.z+3*Math.cos(k*.785))?1:0).join('')]):'');break}
   let g=s?.bot?.()||(Play.goal?.x!=null?Play.goal:null),go=true;const foe=Play.foes.filter(f=>f.state!=='under').sort((a,b)=>Play.far(a.x,a.z)-Play.far(b.x,b.z))[0];
   if(foe&&Play.far(foe.x,foe.z)<40&&!['lure','carry','race'].includes(d)){g=foe;if(Play.far(foe.x,foe.z)<8)go=false;
    if(Play.far(foe.x,foe.z)<10&&Play.wait<=0&&Math.random()<.5)Play.strike();if(foe.wind>.72&&Math.random()<.5)jump()}
   else if(foe&&Play.far(foe.x,foe.z)<11&&Play.wait<=0)Play.strike();
   if(!foe&&(d==='still')&&g&&Play.far(g.x,g.z)<9)go=false;
   if(!foe&&d==='watch'&&s.beam){if(Play.far(s.beam.x,s.beam.z)<12){go=false;yaw=Math.atan2(Play.goal.x-m.x,-(Play.goal.z-m.z))}else g=s.beam}
   if(d==='lead'&&s.behind?.())go=false;
   if(!foe&&d==='follow'){const q=T.person(T.def.who);g=q;if(Play.far(q.x,q.z)<(T.def.secret?24:10))go=false}
   if(!foe&&d==='lure'&&s.beam){const l=[];s.draw(l);const z=s.beam,q=l.find(o=>o.id.startsWith('lure')&&Math.hypot(o.x-z.x,o.z-z.z)>(T.def.r||13));if(q){const dq=Play.far(q.x,q.z),L=Math.hypot(z.x-q.x,z.z-q.z)||1;if(T.def.herd)g={x:q.x-(z.x-q.x)/L*12,z:q.z-(z.z-q.z)/L*12};else if(dq>30)g=q;else g=z}}
   if(foe&&foe.k?.ai==='shy'||foe?.ways?.[foe.phase||0]==='shy')yaw=Math.atan2(foe.x-m.x,-(foe.z-m.z));
   // Obey the island: shelter, stand, move or tread softly, as a player who has read the warning would.
   // Tasks on the water need the ship: walk to her, climb aboard, and drop anchor again for whatever waits on land.
   const ship=Play.ship,wet=['sail','sink'].includes(d);let crew=0;
   if(ship&&!Play.cave&&ship.trip?.walked){const e=wet?ship.trip.end:{x:2*ship.trip.start.x-ship.trip.end.x,y:2*ship.trip.start.y-ship.trip.end.y};g={x:e.x,z:e.y};go=true}
   else if(ship&&!Play.cave&&ship.moor){const q=ship.moor.g,k=wet?-1:1;g={x:m.x+(q.x-m.x)*k*5,z:m.z+(q.y-m.z)*k*5};go=true;if(wet)crew=/wheel/i}
   else if(ship&&!Play.cave&&!ship.trip){if(wet&&!ship.aboard&&ship.gangway&&!foe){g={x:ship.gangway.x,z:ship.gangway.y};if(Play.far(g.x,g.z)<4.5)g={x:ship.x,z:ship.y};go=true}else if(!wet&&ship.aboard){if(!g)g={x:w.x,z:w.y};go=true;crew=/anchor/i}}
   let soft=false;const R=!Play.cave&&Play.rule&&Play.ruleState(),q0=Play.rule?.pulse,k0=Play.rule?.meter,near=R&&R.havens.slice().sort((a,b)=>Play.far(a.x,a.z)-Play.far(b.x,b.z))[0];
   if(R&&k0){if(['run','loud'].includes(k0.up)&&R.m>.55)hold=1;if(R.m<.15)hold=0;if(['run','loud'].includes(k0.up)&&hold)soft=true;if(['away','dark'].includes(k0.up)&&R.m>.6)hold=2;if(hold===2&&near){g=near;go=Play.far(near.x,near.z)>5;if(R.m<.12)hold=0}if(['still'].includes(k0.up)&&R.m>.7&&!go){go=true;g={x:m.x+30*Math.sin(t*.1),z:m.z+30*Math.cos(t*.1)}}if(false){const w1=Play.land().sites.map(q=>({x:Play.land().x+q.x,z:Play.land().y+q.z})).sort((a,b)=>Play.far(a.x,a.z)-Play.far(b.x,b.z))[0];g=w1}}else hold=0;
   if(R&&q0&&R.pulse?.t>-(q0.warn||2.6)&&R.pulse.t<=(q0.len||1.4)){if(q0.safe==='haven'&&near){g=near;go=Play.far(near.x,near.z)>5}if(q0.safe==='still')go=false;if(q0.safe==='move'&&!go){go=true;g={x:m.x+40*Math.sin(t*.05),z:m.z+40*Math.cos(t*.05)}}if(q0.safe==='jump'&&R.pulse.t>-.3&&R.pulse.t<0)jump()}
   if(foe&&foe.wind>.35&&Play.far(foe.x,foe.z)<26&&(foe.ways?.[foe.phase||0]||foe.ai)==='slam'){g={x:m.x*2-foe.x+.1,z:m.z*2-foe.z};go=true}
   if(g&&go){let a=Math.atan2(g.x-m.x,-(g.z-m.z));
    if(!Play.cave&&Play.far(g.x,g.z)>60&&!Play.cave){if(!look||t-look.t>60||look.g!==g.x){const way=Play.land()?Play.way(Play.land(),{x:m.x,z:m.z},{x:g.x,z:g.z}):[g];look={t,g:g.x,way}}const h=look.way[0]||g;if(look.way.length>1&&Play.far(h.x,h.z)<22)look.way.shift();a=Math.atan2(h.x-m.x,-(h.z-m.z))}
    if(Play.cave){// find the way through the maze
     const C=13,at=(x,z)=>[Math.round(x/C),Math.round(z/C)],[i0,j0]=at(m.x,m.z),[i1,j1]=at(g.x,g.z),q=[[i0,j0]],from={[i0+','+j0]:null};let hit;for(let n=0;n<q.length;n++){const [i,j]=q[n];if(i===i1&&j===j1){hit=q[n];break}for(const [a1,b1] of [[1,0],[-1,0],[0,1],[0,-1]]){const k=(i+a1)+','+(j+b1);if(!(k in from)&&!Play.cave.solid((i+a1)*C,(j+b1)*C)){from[k]=[i,j];q.push([i+a1,j+b1])}}}
     if(hit){let c=hit,prev=hit;while(from[c+'']&&!(from[c+''][0]===i0&&from[c+''][1]===j0)){c=from[c+'']}if(!(c[0]===i0&&c[1]===j0)&&!(hit[0]===i0&&hit[1]===j0)){const tx=c[0]*C,tz=c[1]*C;a=Math.atan2(tx-m.x,-(tz-m.z));if(Math.hypot(m.x-i0*C,m.z-j0*C)>4&&Math.abs(tx-m.x)>3&&Math.abs(tz-m.z)>3)a=Math.atan2(i0*C-m.x,-(j0*C-m.z))}}
    }
    if(Play.ship?.deck||Play.ship?.trip)stuck=side=0;else if(t%20===0){if(Math.hypot(m.x-lx,m.z-lz)<6)stuck++;else stuck=Math.max(0,stuck-1);lx=m.x;lz=m.z;side=stuck>1?(Math.random()<.5?1:-1)*(1+Math.random()):0}
    const flip=(Play.ship?.trip?.walked?Play.ship.trip.flip:Play.rule?.flip&&!Play.cave&&!Play.ship?.aboard)?-1:1;const lean=!Play.cave&&t-since>900&&t%500<90;if(lean)side=0;/* now and then push straight at the wall, as a person does: the captain climbs over */if(!Play.cave&&!lean&&!Play.ship?.deck&&!Play.ship?.trip){const free=e=>!vista.blocked(m.x+Math.sin(e)*3,m.z-Math.cos(e)*3)&&!vista.blocked(m.x+Math.sin(e)*7,m.z-Math.cos(e)*7);if(t%160===0&&stuck>2)hand=-hand;for(const k of [0,.35,.7,1.05,1.4,1.75,2.1,2.5])if(free(a+k*hand)){a+=k*hand;break}}yaw=a+side;priorInput=null;dx=0;dy=-(soft?.5:1)*flip}
   else{dx=dy=0}
   last=now;step(.05,now);Play.tick(.05,now);
   if(!Play.land()&&T?.def?.do==='sink'){Play.sea.fire();if(t%200===0)Play.save.hull=Play.hullMax()}
   if(Play.near&&!Play.busy()&&!/Harbour|Climb aboard|Drop anchor|the wheel|below deck|lookout/.test(Play.near.label)&&(!s?.bot||s.bot()&&Play.far(s.bot().x,s.bot().z)<8)&&(!/^Talk/.test(Play.near.label)||d==='talk'))Play.act();
   if(crew&&Play.near&&!Play.busy()&&crew.test(Play.near.label))Play.act();
   if(t%2000===0){dx=dy=0;await new Promise(r=>setTimeout0(r,0))}
  }
  dx=dy=0;window.now0=now;window.setTimeout=window.setTimeout0;const ok=Play.done(w.name);if(!ok){Play.leaveCave()}Play.hurt=Play.hurt0;$('say').hidden=true;Play.talking=false;Play.ui.next(true);document.body.classList.remove('talking');
  return {ok,why,min:(t*.05/60).toFixed(1),hits,falls:Play.save.falls,name:w.name,steps:Object.entries(steps).map(([k,v])=>k+' '+Math.round(v)).join(', ')}
 },id);
 if(!r.ok)bad++;console.log((r.ok?'ok   ':'FAIL ')+id+' '+r.name+' · '+r.min+' min · hurt '+r.hits+' · ashore '+r.falls+' '+(r.why||'')+(process.env.V?' | '+r.steps:''))
}
for(const e of errors){console.log('ERROR',e);bad++}
await b.close();process.exit(bad?1:0)
})();
