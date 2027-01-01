// Migration of both legacy layouts: even a valid old deck location migrates;
// old coordinates can be isolated by new fixtures, so all legacy visits land safely.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{
for(const [look,width,height] of [['painted',844,390],['real',390,844]].filter(v=>!process.env.LOOK||v[0]===process.env.LOOK))for(const id of (process.env.IDS||'hearthbell,bluecant').split(',')){
 const p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true}),errors=[];p.on('pageerror',e=>errors.push(e.message));await require('./nodraw.cjs')(p);
 await p.addInitScript(()=>{window.requestAnimationFrame=()=>0});
 const address='http://localhost:'+(process.env.PORT||8765)+'/?voyage=adventure&look='+look;
 const loaded=()=>p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&!!vista&&!!Play.fleet,{},{timeout:90000,polling:100});
 await p.goto(address,{waitUntil:'commit',timeout:90000});await loaded();
 for(const legacy of [{level:'deck',valid:true},{level:'deck',valid:false,layoutVersion:1},{level:'hold',valid:true},{level:'hold',valid:false,layoutVersion:2},{level:'deck',valid:true,pocket:true,layoutVersion:2},{level:'hold',valid:true,oldHold:true,layoutVersion:2}].filter(v=>!process.env.ONLY_OLD_HOLD||v.oldHold)){
  const fixture=await p.evaluate(({id,legacy})=>{
   const P=Play,I=pirateVisitorInteriors.visitorInterior(id);document.querySelectorAll('dialog[open]').forEach(d=>d.close());P.panel=P.talking=false;$('tip').hidden=true;P.tale.leave();P.tale.land=()=>{};
   if(P.cave)P.leaveCave();P.fleet.active=null;
   const w=P.isle('Petalwind');P.put(w.x,w.y+w.h*1.25+2200);P.ship.sync();const m=P.me(),landing=I.deckLanding();
   let q=null;if(legacy.oldHold){const [x,z]=id==='hearthbell'?[10.2,18]:[9.6,14.4];if(pirateFleetLayout.deckBlocked(pirateFleetLayout.visitorHold(id),x,z))throw Error('original old hold coordinate invalid');q={x,z}}else if(legacy.pocket){const [x,z]=id==='bluecant'?[18,7]:[34.5,13.5];q=I.stateAt('deck',x,z);if(!q||pirateFleetLayout.deckBlocked(pirateFleetLayout.visitPlan(id),x,z))throw Error('legacy pocket fixture no longer valid')}else if(legacy.valid){
     for(let x=I.outline.center-6;x<I.outline.center+6&&!q;x+=.25)for(let z=I.outline.stern+1;z<I.outline.bow-1&&!q;z+=.25){const k=I.stateAt(legacy.level,x,z);if(k&&Math.hypot(k.x-landing.x,k.z-landing.z)>3)q=k}
     if(!q)throw Error('no valid legacy fixture');
   }else q={x:9999,z:9999};
   P.save.coins=43;P.save.hull=4;P.save.fleetVisit={kind:id,id:'old-'+id,from:{x:m.x,y:m.z},course:0,spoken:true,x:q.x,z:q.z,level:legacy.level,...(legacy.layoutVersion?{layoutVersion:legacy.layoutVersion}:{})};
   P.keep();return {expected:landing,old:q};
  },{id,legacy});
  await p.reload({waitUntil:'commit',timeout:90000});await loaded();
  const out=await p.evaluate(()=>{const P=Play;document.querySelectorAll('dialog[open]').forEach(d=>d.close());P.panel=P.talking=false;$('tip').hidden=true;P.tale.leave();P.tale.land=()=>{};let ct=20000;for(let i=0;i<6;i++){step(1/30,ct+=33.34);P.tick(1/30,ct)}P.keep();return {flag:P.cave?.plan?.flag,level:P.cave?.level,layout:P.cave?.plan?.layoutVersion,spoken:P.fleet.active?.spoken,point:P.me(),free:!P.cave?.solid(P.cave.x,P.cave.z),version:P.save.fleetVisit?.layoutVersion,coins:P.save.coins,hull:P.save.hull}});
  assert(out.flag===id&&out.level==='deck'&&out.layout===3&&out.version===3&&out.spoken&&out.free&&out.coins===43&&out.hull===4&&Math.hypot(out.point.x-fixture.expected.x,out.point.z-fixture.expected.z)<.6,JSON.stringify({out,fixture,legacy}));console.log('PASS',look,id,legacy.level,legacy.oldHold?'original valid':legacy.pocket?'isolated valid':legacy.valid?'valid':'invalid',legacy.layoutVersion||'unversioned','-> safe deck, trade saved');
 }
 assert.deepEqual(errors,[]);await p.close();
}
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
