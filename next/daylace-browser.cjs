const assert=require('node:assert/strict');
const {chromium}=require('playwright');

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:[
  '--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'
 ]});
 try{
  for(const [look,width,height] of [['painted',844,390],['real',390,844]].filter(([look])=>!process.env.LOOK||look===process.env.LOOK)){
   const page=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true});
   const errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   page.on('console',m=>{if(/THREE.*(error|shader)/i.test(m.text()))errors.push(m.text())});
   await page.addInitScript(()=>{window.requestAnimationFrame=()=>0});
   const url='http://127.0.0.1:'+(process.env.PORT||8765)+'/?test&look='+look;
   await page.goto(url,{timeout:90000});
   await page.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista,undefined,{timeout:90000});
   const client=await page.context().newCDPSession(page);
   async function touch(selector,time=55,hold,clock=true){
    const box=await page.locator(selector).boundingBox();assert(box,selector+' is visible');
    const timestamp=Date.now()/1000;
    await client.send('Input.dispatchTouchEvent',{type:'touchStart',...(clock?{timestamp}:{}),touchPoints:[{
     x:box.x+box.width/2,y:box.y+box.height/2,id:1
    }]});
    if(hold)await hold();
    await page.waitForTimeout(time);
    await client.send('Input.dispatchTouchEvent',{type:'touchEnd',...(clock?{timestamp:timestamp+(time+(hold?320:0))/1000}:{}),touchPoints:[]});
   }
   await page.evaluate(open=>{
    const P=Play, b=P.isle('Test Island'), c=b.sites.find(q=>q.kind==='castle');
    let t=20000;
    window.F=(n=0,draw=false)=>{
     for(let i=0;i<n;i++){step(1/30,t+=33.4);P.tick(1/30,t)}
     if(draw)frame(t+=34);
    };
    window.setup=(z=36)=>{
     P.testing.take('daylace');P.tale.leave();P.foes=[];P.shots=[];P.talking=P.panel=false;P.near=null;
     P.put(b.x+c.x,b.y+c.z+z+(open?82:0));vista.landAt(player);yaw=0;pitch=.19;zoom=1.31;
     F(25,true);P.cutlassBalance=100;P.safe=0;P.save.hp=P.hearts();
    };
    window.target=(x,z,props={})=>{
     const m=P.me();
     return P.spawn('duelist',m.x+x,m.z+z,{hp:50,t:30,state:'rest',born:1,...props});
    };
    window.effects=(prefix)=>vista.stage.group.children.filter(e=>e.visible&&e.name.startsWith(prefix)).length;
    setup();
   },!!process.env.OPEN);
   const testPad=await page.evaluate(()=>{
    const P=Play,b=P.isle('Test Island'),s=b.sites.find(q=>q.kind==='stage');
    P.testing.take(null);
    const pads=[];
    for(const part of P.parts)part.draw?.(pads,P.time);
    P.put(b.x+s.x,b.y+s.z+18);vista.landAt(player);F(2,true);
    pads.length=0;
    for(const part of P.parts)part.draw?.(pads,P.time);
    const pad=pads.find(o=>o.id==='test-p-daylace');
    if(!pad)return null;
    P.put(pad.x,pad.z);vista.landAt(player);F(3,true);
    return P.near?.label;
   });
   assert.equal(testPad,'Press: Daylace');
   await touch('#act');
   assert.equal(await page.evaluate(()=>Play.save.stray.id),'daylace');
   await page.evaluate(()=>setup());
   const shot=async name=>{
    if(!process.env.SHOTS)return;
    const camera=await page.evaluate(()=>{
     const saved=[yaw,pitch];yaw+=.64;pitch=.36;
     $('note').style.visibility='hidden';$('wash').style.opacity=0;F(0,true);
     return saved;
    });
    await page.screenshot({path:process.env.SHOTS+'/'+look+'-'+name+'.png',timeout:90000});
    await page.evaluate(([a,b])=>{yaw=a;pitch=b},camera);
   };
   assert.equal(await page.locator('#copper-action').innerText(),'Lace');
   assert.equal(await page.locator('#copper-action-2').innerText(),'Kick');
   await page.evaluate(()=>{window.left=target(-2.3,-15);window.right=target(2.3,-15)});
   await touch('#copper-action');
   const fan=await page.evaluate(()=>{F(3,true);return {left:left.hp,right:right.hp,ribbons:effects('daylace-ribbon'),uses:Play.save.stray.uses}});
   assert(fan.left<50&&fan.right<50&&fan.ribbons>=2&&fan.uses===25,JSON.stringify(fan));
   await shot('fan');

   await page.evaluate(()=>{setup(55);window.daylaceStart=Play.me()});
   await touch('#copper-action',480);
   await page.evaluate(()=>F(7,true));
   await shot('street');
   const street=await page.evaluate(()=>{F(20,true);return {d:Play.far(daylaceStart.x,daylaceStart.z),floor:!Play.air.on,free:!vista.solid(player.x,player.y,.9)}});
   assert(street.d>12&&street.floor&&street.free,JSON.stringify(street));

   await page.evaluate(()=>{setup(55);window.daylaceStart=Play.me()});
   await touch('#roll');
   assert(await page.evaluate(()=>{F(5,true);return Play.dodge&&Play.strayPose()?.hide&&effects('daylace-roll')>=1}));
   await shot('roll');
   assert(await page.evaluate(()=>{F(22,true);return !Play.dodge&&Play.far(daylaceStart.x,daylaceStart.z)>9&&!Play.strayPose()?.hide}));

   await page.evaluate(()=>{setup(63);window.daylaceStart=Play.me()});
   let high=0;
   for(let i=0;i<4;i++){
    await touch('#copper-action-2');
    high=Math.max(high,await page.evaluate(()=>{F(9,true);return Play.air.h}));
    if(i===2)await shot('flight');
   }
   const air=await page.evaluate(()=>{const P=Play,r={air:P.air.on,uses:P.save.stray.uses,far:P.far(daylaceStart.x,daylaceStart.z)};F(140);return {...r,down:!P.air.on,free:!vista.solid(player.x,player.y,.9)}});
   assert(air.air&&air.uses===28&&air.far>35&&high>10&&air.down&&air.free,JSON.stringify({high,...air}));

   await page.evaluate(()=>{setup(54);window.rained=target(0,-20)});
   await touch('#copper-action-2',490,async()=>{
    await page.waitForTimeout(240);await page.evaluate(()=>F(1,true));
    await shot('gather');
   });
   const rain=await page.evaluate(()=>{F(19,true);return {hp:rained.hp,ribbons:effects('daylace-ribbon'),splashes:effects('daylace-splash')}});
   assert(rain.hp<50&&rain.ribbons>=6&&rain.splashes>=6,JSON.stringify(rain));
   await shot('rain');
   const split=await page.evaluate(()=>{
    const P=Play;setup();P.hour='noon';P.rule=null;const f=target(0,-5),hp=P.save.hp;
    P.hurt(1,'Swing',{from:f});F(2,true);
    return {protected:P.save.hp===hp,ribbons:effects('daylace-part-'),image:effects('daylace-parting-body')};
   });
   assert(split.protected&&split.ribbons>=3&&split.image===1,JSON.stringify(split));
   await shot('pass');

   const defense=await page.evaluate(()=>{
    const P=Play;
    function harm(props,hour,rule,cover=false){
     setup();const f=target(0,-5,props),h=P.save.hp;P.hour=hour;P.rule=rule;
     const old=vista.roofAt;if(cover)vista.roofAt=(x,z)=>({y:P.ground(x,z)+8});
     P.hurt(1,'Swing',{from:f});vista.roofAt=old;P.rule=null;
     return P.save.hp<h;
    }
    return [harm({},'noon',null),harm({spirit:true},'noon',null),harm({boss:'captain'},'noon',null),
     harm({},'night',null),harm({},'noon',{fog:.02}),harm({},'noon',null,true)];
   });
   assert.deepEqual(defense,[false,true,true,true,true,true]);
   await page.evaluate(()=>{
    setup();const attacker=target(0,-5);
    $('copper-action').addEventListener('pointerdown',()=>{
     Play.hurt(1,'Swing',{from:attacker});
    },{once:true});
   });
   await touch('#copper-action',55,null,false);
   const meeting=await page.evaluate(()=>{F(2,true);return {copies:effects('daylace-image'),hp:Play.save.hp,uses:Play.save.stray.uses,note:$('note').textContent,balance:Math.floor(Play.cutlassBalance)}});

   assert(meeting.copies===2&&meeting.uses===25,JSON.stringify(meeting));
   await shot('meeting');

   await page.evaluate(()=>{
    const P=Play,b=P.isle('Glass Harbor');
    const save={...P.save,chapter:0,side:'adventure',flags:{},stray:{v:1,id:null,rank:0,uses:0,site:'Petalwind'},
     pos:{x:P.shore(b).x,y:P.shore(b).y}};
    localStorage.setItem(playKeys.adventure,JSON.stringify(save));
   });
   await page.goto(url.replace('?test&','?voyage=adventure&'),{timeout:90000});
   await page.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista&&!Play.test);
   const voyage=await page.evaluate(()=>{
    const P=Play;
    let t=22000;
    window.F=(n=0,draw=false)=>{
     for(let i=0;i<n;i++){step(1/30,t+=33.4);P.tick(1/30,t)}
     if(draw)frame(t+=34);
    };
    P.tale.leave();P.foes=[];P.shots=[];
    P.ashore(P.isle('Glass Harbor'));vista.landAt(player);F(50,true);
    P.hour='noon';P.rule=null;
    window.plot=P.daylaceSites();
    window.at=(p,a=0)=>{P.put(p.x,p.z);vista.landAt(player);yaw=a;pitch=.20;P.safe=40;F(3,true)};
    if(!plot)return {found:false,place:P.land()?.name};
    at(plot.keeper);
    return {found:true,place:P.land()?.name,offer:P.near?.label};
   });
   assert(voyage.found&&voyage.place==='Glass Harbor'&&/glasswright/.test(voyage.offer),JSON.stringify(voyage));
   await touch('#act');
   await page.evaluate(()=>at(plot.source));
   assert.match(await page.locator('#act').innerText(),/reflector/);
   await touch('#act');
   await page.evaluate(()=>at(plot.at));
   assert.match(await page.locator('#act').innerText(),/Take Daylace/);
   await touch('#act');
   await page.evaluate(()=>{at(plot.source,Math.atan2(plot.lens.x-plot.source.x,plot.source.z-plot.lens.z));Play.hour='noon';Play.cutlassBalance=100});
   await touch('#copper-action');
   const trained=await page.evaluate(()=>{
    F(3,true);const s=Play.save.stray;
    return {id:s.id,rank:s.rank,uses:s.uses,errand:Play.save.flags.daylaceGlass};
   });
   assert.deepEqual(trained,{id:'daylace',rank:2,uses:8,errand:3});
   await page.evaluate(()=>{Play.keep();Play.load()});
   assert.equal(await page.evaluate(()=>Play.save.stray.id),'daylace');
   const losses=await page.evaluate(()=>{
    const P=Play;
    const drown=()=>{P.safe=0;P.save.hp=.5;P.hurt(3,'Washed down',{air:1})};
    P.fade=fn=>fn();
    delete P.save.flags.spared;
    drown();
    const first=P.save.stray.id;
    drown();
    const second={...P.save.stray};
    P.load();
    const persisted=P.save.stray.lostId;
    const port=P.isle(second.site);
    if(!port)return {first,persisted,lost:second.lostId,site:second.site,second};
    P.ashore(port);vista.landAt(player);F(8,true);
    const things=[];
    for(const part of P.parts)part.draw?.(things,P.time);
    const find=things.find(q=>q.id==='stray-daylace');
    if(find)at(find);
    return {first,persisted,lost:second.lostId,site:second.site,take:P.near?.label};
   });
   assert(losses.first==='daylace'&&losses.lost==='daylace'&&losses.persisted==='daylace'&&losses.site&&losses.take==='Take Daylace',JSON.stringify(losses));
   await touch('#act');
   assert.equal(await page.evaluate(()=>Play.save.stray.id),'daylace');
   assert.deepEqual(errors,[]);
   console.log('PASS',look,JSON.stringify({fan,street,high,air,rain,defense,meeting,trained,losses}));
   await page.close();
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
