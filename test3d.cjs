// Exercise WebGL, steering and camera controls with a deterministic simulation clock.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
 const p=await browser.newPage({viewport:{width:440,height:360},hasTouch:true});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
 await p.addInitScript(()=>{window.requestAnimationFrame=fn=>{window.next=fn}});
 await p.goto('http://127.0.0.1:8765/');
 const advance=()=>p.evaluate(()=>{window.next(performance.now());return [!!vista,$('place').textContent]});
 assert.deepEqual(await advance(),[true,'Coconut Cay']);
 await p.evaluate(()=>{
  const send=(el,type,id,x,y)=>el.dispatchEvent(new PointerEvent(type,{pointerId:id,clientX:x,clientY:y}));
  let b=pad.getBoundingClientRect();pad.setPointerCapture=canvas.setPointerCapture=()=>{};
  send(pad,'pointerdown',1,b.left+b.width/2,b.bottom);
  send(canvas,'pointerdown',2,80,60);send(canvas,'pointermove',2,180,70);
  if(!yaw||!dy)throw Error('Multitouch input failed');
  send(canvas,'pointermove',2,80,60);send(canvas,'pointerup',2,80,60);
  for(let i=0;i<100;i++)step(.05,i*50);stop()
 });
 assert.deepEqual(await advance(),[true,'Open water']);
 await p.evaluate(()=>{held.add('w');for(let i=0;i<100&&!islandAt(player.x,player.y);i++)step(.05,i*50);stop();$('look').click()});
 assert.deepEqual(await advance(),[true,'Coconut Cay']);assert.equal(await p.evaluate(()=>eyes),true);
 for(const i of [10,23,25,28,30,31,48]){
  await p.evaluate(i=>{let b=worlds[i];player.x=b.x;player.y=b.y+b.h*.7},i);
  assert.equal((await advance())[0],true)
 }
 assert.deepEqual(errors,[]);console.log('3D walk, sail, land, first person, multitouch and regional rendering passed')
 }finally{await browser.close()}
})()
