// Run on localhost:8765; actual WebGL, touch, all four view combinations. Not run in environments without Chromium.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--enable-unsafe-swiftshader']});
 try{for(const look of ['painted','real'])for(const [width,height] of [[844,390],[390,844]]){
  const p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  await p.addInitScript(()=>{localStorage.setItem('pirate-next.play.v1','{"v":1,"name":"SAVED CAPTAIN","coins":97}');window.requestAnimationFrame=()=>0});
  await p.goto('http://localhost:8765/?copperflash&look='+look);
  await p.evaluate(()=>{window.pt=1000;frame(pt);$('tip').hidden=true});
  const button=p.locator('#copper-action');await button.waitFor();const r=await button.boundingBox();assert(r&&r.width>=44&&r.height>=44);
  assert.equal(await p.evaluate(()=>Play.copperflash.marks.length),3);
  const before=await p.evaluate(()=>[Play.me(),Play.foes.length,localStorage.getItem('pirate-next.play.v1')]);
  await p.touchscreen.tap(r.x+r.width/2,r.y+r.height/2);
  assert(await p.evaluate(()=>Play.copperflash.active&&Play.copperflash.energy<100));
  await p.evaluate(()=>frame(pt+=30));
  assert(await p.evaluate(()=>vista.copperVisual?.heroCharged&&vista.copperVisual.segments>=50&&vista.copperVisual.flash>0));
  if(process.env.SHOTS)await p.screenshot({path:'board/shots/038-'+look+'-'+width+'-arc.jpg',quality:87});
  await p.evaluate(()=>{for(let j=0;j<80;j++)frame(pt+=50)});
  assert(await p.evaluate(()=>!Play.copperflash.active&&!vista.copperVisual.heroCharged&&vista.copperVisual.segments===0));
  assert.equal(await p.evaluate(()=>localStorage.getItem('pirate-next.play.v1')),before[2]);
  await p.evaluate(()=>{Play.copperflash.energy=100;Play.copperflash.cooldown=0});
  const c=await p.context().newCDPSession(p);const point={x:r.x+r.width/2,y:r.y+r.height/2};
  await c.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[point]});await p.waitForTimeout(510);await c.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  assert(await p.evaluate(()=>Play.copperflash.active&&Play.copperflash.large));
  assert(await p.evaluate(()=>{const h=Play.save.hp;const f=Play.foes.find(f=>f.copperCounter);return !!f&&Play.hurt(1,'Counter',{from:f})===false&&Play.save.hp===h&&Play.copperflash.active}));
  await p.evaluate(()=>{for(let j=0;j<12;j++)frame(pt+=50)});
  assert(await p.evaluate(()=>vista.copperVisual?.segments>0&&vista.copperVisual.trail>=2));
  if(process.env.SHOTS)await p.screenshot({path:'board/shots/038-'+look+'-'+width+'-circuit.jpg',quality:87});
  await p.evaluate(()=>{for(let j=0;j<30;j++)frame(pt+=50);Play.keep()});
  assert.equal(await p.evaluate(()=>localStorage.getItem('pirate-next.play.v1')),before[2]);assert.deepEqual(errors,[]);
  await p.close();console.log(look,width,height,'tap/hold, saved voyage unchanged, no console errors');
 }}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
