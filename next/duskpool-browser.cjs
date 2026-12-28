const assert=require('node:assert/strict');
const {chromium}=require('playwright');

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,
  args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
  for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
   const page=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true});
   const errors=[];page.on('pageerror',e=>errors.push(e.message));
   await page.addInitScript(()=>{
    window.requestAnimationFrame=()=>0;
    if(!sessionStorage.duskBrowser){
     sessionStorage.duskBrowser='1';
     localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,flags:{spared:1},name:'Rin',coins:73,hp:5,hull:6}))
    }
   });
   const first=async(reload=false)=>{
    if(reload)await page.reload({timeout:90000});
    else await page.goto('http://127.0.0.1:'+(process.env.PORT||8765)+'/?voyage=adventure&look='+look,{timeout:90000});
    await page.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&!!Play.duskpool);
    await page.evaluate(()=>{
     const P=Play;P.fade=f=>f();P.tale.leave();P.tale.land=()=>{};
     P.talking=P.panel=P.fading=false;
     document.querySelectorAll('dialog[open]').forEach(d=>d.close());
     document.body.classList.remove('talking','panel');
     $('tip').hidden=true;P.wild.enabled=false;
     let t=30000;
     window.advance=n=>{for(let i=0;i<n;i++){step(1/30,t+=1000/30);P.tick(1/30,t)}};
     window.render=()=>frame(t+=34);
     window.view=()=>vista(P.clock(t,P.land()),P.land(),yaw,pitch,eyes);
    })
   };
   async function tap(selector){
    const b=await page.locator(selector).boundingBox();
    assert(b,selector+' is visible');
    await page.touchscreen.tap(b.x+b.width/2,b.y+b.height/2)
   }
   await first();
   await page.evaluate(()=>{
    Play.ashore(Play.isle('Low Lantern'));Play.ship.sync();vista.landAt(player);Play.talking=false;
    window.watchPoints=Play.duskpoolSites();
   });
   for(const [key,label] of [['keeper','Speak to watchkeeper Ila'],['one','Shutter the first watch lamp'],
    ['two','Shutter the second watch lamp'],['token','Take Duskpool']]){
    const got=await page.evaluate(key=>{
     const q=watchPoints[key];Play.put(q.x,q.z);vista.landAt(player);advance(1);render();
     return Play.near?.label
    },key);
    assert.equal(got,label);await tap('#act');
   }
   assert.equal(await page.evaluate(()=>Play.save.stray.id),'duskpool');
   assert.equal(await page.evaluate(()=>Play.save.stray.rank),1);
   const spot=await page.evaluate(()=>{
    const P=Play,b=P.isle('Low Lantern'),root=P.shore(b);
    P.setRule(null);P.hour='night';P.foes=[];P.safe=35;
    for(let r=100;r<265;r+=11)for(let i=0;i<28;i++){
     const a=i*Math.PI/14,x=root.x+r*Math.cos(a),z=root.y+r*Math.sin(a);
     if(Math.hypot(x-watchPoints.token.x,z-watchPoints.token.z)<32||islandAt(x,z)!==b)continue;
     P.put(x,z);vista.landAt(player);const h=P.ground(x,z);
     const clear=[0,4,8,12,15,18,23].every(dx=>[-7,0,7].every(dz=>islandAt(x+dx,z+dz)===b&&!P.wade?.(x+dx,z+dz)&&vista.strayFit(x+dx,z+dz,1.2)&&Math.abs(P.ground(x+dx,z+dz)-h)<2));
     if(clear){yaw=Math.PI/2;advance(1);render();return {x,z}}
    }
    throw Error('Cannot find a clear, dry test lane');
   });
   await page.evaluate(()=>{Play.hour='noon';Play.cutlassBalance=100;advance(1);render()});
   await tap('#copper-action');
   assert.equal(await page.evaluate(()=>Play.duskpool.action),null);
   assert.equal(await page.evaluate(()=>Play.cutlassBalance),100,'daylight never charges Balance');
   await page.evaluate(()=>{Play.hour='night';advance(1);render()});
   await tap('#copper-action');
   assert.equal(await page.evaluate(()=>Play.cutlassBalance),83);
   await page.evaluate(()=>{advance(14);render()});
   assert(await page.evaluate(p=>Play.far(p.x,p.z)>4,spot),'rank-one exploration route travels');
   await page.evaluate(({x,z})=>{
    const P=Play;P.put(x,z);P.cutlassCancel();P.cutlassBalance=100;P.duskpool.reset();P.foes=[];yaw=Math.PI/2;
    window.target=P.spawn('guard',x+8,z,{hp:35,t:25,state:'rest',rot:Math.PI/2,born:1,stay:1});
    window.stepsDone=0;
    const put=P.put;
    P.put=(a,b)=>{if(P.duskpool.action)stepsDone++;return put(a,b)};
    advance(1);render()
   },spot);
   const cd=await page.context().newCDPSession(page),btn=await page.locator('#copper-action').boundingBox();
   await cd.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:btn.x+btn.width/2,y:btn.y+btn.height/2}]});
   await page.waitForTimeout(505);
   await cd.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
   const started=await page.evaluate(()=>({hops:Play.duskpool.action?.count,balance:Play.cutlassBalance}));
   assert.deepEqual(started,{hops:3,balance:58});
   const checkPhase=async(name,n)=>{
    const frame=await page.evaluate(n=>{
     advance(n);view();
     const a=Play.duskpool;
     return {depth:a.visualDepth(),fade:a.lightFade(),moved:a.action?.moved,active:a.action?.hops===0}
    },n);
    assert(frame.active&&frame.fade>.65,name+' is inside the dimmed first step');
    if(process.env.SHOTS)await page.screenshot({path:process.env.SHOTS+'/duskpool-'+look+'-'+width+'-'+name+'.jpg',quality:84,timeout:90000});
    return frame
   };
   if(process.env.SHADOW_CHECK){
    const shoulders=await checkPhase('sink',4);
    assert(!shoulders.moved&&shoulders.depth>.55&&shoulders.depth<1);
    const vanish=await checkPhase('hidden',2);
    assert.equal(vanish.depth,1);
    const rise=await checkPhase('rise',3);
    assert(rise.moved&&rise.depth>0&&rise.depth<.9)
   }else if(process.env.SHOTS){
    await page.evaluate(()=>{advance(5);render()});
    await page.screenshot({path:process.env.SHOTS+'/duskpool-'+look+'-'+width+'.jpg',quality:87,timeout:90000});
   }
   await page.evaluate(()=>{advance(42);render();Play.keep()});
   if(process.env.SHADOW_CHECK)assert.equal(await page.evaluate(()=>Play.duskpool.lightFade()),0);
   const landed=await page.evaluate(()=>({steps:stepsDone,hp:target.hp,uses:Play.save.stray.uses,action:Play.duskpool.action}));
   assert.equal(landed.steps,3,'three actual landings');assert(landed.hp<31);assert.equal(landed.uses,2);assert.equal(landed.action,null);
   await first(true);
   assert.deepEqual(await page.evaluate(()=>[Play.save.stray.id,Play.save.stray.uses,Play.duskpool.action]),['duskpool',2,null]);
   await page.evaluate(()=>{Play.falling=false;Play.safe=0;Play.fall('Test defeat')});
   assert.deepEqual(await page.evaluate(()=>[Play.save.stray.id,Play.save.stray.lostId,!!Play.isle(Play.save.stray.site),Play.duskpool.action]),[null,'duskpool',true,null]);
   const recover=await page.evaluate(()=>{
    const P=Play;P.talking=P.panel=false;P.ashore(P.isle(P.save.stray.site||'Petalwind'));P.ship.sync();vista.landAt(player);
    const props=[];
    for(const part of P.parts)part.draw?.(props,P.time);
    const token=props.find(p=>p.id==='stray-dusk');
    if(!token)return null;
    P.put(token.x,token.z);advance(1);render();
    return P.near?.label
   });
   assert.equal(recover,'Take Duskpool');await tap('#act');
   assert.deepEqual(await page.evaluate(()=>[Play.save.stray.id,Play.save.stray.lostId,Play.save.stray.uses]),['duskpool',null,0]);
   assert.deepEqual(errors,[]);
   console.log('PASS',look,width,height,'watch lamps, rank-one tap and three-hit hold, daylight, reload, defeat and recovery');
   await page.close();
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
