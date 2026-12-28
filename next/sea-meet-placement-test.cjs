// Serve next/ on PORT (default 8765). Staged location, real world placement and journal.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
  for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
   const page=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true}),errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   await page.addInitScript(()=>{requestAnimationFrame=()=>0;localStorage.removeItem('pirate-next.roam.sightings')});
   await page.goto('http://localhost:'+(process.env.PORT||8765)+'/?roam&look='+look);
   await page.waitForFunction(()=>Play.wild&&Play.roam&&vista);
   const setup=await page.evaluate(()=>{
    const P=Play,b=P.isle('Petalwind');P.wild.dismiss();P.sea.clear();
    const x=b.x,z=b.y+b.h*1.25+2200;
    P.put(x,z);P.ship.sync();yaw=0;dir=-Math.PI/2;P.ship.course=dir;pitch=.1;
    window.seaClock=12000;frame(seaClock);
    $('tip').hidden=true;
    return {land:P.land()===null,coast:islandAt(x,z)===undefined,open:!P.sea.danger()};
   });
   assert.deepEqual(setup,{land:true,coast:true,open:true});
   for(const k of ['stormrays','bellreef']){
    const result=await page.evaluate(k=>{
     const P=Play;P.wild.dismiss();P.sea.clear();P.safe=99;
     const wrong=P.wild.meet('sporecap'),placed=P.wild.meet(k);
     const list=()=>{const l=[];for(const p of P.parts)if(p.combat)p.draw?.(l,seaClock/1000);return l};
     let found;
     for(let i=0;i<34;i++){
      found=list().find(o=>o.kind===(k==='stormrays'?'stormray':'bellreef'));
      if(found)yaw=Math.atan2(found.x-player.x,player.y-found.z);
      P.tick(.05,seaClock+=50);
     }
     frame(seaClock+=50);
     const current=list().find(o=>o.kind===(k==='stormrays'?'stormray':'bellreef'));
     return {wrong,placed,found:!!current,sea:!!current&&!islandAt(current.x,current.z),seen:JSON.parse(localStorage.getItem('pirate-next.roam.sightings')||'[]').includes(k)};
    },k);
    assert.deepEqual(result,{wrong:false,placed:true,found:true,sea:true,seen:true});
    if(process.env.SHOTS)await page.screenshot({path:process.env.SHOTS+'/'+look+'-'+width+'-'+k+'.jpg',quality:86});
    console.log(look,width,k,result);
   }
   assert.deepEqual(errors,[]);
   await page.close();
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
