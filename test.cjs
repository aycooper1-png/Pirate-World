const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox']});
 try{for(const [width,height] of [[1280,780],[390,844],[844,390]]){
  const p=await browser.newPage({viewport:{width,height},hasTouch:true});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.goto('http://127.0.0.1:8765/?flat=1');
  const place=name=>p.waitForFunction(name=>$('place').textContent===name,name,{timeout:6000});
  await place('Petalwind');
  assert.equal(await p.isVisible('#pad'),false);
  const x=Math.round(width*.64),y=Math.round(height*.45);
  const client=await p.context().newCDPSession(p);
  const touch=(type,yy)=>client.send('Input.dispatchTouchEvent',{type,touchPoints:yy?[{x,y:yy}]:[]});
  await touch('touchStart',y);await p.waitForSelector('#pad');
  const box=await p.locator('#pad').boundingBox();
  assert.ok(Math.hypot(box.x+box.width/2-x,box.y+box.height/2-y)<2);
  await touch('touchMove',y+70);await place('Open water');await touch('touchEnd');
  await p.waitForSelector('#pad',{state:'hidden'});
  await p.keyboard.down('w');await place('Petalwind');await p.keyboard.up('w');
  const chart=async()=>{await p.click('#chart');await p.waitForFunction(()=>atlas&&project)};
  await chart();
  await p.click('#more');await p.waitForFunction(()=>!dirty&&mapZoom>1);
  await p.mouse.move(width/2,height/2);await p.mouse.down();await p.mouse.move(width/2+55,height/2+58);await p.mouse.up();
  assert.ok(await p.evaluate(()=>atlas&&(panX||panY)&&marks.length===worlds.length));
  await p.click('#fit');await p.waitForFunction(()=>!dirty&&mapZoom===1);
  const loc=await p.evaluate(()=>{const {u,v}=marks.find(m=>m.b.name==='Copperlight');return [u,v]});
  await p.touchscreen.tap(...loc);await place('Copperlight');
  await chart();
  const water=await p.evaluate(()=>{const {cx,cy,z,rotate}=project;return rotate?[cx-(1400-H/2)*z,cy+(1000-W/2)*z]:[cx+(1000-W/2)*z,cy+(1400-H/2)*z]});
  await p.touchscreen.tap(...water);await place('Open water');
  assert.ok(await p.evaluate(()=>Math.hypot(player.x-1000,player.y-1400)<100));
  await p.reload();await place('Open water');await chart();
  await p.selectOption('#voyages','0');await place('Petalwind');
  await p.click('nav a');await p.click('footer a');await place('Petalwind');
  assert.deepEqual(errors,[]);await p.close();console.log(width,height,'steering, coastline, chart, tap travel, reload and title passed')
 }}finally{await browser.close()}
})()
