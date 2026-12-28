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
   await p.goto('http://localhost:'+(process.env.PORT||8765)+'/?look='+look);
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
   const sail=p.locator('#sail'), range=p.locator('#sail-range'), action=p.locator('#hit');
   await sail.waitFor();await action.waitFor();
   const s=await sail.boundingBox(),a=await action.boundingBox(),r=await range.boundingBox();
   assert(s&&a&&r&&s.width>=44&&a.width>=44);
   assert(s.x+s.width<=a.x||a.x+a.width<=s.x||s.y+s.height<=a.y||a.y+a.height<=s.y);
   const at=b=>({x:b.x+b.width/2,y:b.y+b.height/2});
   assert.equal(await range.getAttribute('aria-label'),'Sail trim');
   assert(await p.evaluate(()=>Play.save.shown.helm&&Play.helm.crew));
   // Tap both ends of the real range input. In rotated portrait, CSS vertical maps to horizontal.
   const ends=height>width?[[r.x+3,r.y+r.height/2],[r.x+r.width-3,r.y+r.height/2]]:[[r.x+r.width/2,r.y+3],[r.x+r.width/2,r.y+r.height-3]];
   const values=[];
   for(const [x,y] of ends){await p.touchscreen.tap(x,y);await p.waitForTimeout(80);values.push(await p.evaluate(()=>({sail:Play.helm.sail,crew:Play.helm.crew,text:$('sail-range').getAttribute('aria-valuetext')})))}
   assert(values.every(v=>!v.crew&&/^[0-9]+% sail$/.test(v.text)),JSON.stringify(values));
   assert(Math.min(...values.map(v=>v.sail))<.15&&Math.max(...values.map(v=>v.sail))>1.85,JSON.stringify(values));
   await p.touchscreen.tap(at(r).x,at(r).y);await p.waitForTimeout(60);
   assert(await p.evaluate(()=>Math.abs(Play.helm.sail-1)<.24));
   if(process.env.SHOTS)await p.screenshot({path:'board/shots/037-'+look+'-'+width+'-trim-half.jpg',quality:85,timeout:120000});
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
   console.log(look,width,height,'touch continuous sail trim, manual takeover, anchor pivot and release');
  }finally{await p.close()}
 }}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
