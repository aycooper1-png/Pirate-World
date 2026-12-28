const assert=require('node:assert/strict');
const {chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
  for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
   const p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true});
   const errors=[];p.on('pageerror',e=>errors.push(e.message));
   p.on('console',m=>{if(m.type()==='error'&&/WebGLProgram|TypeError|ReferenceError/.test(m.text()))errors.push(m.text())});
   await p.addInitScript(()=>{
    window.requestAnimationFrame=()=>0;
    if(sessionStorage.lowstarTest)return;
    sessionStorage.lowstarTest='1';
    localStorage.setItem('pirate-next.play.v1','{"v":1,"flags":{"spared":1},"name":"Rin","coins":73,"hp":5,"hull":6}')
   });
   const start=async(reload=false)=>{
    if(reload)await p.reload({timeout:90000});
    else await p.goto('http://127.0.0.1:'+(process.env.PORT||8765)+'/?voyage=adventure&look='+look,{timeout:90000});
    await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&!!Play.lowstar);
    await p.evaluate(()=>{
     const P=Play;P.fade=f=>f();P.tale.leave();P.tale.land=()=>{};
     P.talking=P.panel=P.fading=false;P.wild.enabled=false;
     document.querySelectorAll('dialog[open]').forEach(d=>d.close());
     document.body.classList.remove('talking','panel');$('tip').hidden=true;
     let t=30000;
     window.advance=n=>{for(let i=0;i<n;i++){step(1/30,t+=1000/30);P.tick(1/30,t)}};
     window.view=()=>vista(P.clock(t,P.land()),P.land(),yaw,pitch,eyes)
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
   await start();
   await p.evaluate(()=>{Play.ashore(Play.isle('Copperlight'));Play.ship.sync();vista.landAt(player);Play.talking=false});
   for(const [key,expect] of [['pin','Pull the salvage pin'],['balance','Set the salvage weight level'],['token','Take Lowstar']]){
    const label=await p.evaluate(key=>{
     const q=Play.lowstar.sites()[key];Play.put(q.x,q.z);vista.landAt(player);advance(1);view();
     return Play.near?.label
    },key);
    assert.equal(label,expect);await touch('#act')
   }
   assert.equal(await p.evaluate(()=>Play.save.stray.rank),1);
   const spot=await p.evaluate(()=>{
    const P=Play,b=P.land(),s=P.lowstar.sites();
    P.setRule(null);P.safe=40;
    for(let r=14;r<125;r+=4)for(let i=0;i<36;i++){
     const x=s.token.x+Math.cos(i*Math.PI/18)*r,z=s.token.z+Math.sin(i*Math.PI/18)*r;
     if(islandAt(x,z)!==b)continue;
     P.put(x,z);vista.landAt(player);
     const h=P.ground(x,z);
     if([0,4,8,12,16,20].every(dx=>[-6,0,6].every(dz=>islandAt(x+dx,z+dz)===b&&vista.strayFit(x+dx,z+dz,1.25)&&Math.abs(P.ground(x+dx,z+dz)-h)<1.9)))return {x,z}
    }
    throw Error('No clear, dry fixture');
   });
   const layout=async()=>p.evaluate(({x,z})=>{
    const P=Play;P.put(x,z);P.foes=[];P.lowstar.reset();P.cutlassCancel();P.cutlassBalance=100;yaw=Math.PI/2;
    window.one=P.spawn('guard',x+5,z,{hp:30,state:'rest',t:25,born:1,rot:0,stay:1});
    window.heavy=P.spawn('brute',x+5,z-4,{hp:30,state:'rest',t:25,born:1,rot:0,stay:1});
    window.outside=P.spawn('guard',x+16,z,{hp:30,state:'rest',t:25,born:1,rot:0,stay:1});
    const crate=P.lowstar.sites().crate;crate.x=x+5;crate.z=z+4;
    advance(1);view()
   },spot);
   await layout();
   await touch('#copper-action');
   assert.equal(await p.evaluate(()=>Play.cutlassBalance),79);
   const lift=await p.evaluate(()=>{
    advance(17);view();return {light:one.lowstarLift,heavy:heavy.lowstarLift||0,far:outside.lowstarLift||0,crate:Play.lowstar.sites().crate.lowstarLift};
   });
   assert(lift.light>5&&lift.crate>5&&lift.heavy===0&&lift.far===0,JSON.stringify(lift));
   if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/lowstar-'+look+'-'+width+'-lift.jpg',quality:83,timeout:90000});
   await p.evaluate(()=>advance(42));assert.deepEqual(await p.evaluate(()=>[one.lowstarLift,one.lowstarFloat,Play.lowstar.action]),[0,false,null]);
   await layout();
   await touch('#copper-action',true);
   assert.equal(await p.evaluate(()=>Play.cutlassBalance),55);
   await p.evaluate(()=>{advance(19);view()});
   assert.equal(await p.evaluate(()=>Play.lowstar.action.carried.some(s=>s.actor===outside)),false,'people outside the ring can walk normally but are not carried');
   if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/lowstar-'+look+'-'+width+'-tilt.jpg',quality:83,timeout:90000});
   await p.evaluate(()=>{advance(24);view();Play.keep()});
   const motion=await p.evaluate(({x})=>({
    hero:player.x-x,light:one.x-x-5,heavy:heavy.x-x-5,far:outside.x-x-16,crate:Play.lowstar.sites().crate.x-x-5,uses:Play.save.stray.uses
   }),spot);
   assert(motion.hero>6&&motion.light>4&&motion.crate>4&&motion.heavy>1&&motion.heavy<motion.light,JSON.stringify(motion));
   assert.equal(motion.uses,2);
   const wall=await p.evaluate(()=>{
    const P=Play,b=P.isle('Moondrop'),s=b.sites.find(s=>s.kind==='town');
    P.ashore(b);P.ship.sync();P.setRule(null);P.foes=[];P.lowstar.reset();P.cutlassBalance=100;
    const x0=b.x+s.x,z0=b.y+s.z;P.put(x0,z0);vista.landAt(player);
    for(let x=x0-46;x<x0+46;x+=3)for(let z=z0-46;z<z0+46;z+=3){
     if(!vista.strayFit(x,z,1.3))continue;
     for(let i=0;i<12;i++){
      const a=i*Math.PI/6,dx=Math.sin(a),dz=-Math.cos(a),h=P.ground(x,z);
      if(![1,2,3].every(d=>vista.strayFit(x+dx*d,z+dz*d,1.3)&&Math.abs(P.ground(x+dx*d,z+dz*d)-h)<.85))continue;
      const stop=[4,5,6,7,8,9,10].find(d=>vista.walled(x+dx*d,z+dz*d,.30));
      if(!stop)continue;
      P.put(x,z);yaw=a;advance(1);view();return {x,z,dx,dz,stop};
     }
    }
    return null
   });
   assert(wall,'a real wall and safe approach');
   await touch('#copper-action',true);
   assert.equal(await p.evaluate(()=>Play.lowstar.action?.mode),'tilt');
   const halted=await p.evaluate(w=>{
    advance(25);view();
    return {stopped:Play.lowstar.action?.stopped.has(null),d:(player.x-w.x)*w.dx+(player.y-w.z)*w.dz};
   },wall);
   assert(halted.stopped&&halted.d<wall.stop,JSON.stringify({halted,wall}));
   await p.evaluate(()=>{advance(14);Play.keep()});
   await start(true);
   assert.deepEqual(await p.evaluate(()=>[Play.save.stray.id,Play.save.stray.uses,Play.lowstar.action]),['lowstar',3,null]);
   await p.evaluate(()=>{Play.falling=false;Play.fall('Test defeat')});
   assert.deepEqual(await p.evaluate(()=>[Play.save.stray.id,Play.save.stray.lostId,!!Play.isle(Play.save.stray.site)]),[null,'lowstar',true]);
   const recover=await p.evaluate(()=>{
    const P=Play;P.talking=P.panel=false;P.ashore(P.isle(P.save.stray.site||'Petalwind'));P.ship.sync();vista.landAt(player);
    const props=[];for(const part of P.parts)part.draw?.(props,P.time);
    const token=props.find(q=>q.id==='stray-low');
    if(!token)return null;
    P.put(token.x,token.z);advance(1);view();return P.near?.label
   });
   assert.equal(recover,'Take Lowstar');await touch('#act');
   assert.deepEqual(await p.evaluate(()=>[Play.save.stray.id,Play.save.stray.lostId,Play.save.stray.uses]),['lowstar',null,0]);
   assert.deepEqual(errors,[]);
   console.log('PASS',look,width,height,'salvage, lift, tilt, wall stop, reload, defeat and recovery');
   await p.close()
  }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
