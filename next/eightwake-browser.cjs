const assert=require('node:assert/strict');
const {chromium}=require('playwright');

(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
  for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
   const p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true});
   const errors=[];p.on('pageerror',e=>errors.push(e.message));
   await p.addInitScript(()=>{
    window.requestAnimationFrame=()=>0;
    if(sessionStorage.eightwakeTest)return;
    sessionStorage.eightwakeTest='1';
    localStorage.setItem('pirate-next.play.v1','{"v":1,"flags":{"spared":1},"name":"Rin","coins":73,"hp":5,"hull":6}');
   });
   const open=async(reload=false)=>{
    if(reload)await p.reload({timeout:90000});
    else await p.goto('http://127.0.0.1:'+(process.env.PORT||8765)+'/?voyage=adventure&look='+look,{timeout:90000});
    await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&!!Play.eightwake);
    await p.evaluate(()=>{
     const P=Play;P.fade=f=>f();P.tale.leave();P.tale.land=()=>{};
     P.talking=P.panel=P.fading=false;P.wild.enabled=false;
     document.querySelectorAll('dialog[open]').forEach(d=>d.close());
     document.body.classList.remove('talking','panel');$('tip').hidden=true;
     let now=30000;
     window.advance=n=>{for(let i=0;i<n;i++){step(1/30,now+=1000/30);P.tick(1/30,now)}};
     window.render=()=>frame(now+=34)
    })
   };
   async function touch(selector,hold=false){
    const box=await p.locator(selector).boundingBox();assert(box,selector+' is visible');
    const pt={x:box.x+box.width/2,y:box.y+box.height/2};
    if(!hold)return p.touchscreen.tap(pt.x,pt.y);
    const c=await p.context().newCDPSession(p);
    await c.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[pt]});
    await p.waitForTimeout(485);
    await c.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
    await c.detach()
   }
   await open();
   await p.evaluate(()=>{Play.ashore(Play.isle('Nacre Key'));Play.ship.sync();vista.landAt(player);Play.talking=false});
   for(const [key,expect] of [['keeper','Speak to the salvage diver'],['crate','Unlash the wet salvage crate'],['token','Take Eightwake']]){
    const label=await p.evaluate(key=>{
     const q=Play.eightwake.sites()[key];Play.put(q.x,q.z);vista.landAt(player);advance(1);render();
     return Play.near?.label
    },key);
    assert.equal(label,expect);await touch('#act')
   }
   const q=await p.evaluate(()=>{
    const P=Play,s=P.eightwake.sites(),b=P.land();P.setRule(null);P.safe=40;
    for(let r=14;r<120;r+=5)for(let i=0;i<32;i++){
     const x=s.token.x+Math.sin(i*.196)*r,z=s.token.z+Math.cos(i*.196)*r;
     if(islandAt(x,z)!==b)continue;
     P.put(x,z);vista.landAt(player);
     const free=[0,4,8,12,16].every(dx=>[-5,0,5].every(dz=>islandAt(x+dx,z+dz)===b&&vista.strayFit(x+dx,z+dz,1.1)));
     if(free)return {x,z}
    }
    throw Error('No clear combat lane');
   });
   const setup=async(sweep=false)=>p.evaluate(([q,sweep])=>{
    const P=Play;P.put(q.x,q.z);P.foes=[];P.eightwake.reset();P.cutlassBalance=100;
    window.one=P.spawn('guard',q.x+5,q.z,{hp:30,state:'rest',t:15,born:1,rot:0,stay:1});
    window.two=P.spawn('guard',q.x+(sweep?0:12),q.z+(sweep?5:0),{hp:30,state:'rest',t:15,born:1,rot:0,stay:1});
    yaw=Math.PI/2;advance(1);render()
   },[q,sweep]);
   await setup();
   await touch('#copper-action');
   assert.equal(await p.evaluate(()=>Play.eightwake.action?.mode),'flick');
   await p.evaluate(()=>{advance(25);render()});
   assert(await p.evaluate(()=>one.hp<30&&two.hp<30),'the first foe physically strikes the second');
   await setup(true);
   await touch('#copper-action',true);
   assert.equal(await p.evaluate(()=>Play.eightwake.action?.mode),'crown');
   await p.evaluate(()=>{advance(13);render()});
   if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/eightwake-'+look+'-'+width+'.jpg',quality:85,timeout:90000});
   assert(await p.evaluate(()=>one.hp<30&&two.hp<30),'the sweep hits separate sectors');
   await p.evaluate(()=>{
    const P=Play,m=P.eightwake.moorings();P.foes=[];P.eightwake.reset();P.cutlassBalance=100;P.put(m.left.x,m.left.z);vista.landAt(player);
    yaw=Math.atan2(m.right.x-m.left.x,-(m.right.z-m.left.z));advance(1);render()
   });
   const mooring=await p.evaluate(()=>{
    const P=Play,m=P.eightwake.moorings();
    const b0=P.land(),b1=islandAt(m.right.x,m.right.z),angle=Math.atan2(m.right.x-player.x,-(m.right.z-player.y));
    return {at:P.me(),sites:m,view:yaw,angle,b0:b0?.name,b1:b1?.name,body:P.bodies().filter(([x,z,r])=>Math.hypot(x-m.right.x,z-m.right.z)<r+1.1),dry:vista.strayFit(m.right.x,m.right.z,1.25),balance:P.cutlassBalance}
   });
   await touch('#copper-action',true);
   const course=await p.evaluate(()=>({mode:Play.eightwake.action?.mode,note:$('note')?.textContent,balance:Play.cutlassBalance}));
   assert.equal(course.mode,'cross',JSON.stringify({mooring,course}));
   assert(await p.evaluate(()=>{
    const P=Play;
    for(let i=0;i<42;i++){
     advance(1);
     const t=P.eightwake.getTravel();
     if(!t||islandAt(player.x+t.x,player.y+t.z))continue;
     render();P.keep();
     return t.lift>0&&P.far(P.save.pos.x,P.save.pos.y)<.02&&
      P.far(P.eightwake.moorings().right.x,P.eightwake.moorings().right.z)>10
    }
    return false
   }),'midwater rig stays above open sea while the save stays on dry departure footing');
   if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/eightwake-moor-'+look+'-'+width+'.jpg',quality:85,timeout:90000});
   await p.evaluate(()=>{advance(44);render();Play.keep()});
   const done=await p.evaluate(()=>[Play.far(Play.eightwake.moorings().right.x,Play.eightwake.moorings().right.z),Play.save.stray.id,Play.save.stray.uses]);
   assert.deepEqual(done,[0,'eightwake',3]);
   const wall=await p.evaluate(()=>{
    const P=Play;
    for(const name of ['Moondrop','Ravenport','Copperlight']){
     const b=P.isle(name),s=b.sites.find(s=>s.kind==='town');
     P.ashore(b);P.ship.sync();P.setRule(null);P.foes=[];P.eightwake.reset();P.cutlassBalance=100;
     const x0=b.x+s.x,z0=b.y+s.z;P.put(x0,z0);vista.landAt(player);vista.measure(1200);
     const good=(x,z)=>islandAt(x,z)===b&&vista.strayFit(x,z,1.25);
     for(let x=x0-50;x<x0+50;x+=3)for(let z=z0-50;z<z0+50;z+=3){
      if(!good(x,z))continue;
      for(let i=0;i<12;i++){
       const a=i*Math.PI/6,dx=Math.sin(a),dz=-Math.cos(a);
       if(!vista.blocked(x+dx*2.9,z+dz*2.9))continue;
       for(const d of [10,13,16,19,22]){
        if(!good(x+dx*d,z+dz*d))continue;
        const c=vista.climb(x,z,x+dx*d,z+dz*d);
        if(!c||c.top<3||c.top>=28)continue;
        P.put(x,z);yaw=a;advance(1);render();return {name,x,z,top:c.top}
       }
      }
     }
    }
    return null
   });
   assert(wall,'a real climbable town wall');
   await touch('#copper-action',true);
   const arc=await p.evaluate(()=>Play.eightwake.action?.anchor?.over);
   assert(arc?.top>=3,'the real terrain sampler supplies a climb height');
   await p.evaluate(()=>advance(20));
   assert(await p.evaluate(top=>Play.eightwake.getTravel()?.lift>=top-.3,arc.top),'the captain rises above the obstruction');
   await p.evaluate(()=>{advance(17);render();Play.keep()});
   assert(await p.evaluate(wall=>Play.far(wall.x,wall.z)>6,wall),'the captain lands on the opposite footing');
   await open(true);
   assert.deepEqual(await p.evaluate(()=>[Play.save.stray.id,Play.save.stray.uses,Play.eightwake.action]),['eightwake',4,null]);
   await p.evaluate(()=>{Play.falling=false;Play.fall('Test defeat')});
   assert.deepEqual(await p.evaluate(()=>[Play.save.stray.id,Play.save.stray.lostId,!!Play.isle(Play.save.stray.site)]),[null,'eightwake',true]);
   const recover=await p.evaluate(()=>{
    const P=Play;P.talking=P.panel=false;P.ashore(P.isle(P.save.stray.site||'Petalwind'));P.ship.sync();vista.landAt(player);
    const props=[];for(const part of P.parts)part.draw?.(props,P.time);
    const token=props.find(q=>q.id==='stray-eight');
    if(!token)return null;
    P.put(token.x,token.z);advance(1);render();return P.near?.label
   });
   assert.equal(recover,'Take Eightwake');await touch('#act');
   assert.deepEqual(await p.evaluate(()=>[Play.save.stray.id,Play.save.stray.lostId,Play.save.stray.uses]),['eightwake',null,0]);
   assert.deepEqual(errors,[]);
   console.log('PASS',look,width,height,'discovery, foe collision, sweep, real water crossing and wall climb, reload, defeat and recovery');await p.close()
  }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
