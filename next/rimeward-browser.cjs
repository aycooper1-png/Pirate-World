const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {mkdirSync}=require('node:fs');
const {join}=require('node:path');
if(process.env.SHOTS)mkdirSync(process.env.SHOTS,{recursive:true});
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
  for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
   const page=await browser.newPage({viewport:{width,height},isMobile:true,hasTouch:true}),errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   await page.addInitScript(()=>{
    window.requestAnimationFrame=()=>0;if(sessionStorage.seed)return;sessionStorage.seed=1;
    localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Rin',coins:40,hp:5,hull:6,knots:['gull'],worn:['gull']}));
   });
   const open=async()=>{
    await page.goto('http://localhost:'+(process.env.PORT||8765)+'/?voyage=adventure&look='+look,{timeout:90000});
    await page.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&!!vista&&!!Play.rimeward);
    await page.evaluate(()=>{
     const P=Play;P.fade=callback=>callback();P.tale.leave();P.tale.land=()=>{};P.foes=[];P.sea.clear();
     P.talking=P.panel=P.fading=false;document.body.classList.remove('talking','panel');
     for(const dialog of document.querySelectorAll('dialog[open]'))dialog.close();
     if(P.wild)P.wild.enabled=false;$('tip').hidden=true;
     window.timeRime=20000;window.advanceRime=n=>{for(let i=0;i<n;i++){timeRime+=33.4;step(1/30,timeRime);P.tick(1/30,timeRime);}};
     window.renderRime=()=>{frame(timeRime+=34);$('note').classList.remove('on')};
     window.arriveRime=(isle)=>{const b=P.isle(isle);P.ashore(b);P.ship.sync();vista.landAt(player);advanceRime(3);return b};
     window.approachRime=q=>{P.put(q.x+2.5,q.z+1);vista.landAt(player);advanceRime(3);renderRime();};
     window.actorsRime=()=>{const list=[];for(const part of P.parts)part.draw?.(list,timeRime/1000);return list};
    });
   };
   const tap=async target=>{
    const box=await target.boundingBox();assert(box,'Touch control must be visible');
    await page.touchscreen.tap(box.x+box.width/2,box.y+box.height/2);
   };
   const choose=async name=>{
    await page.evaluate(()=>{for(let i=0;i<12&&Play.talking&&!$('choices').childElementCount;i++)Play.ui.next(true)});
    await page.waitForTimeout(340);
    await tap(page.getByRole('button',{name,exact:true}));
    await page.evaluate(()=>advanceRime(3));
   };
   const interact=async label=>{
    assert.equal(await page.evaluate(()=>Play.near?.label),label);
    await tap(page.locator('#act'));await page.evaluate(()=>advanceRime(2));
   };
   const shot=async label=>{if(process.env.SHOTS){
    await page.evaluate(()=>renderRime());await page.screenshot({path:join(process.env.SHOTS,look+'-'+width+'-'+label+'.jpg'),quality:79,timeout:90000});
   }};
   await open();
   const origin=await page.evaluate(()=>{
    const P=Play,b=arriveRime('The White Choir'),q=P.rimeward.sites(),s=P.shore(b);
    if(!q)return null;approachRime(q.guide);
    return {names:Object.keys(q),distance:Math.hypot(q.wreck.x-s.x,q.wreck.z-s.y),
     clear:['guide','receipt','box'].every(key=>!vista.solid(q[key].x,q[key].z,1.2)),old:Play.save.stray.archive.learned.slice()};
   });
   assert(origin&&origin.distance>=170&&origin.clear&&origin.old.includes('gull'),JSON.stringify(origin));
   await interact('Speak to Sefa');await choose('Look for the wreck.');
   await page.evaluate(()=>approachRime(Play.rimeward.sites().receipt));
   await interact('Read the ferry receipt');
   await page.evaluate(()=>approachRime(Play.rimeward.sites().box));
   await shot('discovery');await interact('Take Rimeward');
   assert.deepEqual(await page.evaluate(()=>[Play.save.stray.id,Play.save.stray.rank,Play.worn('gull')]),['rimeward',1,false]);
   await tap(page.locator('#copper-action'));await page.evaluate(()=>advanceRime(3));
   assert.equal(await page.evaluate(()=>Play.save.flags.rimewardCool),1);
   await page.evaluate(()=>approachRime(Play.rimeward.sites().guide));
   await interact('Speak to Sefa');await choose('Hand over the chest.');
   assert.deepEqual(await page.evaluate(()=>[Play.save.flags.rimewardCool,Play.save.coins]),[2,48]);
   await page.evaluate(()=>{
    const P=Play,b=P.land(),s=P.shore(b);
    const clear=(a,c)=>islandAt(c.x,c.z)===b&&!vista.solid(c.x,c.z,1.4)&&Math.abs(P.ground(a.x,a.z)-P.ground(c.x,c.z))<.65;
    let picked;
    for(let i=0;i<180&&!picked;i++){
     const angle=i*2.39996,r=225+i*1.13,x=s.x+Math.sin(angle)*r,z=s.y+Math.cos(angle)*r;
     const from={x,z};
     if(!clear(from,from))continue;
     for(let j=0;j<8;j++){
      const aim=j*Math.PI/4;
      if([1,5,9,13].every(d=>clear(from,{x:x+Math.sin(aim)*d,z:z-Math.cos(aim)*d}))){
       picked={x,z,aim};break
      }
     }
    }
    if(!picked)throw Error('No dry test track');
    P.put(picked.x,picked.z);vista.landAt(player);yaw=picked.aim;
    P.cutlassBalance=100;P.safe=0;window.trackRime=P.me();advanceRime(3);renderRime();
   });
   const button=page.locator('#copper-action');
   const uses=await page.evaluate(()=>Play.save.stray.uses);
   await tap(button);
   const wedge=await page.evaluate(()=>({wedge:!!Play.rimeward.wedge,uses:Play.save.stray.uses,balance:Play.cutlassBalance}));
   assert(wedge.wedge&&wedge.uses===uses+1&&wedge.balance===84,JSON.stringify(wedge));
   await page.evaluate(()=>advanceRime(34));
   const rect=await button.boundingBox();assert(rect);
   const session=await page.context().newCDPSession(page);
   await session.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:rect.x+rect.width/2,y:rect.y+rect.height/2}]});
   await page.waitForTimeout(620);
   await session.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
   await page.evaluate(()=>advanceRime(10));
   const glide=await page.evaluate(()=>{
    const m=Play.me();return {move:Math.hypot(m.x-trackRime.x,m.z-trackRime.z),active:!!Play.rimeward.active,
     body:actorsRime().some(o=>o.id==='rimeward-body'),uses:Play.save.stray.uses};
   });
   assert(glide.move>4&&glide.active&&glide.body&&glide.uses===uses+2,JSON.stringify(glide));
   await shot('cold-keel');
   await page.evaluate(()=>{advanceRime(60);Play.keep()});
   await page.reload({timeout:90000});await open();
   assert.equal(await page.evaluate(()=>Play.save.stray.id),'rimeward');
   await page.evaluate(()=>{const P=Play;P.safe=0;P.save.hp=.5;P.hurt(5,'fixture defeat',{air:1})});
   const lost=await page.evaluate(()=>({state:Play.save.stray,falls:Play.save.falls}));
   assert(lost.state.id===null&&lost.state.lostId==='rimeward'&&lost.falls===1,JSON.stringify(lost));
   await page.evaluate(site=>{
    const b=arriveRime(site),home=Play.shore(b);Play.put(home.x,home.y);advanceRime(4);
    const cue=actorsRime().find(o=>o.id==='stray-rime');if(!cue)throw Error('No recovery marker');approachRime(cue)
   },lost.state.site);
   await interact('Take Rimeward');
   assert.equal(await page.evaluate(()=>Play.save.stray.id),'rimeward');
   assert.deepEqual(errors,[]);
   console.log('PASS',look,width,height,'wreck clue and receipt, one touch per cast, tool use, glide, reload, defeat and recovery');
   await page.close();
  }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
