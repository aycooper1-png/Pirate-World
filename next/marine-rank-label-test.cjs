// Serve next/ on 8765. CHROME selects Chromium, SHOTS selects a screenshot folder.
const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swshader']});
 try{
  for(const [width,height,look] of [[844,390,'painted'],[390,844,'real']]){
   const page=await browser.newPage({viewport:{width,height},isMobile:true,hasTouch:true});
   const errors=[];page.on('pageerror',e=>errors.push(e.message));
   await page.addInitScript(()=>{
    window.requestAnimationFrame=()=>0;
    if(sessionStorage.rankLabels)return;sessionStorage.rankLabels='1';
    localStorage.setItem('pirate-next.voyage','marine');
    localStorage.setItem('pirate-next.play.marine.v1',JSON.stringify({v:1,name:'Cadet Wren',side:'marine'}));
   });
   await page.goto('http://localhost:8765/?look='+look);
   const load=async()=>{
    await page.waitForFunction(()=>typeof Play!=='undefined'&&Play.on);
    await page.evaluate(()=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());$('tip').hidden=true;Play.talking=Play.panel=false});
   };
   await load();
   const banner=page.locator('.service h2');
   const log=async()=>{
    await page.locator('#logb').tap();
    await banner.waitFor();
    return banner.textContent();
   };
   const shot=async()=>{
    if(!process.env.SHOTS)return;
    await page.evaluate(()=>vista(30000,Play.land(),yaw,pitch,false));
    await page.screenshot({path:process.env.SHOTS+'/034-rank-label-'+look+'-'+width+'.jpg',quality:83,timeout:90000});
   };
   assert.equal(await log(),process.env.BASELINE?'Recruit Cadet Wren':'Recruit Wren');
   await shot();
   await page.evaluate(()=>Play.ui.close());
   const names=await page.evaluate(()=>{
    const P=Play,original=P.save.name;
    const result=[P.named('Captain {name}'),P.named('Welcome, {name}')];
    for(const name of ['CAPTAIN Cadet Wren','Mateo <West>','Captain']){
     P.save.name=name;result.push(P.named('Recruit {name}'));
    }
    P.save.name=original;
    return result;
   });
   if(!process.env.BASELINE)assert.deepEqual(names,['Captain Wren','Welcome, Cadet Wren','Recruit Wren','Recruit Mateo <West>','Recruit']);
   await page.evaluate(()=>{Play.promote(2);Play.keep()});
   await page.reload();await load();
   assert.equal(await log(),process.env.BASELINE?'Lieutenant Cadet Wren':'Lieutenant Wren');
   assert.equal(await page.evaluate(()=>Play.save.name),'Cadet Wren');
   assert.deepEqual(errors,[]);
   console.log(look,width,height,'touch Log shows the current rank; name and promotion survive reload');
   await page.close();
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
