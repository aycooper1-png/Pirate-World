const assert=require('node:assert/strict'),{chromium}=require('playwright'),fs=require('node:fs');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
  for(const [look,width,height] of [['painted',844,390],['real',390,844]].filter(v=>!process.env.LOOK||v[0]===process.env.LOOK)){
   const page=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true}),errors=[];
   page.on('pageerror',e=>{errors.push(e.message);console.error('PAGE ERROR',e.message)});page.on('console',m=>{if(/THREE.*(error|shader)/i.test(m.text()))errors.push(m.text())});
   const adventure=!!process.env.ADVENTURE;
   await page.addInitScript(adventure=>{requestAnimationFrame=()=>0;if(adventure&&!sessionStorage.ewFixture){sessionStorage.ewFixture=1;localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Ada',coins:80,hp:5,hull:6,chapter:99,flags:{over:1},stray:{v:1,id:'eightwake',rank:3,uses:24,site:null}}))}},adventure);
   await page.goto('http://127.0.0.1:'+(process.env.PORT||8765)+'/?look='+look+(adventure?'&voyage=adventure':'&test'),{waitUntil:'commit',timeout:90000});
   await page.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&!!vista,{},{timeout:120000,polling:25});
   const client=await page.context().newCDPSession(page);
   await page.evaluate(adventure=>{const P=Play;let time=20000;
    P.panel=P.fading=P.talking=false;P.fade=cb=>cb();$('tip').hidden=true;P.tale.leave();
    window.F=n=>{for(let i=0;i<n;i++){step(1/30,time+=33.4);P.tick(1/30,time)}frame(time+=33.4)};
    window.prepare=()=>{if(!adventure){P.testing.take(null);const I=P.isle('Test Island'),c=I.sites.find(s=>s.kind==='castle');P.testing.take('eightwake');P.put(I.x+c.x,I.y+c.z+25);vista.landAt(player)}else{P.strayMore().reset();P.tale.land=()=>{};for(const d of document.querySelectorAll('dialog[open]'))d.close();if(!P.land())throw Error('adventure fixture must begin ashore');}P.foes=[];P.shots=[];yaw=0;pitch=.24;zoom=1.45;dir=-Math.PI/2;held.clear();F(32);P.cutlassBalance=100;P.safe=0;P.near=null;P.save.hp=P.hearts();let m=P.me();window.foe=P.spawn('duelist',m.x+1,m.z-10,{hp:40,t:30,state:'rest',born:1});F(2);return P.save.stray.uses};
    window.draws=()=>{const l=[];for(const p of P.parts)p.draw?.(l,P.time);return l};
    window.meshInfo=name=>vista.stage.group.children.filter(g=>g.name===name&&g.visible).map(g=>g.children.map(m=>({count:m.count||0,positions:m.geometry?.attributes?.position?.count||0})));
   },adventure);
   const touch=async duration=>{const s='#copper-action-2',box=await page.locator(s).boundingBox();assert(box?.width>0);const x=box.x+box.width/2,y=box.y+box.height/2,timestamp=Date.now()/1000;assert(await page.evaluate(([x,y])=>!!document.elementFromPoint(x,y)?.closest('#copper-action-2'),[x,y]));await client.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y,id:1}],timestamp});
    const held=await page.evaluate(()=>{F(0);return !!Play.strayPose()?.stow});assert(held,'shoulder/leg anticipation pose');
    await client.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[],timestamp:timestamp+duration/1000});
   };
   const shot=async name=>{if(!process.env.SHOTS)return;fs.mkdirSync(process.env.SHOTS,{recursive:true});const r=await client.send('Page.captureScreenshot',{format:'jpeg',quality:86,fromSurface:true});fs.writeFileSync(process.env.SHOTS+'/'+look+'-'+name+'.jpg',Buffer.from(r.data,'base64'))};
   let uses=await page.evaluate(()=>prepare());await touch(65);
   let a=await page.evaluate(()=>{F(4);return {whip:meshInfo('Eightwake articulated whip'),pose:Play.strayPose(),uses:Play.save.stray.uses,hp:foe.hp}});
   assert(a.whip.length&&a.whip[0][0].positions===250&&a.whip[0][1].count===18&&a.pose?.arms?.length===2&&a.uses===uses+1,JSON.stringify(a));await shot('whip-first');
   a=await page.evaluate(()=>{F(6);return {whip:meshInfo('Eightwake articulated whip'),hp:foe.hp}});assert(a.whip.length&&a.hp<40,JSON.stringify(a));await shot('whip-second');
   assert(await page.evaluate(()=>{F(18);return !draws().some(o=>o.kind==='sp-eightwake-whip')&&!meshInfo('Eightwake articulated whip').length}));
   uses=await page.evaluate(()=>prepare());await touch(540);
   const hold=await page.evaluate(()=>{F(9);return {ink:meshInfo('Eightwake spreading ink'),pose:Play.strayPose(),uses:Play.save.stray.uses,slow:foe.slowTill>Play.time,clouds:draws().filter(o=>o.id?.startsWith('ew-i')&&o.kind==='sp-cloud').length}});
   assert(hold.ink.length&&hold.ink[0][0].positions===245&&hold.ink[0][1].count===24&&hold.pose?.stow&&hold.uses===uses+1&&hold.slow&&hold.clouds===8,JSON.stringify(hold));await shot('ink-rise');
   await page.evaluate(()=>F(27));await shot('ink-spread');
   const protection=await page.evaluate(()=>{
    const P=Play,clouds=()=>draws().filter(o=>o.id?.startsWith('ew-i')&&o.kind==='sp-cloud'),before=clouds(),m=P.me(),q={x:foe.x,z:foe.z};
    const a=before[3],b=before[7];P.put(a.x,a.z);foe.x=b.x;foe.z=b.z;
    const after=clouds();P.put(m.x,m.z);foe.x=q.x;foe.z=q.z;
    return {count:after.length,nearCaptain:after[3],nearFoe:after[7],maxLift:Math.max(...after.map(c=>c.lift)),maxFade:Math.max(...after.map(c=>c.fade)),maxSize:Math.max(...after.map(c=>c.size)),someVisible:after.some(c=>c.fade>.20)};
   });
   assert(protection.count===8&&protection.nearCaptain.fade<=.04&&protection.nearFoe.fade<=.04&&protection.nearCaptain.size<=.76&&protection.nearFoe.size<=.76&&protection.maxLift<=.81&&protection.maxFade<=.4&&protection.maxSize<=2.16&&protection.someVisible,JSON.stringify(protection));
   console.log('ink visibility',look,JSON.stringify(protection));
   assert(await page.evaluate(()=>{F(135);return !draws().some(o=>o.kind==='sp-eightwake-ink')&&!meshInfo('Eightwake spreading ink').length}));
   assert.deepEqual(errors,[]);console.log('PASS',look,adventure?'Adventure':'Test Island','actual tap/hold, two continuous tentacles with cups, hit, body poses, ink ground and droplets, slow and expiry');await page.close();
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
