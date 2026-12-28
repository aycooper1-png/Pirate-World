const {chromium}=require('playwright');
const assert=require('node:assert/strict');

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
  for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
   const p=await browser.newPage({viewport:{width,height},isMobile:true,hasTouch:true}),errors=[];
   p.on('pageerror',e=>errors.push(e.message));
   p.on('console',e=>{if(e.type()==='error')errors.push(e.text())});
   await p.addInitScript(()=>{
    window.requestAnimationFrame=()=>0;
    localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Rin',coins:40,hp:5,hull:6}));
   });
   await p.goto('http://localhost:'+(process.env.PORT||8765)+'/?voyage=adventure&look='+look,{timeout:90000,waitUntil:'domcontentloaded'});
   await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista?.stage);
   const results=await p.evaluate(async()=>{
    const {breakwaterRoomPlan,breakwaterDoors}=await import('/play/garrison-room-layout.js');
    const P=Play,b=P.isle('Lark Quay'),site=b.sites.find(o=>o.kind==='fort');let clock=20000;
    P.ashore(b);P.ship.sync();P.ui.close();P.panel=P.talking=false;
    const tick=()=>{P.panel=P.talking=false;clock+=33.4;step(1/30,clock);P.tick(1/30,clock)};
    const steer=(x,z,n)=>{
     for(let i=0;i<n;i++){
      const m=P.me(),a=Math.atan2(x-m.x,-(z-m.z));if(Math.hypot(x-m.x,z-m.z)<.6)break;
      yaw=a;priorInput=null;dx=0;dy=-.47;tick();
     }
     dx=dy=0;held.clear();tick();
    };
    tick();
    const results=[];
    for(const [id,door] of Object.entries(breakwaterDoors)){
     const plan=breakwaterRoomPlan(id),x=b.x+site.x+door.u,z=b.y+site.z+door.v+3.6;
     P.put(x,z);P.ship.sync();tick();
     const clearDoor=!vista.solid(x,z,.9);
     P.enterCave(b,{name:plan.rooms[0].name,theme:'temple',plan});
     const solid=plan.fixtures.every(o=>P.cave.solid(o.x,o.z));
     const inside=plan.rooms[1];steer(inside.x,inside.z,180);
     const m=P.me(),arrived=Math.hypot(m.x-inside.x,m.z-inside.z)<1;
     frame(clock+=34);
     const rendered=!!vista.stage.below&&vista.stage.below.g.children.length>plan.fixtures.length;
     steer(plan.exit.x,plan.exit.z,180);
     const back=Math.hypot(P.me().x-plan.exit.x,P.me().z-plan.exit.z)<1;
     P.leaveCave();
     results.push({id,rooms:plan.rooms.map(r=>r.name),clearDoor,solid,arrived,rendered,back,returned:Math.hypot(player.x-x,player.y-z)<.01&&!P.cave});
    }
    return results;
   });
   if(process.env.SHOTS){
    for(const r of results){
     await p.evaluate(async id=>{
      const {breakwaterRoomPlan}=await import('/play/garrison-room-layout.js');
      const plan=breakwaterRoomPlan(id),P=Play;
      P.enterCave(P.isle('Lark Quay'),{name:plan.rooms[0].name,theme:'temple',plan});
      $('note').classList.remove('on');
      const point=plan.rooms[1];
      P.put(point.x,point.z+1.5);yaw=0;pitch=.52;zoom=.85;eyes=false;
      frame(performance.now()+40000);
     },r.id);
     await p.screenshot({path:process.env.SHOTS+'/031h-'+look+'-'+r.id+'.png',timeout:90000});
     await p.evaluate(()=>Play.leaveCave());
    }
   }
   console.log(look,JSON.stringify(results));
   assert.equal(results.length,2);
   for(const r of results)assert(r.clearDoor&&r.solid&&r.arrived&&r.rendered&&r.back&&r.returned,JSON.stringify(r));
   assert.deepEqual(errors,[]);
   await p.close();
  }
 }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
