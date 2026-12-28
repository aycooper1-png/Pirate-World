const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {mkdirSync}=require('node:fs');
const {join}=require('node:path');
if(process.env.SHOTS)mkdirSync(process.env.SHOTS,{recursive:true});

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
  for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
   const page=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true}),errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   await page.addInitScript(()=>{
    window.requestAnimationFrame=()=>0;
    if(sessionStorage.seed)return;sessionStorage.seed=1;
    localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,strands:8,flags:{spared:1},name:'Rin',coins:40,hp:5,hull:6}))
   });
   const open=async()=>{
    await page.goto('http://localhost:'+(process.env.PORT||8765)+'/?voyage=adventure&look='+look,{timeout:90000});
    await page.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&!!Play.rivetheart&&!!vista);
    await page.evaluate(()=>{
     const P=Play;P.fade=callback=>callback();P.tale.leave();P.tale.land=()=>{};P.sea.clear();P.foes=[];
     P.panel=P.fading=P.talking=false;document.body.classList.remove('talking','panel');
     for(const d of document.querySelectorAll('dialog[open]'))d.close();$('tip').hidden=true;
     if(P.wild)P.wild.enabled=false;
     let clock=22000;window.rivetSounds=[];const play=P.sound;
     P.sound=(name,arg)=>{if(name==='rivet')rivetSounds.push(arg);play(name,arg)};
     window.tickRivet=n=>{for(let j=0;j<n;j++){step(1/30,clock+=33.4);P.tick(1/30,clock)}};
     window.renderRivet=()=>{frame(clock+=34);$('note').classList.remove('on')};
     window.placeRivet=q=>{P.put(q.x+2,q.z+1);vista.landAt(player);tickRivet(4);renderRivet()};
     window.rivetActors=()=>{const list=[];for(const q of P.parts)q.draw?.(list,clock/1000);return list};
    });
   };
   const tap=async target=>{const r=await target.boundingBox();assert(r,String(target));await page.touchscreen.tap(r.x+r.width/2,r.y+r.height/2)};
   const act=async label=>{
    assert.equal(await page.evaluate(()=>Play.near?.label),label);
    await tap(page.locator('#act'));await page.evaluate(()=>tickRivet(3));
   };
   const choose=async name=>{
    await page.evaluate(()=>{for(let i=0;i<14&&Play.talking&&!$('choices').childElementCount;i++)Play.ui.next(true)});
    await page.waitForTimeout(680);await tap(page.getByRole('button',{name,exact:true}));await page.evaluate(()=>tickRivet(3));
   };
   const shot=async name=>{if(process.env.SHOTS){await page.evaluate(()=>renderRivet());
    await page.screenshot({path:join(process.env.SHOTS,look+'-'+width+'-'+name+'.jpg'),quality:82,timeout:90000})}};
   await open();
   const route=await page.evaluate(()=>{
    const P=Play,b=P.isle('Iron Locks');P.ashore(b);P.ship.sync();vista.landAt(player);tickRivet(4);
    const q=P.rivetheart.sites();if(!q)return null;placeRivet(q.keeper);
    return {same:[q.keeper,q.arm,q.chest].every(p=>islandAt(p.x,p.z)===b),distance:Math.hypot(q.keeper.x-q.arm.x,q.keeper.z-q.arm.z)};
   });
   assert(route?.same&&route.distance>33,JSON.stringify(route));
   await act('Speak to Berri');await choose('Take the spare wedge.');
   await page.evaluate(()=>placeRivet(Play.rivetheart.sites().arm));
   await act('Seat the spare wedge');
   await page.evaluate(()=>placeRivet(Play.rivetheart.sites().chest));
   await shot('service-chest');await act('Take Rivetheart');
   assert.equal(await page.evaluate(()=>Play.save.stray.id),'rivetheart');
   await page.evaluate(()=>{Play.cutlassBalance=100;rivetSounds.length=0});
   const power=page.locator('#copper-action');await tap(power);
   const joint=await page.evaluate(()=>({hand:Play.rivetheart.hand,balance:Play.cutlassBalance,stage:Play.save.stray.uses}));
   assert(joint.hand>0&&joint.balance===86&&joint.stage===1,JSON.stringify(joint));
   await page.evaluate(()=>{tickRivet(35);zoom=1.25;yaw=.42;pitch=.19;renderRivet()});
   await shot('before-plating');
   const r=await power.boundingBox();assert(r);
   const cdp=await page.context().newCDPSession(page);
   await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:r.x+r.width/2,y:r.y+r.height/2}]});
   await page.waitForTimeout(620);
   await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
   await page.evaluate(()=>tickRivet(28));
   const coat=await page.evaluate(()=>({plates:Play.rivetheart.plates,uses:Play.save.stray.uses,
    stance:Play.rivetheart.speed(),sounds:rivetSounds.slice(),objects:rivetActors().filter(o=>['rivetarms','rivetcoat','rivetshoulders'].includes(o.kind)).length}));
   assert.deepEqual(coat,{plates:3,uses:2,stance:.62,sounds:[1,2,3],objects:3});
   await shot('three-plates');
   const impact=await page.evaluate(()=>{
    const P=Play,m=P.me();
    const front=P.spawn('duelist',m.x+4*Math.cos(dir),m.z+4*Math.sin(dir),{state:'rest',t:20,hp:20,born:1});
    const rear=P.spawn('duelist',m.x-4*Math.cos(dir),m.z-4*Math.sin(dir),{state:'rest',t:20,hp:20,born:1});
    P.save.hp=5;P.safe=0;P.hurt(2,'fixture frontal',{from:front});const guarded=P.save.hp;
    P.save.hp=5;P.safe=0;P.hurt(2,'fixture rear',{from:rear});const back=P.save.hp;
    P.save.hp=5;P.safe=0;P.hurt(3,'fixture heavy',{from:front});const broken=Play.rivetheart.plates;
    P.foes=[];P.save.hp=5;P.safe=0;return {guarded,back,broken};
   });
   assert(impact.guarded>3.7&&impact.guarded<3.9&&impact.back===3&&impact.broken===2,JSON.stringify(impact));
   await page.evaluate(()=>placeRivet(Play.rivetheart.sites().arm));
   await act('Brace the brake arm');
   assert.deepEqual(await page.evaluate(()=>[Play.save.coins,Play.save.flags.rivetwork]),[50,3]);
   await page.reload({timeout:90000});await open();
   assert.deepEqual(await page.evaluate(()=>[Play.save.stray.id,Play.rivetheart.plates,Play.save.coins,Play.save.flags.rivetwork]),['rivetheart',0,50,3]);
   await page.evaluate(()=>{Play.safe=0;Play.save.hp=.5;Play.hurt(5,'fixture defeat',{air:1})});
   assert.deepEqual(await page.evaluate(()=>[Play.save.stray.id,Play.save.stray.lostId,Play.save.falls]),[null,'rivetheart',1]);
   await page.evaluate(()=>{
    const P=Play,b=P.isle(P.save.stray.site),home=P.shore(b);P.ashore(b);P.put(home.x,home.y);P.ship.sync();tickRivet(4);
    const marker=rivetActors().find(o=>o.id==='stray-rivet');if(!marker)throw Error('No recovery cue');placeRivet(marker);
   });
   await act('Take Rivetheart');
   assert.equal(await page.evaluate(()=>Play.save.stray.id),'rivetheart');
   assert.deepEqual(errors,[]);
   console.log('PASS',look,width,height,'service walk and claim, actual single tap, three ordered plates and sounds, front/rear/heavy damage, winch, reload, defeat and recovery');
   await page.close();
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
