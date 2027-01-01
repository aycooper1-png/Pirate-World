// Real touch short hold vs ordinary/charged cuts, both orientations.
// CHROME=/path/to/chromium PW_URL=http://127.0.0.1:8765/ node sword-timing-browser.cjs
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
 const p=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));await require('./nodraw.cjs')(p);await p.addInitScript(()=>{window.requestAnimationFrame=()=>0});
 await p.goto((process.env.PW_URL||'http://127.0.0.1:8765/')+'?test&look='+look,{timeout:90000});
 await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista,{},{polling:100,timeout:90000});
 await p.evaluate(()=>{
  const P=Play,b=P.isle('Petalwind');P.fade=m=>m();P.tale.leave();P.tale.land=()=>{};P.ashore(b);P.testing.take(null);P.ui.close();P.panel=P.talking=false;P.ship.aboard=false;
  document.querySelectorAll('dialog[open]').forEach(d=>d.close());$('tip').hidden=true;
  const shore=P.shore(b);let spot=null;
  for(let r=10;r<200&&!spot;r+=4)for(let i=0;i<32&&!spot;i++){
   const x=shore.x+Math.sin(i*Math.PI/16)*r,z=shore.y+Math.cos(i*Math.PI/16)*r;
   if(islandAt(x,z)!==b||islandAt(x,z+7)!==b)continue;P.put(x,z);vista.landAt(player);
   if(vista.free(x,z)&&vista.free(x,z+6))spot={x,z};
  }
  if(!spot)throw Error('No clear test fixture');
  let ct=20000;window.swordFrames=n=>{for(let i=0;i<n;i++){P.safe=999;ct+=16.67;step(1/60,ct);P.tick(1/60,ct)}};
  const sounds=[];const sound=P.sound;P.sound=(s,...args)=>{sounds.push(s);return sound(s,...args)};
  const contacts=[],wound=P.cutlassWound;P.cutlassWound=(f,i,e,w)=>{const d=P.far(f.x,f.z),ok=wound(f,i,e,w);if(ok)contacts.push({i,d,time:P.time});return ok};
  window.swordState=()=>({time:P.time,pose:P.cutlassPose(),hits:contacts.slice(),swings:sounds.filter(s=>s==='swing').length});
  window.swordSetup=id=>{
   P.foes=[];P.shots=[];P.cutlassCancel();P.wait=0;P.save.weapons=['twins','greatblade','cutlass'];P.save.weapon=id;P.cutlassBalance=100;P.put(spot.x,spot.z);P.focus.release();
   dir=Math.PI/2;yaw=Math.PI;pitch=.2;eyes=false;P.spawn('duelist',spot.x,spot.z+5.2,{hp:40,t:20,state:'rest',rot:Math.PI,born:1});
   swordFrames(2);sounds.length=contacts.length=0;
   const w=P.weaponProfile(id);return Math.ceil(((Math.min(.165,w.seconds[0]*w.impact[0]-.012)+w.heavyAt)/2)/.01667)
  }
 });
 const cd=await p.context().newCDPSession(p);
 for(const weapon of ['cutlass','twins','greatblade']){
  const frames=await p.evaluate(id=>swordSetup(id),weapon),r=await p.locator('#hit').boundingBox();assert(r);
  const pt={x:r.x+r.width/2,y:r.y+r.height/2,id:1};
  await cd.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[pt]});
  const start=await p.evaluate(()=>swordState());assert.equal(start.pose?.index,0);
  await p.evaluate(n=>swordFrames(n),frames);
  assert.equal((await p.evaluate(()=>swordState())).hits.length,0);
  await cd.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  const release=await p.evaluate(()=>swordState());assert.equal(release.pose?.index,0);assert(release.pose.phase>0);
  await p.evaluate(()=>swordFrames(80));const end=await p.evaluate(()=>swordState());
  assert.equal(end.hits.length,1);assert.equal(end.swings,1);
  const delta=end.hits[0].time-release.time;assert(delta<({twins:.065,cutlass:.085,greatblade:.25}[weapon]));
  console.log(JSON.stringify({look,width,height,weapon,phase:release.pose.phase,releaseToHit:delta,swings:end.swings}));
 }
 await cd.detach();assert.deepEqual(errors,[]);await p.close();
}}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
