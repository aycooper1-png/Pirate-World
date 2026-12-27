// A test-only registration on the real Sunspill world. Serve next/ on PORT.
const assert = require('node:assert/strict');
const {chromium} = require('playwright');

async function test() {
 const browser = await chromium.launch({executablePath:process.env.CHROME,
  args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try {
  for(const [look,width,height] of [['painted',844,390],['real',390,844]]) {
   const page = await browser.newPage({viewport:{width,height},isMobile:true,hasTouch:true});
   const errors = [];
   page.on('pageerror',e=>errors.push(e.message));
   await page.addInitScript(()=>{
    window.requestAnimationFrame=()=>0;
    if(!sessionStorage.driftSeed){
     sessionStorage.driftSeed='1';
     localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Rin',coins:40,hp:5,hull:6}));
    }
   });
   async function open(reload=false) {
    if(reload)await page.reload({timeout:90000});
    else await page.goto('http://localhost:'+(process.env.PORT||8765)+'/?voyage=adventure&look='+look,{timeout:90000});
    await page.waitForFunction(()=>typeof Play!=='undefined' && Play.on && !!vista);
    await page.addScriptTag({url:'/play/driftgrain.js'});
    await page.evaluate(()=>{
     const P = Play;
     P.fade = move=>move();P.tale.leave();P.tale.land=()=>{};
     P.ashore(P.isle('Sunspill'));P.ship.sync();P.foes=[];P.safe=60;
     P.talking=P.panel=P.fading=false;
     for(const dialog of document.querySelectorAll('dialog[open]'))dialog.close();
     document.body.classList.remove('talking','panel');
     $('tip').hidden=true;if(P.wild)P.wild.enabled=false;
     window.origin=driftgrainOrigin(P,()=>true);P.parts.push(window.origin);
     let time=20000;
     window.advance=()=>{step(1/30,time+=33.4);P.tick(1/30,time)};
     window.approach=(kind,index)=>{
      const q=origin.sites();if(!q)throw Error('No surveyed dry site on Sunspill');
      const p=kind==='flags'?q.flags[index]:q[kind];
      P.put(p.x,p.z);vista.landAt(player);advance();frame(time+=34);
      return P.near?.label;
     };
     vista.landAt(player);advance();
    });
   }
   async function tap(locator) {
    const box=await locator.boundingBox();assert(box,'expected a visible touch control');
    await page.touchscreen.tap(box.x+box.width/2,box.y+box.height/2);
   }
   async function choice(name) {
    await page.evaluate(()=>{for(let i=0;i<12&&Play.talking&&!$('choices').childElementCount;i++)Play.ui.next(true)});
    await page.waitForTimeout(340);
    await tap(page.getByRole('button',{name,exact:true}));
    await page.evaluate(()=>advance());
   }
   async function guide() {
    assert.equal(await page.evaluate(()=>approach('guide')),'Speak to Ista');
    await tap(page.locator('#act'));
   }
   const progress = () => page.evaluate(()=>[Play.save.flags.driftgrainClues||0,!!origin.point()]);
   await open();
   assert.deepEqual(await progress(),[0,false]);
   let location=await page.evaluate(()=>{
    const q=origin.sites(),p=Play.shore(Play.land());
    return q && {distance:Math.hypot(p.x-q.gauge.x,p.y-q.gauge.z),dry:[...q.flags,q.gauge,q.guide,q.slot].every(p=>
     islandAt(p.x,p.z)===Play.land()&&!Play.wade(p.x,p.z)&&!vista.solid(p.x,p.z,1.1))};
   });
   assert(location?.dry && location.distance>150,JSON.stringify(location));
   assert.notEqual(await page.evaluate(()=>approach('flags',2)),'Read quarry flag 3');
   const tale=await page.evaluate(()=>JSON.stringify(Play.save.tales));
   for(let i=0;i<3;i++){
    assert.equal(await page.evaluate(i=>approach('flags',i),i),'Read quarry flag '+(i+1));
    await tap(page.locator('#act'));
    assert.deepEqual(await progress(),[i+1,false]);
   }
   await guide();await choice('Facing into the wind.');assert.deepEqual(await progress(),[3,false]);
   await guide();await choice('On the sheltered side.');assert.deepEqual(await progress(),[4,true]);
   assert.equal(await page.evaluate(()=>JSON.stringify(Play.save.tales)),tale);
   await open(true);assert.deepEqual(await progress(),[4,true]);
   assert.deepEqual(errors,[]);
   console.log('PASS',look,width,height,'surveyed dry Sunspill, three flags, wrong and correct answers, real reload, tale preserved',location);
   await page.close();
  }
 }finally{await browser.close()}
}
test().catch(e=>{console.error(e);process.exitCode=1});
