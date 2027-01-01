// Real CDP touch input, deliberately starts inside the wheel hub.
// BASELINE=1 asserts the old ignored input, default asserts both hub and rim.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{
 for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
  const p=await b.newPage({viewport:{width,height},isMobile:true,hasTouch:true}),errors=[];p.on('pageerror',e=>errors.push(e.message));await require('./nodraw.cjs')(p);
  await p.addInitScript(()=>window.requestAnimationFrame=()=>0);
  await p.goto((process.env.PW_URL||'http://localhost:8765/')+'?test&look='+look,{timeout:90000});await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&Play.helmTouch,{},{timeout:90000,polling:100});
  await p.evaluate(()=>{const P=Play;P.fade=m=>m();P.ui.close();P.panel=P.talking=false;P.roam=false;const w=P.isle('Petalwind');player.x=w.x;player.y=w.y+w.h*1.25+1450;P.ship.sync();P.ship.aboard=true;P.ship.deck=null;P.ship.trip=null;P.ship.moor=null;P.helm.release();P.ship.course=0;P.helm.setSail(1.5);P.sea.clear();P.safe=999;let ct=30000;window.F=n=>{for(let i=0;i<n;i++){ct+=33.4;P.safe=999;frame(ct)}};F(3)});
  const cd=await p.context().newCDPSession(p),wheel=await p.locator('#helm-wheel').boundingBox(),wc={x:wheel.x+wheel.width/2,y:wheel.y+wheel.height/2};
  const logical=(c,x,y,id)=>width>height?{x:c.x+x,y:c.y+y,id}:{x:c.x-y,y:c.y+x,id};
  const send=(type,touchPoints)=>cd.send('Input.dispatchTouchEvent',{type,touchPoints});
  const read=()=>p.evaluate(()=>({r:Play.helmTouch.rudder,c:Play.ship.course,s:Play.helm.sail}));
  const settle=async()=>{await p.waitForTimeout(180);return read()};
  const a=logical(wc,0,0,1),right=logical(wc,36,0,1),left=logical(wc,-36,0,1),c0=(await read()).c;
  await send('touchStart',[a]);await send('touchMove',[right]);let t=await settle();
  if(process.env.BASELINE==='1'){assert.equal(t.r,0,JSON.stringify(t));await send('touchEnd',[]);console.log('BASELINE hub ignored',look,t);await p.close();continue}
  assert(t.r>.6,JSON.stringify(t));await p.evaluate(()=>F(6));assert((await read()).c-c0>.07);await send('touchEnd',[]);assert.equal((await settle()).r,0);
  const c1=(await read()).c;await send('touchStart',[a]);await send('touchMove',[left]);t=await settle();assert(t.r<-.6,JSON.stringify(t));await p.evaluate(()=>F(6));assert((await read()).c-c1<-.07);await send('touchCancel',[]);assert.equal((await settle()).r,0);
  // Original rim rotation remains unchanged, and a second thumb trims sail.
  const rim=logical(wc,-48,-45,1),rot=logical(wc,12,-58,1);
  await send('touchStart',[rim]);await send('touchMove',[rot]);assert((await settle()).r>.4);await send('touchEnd',[]);assert.equal((await settle()).r,0);
  const trim=await p.locator('#helm-trim').boundingBox(),mid=logical({x:trim.x+trim.width/2,y:trim.y+trim.height/2},0,0,2);
  await send('touchStart',[a]);await send('touchMove',[right]);await send('touchStart',[right,mid]);await send('touchEnd',[mid]);const dual=await settle();assert.equal(dual.s,1);assert(dual.r>.6,JSON.stringify(dual));await send('touchCancel',[]);assert.equal((await settle()).r,0);
  await p.locator('#helm-swap').click();const w2=await p.locator('#helm-wheel').boundingBox(),c2={x:w2.x+w2.width/2,y:w2.y+w2.height/2};await send('touchStart',[logical(c2,0,0,1)]);await send('touchMove',[logical(c2,36,0,1)]);assert((await settle()).r>.6);await send('touchEnd',[]);assert.equal((await settle()).r,0);
  assert.deepEqual(errors,[]);console.log('PASS',look,'hub right and left, course change, rim, cancel/release, dual trim',dual,'mirrored');await p.close();
 }
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
