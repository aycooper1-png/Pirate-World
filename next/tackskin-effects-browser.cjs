const assert=require('node:assert/strict'),{chromium}=require('playwright'),fs=require('node:fs');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
  for(const [look,width,height] of [['painted',844,390],['real',390,844]].filter(v=>!process.env.LOOK||v[0]===process.env.LOOK)){
   const page=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true}),errors=[];
   page.on('pageerror',e=>{errors.push(e.message);console.error('PAGE ERROR',e.message)});page.on('console',m=>{if(/THREE.*(error|shader)/i.test(m.text()))errors.push(m.text())});
   await page.addInitScript(()=>{requestAnimationFrame=()=>0});
   await page.goto('http://127.0.0.1:'+(process.env.PORT||8765)+'/?look='+look+'&test',{waitUntil:'commit',timeout:90000});
   await page.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&!!vista,{},{timeout:120000,polling:25});
   const client=await page.context().newCDPSession(page);
   await page.evaluate(()=>{const P=Play;let time=20000;
    P.panel=P.fading=P.talking=false;P.fade=cb=>cb();$('tip').hidden=true;P.tale.leave();
    window.F=n=>{for(let i=0;i<n;i++){step(1/30,time+=33.4);P.tick(1/30,time)}frame(time+=33.4)};
    window.prepare=()=>{P.testing.take(null);const I=P.isle('Test Island'),c=I.sites.find(s=>s.kind==='castle');P.testing.take('tackskin');P.put(I.x+c.x,I.y+c.z+25);vista.landAt(player);P.foes=[];P.shots=[];yaw=0;pitch=.24;zoom=1.35;dir=-Math.PI/2;held.clear();F(32);P.cutlassBalance=100;P.safe=0;P.near=null;P.save.hp=P.hearts();return P.save.stray.uses};
    window.target=d=>{const m=P.me();window.foe=P.spawn('duelist',m.x,m.z-d,{hp:40,t:30,state:'rest',born:1});F(2)};
    window.draws=()=>{const l=[];for(const p of P.parts)p.draw?.(l,P.time);return l};
    window.mesh=name=>vista.stage.group.children.filter(g=>g.name===name&&g.visible).length;
   });
   const touch=async (duration,button=2,anticipation=false)=>{const s='#copper-action-'+button,box=await page.locator(s).boundingBox();assert(box?.width>0,s);const x=box.x+box.width/2,y=box.y+box.height/2,timestamp=Date.now()/1000;assert(await page.evaluate(([x,y,s])=>!!document.elementFromPoint(x,y)?.closest(s),[x,y,s]));await client.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y,id:1}],timestamp});
    if(anticipation){const held=await page.evaluate(()=>{F(0);return {pose:Play.strayPose(),tines:true}});assert(held.pose?.stow&&held.tines,JSON.stringify(held))}
    await client.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[],timestamp:timestamp+duration/1000});
   };
   const shot=async name=>{if(!process.env.SHOTS)return;fs.mkdirSync(process.env.SHOTS,{recursive:true});const r=await client.send('Page.captureScreenshot',{format:'jpeg',quality:86,fromSurface:true});fs.writeFileSync(process.env.SHOTS+'/'+look+'-'+name+'.jpg',Buffer.from(r.data,'base64'))};
   let uses=await page.evaluate(()=>prepare());await page.evaluate(()=>target(20));await touch(65,2,true);
   const dart=await page.evaluate(()=>{F(4);return {mesh:mesh('Tackskin elastic gum dart'),pose:Play.strayPose(),uses:Play.save.stray.uses,hp:foe.hp}});assert(dart.mesh&&dart.pose?.stow&&dart.uses===uses+1&&dart.hp===40,JSON.stringify(dart));
   await page.evaluate(()=>{yaw=.7;F(0)});await shot('gum-dart');
   const hit=await page.evaluate(()=>{F(7);return {mesh:mesh('Tackskin adhesive foot collar'),hp:foe.hp,held:foe.stuckTill>Play.time,shot:mesh('Tackskin elastic gum dart')}});assert(hit.mesh&&hit.hp<40&&hit.held&&!hit.shot,JSON.stringify(hit));await shot('adhesive-collar');
   await page.evaluate(()=>F(120));assert(await page.evaluate(()=>!mesh('Tackskin adhesive foot collar')&&!foe.lowstarFloat));
   uses=await page.evaluate(()=>prepare());await touch(540,2,true);
   const fly=await page.evaluate(()=>{F(6);return {mesh:mesh('Tackskin elastic rope'),air:Play.air.on,height:Play.air.h,uses:Play.save.stray.uses,dist:Math.hypot(...Object.values(Play.me()).slice(0,2))}});assert(fly.mesh&&fly.air&&fly.height>0&&fly.uses===uses+1,JSON.stringify(fly));await page.evaluate(()=>{yaw=.75;F(0)});await shot('elastic-rope');
   await page.evaluate(()=>F(18));assert(await page.evaluate(()=>!mesh('Tackskin elastic rope')));
   assert.deepEqual(errors,[]);console.log('PASS',look,'true touch gum dart and bind/hit/expiry, elastic rope flight, mastery and cleanup');await page.close();
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
