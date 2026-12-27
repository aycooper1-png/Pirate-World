// Run with next/ served on 8765. Sample an open approach near each landing.
// Use the actual steering, terrain, cold start and collision code, with no gear.
const {chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--enable-unsafe-swiftshader']});
 try{
  const p=await b.newPage({viewport:{width:844,height:390}});
  await p.addInitScript(()=>{window.requestAnimationFrame=()=>0;localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Rin'}))});
  await p.goto('http://localhost:8765/');
  // A successful jump must outlast the visual pulse. A miss still triggers it.
  const beats=await p.evaluate(()=>{
   const out=[];Play.bot=true;let now=10000;
   for(const w of worlds){
    const rule=Play.tales[w.name]?.rule;if(rule?.pulse?.safe!=='jump')continue;
    for(const leap of [false,true]){
     Play.tale.leave();Play.ui.close();Play.panel=Play.talking=false;Play.ashore(w);Play.tick(.05,now+=50);
     Play.talking=false;Play.setRule(rule,w.name);const beat=Play.ruleState().pulse;
     beat.t=-.24;Play.safe=0;Play.save.hp=5;jumpTime=0;if(leap)jump();
     for(let i=0;i<38;i++){step(.05,now+=50);Play.tick(.05,now)}
     out.push([w.name,leap,!!beat.hit,!!beat.go])
    }
   }
   return out
  });
  console.log(beats);
  if(beats.length<6||beats.some(([,leap,hit,ran])=>!ran||leap===hit))throw Error('Jump timing');
  await p.reload();
  const results=await p.evaluate(()=>{
   const out=[];Play.bot=true;let now=10000;
   for(const w of worlds){
    const rule=Play.tales[w.name]?.rule;if(!rule?.haven)continue;
    Play.tale.leave();Play.ui.close();Play.panel=Play.talking=false;
    Play.ashore(w);Play.tick(.05,now+=50);Play.setRule(rule,w.name);
    Play.talking=false;Play.tick(.05,now+=50);
    const q=rule.pulse,m=rule.meter;
    const limit=q?.safe==='haven'?q.warn||2.6:['away','dark'].includes(m?.up) ? .45*(m.rate||12):null;
    const shelters=Play.ruleState().havens.slice().sort((a,b)=>Play.far(a.x,a.z)-Play.far(b.x,b.z));
    const radius=Math.min(60,rule.haven.gap||62);
    let route;
    outer:for(const h of shelters)outerPath:for(let i=0;i<16;i++){
     const a=i*Math.PI/8,x=h.x-radius*Math.sin(a),z=h.z+radius*Math.cos(a);
     if(islandAt(x,z)!==w||shelters.some(s=>Math.hypot(x-s.x,z-s.z)<20))continue;
     for(let j=0;j<radius;j+=2)if(islandAt(x+j*Math.sin(a),z-j*Math.cos(a))!==w||vista.blocked(x+j*Math.sin(a),z-j*Math.cos(a)))continue outerPath;
     route={h,x,z,a};break outer
    }
    if(!route){out.push([w.name,limit,'no path']);continue}
    Play.talking=false;Play.put(route.x,route.z);Play.calm=10;Play.stride=0;Play.goal=route.h;
    yaw=route.a;priorInput=null;dy=rule.flip?1:-1;dx=0;
    let n=0;while(Play.far(route.h.x,route.h.z)>=13&&n<200){step(.05,now+=50);Play.tick(.05,now);n++}
    dy=0;step(.05,now+=50);
    out.push([w.name,limit,n/20,n===200?[route,Play.me(),Play.busy(),Play.land()?.name,Play.far(route.h.x,route.h.z)]:null])
   }
   return out
  });
  for(const [name,limit,time,info] of results){
   const ok=typeof time==='number'&&time<(limit??10);
   console.log(ok?'ok':'FAIL',name,time,limit??'untimed');
   if(!ok){console.log(info);process.exitCode=1}
  }
  if(results.length<36)throw Error('Missing shelter islands: '+results.length)
 }finally{await b.close()}
})();
