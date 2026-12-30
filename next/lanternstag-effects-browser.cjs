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
    window.prepare=()=>{P.testing.take(null);const I=P.isle('Test Island'),c=I.sites.find(s=>s.kind==='castle');P.testing.take('lanternstag');P.put(I.x+c.x,I.y+c.z+25);vista.landAt(player);P.foes=[];P.shots=[];yaw=0;pitch=.24;zoom=1.35;dir=-Math.PI/2;held.clear();F(32);P.cutlassBalance=100;P.safe=0;P.near=null;P.save.hp=P.hearts();return P.save.stray.uses};
    window.target=d=>{const m=P.me();window.foe=P.spawn('duelist',m.x,m.z-d,{hp:40,t:30,state:'rest',born:1});F(2)};
    window.draws=()=>{const l=[];for(const p of P.parts)p.draw?.(l,P.time);return l};
    window.mesh=name=>vista.stage.group.children.filter(g=>g.name===name&&g.visible).length;
   });
   const touch=async (duration,button=2,anticipation=false)=>{const s='#copper-action-'+button,box=await page.locator(s).boundingBox();assert(box?.width>0,s);const x=box.x+box.width/2,y=box.y+box.height/2,timestamp=Date.now()/1000;assert(await page.evaluate(([x,y,s])=>!!document.elementFromPoint(x,y)?.closest(s),[x,y,s]));await client.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y,id:1}],timestamp});
    if(anticipation){const held=await page.evaluate(()=>{F(0);return {pose:Play.strayPose(),tines:mesh('Lanternstag gathering antler light')}});assert(held.pose?.stow&&held.tines,JSON.stringify(held))}
    await client.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[],timestamp:timestamp+duration/1000});
   };
   const shot=async name=>{if(!process.env.SHOTS)return;fs.mkdirSync(process.env.SHOTS,{recursive:true});const r=await client.send('Page.captureScreenshot',{format:'jpeg',quality:86,fromSurface:true});fs.writeFileSync(process.env.SHOTS+'/'+look+'-'+name+'.jpg',Buffer.from(r.data,'base64'))};
   let uses=await page.evaluate(()=>prepare());await page.evaluate(()=>target(20));await touch(65,2,true);
   const flight=await page.evaluate(()=>{F(7);return {count:mesh('Lanternstag living comet'),shot:draws().filter(o=>o.kind==='sp-stag-comet').map(o=>o.trail.length),pose:Play.strayPose(),uses:Play.save.stray.uses}});
   assert(flight.count===3&&flight.shot.every(x=>x>=2)&&flight.pose?.stagShot>0&&flight.uses===uses+1,JSON.stringify(flight));await page.evaluate(()=>{yaw=.73;F(0)});await shot('flames');
   const harm=await page.evaluate(()=>{F(30);return foe.hp});assert(harm<40,'homing flames hit: '+harm);
   await page.evaluate(()=>F(22));assert(await page.evaluate(()=>!mesh('Lanternstag living comet')));
   uses=await page.evaluate(()=>prepare());await page.evaluate(()=>target(10));await touch(540,2,true);
   const rear=await page.evaluate(()=>{F(12);return {pose:Play.strayPose(),charge:mesh('Lanternstag gathering antler light'),uses:Play.save.stray.uses,hp:foe.hp}});
   assert(rear.pose?.stagRear>.8&&rear.charge&&rear.uses===uses+1&&rear.hp===40,JSON.stringify(rear));await page.evaluate(()=>{yaw=.73;F(0)});await shot('rear-human');
   const flash=await page.evaluate(()=>{F(9);return {ring:mesh('Lanternstag dawn ring'),blind:mesh('Lanternstag blinded halo'),hp:foe.hp,daze:foe.blindTill>Play.time}});
   assert(flash.ring&&flash.blind&&flash.hp<40&&flash.daze,JSON.stringify(flash));await page.evaluate(()=>{F(5);yaw=.58;pitch=.44;F(0)});await shot('dawn-human');
   await page.evaluate(()=>F(110));assert(await page.evaluate(()=>!mesh('Lanternstag dawn ring')&&!mesh('Lanternstag blinded halo')));
   await page.evaluate(()=>prepare());await touch(540,3);
   assert(await page.evaluate(()=>{F(18);return !!Play.lanternstag.form}),'whole stag shape');
   await page.evaluate(()=>{Play.cutlassBalance=100;target(11)});await touch(540,2,true);
   const stag=await page.evaluate(()=>{F(13);return {pose:Play.strayPose(),form:Play.lanternstag.form,angle:vista.stage.group.parent.getObjectByName('Lanternstag whole stag')?.getObjectByName('core')?.rotation.x,fore:vista.stage.group.parent.getObjectByName('Lanternstag whole stag')?.getObjectByName('fore-')?.rotation.x}});
   assert(stag.form&&stag.pose?.stagRear>.8&&stag.angle<-.65&&stag.fore<-.8,JSON.stringify(stag));await page.evaluate(()=>{yaw=1.05;F(0)});await shot('rear-stag');
   const whole=await page.evaluate(()=>{F(9);return {ring:mesh('Lanternstag dawn ring'),blind:mesh('Lanternstag blinded halo'),hp:foe.hp}});assert(whole.ring&&whole.blind&&whole.hp<40,JSON.stringify(whole));await page.evaluate(()=>{F(5);pitch=.46;F(0)});await shot('dawn-stag');
   await page.evaluate(()=>F(110));assert(await page.evaluate(()=>!mesh('Lanternstag dawn ring')&&!mesh('Lanternstag blinded halo')&&!!Play.lanternstag.form));
   assert.deepEqual(errors,[]);console.log('PASS',look,'three continuous homing trails, hit, rearing/blind both forms, charge, mastery, expiry; true touch gestures');await page.close();
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
