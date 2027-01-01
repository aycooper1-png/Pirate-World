// 186 diagnostic: exercise every visible button and gesture at 5,12,25 units
// against a scripted transverse runner in actual game logic. This stages
// movement and pointer events (not natural enemy AI nor physical iPhone).
// CHROME=... PW_URL=http://127.0.0.1:8766/ IDS=emberwake,rimeward node power-crossrun-browser.cjs
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{for(const [look,width,height] of [['painted',844,390],['real',390,844]].filter(r=>!process.env.LOOK||r[0]===process.env.LOOK)){
 const p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true}),errors=[];p.on('pageerror',e=>errors.push(e.message));
 await require('./nodraw.cjs')(p);await p.addInitScript(()=>{window.requestAnimationFrame=()=>0;Element.prototype.setPointerCapture=()=>0});
 await p.goto((process.env.PW_URL||'http://127.0.0.1:8766/')+'?test&look='+look,{waitUntil:'commit',timeout:90000});
 await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista,{},{timeout:120000,polling:100});
 const rows=await p.evaluate(({ids,speed})=>{
  const P=Play,isle=P.isle('Test Island'),s=isle.sites.find(s=>s.kind==='castle'),origin={x:isle.x+s.x,z:isle.y+s.z};
  P.fade=m=>m();P.tale.leave();P.tale.land=()=>{};P.ui.close();P.panel=P.talking=false;document.querySelectorAll('dialog[open]').forEach(d=>d.close());
  P.put(origin.x,origin.z+24);vista.landAt(player);let clearing;
  for(let dz=-100;dz<=100&&!clearing;dz+=10)for(let dx=-100;dx<=100&&!clearing;dx+=10){const x=origin.x+dx,z=origin.z+dz;let ok=true;
   for(let a=0;a<8&&ok;a++)for(let d=0;d<=44;d+=3){const X=x+Math.sin(a*Math.PI/4)*d,Z=z+Math.cos(a*Math.PI/4)*d;if(islandAt(X,Z)!==isle||vista.solid(X,Z,2)||P.wade?.(X,Z)){ok=false;break}}if(ok)clearing={x,z}}
  if(!clearing)throw Error('No broad dry test clearing');
  let ct=20000,runner=null,notes=[],contact=null;
  const health=f=>({hp:f.hp,slow:f.slowTill||0,held:f.heldTill||0,ice:f.iceTill||0,clay:f.clayTill||0,cough:f.coughTill||0,open:f.open||0});
  const F=n=>{for(let j=0;j<n;j++){
   ct+=33.34;
   // Only move before first actual contact. Once a power affects the foe,
   // its normal movement/knockback/hold behavior owns the body again.
   if(runner&&!contact){const f=runner.f;f.x+=runner.v/30;f.pathX=runner.v;f.pathZ=0;f.state='rest';f.t=30;f.born=1}
   step(1/30,ct);P.tick(1/30,ct);
   if(runner&&!contact){const h=health(runner.f),pre=runner.before;if(h.hp<pre.hp||h.slow>pre.slow||h.held>pre.held||h.ice>pre.ice||h.clay>pre.clay||h.cough>pre.cough)contact={at:ct,h,x:runner.f.x,z:runner.f.z}}
  }};
  const oldNote=P.ui.note;P.ui.note=(...a)=>{notes.push(a[0]);return oldNote(...a)};
  const out=[];
  for(const id of (ids?ids.split(','):Object.keys(P.strayKinds||{})))for(const d of [5,12,25])for(const slot of [0,1,2])for(const seconds of [.06,.7]){
   runner=null;contact=null;P.cutlassCancel?.();P.rollCancel?.();P.clearMotionRequest?.();P.focus.release();P.focus.lift();jumpTime=0;P.testing.take(id);P.foes=[];P.shots=[];P.air?.stop?.();P.put(clearing.x,clearing.z);yaw=0;pitch=.25;dir=-Math.PI/2;held.clear();P.safe=100;P.save.hp=P.hearts();F(38);P.cutlassBalance=100;P.near=null;notes=[];
   const el=$('copper-action'+(slot?'-'+(slot+1):''));if(!el||el.hidden){out.push({id,d,slot,seconds,skipped:'hidden'});continue}
   const start=P.me(),f=P.spawn('duelist',start.x-speed*.23,start.z-d,{hp:100,t:30,state:'rest',born:1});
   runner={f,v:speed,before:health(f)};F(7);
   // A held cast is released as the runner crosses the nominal centreline.
   // This retains measured path velocity and a real target selection, while
   // avoiding testing a different range just because a charge takes .7s.
   f.x=start.x-speed*seconds;f.z=start.z-d;f.wasX=f.x;f.wasZ=f.z;f.pathX=speed;
   const pre=health(f),use=P.save.stray?.uses||0;runner.before=pre;contact=null;
   let t=ct;const savedNow=performance.now.bind(performance);performance.now=()=>t;
   const ev=k=>{const e=new PointerEvent(k,{bubbles:true,cancelable:true,pointerId:5,pointerType:'touch',button:0});Object.defineProperty(e,'timeStamp',{value:t});el.dispatchEvent(e)};
   const r=P.cutlassBalance;
   try{ev('pointerdown');for(let k=0;k<Math.max(1,Math.round(seconds*30));k++){t+=33.34;F(1)}ev('pointerup')}finally{performance.now=savedNow}
   const release=ct,entryDistance=P.far(f.x,f.z);let minBalance=P.cutlassBalance;
   for(let k=0;k<90;k++){F(1);minBalance=Math.min(minBalance,P.cutlassBalance)}
   const after=health(f);out.push({id,d,slot,gesture:seconds>.4?'hold':'tap',entryDistance:+entryDistance.toFixed(2),cast:(P.save.stray?.uses||0)>use,spent:+(r-minBalance).toFixed(1),damage:+(pre.hp-after.hp).toFixed(2),contact:contact&&{ms:Math.round(contact.at-release),hp:contact.h.hp},notes:notes.slice(0,4)});
  }
  return out
 },{ids:process.env.IDS||'',speed:Number(process.env.SPEED||12)});
 for(const r of rows)console.log(JSON.stringify({look,...r}));
 const active=rows.filter(r=>!r.skipped);assert(active.length);assert(active.every(r=>Number.isFinite(r.damage)&&Number.isFinite(r.entryDistance)&&Number.isFinite(r.spent)));
 // No universal hit assertion: many actions are defensive/mobility/utility,
 // some short-range or deliberately dodgeable. Raw rows require per-action
 // review; an unclassified refused cast is not silently counted as success.
 console.log(JSON.stringify({look,active:active.length,casts:active.filter(r=>r.cast).length,contacts:active.filter(r=>r.contact).length,skipped:rows.length-active.length}));
 assert.deepEqual(errors,[]);await p.close();
}}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
