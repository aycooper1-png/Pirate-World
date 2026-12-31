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
  await p.goto('http://127.0.0.1:'+(process.env.PORT||8765)+'/?look='+look);
  const shot=async n=>{if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/013-'+look+'-'+n+'.jpg',quality:86})};
  await p.evaluate(()=>frame(12000));await shot('view');
  await p.locator('#plus').tap({timeout:20000});assert.equal(await p.evaluate(()=>zoom),1.25);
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
   const contact=await p.evaluate(angle=>{
    const P=Play,origin=P.me();P.foes=[];P.cutlassCancel();P.wait=0;P.cutlassBalance=100;P.safe=99;P.focus?.unlock?.();dir=angle;yaw=angle+Math.PI/2;
    const m=P.me(),put=k=>P.spawn('duelist',m.x+k*5*Math.cos(angle),m.z+k*5*Math.sin(angle),{hp:40,t:20,born:1,state:'rest'});
    const front=put(1),back=put(-1),before=front.hp;const started=P.strike();const windup=front.hp===before;
    let t=last;for(let i=0;i<30;i++){t+=1000/30;step(1/30,t);P.tick(1/30,t)};frame(t);
    const result={started,windup,front:front.hp,back:back.hp,before};P.foes=[];P.cutlassCancel();P.put(origin.x,origin.z);return result
   },angle);
   assert(contact.started&&contact.windup&&contact.front<contact.before&&contact.back===40,JSON.stringify(contact));
   if(angle===-Math.PI/2)await shot('strike')
  }
  // This synthetic strip is not part of the town. Petalwind gusts and
  // random passers-by must not turn the fixed landing assertion into
  // a weather/body collision test.
  // Keep the real movement and vault ticks; separately test body separation
  // on the exact landing frame.
  const glides=await p.evaluate(()=>{
   const P=Play,origin={...player},real={blocked:vista.blocked,free:vista.free,climb:vista.climb},bodies=P.bodies,finish=P.finishVault,rule=P.rule,isle=P.land()?.name;
   const out=[];let time=Math.max(last,18000),landing=null;
   const tick=()=>{time+=20;step(.02,time);P.tick(.02,time)};
   try{
    P.setRule(null,isle);
    for(const crowded of [false,true]){
     Object.assign(vista,real);P.bodies=()=>[];P.put(origin.x,origin.y);
     held.clear();dx=dy=0;P.push.x=P.push.z=0;P.foes=[];P.safe=99;
     P.focus?.unlock?.();P.cutlassCancel();priorInput=null;tick();
     const start={...player};landing=null;
     vista.blocked=(x,y)=>y<start.y-.1&&y>start.y-13;
     vista.free=(x,y)=>!vista.blocked(x,y);
     vista.climb=(x,y,u,v)=>v<start.y-13?{lift:3.4}:null;
     // Record the precise point at which the normal vault code lands.
     // Later parts in the same tick may legitimately separate solid bodies.
     P.finishVault=()=>{finish();landing={x:player.x,y:player.y}};
     yaw=0;dir=-Math.PI/2;held.add('w');priorInput=null;
     for(let i=0;i<100&&!P.vault;i++)tick();
     const target=P.vault&&{x:P.vault.u,y:P.vault.v};let max=0;
     if(crowded&&target)P.bodies=()=>[[target.x+1,target.y,1.1]];
     for(let i=0;i<100&&P.vault;i++){
      if(i===10){held.clear();P.keep()}
      const x=player.x,y=player.y;tick();max=Math.max(max,Math.hypot((landing?.x??player.x)-x,(landing?.y??player.y)-y))
     }
     const landed={x:player.x,y:player.y},saved={...P.save.pos};
     out.push({crowded,target,landing,landed,saved,max,clear:!vista.blocked(landed.x,landed.y)});
    }
   }finally{held.clear();Object.assign(vista,real);P.bodies=bodies;P.finishVault=finish;P.setRule(rule,isle)}
   return out;
  });
  for(const g of glides){
   console.log('vault',g);assert(g.target&&g.max>0&&g.max<1.2&&g.clear,JSON.stringify(g));
   assert.deepEqual(g.landing,g.target,'continuous glide reached its exact target');
   assert.equal(g.saved.x,g.target.x);assert.equal(g.saved.y,g.target.y);
   if(g.crowded)assert(Math.hypot(g.landed.x-g.target.x,g.landed.y-g.target.y)>.1,'solid body gives way at landing');
   else assert.deepEqual(g.landed,g.target,'isolated landing remains exact')
  }
  assert.deepEqual(errors,[]);await p.close()
 }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
