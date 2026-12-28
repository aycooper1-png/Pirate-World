const assert=require('node:assert/strict');
const {chromium}=require('playwright');

(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
  for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
   const p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true}),errors=[];
   p.on('pageerror',e=>errors.push(e.message));
   p.on('console',m=>{if(/THREE.*(error|shader)/i.test(m.text()))errors.push(m.text())});
   await p.addInitScript(()=>{window.requestAnimationFrame=()=>0});
   await p.goto('http://127.0.0.1:'+(process.env.PORT||8765)+'/?test&look='+look,{timeout:90000});
   await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista,undefined,{timeout:90000});
   await p.evaluate(()=>{
    const P=Play,b=P.isle('Test Island'),s=b.sites.find(o=>o.kind==='castle');
    let time=21000;
    window.F=(n=0,draw=false)=>{for(let i=0;i<n;i++){step(1/30,time+=33.4);P.tick(1/30,time)}if(draw)frame(time+=34)};
    window.readyCopper=(z=37)=>{
     P.testing.take('copperflash');P.tale.leave();P.foes=[];P.shots=[];P.talking=P.panel=false;
     P.put(b.x+s.x,b.y+s.z+z+74);vista.landAt(player);yaw=0;pitch=.20;zoom=1.32;
     F(33,true);P.cutlassBalance=100;P.safe=0;P.save.hp=P.hearts();
    };
    window.foe=(x,d)=>{const m=P.me();return P.spawn('duelist',m.x+x,m.z-d,{hp:55,t:30,state:'rest',born:1})};
    window.see=id=>!!vista.stage.group.getObjectByName(id)?.visible;
    window.wakes=()=>vista.stage.group.children.filter(o=>o.visible&&o.name.startsWith('copper-wake-')).length;
    readyCopper();
   });
   const client=await p.context().newCDPSession(p);
   async function press(id,time=58,onHold=null,useClock=true){
    const box=await p.locator('#'+id).boundingBox();assert(box,id);
    const timeStamp=Date.now()/1000;
    await client.send('Input.dispatchTouchEvent',{type:'touchStart',...(useClock?{timestamp:timeStamp}:{}),touchPoints:[{x:box.x+box.width/2,y:box.y+box.height/2,id:1}]});
    await p.waitForTimeout(time);
    if(onHold)await onHold();
    await client.send('Input.dispatchTouchEvent',{type:'touchEnd',...(useClock?{timestamp:timeStamp+time/1000}:{}),touchPoints:[]});
   }
   async function shot(name){
    if(!process.env.SHOTS)return;
    const old=await p.evaluate(()=>{const old=[yaw,pitch];yaw+=.57;pitch=.31;$('note').style.visibility='hidden';$('wash').style.opacity=0;F(0,true);return old});
    await p.screenshot({path:process.env.SHOTS+'/'+look+'-'+name+'.png',timeout:90000});
    await p.evaluate(([a,b])=>{yaw=a;pitch=b},old);
   }
   await press('copper-action');
   assert(await p.evaluate(()=>{F(3,true);return Play.air.on&&see('copper-white-body')&&Play.strayPose().hide}));
   await shot('flash');
   const split=await p.evaluate(()=>{F(4,true);return {cut:vista.copperSplit,lower:see('copper-reforming-lower-body')}});
   assert(split.cut>0&&split.lower,JSON.stringify(split));
   await shot('reform');
   await p.evaluate(()=>F(5,true));
   await press('copper-action');
   const chain=await p.evaluate(()=>{F(12,true);return {h:Play.air.h,uses:Play.save.stray.uses}});
   assert(chain.h>7&&chain.uses===26,JSON.stringify(chain));
   const landing=await p.evaluate(()=>{let n=0;while(Play.air.on&&n++<120)F(1);F(0,true);return {down:!Play.air.on,scars:wakes()}});
   assert(landing.down&&landing.scars>0,JSON.stringify(landing));
   await shot('landing');

   await p.evaluate(()=>readyCopper());
   await press('copper-action',515,async()=>{
    assert(await p.evaluate(()=>{F(1,true);return see('copper-charge')&&Play.strayPose()?.stow}));
    await shot('surge-charge');
   });
   assert(await p.evaluate(()=>{F(14,true);return wakes()>=3&&Play.save.stray.uses===25}));
   await shot('surge');

   await p.evaluate(()=>{readyCopper();window.marked=foe(0,13)});
   await press('copper-action-2');
   assert(await p.evaluate(()=>{F(2,true);return marked.hp<55&&see('copper-strike-core')&&Play.strayPose()?.stow}));
   await shot('throw');
   await p.evaluate(()=>{readyCopper();window.grounded=foe(0,13);grounded.copperCounter=true});
   await press('copper-action-2');
   const counterproof=await p.evaluate(()=>{F(2,true);return {hp:grounded.hp,rest:grounded.state,bolt:see('copper-strike-core')}});
   assert(counterproof.hp===55&&counterproof.rest==='rest'&&counterproof.bolt,JSON.stringify(counterproof));

   await p.evaluate(()=>{readyCopper();window.marked=foe(0,17)});
   await press('copper-action-2',520,async()=>{
    assert(await p.evaluate(()=>{F(1,true);return see('copper-charge')&&Play.strayPose().arms[1][0]<-2}));
    await shot('sky-charge');
   });
   assert(await p.evaluate(()=>{F(13,true);return marked.hp===55&&see('copper-sky-gather')}));
   assert(await p.evaluate(()=>{F(5,true);return marked.hp<55&&wakes()>0}));
   await shot('sky');
   assert(await p.evaluate(()=>{F(51,true);return wakes()===0&&!see('copper-strike-core')}));

   await p.evaluate(()=>{readyCopper(60)});
   await press('roll');
   assert(await p.evaluate(()=>{F(5,true);return Play.dodge&&Play.strayPose()?.hide&&see('copper-white-body')}));
   await shot('roll');
   assert(await p.evaluate(()=>{F(18,true);return !Play.dodge&&!Play.strayPose()?.hide&&wakes()>0}));

   await p.evaluate(()=>{
    readyCopper();const f=foe(0,5);window.countered=f;
    $('copper-action').addEventListener('pointerdown',()=>Play.hurt(1,'Swing',{from:f}),{once:true});
   });
   await press('copper-action',58,null,false);
   assert(await p.evaluate(()=>{F(2,true);return countered.hp<55&&Play.save.hp===Play.hearts()&&see('copper-strike-core')}));
   await shot('meeting');

   assert.deepEqual(errors,[]);
   console.log('PASS',look,'touch cast poses, core flashes, chained flight, touchdown, three surge points, aimed strike, elemental roll, Meeting and cleanup');
   await p.close();
  }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
