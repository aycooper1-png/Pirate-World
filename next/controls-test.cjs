// Run against next/ on 8765 with CHROME set. Optional SHOTS points at a folder.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--enable-unsafe-swiftshader']});
 try{
 for(const look of ['painted','real']){
  const p=await b.newPage({viewport:look==='painted'?{width:844,height:390}:{width:390,height:844},hasTouch:true,isMobile:true});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.addInitScript(()=>{
   window.requestAnimationFrame=fn=>{window.next=fn};
   localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Rin'}))
  });
  await p.goto('http://127.0.0.1:8765/?look='+look);
  const shot=async n=>{if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/013-'+look+'-'+n+'.jpg',quality:86})};
  await p.evaluate(()=>frame(12000));await shot('view');
  await p.locator('#plus').tap({timeout:5000});assert.equal(await p.evaluate(()=>zoom),1.25);
  await p.locator('#minus').tap();assert.equal(await p.evaluate(()=>zoom),1);
  const client=await p.context().newCDPSession(p);
  const touch=(type,...points)=>client.send('Input.dispatchTouchEvent',{type,touchPoints:points.map(([x,y],id)=>({x,y,id}))});
  await touch('touchStart',[145,180],[245,180]);
  await touch('touchMove',[100,180],[290,180]);
  await touch('touchEnd');
  const z=await p.evaluate(()=>{frame(12033);return zoom});assert(z>1.5,'pinch in');await shot('close');
  await touch('touchStart',[100,180],[290,180]);await touch('touchMove',[145,180],[245,180]);await touch('touchEnd');
  assert(await p.evaluate(()=>zoom)<z,'pinch out');
  const box=await p.locator('#pad').boundingBox(),cx=box.x+box.width/2,cy=box.y+box.height/2;
  // Hold the stick through a pinch. Lift either view contact first.
  for(const first of [true,false]){
   const stick=look==='real'?[cx+24,cy]:[cx,cy-24];
   await p.evaluate(()=>zoom=1);
   await touch('touchStart',[cx,cy],[145,180],[245,180]);
   await touch('touchMove',stick,[100,180],[290,180]);
   const before=await p.evaluate(()=>[zoom,Math.hypot(dx,dy),yaw]);
   assert(before[0]>1.5&&before[1]>.1,'steering pinch '+before);
   // CDP touchEnd releases all contacts. Send just the selected pointer-up.
   await p.evaluate(first=>{
    const id=(first?drag:pinch).id;
    const surface=[canvas,screenCanvas].find(s=>s.hasPointerCapture(id));
    surface.dispatchEvent(new PointerEvent('pointerup',{pointerId:id,pointerType:'touch'}))
   },first);
   // Chromium can coalesce touch moves. Deliver the drag in three
   // increments, then wait for the turn instead of sampling a stale yaw.
   for(const delta of [12,24,36]){
    const move=x=>look==='real'?[x,180+delta]:[x+delta,180];
    await touch('touchMove',stick,first?[100,180]:move(100),first?move(290):[290,180]);
    await p.waitForTimeout(60)
   }
   await p.waitForFunction(start=>Math.abs(yaw-start)>.15,before[2],{polling:20,timeout:2000});
   const after=await p.evaluate(()=>[zoom,Math.hypot(dx,dy),yaw]);
   assert(Math.abs(after[2]-before[2])>.15&&after[0]===before[0]&&after[1]>.1,'resume turn '+after);
   await touch('touchEnd');
   await p.evaluate(()=>{yaw=0;zoom=1})
  }
  await touch('touchStart',[cx,cy]);
  await touch('touchMove',look==='real'?[cx+17,cy]:[cx,cy-17]);
  const slow=await p.evaluate(()=>{
   const m=Play.me();
   for(let i=0;i<39;i++){step(.03,12100+i*30);Play.tick(.03,12100+i*30)}
   return [Play.far(m.x,m.z),jumpHeight()]
  });
  assert(slow[0]>0&&slow[1]===0,'gentle stick triggered climb '+slow);
  await touch('touchEnd');
  assert.equal(await p.evaluate(()=>{
   const m=Play.me();for(let i=0;i<20;i++){step(.03,13400+i*30);Play.tick(.03,13400+i*30)}
   return Play.far(m.x,m.z)
  }),0);
  const stats=await p.evaluate(()=>{
   zoom=1;yaw=0;const initial={...player};
   const run=hz=>{
    Object.assign(player,initial);held.add('w');Play.calm=10;Play.stride=0;
    for(let i=0;i<hz;i++)step(1/hz,13000);
    const d=Math.hypot(player.x-initial.x,player.y-initial.y);
    held.clear();step(.02,14000);return d
   };
   const d30=run(30),d60=run(60);
   Object.assign(player,initial);held.add('w');frame(14050);frame(14100);
   return {d30,d60}
  });
  console.log(look,stats);assert(stats.d30>10&&Math.abs(stats.d30-stats.d60)<1);
  await shot('run');
  const drift=await p.evaluate(()=>{
   held.clear();const m=Play.me();
   for(let i=0;i<50;i++){step(.03,14200+i*30);Play.tick(.03,14200+i*30)}
   return Play.far(m.x,m.z)
  });assert.equal(drift,0);
  for(const angle of [-Math.PI/2,0,Math.PI/2,Math.PI]){
   const front=await p.evaluate(angle=>{
    Play.wait=0;dir=angle;Play.strike();frame(last+35);
    const g=vista.stage.group.children.filter(g=>g.children[0]?.geometry?.type==='RingGeometry').at(-1);
    const m=g.children[0];m.updateWorldMatrix(true,false);
    const pos=m.geometry.attributes.position,v=g.position.clone(),origin=Play.me();
    let min=Infinity;
    for(let i=0;i<pos.count;i++){
     v.fromBufferAttribute(pos,i).applyMatrix4(m.matrixWorld);
     min=Math.min(min,(v.x-origin.x)*Math.cos(angle)+(v.z-origin.z)*Math.sin(angle))
    }
    return min
   },angle);assert(front>0,'slash behind captain '+front);
   if(angle===-Math.PI/2)await shot('strike')
  }
  const glide=await p.evaluate(()=>{
   const start={...player},blocked=vista.blocked,free=vista.free;
   // Controlled wall with the first clear landing 14 units ahead.
   vista.blocked=(x,y)=>y<start.y-.1&&y>start.y-13;
   vista.free=(x,y)=>!vista.blocked(x,y);
   yaw=0;held.add('w');priorInput=null;
   const tick=i=>{step(.02,18000+i*20);Play.tick(.02,18000+i*20)};
   for(let i=0;i<100&&!Play.vault;i++)tick(i);
   const target=Play.vault?.v;let max=0;
   for(let i=0;i<26;i++){
    if(i===10){held.clear();Play.keep()}
    const prev=player.y;tick(i+100);max=Math.max(max,Math.abs(prev-player.y))
   }
   vista.blocked=blocked;vista.free=free;
   return {target,max,landed:player.y,saved:Play.save.pos.y}
  });
  console.log('vault',glide);
  assert(glide.max>0&&glide.max<1.2&&glide.target===glide.landed&&glide.saved===glide.target);
  assert.deepEqual(errors,[]);await p.close()
 }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
