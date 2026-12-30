const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try {
  const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
  await p.addInitScript(()=>{window.requestAnimationFrame=()=>0});
  await p.goto('http://localhost:'+(process.env.PORT||34553)+'/?voyage=adventure&look=real',{timeout:90000});
  await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&!!vista&&!!Play.fleet,{},{timeout:60000});
  await p.evaluate(()=>{
   document.querySelectorAll('dialog[open]').forEach(d=>d.close()); Play.panel=Play.talking=false; $('tip').hidden=true;
   Play.tale.leave(); Play.tale.land=()=>{};
   const w=Play.isle('Petalwind'); Play.put(w.x,w.y+w.h*1.25+2200); Play.ship.sync();
   const m=Play.me();
   Play.save.fleetVisit={kind:'bluecant',id:'old-blue',from:{x:m.x,y:m.z},course:0,spoken:true,x:9999,z:9999,layoutVersion:1,level:'deck'};
   Play.keep();
  });
  await p.reload({timeout:90000});
  await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&!!vista&&!!Play.fleet,{},{timeout:60000});
  await p.evaluate(()=>{
   document.querySelectorAll('dialog[open]').forEach(d=>d.close()); Play.panel=Play.talking=false; $('tip').hidden=true;
   Play.tale.leave(); Play.tale.land=()=>{}; let ct=20000;
   for(let i=0;i<6;i++){step(1/30,ct+=33.34);Play.tick(1/30,ct)}
  });
  const out=await p.evaluate(()=>({flag:Play.cave?.plan?.flag,visitor:!!Play.cave?.plan?.visitor,level:Play.fleet.active?.level,point:Play.me(),layout:Play.cave?.plan?.layoutVersion}));
  assert.equal(out.flag,'bluecant'); assert.equal(out.visitor,true); assert.equal(out.level,'deck'); assert.equal(out.layout,2);
  assert(Math.abs(out.point.x-9999)>1 || Math.abs(out.point.z-9999)>1);
  console.log('PASS old-layout fallback',JSON.stringify(out));
 } finally { await b.close(); }
})().catch(e=>{console.error(e);process.exitCode=1});
