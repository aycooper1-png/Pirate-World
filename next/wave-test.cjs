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
  const shot=async n=>{if(process.env.SHOTS)await p.screenshot({path:'board/shots/023-'+look+'-'+process.env.SHOTS+'-'+n+'.jpg',quality:88})};
  await p.evaluate(()=>{
   let now=12000;frame(now);Play.ui.close();Play.panel=Play.talking=false;
   const w=Play.isle('Petalwind');
   player.x=w.x;player.y=w.y+w.h*1.25+1450;dir=-Math.PI/2;yaw=0;pitch=.29;
   frame(now+=35);$('postcard').style.display='none';$('tip').hidden=true;
   window.stormFrames=n=>{for(let i=0;i<n;i++){step(.033,now+=33);Play.tick(.033,now)}frame(now+=33)};
  });
  if(process.env.SHOTS==="before"){
   await p.evaluate(()=>{Math.random=Play.seed(23);Play.sea.events.storm();stormFrames(110)});
   await p.waitForTimeout(3800);await shot("rings");assert.deepEqual(errors,[]);await p.close();continue
  }
  const angles=async label=>{
   if(!process.env.ANGLES)return;
   await p.evaluate(()=>window.waveView={yaw,pitch});
   for(let n=0;n<4;n++){
    await p.evaluate(i=>{yaw=window.waveView.yaw+i*Math.PI/2;pitch=.29;stormFrames(0)},n);
    await shot(label+'-'+n)
   }
   await p.evaluate(()=>{yaw=window.waveView.yaw;pitch=window.waveView.pitch;stormFrames(0)})
  };
  await shot('calm');
  await p.evaluate(()=>{
   const rng=Math.random;Math.random=()=>.5;
   try{Play.sea.events.storm()}finally{Math.random=rng}
   stormFrames(123)
  });
  await p.waitForTimeout(3800);await shot('approach');await angles('approach');
  console.log(look,await p.evaluate(()=>{stormFrames(496);return [Play.sea.storm,Play.save.hull,Play.time]}));
  await p.waitForTimeout(750);await shot('breaker');await angles('breaker');
  await p.evaluate(()=>stormFrames(82));await p.waitForTimeout(750);await shot('rise');
  await p.evaluate(()=>stormFrames(300));await p.waitForTimeout(1550);await shot('clearing');await angles('clearing');
  const result=await p.evaluate(()=>{
   const s=Play.ship,w=Play.isle('Petalwind'),A=Play.sea,helm=Play.helm;
   let time=60000;
   const trial=(strands,kind)=>{
    A.clear();Play.safe=0;Play.save.strands=strands;Play.save.hull=6;
    player.x=w.x;player.y=w.y+w.h*1.25+1850;
    s.sync();helm.release();helm.setSail(1);s.course=dir=Math.PI/2;s.speed=kind==='fast'?1010:0;
    // At the wheel, neutral input keeps the set sail drawing. Test an
    // actually stationary broadside hull with the normal anchor command.
    if(kind==='idle'&&!helm.toggleAnchor())throw new Error('The test cutter could not drop anchor');
    const rng=Math.random;Math.random=()=>.5;
    try{A.events.storm()}finally{Math.random=rng}
    const following=kind.startsWith('stern');
    if(following)s.course=dir=-Math.PI/2;
    let seen,wait,surge=0,swing=0,carry=0,opposite=0,furled=0;
    for(let i=0;i<970;i++){
     Play.time=time/1000;
     const a=A.wave(player.x,player.y,Play.time);
     if(seen==null)for(let k=20;k<=400;k+=20)if(A.wave(player.x,player.y+k,Play.time).h>9)seen=i;
     if(wait==null&&a.h>9)wait=(i-seen)/30;
     yaw=following?0:Math.PI;dy=kind==='idle'?0:-1;priorInput=null;
     step(1/30,time+=1000/30);Play.tick(1/30,time);
     carry=Math.max(carry,A.sternCarry(s.course));
     opposite=Math.max(opposite,A.sternCarry(s.course+Math.PI));
     if(kind==='stern-furled'&&carry>0){
      if(helm.sail>0)helm.setSail(0);
      else if(A.sternCarry(s.course)>10)furled=Math.max(furled,s.speed)
     }
     if(i>150&&i<700){surge=Math.max(surge,s.speed);swing=Math.max(swing,Math.abs(s.course+Math.PI/2))}
    }
    dy=0;return {loss:6-Play.save.hull,wait,surge,swing,carry,opposite,furled,after:A.sternCarry(s.course)}
   };
   // Rebase the wave clock to the last drawn scene.
   time=Play.time*1000;
   return {fast:trial(0,'fast'),stern:trial(0,'stern'),idle:[0,10,40].map(n=>trial(n,'idle').loss),furled:trial(0,'stern-furled')}
  });
  console.log(result);
  assert(result.fast.wait>=3&&result.fast.loss===0);
  assert(result.stern.surge>34&&result.stern.swing>.01);
  assert(result.stern.carry>20&&result.stern.opposite===0&&result.stern.after===0&&result.fast.carry===0);
  assert.deepEqual(result.idle,[2,3,4]);
  assert(result.furled.furled>24&&result.furled.after===0);
  assert.deepEqual(errors,[]);await p.close()
 }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
