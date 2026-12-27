// Browser acceptance and real-pose pictures, to run on the review checkout.
// npm run build; python3 -m http.server 8765
// CHROME=/path/to/chromium SHOTS=board/shots node roll-test.cjs
const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{for(const look of ['painted','real'])for(const [layout,width,height] of [['wide',844,390],['tall',390,844]]){
  const p=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true});const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',e=>{if(e.type()==='error')errors.push(e.text())});
  await p.addInitScript(()=>{window.requestAnimationFrame=()=>0;localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Rin',hp:5}));localStorage.setItem('pirate-next.captain.v1',JSON.stringify({name:'Rin',face:0}))});
  await p.goto('http://localhost:8765/?look='+look);await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on);
  const setup=await p.evaluate(()=>{
   const P=Play,w=P.isle('Petalwind');P.ashore(w);P.talking=P.panel=false;P.safe=0;P.foes=[];P.shots=[];P.goal=null;P.ui.close();
   document.querySelectorAll('dialog[open]').forEach(d=>d.close());$('tip').hidden=true;
   // Use an actual unobstructed patch, including the path 16 units east.
   let found=null;for(let r=30;r<=240&&!found;r+=15)for(let i=0;i<36;i++){
    const x=w.x+Math.cos(i*Math.PI/18)*r,z=w.y+Math.sin(i*Math.PI/18)*r;
    if(Array.from({length:10},(_,j)=>[x+j*2,z]).every(([u,v])=>islandAt(u,v)===w&&vista.free(u,v)&&P.bodies().every(([a,b,k])=>Math.hypot(a-u,b-v)>k+2))){found={x,z};break}}
   if(!found)throw Error('no safe test patch');player.x=found.x;player.y=found.z;
   P.ship.aboard=false;P.ship.trip=null;P.rule=null;P.wait=0;P.swing=0;P.rollRest=0;P.dodge=null;yaw=0;pitch=.2;dir=0;eyes=false;dx=1;dy=0;priorInput=null;
   window.R0={...player};window.RT=20000;window.goRoll=(n=1)=>{for(let i=0;i<n;i++){RT+=20;P.talking=P.panel=false;P.rollAdvance(.02);P.time+=.02}vista(RT,P.land(),yaw,pitch,false)};
   vista(RT,w,yaw,pitch,false);P.ui.tick(.02);
   const g=canvas.getContext('webgl2');return !!vista&&!canvas.hidden&&!!g&&!g.isContextLost()&&g.drawingBufferWidth>100
  });
  assert(setup,look+' actual WebGL drawing');
  const button=p.locator('#roll'),hit=p.locator('#hit'),jump=p.locator('#jump');assert(await button.isVisible());
  const boxes=await Promise.all([button,hit,jump].map(l=>l.boundingBox()));
  const overlap=(a,b)=>a&&b&&Math.min(a.x+a.width,b.x+b.width)>Math.max(a.x,b.x)&&Math.min(a.y+a.height,b.y+b.height)>Math.max(a.y,b.y);
  assert(!overlap(boxes[0],boxes[1])&&!overlap(boxes[0],boxes[2]),'roll controls overlap');
  // Genuine touch activation, then deterministic advancement to capture frames.
  await button.tap();assert(await p.evaluate(()=>!!Play.dodge));
  if(process.env.SHOTS)fs.mkdirSync(process.env.SHOTS,{recursive:true});
  let old=0;for(const [i,f] of [0,3,6,9,12,15,19,21].entries()){
   await p.evaluate(n=>goRoll(n),f-old);old=f;
   if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/036-play-'+look+'-'+layout+'-'+(i+1)+'.jpg',quality:88,timeout:90000})
  }
  const result=await p.evaluate(()=>{
   goRoll(1);const d=Math.hypot(player.x-R0.x,player.y-R0.y),f=vista.facing(),a=Math.atan2(f.x,f.z);
   return {travel:d,heading:Math.abs(Play.turn(Math.PI/2,a)),active:!!Play.dodge,second:Play.rollStart(),visible:!!vista&&!canvas.hidden}
  });
  assert(result.travel>14&&result.travel<16.1,JSON.stringify(result));assert(result.heading<.1&&!result.active&&!result.second&&result.visible);
  assert.deepEqual(errors,[]);console.log(look,layout,result);await p.close()
 }}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
