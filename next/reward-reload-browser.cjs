// 111 follow-up: ordinary adventure; seed each isolated save once, stage at the end of a tale,
// use real action/choice handlers, then reload twice across the reward/recovery boundary.
// LOOK=real LAYOUT=portrait or LOOK=painted LAYOUT=landscape, CHROME=/...; serve next/ on 8765.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const tall=process.env.LAYOUT==='portrait',look=process.env.LOOK||'painted',key='pirate-next.play.v1';
 const rings=[...require('node:fs').readFileSync(require('node:path').join(__dirname,'tales/080-the-ten-rings.js'),'utf8').matchAll(/^ring\('([^']+ Ring)'/gm)].map(x=>x[1]);assert.equal(rings.length,10);
 const cases=[{kind:'tie',pages:0},{kind:'untie',pages:1},{kind:'loose',pages:2},{kind:'destroy',pages:0},{kind:'cancel destruction',pages:0},{kind:'ring',pages:1},{kind:'mend',pages:0}];
 const filter=process.env.CASES?.split(',');
 const check=async(c)=>{
  const name=c.kind==='ring'?rings[0]:'Petalwind';
  const seed={v:1,name:'Rin',side:'adventure',coins:20,hp:5,hull:6,chapter:99,flags:{over:1},shown:{stray:1,wakes:1,guard:1},last:name,reached:{[name]:1},tales:{[name]:{i:99,flags:{}}}};
  if(c.kind==='ring'){
   seed.strands=9;seed.tied=rings.slice(1);seed.leads={[name]:'The next ring waits.'};seed.log=seed.tied.map(where=>({where,text:'Tied fast. Earlier voyage.',day:1}));
   for(const r of seed.tied)seed.tales[r]={i:99,done:1,choice:'tie',flags:{}};
  }
  if(c.kind==='mend'){seed.coins=60;seed.strands=1;seed.tied=[name];seed.tales[name]={i:99,done:1,choice:'tie',flags:{}};seed.crew=[];}
  const ctx=await browser.newContext({viewport:tall?{width:390,height:844}:{width:844,height:390},hasTouch:true,isMobile:true}),p=await ctx.newPage(),errors=[];
  p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())});
  p.setDefaultTimeout(120000);
  await p.addInitScript(([key,seed])=>{requestAnimationFrame=()=>0;if(sessionStorage.getItem('pw-reward-seed'))return;sessionStorage.setItem('pw-reward-seed','1');localStorage.setItem(key,JSON.stringify(seed));},[key,seed]);
  const ready=()=>p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista,{},{polling:50,timeout:120000});
  const stored=()=>p.evaluate(key=>JSON.parse(localStorage.getItem(key)),key);
  const snap=()=>p.evaluate(()=>({talk:Play.talking,speaker:Play.speaker,choices:[...document.querySelectorAll('#choices button')].map(e=>e.textContent),text:document.querySelector('#say p').textContent,state:Play.save}));
  const advance=async()=>{await p.waitForTimeout(240);await p.evaluate(()=>Play.ui.next());};
  const drain=async(stopAtChoices=false)=>{for(let i=0;i<55;i++){const s=await snap();if(!s.talk||s.choices.length){if(s.choices.length&&!stopAtChoices)throw Error('Unexpected choice: '+s.choices.join('|'));return s;}await advance();}throw Error('dialogue never completed');};
  const choice=async i=>{const d=await drain(true);assert(d.choices.length>i,JSON.stringify(d.choices));await p.waitForTimeout(370);const box=await p.locator('#choices button').nth(i).boundingBox();assert(box,'visible choice');await p.touchscreen.tap(box.x+box.width/2,box.y+box.height/2);};
  const reload=async()=>{await p.reload({waitUntil:'commit',timeout:120000});await ready();};
  try{
   console.log('START',look,c.kind,c.pages);await p.goto('http://localhost:8765/?voyage=adventure&look='+look,{waitUntil:'commit',timeout:120000});await ready();
   const actualRings=await p.evaluate(()=>worlds.filter(w=>/ Ring$/.test(w.name)).map(w=>w.name));assert.deepEqual([...actualRings].sort(),[...rings].sort());
   if(c.kind==='mend'){
    const first=(await snap()).state;assert.equal(first.coins,60);assert.equal(first.strands,1);assert.deepEqual(first.crew,['oru']);assert.equal(first.log.filter(x=>x.where===name).length,1);assert(first.unread);
    await drain();await reload();const last=(await snap()).state;assert.equal(last.coins,60);assert.equal(last.strands,1);assert.deepEqual(last.crew,['oru']);assert.equal(last.log.filter(x=>x.where===name).length,1);assert(!last.unread);console.log('PASS',look,'old save repaired without paying twice');return;
   }
   if(c.kind==='ring')await drain();
   const step=await p.evaluate(name=>{
    const P=Play,w=P.isle(name);P.tale.leave();P.ashore(name==='Petalwind'?w:P.isle('Petalwind'));P.ship.aboard=false;P.ship.deck=null;P.fading=P.panel=false;P.foes=[];P.shots=[];P.safe=100;P.wild.enabled=false;
    let t=20000;window.rewardTick=()=>P.tick(1/60,t+=1000/60);
    rewardTick();if(name!=='Petalwind'){P.ashore(w);rewardTick()}const g=P.tale.current?.step?.beam;if(!g)throw Error('no final strand: '+JSON.stringify({land:P.land()?.name,talking:P.talking,busy:P.busy(),goal:P.tale.current?.step?.goal,tale:P.tale.now?.b?.name,rec:P.save.tales[name]}));P.put(g.x,g.z);vista.landAt(player);rewardTick();return {name:w.name,label:P.near?.label,x:g.x,z:g.z,pay:P.tales[name].pay,gift:P.tales[name].gift};
   },name);
   assert.equal(step.label,'Take the rope end',JSON.stringify(step));await p.evaluate(()=>Play.act());
   await choice(({tie:0,untie:1,loose:2,destroy:3,'cancel destruction':3,ring:0})[c.kind]);
   if(c.kind==='cancel destruction'){
    const d=await drain(true);assert.equal(d.choices.length,2);await reload();const s=(await snap()).state;assert.equal(s.coins,20);assert.equal(s.strands,0);assert(!s.tales[name].done);assert(!s.destroyed.length);console.log('PASS',look,'reload during second confirmation does not destroy');return;
   }
   if(c.kind==='destroy')await choice(0);
   for(let i=0;i<c.pages;i++)await advance();
   const before=await stored(),how=c.kind==='ring'?'tie':c.kind,expected=c.kind==='ring'?250:c.kind==='destroy'?140:60;
   const audit=s=>{assert.equal(s.coins,expected);assert.equal(s.strands,c.kind==='ring'?10:1);assert.equal(s.tales[name].choice,how);assert.equal(s.tales[name].done,1);assert.equal(s.log.filter(x=>x.where===name).length,1);const list={tie:'tied',untie:'untied',loose:'loosed',destroy:'destroyed'}[how];assert.equal(s[list].filter(x=>x===name).length,1);
    if(c.kind==='ring'){assert.equal(s.flags.rings,1);assert.equal(s.log.filter(x=>x.where==='The Ten Rings').length,1);}else{assert.deepEqual(s.crew,['oru']);assert(Object.keys(s.leads).length);}};
   audit(before);assert(before.unread,'reward has saved unread pages before reload');
   await reload();let state=await snap();audit(state.state);assert(state.state.unread&&state.talk,'unread reward resumes after reload');
   await drain();await reload();state=await snap();audit(state.state);assert(!state.state.unread&&state.speaker!=='Your log','no repeat reward or unread after second reload');
   console.log('PASS',look,c.kind,'pages',c.pages,JSON.stringify({coins:state.state.coins,strands:state.state.strands,choice:state.state.tales[name].choice,crew:state.state.crew,log:state.state.log.filter(x=>x.where===name).length}));
  }finally{await ctx.close();assert.deepEqual(errors,[]);}
 };
 try{for(const c of cases)if(!filter||filter.includes(c.kind))await check(c);}finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1)});
