// Serve next/ on 8765. CHROME selects Chromium, SHOTS selects the screenshot folder.
const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
  for(const look of ['painted','real'])for(const [width,height] of [[844,390],[390,844]]){
   const page=await browser.newPage({viewport:{width,height},isMobile:true,hasTouch:true});
   const errors=[];page.on('pageerror',e=>errors.push(e.message));
   await page.addInitScript(()=>{
    window.requestAnimationFrame=()=>0;
    if(sessionStorage.yesterday)return;sessionStorage.yesterday='1';
    localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Dewi’s passenger',coins:31}));
   });
   const open=async reload=>{
    if(reload)await page.reload({waitUntil:'load'});else await page.goto('http://localhost:8765/?look='+look);
    await page.waitForFunction(()=>typeof Play!=='undefined'&&Play.on);
    await page.evaluate(()=>{
     const P=Play;
     document.querySelectorAll('dialog[open]').forEach(d=>d.close());$('tip').hidden=true;
     P.panel=P.talking=false;let clock=3e4;
     const flow=vista.flow;window.riverState=null;
     vista.flow=(rows,time,tint,reflection)=>{
      window.riverState=rows&&{rows:rows.length,width:Math.max(...rows.map(row=>row[4])),...reflection};
      return flow(rows,time,tint,reflection)
     };
     window.advance=(n,draw=false)=>{
      for(let i=0;i<n;i++){clock+=33.4;if(draw)frame(clock);else{step(.0334,clock);P.tick(.0334,clock)}}
     };
     window.pressureFrame=()=>frame(clock+=33.4);
    });
   };
   const press=async label=>{
    assert.equal(await page.locator('#act').textContent(),label);
    const p=await page.locator('#act').boundingBox();assert(p&&p.width>=44&&p.height>=42);
    await page.touchscreen.tap(p.x+p.width/2,p.y+p.height/2);
   };
   const shot=async label=>{
    if(process.env.SHOTS){
     await page.evaluate(()=>pressureFrame());
     await page.screenshot({path:process.env.SHOTS+'/029-yesterday-'+look+'-'+width+'-'+label+'.jpg',quality:86,timeout:90000});
    }
   };
   await open(false);
   await page.evaluate(()=>{
    const P=Play,b=P.isle('Greenhook'),p=P.at('ruins',b);
    P.tale.leave();P.put(p.x,p.z);vista.landAt(player);
    P.save.reached[b.name]=1;P.save.tales[b.name]={i:5,flags:{arrived:1}};
    P.tale.land(b);advance(3);
   });
   if(process.env.BEFORE){
    await shot('before');
    const state=await page.evaluate(()=>Play.tale.current?.def?.do);
    assert.equal(state,'order');await page.close();continue
   }
   if((look==='painted'&&width===844)||(look==='real'&&width===390))await shot('dock');
   await press('Board the ferry');
   await page.evaluate(()=>advance(37));
   await shot('crossing');
   const first=await page.evaluate(()=>{
    const P=Play;advance(53);pressureFrame();const f=P.ride;
    P.keep();
    return {from:f.from,position:JSON.parse(localStorage.getItem('pirate-next.play.v1')).pos,
     drift:Math.hypot(player.x-f.from.x,player.y-f.from.y),solid:vista.solid(player.x,player.y,2),
     premature:P.near?.label==='Ring the ferry bell',index:f.index,water:window.riverState,deck:P.ground(player.x,player.y)+f.h};
   });
   assert(first.drift>7&&!first.solid&&!first.premature&&first.index===0,JSON.stringify(first));
   assert.deepEqual(first.position,first.from);
   if(!process.env.BASELINE){
    assert(first.water?.rows>=9&&first.water.width>6&&first.water.opacity<.7,JSON.stringify(first.water));
    assert(first.deck-first.water.level>.9&&first.deck-first.water.level<1.8);
   }
   await open(true);
   const reload=await page.evaluate(()=>{advance(5);pressureFrame();const P=Play;return {i:P.save.tales.Greenhook.i,pos:P.me(),aboard:!!P.ride,water:window.riverState}});
   assert.equal(reload.i,5);assert.equal(reload.aboard,false);
   assert.equal(reload.water,null);
   assert(Math.hypot(reload.pos.x-first.from.x,reload.pos.z-first.from.y)<.01);
   await press('Board the ferry');
   for(let i=0;i<3;i++){
    const gate=await page.evaluate(expected=>{
     const P=Play;let j=0,bad=0,maximum=0;
     while(P.near?.label!=='Ring the ferry bell'&&j++<320){
      advance(1);bad+=Number(P.land()?.name!=='Greenhook'||vista.solid(player.x,player.y,2));
      maximum=Math.max(maximum,Math.hypot(player.x-P.ride.from.x,player.y-P.ride.from.y));
     }
     return {i:P.ride.index,j,bad,maximum,open:P.near?.label==='Ring the ferry bell',expected}
    },i);
    assert(gate.open&&gate.i===i&&gate.bad===0&&gate.maximum>7,JSON.stringify(gate));
    if(i===1)await shot('bell');
    await press('Ring the ferry bell');
   }
   const end=await page.evaluate(first=>{
    advance(5);const P=Play,m=P.me();
    return {i:P.save.tales.Greenhook.i,ride:!!P.ride,hour:P.hour,step:P.tale.current?.def?.do,d:Math.hypot(m.x-first.x,m.z-first.y),water:window.riverState};
   },first.from);
   assert.deepEqual(end,{i:6,ride:false,hour:null,step:'below',d:0,water:null});
   assert.deepEqual(errors,[]);
   console.log(look,width,height,'ferry moves on clear ground, real touch rings three times, reload restarts safely and existing Yesterday door advances');
   await page.close();
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
