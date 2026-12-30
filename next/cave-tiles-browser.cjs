const assert=require('node:assert/strict'),{chromium}=require('playwright'),fs=require('node:fs');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{for(const [look,width,height] of [['painted',844,390],['real',390,844]].filter(x=>!process.env.LOOK||process.env.LOOK===x[0])){
  const p=await browser.newPage({viewport:{width,height},isMobile:true,hasTouch:true}),errors=[],missing=[];
  p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')(/404|Failed to load resource/.test(m.text())?missing:errors).push(m.text())});
  await p.addInitScript(()=>{requestAnimationFrame=()=>0;Element.prototype.setPointerCapture=()=>0});
  await p.goto('http://127.0.0.1:'+(process.env.PORT||8775)+'/?test&look='+look,{waitUntil:'commit',timeout:90000});
  await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista,{},{timeout:120000,polling:50});
  const c=await p.context().newCDPSession(p);const shot=async name=>{if(!process.env.SHOTS)return;fs.mkdirSync(process.env.SHOTS,{recursive:true});const r=await c.send('Page.captureScreenshot',{format:'jpeg',quality:87,fromSurface:true});fs.writeFileSync(process.env.SHOTS+'/'+look+'-'+name+'.jpg',Buffer.from(r.data,'base64'))};
  const setup=await p.evaluate(async()=>{
   const {generateCave,cavePath}=await import('/play/cave-tiles.mjs');
   const P=Play,b=P.isle('Sweetwater');P.panel=P.talking=P.fading=false;P.fade=m=>m();P.tale.leave();P.sea.clear();P.calm=8;
   const original=P.dig('legacy-seed',3);window.originalCave=JSON.stringify(original);
   // Deterministic, detached proposed plan; no current tale chooses it.
   const plan=generateCave('survey-42',3),path=cavePath(plan);
   window.plan=plan;window.ct=2e4;
   P.enterCave(b,{name:'Constraint cave test',theme:'cave',plan});P.panel=P.talking=P.fading=false;
   $('tip').hidden=true;$('wash').style.opacity=0;$('note').classList.remove('on');
   yaw=0;pitch=.32;zoom=.97;hold=50;heading=0;priorInput=null;frame(ct+=33.4);
   // Camera resets here and at intentional path turns; never change the
   // player's cave position after enterCave. Every stride uses touch input.
   const segments=[];for(let i=1;i<path.length;i++){
    const [a,b]=path[i-1],[x,z]=path[i],dx=Math.sign(x-a),dz=Math.sign(z-b),last=segments.at(-1);
    if(last&&last.dx===dx&&last.dz===dz){last.x=x;last.z=z}else segments.push({x,z,dx,dz});
   }
   return {segments,rooms:plan.rooms.length,path:path.length,start:P.me(),end:plan.rooms.at(-1),width:plan.map[0].length,height:plan.map.length}
  });
  await shot('entrance');
  const pad=await p.locator('#pad').boundingBox();assert(pad);const origin={x:pad.x+pad.width/2,y:pad.y+pad.height/2};
  const touch=(type,dx=0,dz=0)=>{const t=width>height?{x:origin.x+dx*54,y:origin.y+dz*54}:{x:origin.x-dz*54,y:origin.y+dx*54};return c.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[t]})};
  let frames=0;for(const [i,q] of setup.segments.entries()){
   await p.evaluate(()=>{yaw=0;heading=0;hold=50;priorInput=null;Play.panel=Play.talking=Play.fading=false});
   await touch('touchStart');await touch('touchMove',q.dx,q.dz);
   const run=await p.evaluate(q=>{
    let n=0;const P=Play;const progress=()=>{const m=P.me();return q.dx*(q.x-m.x)+q.dz*(q.z-m.z)};
    while(progress()>.35&&n++<380){ct+=1000/60;step(1/60,ct);P.time+=1/60}
    return {x:P.me().x,z:P.me().z,n,dx,dy,solid:P.cave.solid(P.me().x,P.me().z),progress:progress()}
   },q);
   await touch('touchEnd');frames+=run.n;assert(!run.solid&&Math.abs(q.x-run.x)<1.3&&Math.abs(q.z-run.z)<1.3,JSON.stringify({i,q,run}));
   if(i===Math.floor(setup.segments.length/2)){await p.evaluate(q=>{yaw=Math.atan2(q.dx,-q.dz);pitch=.35;hold=50;frame(ct+=33.4);$('wash').style.opacity=0},q);await shot('passage')}
  }
  const end=await p.evaluate(()=>{const P=Play,q=plan.rooms.at(-1);yaw=Math.PI/4;pitch=.29;hold=50;frame(ct+=33.4);return {x:P.me().x,z:P.me().z,clear:!P.cave.solid(q.x,q.z),legacySame:JSON.stringify(P.dig('legacy-seed',3))===originalCave}});
  assert(end.clear&&end.legacySame&&Math.hypot(end.x-setup.end.x,end.z-setup.end.z)<1.5,JSON.stringify(end));await shot('end');
  // Locate an actual closed tile face along one cardinal ray in this last
  // room; move toward it until blocked. Player cannot cross the face.
  const wall=await p.evaluate(()=>{const m=Play.me(),cell=plan.cell;for(const [dx,dz] of [[0,-1],[1,0],[0,1],[-1,0]])for(let k=1;k<8;k++)if(Play.cave.solid(m.x+dx*k*cell,m.z+dz*k*cell))return {dx,dz,x:m.x,z:m.z,wallDistance:k*cell};throw Error('no closed ray')});
  await p.evaluate(()=>{yaw=heading=0;hold=50;priorInput=null});
  await touch('touchStart');await touch('touchMove',wall.dx,wall.dz);
  const stop=await p.evaluate(()=>{let n=0;for(;n<240;n++){ct+=1000/60;step(1/60,ct);Play.time+=1/60}return {x:Play.me().x,z:Play.me().z,solid:Play.cave.solid(Play.me().x,Play.me().z)}});
  await touch('touchEnd');const traveled=(stop.x-wall.x)*wall.dx+(stop.z-wall.z)*wall.dz;assert(!stop.solid&&traveled>=0&&traveled<wall.wallDistance,JSON.stringify({wall,stop,traveled}));
  const leave=await p.evaluate(()=>{const P=Play,from={...P.cave.from};P.leaveCave();return {out:!P.cave,unchanged:player.x===from.x&&player.y===from.y}});
  assert(leave.out&&leave.unchanged);assert.deepEqual(errors,[]);console.log('PASS',look,JSON.stringify({rooms:setup.rooms,path:setup.path,segments:setup.segments.length,frames,end,wall:{traveled,wallDistance:wall.wallDistance},leave,asset404:missing.length}));
  await c.detach();await p.close()
 }}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
