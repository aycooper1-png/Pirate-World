const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {mkdirSync}=require('node:fs');
const {join}=require('node:path');
if(process.env.SHOTS)mkdirSync(process.env.SHOTS,{recursive:true});

(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
  for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
   const p=await b.newPage({viewport:{width,height},isMobile:true,hasTouch:true}),errors=[];
   p.on('pageerror',e=>errors.push(e.message));
   await p.addInitScript(()=>{
    window.requestAnimationFrame=()=>0;if(sessionStorage.seed)return;sessionStorage.seed=1;
    localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Rin',coins:40,hp:5,hull:6}));
   });
   const open=async()=>{
    await p.goto('http://localhost:'+(process.env.PORT||8765)+'/?voyage=adventure&look='+look,{timeout:90000});
    await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&!!vista&&!!Play.cloudkeel);
    await p.evaluate(()=>{
     const P=Play;P.fade=f=>f();P.tale.leave();P.tale.land=()=>{};P.foes=[];P.sea.clear();
     P.panel=P.fading=P.talking=false;document.body.classList.remove('talking','panel');
     for(const d of document.querySelectorAll('dialog[open]'))d.close();
     if(P.wild)P.wild.enabled=false;$('tip').hidden=true;let ct=20000;
     window.tickCloud=n=>{for(let i=0;i<n;i++){step(1/30,ct+=33.4);P.tick(1/30,ct);}};
     window.renderCloud=()=>{frame(ct+=34);$('note').classList.remove('on')};
     window.arriveCloud=()=>{const isle=P.isle('Springtide');P.ashore(isle);P.ship.sync();vista.landAt(player);tickCloud(4);return isle};
     window.placeCloud=q=>{P.put(q.x+2,q.z+1);vista.landAt(player);tickCloud(3);renderCloud()};
     window.cloudActors=()=>{const list=[];for(const part of P.parts)part.draw?.(list,ct/1000);return list};
    });
   };
   const tap=async loc=>{
    const x=await loc.boundingBox();assert(x,'Expected visible control '+String(loc));await p.touchscreen.tap(x.x+x.width/2,x.y+x.height/2);
   };
   const interact=async text=>{
    assert.equal(await p.evaluate(()=>Play.near?.label),text);await tap(p.locator('#act'));await p.evaluate(()=>tickCloud(3));
   };
   const choose=async name=>{
    await p.evaluate(()=>{for(let i=0;i<15&&Play.talking&&!$('choices').childElementCount;i++)Play.ui.next(true)});
    await p.waitForTimeout(700);
    await tap(p.getByRole('button',{name,exact:true}));await p.evaluate(()=>tickCloud(3));
   };
   const shot=async name=>{if(process.env.SHOTS){
    await p.evaluate(()=>renderCloud());
    await p.screenshot({path:join(process.env.SHOTS,look+'-'+width+'-'+name+'.jpg'),quality:82,timeout:90000});
   }};
   await open();
   const origin=await p.evaluate(()=>{
    const P=Play,isle=arriveCloud(),site=P.cloudkeel.sites(),shore=P.shore(isle);
    if(!site)return null;
    placeCloud(site.keeper);
    return {distance:Math.hypot(site.end.x-shore.x,site.end.z-shore.y),solid:vista.solid(site.end.x,site.end.z,1.2)};
   });
   assert(origin&&origin.distance>210&&!origin.solid,JSON.stringify(origin));
   await interact('Speak to Orla');await choose('Follow the letter trail.');
   await p.evaluate(()=>placeCloud(Play.cloudkeel.sites().tag));
   await interact('Read the copper tag');
   await p.evaluate(()=>placeCloud(Play.cloudkeel.sites().end));
   await interact('Approach the resting albatross');
   await shot('cliff');
   await interact('Take Cloudkeel');
   assert.equal(await p.evaluate(()=>Play.save.stray.id),'cloudkeel');
   await interact('Leave the letter at the vaned post');
   assert.deepEqual(await p.evaluate(()=>[Play.save.coins,Play.save.flags.cloudkeelCliff]),[48,4]);

   await p.evaluate(()=>{
    const P=Play,b=arriveCloud(),from=P.shore(b);
    let found;
    for(let i=0;i<360&&!found;i++){
     const a=i*2.39996,r=39+i*.57,x=from.x+Math.sin(a)*r,z=from.y+Math.cos(a)*r,head=P.helm.windAt(x,z,P.time)+Math.PI*1.5;
     if(islandAt(x,z)!==b||vista.solid(x,z,4)||P.wade?.(x,z))continue;
     const y=P.ground(x,z),suitable=[2,7,12,17,22,27].every(d=>{
      const u=x+Math.sin(head)*d,v=z-Math.cos(head)*d;return islandAt(u,v)===b&&!vista.solid(u,v,2.5)&&!P.wade?.(u,v)&&Math.abs(P.ground(u,v)-y)<1.7;
     });
     if(suitable)found={x,z,head};
    }
    if(!found)throw Error('No open headwind fixture');
    P.put(found.x,found.z);vista.landAt(player);yaw=found.head;dir=yaw-Math.PI/2;pitch=.25;
    P.cutlassBalance=100;window.cloudFrom=P.me();tickCloud(5);renderCloud()
   });
   const action=p.locator('#copper-action');
   await tap(action);await p.evaluate(()=>tickCloud(3));
   assert(await p.evaluate(()=>Play.cloudkeel.form===1&&cloudActors().some(a=>a.kind==='cloudwings')));
   await shot('hybrid');
   await tap(action);await p.evaluate(()=>tickCloud(3));
   assert(await p.evaluate(()=>Play.cloudkeel.form===2&&cloudActors().some(a=>a.kind==='cloudbird'&&a.id==='cloudkeel-player'&&a.size===2.08)));
   await shot('albatross');
   const rect=await action.boundingBox();assert(rect);
   const session=await p.context().newCDPSession(p);
   await session.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:rect.x+rect.width/2,y:rect.y+rect.height/2}]});
   await p.waitForTimeout(620);
   await session.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
   await p.evaluate(()=>tickCloud(17));
   const flight=await p.evaluate(()=>({h:Play.cloudkeel.flight?.h,distance:Play.far(cloudFrom.x,cloudFrom.z),body:cloudActors().some(a=>a.id==='cloudkeel-player'&&a.airborne),uses:Play.save.stray.uses}));
   assert(flight.h>9&&flight.distance>8&&flight.body&&flight.uses===3,JSON.stringify(flight));
   await shot('headwind');
   await p.evaluate(()=>tickCloud(55));
   assert.equal(await p.evaluate(()=>Play.cloudkeel.flight),null);
   await p.reload({timeout:90000});await open();
   assert.deepEqual(await p.evaluate(()=>[Play.save.stray.id,Play.cloudkeel.form,Play.cloudkeel.flight,Play.save.coins]),['cloudkeel',0,null,48]);
   assert.deepEqual(errors,[]);
   console.log('PASS',look,width,height,'cliff delivery, real taps, three forms, headwind ascent, safe landing and reload');
   await p.close();
  }
 }finally{await b.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
