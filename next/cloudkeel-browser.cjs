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
   // How the power itself fights is tested in powers-test.cjs since 055.
   assert.deepEqual(errors,[]);
   console.log('PASS',look,width,height,'cliff letter, the power taken, the errand paid');
   await p.close();
  }
 }finally{await b.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
