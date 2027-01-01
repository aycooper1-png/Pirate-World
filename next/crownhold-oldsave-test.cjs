const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
  for(const [look,width,height] of [['painted',844,390],['real',390,844]].filter(v=>!process.env.LOOK||v[0]===process.env.LOOK)){
   for(const level of ['deck','hold','command']){
    const p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true});
    await p.addInitScript(()=>{window.requestAnimationFrame=()=>0});
    const address='http://localhost:'+(process.env.PORT||8765)+'/?voyage=adventure&look='+look;
    const loaded=()=>p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&!!vista&&!!Play.fleet,{},{timeout:120000,polling:50});
    await p.goto(address,{waitUntil:"commit",timeout:90000});await loaded();
    const fixture=await p.evaluate(level=>{
     document.querySelectorAll('dialog[open]').forEach(d=>d.close()); Play.panel=Play.talking=false; $('tip').hidden=true; Play.tale.leave(); Play.tale.land=()=>{};
     const w=Play.isle('Petalwind'); Play.put(w.x,w.y+w.h*1.25+2200); Play.ship.sync(); const m=Play.me();
     const plan=level==='hold'?pirateFleetLayout.visitorHold('crownhold'):level==='command'?pirateFleetLayout.visitorCommand('crownhold'):pirateFleetLayout.visitPlan('crownhold');
     // Old unversioned coordinates are also WALKABLE on the new geometry:
     // merely rejecting obviously bad positions does not prove migration.
     const old=level==='deck'?{x:31.5,z:49}:level==='hold'?{x:15,z:9}:{x:12.5,z:14.5};
     if(pirateFleetLayout.deckBlocked(plan,old.x,old.z))throw Error('test coordinate must be walkable');
     Play.save.fleetVisit={kind:'crownhold',id:'old-crown',from:{x:m.x,y:m.z},course:0,spoken:true,...old,level};
     Play.save.flags.crownholdOrder=1;Play.keep();
     return {old,exit:plan.exit};
    },level);
    await p.reload({waitUntil:"commit",timeout:90000});await loaded();
    await p.evaluate(()=>{
     document.querySelectorAll('dialog[open]').forEach(d=>d.close()); Play.panel=Play.talking=false; $('tip').hidden=true; Play.tale.leave(); Play.tale.land=()=>{};let ct=20000;
     for(let i=0;i<6;i++){step(1/30,ct+=33.34);Play.tick(1/30,ct)}
    });
    const out=await p.evaluate(()=>({flag:Play.cave?.plan?.flag,level:Play.fleet.active?.level,point:Play.me(),layout:Play.cave?.plan?.layoutVersion,spoken:Play.fleet.active?.spoken,order:Play.save.flags.crownholdOrder}));
    assert.equal(out.flag,'crownhold');assert.equal(out.level,'deck');assert.equal(out.layout,1);assert.equal(out.spoken,true);assert.equal(out.order,1);assert(await p.evaluate(()=>{const c=Play.cave;return !!c.interior.stateAt('deck',c.x,c.z)&&c.y===0&&c.interior.walk(c,1,0).x>c.x+.5}),'stands free on her deck '+JSON.stringify({out,fixture}));
    assert(Math.hypot(out.point.x-fixture.old.x,out.point.z-fixture.old.z)>1);
    console.log('PASS',look,level,'old unversioned valid-coordinate save migrated to safe exit',JSON.stringify(out));await p.close();
   }
  }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
