const {chromium}=require('playwright');
const assert=require('node:assert/strict');

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const failures=[];
 try{
  for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
   const p=await browser.newPage({viewport:{width,height},isMobile:true,hasTouch:true}),errors=[];
   p.on('pageerror',e=>errors.push(e.message));
   p.on('console',e=>{if(e.type()==='error')errors.push(e.text())});
   await p.addInitScript(()=>{
    window.requestAnimationFrame=()=>0;
    if(!sessionStorage.flightSeed){sessionStorage.flightSeed='1';localStorage.setItem('pirate-next.play.v1',JSON.stringify({
     v:1,name:'Rin',coins:80,hp:5,hull:6,last:'Petalwind',reached:{Petalwind:1},chapter:0,
     stray:{v:1,id:'cloudkeel',rank:3,uses:24,site:null},shown:{wakes:1,wings:1,oversea:1}
    }))}
   });
   await p.goto('http://localhost:'+(process.env.PORT||8765)+'/?voyage=adventure&look='+look);
   await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista&&Play.save.stray?.id==='cloudkeel'&&typeof Play.strayPlug()?.cast==='function');
   const setup=await p.evaluate(()=>{
    const P=Play,S=P.ship,from=P.isle('Petalwind');
    P.ui.close();P.panel=P.talking=false;
    P.ashore(from);S.sync();$('tip').hidden=true;
    window.events=[];let clock=20000;
    const land=P.tale.land;
    P.tale.land=b=>{events.push({name:b.name,air:P.air.on});return land(b)};
    window.f=()=>{for(let i=0;i<24&&P.talking;i++)P.ui.next(true);P.panel=P.talking=false;step(1/30,clock+=1000/30);P.tick(1/30,clock)};
    window.tick=(n=1)=>{for(let i=0;i<n;i++)f()};
    window.toward=(x,z)=>{yaw=Math.atan2(x-player.x,-(z-player.y));held.clear();held.add('w');P.air.up=P.air.h<48;f()};
    const to=worlds.filter(w=>w.culture&&w!==from&&w.name!=='Test Island').sort((a,b)=>Math.hypot(a.x-from.x,a.y-from.y)-Math.hypot(b.x-from.x,b.y-from.y))[0];
    window.route=to;tick(3);P.strayPlug().cast(true,0);P.air.up=true;tick(105);
    for(let n=0;n<2400&&!P.air.over;n++)toward(to.x,to.y);
    window.openWater={x:player.x,y:player.y};
    held.clear();return {mode:P.door,test:!!P.test,air:P.air.on,over:P.air.over,to:to.name};
   });
   assert.deepEqual(setup,{mode:'adventure',test:false,air:true,over:true,to:setup.to});
   await p.locator('#chart').tap();
   const chart=await p.evaluate(()=>{
    const P=Play,before=[player.x,player.y,P.air.h];held.add('w');tick(90);held.clear();
    return {open:atlas,same:before.every((x,i)=>x===[player.x,player.y,P.air.h][i]),air:P.air.on};
   });
   await p.locator('#chart').tap();
   const landing=await p.evaluate(()=>{
    const P=Play,to=route;for(let n=0;n<8500&&P.air.on&&P.land()!==to;n++)toward(to.x,to.y);
    P.keep();
    const above={name:P.land()?.name,saveAs:islandAt(P.save.pos.x,P.save.pos.y)?.name,air:P.air.on,reached:!!P.save.reached[to.name],begun:!!P.save.tales[to.name]};
    for(let n=0;n<100&&P.air.on;n++)toward(to.x,to.y);
    held.clear();P.air.up=false;P.strayPlug().cast(false,0);
    for(let n=0;n<850&&P.air.on;n++)f();tick(4);
    return {above,down:{name:P.land()?.name,reached:!!P.save.reached[to.name],begun:!!P.save.tales[to.name],air:P.air.on,berth:P.ship.island?.name},visits:events.filter(e=>e.name===to.name)};
   });
   const worldEdges=await p.evaluate(()=>{
    const P=Play,A=P.air;
    // The Rust Divide spans the boundaries. Seed altitude above both sides
    // of the low passes to test wrapping separately from climbing terrain.
    const seamY=H*.25,poleX=W*.15;
    const launch=(x,y,otherX,otherY)=>{
     if(A.on){P.put(route.x,route.y);A.stop()}
     P.strayPlug().cast(true,0);if(!A.wing?.sea)throw new Error('Cloudkeel did not take off');
     P.put(x,y);A.y=Math.max(P.ground(x,y),P.ground(otherX,otherY))+50;A.h=A.y-P.ground(x,y);A.up=true;A.v=0;A.wind=1;held.clear()
    };
    launch(W-4,seamY,4,seamY);A.vx=200;A.vz=0;
    for(let n=0;n<16&&player.x>W/2;n++)toward(W+60,player.y);
    const seam={x:Math.round(player.x),y:Math.round(player.y),vx:Math.round(A.vx),air:A.on};
    launch(poleX,3,poleX+W/2,3);A.vx=0;A.vz=-200;
    for(let n=0;n<10&&player.x<W/2;n++)toward(player.x,-80);
    const pole={x:Math.round(player.x),expected:Math.round(wrapSea(poleX+W/2)),y:Math.round(player.y),vz:Math.round(A.vz),air:A.on};
    // Return to open water at flight height for the separate damage probe.
    P.put(openWater.x,openWater.y);A.land=route;A.y=A.h=42;f();
    if(!A.over||!A.on||P.footAt(player.x,player.y))throw new Error('Could not get off the coast for the hit probe');
    held.clear();P.air.up=false;
    return {seam,pole};
   });
   const hit=await p.evaluate(()=>{
    const P=Play;P.safe=0;const hull=P.save.hull,coins=P.save.coins,hp=P.save.hp,falls=P.save.falls;
    const applied=P.hurt(1,'A glancing blow over open water.',{air:true});
    const nonfatal={applied,delta:hp-P.save.hp,air:P.air.on,hullSame:hull===P.save.hull};
    P.safe=0;P.hurt(P.save.hp+8,'A defeat over open water.',{air:true});
    const saved=JSON.parse(localStorage.getItem('pirate-next.play.v1'));
    const fatal={fall:saved.falls-falls,coins:coins-saved.coins,shore:!!islandAt(saved.pos.x,saved.pos.y),savedHp:saved.hp};
    return {nonfatal,fatal};
   });
   await p.waitForFunction(()=>!Play.fading&&!Play.falling,{},{polling:60});
   const wake=await p.evaluate(()=>{tick(4);return {air:Play.air.on,over:Play.air.over,h:Play.air.h,land:Play.land()?.name,ship:Play.ship.aboard,falls:Play.save.falls,spared:!!Play.save.flags.spared,id:Play.save.stray.id}});
   const loss=await p.evaluate(()=>{
    const P=Play;P.ui.close();P.panel=P.talking=false;P.safe=0;
    P.strayPlug().cast(true,0);P.put(openWater.x,openWater.y);P.air.y=P.air.h=42;f();
    if(!P.air.over||!P.air.on||P.footAt(player.x,player.y))throw new Error('Second defeat needs the same open-water fixture');
    P.hurt(P.save.hp+8,'A second defeat over open water.',{air:true});
    const saved=JSON.parse(localStorage.getItem('pirate-next.play.v1'));
    return {falls:saved.falls,held:saved.stray.id,lost:saved.stray.lostId,site:saved.stray.site,shore:!!islandAt(saved.pos.x,saved.pos.y)};
   });
   await p.reload();
   await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&!!vista);
   const reload=await p.evaluate(()=>({falls:Play.save.falls,site:Play.save.stray.site,air:Play.air.on,shore:!!Play.land()}));
   const record={chart,landing,worldEdges,hit,wake,loss,reload,errors};console.log(look,JSON.stringify(record));
   const checks=[
    ['chart pauses and keeps flight',chart.open&&chart.same&&chart.air],
    ['story starts on touchdown once',landing.above.air&&landing.above.name===setup.to&&landing.above.saveAs==='Petalwind'&&!landing.above.reached&&!landing.above.begun&&landing.down.name===setup.to&&landing.down.reached&&landing.down.begun&&!landing.down.air&&landing.down.berth===setup.to&&landing.visits.length===1&&!landing.visits[0].air],
    ['seam wraps without reversing',worldEdges.seam.x<50&&worldEdges.seam.vx>0&&worldEdges.seam.air],
    ['pole reflects with half-world offset',Math.abs(worldEdges.pole.x-worldEdges.pole.expected)<4&&worldEdges.pole.y>=0&&worldEdges.pole.vz>0&&worldEdges.pole.air],
    ['normal hit resolver harms captain only',hit.nonfatal.applied&&hit.nonfatal.delta>0&&hit.nonfatal.air&&hit.nonfatal.hullSame],
    ['real defeat wakes once ashore',hit.fatal.fall===1&&hit.fatal.coins>0&&hit.fatal.shore&&hit.fatal.savedHp===5&&wake.falls===1&&!wake.air&&!wake.over&&wake.h===0&&!!wake.land&&!wake.ship&&wake.spared&&wake.id==='cloudkeel'],
    ['second defeat scatters the Stray and survives reload',loss.falls===2&&loss.held===null&&loss.lost==='cloudkeel'&&!!loss.site&&loss.shore&&reload.falls===2&&reload.site===loss.site&&!reload.air&&reload.shore],
    ['no browser errors',errors.length===0]
   ];
   for(const [name,pass] of checks)if(!pass)failures.push(look+' '+name);
   await p.close();
  }
 }finally{await browser.close()}
 assert.deepEqual(failures,[]);
})().catch(error=>{console.error(error);process.exitCode=1});
