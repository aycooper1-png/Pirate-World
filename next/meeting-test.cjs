// Run on :8765. Use the actual timer for the beach, fix the offshore chance roll and stage the two other land meetings.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--enable-unsafe-swiftshader']});
 try{
 for(const [look,width,height] of [['painted',844,390],['painted',390,844],['real',844,390],['real',390,844]]){
  const p=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true});
  const errors=[];p.on('pageerror',e=>errors.push(e.stack));p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  await p.addInitScript(()=>window.requestAnimationFrame=()=>0);
  await p.goto('http://localhost:8765/?roam&look='+look);
  await p.evaluate(()=>{
   window.now=12000;frame(now);
   window.journal=()=>JSON.parse(localStorage.getItem('pirate-next.roam.sightings')||'[]');
   window.testMeeting=k=>{
    Play.wild.dismiss();
    const b=k==='reedlamp'?worlds.find(o=>o.biome==='marsh'):k==='rimehorn'?worlds.find(o=>o.weather==='snow'||o.cold):k==='threadwing'?worlds.find(o=>o.biome==='cloudwood'&&o.wet):k==='dunesail'?worlds.find(o=>o.type==='desert'):k==='tidebeetles'?Play.isle('Petalwind'):k==='hollowbride'?worlds.find(o=>o.sites.some(s=>s.kind==='ruins')):k==='glassmoths'?worlds.find(o=>o.type==='sakura'):Play.isle('Petalwind');
    yaw=0;dir=-Math.PI/2;pitch=k==='bellreef'?.1:.185;
    player.x=b.x;player.y=b.y+(k==='bellreef'?b.h*1.25+1450:0);
    now=k==='skipper'?300000:k==='rimehorn'?400000:k==='reedlamp'?455000:k==='bellreef'?670000:k==='tidebeetles'?Math.ceil(now/360000)*360000:now+120000;
    frame(now);
    if(k==='bellreef'){
     const rand=Math.random,sound=Play.sound;
     let first=0;
     try{
      Play.sound=name=>{if(name==='toll'&&!first)first=now};
      walking=true;Math.random=()=>.1;
      for(let i=0;i<3850;i++){
       Play.tick(.05,now+=50);
       const l=[];for(const part of Play.parts)if(part.combat)part.draw?.(l,now/1000);
       const sight=l.find(o=>o.kind===k);if(sight)yaw=Math.atan2(sight.x-player.x,player.y-sight.z);
       if(journal().includes(k)){
        if(first<789900||now-first<59900)throw Error('Missing lead time');
        return true
       }
      }
      return false
     }finally{Play.sound=sound;Math.random=rand;walking=false}
    }
    for(let j=10;j<110;j++){
     const [x,z]=b.points[(j+25)%100],d=Math.hypot(x,z);
     player.x=b.x+x*(1-72/d);player.y=b.y+z*(1-72/d);
     if(Play.land()!==b||Play.ground(player.x,player.y)>16||vista.blocked(player.x,player.y)||b.sites.some(o=>Play.far(o.x+b.x,o.z+b.y)<48))continue;
     yaw=Math.atan2(-x,z);dir=yaw-Math.PI/2;
     if(k==='skipper'||k==='tidebeetles'){
      const start=now;Play.wild.dismiss();walking=true;
      for(let i=0;i<1810;i++){
       Play.tick(.05,now+=50);
       if(now<start+89900&&journal().includes(k))throw Error('Too soon');
       const list=[];for(const part of Play.parts)if(part.combat)part.draw?.(list,now/1000);
       const paw=list.find(o=>o.kind==='pawprint');
       if(paw){
        if(now<start+89900)throw Error('Tracks arrived before the quiet interval');
        if(journal().includes(k))throw Error('Discovered before seeing animal');
        const a=Math.atan2(paw.x-player.x,player.y-paw.z);
        player.x=paw.x-10*Math.sin(a);player.y=paw.z+10*Math.cos(a);yaw=a;walking=false;
        for(let f=0;f<100;f++){Play.tick(.05,now+=50);const l=[];for(const part of Play.parts)if(part.combat)part.draw?.(l,now/1000);const sight=l.find(o=>o.kind===(k==='tidebeetles'?'tidebeetle':k));if(sight)yaw=Math.atan2(sight.x-player.x,player.y-sight.z)-.35;}
        return journal().includes(k)
       }
       if(journal().includes(k)){walking=false;return true}
       if(i>1800||now>start+90150)break
      }
      walking=false;
      // Every attempt starts at the same habitat phase, without staging an animal.
      if(k==='tidebeetles')now=Math.ceil(now/360000)*360000;
      else now=Math.ceil(now/360000)*360000+300000;
      frame(now);
     }else if(Play.wild.meet(k))return true
    }
    return false
   }
  });
  for(const kind of ['skipper','rimehorn','reedlamp','bellreef','threadwing','dunesail','tidebeetles','glassmoths','hollowbride']){
   assert(await p.evaluate(k=>testMeeting(k),kind),kind);
   const result=await p.evaluate(k=>{
    for(let i=0;i<30;i++)Play.tick(.05,now+=50);
    frame(now+=50);$('tip').hidden=true;$('postcard').style.display='none';
    if(!vista)throw Error('WebGL fallback');
    const l=[];for(const part of Play.parts)if(part.combat)part.draw?.(l,now/1000);
    if(k==='dunesail'&&!l.some(o=>o.kind===k&&o.shell<.2))throw Error('Sail folded before first view');
    if(k==='glassmoths'&&(l.filter(o=>o.kind==='glassmoth'&&o.size>=2.4).length!==4||!l.some(o=>o.kind==='glassbloom')))throw Error('Moths or flower missing');
    if(k==='rimehorn'&&!Play.foes.some(f=>f.kind===k))throw Error('Missing hunter');
    return [Play.land()?.name,journal()]
   },kind);
   console.log(look,kind,result,errors);
   assert(result[1].includes(kind));assert.deepEqual(errors,[]);
   if(process.env.SHOTS)await p.screenshot({path:'board/shots/024-'+look+'-'+width+'-play-'+kind+'.jpg',quality:88})
   if(kind==='rimehorn')assert(await p.evaluate(()=>{
    const f=Play.foes.find(o=>o.kind==='rimehorn');
    let warned=false;
    for(let i=0;i<100;i++){
     Play.tick(.05,now+=50);
     if(f.state==='wind')warned=true;
     if(f.state==='dash')return warned
    }
    return false
   }));
   if(kind==='bellreef')assert(await p.evaluate(()=>{
    for(let i=0;i<620;i++)Play.tick(.05,now+=50);
    const list=[];for(const v of Play.parts)if(v.combat)v.draw?.(list,now/1000);
    return !list.some(o=>o.kind==='bellreef')&&list.some(o=>o.kind==='wakeglow')
   }))
  }
  assert.equal(await p.evaluate(()=>{
   Play.wild.dismiss();chapter(Play.isle('Petalwind'));
   return $('entries').querySelectorAll('section p').length
  }),9);
  await p.close();assert.deepEqual(errors,[])
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
