const { chromium } = require('playwright');
const assert = require('node:assert/strict');

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try {
  for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
   const page=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true});
   const errors=[];
   page.on('pageerror',error=>errors.push(error.message));
   await page.addInitScript(()=>{
    window.requestAnimationFrame=()=>0;
    localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Trim tester',coins:20,strands:8}));
   });
   await page.goto('http://127.0.0.1:'+(process.env.PORT||8777)+'/?look='+look);
   await page.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista,{}, {polling:100});
   await page.evaluate(()=>{
    const P=Play,b=P.isle('Petalwind');
    P.fade=middle=>middle();P.tale.leave();P.tale.land=()=>{};P.sea.clear();
    let z=b.y+b.h*1.3;
    while(islandAt(b.x,z)) z+=180;
    P.put(b.x,z);
    Object.assign(P.ship,{x:b.x,y:z,course:0,aboard:true,gangway:null,moor:null,deck:null,trip:null,speed:0});
    P.helm.windAt=()=>0;
    window.checkFrames=n=>{
     for(let i=0;i<n;i++){
      const t=40000+P.time*1000+34;
      step(1/30,t);P.tick(1/30,t);hud(player.x,player.y,P.land());
     }
    };
    checkFrames(3);
   });
   const range=page.getByRole('slider',{name:'Sail trim'});
   assert.equal(await range.isVisible(),true);
   assert.equal(await page.locator('#fast-option').count(),0);
   const layout=await page.evaluate(()=>{
    const slider=$('sail').getBoundingClientRect();
    const clear=id=>{const el=$(id);if(el.hidden)return true;const r=el.getBoundingClientRect();return slider.right<=r.left||r.right<=slider.left||slider.bottom<=r.top||r.bottom<=slider.top};
    return clear('hit')&&clear('act');
   });
   assert(layout,'The slider clears Cannon and the prompt');
   const touchSetting=async(pct)=>{
    const r=await range.boundingBox();
    const vertical=await range.evaluate(el=>getComputedStyle(el).writingMode.startsWith('vertical'));
    assert(vertical);
    const value=await range.evaluate(el=>Number(el.value));
    if(width<height) await page.touchscreen.tap(r.x+pct/100*r.width,r.y+r.height*.5);
    else await page.touchscreen.tap(r.x+r.width*.5,r.y+(1-pct/100)*r.height);
    const changed=await range.evaluate(el=>Number(el.value));
    assert.notEqual(changed,value);
    return changed;
   };
   const low=await touchSetting(15);await page.evaluate(()=>checkFrames(90));
   const lowSpeed=await page.evaluate(()=>Play.ship.speed);
   const high=await touchSetting(86);await page.evaluate(()=>checkFrames(90));
   const highSpeed=await page.evaluate(()=>Play.ship.speed);
   assert(high>low&&highSpeed>lowSpeed+30);
   const course=await page.evaluate(()=>Play.ship.course);
   await page.keyboard.down('d');
   await page.evaluate(()=>checkFrames(7));
   await page.keyboard.up('d');
   const after=await page.evaluate(()=>Play.ship.course);
   assert(after>course+.1);
   if(width>height){
    const cdp=await page.context().newCDPSession(page);
    const send=(type,touchPoints)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints});
    const first={x:62,y:height-57,id:1};
    const r=await range.boundingBox();
    const second={x:r.x+r.width/2,y:r.y+r.height*.72,id:2};
    const before=await page.evaluate(()=>Play.helm.sail);
    await send('touchStart',[first]);
    const moving={...first,x:first.x+38};
    await send('touchMove',[moving]);
    await send('touchStart',[moving,second]);
    await send('touchMove',[moving,{...second,y:r.y+r.height*.58}]);
    const both=await page.evaluate(()=>({stick:pointer!==null,force:Math.hypot(dx,dy),sail:Play.helm.sail}));
    await send('touchEnd',[]);
    assert(both.stick&&both.force>.15&&both.sail<before-.1,'Moving the slider preserves the first thumb and changes trim');
    await cdp.detach();
   }
   assert.deepEqual(errors,[]);
   console.log(look,JSON.stringify({low,high,lowSpeed,highSpeed,course,after}));
   await page.close();
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
