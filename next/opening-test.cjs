// Check first visits, leaving, and saved step numbers in both phone layouts.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--enable-unsafe-swiftshader']});
 try{
  for(const [width,height] of [[844,390],[390,844]]){
   const p=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true});
   const errors=[];p.on('pageerror',e=>errors.push(e.message));
   await p.addInitScript(()=>{window.requestAnimationFrame=()=>0;localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Rin'}))});
   await p.goto('http://localhost:8765/');
   const n=await p.evaluate(()=>{
    Play.bot=true;Play.ui.close();Play.panel=Play.talking=false;
    let n=0;
    for(const w of worlds){
     const s=Play.tales[w.name];if(!s?.opening)continue;
     const enter=()=>{Play.tale.leave();Play.ashore(w);Play.tale.land(w);return Play.tale.now};
     const expect=(c,d)=>{if(c.def!==d)throw Error(w.name+' expected '+d.do+' got '+c.def?.do)};
     expect(enter(),s.opening);const c=enter();expect(c,s.opening);
     // Exercise state transitions only. The separate walk test plays the action.
     c.next();expect(c,s.steps[0]);expect(enter(),s.steps[0]);
     Play.save.tales[w.name]={i:1,flags:{}};expect(enter(),s.steps[1]);n++
    }
    return n
   });
   assert.equal(n,20);assert.deepEqual(errors,[]);console.log(width,height,n);await p.close()
  }
 }finally{await browser.close()}
})();
