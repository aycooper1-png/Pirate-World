// Exercise WebGL, steering and camera controls with a deterministic simulation clock.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
 const p=await browser.newPage({viewport:{width:440,height:360},hasTouch:true});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
 await p.addInitScript(()=>{window.requestAnimationFrame=fn=>{window.next=fn}});
 await p.goto('http://127.0.0.1:'+(process.env.PORT||8765)+'/?roam');
 const advance=()=>p.evaluate(()=>{window.next(performance.now());return [!!vista,$('place').textContent]});
 assert.deepEqual(await advance(),[true,'Petalwind']);
 assert.deepEqual(await p.evaluate(()=>worlds.filter(b=>b.type!=='ridge'&&
  (islandAt(b.x,b.y)!==b||islandAt(b.x,landing(b))!==b)).map(b=>b.name)),[]);
 assert.equal(await p.evaluate(()=>$('voyages').options.length),130);
 await p.evaluate(()=>{
  const b=worlds[0];let land=b.y,sea=b.y+b.h*1.4;
  for(let i=0;i<25;i++){
   const mid=(land+sea)/2;
   if(islandAt(b.x,mid)===b)land=mid;else sea=mid
  }
  // Leave enough room to test camera hold and follow before boarding.
  player.x=b.x;player.y=land-215
 });
 assert.deepEqual(await advance(),[true,'Petalwind']);
 await p.evaluate(()=>{
  const box=pad.getBoundingClientRect();pad.setPointerCapture=()=>{};
  const send=(type,id,x,y)=>(id===1?pad:canvas).dispatchEvent(new PointerEvent(type,{pointerId:id,clientX:id===1?box.left+box.width/2:x,clientY:id===1?box.top+box.height/2+y-205:y,pointerType:'touch'}));
  const capture=canvas.setPointerCapture;canvas.setPointerCapture=()=>{};
  send('pointerdown',3,90,100);send('pointermove',3,130,240);
  if(pad.hidden||!yaw||pointer!==null)throw Error('Upper swipe spawned a stick');
  send('pointerdown',1,90,210);
  if(!drag||pad.hidden)throw Error('Camera-first multitouch failed');
  send('pointerup',3,130,240);send('pointerup',1,90,210);yaw=0;pitch=.185;hold=0;
  send('pointerdown',1,90,205);send('pointermove',1,90,285);step(.05,0);
  send('pointerdown',2,180,180);send('pointermove',2,280,190);
  if(!yaw||!dy||pad.hidden)throw Error('Multitouch input failed');
  const before=Number(yaw.toFixed(8));
  for(let i=0;i<22;i++)step(.05,50*i);
  if(Math.abs(yaw-before)>1e-6)throw Error('Camera moved while held');
  send('pointerup',2,280,190);
  for(let i=0;i<13;i++)step(.05,1100+50*i);
  if(yaw<=before||yaw>2)throw Error('Automatic pan failed '+JSON.stringify({before,yaw,heading,hold,dx,dy,drag}));
  for(let i=0;i<190&&islandAt(player.x,player.y);i++)step(.05,1750+i*50);
  send('pointerup',1,90,190);canvas.setPointerCapture=capture;
  if(pad.hidden||pointer!==null)throw Error('Fixed joystick lost')
 });
 // A walk into deep water now stops on shore. Use the gangway both ways.
 assert.deepEqual(await advance(),[true,'Petalwind']);
 const cross=async label=>{
  await p.evaluate(()=>{
   const s=Play.ship;
   if(!s.aboard)Object.assign(player,s.gangway);
   step(.05,12000)
  });
  assert.match(await p.textContent('#act'),label);
  await p.tap('#act');
  await p.evaluate(()=>{
   if(!Play.ship.trip)throw Error('Missing gangway crossing');
   for(let i=0;i<140&&Play.ship.trip;i++)step(.05,12100+i*50);
   if(Play.ship.trip)throw Error('Gangway crossing did not finish')
  })
 };
 await cross(/aboard/i);
 assert.deepEqual(await advance(),[true,'Open water']);
 await cross(/anchor/i);
 assert.deepEqual(await advance(),[true,'Petalwind']);
 await p.keyboard.press('v');assert.equal(await p.evaluate(()=>eyes),true);
 await p.mouse.move(160,170);await p.mouse.down();await p.mouse.move(230,170);
 assert.ok(await p.evaluate(()=>drag&&dx===0&&!pad.hidden));await p.mouse.up();
 await p.keyboard.press('m');await advance();
 const pos=await p.evaluate(()=>{const {u,v}=marks[0];return [u,v]});
 await p.mouse.click(...pos);assert.deepEqual(await advance(),[true,'Petalwind']);
 assert.ok(await p.evaluate(()=>!atlas));
 await p.evaluate(()=>{toggle();arrive(1000*11,1400*11)});
 assert.deepEqual(await advance(),[true,'Open water']);
 assert.ok(await p.isVisible('#sail'));
 // Test the stick over open water without obstacles or edge clamping.
 await p.evaluate(()=>{
  const box=pad.getBoundingClientRect(),x=box.left+box.width/2,y=box.top+box.height/2;
  const send=(type,u,v)=>pad.dispatchEvent(new PointerEvent(type,{pointerType:'touch',pointerId:11,clientX:x+u,clientY:y+v}));
  send('pointerdown',0,0);send('pointermove',4,2);
  if(dx||dy)throw Error('Resting thumb drift');
  send('pointermove',13,0);
  if(!(dx>0&&dx<.35))throw Error('Missing fine speed control');
  send('pointermove',245,0);
  if(dx<.99||Math.abs(x-baseX)>1)throw Error('Stick moved');
  for(let i=0;i<80;i++)step(.05,5000+i*50);
  if(Math.abs(yaw-Math.PI/2)>.01||Math.abs(dir)>.01)throw Error('Held sideways input turned continuously');
  send('pointermove',0,-60);step(.05,9100);
  if(Math.abs(dir)>.02)throw Error('Forward did not follow new camera bearing');
  send('pointermove',0,60);
  if(dy<.99)throw Error('Long swipe reversal failed');
  send('pointercancel',0,0);step(.05,9200);
  if(dx||dy||pad.hidden)throw Error('Cancelled touch kept steering');
  // The helm now continues straight with the stick released; furl or anchor to stop.
  const course=Play.ship.course,coast=Play.ship.speed;
  step(.05,9250);
  if(!(Play.ship.speed>0&&Math.abs(Play.ship.course-course)<.01&&coast>0))throw Error('Released wheel did not hold course');
  if(!Play.helm.toggleAnchor())throw Error('Anchor unavailable');
  for(let i=0;i<60;i++)step(.05,9300+i*50);
  if(walking||Play.ship.speed)throw Error('Anchored hull failed to stop');
  if(!Play.helm.toggleAnchor())throw Error('Anchor could not lift');
 });
 const speeds=await p.evaluate(()=>{
  function speed(trim){
   const range=$('sail-range');range.value=Math.round(trim*50);range.dispatchEvent(new Event('input',{bubbles:true}));
   // Allow sail to settle, measure the real position delta.
   for(let i=0;i<55;i++)step(.05,performance.now());
   const start={...player};step(.05,performance.now());
   if(islandAt(player.x,player.y))throw Error('Speed test left open water');
   return Math.hypot(start.x-player.x,start.y-player.y)/.05
  }
  const half=Play.helm.best*.45;
  const normal=speed(half),fast=speed(Play.helm.best),restored=speed(half);
  return {normal,fast,restored}
 });
 assert.ok(speeds.normal>0&&speeds.fast>speeds.normal&&speeds.restored<speeds.fast,JSON.stringify(speeds));
 assert.ok(await p.evaluate(()=>{
  const b=worlds.find(o=>o.biome==='marsh'&&o.sites.some(s=>s.kind==='town')),s=townView(b);
  const speed=u=>travelFactor(b,b.x+s.x+u,b.y+s.z,0,1);
  return speed(0)>speed(128)&&speed(128)>=.55
 }));
 const types=await p.evaluate(()=>[...new Set(worlds.map(b=>b.biome))]);
 for(const type of types){
  await p.evaluate(type=>{
   const b=worlds.find(o=>o.biome===type);
   toggle();arrive(b.x,landing(b));eyes=false;
   next(80000);next(180000);
   if(!vista||islandAt(player.x,player.y)!==b)throw Error(type)
  },type)
 }
 // Traverse a horror, haunted and creepy gradient in one uninterrupted scene.
 const crossing=await p.evaluate(()=>{
  const b=worlds.find(o=>o.name==='Tanglewood'),names=new Set();
  // Bend toward East Ward to avoid the southern tidal channel.
  for(let i=10;i>=-10;i--){
   const end=b.sites.find(s=>s.name===(i>0?'West Market':'East Ward'));
   player.x=b.x+end.x*Math.abs(i)/10;
   player.y=b.y+end.z*Math.abs(i)/10;
   if(islandAt(player.x,player.y)!==b)throw Error('Lost island during crossing');
   next(181000+(10-i)*100);
   names.add(vista.realm(b,player.x-b.x,player.y-b.y).name)
  }
  const labels=[],draw=c.fillText;
  c.fillText=function(...args){labels.push(args[0]);return draw.apply(this,args)};
  toggle();showLocal();next(184000);toggle();next(184100);
  c.fillText=draw;
  if(!labels.some(s=>s.includes('Here · Creepy')))throw Error('Local chart region missing');
  return [...names]
 });
 assert.deepEqual(crossing,['Horror','Haunted','Creepy']);
 assert.deepEqual(errors,[]);console.log('WebGL, walk, steer, sail trim, anchor, land, first person, mouse, camera hold, auto-pan, chart and',types.length,'terrain types passed')
 }finally{await browser.close()}
})()
