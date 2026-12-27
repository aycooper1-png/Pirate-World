// Serve next/ on 8765. CHROME selects Chromium. SHOTS names an optional picture folder.
const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
  for(const look of ['painted','real'])for(const [width,height] of [[844,390],[390,844]]){
   const page=await browser.newPage({viewport:{width,height},isMobile:true,hasTouch:true});
   const errors=[];page.on('pageerror',e=>errors.push(e.message));
   await page.addInitScript(()=>{
    window.requestAnimationFrame=()=>0;
    localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Echo chaser',coins:31}));
   });
   await page.goto('http://localhost:8765/?look='+look);
   await page.waitForFunction(()=>typeof Play!=='undefined'&&Play.on);
   await page.evaluate(()=>{
    const P=Play,b=P.isle('Bellwater');
    document.querySelectorAll('dialog[open]').forEach(d=>d.close());$('tip').hidden=true;P.panel=P.talking=false;
    let clock=3e4;
    window.F=(n,draw=false)=>{for(let i=0;i<n;i++){clock+=33.4;if(draw)frame(clock);else{step(.0334,clock);P.tick(.0334,clock)}}};
    P.tale.leave();const q=P.at('town2+20+30',b);P.put(q.x,q.z);vista.landAt(player);
    P.save.reached.Bellwater=1;P.save.tales.Bellwater={i:1,flags:{arrived:1}};P.tale.land(b);F(4);
    window.here=P.me();
    window.props=()=>{const l=[];P.tale.current.step.draw(l);return l};
    window.travel=(q,maximum)=>{
     let i=0;
     while(P.far(q.x,q.z)>3&&i++<maximum){
      const m=P.me(),a=Math.atan2(q.x-m.x,-(q.z-m.z))-yaw;
      priorInput=null;dx=-Math.sin(a)*.58;dy=Math.cos(a)*.58;F(1);
     }
     dx=dy=0;return P.far(q.x,q.z)
    }
   });
   const action=page.locator('#act');assert.equal(await action.textContent(),'Meet your reflection');
   await action.tap();
   const wrong=await page.evaluate(()=>{
    const P=Play;F(3);const l=props(),q=l.find(o=>o.id==='bellwater-far'),edge=l.find(o=>o.id==='bellwater-divider');
    here={x:(edge.x+edge.x2)/2,z:edge.z};P.put(q.x,q.z);F(27);
    const count=P.goal.count;P.put(here.x,here.z);F(2);
    return {count,flipped:P.steer([.5,.25])[0]<0}
   });
   assert.deepEqual(wrong,{count:'0 of 3',flipped:true});
   for(let i=0;i<3;i++){
    const r=await page.evaluate(()=>{
     const P=Play,q=props().find(o=>o.id==='bellwater-near'),f=props().find(o=>o.id==='bellwater-far');
     const d=travel(q,180),echo=props().find(o=>o.id==='bellwater-reflection');
     return {d,echo:echo&&Math.hypot(echo.x-f.x,echo.z-f.z),dry:P.land()?.name,count:P.goal.count};
    });
    assert(r.d<=3&&r.echo<=3&&r.dry==='Bellwater'&&r.count===i+' of 3',JSON.stringify(r));
    if(i===1){
     const view=await page.evaluate(()=>{
      const P=Play,m=P.me(),far=props().find(o=>o.id==='bellwater-far');
      const toward=Math.atan2(far.x-m.x,m.z-far.z),prior=yaw;
      hold=.25;F(1);
      const respectedManualCamera=yaw===prior;
      hold=0;F(12);F(1,true);
      const behind=[10,15,20,25,30].every(d=>!vista.solid(m.x-Math.sin(yaw)*d,m.z+Math.cos(yaw)*d,2));
      return {respectedManualCamera,behind,offset:Math.abs(P.turn(yaw,toward))};
     });
     if(!process.env.BASELINE)assert(view.respectedManualCamera&&view.behind&&view.offset<.48,JSON.stringify(view));
    }
    if(i===1&&process.env.SHOTS){
     await page.screenshot({path:process.env.SHOTS+'/029-bell-reflection-'+look+'-'+width+'.jpg',quality:85,timeout:90000});
    }
    await page.evaluate(()=>{F(27);if(Play.save.tales.Bellwater.i===1){Play.put(here.x,here.z);F(2)}});
   }
   assert.equal(await page.evaluate(()=>Play.tale.current.def.do),'sail');
   assert.equal(await page.evaluate(()=>Play.save.tales.Bellwater.i),2);
   assert.deepEqual(errors,[]);
   console.log(look,width,height,'wrong bank refused, real flipped movement aligned three echoes and the sea soundings opened',process.env.BASELINE?'(baseline)':'with a clear second-ring camera');
   await page.close();
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
