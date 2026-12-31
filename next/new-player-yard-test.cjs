// Independent QC for 131: gameplay uses ordinary tick and physical pier.
const {chromium}=require('playwright'), assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try {
 for(const [look,width,height,door] of [['painted',844,390,'adventure'],['real',390,844,'pirate'],['painted',844,390,'marine']].filter(r=>!process.env.DOORS||process.env.DOORS.split(',').includes(r[3]))){
  const p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true});p.setDefaultTimeout(90000);
  await p.addInitScript(door=>{
   window.requestAnimationFrame=()=>0;
   const key=door==='adventure'?'pirate-next.play.v1':'pirate-next.play.'+door+'.v1';
   localStorage.setItem(key,JSON.stringify({v:1,name:'Rin',side:door,coins:0,hp:5,strands:0,tales:{}}));
  },door);
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.goto('http://127.0.0.1:'+(process.env.PORT||8770)+'/?look='+look+'&voyage='+door,{timeout:90000});
  await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista,{},{timeout:90000});
  const r=await p.evaluate(()=>{
   const P=Play;P.fade=m=>m();P.tale.leave();P.tale.land=()=>{};
   let clock=60000;
   const tick=()=>{for(let i=0;i<24&&P.talking;i++)P.ui.next(true);P.foes=[];P.safe=9;dx=dy=0;clock+=33.4;step(1/30,clock);P.tick(1/30,clock)};
   const settle=()=>{/* stage the pirate after the burning-cutter opening, before any island completion */if(P.door==='pirate'){P.burning.on=0;P.save.arc={ch:1,i:0,flags:{}};P.ship.aboard=false}if(P.cave)P.leaveCave();P.ship.trip=P.ship.deck=P.ship.moor=null;P.ashore(P.isle('Copperlight'));P.panel=false;P.talking=false;P.fading=false;P.ship.sync();tick();tick()};
   settle();
   const island=P.isle('Copperlight'),g=P.ship.gangway;if(!g)throw Error('No gangway: '+JSON.stringify({land:P.land()?.name,busy:P.busy(),on:P.on,ship:P.ship.island?.name,cave:P.cave?.name,player:{x:player.x,y:player.y},aboard:P.ship.aboard}));P.save.strands=0;P.save.tales={};
   const query=()=>{tick();tick();return P.near?.label||'none'};
   const spot=(rs,expect)=>{for(const r of rs)for(let k=0;k<24;k++){
    const x=g.x+r*Math.cos(k*Math.PI/12),y=g.y+r*Math.sin(k*Math.PI/12);
    if(P.footAt(x,y)!==island||vista.blocked(x,y))continue;
    P.put(x,y);const label=query();if(expect(label,x,y))return {x,y,label};
   }return null};
   const fresh=[];for(const r of [8,12,18]){const a=spot([r],()=>true);if(a)fresh.push(a.label)}
   const shipPageAvailable=P.pages.ship().includes('data-shipyard');
   P.save.strands=1;
   const near=spot([8,11,14,17,19],label=>label==='Shipyard');
   const far=spot([40,50,60,70],(label,x,y)=>Math.hypot(x-island.x-island.port.x,y-island.y-island.port.z)>30);
   P.save.strands=0;P.save.tales={Petalwind:{done:1}};if(near)P.put(near.x,near.y);
   const taleDone=query();
   P.save.tales={};const afterReset=query();
   P.save.strands=1;P.put(g.x,g.y);const gangway=query();
   return {door:P.door,fresh,shipPageAvailable,near,far,taleDone,afterReset,gangway};
  });
  console.log(look,door,JSON.stringify(r));
  assert.equal(r.door,door);assert(r.fresh.length>0);assert(!r.fresh.includes('Shipyard'));assert(r.shipPageAvailable);
  assert.equal(r.near?.label,'Shipyard');assert(r.far);assert.notEqual(r.far.label,'Shipyard');
  assert.equal(r.taleDone,'Shipyard');assert.notEqual(r.afterReset,'Shipyard');assert.notEqual(r.gangway,'Shipyard');assert.deepEqual(errors,[]);
  await p.close();
 }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)});
