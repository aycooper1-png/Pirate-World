// Actual rendered trial and HUD; run a served next/ with CHROME=/path/to/chromium.
// PW_URL=http://127.0.0.1:8765/ SHOTS=/tmp/formation node fight-formation-browser.cjs
const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
(async()=>{const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
 const page=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true}),errors=[];
 page.on('pageerror',e=>errors.push(e.message));await require('./nodraw.cjs')(page);await page.addInitScript(()=>window.requestAnimationFrame=()=>0);
 await page.goto((process.env.PW_URL||'http://127.0.0.1:8765/')+'?test&look='+look,{timeout:90000});
 await page.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista?.threatProjection);
 const fixture=await page.evaluate(()=>{
  const P=Play,b=P.isle('Petalwind');P.fade=m=>m();P.tale.leave();P.tale.land=()=>{};P.ashore(b);P.testing.take(null);P.ui.close();P.panel=P.talking=false;P.clearFoes();P.shots=[];P.goal=null;P.ship.aboard=false;P.focus.release();
  document.querySelectorAll('dialog[open]').forEach(d=>d.close());let ct=20000;
  const tick=()=>{ct+=33.4;P.safe=999;frame(ct)};
  tick();const origin={x:player.x,z:player.y};let meadow=null;
  for(let r=170;r<700&&!meadow;r+=12)for(let a=0;a<32&&!meadow;a++){
   const d=a*Math.PI/16,x=origin.x+r*Math.cos(d),z=origin.z+r*Math.sin(d);
   if(islandAt(x,z)!==b||!vista.free(x,z)||!b.sites.every(s=>Math.hypot(x-b.x-s.x,z-b.y-s.z)>90))continue;
   let clear=true;for(let i=0;i<16&&clear;i++)for(let n=3;n<=28;n+=3){const X=x+n*Math.cos(i*Math.PI/8),Z=z+n*Math.sin(i*Math.PI/8);if(islandAt(X,Z)!==b||vista.solid(X,Z,1.3)){clear=false;break}}
   if(clear)meadow={x,z};
  }
  if(!meadow)throw Error('No actual clear meadow fixture');
  P.put(meadow.x,meadow.z);yaw=0;dir=-Math.PI/2;pitch=.185;eyes=false;vista.landAt(player);for(let i=0;i<12;i++)tick();
  window.formationStudy={setup:early=>{
   P.clearFoes();P.save.strands=early?0:9;P.save.arc={...P.save.arc,ch:early?0:5};P.shots=[];P.put(meadow.x,meadow.z);P.focus.release();yaw=0;dir=-Math.PI/2;
   const pack=[];for(let i=0;i<5;i++){const a=Math.PI+(i-2)*.06,d=15+i*.4;pack.push(P.spawn('wrecker',meadow.x+Math.sin(a)*d,meadow.z-Math.cos(a)*d,{born:2,t:0,hp:99}))}
   window.pack=pack;return pack.map(f=>f.id)
  },sample:n=>{
   const out=[];
   for(let i=0;i<n;i++){
    const m=P.me(),before=pack.map(f=>({f,blade:f.bladeAt,visible:vista.threatProjection(f,yaw).visible,edge:f.edgeSince,last:f.edgeLast}));
    tick();
    const release=before.filter(q=>q.f.bladeAt!==q.blade&&Number.isFinite(q.f.bladeAt)).map(q=>({id:q.f.id,visible:q.visible,age:Number.isFinite(q.edge)?P.time-q.edge:null,last:Number.isFinite(q.last)?P.time-q.last:null}));
    out.push({front:pack.filter(f=>Math.abs(P.turn(yaw,Math.atan2(f.x-m.x,m.z-f.z)))<1.10).length,visible:pack.filter(f=>vista.threatProjection(f,yaw).visible).length,busy:pack.filter(f=>['wind','dash'].includes(f.state)).length,warning:[...document.querySelectorAll('.threat-warning:not([hidden])')].length,release})
   }
   return out
  }};return meadow
 });
 for(const early of [true,false]){
  await page.evaluate(early=>formationStudy.setup(early),early);const rows=[];
  for(let i=0;i<12;i++)rows.push(...await page.evaluate(()=>formationStudy.sample(30)));
  const settled=rows.slice(150),attacks=rows.flatMap(r=>r.release),front=settled.reduce((s,r)=>s+r.front,0)/(settled.length*5),visible=settled.reduce((s,r)=>s+r.visible,0)/(settled.length*5);
  const result={look,width,height,fixture,early,front,visible,busy:Math.max(...rows.map(r=>r.busy)),attacks,shownFrames:rows.filter(r=>r.warning>0).length};console.log(JSON.stringify(result));
  assert(result.busy<=(early?1:2));assert(front>.65);assert(attacks.length>1);
  // The simulation checks the previous rendered camera immediately before this frame.
  assert(attacks.every(a=>a.visible||a.age>=.24&&a.last<=.13),'offscreen release without recently painted edge mark');
  if(process.env.SHOTS){fs.mkdirSync(process.env.SHOTS,{recursive:true});await page.screenshot({path:process.env.SHOTS+'/'+look+'-'+(early?'early':'late')+'.png'})}
 }
 assert.deepEqual(errors,[]);await page.close();
}}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
