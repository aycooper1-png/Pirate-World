const assert=require('node:assert/strict'),{chromium}=require('playwright'),fs=require('node:fs');
(async()=>{
const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{
 for(const [look,width,height] of [['painted',844,390],['real',390,844]].filter(([l])=>!process.env.LOOK||l===process.env.LOOK)){
  for(const mode of ['before','after'].filter(m=>!process.env.MODE||m===process.env.MODE)){
   const p=await browser.newPage({viewport:{width,height},isMobile:true,hasTouch:true}),errors=[],missing=[];
   p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')(/404|Failed to load resource/.test(m.text())?missing:errors).push(m.text())});
   await p.addInitScript(()=>{requestAnimationFrame=()=>0;Element.prototype.setPointerCapture=()=>0;let seed=4789;Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223|0)>>>0)/4294967296});
   await p.goto('http://127.0.0.1:'+(mode==='before'?(process.env.BASE_PORT||8778):(process.env.PORT||8777))+'/?test&look='+look,{waitUntil:'commit',timeout:90000});
   await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista,{},{timeout:120000,polling:50});
   await p.waitForTimeout(1500);
   const shot=async name=>{if(!process.env.SHOTS)return;fs.mkdirSync(process.env.SHOTS,{recursive:true});const c=await p.context().newCDPSession(p),r=await c.send('Page.captureScreenshot',{format:'jpeg',quality:88,fromSurface:true});fs.writeFileSync(process.env.SHOTS+'/'+look+'-'+mode+'-'+name+'.jpg',Buffer.from(r.data,'base64'));await c.detach()};
   const data=await p.evaluate(()=>{
    const P=Play,S=P.ship;P.panel=P.talking=P.fading=false;P.fade=m=>m();$('tip').hidden=true;P.tale.leave();P.sea.clear();P.calm=9;
    const b=P.isle('Pepper Pot'),s=b.sites.find(s=>s.name==='Cap Quarter');
    player.x=b.x+s.x-24;player.y=b.y+s.z+1;S.aboard=false;S.deck=S.moor=S.trip=null;S.island=b;S.gangway={x:player.x-12,y:player.y+20};S.speed=0;player.fortressDeck=false;
    yaw=0;pitch=-.02;zoom=.88;hold=50;heading=yaw;dir=-Math.PI/2;priorInput=null;P.time=100;window.ct=20000;
    vista.landAt(player);frame(ct+=100);$('wash').style.opacity=0;$('note').classList.remove('on');
    window.viewProbe=()=>{const q=vista.cameraProbe();return {...q,eyeInsideWalkBuffer:!vista.free(q.eye[0],q.eye[2]),player:{x:player.x,z:player.y}}};
    return {name:b.name,site:s.name,free:vista.free(player.x,player.y),frontBlocked:vista.blocked(player.x,player.y-24),probe:viewProbe()};
   });
   assert(data.free&&data.frontBlocked);
   console.log('AT',look,mode,JSON.stringify(data));await shot('closed');
   if(mode==='before'){
    assert(data.probe.eyeInsideWalkBuffer,'Expected original eye to sit behind/inside one of the two houses');
   }else{
    const q=data.probe.landBoom;assert(q&&q.hit>0&&q.length<q.desired-1&&q.length<=q.clear+1e-6,JSON.stringify(q));
    // The movement buffer includes inflated round building proxies; the
    // true rendered triangle hit is authoritative for the camera.
    assert(q.hit-q.length>=1.149,'camera must be in front of the actual wall');
    // A genuine one-finger camera swipe in the game's landscape coordinate
    // system. Portrait devices rotate those coordinates by 90 degrees.
    const cdp=await p.context().newCDPSession(p),gx=263,gy=171,dist=262;
    const point=x=>width>height?{x,y:gy}:{x:width-gy,y:x};
    const touch=(type,x)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:x==null?[]:[point(x)]});
    await touch('touchStart',gx);await touch('touchMove',gx+dist);await touch('touchEnd');
    const turned=await p.evaluate(()=>yaw);
    assert(Math.abs(turned-Math.PI/2)<.02,'real swipe yaw: '+turned);
    const open=await p.evaluate(()=>{hold=50;let all=[];for(let i=0;i<6;i++){frame(ct+=100);all.push(viewProbe())}return all});
    console.log('OPEN',look,JSON.stringify(open.map(q=>({eye:q.eye,boom:q.landBoom,inside:q.eyeInsideWalkBuffer}))));
    assert(open.every(q=>q.landBoom&&q.landBoom.length<=q.landBoom.clear+1e-6));
    if(open.every(q=>q.landBoom.hit===null)){
     for(let i=1;i<open.length;i++)assert(open[i].landBoom.length>=open[i-1].landBoom.length-.05);
     assert(open.at(-1).landBoom.length>open[0].landBoom.length+.5);
    }
    assert(open.every(q=>q.player.x===data.probe.player.x&&q.player.z===data.probe.player.z));
    await shot('open');
    // Return to original yaw: the collision retracts without crossing the wall.
    await touch('touchStart',gx+dist);await touch('touchMove',gx);await touch('touchEnd');
    const reopen=await p.evaluate(()=>{frame(ct+=100);return viewProbe()});
    assert(reopen.landBoom.hit!==null&&Math.abs(reopen.landBoom.length-q.length)<.1);
    assert(reopen.landBoom.hit-reopen.landBoom.length>=1.149);
    // First person takes no part in the boom solver.
    const fp=await p.evaluate(()=>{eyes=true;frame(ct+=100);return viewProbe()});
    assert(fp.landBoom===null&&Math.hypot(fp.eye[0]-fp.player.x,fp.eye[2]-fp.player.z)<.1);
    await p.evaluate(()=>{eyes=false;hold=50});
    const pad=await p.locator('#pad').boundingBox();assert(pad);const px=pad.x+pad.width/2,py=pad.y+pad.height/2;
    await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:px,y:py}]});
    await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[width>height?{x:px+47,y:py}:{x:px,y:py+47}]});
    const walk=await p.evaluate(()=>{for(let i=0;i<10;i++){ct+=1000/60;step(1/60,ct);Play.time+=1/60}return {x:player.x,z:player.y}});
    await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
    const stop=await p.evaluate(()=>{for(let i=0;i<12;i++){ct+=1000/60;step(1/60,ct);Play.time+=1/60}frame(ct+=100);return viewProbe()});
    assert(walk.x-data.probe.player.x>1,'true touch walk moves');assert(Math.hypot(stop.player.x-walk.x,stop.player.z-walk.z)<.1,'no carry after release');
    console.log('TOUCH',look,JSON.stringify({turn:turned,walk,stop:stop.player,boom:stop.landBoom}));
    await cdp.detach();
   }
   assert.deepEqual(errors,[]);console.log('PASS',look,mode,JSON.stringify({missing:missing.length}));await p.close();
  }
 }
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
