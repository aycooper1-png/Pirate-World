// Actual touchscreen input, manually stepped game clock and initial real HUD render, both phone layouts.
// CHROME=... PW_URL=http://127.0.0.1:8765/ node ground-movement-browser.cjs
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
 const p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true}),errors=[];p.on('pageerror',e=>errors.push(e.message));
 await require('./nodraw.cjs')(p);await p.addInitScript(()=>window.requestAnimationFrame=()=>0);
 await p.goto((process.env.PW_URL||'http://127.0.0.1:8765/')+'?test&look='+look,{timeout:90000});
 await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista,{},{polling:100,timeout:90000});
 await p.evaluate(()=>{
  const P=Play,b=P.isle('Petalwind');P.fade=m=>m();P.tale.leave();P.tale.land=()=>{};P.ashore(b);P.testing.take(null);P.ui.close();P.panel=P.talking=false;P.ship.aboard=false;P.clearFoes();
  document.querySelectorAll('dialog[open]').forEach(d=>d.close());$('tip').hidden=true;let spot=null;
  for(let r=50;r<260&&!spot;r+=8)for(let i=0;i<40&&!spot;i++){
   const x=b.x+Math.sin(i*Math.PI/20)*r,z=b.y+Math.cos(i*Math.PI/20)*r;
   if(islandAt(x,z)!==b)continue;P.put(x,z);vista.landAt(player);
   if(Array.from({length:19},(_,j)=>x+(j-9)*4).every(u=>islandAt(u,z)===b&&vista.free(u,z)))spot={x,z};
  }
  if(!spot)throw Error('No clear meadow fixture');
  P.put(spot.x,spot.z);yaw=0;hold=10;eyes=false;priorInput=null;
  let ct=20000;window.F=n=>{for(let i=0;i<n;i++){P.calm=0;ct+=16.67;step(1/60,ct);P.tick(1/60,ct)}return {x:player.x,z:player.y,speed:groundSpeed,jump:jumpTime}};F(2);frame(ct+=16.67);
 });
 const cd=await p.context().newCDPSession(p),r=await p.locator('#pad').boundingBox(),center={x:r.x+r.width/2,y:r.y+r.height/2,id:1};
 const east={...center,...(width>height?{x:center.x+r.width*.36}:{y:center.y+r.height*.36})},west={...center,...(width>height?{x:center.x-r.width*.36}:{y:center.y-r.height*.36})};
 const touch=(type,pt)=>cd.send('Input.dispatchTouchEvent',{type,touchPoints:pt?[pt]:[]});
 await touch('touchStart',center);await touch('touchMove',east);await p.waitForFunction(()=>dx>.8,{},{polling:50,timeout:5000});const first=await p.evaluate(()=>F(1)),settled=await p.evaluate(()=>F(24));
 assert(settled.x>first.x+3&&settled.speed>first.speed*1.35,JSON.stringify({first,settled}));
 await touch('touchMove',west);await p.waitForFunction(()=>dx<-.8,{},{polling:50,timeout:5000});const reverse=await p.evaluate(()=>F(1));assert(reverse.x<settled.x&&reverse.speed<settled.speed*.75,JSON.stringify({reverse,settled}));
 await touch('touchEnd');await p.waitForFunction(()=>!dx&&!dy,{},{polling:50,timeout:5000});const stop=await p.evaluate(()=>F(1)),still=await p.evaluate(()=>F(12));assert(Math.hypot(still.x-stop.x,still.z-stop.z)<.02);
 const j=await p.locator('#jump').boundingBox();const J=()=>p.touchscreen.tap(j.x+j.width/2,j.y+j.height/2);
 await J();assert((await p.evaluate(()=>F(1))).jump>0);
 await p.evaluate(()=>{while(jumpTime>.15)F(1)});await J();assert((await p.evaluate(()=>F(15))).jump>.3);
 assert((await p.evaluate(()=>F(60))).jump===0);
 console.log(JSON.stringify({look,width,height,first,settled,reverse,stopDrift:Math.hypot(still.x-stop.x,still.z-stop.z),jumpBuffer:true}));
 assert.deepEqual(errors,[]);await cd.detach();await p.close();
}}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
