const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {mkdirSync}=require('node:fs');
const {join}=require('node:path');
if(process.env.SHOTS)mkdirSync(process.env.SHOTS,{recursive:true});
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
  for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
   const p=await browser.newPage({viewport:{width,height},isMobile:true,hasTouch:true}),errors=[];
   p.on('pageerror',error=>errors.push(error.message));
   await p.addInitScript(()=>{
    window.requestAnimationFrame=()=>0;
    if(sessionStorage.escapeSeed)return;
    sessionStorage.escapeSeed=1;
    localStorage.setItem('pirate-next.play.pirate.v1',JSON.stringify({v:1,name:'Rin',side:'pirate',coins:50,hp:5,hull:6,arc:{ch:1,i:0,flags:{}}}));
   });
   const open=async()=>{
    await p.goto('http://localhost:'+(process.env.PORT||8765)+'/?voyage=pirate&look='+look,{timeout:90000});
    await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&!!Play.fort&&!!vista);
    await p.evaluate(()=>{
     const P=Play;P.fade=f=>f();P.tale.leave();P.tale.land=()=>{};P.foes=[];P.sea.clear();P.safe=999;
     for(const dialog of document.querySelectorAll('dialog[open]'))dialog.close();
     P.panel=P.fading=P.talking=false;document.body.classList.remove('talking','panel');
     $('tip').hidden=true;let clock=20000;
     const b=P.isle('Lark Quay'),s=b.sites.find(site=>site.kind==='fort'),x=b.x+s.x,z=b.y+s.z;
     window.tickFort=n=>{for(let i=0;i<n;i++){step(1/30,clock+=33.4);P.tick(1/30,window.patrolClock??clock);}};
     window.showFort=()=>frame(clock+=34);
     window.fortLocation=()=>({u:player.x-x,v:player.y-z});
     window.placeFort=(u,v)=>{
      P.ashore(b);P.put(x+u,z+v);P.ship.sync();vista.landAt(player);yaw=0;pitch=.22;eyes=false;tickFort(3);showFort();
     };
     window.walkFort=(u,v,limit=200)=>{
      for(let i=0;i<limit;i++){
       const m=fortLocation(),d=Math.hypot(m.u-u,m.v-v);
       if(d<1.12)break;
       const a=Math.atan2(u-m.u,-(v-m.v))-yaw,power=d<5?.48:.78;
       priorInput=null;dx=Math.sin(a)*power;dy=-Math.cos(a)*power;tickFort(1);
      }
      dx=dy=0;priorInput=null;tickFort(1);
      return fortLocation();
     };
     window.escortFort=catchAtChicane=>{
      const trail=[[7,-16],[17,-12],[19,4],[-30,3],[-30,13],[-66,13],[-66,3],[-92,3]];
      let hat=false;
      for(const [u,v] of trail){
       for(let i=0;i<300&&P.fort.escort;i++){
        const e=P.fort.escort,m=fortLocation();
        // Keep the two deterministic patrol fixtures on opposite parts of the route.
        window.patrolClock=catchAtChicane&&u===-66&&v===13?7143:3571;
        const gap=Math.hypot(e.u-m.u,e.v-m.v);
        if(gap<11)walkFort(u,v,2);
        else if(gap>16)walkFort((e.u+m.u)*.5,(e.v+m.v)*.5,2);
        else tickFort(3);
        hat=hat||P.fort.escort?.hat;
        if(Math.hypot(m.u-u,m.v-v)<1.18&&Math.hypot(e.u-u,e.v-v)<5)break;
       }
       if(!P.fort.escort)break;
      }
      tickFort(14);
      window.patrolClock=null;
      return {state:fortState(),at:fortLocation(),hat,log:P.save.log.some(row=>row.text.includes('west yard'))};
     };
     window.fortState=()=>{
      const e=P.fort.escort,t=P.save.flags;
      return {phase:t.breakwaterEscape||0,hearing:t.breakwater||0,cell:vista.fortHit(x+7,z-29,.75),coins:P.save.coins,
       escort:e?{u:e.u,v:e.v,index:e.index,hat:e.hat}:null,label:P.near?.label};
     };
    });
   };
   const tap=async locator=>{
    const rect=await locator.boundingBox();assert(rect,'Expected touch control '+String(locator));await p.touchscreen.tap(rect.x+rect.width/2,rect.y+rect.height/2);
   };
   const options=async()=>p.evaluate(()=>{
    for(let i=0;i<10&&Play.talking&&!$('choices').childElementCount;i++)Play.ui.next(true);
    return [...$('choices').children].map(button=>button.textContent);
   });
   const choose=async name=>{
    assert((await options()).includes(name));await p.waitForTimeout(700);
    await tap(p.getByRole('button',{name,exact:true}));await p.evaluate(()=>tickFort(2));
   };
   const action=async label=>{
    assert.equal(await p.evaluate(()=>Play.near?.label),label);await tap(p.locator('#act'));
   };
   const shot=async name=>{
    if(process.env.SHOTS){
     await p.evaluate(()=>showFort());
     await p.screenshot({path:join(process.env.SHOTS,look+'-'+width+'-'+name+'.jpg'),quality:78,timeout:90000});
    }
   };
   await open();
   await p.evaluate(()=>{
    placeFort(-90,3);
    for(const [u,v] of [[-65,3],[-65,13],[-30,13],[-30,3],[6,-21]])walkFort(u,v);
   });
   assert((await p.evaluate(()=>fortState())).cell);
   await action('Speak through the cell grille');await choose('Why are you in a hurry?');await choose('Help Ivo out.');
   assert.equal((await p.evaluate(()=>fortState())).phase,1);
   await action('Lift the cell grille');await choose('Go back to the hearing.');
   assert.equal((await p.evaluate(()=>fortState())).phase,0);
   await action('Speak through the cell grille');await choose('Why are you in a hurry?');await choose('Help Ivo out.');
   // Close without reseeding storage. A pending escape starts again by the cell.
   await p.reload({timeout:90000});await open();
   await p.evaluate(()=>placeFort(7,-22));
   assert.equal((await p.evaluate(()=>fortState())).phase,1);
   await action('Lift the cell grille');await choose('Lift it together.');
   const opened=await p.evaluate(()=>fortState());
   assert(!opened.cell&&opened.escort&&opened.coins===50);
   await shot('open');
   const waited=await p.evaluate(()=>{
    walkFort(22,-13);const a=fortState();tickFort(28);return [a,fortState()];
   });
   assert(waited[0].escort&&waited[1].escort&&Math.abs(waited[0].escort.v-waited[1].escort.v)<.01);
   await p.evaluate(()=>walkFort(7,-23));
   // The watch's time is a test fixture. During normal play you can wait for
   // its opening. This deliberately crosses a patrol's occupied route once.
   const caught=await p.evaluate(()=>escortFort(true));
   assert(caught.state.phase===1&&!caught.state.escort&&caught.state.cell&&caught.hat,JSON.stringify(caught));
   await p.evaluate(()=>{walkFort(-30,13);walkFort(-30,3);walkFort(19,3);walkFort(17,-13);walkFort(7,-22);});
   await action('Lift the cell grille');await choose('Lift it together.');
   const run=await p.evaluate(()=>escortFort(false));
   assert(run.state.phase===2&&run.state.coins===62&&run.hat&&run.log,JSON.stringify(run));
   await shot('free');
   await p.reload({timeout:90000});await open();
   await p.evaluate(()=>placeFort(-94,5));
   assert.deepEqual(await p.evaluate(()=>{
    const s=fortState();return [s.phase,s.coins,s.escort,s.label];
   }),[2,62,null,'Speak to Brann']);
   assert.deepEqual(errors,[]);
   console.log('PASS',look,width,height,'cell collision, cancel, pending reload, wait, caught retry, choice, escape and reward reload');
   await p.close();
  }
 }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1});
