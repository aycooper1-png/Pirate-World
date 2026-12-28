const assert=require('node:assert/strict');
const {chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader']});
 try{
 for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
  const p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true});let errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.addInitScript(()=>{requestAnimationFrame=()=>0;});
  await p.goto('http://127.0.0.1:'+(process.env.PORT||8765)+'/?test&look='+look,{waitUntil:'domcontentloaded'});
  await p.waitForFunction(()=>Play.on&&vista&&Play.testing,{},{polling:100});
  const result=await p.evaluate(()=>{
   const P=Play,b=P.isle('Test Island'),s=b.sites.find(x=>x.kind==='castle');
   P.fade=f=>f();P.ui.note=()=>{};P.tale.leave();P.tale.land=()=>{};P.panel=P.fading=P.talking=false;let tm=2e4;
   const f=n=>{for(let i=0;i<n;i++){step(1/30,tm+=33.4);P.tick(1/30,tm);}};
   const set=id=>{P.testing.take(id);P.foes=[];P.shots=[];P.put(b.x+s.x,b.y+s.z+23);vista.landAt(player);yaw=0;dir=-Math.PI/2;f(13);P.cutlassBalance=100;P.safe=0;P.save.hp=P.hearts();};
   const damage=(from,why='Hit',air=false)=>{P.safe=0;const was=P.save.hp,bal=P.cutlassBalance;const ret=P.hurt(1,why,{from,air});return [was-P.save.hp,bal-P.cutlassBalance,ret]};
   const result={};
   for(const id of ['copperflash','emberwake','rimeward','driftgrain']){
    set(id);const plug=P.strayPlug();const foe=P.spawn('duelist',player.x,player.y-11,{hp:80,state:'rest',t:30,born:1});const did=id==='emberwake'?plug.cast(false,1)&&P.requestMotion('roll'):id==='rimeward'?plug.cast(true,1):id==='driftgrain'?plug.cast(false,1):plug.cast(false,0);f(4);
    const ordinary=damage(foe,'Hit',true), spirit=damage({...foe,spirit:true},'Hit',true), hazard=damage(null,'Fell in a hole.',true);
    result[id]={did,ordinary,spirit,hazard,air:!!P.air.on};
   }
   set('cloudkeel');const plug=P.strayPlug();const started=plug.cast(true,0);f(15);
   const shot=damage(null,'Shot down.',true);
   P.save.flags.spared=1;P.save.hp=1;P.safe=0;P.hurt(8,'Fell in a hole.',{air:true});f(15);
   result.cloudkeel={started,shot,air:P.air.on,falls:P.save.falls};
   return result;
  });
  console.log(look,JSON.stringify(result));
  for(const id of ['copperflash','emberwake','rimeward','driftgrain']){
   const x=result[id];assert(x.did&&x.ordinary[0]===0&&x.ordinary[1]===4&&x.spirit[0]>0&&x.hazard[0]>0,JSON.stringify(x));
  }
  assert(result.cloudkeel.started&&result.cloudkeel.shot[0]>0&&!result.cloudkeel.air&&result.cloudkeel.falls>0,JSON.stringify(result.cloudkeel));
  assert.deepEqual(errors,[]);await p.close();
 }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
