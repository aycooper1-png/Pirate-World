const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
 const p=await browser.newPage({viewport:{width,height},isMobile:true,hasTouch:true});const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(()=>{window.requestAnimationFrame=()=>0;localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Run check'}))});
 await p.goto('http://127.0.0.1:'+(process.env.PORT||8765)+'/?test&look='+look);
 await p.waitForFunction(()=>Play.on&&Play.testing&&vista,{},{polling:100});
 await p.evaluate(()=>{
 const P=Play,b=P.isle('Test Island'),court=b.sites.find(s=>s.kind==='castle');P.fade=f=>f();P.tale.leave();P.tale.land=()=>{};P.foes=[];P.shots=[];P.panel=P.talking=false;P.safe=99;P.cutlassBalance=100;P.testing.take('crownback');P.put(b.x+court.x,b.y+court.z+117);vista.landAt(player);
 $('tip').hidden=true;let t=24000;window.F=(n=1)=>{for(let i=0;i<n;i++){t+=33.4;step(1/30,t);P.tick(1/30,t)}};
 yaw=0;F(3);
 });
 const c=await p.context().newCDPSession(p);
 let time=Date.now()/1000;const send=(type,pt)=>c.send('Input.dispatchTouchEvent',{type,timestamp:time+=.05,touchPoints:pt?[{x:pt[0],y:pt[1],id:1}]:[]});
 const tap=async id=>{const b=await p.locator(id).boundingBox();assert(b&&b.width>0);const pt=[b.x+b.width/2,b.y+b.height/2];await send('touchStart',pt);await send('touchEnd');await p.evaluate(()=>F(3))};
 assert.equal(await p.evaluate(()=>Play.crownback.form),0);await tap('#copper-action');assert.equal(await p.evaluate(()=>Play.crownback.form),1);
 await tap('#copper-action');assert.equal(await p.evaluate(()=>Play.crownback.form),2);
 const box=await p.locator('#pad').boundingBox(),cx=box.x+box.width/2,cy=box.y+box.height/2,d=Math.min(box.width,box.height)*.44;
 await send('touchStart',[cx,cy]);await send('touchMove',look==='real'?[cx+d,cy]:[cx,cy-d]);
 const out=await p.evaluate(()=>{
 const P=Play;F(4);let a=P.me(),initial=P.crownback.gait,distance=0,speed=0;for(let i=0;i<18;i++){F();let b=P.me();distance+=Math.hypot(b.x-a.x,b.z-a.z);speed=Math.max(groundSpeed,speed);a=b}
 return {distance,gait:P.crownback.gait-initial,speed,form:P.crownback.form,stick:Math.hypot(dx,dy)}
 });
 await send('touchEnd');assert(out.form===2&&out.stick>.65&&out.distance>3&&out.speed>25,JSON.stringify(out));
 assert(Math.abs(out.gait*12-out.distance)<.2,JSON.stringify(out));assert.deepEqual(errors,[]);console.log(look,'actual touch whole-bear run follows distance/12',out);
 await p.close()
 }}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
