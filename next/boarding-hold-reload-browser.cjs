// Staged regression for the authored alongside prompt (not a natural voyage).
// Run both against the old branch (EXPECT_BASELINE=1), then the fix.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try {
 for(const side of ['pirate','marine'])for(const look of ['painted','real']){
  const p=await b.newPage({viewport:look==='painted'?{width:844,height:390}:{width:390,height:844},hasTouch:true,isMobile:true});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.addInitScript(side=>{window.requestAnimationFrame=()=>0;if(sessionStorage.getItem('holdFixture'))return;sessionStorage.setItem('holdFixture','1');localStorage.setItem('pirate-next.play.'+side+'.v1',JSON.stringify({v:1,name:'Wren',side,chapter:99,rank:1,arc:{ch:side==='pirate'?5:3,i:side==='pirate'?1:5,flags:{}}}))},side);
  await p.goto((process.env.PW_URL||'http://127.0.0.1:8765/')+'?voyage='+side+'&look='+look,{timeout:90000});
  await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on,{},{timeout:60000});
  const r=await p.evaluate(side=>{
   const P=Play,ch=side==='pirate'?5:3,w=P.isle(side==='pirate'?'Sweetwater':'Lark Quay');
   P.fade=m=>m();$('tip').hidden=true;let t=Math.max(20000,(P.time||0)*1000+1000);
   for(const k of Object.keys(P.sea.events))P.sea.events[k]=()=>0;
   const F=n=>{for(let i=0;i<n;i++){t+=33.4;P.safe=9;if(P.talking){P.ui.next(true);continue}step(1/30,t);P.tick(1/30,t)}};
   P.tale.leave();P.save.arc={ch,i:P.arcs[side][ch].steps.findIndex(s=>s.do==='board'),flags:{}};
   P.ashore(w);P.tale.land(w);F(3);const s=P.tale.current.step;
   if(P.tale.current.def.do!=='board')throw Error('Wrong fixture story step');
   P.sea.clear();const x=s.goal.x,z=s.goal.z,a=Math.atan2(x-w.x,z-w.y);
   const position=(x,z,speed,course)=>{player.x=x;player.y=z;Object.assign(P.ship,{x,y:z,speed,course,aboard:true,gangway:null,deck:null,moor:null,trip:null})};
   position(x+Math.sin(a+.5)*100,z+Math.cos(a+.5)*100,0,a);F(4);const h=s.prey();if(!h)throw Error('No actual boarding target');
   const px=h.x,pz=h.z;F(2);const vx=h.x-px,vz=h.z-pz,l=Math.hypot(vx,vz);if(l<.01)throw Error('Stationary target');
   const ux=vx/l,uz=vz/l,course=Math.atan2(uz,ux);
   // The actual story closure decides what the captain sees. Fixture is
   // behind and a little abeam, deliberately going too fast.
   position(h.x-ux*78+uz*30,h.z-uz*78-ux*30,260,course);
   F(1);const fast={count:s.goal.count,pos:[player.x,player.y],target:[h.x,h.z],speed:P.ship.speed};
   // Advance only the normal UI clock so the DOM updates from actual goal.
   P.time+=.2;P.ui.tick();
   fast.hud=$('aim').innerText;fast.hidden=$('aim').hidden;
   // A valid alongside alignment still uses the preexisting hook text,
   // not the too-fast prompt. Keep the fixture separate from completion.
   position(h.x+uz*35,h.z-ux*35,65,course);F(1);
   const alongside={count:s.goal.count,boarded:!!P.cave};P.time+=.2;P.ui.tick();
   alongside.hud=$('aim').innerText;
   // Independently exercise the real hold timer and transition using
   // a staged moving formation, not the obsolete steering pilot.
   let count=0,prev={x:h.x-ux*2,z:h.z-uz*2};
   while(!P.cave&&count++<300){
    const dx=h.x-prev.x,dz=h.z-prev.z,mag=Math.hypot(dx,dz)||1,ux=dx/mag,uz=dz/mag;
    prev={x:h.x,z:h.z};
    position(h.x+uz*35,h.z-ux*35,Math.max(28,Math.min(115,mag*30)),Math.atan2(uz,ux));F(1);
   }
   const hold={count,cave:!!P.cave,step:P.tale.current?.def?.do,boarded:!!P.boarded};
   if(P.cave){F(4);P.keep()}
   return {hold,fast,alongside,trim:$('helm-trim').getAttribute('aria-label'),sail:$('sail-mark')?.parentElement?.innerText};
  },side);
  const expected=process.env.EXPECT_BASELINE==='1'?'Ease the stick, you are too fast':'Reduce sail · too fast';
  assert.equal(r.fast.count,expected,JSON.stringify(r));assert(!r.fast.hidden&&r.fast.hud.includes(expected),JSON.stringify(r));
  assert.equal(r.trim,'Sail trim');assert.equal(r.alongside.count,'Hold her there',JSON.stringify(r));assert(!r.alongside.boarded);
  assert(r.hold.cave&&r.hold.boarded&&r.hold.count<300,JSON.stringify(r));
  await p.reload({timeout:90000});await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on,{},{timeout:60000});
  const back=await p.evaluate(side=>{const P=Play;P.fade=m=>m();let t=Math.max(50000,P.time*1000+1000);for(let i=0;i<30;i++){P.safe=9;if(P.talking)P.ui.next(true);else {step(1/30,t+=33.4);P.tick(1/30,t)}}return {land:P.land()?.name,cave:!!P.cave,ch:P.save.arc?.ch,i:P.save.arc?.i,step:P.tale.current?.def?.do}},side);
  assert.equal(back.land,side==='pirate'?'Sweetwater':'Lark Quay');assert.equal(back.cave,false);assert.equal(back.step,'board');assert.equal(back.ch,side==='pirate'?5:3);
  assert.deepEqual(errors,[]);console.log('PASS',side,look,JSON.stringify({hold:r.hold,back}));await p.close();
 }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
