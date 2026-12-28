const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const path=require('node:path');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
 for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
  const page=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true,reducedMotion:'no-preference'}),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  // Browser API contract, not a physical motor test. Real touch events below.
  await page.addInitScript(supported=>{window.requestAnimationFrame=()=>0;window.pulses=[];Object.defineProperty(navigator,'vibrate',{value:supported?(n=>{pulses.push(n);return true}):undefined,configurable:true})},look==='painted');
  const url='http://localhost:'+(process.env.PORT||8765)+'/?test&look='+look;
  await page.goto(url);
  await page.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista&&document.querySelector('#combat-options'));
  const E=(f,...args)=>page.evaluate(f,...args);
  async function fixture(){await E(()=>{
   const P=Play,b=P.isle('Test Island'),s=b.sites.find(o=>o.kind==='castle');let ct=24000;
   window.F=(n=1,render=false)=>{for(let i=0;i<n;i++){ct+=33.4;if(render)frame(ct);else{step(1/30,ct);P.tick(1/30,ct)}}};
   P.fade=f=>f();P.testing.take('emberwake');P.focus.release();P.foes=[];P.shots=[];P.tale.leave();P.panel=P.talking=false;
   $('tip').hidden=true;P.put(b.x+s.x,b.y+s.z+117);vista.landAt(player);yaw=0;pitch=.25;dir=-Math.PI/2;held.clear();F(40);
   P.cutlassBalance=100;P.near=null;P.safe=99;P.save.hp=P.hearts();window.foe=P.spawn('duelist',P.me().x-7,P.me().z-17,{hp:60,state:'rest',t:99,born:1});F(3);
  })}
  const box=async id=>{const r=await page.locator('#'+id).boundingBox();assert(r,id);return {x:r.x+r.width/2,y:r.y+r.height/2,width:r.width,height:r.height}};
  const tap=async id=>{const q=await box(id);assert(q.x>=0&&q.x<=width&&q.y>=0&&q.y<=height,id+' within screen');await page.touchscreen.tap(q.x,q.y)};
  const horizontal=r=>width>height?r.x:r.y,span=Math.max(width,height);
  await fixture();await E(()=>F(3,true));const r0=await box('pad'),a0=await box('hit');
  assert(horizontal(r0)<span/2&&horizontal(a0)>span/2);
  await tap('lock');assert(await E(()=>Play.focus.lock===foe));
  const saved=await E(()=>({id:Play.save.stray.id,coins:Play.save.coins}));
  await tap('combat-options');assert(await E(()=>$('combat-options-dialog').open&&Play.panel));
  await tap('combat-opt-left');await tap('combat-opt-lock');await tap('combat-opt-calm');
  const supported=look==='painted';
  assert.equal(await E(()=>Play.combatOptions.supported),supported);
  if(supported)await tap('combat-opt-vibration');else assert(await E(()=>$('combat-opt-vibration').disabled));
  if(process.env.SHOTS)await page.screenshot({path:path.join(process.env.SHOTS,'073-options-'+look+'-menu.jpg'),type:'jpeg',quality:79});
  await tap('combat-options-close');await page.waitForFunction(()=>!Play.panel);
  await E(()=>F(3));
  const r1=await box('pad'),a1=await box('hit');
  assert(Math.abs(horizontal(r0)+horizontal(r1)-span)<2,'stick mirror');
  assert(Math.abs(horizontal(a0)+horizontal(a1)-span)<2,'strike mirror');
  assert(await E(()=>$('lock').hidden&&Play.focus.lock===null&&Play.focus.next()===null));
  // No cinematic auto yaw or pullback; even threats on the side and behind don't re-enable it.
  const cam=await E(()=>{Play.foes.push(Play.spawn('cutter',Play.me().x+17,Play.me().z+5,{hp:60,state:'rest',t:99,born:1}));const y=yaw;Play.focus.moment(foe);F(40);return {yaw0:y,yaw1:yaw,back:Play.focus.back,frame:Play.focus.frame}});
  assert.equal(cam.yaw0,cam.yaw1);assert.equal(cam.back,0);assert.equal(cam.frame,null);
  assert.deepEqual(await E(()=>({id:Play.save.stray.id,coins:Play.save.coins})),saved);
  // Each action can actually be touched at its center with the layout reversed.
  for(const id of ['pad','hit','roll','jump','copper-action']){
   const q=await box(id);
   assert(await E(([x,y,id])=>document.elementFromPoint(x,y)?.closest('#'+id)?.id===id,[q.x,q.y,id]),id+' unobstructed');
  }
  const overlap=await E(()=>{const n=$('voice');n.hidden=false;n.textContent='“First one past the harbor wall buys the other a kite, and I mean a good one, with a tail.”';const a=n.getBoundingClientRect(),hit=['pad','hit','roll','jump','copper-action','copper-action-2','lock'].filter(id=>{const e=$(id);if(!e||e.hidden)return false;const q=e.getBoundingClientRect();return q.width&&a.left<q.right-2&&a.right>q.left+2&&a.top<q.bottom-2&&a.bottom>q.top+2});n.hidden=true;return hit});
  assert.deepEqual(overlap,[],'mirrored passer-by line');
  // Actual mirrored joystick: press and move in the picture's forward direction.
  const cdp=await page.context().newCDPSession(page),start=await box('pad');
  const before=await E(()=>({...Play.me()}));
  const pt={x:start.x,y:start.y,id:1},end=width>height?{...pt,y:pt.y-32}:{...pt,x:pt.x+32};
  await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[pt]});
  await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[end]});
  await E(()=>F(18));await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  const moved=await E(s=>Play.far(s.x,s.z),before);assert(moved>3,'mirrored joystick movement '+moved);
  await fixture();assert(await E(()=>Play.focus.lock===null));
  await tap('copper-action');await E(()=>F(60));assert(await E(()=>foe.hp<60),'soft target still works with lock off');
  await E(()=>{Play.sound('counter');Play.sound('hurt')});assert.deepEqual(await E(()=>pulses),supported?[26]:[]);
  await fixture();await E(()=>F(3,true));if(process.env.SHOTS)await page.screenshot({path:path.join(process.env.SHOTS,'073-options-'+look+'-mirrored.jpg'),type:'jpeg',quality:79});
  await page.reload();await page.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista&&document.querySelector('#combat-options'));
  assert.deepEqual(await E(()=>[Play.combatOptions.left,Play.combatOptions.lock,Play.combatOptions.calm,Play.combatOptions.vibration]),[true,false,true,supported]);
  assert.deepEqual(errors,[]);
  console.log(look,{mirroredStick:[horizontal(r0),horizontal(r1)],mirroredStrike:[horizontal(a0),horizontal(a1)],moved,cam,supported,reloaded:true,errors});
  await page.close();
 }
 // Honor the OS preference on a fresh device, including without vibration capability.
 const p=await b.newPage({reducedMotion:'reduce',viewport:{width:844,height:390},hasTouch:true});await p.addInitScript(()=>{window.requestAnimationFrame=()=>0});await p.goto('http://localhost:'+(process.env.PORT||8765)+'/?test');await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&Play.combatOptions);
 assert(await p.evaluate(()=>Play.combatOptions.calm));await p.close();console.log('OS reduced-motion default OK');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
