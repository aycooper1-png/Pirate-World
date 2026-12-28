// Serve next/ on PORT. CHROME may point to any Chromium executable.
// Fixture positions, time and incoming attack are staged. All activations use touch.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {chromium}=require('playwright');

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
  const shots=process.env.SHOTS;if(shots)fs.mkdirSync(shots,{recursive:true});
  for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
   const page=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true});
   const errors=[];page.on('pageerror',err=>errors.push(err.message));
   await page.addInitScript(()=>{
    window.requestAnimationFrame=()=>0;
    if(sessionStorage.lanternTestSeed)return;
    sessionStorage.lanternTestSeed='1';
    localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,flags:{spared:1},name:'Rin',coins:40,hp:5,hull:6}));
   });
   const url='http://localhost:'+(process.env.PORT||8765)+'/?voyage=adventure&look='+look;
   const open=async reload=>{
    if(reload)await page.reload();else await page.goto(url);
    await page.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&Play.lanternstag&&vista);
    await page.evaluate(()=>{
     const P=Play;
     P.fade=move=>move();P.tale.leave();P.tale.land=()=>{};
     P.talking=P.panel=P.fading=false;
     for(const dialog of document.querySelectorAll('dialog[open]'))dialog.close();
     document.body.classList.remove('talking','panel');
     $('tip').hidden=true;P.wild.enabled=false;P.foes=[];P.safe=0;
     let time=180000;
     window.advance=(n=1,draw=false)=>{
      for(let i=0;i<n;i++){time+=33.4;step(1/30,time);P.tick(1/30,time)}
      if(draw)frame(time+=33.4);
     };
     window.place=(p,heading=0)=>{
      P.put(p.x,p.z);yaw=heading;dir=heading-Math.PI/2;pitch=.14;vista.landAt(player);
      dx=dy=0;vista.quality('lite');advance(3,true);
     };
     window.approach=(part,i)=>{
      const sites=P.lanternstag.sites();
      assertCourse(sites);
      place(part==='lamps'?sites.lamps[i]:sites[part]);
      return P.near?.label;
     };
     function assertCourse(sites){if(!sites)throw Error('No dry Stag Hill route discovered')}
     P.ashore(P.isle('Stag Hill'));P.ship.sync();vista.landAt(player);advance(3,true);
    });
   };
   const cdp=await page.context().newCDPSession(page);
   const touch=async (selector,hold=0,during)=>{
    const box=await page.locator(selector).boundingBox();assert(box,'visible control '+selector);
    const x=box.x+box.width/2,y=box.y+box.height/2;
    if(!hold&&!during){await page.touchscreen.tap(x,y);return}
    await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});
    if(during)await during();
    if(hold)await page.waitForTimeout(hold);
    await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
   };
   const approach=(kind,i)=>page.evaluate(([kind,i])=>approach(kind,i),[kind,i]);
   const snapshot=()=>page.evaluate(()=>({form:Play.lanternstag.form,spark:Play.lanternstag.spark,id:Play.save.stray.id,flags:Play.save.flags?.lanternstagTrail||0,rank:Play.save.stray.rank,balance:Play.cutlassBalance,near:Play.near?.label,distance:Play.lanternstag.feet}));
   await open(false);
   const story=await page.evaluate(()=>JSON.stringify(Play.save.tales));
   assert.notEqual(await approach('lamps',0),'Light trail lantern 1');
   assert.equal(await approach('keeper'),'Speak to the ridge keeper');await touch('#act');
   for(let i=0;i<3;i++){
    assert.equal(await approach('lamps',i),'Light trail lantern '+(i+1));await touch('#act');
    assert.equal((await snapshot()).flags,(1<<(i+2))-1);
   }
   assert.equal(await approach('cradle'),'Take Lanternstag');await touch('#act');
   assert.equal((await snapshot()).id,'lanternstag');
   assert.equal(await page.evaluate(()=>JSON.stringify(Play.save.tales)),story);
   await page.evaluate(()=>advance(2));
   await touch('#copper-action');
   assert((await snapshot()).spark>0);
   assert.equal((await snapshot()).form,false);
   await page.evaluate(()=>advance(1,true));
   if(shots)await page.screenshot({path:shots+'/'+look+'-tines.png',timeout:90000});
   const catchResult=await page.evaluate(()=>{
    const P=Play,p=P.me(),before=P.save.hp;
    const f={x:p.x+Math.sin(yaw)*4,z:p.z-Math.cos(yaw)*4,wind:1,state:'chase'};
    const open=[-1,1].some(sign=>!vista.solid(p.x+Math.cos(yaw)*2.1*sign,p.z+Math.sin(yaw)*2.1*sign,1.45));
    const hit=P.hurt(1,'Staged cutlass blow',{from:f});
    return {hit,before,after:P.save.hp,rest:f.state==='rest',open};
   });
   assert.deepEqual(catchResult,{hit:false,before:5,after:5,rest:true,open:true});
   const lane=await page.evaluate(()=>{
    const P=Play,b=P.land(),c=P.lanternstag.sites().cradle;
    function clear(x,z,h){
     return islandAt(x,z)===b&&vista.strayFit(x,z,6.15)&&Math.abs(P.ground(x,z)-h)<2;
    }
    for(const radius of [0,12,24,36,48,63])for(let i=0;i<16;i++){
     const a=i*Math.PI/8,q={x:c.x+Math.cos(a)*radius,z:c.z+Math.sin(a)*radius},h=P.ground(q.x,q.z);
     for(let j=0;j<16;j++){
      const d=j*Math.PI/8;
      if(Array.from({length:22},(_,k)=>k).every(k=>clear(q.x+Math.sin(d)*k,q.z-Math.cos(d)*k,h))){
       place(q,d);P.cutlassBalance=100;advance(38);return {q,d};
      }
     }
    }
    return null;
   });
   assert(lane,'look for an open test lane at Stag Hill');
   await touch('#copper-action',500);
   assert.equal((await snapshot()).form,true);
   assert.equal((await snapshot()).balance,72);
   await page.evaluate(()=>advance(21,true));
   const running=await snapshot();
   assert(running.distance>7,running.distance);
   if(shots){
    await page.screenshot({path:shots+'/'+look+'-stag-rear.png',timeout:90000});
    await page.evaluate(()=>{yaw+=1.21;advance(1,true)});
    await page.screenshot({path:shots+'/'+look+'-stag.png',timeout:90000});
   }
   await touch('#copper-action',500);
   assert.equal((await snapshot()).form,false);
   await page.evaluate(({q,d})=>{
    place(q,d);Play.save.stray.rank=3;Play.save.stray.uses=24;
    Play.cutlassBalance=100;advance(38);
    const button=document.querySelector('#copper-action');
    button.addEventListener('pointerdown',()=>{
     const p=Play.me(),foe={x:p.x+Math.sin(yaw)*4,z:p.z-Math.cos(yaw)*4,wind:1,state:'chase'};
     const hp=Play.save.hp;
     window.meetingResult={hurt:Play.hurt(1,'Staged cutlass blow',{from:foe}),hp,after:Play.save.hp,rest:foe.state==='rest'};
    },{once:true});
   },lane);
   await touch('#copper-action',100,async()=>{});
   assert.deepEqual(await page.evaluate(()=>meetingResult),{hurt:false,hp:5,after:5,rest:true});
   assert.equal((await snapshot()).balance,85,'rank-three press spends once, even after release');
   await open(true);
   assert.equal((await snapshot()).id,'lanternstag');
   assert.equal((await snapshot()).flags,15);
   await page.evaluate(()=>{Play.safe=0;Play.hurt(30,'Staged defeat');advance(2)});
   const lost=await page.evaluate(()=>Play.save.stray);
   assert.equal(lost.id,null);assert.equal(lost.lostId,'lanternstag');
   const recovery=await page.evaluate(()=>{
    const P=Play,b=P.isle(P.save.stray.site||'Petalwind');P.ashore(b);vista.landAt(player);advance(4,true);
    const l=[];for(const part of P.parts)part.draw?.(l,3);
    const p=l.find(o=>o.id==='stray-stag');if(!p)return null;
    place(p);
    return P.near?.label;
   });
   assert.equal(recovery,'Take Lanternstag');await touch('#act');
   assert.equal((await snapshot()).id,'lanternstag');
   assert.equal((await snapshot()).rank,2);
   assert.deepEqual(errors,[]);
   console.log('PASS',look,width,height,'three real lamp taps, rank-one tines, local catch, run, return, preserved tale, rank-three Meeting, reload, defeat and recovery',running.distance.toFixed(1));
   await page.close();
  }
 }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
