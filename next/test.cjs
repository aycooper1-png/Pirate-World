const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox']});
 try{for(const [width,height] of [[1280,780],[390,844],[844,390]]){
  const p=await browser.newPage({viewport:{width,height},hasTouch:true});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.goto('http://127.0.0.1:8765/?flat=1');
  const place=name=>p.waitForFunction(name=>$('place').textContent===name,name,{timeout:6000});
  await place('Petalwind');
  assert.ok(await p.isVisible('#pad'));
  // Start a short walk inland from the new coastline, whatever its scale.
  await p.evaluate(()=>{
   const b=worlds[0];let land=b.y,sea=b.y+b.h*1.4;
   for(let i=0;i<25;i++){
    const mid=(land+sea)/2;
    if(islandAt(b.x,mid)===b)land=mid;else sea=mid
   }
   player.x=b.x;player.y=land-90;dirty=true;
   if(islandAt(player.x,player.y)!==b)throw Error('Shore test must start on land')
  });
  const physical=([x,y])=>height>width?[width-y,x]:[x,y];
  const box=await p.locator('#pad').boundingBox();
  const x=box.x+box.width/2,y=box.y+box.height/2;
  const client=await p.context().newCDPSession(p);
  const touch=(type,d)=>client.send('Input.dispatchTouchEvent',{type,touchPoints:d==null?[]:[{x:x-(height>width?d:0),y:y+(height>width?0:d)}]});
  await p.click('#jump');await p.waitForFunction(()=>jumpTime>0);
  await touch('touchStart',0);await touch('touchMove',60);
  await place('Open water');await touch('touchEnd');
  assert.ok(await p.isVisible('#pad'));assert.ok(!await p.isVisible('#jump'));
  assert.deepEqual(await p.locator('#pad').boundingBox(),box);
  await p.keyboard.down('w');await place('Petalwind');await p.keyboard.up('w');
  const chart=async()=>{await p.click('#chart');await p.waitForFunction(()=>atlas&&globe&&project?.r);
   const before=await p.evaluate(()=>longitude);
   await p.mouse.move(width/2,height/2);await p.mouse.down();
   await p.mouse.move(width/2+42,height/2+42);await p.mouse.up();
   await p.waitForFunction(lon=>atlas&&!dirty&&longitude!==lon,before);
   await p.click('#projection');await p.waitForFunction(()=>!globe&&project?.z)};
  await chart();
  await p.click('#more');await p.waitForFunction(()=>!dirty&&mapZoom>1);
  await p.mouse.move(width/2,height/2);await p.mouse.down();await p.mouse.move(width/2+55,height/2+58);await p.mouse.up();
  assert.ok(await p.evaluate(()=>atlas&&(panX||panY)&&marks.length===worlds.length));
  await p.click('#fit');await p.waitForFunction(()=>!dirty&&mapZoom===1);
  const loc=await p.evaluate(()=>{const {u,v}=marks.find(m=>m.b.name==='Copperlight');return [u,v]});
  await p.touchscreen.tap(...physical(loc));await place('Copperlight');
  await chart();
  const projectPoint=({x,y})=>{
   const {cx,cy,z,rotate}=project,u=(x-W/2)*z,v=(y-H/2)*z;
   return {x,y,z,screen:rotate?[cx-v,cy+u]:[cx+u,cy+v]}
  };
  const travel=async(point,name)=>{
   await p.touchscreen.tap(...physical(point.screen));
   await p.waitForFunction(()=>!atlas);await place(name);
   const error=await p.evaluate(({x,y,z})=>Math.hypot(player.x-x,player.y-y)*z,point);
   assert.ok(error<1.5,'Travel error '+error+' pixels')
  };
  await travel(await p.evaluate(projectPoint,{x:1000*11,y:1400*11}),'Open water');
  await p.reload();await place('Open water');await chart();
  await p.selectOption('#voyages','0');await place('Petalwind');
  await chart();
  const scale=await p.evaluate(()=>project.z);
  await p.click('#local');await p.waitForFunction(()=>mapZoom>1&&!dirty);
  const site=await p.evaluate(()=>{
   const b=worlds[0],{u,v}=marks.find(m=>m.b===b);
   if(marks.length!==worlds.length||Math.hypot(u-width/2,v-height/2)>32)throw Error('Island not centered');
   const s=b.sites.find(s=>s.kind&&s.name&&islandAt(b.x+s.x,b.y+s.z)===b);
   if(!s)throw Error('No named site on Petalwind');
   return {x:b.x+s.x,y:b.y+s.z}
  });
  const target=await p.evaluate(projectPoint,site);
  assert.ok(target.z>scale);
  await travel(target,'Petalwind');
  await p.click('nav a');await Promise.all([p.waitForURL(/roam/),p.click('footer a[href*=roam]')]);await p.waitForFunction(()=>typeof Play!=="undefined"&&(Play.on||Play.roam)&&document.getElementById('location')?.innerText.trim().length>3,{},{timeout:60000});
  assert.deepEqual(errors,[]);await p.close();console.log(width,height,'steering, coastline, local and world charts, tap travel, reload and title passed')
 }}finally{await browser.close()}
})()
