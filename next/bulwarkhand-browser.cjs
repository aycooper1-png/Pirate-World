// Serve next/ on PORT. Actual touch controls; encounter positions and save milestones are staged.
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
    requestAnimationFrame=()=>0;
    if(!sessionStorage.bulwarkTestSeed){
     sessionStorage.bulwarkTestSeed='1';
     localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,flags:{spared:1},name:'Rin',coins:40,hp:5,hull:6}));
    }
   });
   const open=async reload=>{
    if(reload)await page.reload();
    else await page.goto('http://127.0.0.1:'+(process.env.PORT||8765)+'/?voyage=adventure&look='+look);
    await page.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&Play.bulwark&&vista);
    await page.evaluate(()=>{
     const P=Play;P.fade=move=>move();P.tale.leave();P.tale.land=()=>{};
     P.talking=P.panel=P.fading=false;for(const d of document.querySelectorAll('dialog[open]'))d.close();
     document.body.classList.remove('talking','panel');
     $('tip').hidden=true;P.wild.enabled=false;P.foes=[];P.safe=0;
     let time=180000;
     window.advance=(n=1,draw=false)=>{
      for(let i=0;i<n;i++){time+=33.4;step(1/30,time);P.tick(1/30,time)}
      if(draw)frame(time+=33.4);
     };
     window.place=(p,heading=0)=>{
      P.put(p.x,p.z);yaw=heading;dir=heading-Math.PI/2;pitch=.23;vista.landAt(player);
      dx=dy=0;vista.quality('lite');advance(3,true);
     };
     window.approach=part=>{
      const s=P.bulwark.sites();if(!s)throw Error('No spare quay at Ravenport');
      place(s[part]);return P.near?.label;
     };
     P.ashore(P.isle('Ravenport'));P.ship.sync();vista.landAt(player);advance(2);
    });
   };
   const cdp=await page.context().newCDPSession(page);
   const touch=async (selector,hold=0)=>{
    const box=await page.locator(selector).boundingBox();assert(box,'VISIBLE '+selector);
    const x=box.x+box.width/2,y=box.y+box.height/2;
    if(!hold)return page.touchscreen.tap(x,y);
    await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});
    await page.waitForTimeout(hold);
    await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
   };
   await open(false);
   const story=await page.evaluate(()=>JSON.stringify(Play.save.tales));
   for(const [part,label] of [['keeper','Speak to the quay mason'],['first','Set the low stone'],['second','Turn the end stone'],['plinth','Take Bulwarkhand']]){
    assert.equal(await page.evaluate(part=>approach(part),part),label);
    await touch('#act');
   }
   assert.equal(await page.evaluate(()=>Play.save.stray.id),'bulwarkhand');
   assert.equal(await page.evaluate(()=>JSON.stringify(Play.save.tales)),story);

   const lane=await page.evaluate(()=>{
    const P=Play,b=P.land(),c=P.bulwark.sites().plinth;
    function check(x,z,h,r){return islandAt(x,z)===b&&vista.strayFit(x,z,r)&&Math.abs(P.ground(x,z)-h)<1.75}
    const people=P.bodies(),dock=P.shore(b);
    for(const r of [0,18,32,48,67,84])for(let i=0;i<20;i++){
     const u=i*Math.PI/10,p={x:c.x+Math.cos(u)*r,z:c.z+Math.sin(u)*r};
     if(!check(p.x,p.z,P.ground(p.x,p.z),1.6))continue;
     for(let j=0;j<16;j++){
      const a=j*Math.PI/8,x=p.x+Math.sin(a)*13,z=p.z-Math.cos(a)*13,h=P.ground(x,z);
      if(Math.hypot(x-dock.x,z-dock.y)<26||b.sites.some(s=>Math.hypot(x-b.x-s.x,z-b.y-s.z)<22)
        ||people.some(([u,v,rr])=>Math.hypot(u-x,v-z)<15+rr))continue;
      if(Array.from({length:9},(_,k)=>-12+k*3).every(k=>
       check(x+Math.cos(a+.31)*k,z+Math.sin(a+.31)*k,h,3.1))){
       place(p,a);P.cutlassBalance=100;return {p,a,x,z};
      }
     }
    }
    return null;
   });
   assert(lane,'open dry Ravenport wall lane');

   // Override the fixture's incoming body locations only; the actual wall, hit and shot logic remain in use.
   await page.evaluate(({x,z,a})=>{
    const P=Play;
    window.light=P.spawn('boar',x+Math.cos(a+.31)*2,z+Math.sin(a+.31)*2,{hp:15});
    window.heavy=P.spawn('boar',x-Math.cos(a+.31)*2,z-Math.sin(a+.31)*2,{hp:20,size:2.1});
    for(const f of [light,heavy]){f.state='rest';f.t=99}
    P.cutlassBalance=100;
   },lane);
   await touch('#copper-action',475);
   const raised=await page.evaluate(()=>{
    const P=Play,w=P.bulwark.live.get('wall');
    return w?{balance:P.cutlassBalance,count:w.parts.length,height:w.height}:null;
   });
   assert.deepEqual(raised,{balance:66,count:6,height:13.5});
   const rise=await page.evaluate(()=>{
    advance(2);
    const P=Play,w=P.bulwark.live.get('wall');
    return w.parts.map(s=>s.rise);
   });
   assert(rise[0]>0&&rise[1]===0,'slabs rise in order: '+rise);
   const hit=await page.evaluate(()=>{
    advance(27,true);
    const P=Play,w=P.bulwark.live.get('wall');
    return {light:light.bulwarkHits?.wall,heavy:heavy.bulwarkHits?.wall,
     heavyLift:heavy.bulwarkLift||0,wall:w.serial,blocked:vista.blocked(w.x,w.z)};
   });
   assert.deepEqual(hit,{light:hit.wall,heavy:hit.wall,heavyLift:0,wall:hit.wall,blocked:true});
   if(shots)await page.screenshot({path:shots+'/'+look+'-slipwall.jpg',quality:85});
   const shot=await page.evaluate(()=>{
    const P=Play,w=P.bulwark.live.get('wall'),u=Math.sin(w.angle),v=-Math.cos(w.angle);
    P.foes=[];P.safe=9;
    for(const sign of [-1,1])P.shot(w.x+sign*u*8,w.z+sign*v*8,w.x-sign*u*8,w.z-sign*v*8,{v:80,y:3,r:.1});
    advance(8);
    return {shots:P.shots.length,wallHp:w.hp};
   });
   assert.deepEqual(shot,{shots:0,wallHp:3});
   const charges=await page.evaluate(()=>{
    const P=Play,w=P.bulwark.live.get('wall'),u=Math.sin(w.angle),v=-Math.cos(w.angle);
    const foes=[-1,1].map(sign=>{
     const f=P.spawn('boar',w.x+sign*u*8,w.z+sign*v*8,{hp:20});
     f.state='dash';f.dash=f.rot=Math.atan2(-sign*u,-sign*v);f.v=66;f.t=.5;return {f,sign};
    });
    advance(9);
    return foes.map(({f,sign})=>[f.state,sign*((f.x-w.x)*u+(f.z-w.z)*v)>1.4]);
   });
   assert.deepEqual(charges,[['rest',true],['rest',true]]);
   await page.evaluate(()=>{Play.foes=[]});
   await page.evaluate(({p,a})=>{Play.bulwark.reset();place(p,a);Play.safe=0;Play.cutlassBalance=100},lane);
   await touch('#copper-action');
   await page.evaluate(()=>advance(8,true));
   const stepHit=await page.evaluate(({p,a})=>{
    const P=Play;P.bulwark.reset();place(p,a);P.cutlassBalance=100;
    const foe=P.spawn('boar',p.x+Math.sin(a)*10,p.z-Math.cos(a)*10,{hp:15});
    foe.state='rest';foe.t=99;window.stepFoe=foe;return foe.hp;
   },lane);
   await touch('#copper-action');await page.evaluate(()=>advance(7));
   assert(await page.evaluate(hp=>stepFoe.hp<hp&&stepFoe.bulwarkLift>Play.time,stepHit),'tap targets and launches the nearest front foe');
   await page.evaluate(({p,a})=>{Play.foes=[];Play.bulwark.reset();place(p,a);Play.cutlassBalance=100},lane);
   await touch('#copper-action');await page.evaluate(()=>advance(8,true));
   const raisedStep=await page.evaluate(()=>{
    const Q=Play.bulwark.live.get('step');
    if(!Q)return null;
    place(Q);return Play.bulwark.top(Q.x,Q.z);
   });
   assert(raisedStep>2,'low step is walkable');
   await touch('#jump');
   assert(await page.evaluate(()=>{advance(10);return jumpHeight()})>4,'jump from step rises higher');
   await page.evaluate(({p,a})=>{
    const P=Play;advance(34);P.bulwark.reset();place(p,a);P.safe=0;P.cutlassBalance=100;
    P.save.stray.rank=3;P.save.stray.uses=24;
    document.querySelector('#copper-action').addEventListener('pointerdown',event=>{
     const notes=[],note=P.ui.note;
     P.ui.note=(...args)=>{notes.push(args[0]);return note(...args)};
     const m=P.me(),hp=P.save.hp;
     const foe={x:m.x+Math.sin(a)*7,z:m.z-Math.cos(a)*7};
     window.brace={hurt:P.hurt(1,'Fixture timed blow',{from:foe}),hp,after:P.save.hp};
     if(window.brace.hurt)Object.assign(window.brace,{notes,delay:Math.round(performance.now()-event.timeStamp)});
     P.ui.note=note;
    },{once:true});
   },lane);
   await touch('#copper-action',85);
   const brace=await page.evaluate(()=>({fixture:window.brace,price:Play.cutlassBalance,raised:Play.bulwark.live.has('meeting')}));
   assert(brace.fixture&&brace.fixture.hurt===false&&brace.fixture.hp===brace.fixture.after&&brace.price===81&&brace.raised,JSON.stringify(brace));
   await page.evaluate(()=>Play.keep());

   await open(true);
   assert.equal(await page.evaluate(()=>Play.save.stray.id),'bulwarkhand');
   assert.equal(await page.evaluate(()=>Play.bulwark.live.size),0);
   await page.evaluate(()=>{Play.safe=0;Play.hurt(30,'Fixture defeat');advance(3)});
   assert.equal(await page.evaluate(()=>Play.save.stray.lostId),'bulwarkhand');
   const recovery=await page.evaluate(()=>{
    const P=Play,b=P.isle(P.save.stray.site||'Petalwind');P.ashore(b);vista.landAt(player);advance(4,true);
    const list=[];for(const part of P.parts)part.draw?.(list,180);
    const q=list.find(o=>o.kind==='bulwark-token');if(!q)return null;
    place(q);return P.near?.label;
   });
   assert.equal(recovery,'Take Bulwarkhand');await touch('#act');
   assert.equal(await page.evaluate(()=>Play.save.stray.id),'bulwarkhand');
   assert.equal(await page.evaluate(()=>Play.save.stray.rank),2);
   assert.deepEqual(errors,[]);
   console.log('PASS',look,width,height,'stone exercise, six rising slabs, hostile launch/stagger, shots and charges checked from both sides, jump step, Crossbrace, reload, defeat and recovery');
   await page.close();
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
