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
    window.prepare=()=>{P.testing.take(null);const I=P.isle('Test Island'),c=I.sites.find(s=>s.kind==='castle');P.testing.take('duskpool');P.put(I.x+c.x,I.y+c.z+25);vista.landAt(player);P.foes=[];P.shots=[];yaw=0;pitch=.24;zoom=1.35;dir=-Math.PI/2;held.clear();F(32);P.cutlassBalance=100;P.safe=0;P.near=null;P.save.hp=P.hearts();return P.save.stray.uses};
    window.target=d=>{const m=P.me();window.foe=P.spawn('duelist',m.x,m.z-d,{hp:40,t:30,state:'rest',born:1});F(2)};
    window.draws=()=>{const l=[];for(const p of P.parts)p.draw?.(l,P.time);return l};
    window.mesh=name=>vista.stage.group.children.filter(g=>g.name===name&&g.visible).length;
   });
   const touch=async (duration,button=2,anticipation=false)=>{const s='#copper-action-'+button,box=await page.locator(s).boundingBox();assert(box?.width>0,s);const x=box.x+box.width/2,y=box.y+box.height/2,timestamp=Date.now()/1000;assert(await page.evaluate(([x,y,s])=>!!document.elementFromPoint(x,y)?.closest(s),[x,y,s]));await client.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y,id:1}],timestamp});
    if(anticipation){const held=await page.evaluate(()=>{F(0);return {pose:Play.strayPose()}});assert(held.pose?.stow,JSON.stringify(held))}
    await client.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[],timestamp:timestamp+duration/1000});
   };
   const shot=async name=>{if(!process.env.SHOTS)return;fs.mkdirSync(process.env.SHOTS,{recursive:true});const r=await client.send('Page.captureScreenshot',{format:'jpeg',quality:86,fromSurface:true});fs.writeFileSync(process.env.SHOTS+'/'+look+'-'+name+'.jpg',Buffer.from(r.data,'base64'))};

   let uses=await page.evaluate(()=>prepare());await page.evaluate(()=>target(18));await touch(65,2,true);
   const start=await page.evaluate(()=>{F(5);return {mesh:mesh('Duskpool grasping hand'),d:Play.far(foe.x,foe.z),hp:foe.hp,held:foe.lowstarFloat,uses:Play.save.stray.uses}});
   assert(start.mesh&&start.hp===40&&start.held&&start.uses===uses+1,JSON.stringify(start));await page.evaluate(()=>{yaw=.68;pitch=.29;F(0)});await shot('reach');
   const grab=await page.evaluate(()=>{F(12);return {mesh:mesh('Duskpool grasping hand'),d:Play.far(foe.x,foe.z),hp:foe.hp,draw:draws().find(o=>o.kind==='sp-dusk-hand')}});assert(grab.mesh&&grab.d<start.d&&grab.draw.x2!==undefined,JSON.stringify(grab));await shot('grasp');
   await page.evaluate(()=>F(40));assert(await page.evaluate(()=>foe.hp<40&&!foe.lowstarFloat&&!mesh('Duskpool grasping hand')),'damage and release');
   uses=await page.evaluate(()=>prepare());await page.evaluate(()=>target(10));await touch(540,2,true);
   const pit=await page.evaluate(()=>{F(22);return {mesh:mesh('Duskpool sinking current'),sunk:foe.sunk,pit:Play.strayMore().pit(),draw:draws().find(o=>o.id===foe.id)?.sink,uses:Play.save.stray.uses}});assert(pit.mesh&&pit.sunk&&pit.draw>0&&pit.pit.r>9&&pit.uses===uses+1,JSON.stringify(pit));await page.evaluate(()=>{yaw=.62;pitch=.56;F(0)});await shot('undertow');
   const expulsion=await page.evaluate(()=>{F(32);return {mesh:mesh('Duskpool thrown-out shadow'),hp:foe.hp,sunk:foe.sunk,d:Play.far(foe.x,foe.z)}});assert(expulsion.mesh&&expulsion.hp<40&&!expulsion.sunk,JSON.stringify(expulsion));await shot('expulsion');
   await page.evaluate(()=>F(44));assert(await page.evaluate(()=>!mesh('Duskpool thrown-out shadow')&&!mesh('Duskpool sinking current')&&!Play.strayMore().pit()&&!foe.lowstarFloat&&!foe.sunk));
   await page.evaluate(()=>prepare());await page.evaluate(()=>target(9));await touch(540,2);await page.evaluate(()=>F(18));assert(await page.evaluate(()=>foe.sunk));await page.evaluate(()=>{Play.testing.take(null);F(1)});assert(await page.evaluate(()=>!foe.sunk&&!foe.lowstarFloat&&!mesh('Duskpool sinking current')),'power reset releases enemy');
   assert.deepEqual(errors,[]);console.log('PASS',look,'actual touch pull/grip/hit and release, black pit/sinking/expulsion, mastery/cleanup and power reset');await page.close();
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
