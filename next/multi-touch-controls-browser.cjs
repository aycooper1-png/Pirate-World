// 111 · Native Chromium touch contacts; independent steering, view and power button.
// Serve next/ on 8765. LOOK=painted|real LAYOUT=landscape|portrait CHROME=... node multi-touch-controls-browser.cjs
// Deliberately retain native pointer capture; do not dispatch synthetic PointerEvents.
const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
 const tall=process.env.LAYOUT==='portrait',look=process.env.LOOK||'painted',w=tall?390:844,h=tall?844:390;
 const p=await b.newPage({viewport:{width:w,height:h},hasTouch:true,isMobile:true}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())});
 await p.addInitScript(()=>{requestAnimationFrame=()=>0;});
 await p.goto('http://localhost:8765/?test&look='+look,{waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista,{},{polling:50,timeout:120000});
 await p.evaluate(()=>{
  const P=Play;P.fade=f=>f();P.tale.leave();P.panel=P.talking=P.fading=false;P.sea.clear();$('tip').hidden=true;
  const isle=P.isle('Test Island'),site=isle.sites.find(s=>s.kind==='castle'),o={x:isle.x+site.x,z:isle.y+site.z};
  P.put(o.x,o.z+24);vista.landAt(player);
  let clearing=null;for(let dz=-100;dz<=100&&!clearing;dz+=10)for(let dx=-100;dx<=100&&!clearing;dx+=10){
   const x=o.x+dx,z=o.z+dz;let free=true;for(let a=0;a<8&&free;a++)for(let d=0;d<=44;d+=3){
    const X=x+Math.sin(a*Math.PI/4)*d,Z=z+Math.cos(a*Math.PI/4)*d;
    if(islandAt(X,Z)!==isle||vista.solid(X,Z,2)||P.wade?.(X,Z)){free=false;break}
   }if(free)clearing={x,z};
  }if(!clearing)throw Error('No dry clearing');
  window.clearStart=clearing;window.ct=20000;
  window.sim=n=>{for(let i=0;i<n;i++){ct+=1000/60;step(1/60,ct);P.tick(1/60,ct)}};
  window.resetTouchTest=()=>{stop();P.talking=P.panel=P.fading=false;P.foes=[];P.shots=[];P.testing.take('copperflash');P.put(clearing.x,clearing.z);P.save.hp=P.hearts();P.cutlassBalance=100;yaw=0;pitch=.185;zoom=1;hold=50;dir=-Math.PI/2;heading=0;P.near=null;sim(2);frame(ct+=17);$('wash').style.opacity=0;};
  window.touchState=()=>({pointer,drag:drag?.id??null,pinch:pinch?.id??null,dx,dy,yaw,zoom,walking,x:player.x,z:player.y,uses:Play.save.stray?.uses??0,dodge:!!Play.dodge,jump:jumpTime});
  resetTouchTest();
 });
 const state=()=>p.evaluate(()=>touchState());
 const center=async sel=>{const r=await p.locator(sel).boundingBox();assert(r,sel+' visible');return {x:r.x+r.width/2,y:r.y+r.height/2}};
 const cd=await p.context().newCDPSession(p);
 const point=(gX,gY,id)=>tall?{x:w-gY,y:gX,id}:{x:gX,y:gY,id};
 const send=(type,touchPoints)=>cd.send('Input.dispatchTouchEvent',{type,touchPoints});
 const pad=await center('#pad'),thumb={...pad,id:1},thumbMoved={x:thumb.x+(tall?0:38),y:thumb.y+(tall?38:0),id:1};
 const view=point(300,140,2),viewMoved=point(400,140,2),view2=point(510,140,3),view2Moved=point(590,140,3);
 const hit=await p.evaluate(q=>q.map(a=>document.elementFromPoint(a.x,a.y)?.closest('#pad,#vista,#view')?.id),[thumb,view,view2]);assert.deepEqual(hit,['pad','vista','vista']);
 await send('touchStart',[thumb,view]);await send('touchMove',[thumbMoved,viewMoved]);
 const moved=await state();assert(moved.pointer!==null&&moved.drag!==null&&moved.pointer!==moved.drag,JSON.stringify(moved));
 assert(Math.hypot(moved.dx,moved.dy)>.2&&Math.abs(moved.yaw-.6)<.03,JSON.stringify(moved));
 await p.evaluate(()=>sim(6));const walked=await state();assert(Math.hypot(walked.x-moved.x,walked.z-moved.z)>.5,'steering during view swipe');
 await send('touchStart',[thumbMoved,viewMoved,view2]);await p.waitForFunction(()=>pinch!==null,{},{polling:50,timeout:10000});
 await send('touchMove',[thumbMoved,viewMoved,view2Moved]);
 // Chromium may coalesce the last touch move under software WebGL; wait for dispatch before sampling.
 await p.waitForFunction(z=>zoom>z+.2,moved.zoom,{polling:50,timeout:10000});const pinched=await state();
 assert(pinched.pinch!==null&&pinched.zoom>moved.zoom+.2&&pinched.pointer===moved.pointer,'pinch and joystick independent '+JSON.stringify(pinched));
 await send('touchEnd',[]);const released=await state();
 assert(released.pointer===null&&released.drag===null&&released.pinch===null&&released.dx===0&&released.dy===0,JSON.stringify(released));
 await p.evaluate(()=>sim(12));const stopped=await state();assert(Math.hypot(stopped.x-released.x,stopped.z-released.z)<.1,'no joystick drift after native release');
 console.log('PASS native steering + view + pinch',JSON.stringify({look,tall,yaw:moved.yaw,zoom:pinched.zoom,walk:Math.hypot(walked.x-moved.x,walked.z-moved.z),drift:Math.hypot(stopped.x-released.x,stopped.z-released.z)}));
 await send('touchStart',[thumb,view]);await send('touchMove',[thumbMoved,viewMoved]);await send('touchCancel',[]);const cancelled=await state();assert(cancelled.pointer===null&&cancelled.drag===null&&cancelled.pinch===null&&cancelled.dx===0&&cancelled.dy===0,JSON.stringify(cancelled));
 console.log('PASS native cancel clears joystick and camera');
 // Rotate while both thumbs are still down. A resize must reset old contact
 // coordinates instead of walking or turning when the phone settles.
 await send('touchStart',[thumb,view]);await send('touchMove',[thumbMoved,viewMoved]);
 assert((await state()).pointer!==null);
 await p.setViewportSize({width:h,height:w});
 await p.waitForFunction(tall=>sideways!==tall&&pointer===null&&drag===null&&pinch===null&&dx===0&&dy===0,tall,{polling:50,timeout:30000});
 await send('touchEnd',[]);
 await p.setViewportSize({width:w,height:h});
 await p.waitForFunction(tall=>sideways===tall&&pointer===null&&dx===0&&dy===0,tall,{polling:50,timeout:30000});
 console.log('PASS viewport rotation while held resets both contacts');

 // Real power button queued in an actual roll. The roll is entered through
 // the same requestMotion path as the guard/roll button; power is native CDP.
 await p.evaluate(()=>{resetTouchTest();Play.spawn('duelist',player.x,player.y-9,{hp:60,t:30,state:'rest',born:1});Play.requestMotion('roll');sim(1);frame(ct+=17)});
 const before=await state();assert(before.dodge,'roll setup');assert(!(await p.locator('#copper-action').evaluate(e=>e.hidden)),'power visible in roll');
 const power=await center('#copper-action');await send('touchStart',[{...power,id:9}]);await send('touchEnd',[]);
 const queued=await state();assert.equal(queued.uses,before.uses,'must not cast inside an ordinary roll');
 await p.evaluate(()=>sim(90));const cast=await state();assert.equal(cast.uses,before.uses+1,'native release executes once after roll');
 await p.evaluate(()=>sim(90));assert.equal((await state()).uses,cast.uses,'not repeated');
 console.log('PASS native power tap during roll queues and casts exactly once');
 await p.waitForTimeout(800);assert.deepEqual(errors,[]);
 await p.close();
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)});
