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
   await p.goto('http://127.0.0.1:'+(process.env.PORT||8765)+'/?test&look='+look,{waitUntil:'commit',timeout:90000});
   await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista,undefined,{polling:25,timeout:90000});
   await p.evaluate(()=>{
    const P=Play,c=P.isle('Test Island'),s=c.sites.find(o=>o.kind==='castle');let t=25000;
    P.testing.take('lowstar');P.tale.leave();P.foes=[];P.talking=P.panel=false;
    P.put(c.x+s.x,c.y+s.z+25);vista.landAt(player);yaw=0;pitch=.22;zoom=1.36;
    window.F=n=>{for(let i=0;i<n;i++){step(1/30,t+=33.4);P.tick(1/30,t)}frame(t+=34)};
    const m=P.me();window.marked=P.spawn('duelist',m.x+1,m.z-11,{hp:45,t:30,state:'rest',born:1});
    F(3);P.cutlassBalance=100;
   });
   const target=p.locator('#copper-action-2'),client=await p.context().newCDPSession(p);
   const touch=async duration=>{
    const box=await target.boundingBox();assert(box);
    const {x,y,width,height}=box,timestamp=Date.now()/1000;
    await client.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:x+width/2,y:y+height/2,id:1}],timestamp});
    await p.waitForTimeout(duration);
    await client.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[],timestamp:timestamp+duration/1000});
   };
   const seen=(name,n)=>p.evaluate(([name,n])=>{
    F(n);const g=vista.stage.group.getObjectByName(name);
    return {visible:!!g?.visible,meshes:g?.children.length??0,held:!!marked.lowstarFloat,health:marked.hp,air:Play.air.on,uses:Play.save.stray.uses};
   },[name,n]);
   const shot=async(name,angle)=>{
    if(!process.env.SHOTS)return;
    await p.evaluate(a=>{yaw=a;pitch=.27;$('note').style.visibility='hidden';F(0)},angle);
    await p.screenshot({path:process.env.SHOTS+'/'+look+'-'+name+'.png',timeout:90000});
   };
   await touch(65);
   const press=await seen('Lowstar falling plummets',14);
   assert(press.visible&&press.meshes===13&&press.held&&press.health<45&&press.uses===25,JSON.stringify(press));
   await shot('press',.77);
   const cleared=await seen('Lowstar falling plummets',80);
   assert(!cleared.visible&&!cleared.held,JSON.stringify(cleared));
   await touch(520);
   const lift=await seen('Lowstar rising wake',15);
   assert(lift.visible&&lift.meshes===2&&lift.air&&lift.uses===26,JSON.stringify(lift));
   await shot('float',.88);
   await touch(520);
   const dive=await p.evaluate(()=>({dive:Play.air.dive,uses:Play.save.stray.uses}));
   assert(dive.dive&&dive.uses===27,JSON.stringify(dive));
   const land=await seen('Lowstar rising wake',165);
   assert(!land.air&&!land.visible,JSON.stringify(land));
   assert.deepEqual(errors,[]);
   console.log('PASS',look,'touch weight and hold, hit, release, float, dive, expiry');
   await p.close();
  }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
