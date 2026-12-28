const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const fs=require('node:fs');
const path=require('node:path');
if(process.env.SHOTS)fs.mkdirSync(process.env.SHOTS,{recursive:true});

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:[
  '--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
  for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
   const p=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true});
   const errors=[];
   p.on('pageerror',e=>errors.push(e.message));
   p.on('console',m=>{if(/THREE.*(shader|error)/i.test(m.text()))errors.push(m.text())});
   await p.addInitScript(()=>{window.requestAnimationFrame=()=>0});
   await p.goto(`http://127.0.0.1:${process.env.PORT||8804}/?test&look=${look}`,{timeout:90000});
   await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista);
   await p.evaluate(()=>{
    const P=Play,b=P.isle('Test Island'),castle=b.sites.find(x=>x.kind==='castle');
    let time=22000;
    window.F=(frames,draw=false)=>{
     for(let i=0;i<frames;i++){time+=33.4;step(1/30,time);P.tick(1/30,time);}
     if(draw)frame(time+=34);
    };
    window.ready=()=>{
     P.testing.take('rimeward');P.tale.leave();P.foes=[];P.shots=[];
     P.talking=P.panel=false;P.near=null;
     P.put(b.x+castle.x,b.y+castle.z+118);
     vista.landAt(player);yaw=0;pitch=.30;zoom=1.1;F(30,true);
     P.cutlassBalance=100;P.safe=0;P.save.hp=P.hearts();
    };
    window.targets={};
    window.foe=(name,x,z,hp=42,other={})=>{
     const m=P.me();
     return targets[name]=P.spawn('duelist',m.x+x,m.z-z,{hp,state:'rest',t:30,born:1,...other});
    };
    window.raw=()=>{
     const items=[];P.strayPlug().draw(items,P.time);return items;
    };
    window.state=name=>raw().find(o=>o.kind==='ri-actor'&&o.actor===targets[name].id);
    ready();
   });
   const client=await p.context().newCDPSession(p);
   async function press(id,duration){
    const box=await p.locator('#'+id).boundingBox();assert(box,id);
    const time=Date.now()/1000;
    await client.send('Input.dispatchTouchEvent',{type:'touchStart',timestamp:time,
     touchPoints:[{id:1,x:box.x+box.width/2,y:box.y+box.height/2}]});
    await p.waitForTimeout(Math.min(duration,70));
    await client.send('Input.dispatchTouchEvent',{type:'touchEnd',timestamp:time+duration/1000,touchPoints:[]});
   }
   async function shot(label){
    if(!process.env.SHOTS)return;
    await p.evaluate(()=>{$('note').style.visibility='hidden';$('wash').style.opacity=0;F(0,true)});
    await p.screenshot({path:path.join(process.env.SHOTS,`${look}-${label}.png`),timeout:90000});
   }
   await p.evaluate(()=>{foe('weak',0,9,7);foe('strong',2.8,13,34,{spirit:true});window.seed=Math.random;Math.random=()=>.03});
   await press('copper-action',60);
   const tap=await p.evaluate(()=>{F(13,true);return {front:raw().find(o=>o.kind==='ri-branch'),
    ready:state('weak')?.stage,body:targets.weak.iceTill>Play.time}});
   assert(tap.front&&!tap.front.sweep&&tap.ready>=1&&tap.body,JSON.stringify(tap));
   await shot('frost-edge');
   const stages=await p.evaluate(()=>{
    F(22,true);return {weak:state('weak')?.stage,strong:state('strong')?.stage,
     strongStillFree:!(targets.strong.iceTill>Play.time)};
   });
   assert.equal(stages.weak,3);
   assert(stages.strong<=2&&stages.strongStillFree,JSON.stringify(stages));
   await shot('statue');
   const thaw=await p.evaluate(()=>{F(155,true);Math.random=seed;return !state('weak')&&!targets.weak.lowstarFloat});
   assert(thaw);
   await p.evaluate(()=>{ready();foe('tap',0,13)});
   await press('copper-action-2',60);
   const cast=await p.evaluate(()=>{F(5,true);return {wound:vista.elementHole,
    thrown:raw().filter(o=>o.kind==='sp-shard').length}});
   assert(cast.wound&&cast.thrown>=2,JSON.stringify(cast));
   await shot('icicle-throw');
   assert(await p.evaluate(()=>{F(35,true);return !vista.elementHole&&targets.tap.hp<42}));
   await p.evaluate(()=>{ready();foe('wave',0,13)});
   await press('copper-action',630);
   const sweep=await p.evaluate(()=>{F(16,true);return {wide:raw().some(o=>o.kind==='ri-branch'&&o.sweep),damaged:targets.wave.hp<42}});
   assert(sweep.wide&&sweep.damaged,JSON.stringify(sweep));
   await shot('sweep');
   const contact=await p.evaluate(()=>{
    ready();const P=Play,n=foe('hand',0,5),hp=P.save.hp;
    P.hurt(1,'Enemy attack.',{from:n});F(12,true);
    return {hp:P.save.hp===hp,stuck:n.iceTill>P.time,limb:state('hand')?.stage===2};
   });
   assert(contact.hp&&contact.stuck&&contact.limb,JSON.stringify(contact));
   await shot('contact');
   await p.evaluate(()=>{ready();window.from=Play.me()});
   await press('copper-action-2',630);
   const glide=await p.evaluate(()=>{F(52,true);return {distance:Play.far(from.x,from.z),done:!Play.strayBusy()}});
   assert(glide.distance>15&&glide.done,JSON.stringify(glide));
   const coast=await p.evaluate(()=>{
    ready();
    const P=Play,b=P.isle('Test Island');
    const point=(a,d)=>({x:b.x+Math.sin(a)*d,z:b.y-Math.cos(a)*d});
    for(let i=0;i<32;i++){
     const a=(i+.5)*Math.PI/16;
     for(let d=20;d<Math.max(b.w,b.h)*2;d+=2){
      const sea=point(a,d),start=point(a,d-6);
      if(islandAt(sea.x,sea.z)||islandAt(start.x,start.z)!==b)continue;
      if([0,1,2,3,4].some(step=>{const p=point(a,d-6+step);return vista.solid(p.x,p.z,1.1)}))break;
      P.put(start.x,start.z);vista.landAt(player);yaw=a;pitch=.24;F(4,true);
      if(P.land()?.id!==b.id)break;
      P.cutlassBalance=100;window.iceFrom=P.me();
      return {start,a};
     }
    }
    return null;
   });
   assert(coast,'Could not find a real accessible coast on Test Island');
   await press('copper-action-2',630);
   const water=await p.evaluate(()=>{
    F(23,true);const lane=Play.rimeIceRide;
    if(!lane)return null;
    const x=iceFrom.x+lane.offset.x,z=iceFrom.z+lane.offset.z;
    return {distance:Math.hypot(lane.offset.x,lane.offset.z),overWater:!islandAt(x,z),
     anchor:Play.far(iceFrom.x,iceFrom.z),frozenWave:raw().some(o=>o.kind==='ri-branch'&&o.water)};
   });
   assert(water?.overWater&&water.distance>11&&water.anchor<.01&&water.frozenWave,JSON.stringify(water));
   await shot('frozen-water');
   const exit=await p.evaluate(()=>{
    F(85,true);const m=Play.me();return !Play.rimeIceRide&&!Play.strayBusy()&&!!islandAt(m.x,m.z)&&!Play.ship.aboard;
   });
   assert(exit,'The shore glide should finish on real dry land');
   assert.deepEqual(errors,[]);
   console.log('PASS',look,{tap:tap.ready,stages,cast,sweep,contact,glide,water});
   await p.close();
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
