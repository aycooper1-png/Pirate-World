// How the opening fights feel, in numbers. A beginner who walks up and taps Strike, with human reactions. next/ on 8765. BOT=mash|some, LOOKS, RUNS.
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p=await b.newPage({viewport:{width:844,height:390}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.addInitScript(()=>{window.requestAnimationFrame=()=>0;localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Rin',coins:20,hp:5,hull:6}))});
await p.goto('http://localhost:8765/?look=painted');await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on);
const out=await p.evaluate(({RUNS,STRANDS})=>{const P=Play;P.fade=m=>m();P.tale.land=()=>{};P.tale.leave?.();P.setRule?.(null);P.wild.enabled=false;P.ui.note=()=>{};P.ui.title=()=>{};let T=3e4;
let seed=1;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
const w=P.isle('Petalwind');P.ashore(w);const at={x:player.x,y:player.y};
// open ground without anything in the way
let best=null;for(let r=0;r<400&&!best;r+=12)for(let a=0;a<6.28;a+=.4){const x=w.x+Math.sin(a)*r,z=w.y+Math.cos(a)*r;let ok=islandAt(x,z)===w;for(let k=0;k<8&&ok;k++)for(const q of [14,28,40]){const u=x+Math.sin(k*.785)*q,v=z+Math.cos(k*.785)*q;if(islandAt(u,v)!==w){ok=false;break}}if(ok){best={x,z};break}}
const fights={'Petalwind: 3 wasps':[['wasp',3,{}]],'Company: 3 cutters':[['cutter',3,{}]],'Brandt (Marine, first)':[['duelist',1,{boss:'B',name:'B',hp:8}]],'Pike + 2 cutters (Pirate, first)':[['duelist',1,{boss:'P',name:'P',hp:9}],['cutter',2,{}]],'2 dusthounds (wild)':[['dusthound',2,{}]],'boar':[['boar',1,{}]],'2 brutes':[['brute',2,{}]],'2 guards':[['guard',2,{}]]};
const res={};P.save.strands=STRANDS;
for(const bot of ['mash','some'])for(const [name,groups] of Object.entries(fights)){const R={win:0,time:0,lost:0,swings:0,hits:0,blocked:0,offReach:0,taps:0,dead:0};
 for(let run=0;run<RUNS;run++){P.foes=[];P.shots=[];P.cutlassCancel?.();P.falling=false;player.x=best.x;player.y=best.z;vista.landAt(player);P.save.hp=100;P.safe=0;P.push.x=P.push.z=0;P.cutlassBalance=100;P.dodge=null;let taken=0;
  let i0=0;for(const [k,n,o] of groups)for(let i=0;i<n;i++,i0++){const a=i0*2.1+run;P.spawn(k,player.x+Math.sin(a)*20,player.y+Math.cos(a)*20,{group:'step',stay:1,...o})}
  const hpOf=()=>P.foes.reduce((s,f)=>s+f.hp,0);let press=0,next=0,t=0,seen=new Map(),act=null,guardT=0;const wound=P.cutlassWound;P.cutlassWound=(f,...a)=>{const r=wound(f,...a);if(r)R.hits++;else R.blocked++;return r};
  for(;t<60&&P.foes.length;t+=1/60){const m=P.me();P.talking=P.panel=false;const f=P.foes.filter(f=>!f.hidden).sort((a,b)=>P.far(a.x,a.z)-P.far(b.x,b.z))[0];const d=f?P.far(f.x,f.z)-(f.size||1):99;
   yaw=f?Math.atan2(f.x-m.x,-(f.z-m.z)):0;priorInput=null;dx=0;dy=d>6?-1:0;
   if(bot==='some'){for(const e of P.foes){if(e.state==='wind'&&!seen.has(e.id+e.serial))seen.set(e.id,t);if(e.state!=='wind')seen.delete(e.id);const s=seen.get(e.id);if(s!=null&&e.state==='wind'&&!act&&t-s>.45&&P.far(e.x,e.z)<34&&!e.judged){e.judged=1;if(rnd()<.6)act={at:t}}if(e.state!=='wind')e.judged=0}
    if(act&&t>=act.at){act=null;if(!press&&P.cutlassGuardDown())guardT=t+.09}}
   if(guardT&&t>=guardT){guardT=0;P.cutlassGuardUp()}
   if(!guardT&&press&&t>=press){press=0;P.cutlassRelease()}else if(!guardT&&!press&&t>=next&&d<13&&f){R.taps++;const was=P.cutlassActive();if(P.cutlassPress())press=t+.09;next=t+.27+rnd()*.08}
   const a0=P.cutlassActive(),h0=P.save.hp;T+=1000/60;step(1/60,T);P.tick(1/60,T);if(!a0&&P.cutlassActive())R.swings++;if(P.save.hp<h0)taken+=h0-P.save.hp;P.save.hp=100}
  P.cutlassWound=wound;R.time+=t;R.lost+=taken;if(!P.foes.length)R.win++;else (window.LOG=window.LOG||[]).push(name+' run '+run+' me '+(player.x-best.x).toFixed(0)+','+(player.y-best.z).toFixed(0)+' '+JSON.stringify(P.foes.map(f=>[f.kind,f.state,+(f.x-player.x).toFixed(1),+(f.z-player.y).toFixed(1),+f.t.toFixed(1),+f.hp.toFixed(1),f.round,vista.solid(f.x,f.z,.8)]))+' h '+P.foes.map(f=>(P.ground(f.x,f.z)-P.ground(player.x,player.y)).toFixed(1))+' ang '+P.foes.map(f=>P.turn(P.attackAngle,Math.atan2(f.x-player.x,f.z-player.y)).toFixed(1))+' bal '+P.cutlassBalance.toFixed(0)+' act '+P.cutlassActive()+' guard '+P.cutlassGuard()+' wait '+P.wait+' busy '+P.busy()+' walled '+[.2,.4,.6,.8].map(k=>vista.walled(player.x+(P.foes[0].x-player.x)*k,player.y+(P.foes[0].z-player.y)*k,.2)?1:0).join('')+' solidme '+vista.solid(player.x,player.y,.5)+' line '+[.2,.4,.6,.8].map(k=>vista.solid(player.x+(P.foes[0].x-player.x)*k,player.y+(P.foes[0].z-player.y)*k,.2)?1:0).join(''));if(taken>=5)R.dead++}
 for(const k in R)if(!['win','dead'].includes(k))R[k]=+(R[k]/RUNS).toFixed(1);res[bot+' · '+name]=R}
res.LOG=window.LOG;return res},{RUNS:+(process.env.RUNS||6),STRANDS:+(process.env.STRANDS||0)});
if(process.env.V)console.log((out.LOG||[]).join('\n'));delete out.LOG;for(const [k,r] of Object.entries(out))console.log(k.padEnd(42),'won '+r.win,'would die '+r.dead,'| '+r.time+' s, hearts lost '+r.lost,'| taps '+r.taps+' hits '+r.hits+' blocked '+r.blocked);// What must hold: a beginner wins every opening fight, and at least every third tap lands.
const bad=Object.entries(out).filter(([k,r])=>r.win<(+(process.env.RUNS||6))||r.dead>1||r.hits+r.blocked<r.taps/3);console.log(bad.length?'FAIL '+bad.map(b=>b[0]).join(', '):'You can fight back');await b.close();process.exit(bad.length?1:0)})().catch(e=>{console.log('FAIL',e.message.slice(0,400));process.exit(1)});
