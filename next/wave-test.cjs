// Playable draft. Serve next/ on port 8765 with CHROME pointing at Chromium.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--enable-unsafe-swiftshader']});
 try{
 for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
  const p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  await p.addInitScript(()=>{
   const raf=window.requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>cb.name==='frame'?0:raf(cb);localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Rin',reached:{Petalwind:1}}))
  });
  await p.goto('http://localhost:8765/?look='+look);
  const shot=async n=>{if(process.env.SHOTS)await p.screenshot({path:'board/shots/023-'+look+'-rough-'+n+'.jpg',quality:88})};
  await p.evaluate(()=>{
   let now=12000;frame(now);Play.ui.close();Play.panel=Play.talking=false;
   const w=Play.isle('Petalwind');
   player.x=w.x;player.y=w.y+w.h*1.25+1450;dir=-Math.PI/2;yaw=0;pitch=.29;
   frame(now+=35);$('postcard').style.display='none';$('tip').hidden=true;
   window.stormFrames=n=>{for(let i=0;i<n;i++){step(.033,now+=33);Play.tick(.033,now)}frame(now+=33)};
  });
  await shot('calm');
  await p.evaluate(()=>{
   const rng=Math.random;Math.random=()=>.5;
   try{Play.sea.events.storm()}finally{Math.random=rng}
   stormFrames(123)
  });
  await p.waitForTimeout(3800);await shot('approach');
  console.log(look,await p.evaluate(()=>{stormFrames(496);return [Play.sea.storm,Play.save.hull,Play.time]}));
  await p.waitForTimeout(750);await shot('breaker');
  await p.evaluate(()=>stormFrames(82));await p.waitForTimeout(750);await shot('rise');
  assert.deepEqual(errors,[]);await p.close()
 }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
