// Run next/ on port 8765. Set CHROME to Chromium and optionally SHOTS to a folder.
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox']});
 try{
  for(const look of ['painted','real'])for(const [width,height] of [[844,390],[390,844]]){
   const p=await b.newPage({viewport:{width,height},isMobile:true,hasTouch:true});
   try{
    const errors=[];p.on('pageerror',e=>errors.push(e.message));
    const url='http://localhost:8765/tools/knockseed-floor.html?look='+look;
    await p.goto(url);
    const button=p.locator('#seed'),rect=await button.boundingBox();
    assert(rect.height>=44);
    const point={x:rect.x+rect.width/2,y:rect.y+rect.height/2};
    await p.touchscreen.tap(point.x,point.y);
    assert.match(await p.locator('#note').textContent(),/Seed set/);
    await p.waitForFunction(()=>document.querySelector('#note').textContent.includes('rubble breaks'));
    await p.goto(url);
    const cd=await p.context().newCDPSession(p);
    await cd.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[point]});
    await p.waitForTimeout(470);
    await cd.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
    assert.match(await p.locator('#note').textContent(),/Fivefold Breakwater/);
    if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/038-knockseed-'+look+'-'+width+'.jpg',quality:87});
    await p.waitForFunction(()=>document.querySelector('#note').textContent.includes('knocked back'));
    assert.deepEqual(errors,[]);
    console.log(look,width,height,'tap opens the rubble, held touch arms the Fivefold and knocks the guard back');
   }finally{await p.close()}
  }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
