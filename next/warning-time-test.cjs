// 110 · Natural wind-up, actual draw-list cue, attack release and first damage.
// Serve next/ and run CHROME=/path/to/chromium node next/warning-time-test.cjs.
// No mesh heuristics or forced wind values. A miss is separately reported, not a damage-timing pass.
const {chromium}=require('playwright');
(async()=>{
 const exe=process.env.CHROME;if(!exe)throw Error('Set CHROME to Chromium executable');
 const browser=await chromium.launch({executablePath:exe,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 let bad=0,miss=0,drains=0;
 try{
 for(const look of ['painted','real'])for(const [layout,width,height] of [['wide',844,390],['tall',390,844]]){
  const p=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await require('./nodraw.cjs')(p);await p.addInitScript(()=>{window.requestAnimationFrame=()=>0});
  await p.goto((process.env.URL||'http://localhost:8765/')+'?test&look='+look,{timeout:90000});
  await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista,{},{timeout:60000});
  const rows=await p.evaluate(()=>{
   const P=Play;let ct=20000;
   P.fade=m=>m();P.ui.close();P.panel=false;P.talking=false;$('tip').hidden=true;
   // Fair offscreen attacks must have a real, painted HUD cue. Stepping only
   // the simulation now correctly withholds such a strike.
   const advance=()=>{ct+=20;frame(ct)};
   const part=P.parts.find(p=>p.draw?.toString().includes("f.wind>0&&ai!=='drain'"));
   if(!part)throw Error('Ordinary foe draw-list producer not found');
   const lane=f=>{const list=[];part.draw(list,P.time);return list.find(o=>o.id===f.id+'m'||o.id?.startsWith(f.id+'c')&&o.kind==='lane')};
   const island=P.isle('Test Island'),castle=island?.sites.find(s=>s.kind==='castle');
   if(!castle)throw Error('Test Island castle missing');
   const origin={x:island.x+castle.x,z:island.y+castle.z+24};
   P.put(origin.x,origin.z);vista.landAt(player);
   // Find one open straight line for every kind, including the gunner's longer range.
   let ground=null;
   for(let dz=-40;dz<=40&&!ground;dz+=8)for(let dx=-40;dx<=40&&!ground;dx+=8){
    const x=origin.x+dx,z=origin.z+dz;
    for(let a=0;a<Math.PI*2&&!ground;a+=Math.PI/4){
     let ok=true;for(let d=0;d<=35;d+=1){const X=x+Math.sin(a)*d,Z=z+Math.cos(a)*d;if(P.footAt?P.footAt(X,Z)!==island:islandAt(X,Z)!==island){ok=false;break}if(vista.solid(X,Z,1.3)){ok=false;break}}
     if(ok)ground={x,z,a}
    }
   }
   if(!ground)throw Error('No clear 35-unit test line');
   const out=[];
   for(const [kind,k] of Object.entries(P.foeKinds||{})){
    P.clearFoes();P.shots=[];P.cutlassCancel?.();P.rollCancel?.();P.air?.stop?.();P.put(ground.x,ground.z);P.push.x=P.push.z=0;held.clear();jumpTime=0;
    if(!P.keel?.testTier?.('listen',2))throw Error('Could not grant test Adept Sense');P.save.hp=P.hearts();P.safe=0;P.lastHit=-20;
    // Face away so shy foes actually approach. This is not a forced wind-up.
    yaw=-ground.a;for(let i=0;i<50;i++)advance();
    P.clearFoes();P.shots=[];P.safe=0;P.save.hp=P.hearts();if(!(P.senses?.(2)??true))throw Error('Adept warning sense not enabled');
    const m=P.me(),d=k.ai==='shoot'?Math.min(32,k.r*.7):k.ai==='drain'?5:Math.min(8,k.r*.78);
    const f=P.spawn(kind,m.x+Math.sin(ground.a)*d,m.z+Math.cos(ground.a)*d,{born:2,rot:ground.a+Math.PI,hp:80,t:0});
    if(!f)throw Error('Failed to spawn '+kind);
    const hp=P.save.hp,start=ct;
    let wind=null,warning=null,warningType=null,release=null,damage=null;
    for(let frames=0;frames<450;frames++){
     advance();const elapsed=ct-start;
     if(wind===null&&f.wind>0)wind=elapsed;
     const cue=lane(f);if(warning===null&&cue){warning=elapsed;warningType=cue.kind}
     if(release===null&&Number.isFinite(f.bladeAt)&&f.bladeAt*1000>=start)release=elapsed;
     if(damage===null&&P.save.hp<hp)damage=elapsed;
     if(damage!==null||release!==null&&elapsed-release>2600)break;
    }
    const drain=k.ai==='drain',attack=f.attack||k.ai;
    const status=drain?(wind!==null&&damage!==null&&wind<damage?'drain-state-only':'FAIL'):
      wind===null||warning===null||release===null||warning>release||damage!==null&&warning>=damage?'FAIL':
      damage===null?'no-contact':'ok';
    out.push({kind,attack,wind_ms:wind,warning_ms:warning,warningType,release_ms:release,damage_ms:damage,lead_ms:damage===null||warning===null?null:damage-warning,status})
   }
   return {out,ground};
  });
  console.log(look,layout,'ground',JSON.stringify(rows.ground));
  for(const r of rows.out){console.log(look,layout,JSON.stringify(r));if(r.status==='FAIL')bad++;if(r.status==='no-contact')miss++;if(r.status==='drain-state-only')drains++}
  if(errors.length){bad+=errors.length;console.log('FAIL page errors '+errors.join(' | '))}
  await p.close();
 }
 }finally{await browser.close()}
 console.log(JSON.stringify({timingOrSetupFailures:bad,noContact:miss,drainStateOnly:drains,completeDamageCoverage:bad===0&&miss===0}));
 process.exit(bad||miss?1:0)
})().catch(e=>{console.error('FAIL '+e.message);process.exit(1)});
