// CHROME=... SHOTS=1 node helm-browser-test.cjs against next/ on port 8765.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{for(const look of ['painted','real'])for(const [width,height] of [[844,390],[390,844]]){
  const p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true});
  try{
   const errors=[];p.on('pageerror',e=>errors.push(e.message));
   p.on('console',e=>{if(e.type()==='error')errors.push(e.text())});
   await p.addInitScript(()=>{
    window.requestAnimationFrame=()=>0;
    localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Helm test',hp:5,coins:20,hull:6}));
   });
   await p.goto('http://localhost:8765/?look='+look);
   await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&!!vista);
   await p.evaluate(()=>{
    const P=Play,b=P.isle('Petalwind');P.tale.leave();P.tale.land=()=>{};P.sea.clear();
    let y=b.y+b.h+2700;
    while(islandAt(b.x,y))y+=102;
    P.put(b.x,y);P.ship.sync();P.ship.gangway=null;
    P.panel=P.talking=false;window.ht=12000;
    window.helmFrames=n=>{for(let i=0;i<n;i++){P.panel=P.talking=false;frame(ht+=16.67)}};
    $('tip').hidden=true;helmFrames(2);
   });
   const sail=p.locator('#sail'), action=p.locator('#hit');
   await sail.waitFor();await action.waitFor();
   const s=await sail.boundingBox(),a=await action.boundingBox();
   assert(s&&a&&s.width>=44&&a.width>=44);
   assert(s.x+s.width<=a.x||a.x+a.width<=s.x||s.y+s.height<=a.y||a.y+a.height<=s.y);
   const at=r=>({x:r.x+r.width/2,y:r.y+r.height/2});
   assert(await sail.getAttribute('aria-label')==='Half sail');
   assert(await p.evaluate(()=>Play.save.shown.helm&&$('note').textContent.includes('Fast Sail in the Chart')));
   await p.evaluate(()=>$('note').classList.remove('on'));
   if(process.env.SHOTS)await p.screenshot({path:'board/shots/037-'+look+'-'+width+'-trim-half.jpg',quality:85,timeout:120000});
   await p.touchscreen.tap(at(s).x,at(s).y);
   assert(await sail.getAttribute('aria-label')==='Full sail');
   await p.evaluate(()=>helmFrames(16));
   if(process.env.SHOTS)await p.screenshot({path:'board/shots/037-'+look+'-'+width+'-trim-full.jpg',quality:85,timeout:120000});
   const cd=await p.context().newCDPSession(p);
   await cd.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[at(s)]});
   await p.waitForTimeout(460);
   await cd.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
   assert(await sail.getAttribute('aria-label')==='Half sail');
   await p.evaluate(()=>{
    Play.ship.speed=140;Play.helm.lastTurn=1;helmFrames(1)
   });
   await p.touchscreen.tap(at(a).x,at(a).y);
   assert(await p.evaluate(()=>Play.helm.anchor&&Play.helm.pivot>0));
   await p.evaluate(()=>helmFrames(50));
   assert(await action.getAttribute('aria-label')==='Lift anchor');
   if(process.env.SHOTS==='all')await p.screenshot({path:'board/shots/037-'+look+'-'+width+'-anchor.jpg',quality:85,timeout:120000});
   await p.touchscreen.tap(at(a).x,at(a).y);
   assert(await p.evaluate(()=>!Play.helm.anchor&&Play.ship.aboard&&!!vista&&!canvas.hidden));
   assert.deepEqual(errors,[]);
   console.log(look,width,height,'touch sail trim, safe hold, anchor pivot and release');
  }finally{await p.close()}
 }}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
