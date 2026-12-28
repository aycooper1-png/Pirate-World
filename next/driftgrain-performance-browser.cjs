const assert=require('node:assert/strict');
const {chromium}=require('playwright');

(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
  for(const [look,width,height] of [['painted',844,390],['real',390,844]].filter(([look])=>!process.env.LOOK||look===process.env.LOOK)){
   const p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true}),errors=[];
   p.on('pageerror',e=>errors.push(e.message));
   p.on('console',m=>{if(/THREE.*(error|shader)/i.test(m.text()))errors.push(m.text())});
   await p.addInitScript(()=>{window.requestAnimationFrame=()=>0});
   await p.goto('http://127.0.0.1:'+(process.env.PORT||8765)+'/?test&look='+look,{timeout:90000});
   await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista,undefined,{timeout:90000});
   await p.evaluate(()=>{
    const P=Play,b=P.isle('Test Island'),s=b.sites.find(o=>o.kind==='castle');
    let t=19000;
    window.F=(n=0,draw=false)=>{for(let i=0;i<n;i++){step(1/30,t+=33.4);P.tick(1/30,t)}if(draw)frame(t+=34)};
    window.renderSand=()=>{const b=Play.land();vista(Play.clock(t,b),b,yaw,pitch,eyes)};
    window.readySand=(z=35)=>{
     P.testing.take('driftgrain');P.tale.leave();P.foes=[];P.shots=[];P.talking=P.panel=false;P.near=null;
     P.put(b.x+s.x,b.y+s.z+z+83);vista.landAt(player);yaw=0;pitch=.20;zoom=1.3;
     F(33,true);P.cutlassBalance=100;P.safe=0;P.save.hp=P.hearts();P.cutlassFlinch=null;
    };
    window.foe=(x,d,extra={})=>{const m=P.me();return P.spawn('duelist',m.x+x,m.z-d,{hp:62,t:30,state:'rest',born:1,...extra})};
    window.see=id=>!!vista.stage.group.getObjectByName(id)?.visible;
    window.prefix=id=>vista.stage.group.children.filter(o=>o.visible&&String(o.name).startsWith(id)).length;
    window.raw=prefix=>{
     const draw=[];P.strayPlug().draw(draw,P.time);
     return draw.filter(o=>o.id.startsWith(prefix));
    };
    readySand();
   });
   const client=await p.context().newCDPSession(p);
   async function start(id,clock=true){
    const box=await p.locator('#'+id).boundingBox();assert(box,id);
    const time=Date.now()/1000;
    await client.send('Input.dispatchTouchEvent',{type:'touchStart',...(clock?{timestamp:time}:{}),
     touchPoints:[{x:box.x+box.width/2,y:box.y+box.height/2,id:1}]});
    return time;
   }
   async function release(time,duration,clock=true){
    await client.send('Input.dispatchTouchEvent',{type:'touchEnd',...(clock?{timestamp:time+duration/1000}:{}),touchPoints:[]});
   }
   async function tap(id){
    const t=await start(id);
    await p.waitForTimeout(55);
    await release(t,55);
   }
   async function shot(name){
    if(!process.env.SHOTS||process.env.SHOT_ONLY&&process.env.SHOT_ONLY!==name)return;
    const old=await p.evaluate(()=>{
     const o=[yaw,pitch];yaw+=.61;pitch=.33;$('note').style.visibility='hidden';$('wash').style.opacity=0;renderSand();return o
    });
    await p.screenshot({path:process.env.SHOTS+'/'+look+'-'+name+'.png',timeout:90000});
    await p.evaluate(([a,b])=>{yaw=a;pitch=b},old);
   }

   await p.evaluate(()=>{window.marked=foe(0,15)});
   await tap('copper-action');
   const ready=await p.evaluate(()=>{
    F(1);
    return [Play.strayPose()?.arms?.[1]?.[0],Play.save.stray.uses,marked.hp];
   });
   assert(ready[0]<-2.9&&ready[1]===25&&ready[2]===62,JSON.stringify(ready));
   await shot('01-blade-ready');
   const blade=await p.evaluate(()=>{
    F(8);renderSand();
    return {knives:prefix('sand-knife-'),tracks:prefix('sand-track-'),arms:Play.strayPose()?.arms};
   });
   assert(blade.knives===1&&blade.tracks>0&&blade.arms[1][0]>-1.4,JSON.stringify(blade));
   await shot('02-blade-cut');
   const mark=await p.evaluate(()=>{
    F(32);renderSand();
    return {hp:marked.hp,track:prefix('sand-track-'),knife:prefix('sand-knife-')};
   });
   assert(mark.hp<62&&mark.track>=2&&!mark.knife,JSON.stringify(mark));
   await shot('03-dark-furrow');
   assert(await p.evaluate(()=>{F(145);renderSand();return prefix('sand-track-')===0}));

   await p.evaluate(()=>{readySand(42);window.marked=foe(0,10);window.stormStart={x:marked.x,z:marked.z}});
   const charge=await start('copper-action');
   await p.waitForTimeout(550);
   const palm=await p.evaluate(()=>{F(1);renderSand();return {seen:see('sand-palm'),size:raw('sand-palm')[0]?.size}});
   assert(palm.seen&&palm.size>.20,JSON.stringify(palm));
   await shot('04-tornado-palm');
   await release(charge,550);
   const storm=await p.evaluate(()=>{F(22);renderSand();return {seen:see('sand-tornado'),hp:marked.hp,travel:Math.hypot(marked.x-stormStart.x,marked.z-stormStart.z)}});
   assert(storm.seen&&storm.hp<62&&storm.travel>5,JSON.stringify(storm));
   await shot('05-tornado-travel');

   await p.evaluate(()=>{readySand(56);window.from=Play.me()});
   await tap('copper-action-2');
   const slip=await p.evaluate(()=>{F(8);renderSand();const s=Play.strayPose();return {live:see('sand-slip'),phase:s?.phase,busy:Play.strayBusy()}});
   assert(slip.live&&slip.busy&&slip.phase>.3,JSON.stringify(slip));
   await shot('06-travel-dune');
   const reform=await p.evaluate(()=>{F(15);renderSand();return {seen:see('sand-helix'),phase:Play.strayPose()?.phase,busy:Play.strayBusy(),travel:Play.far(from.x,from.z)}});
   assert(reform.seen&&reform.phase>.81&&!reform.busy&&reform.travel>10,JSON.stringify(reform));
   await shot('07-reform');

   await p.evaluate(()=>{readySand(35);window.marked=foe(3,9)});
   const pit=await start('copper-action-2');
   await p.waitForTimeout(515);await release(pit,515);
   const early=await p.evaluate(()=>{F(3);renderSand();return {seen:see('sand-pit'),radius:raw('sand-pit')[0]?.spread,tilt:Play.strayPose()?.tilt}});
   assert(early.seen&&early.radius<.35&&early.tilt>.2,JSON.stringify(early));
   await shot('08-hand-to-ground');
   const wide=await p.evaluate(()=>{F(21);renderSand();return {radius:raw('sand-pit')[0]?.spread,slow:marked.slowBy,ring:raw('sand-pit')[0]?.ring}});
   assert(wide.radius===1&&wide.slow<1&&wide.ring>=14,JSON.stringify(wide));
   await shot('09-dry-cracks');
   assert(await p.evaluate(()=>{F(190);renderSand();return !see('sand-pit')}));

   const immune=await p.evaluate(()=>{
    readySand();const P=Play,f=foe(1,7);P.hurt(1,'Enemy attack.',{from:f});F(6);renderSand();
    return {hp:P.save.hp,limit:P.hearts(),flinch:!!P.cutlassFlinch,holes:vista.elementHoles,rims:prefix('sand-wound-')};
   });
   assert(immune.hp===immune.limit&&!immune.flinch&&immune.holes===1&&immune.rims===1,JSON.stringify(immune));
   await shot('10-punch-cutout');
   const volley=await p.evaluate(()=>{
    readySand(44);const P=Play,m=P.me();
    for(const [x,h] of [[-.45,2.4],[.1,3.0],[.46,4.3]])P.shot(m.x+x,m.z-8,m.x+x,m.z,{y:h,v:55,r:2.2});
    F(7);renderSand();
    return {hp:P.save.hp,limit:P.hearts(),holes:vista.elementHoles,air:P.shots.length,flinch:!!P.cutlassFlinch};
   });
   assert(volley.hp===volley.limit&&volley.holes===3&&volley.air===0&&!volley.flinch,JSON.stringify(volley));
   await shot('11-volley-cutouts');
   assert(await p.evaluate(()=>{F(42);renderSand();return !vista.elementHole&&!prefix('sand-wound-')}));
   assert(await p.evaluate(()=>{const P=Play;P.safe=0;P.hurt(1,'The sea broke over you.',{from:foe(0,5)});return P.save.hp<P.hearts()}));

   const meeting=await p.evaluate(()=>{
    readySand();const P=Play,f=foe(0,5);
    window.meetingFoe=f;
    $('copper-action').addEventListener('pointerdown',()=>P.hurt(1,'Enemy attack.',{from:f}),{once:true});
    return f.hp;
   });
   const keyed=await start('copper-action',false);
   await release(keyed,55,false);
   const answered=await p.evaluate(()=>{F(5);renderSand();return {hp:meetingFoe.hp,uses:Play.save.stray.uses,tracks:prefix('sand-track-')}});
   assert(answered.hp<meeting&&answered.uses===25&&answered.tracks>0,JSON.stringify(answered));
   await shot('12-meeting');
   assert.deepEqual(errors,[]);
   console.log('PASS',look,JSON.stringify({ready,blade,mark,palm,storm,slip,reform,early,wide,immune,volley,answered}));
   await p.close();
  }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
