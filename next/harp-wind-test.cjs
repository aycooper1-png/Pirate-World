// Serve next/ on 8765. CHROME selects Chromium, SHOTS selects a screenshot folder.
const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
  for(const [width,height,look] of [[844,390,'painted'],[390,844,'real']]){
   const page=await browser.newPage({viewport:{width,height},isMobile:true,hasTouch:true});
   const errors=[];page.on('pageerror',e=>errors.push(e.message));
   await page.addInitScript(()=>{
    window.requestAnimationFrame=()=>0;
    if(sessionStorage.harpWind)return;sessionStorage.harpWind='1';
    localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Harp traveller',coins:22}));
   });
   const up=async start=>{
    await page.waitForFunction(()=>typeof Play!=='undefined'&&Play.on);
    await page.evaluate(start=>{
     const P=Play,b=P.isle('Wind Harp');let clock=30000;
     document.querySelectorAll('dialog[open]').forEach(d=>d.close());$('tip').hidden=true;
     P.panel=P.talking=false;P.wild.enabled=false;
     const sound=P.sound;window.sounds=[];
     P.sound=(key,...args)=>{window.sounds.push(key);return sound(key,...args)};
     window.Capture=()=>{frame(clock+=33.4);$('postcard').style.display='none';$('note').style.display='none'};
     window.advance=(n,follow=false)=>{
      for(let i=0;i<n;i++){
       const g=P.goal,m=P.me();
       if(follow&&g?.x!=null&&P.far(g.x,g.z)>1.4){
        const a=Math.atan2(g.x-m.x,m.z-g.z)-yaw;
        priorInput=null;dx=Math.sin(a)*.62;dy=-Math.cos(a)*.62;
       }else dx=dy=0;
       clock+=33.4;step(.0334,clock);P.tick(.0334,clock);
      }
      dx=dy=0;
     };
     window.read=()=>{
      const props=[];P.tale.current.step.draw?.(props,clock/1000);
      const k=props.find(o=>o.id==='harp-kiri'),arrow=props.find(o=>o.id==='harp-wind-arrow');
      return {text:P.goal?.text,count:P.goal?.count,step:P.tale.current.def.do,height:k&&k.y-P.ground(k.x,k.z),lines:props.filter(o=>o.id.startsWith('harp-string-')).length,direction:arrow?.rot,sound:sounds.at(-1),position:P.me()};
     };
     if(start){
      P.tale.leave();const q=P.at('harp',b);P.put(q.x,q.z);vista.landAt(player);
      P.save.reached[b.name]=1;P.save.tales[b.name]={i:4,flags:{arrived:1}};P.tale.land(b);advance(3);
      const g=P.goal;P.put(g.x,g.z);advance(3);
     }else advance(5);
    },start);
   };
   const shot=async label=>{
    if(!process.env.SHOTS)return;
    await page.evaluate(()=>Capture());
    await page.screenshot({path:process.env.SHOTS+'/029-harp-live-'+look+'-'+width+'-'+label+'.jpg',quality:85,timeout:90000});
   };
   const act=async()=>{
    const button=page.locator('#act');
    assert.equal(await button.textContent(),'Take the string');await button.tap();
   };
   const until=async (prefix,follow)=>{
    const state=await page.evaluate(({prefix,follow})=>{
     let n=0;while(n++<360&&!Play.goal?.text?.startsWith(prefix))advance(1,follow);
     return {...read(),n};
    },{prefix,follow});
    assert(state.text?.startsWith(prefix),JSON.stringify(state));
    return state;
   };
   await page.goto('http://localhost:8765/?look='+look,{waitUntil:'domcontentloaded'});
   await up(true);await act();await until('Walk away',false);
   const initial=await page.evaluate(()=>read());
   assert(initial.height>13&&initial.lines===8);
   await page.evaluate(()=>{advance(26);Play.keep()});
   assert.equal((await page.evaluate(()=>read())).height,initial.height);
   await page.reload({waitUntil:'domcontentloaded'});await up(false);
   assert.equal((await page.evaluate(()=>read())).lines,0);
   await act();
   let warning=await until('Get ready',true);
   assert.equal(warning.sound,'note');assert(warning.lines===8);
   await shot('warning');
   await until('Walk with',false);
   const beforeMiss=await page.evaluate(()=>read());
   await until('Walk back',false);
   const missed=await page.evaluate(()=>read());
   assert(missed.count==='0 of 3 gusts'&&Math.hypot(missed.position.x-beforeMiss.position.x,missed.position.z-beforeMiss.position.z)>2);
   await until('Walk away',true);
   const winds=[];
   for(let round=0;round<3;round++){
    warning=await until('Get ready',true);winds.push(warning.direction);
    await until('Walk with',false);
    const slack=await until('Hold the slack',true);
    if(round===1)await shot('gust');
    assert(slack.height<initial.height-round*2.5);
    if(round<2){
     const success=await until('Walk back',false);
     assert.equal(success.count,(round+1)+' of 3 gusts');
     await until('Walk away',true);
    }else{
     await page.evaluate(()=>advance(90));
     assert.equal(await page.evaluate(()=>Play.tale.current.def.do),'chase');
    }
   }
   assert(winds.every(Number.isFinite)&&new Set(winds.map(n=>Math.round(n*10))).size===3);
   assert.deepEqual(errors,[]);
   console.log(look,width,height,'touch takes the line, standing still makes no progress, reload restarts, a missed gust drags, all three wind directions lower Kiri and open the chase');
   await page.close();
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
