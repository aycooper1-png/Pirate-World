// Staged real Moondrop tale from the well entrance (not a natural voyage).
// Actual find tick, boss spawn, fatal hurt, persisted reload, and completion.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const key='pirate-next.play.v1',url=process.env.PW_URL||'http://127.0.0.1:8918/';
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{
for(const [look,width,height] of [['painted',844,390],['real',390,844]].filter(f=>!process.env.LOOK||f[0]===process.env.LOOK)){
 const ctx=await b.newContext({viewport:{width,height},isMobile:true,hasTouch:true}),p=await ctx.newPage(),errors=[];
 p.on('pageerror',e=>errors.push(e.message));await p.addInitScript(()=>{requestAnimationFrame=()=>0;if(!sessionStorage.pw147){sessionStorage.pw147='1';localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Rin',side:'adventure',chapter:99,coins:100,flags:{over:1,spared:1},shown:{stray:1,guard:1,wakes:1},reached:{Moondrop:1},tales:{Moondrop:{i:2,flags:{arrived:1}}}}))}});
 const ready=async()=>{await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista,{},{timeout:120000,polling:50});await p.evaluate(()=>{window.ct=20000;window.F=(n=1)=>{for(let i=0;i<n;i++){ct+=33.4;frame(ct)}};Play.ui.close();document.querySelectorAll('dialog[open]').forEach(d=>d.close());Play.panel=Play.talking=false})};
 await p.goto(url+'?voyage=adventure&look='+look,{waitUntil:'commit',timeout:120000});await ready();
 const collected=await p.evaluate(()=>{
  const P=Play,w=P.isle('Moondrop');P.tale.leave();P.save.tales.Moondrop={i:2,flags:{arrived:1}};P.save.last=w.name;P.save.reached[w.name]=1;P.ashore(w);P.tale.land(w);const c=P.tale.now;if(c.def.do!=='below')throw Error('wrong step');const q=P.at(c.def.at,w);P.put(q.x,q.z);vista.landAt(player);P.fade=m=>m();c.step.tick(.02);if(P.near?.label!=='Jump in')throw Error('missing Jump in '+JSON.stringify(P.near));P.near.fn();
  const start={...P.save.caveStep};let n=0;
  while(c.def.do==='find'&&n<10){const at=c.step.bot();P.put(at.x,at.z);c.step.tick(.02);n++}
  if(c.def.do!=='fight')throw Error('find did not finish '+c.def.do);
  // Bats are not part of the boss trial; remove only this staged prior encounter.
  P.clearFoes('step');P.save.stray={v:1,id:'copperflash',rank:3,uses:24,site:null,lostId:null};P.save.flags.spared=1;P.keep();
  return {start,record:P.save.caveStep,outer:P.save.tales.Moondrop.i,collections:n,goal:c.def.at,inside:P.cave.name,pos:P.save.pos}
 });
 console.log(look,'collected',JSON.stringify(collected));assert.equal(collected.start.step,0);assert.equal(collected.record.step,1);assert.equal(collected.outer,2);assert.equal(collected.collections,4);
 // Normal close mid-cave, then ordinary frame land/restore. No re-seeding or save mutation.
 await p.reload({waitUntil:'commit',timeout:120000});await ready();
 const loaded=await p.evaluate(()=>{const P=Play;F(3);const c=P.tale.now,g=P.cave&&P.caveSpot(c.def.at);return {cave:P.cave?.name,step:c?.def?.do,record:P.save.caveStep,p:P.me(),dist:g&&P.far(g.x,g.z),solid:P.cave?.solid(P.cave.x,P.cave.z),foes:P.foes.length,coins:P.save.coins}});
 console.log(look,'reload',JSON.stringify(loaded));assert.equal(loaded.step,'fight');assert.equal(loaded.record.step,1);assert(loaded.cave&&loaded.dist>=26&&!loaded.solid);assert.equal(loaded.foes,0);
 const fatal=await p.evaluate(()=>{const P=Play,c=P.tale.now,g=P.caveSpot(c.def.at);P.put(g.x,g.z);c.step.tick(.02);P.tale.current=c;const spawned=P.foes.filter(f=>f.group==='step').map(f=>({name:f.name,hp:f.hp}));P.safe=0;P.save.hp=1;P.hurt(100,'QC fatal cave blow',{air:1});return {spawned,falling:P.falling,falls:P.save.falls,coins:P.save.coins,record:P.save.caveStep,power:P.save.stray,pos:P.save.pos}});
 console.log(look,'fatal',JSON.stringify(fatal));assert(fatal.falling&&fatal.spawned.length);assert.equal(fatal.falls,1);assert.equal(fatal.coins,85);assert.equal(fatal.record.step,1);assert.equal(fatal.power.id,null);assert.equal(fatal.power.lostId,'copperflash');
 if(look==='painted'){
  await p.waitForTimeout(700);
  const mid=await p.evaluate(()=>{const P=Play,c=P.tale.now,g=P.caveSpot(c.def.at);return {inside:P.cave.name,step:c.def.do,dist:P.far(g.x,g.z),solid:P.cave.solid(P.cave.x,P.cave.z),foes:P.foes.length,falls:P.save.falls}});
  console.log(look,'after fade',JSON.stringify(mid));assert.equal(mid.step,'fight');assert(mid.dist>=26&&!mid.solid&&mid.foes===0&&mid.falls===1);
 }
 // Real portrait closes during the fade, Painted after it. Both must resume the same boss.
 await p.reload({waitUntil:'commit',timeout:120000});await ready();
 const after=await p.evaluate(()=>{const P=Play;F(3);const c=P.tale.now,g=P.caveSpot(c.def.at);return {inside:P.cave.name,step:c.def.do,dist:P.far(g.x,g.z),solid:P.cave.solid(P.cave.x,P.cave.z),foes:P.foes.length,falls:P.save.falls,coins:P.save.coins,power:P.save.stray,record:P.save.caveStep}});
 console.log(look,'after defeat reload',JSON.stringify(after));assert.equal(after.step,'fight');assert(after.dist>=26&&!after.solid&&after.foes===0);assert.equal(after.falls,1);assert.equal(after.coins,85);assert.equal(after.power.lostId,'copperflash');assert.equal(after.record.step,1);
 const advance=await p.evaluate(()=>{const P=Play,c=P.tale.now,g=P.caveSpot(c.def.at);P.put(g.x,g.z);c.step.tick(.02);P.clearFoes('step');c.step.tick(.02);return {step:c.def.do,record:P.save.caveStep,outer:P.save.tales.Moondrop.i}});assert.equal(advance.step,'answer');assert.equal(advance.record.step,2);
 console.log('PASS',look,'same cave restored and prior steps retained',JSON.stringify(advance));assert.deepEqual(errors,[]);await ctx.close()
}
}finally{await b.close()}})().catch(e=>{console.error(e);process.exit(1)})
