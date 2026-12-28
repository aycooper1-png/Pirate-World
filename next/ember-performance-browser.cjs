const assert=require('node:assert/strict');
const {chromium}=require('playwright');

(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
  for(const [look,width,height] of [['painted',844,390],['real',390,844]].filter(([look])=>!process.env.LOOK||look===process.env.LOOK)){
   const p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true}),errors=[];
   p.on('pageerror',e=>errors.push(e.message));
   p.on('console',m=>{if(/THREE.*(error|shader)/i.test(m.text()))errors.push(m.text())});
   await p.addInitScript(()=>{window.requestAnimationFrame=()=>0});
   await p.goto('http://127.0.0.1:'+(process.env.PORT||8765)+'/?test&look='+look,{timeout:90000});
   await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista,undefined,{timeout:90000});
   await p.evaluate(()=>{
    const P=Play,b=P.isle('Test Island'),s=b.sites.find(o=>o.kind==='castle');
    let t=19000;
    window.F=(n=0,draw=false)=>{for(let i=0;i<n;i++){step(1/30,t+=33.4);P.tick(1/30,t)}if(draw)frame(t+=34)};
    window.renderEmber=()=>{const b=Play.land();vista(Play.clock(t,b),b,yaw,pitch,eyes)};
    window.readyFire=(z=118)=>{
     P.testing.take('emberwake');P.tale.leave();P.foes=[];P.shots=[];P.talking=P.panel=false;P.near=null;
     P.put(b.x+s.x,b.y+s.z+z);vista.landAt(player);yaw=0;pitch=.20;zoom=1.3;
     F(33,true);P.cutlassBalance=100;P.safe=0;P.save.hp=P.hearts();P.cutlassFlinch=null;
    };
    window.foe=(x,d,extra={})=>{const m=P.me();return P.spawn('duelist',m.x+x,m.z-d,{hp:62,t:30,state:'rest',born:1,...extra})};
    window.see=id=>!!vista.stage.group.getObjectByName(id)?.visible;
    window.prefix=id=>vista.stage.group.children.filter(o=>o.visible&&String(o.name).startsWith(id)).length;
    window.cue=()=>P.strayPlug().emberCue();
    window.raw=prefix=>{
     const draw=[];P.strayPlug().draw(draw,P.time);
     return draw.filter(o=>o.id.startsWith(prefix));
    };
    readyFire();
   });
   const client=await p.context().newCDPSession(p);
   async function start(id,clock=true){
    const box=await p.locator('#'+id).boundingBox();assert(box,id);
    const time=Date.now()/1000;
    await client.send('Input.dispatchTouchEvent',{type:'touchStart',...(clock?{timestamp:time}:{}),
     touchPoints:[{x:box.x+box.width/2,y:box.y+box.height/2,id:1}]});
    return time;
   }
   async function release(time,duration,clock=true){
    await client.send('Input.dispatchTouchEvent',{type:'touchEnd',...(clock?{timestamp:time+duration/1000}:{}),touchPoints:[]});
   }
   async function tap(id){
    const t=await start(id);
    await p.waitForTimeout(55);
    await release(t,55);
   }
   async function shot(name){
    if(!process.env.SHOTS||process.env.SHOT_ONLY&&process.env.SHOT_ONLY!==name)return;
    const old=await p.evaluate(()=>{
     const o=[yaw,pitch];yaw+=.61;pitch=.33;$('note').style.visibility='hidden';$('wash').style.opacity=0;renderEmber();return o
    });
    await p.screenshot({path:process.env.SHOTS+'/'+look+'-'+name+'.png',timeout:90000});
    await p.evaluate(([a,b])=>{yaw=a;pitch=b},old);
   }

   await p.evaluate(()=>{window.marked=foe(0,23)});
   await tap('copper-action');
   const tapBall=await p.evaluate(()=>{
    F(2,true);return {arm:cue().hand,render:vista.emberFlamePieces,ribbons:see('ember-release-ribbons'),
     coal:prefix('ember-flight-coal-'),use:Play.save.stray.uses};
   });
   assert(tapBall.arm>0&&tapBall.render>0&&tapBall.ribbons&&tapBall.coal===1&&tapBall.use===25,JSON.stringify(tapBall));
   await shot('01-tap');
   assert(await p.evaluate(()=>{F(42,true);return marked.hp<62&&prefix('ember-charred-earth-')===1}));

   await p.evaluate(()=>{readyFire(122);window.marked=foe(0,16)});
   const charge=await start('copper-action');
   await p.waitForTimeout(154);
   const first=await p.evaluate(()=>{
    // Sample the early cue at a fixed point so a slow frame cannot sample the
    // fully charged pose before this assertion. The input itself stays touch.
    Play.strayPlug().hold(.17,0);
    return [cue().hand,cue().forearm];
   });
   await p.waitForTimeout(490);
   const full=await p.evaluate(()=>{F(1,true);return {coal:see('ember-overhead-coal'),feed:see('ember-feeding-spirals'),
    hands:cue().hand,forearm:cue().forearm,raised:Play.strayPose()?.arms[1][0],handHeight:vista.emberRaisedHand}});
   assert(full.coal&&full.feed&&full.hands>first[0]&&full.forearm>first[1]&&full.raised<-2.4&&full.handHeight>5.55,JSON.stringify({first,full}));
   await shot('02-hold');
   await release(charge,790);
   const releasePose=await p.evaluate(()=>{F(2,true);return {legs:Play.strayPose()?.legs,coal:prefix('ember-flight-coal-'),ribbons:see('ember-release-ribbons')}});
   assert(releasePose.coal===1&&releasePose.ribbons&&releasePose.legs?.[0]<-.4,JSON.stringify(releasePose));
   await shot('03-release');
   const impact=await p.evaluate(()=>{
    let n=0;
    while(n++<60){F(1);if(raw('ember-white-impact-').length){const r={flash:true,damage:marked.hp,scar:raw('ember-charred-earth-').length};renderEmber();return r}}
    return {flash:false,damage:marked.hp};
   });
   assert(impact.flash&&impact.damage<62&&impact.scar,JSON.stringify(impact));
   await shot('04-impact');
   assert(await p.evaluate(()=>{F(12,true);return !prefix('ember-white-impact-')&&prefix('ember-charred-earth-')>0}));
   await shot('05-after');

   await p.evaluate(()=>readyFire(118));
   await tap('copper-action-2');
   assert(await p.evaluate(()=>{F(23,true);return cue().shoulders&&cue().blade>0&&vista.emberFlamePieces>0&&vista.emberHotBlades>0}));
   await shot('06-blaze');
   await tap('roll');
   assert(await p.evaluate(()=>{F(5,true);return Play.air.on&&Play.strayPose().hide&&see('ember-roll-flame')}));
   await shot('07-roll');
   await p.evaluate(()=>F(6,true));
   await tap('roll');
   assert(await p.evaluate(()=>{F(10,true);return Play.air.h>8}));
   assert(await p.evaluate(()=>{let n=0;while(Play.air.on&&n++<180)F(1);F(0,true);return !Play.air.on&&prefix('ember-reform-ground-')>0}));
   await shot('08-land');

   await p.evaluate(()=>{readyFire();window.marked=foe(2,7)});
   const barrier=await start('copper-action-2');
   await p.waitForTimeout(515);
   assert(await p.evaluate(()=>{F(1,true);return see('ember-barrier-gather')&&cue().side==='both'}));
   await release(barrier,515);
   assert(await p.evaluate(()=>{F(8,true);return see('ember-barrier-front')&&marked.hp<62}));
   await shot('09-barrier');
   assert(await p.evaluate(()=>{F(34,true);return see('ember-banked-barrier')&&see('ember-barrier-bed')&&!see('ember-barrier-front')}));
   await shot('10-ground-fire');

   const immune=await p.evaluate(()=>{
    readyFire();const P=Play,f=foe(3,5);P.hurt(1,'Shot down.',{from:f});F(4,true);
    return {health:P.save.hp,max:P.hearts(),noFlinch:!P.cutlassFlinch,opening:cue().wound?.open,torn:see('ember-torn-shoulder'),cutout:!!vista.elementHole};
   });
   assert(immune.health===immune.max&&immune.noFlinch&&immune.opening>0&&immune.torn&&immune.cutout,JSON.stringify(immune));
   await shot('11-passive');
   assert(await p.evaluate(()=>{F(36,true);return !cue().wound&&!see('ember-torn-shoulder')&&!vista.elementHole}));
   assert(await p.evaluate(()=>{const P=Play;P.safe=0;P.hurt(1,'Spirit',{from:foe(0,4,{spirit:true})});return P.save.hp<P.hearts()}));

   await p.evaluate(()=>{
    readyFire();window.countered=foe(0,5);
    $('copper-action').addEventListener('pointerdown',()=>Play.hurt(1,'Swing',{from:countered}),{once:true});
   });
   const counter=await start('copper-action',false);
   await release(counter,55,false);
   assert(await p.evaluate(()=>{F(3,true);return countered.hp<62&&Play.save.hp===Play.hearts()&&see('ember-release-ribbons')}));
   await shot('12-meeting');
   assert.deepEqual(errors,[]);
   console.log('PASS',look,JSON.stringify({tapBall,first,full,releasePose,impact,immune}),
    'blaze, roll chain, landing, barrier, burn cleanup, Spirit hit and timed counter');
   await p.close();
  }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
