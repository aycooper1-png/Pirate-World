// Staged actual rendered game damage gate via real touchscreen Guard/Roll.
// CHROME=... PW_URL=http://127.0.0.1:8765/ node defense-timing-browser.cjs
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
 const p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true}),errors=[];p.on('pageerror',e=>errors.push(e.message));
 await require('./nodraw.cjs')(p);await p.addInitScript(()=>window.requestAnimationFrame=()=>0);
 await p.goto((process.env.PW_URL||'http://127.0.0.1:8765/')+'?test&look='+look,{timeout:90000});
 await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista,{},{polling:100,timeout:90000});
 await p.evaluate(()=>{
  const P=Play,b=P.isle('Petalwind');P.fade=m=>m();P.tale.leave();P.tale.land=()=>{};P.ashore(b);P.testing.take(null);P.ui.close();P.panel=P.talking=false;P.ship.aboard=false;
  document.querySelectorAll('dialog[open]').forEach(d=>d.close());$('tip').hidden=true;
  const shore=P.shore(b);let spot=null;
  for(let r=20;r<250&&!spot;r+=5)for(let i=0;i<32&&!spot;i++){
   const x=shore.x+Math.sin(i*Math.PI/16)*r,z=shore.y+Math.cos(i*Math.PI/16)*r;
   if(islandAt(x,z)!==b||islandAt(x,z+7)!==b)continue;
   P.put(x,z);vista.landAt(player);if(vista.free(x,z)&&vista.free(x,z+6))spot={x,z};
  }
  if(!spot)throw Error('No combat fixture');let ct=20000;
  window.F=n=>{for(let i=0;i<n;i++){P.safe=0;ct+=16.67;step(1/60,ct);P.tick(1/60,ct)}};
  window.setupDefense=()=>{
   P.clearFoes();P.shots=[];P.cutlassCancel();P.rollCancel();P.rollRest=0;P.wait=0;P.save.weapon='cutlass';P.save.hp=P.hearts();P.cutlassBalance=100;P.put(spot.x,spot.z);
   dir=Math.PI/2;yaw=Math.PI;pitch=.20;eyes=false;P.focus.release();
   window.a=P.spawn('duelist',spot.x,spot.z+5.2,{hp:40,t:20,state:'rest',rot:Math.PI,born:1});
   window.c=P.spawn('duelist',spot.x+.7,spot.z+6.2,{hp:40,t:20,state:'rest',rot:Math.PI,born:1});F(2);
  };setupDefense();
 });
 const cd=await p.context().newCDPSession(p),r=await p.locator('#roll').boundingBox(),pt={x:r.x+r.width/2,y:r.y+r.height/2,id:1};assert(r);
 await cd.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[pt]});await p.evaluate(()=>F(6));
 const guard=await p.evaluate(()=>{const P=Play,pre=P.cutlassBalance,hp=P.save.hp,m=P.me();P.safe=0;
  // Movement/formation can reposition either foe between press and contact.
  // Stage both sources inside the held shield arc at the damage instant.
  const heading=Math.PI/2-dir;a.x=m.x+Math.sin(heading)*5;a.z=m.z+Math.cos(heading)*5;c.x=m.x+Math.sin(heading+.15)*6;c.z=m.z+Math.cos(heading+.15)*6;
  const first=P.hurt(1,'staged first contact',{from:a}),second=P.hurt(1,'staged second contact',{from:c}),after=P.cutlassBalance;return {first,second,hp:P.save.hp===hp,paid:pre-after,openingA:a.open,openingB:c.open||0}});
 assert(!guard.first&&!guard.second&&guard.hp&&guard.paid===24&&guard.openingA>=.68&&guard.openingB<.68);
 await cd.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});assert(await p.evaluate(()=>!Play.dodge));
 await p.evaluate(()=>setupDefense());
 await p.touchscreen.tap(pt.x,pt.y);await p.evaluate(()=>F(7));
 const roll=await p.evaluate(()=>{const P=Play;P.safe=0;const m=P.me();a.x=m.x;a.z=m.z+5;c.x=m.x+.5;c.z=m.z+5;const pre=P.cutlassBalance,hp=P.save.hp,t=P.dodge?.t;
  const first=P.hurt(1,'staged first roll contact',{from:a}),second=P.hurt(1,'staged second roll contact',{from:c});return {first,second,t,hp:P.save.hp===hp,refund:P.cutlassBalance-pre,opening:a.open,perfect:P.dodge?.perfect}});
 console.log(JSON.stringify({look,width,height,guard,roll}));assert(!roll.first&&!roll.second&&roll.hp&&roll.refund===6&&roll.perfect&&roll.opening>=.84);
 assert.deepEqual(errors,[]);await cd.detach();await p.close();
}}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
