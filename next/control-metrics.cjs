#!/usr/bin/env node
// 108 · reproducible input/control baseline. Serve next/ (port 8765),
// CHROME=/path/to/chromium node control-metrics.cjs
// Isolated browser context and temporary test save; no game or repository writes.
// All ms are simulated game time (20 ms resolution), NOT device/render latency.
// Use the same server, Chromium and viewport for before and after comparisons.
const {chromium}=require('playwright'), assert=require('node:assert/strict'), fs=require('node:fs');
const root=process.env.PW_URL||'http://localhost:8765/';
const layouts=[['painted',844,390],['painted',390,844],['real',844,390],['real',390,844]];
const norm=a=>Math.atan2(Math.sin(a),Math.cos(a));
const degrees=a=>Math.abs(norm(a))*180/Math.PI;
const overlap=(a,b)=>Math.min(a.x+a.width,b.x+b.width)>Math.max(a.x,b.x)&&Math.min(a.y+a.height,b.y+b.height)>Math.max(a.y,b.y);
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const results=[];
 try{for(const [look,width,height] of layouts){
  const page=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',e=>{if(e.type()==='error')errors.push(e.text())});
  await page.addInitScript(()=>{
   window.requestAnimationFrame=()=>0;
   localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Metrics',hp:5,reached:{Petalwind:1},tales:{Petalwind:{i:3,flags:{}}}}));
   localStorage.setItem('pirate-next.captain.v1',JSON.stringify({name:'Metrics',face:0}));
  });
  await page.goto(root+'?look='+look);await page.waitForFunction(()=>typeof Play!=='undefined'&&Play.on);
  const setup=await page.evaluate(()=>{
   const P=Play,w=P.isle('Petalwind');P.tale.leave();P.tale.land=()=>{};
   P.ashore(w);P.ui.close();P.panel=P.talking=false;P.foes=[];P.shots=[];P.goal=null;
   document.querySelectorAll('dialog[open]').forEach(d=>d.close());$('tip').hidden=true;
   P.ship.aboard=false;P.ship.trip=null;P.rule=null;
   // Locate a real, sufficiently large and clear patch for all twelve layouts.
   let spot=null;
   for(let r=30;r<=240&&!spot;r+=15)for(let k=0;k<36&&!spot;k++){
    const x=w.x+r*Math.cos(k*Math.PI/18),z=w.y+r*Math.sin(k*Math.PI/18);
    const points=[[x,z]];
    for(let i=0;i<16;i++)for(const d of [4,8,12,16])points.push([x+d*Math.cos(i*Math.PI/8),z+d*Math.sin(i*Math.PI/8)]);
    if(points.every(([u,v])=>islandAt(u,v)===w&&vista.free(u,v)&&P.bodies().every(([a,b,c])=>Math.hypot(a-u,b-v)>c+2)))spot={x,z};
   }
   if(!spot)throw Error('No clear 16m-radius fixture on Petalwind');
   const now={t:12000},events=[],sound=P.sound;
   P.sound=(name,...args)=>{events.push({name,t:now.t});return sound(name,...args)};
   const render=()=>{last=now.t;frame(now.t)};
   const advance=(n=1)=>{for(let i=0;i<n;i++){now.t+=20;step(.02,now.t);P.tick(.02,now.t)}};
   const reset=(a=-Math.PI/2)=>{
    stop();P.focus?.release();P.clearFoes();P.shots=[];P.goal=null;P.ui.close();P.talking=P.panel=false;
    P.safe=20;P.wait=P.swing=P.rollRest=P.slow=P.push.x=P.push.z=0;P.dodge=null;P.cutlassBalance=100;
    P.rule=null;P.ship.aboard=false;P.ship.trip=null;P.ship.deck=null;P.save.weapon='cutlass';
    player.x=spot.x;player.y=spot.z;dir=a;yaw=a+Math.PI/2;pitch=.215;eyes=false;hold=0;priorInput=null;
    events.length=0;render();events.length=0;
   };
   const snapshot=()=>({t:now.t,x:player.x,z:player.y,dir,yaw,pose:P.cutlassPose(),guard:!!P.cutlassGuard(),roll:!!P.dodge,jump:jumpHeight(),active:!!P.cutlassActive(),wait:P.wait,wallStop:!!P.wallStop,vault:!!P.vault,near:P.near?.label||null,events:events.slice()});
   const foe=(name,a,d)=>{const f=P.spawn('puppet',spot.x+Math.cos(a)*d,spot.z+Math.sin(a)*d,{born:2,hp:30,size:1,rot:0,state:'rest',t:100,open:0});f.metricName=name;return f};
   const targetLayout=(a,kind)=>{
    reset(a);
    const target=foe('target',kind==='lock'?a+Math.PI*.5:a,kind==='near'?4:6);
    const decoy=foe('decoy',kind==='near'?a+Math.PI/3:kind==='facing'?a+Math.PI:a,kind==='near'?8:kind==='facing'?5:3);
    if(kind==='lock')P.focus.lock=target;
    return {expected:'target',predicted:P.cutlassAim()?.metricName||null,targets:[target,decoy].map(f=>({name:f.metricName,x:f.x,z:f.z,hp:f.hp}))};
   };
   const walkSamples=n=>{const out=[];for(let i=0;i<n;i++){advance();out.push(snapshot())}return out};
   window.metrics={reset,advance,render,snapshot,targetLayout,walkSamples,spot,damage:()=>P.foes.map(f=>({name:f.metricName,damage:30-f.hp})),aim:()=>P.attackAngle,
    facing:()=>{const f=vista.facing();return Math.atan2(f.z,f.x)},camera:()=>vista.cameraProbe()};
   reset();
   const gl=canvas.getContext('webgl2');
   return {spot,webgl:!!gl&&!gl.isContextLost()&&gl.drawingBufferWidth>100,visible:!!vista&&!canvas.hidden};
  });
  assert(setup.webgl&&setup.visible,look+' real WebGL fixture');
  const invoke=(name,arg)=>page.evaluate(([n,a])=>metrics[n](a),[name,arg]);
  const read=()=>invoke('snapshot');
  const tap=async id=>{const b=await page.locator('#'+id).boundingBox();assert(b,id+' unavailable');await page.touchscreen.tap(b.x+b.width/2,b.y+b.height/2)};
  const client=await page.context().newCDPSession(page);
  const touch=(type,points=[])=>client.send('Input.dispatchTouchEvent',{type,touchPoints:points.map(([x,y])=>({x,y,id:0}))});
  const holdButton=async id=>{const b=await page.locator('#'+id).boundingBox();assert(b,id+' unavailable');await touch('touchStart',[[b.x+b.width/2,b.y+b.height/2]])};
  const stepUntil=async (event,n=140)=>{
   const start=await read();if(event(start))return 0;
   for(let i=1;i<=n;i++){await invoke('advance',1);if(event(await read()))return i*20}return null;
  };
  // A real finger press and release per request. Count actual started cuts,
  // not the input-handler return value (which can accept an unqueued press).
  await invoke('reset');await tap('hit');
  const reaction=await stepUntil(s=>!!s.pose);
  const recovery=await stepUntil(s=>!s.active&&!s.wait);
  const combos=[];
  for(const gap of [40,100,200,300,420]){
   await invoke('reset');await tap('hit');await invoke('advance',gap/20);await tap('hit');await invoke('advance',120);
   const s=await read(),started=s.events.filter(e=>e.name==='swing').length;
   combos.push({gapMs:gap,presses:2,started,lost:Math.max(0,2-started)});
  }
  await invoke('reset');await holdButton('roll');
  const guardMs=await stepUntil(s=>s.guard,40);await touch('touchEnd');const guardReleased=!(await read()).guard;
  await invoke('reset');await tap('roll');
  const rollMs=await stepUntil(s=>s.roll,30),rollRecoveryMs=await stepUntil(s=>!s.roll,80);
  const rollEnd=await read();
  await invoke('reset');await tap('jump');
  const jumpMs=await stepUntil(s=>s.jump>0,40),jumpRecoveryMs=await stepUntil(s=>s.jump===0,80);
  const targets=[];
  for(const a of [0,Math.PI/2,Math.PI,-Math.PI/2])for(const kind of ['near','facing','lock']){
   const info=await page.evaluate(([a,k])=>metrics.targetLayout(a,k),[a,kind]);
   await tap('hit');const angle=await invoke('aim');await invoke('advance',75);
   const chosen=info.targets.reduce((best,f)=>{
    const off=Math.abs(norm(Math.atan2(f.x-setup.spot.x,f.z-setup.spot.z)-angle));
    return !best||off<best.off?{name:f.name,off}:best
   },null);
   targets.push({heading:a,kind,...info,actualAim:chosen.name,damage:await invoke('damage'),wrong:chosen.name!==info.expected});
  }
  const movement=[];
  for(const [name,gx,gy] of [['forward',0,-1],['right',1,0],['back',0,1],['left',-1,0]]){
   await invoke('reset');const b=await page.locator('#pad').boundingBox();assert(b,'pad unavailable');
   const x=b.x+b.width/2,y=b.y+b.height/2,dist=Math.min(b.width,b.height)*.29;
   // gamePoint converts portrait screen offsets (sx,sy) to (sy,-sx).
   const sx=width<height?-gy:gx,sy=width<height?gx:gy;
   await touch('touchStart',[[x,y]]);await touch('touchMove',[[x+sx*dist,y+sy*dist]]);
   const samples=await invoke('walkSamples',12);await touch('touchEnd');
   const s=samples.at(-1),beforeRelease={x:s.x,z:s.z};await invoke('advance',15);const e=await read();await invoke('render');
   const heading=Math.atan2(s.z-setup.spot.z,s.x-setup.spot.x),desired=Math.atan2(gy,gx);
   const first=samples.findIndex(s=>Math.hypot(s.x-setup.spot.x,s.z-setup.spot.z)>.01);
   movement.push({name,firstMotionMs:first<0?null:(first+1)*20,travel:Math.hypot(s.x-setup.spot.x,s.z-setup.spot.z),
    directionErrorDeg:degrees(heading-desired),facingErrorDeg:degrees((await invoke('facing'))-desired),
    stoppedDrift:Math.hypot(e.x-beforeRelease.x,e.z-beforeRelease.z),wallStopMs:samples.filter(s=>s.wallStop).length*20,
    camera:await invoke('camera')});
   if(process.env.SHOTS){fs.mkdirSync(process.env.SHOTS,{recursive:true});await page.screenshot({path:process.env.SHOTS+'/'+look+'-'+width+'-'+name+'.jpg',quality:88,timeout:90000})}
  }
  await invoke('reset');
  const buttons=await page.evaluate(()=>[...document.querySelectorAll('button')].filter(b=>!b.hidden&&b.getClientRects().length&&getComputedStyle(b).visibility==='visible').map(b=>{const r=b.getBoundingClientRect();return {id:b.id||b.textContent.trim(),x:r.x,y:r.y,width:r.width,height:r.height}}).filter(b=>b.width>0&&b.height>0));
  const visibleButtonOverlaps=[];for(let i=0;i<buttons.length;i++)for(let j=i+1;j<buttons.length;j++)if(overlap(buttons[i],buttons[j]))visibleButtonOverlaps.push([buttons[i].id,buttons[j].id]);
  results.push({look,width,height,setup,sword:{reactionMs:reaction,recoveryMs:recovery,combos},guard:{reactionMs:guardMs,released:guardReleased},
   roll:{reactionMs:rollMs,recoveryMs:rollRecoveryMs,travel:Math.hypot(rollEnd.x-setup.spot.x,rollEnd.z-setup.spot.z)},
   jump:{reactionMs:jumpMs,recoveryMs:jumpRecoveryMs},targets,wrongTargetCount:targets.filter(t=>t.wrong).length,movement,visibleButtonOverlaps,pageErrors:errors,
   notMeasured:['device input-to-photon latency','wall/corner escape (open patch only)','climb/prompt flicker','camera occlusion (inspect matched pictures)']});
  await page.close();
 }}finally{await browser.close()}
 console.log(JSON.stringify(results,null,2));
 if(results.some(r=>r.pageErrors.length))process.exitCode=1;
})().catch(e=>{console.error(e.stack||e);process.exitCode=1});
