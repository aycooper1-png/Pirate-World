const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:390,height:844},hasTouch:true});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  await p.addInitScript(()=>window.requestAnimationFrame=fn=>window.next=fn);
  const url='http://127.0.0.1:8765/';
  await p.goto(url);
  const step=()=>p.evaluate(()=>next(1370));
  await step();
  assert.equal(await p.evaluate(()=>!!vista),true);
  // Check all geography and route identities without rendering 129 worlds.
  const result=await p.evaluate(()=>{
   const pairs=new Set();
   for(const b of playable){
    const d=discovery(b);
    pairs.add(d.animal+'/'+d.formation);
    for(const [o,s] of d.route){
     const [x,z]=lookout(o,s);
     if(islandAt(x,z)!==o||Math.hypot(x-o.x-s.x,z-o.y-s.z)>152)throw Error(b.name);
    }
    if(!d.route.some(([o,s])=>o===b&&s===d.site))throw Error(b.name)
   }
   return [playable.length,pairs.size]
  });
  assert.deepEqual(result,[129,129]);
  await p.evaluate(()=>{$('chart').click();$('guide').click()});
  assert.equal(await p.locator('#book').isVisible(),true);
  await p.locator('#pages').selectOption('80');
  assert.equal(await p.locator('#entries button').count(),10);
  await p.evaluate(()=>$('entries').children[0].click());await step();
  assert.deepEqual(await p.evaluate(()=>[atlas,$('place').textContent,seen.size]),[false,'Wren Ring',1]);
  await p.reload();await step();
  assert.equal(await p.evaluate(()=>seen.size),1);
  await p.goto(url+'?island=Cloudbell&site=spirit');await step();
  assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem(ledger)).length),1);
  await p.goto(url+'?flat=1');await step();
  await p.evaluate(()=>{$('chart').click();$('guide').click();chapter(worlds[0]);$('entries').lastChild.click()});await step();
  assert.equal(await p.evaluate(()=>seen.size),2);
  assert.deepEqual(errors,[]);
  console.log('Field guide, 129 encounters, Ring route, reload, preview isolation and 2D fallback passed')
 }finally{await browser.close()}
})()
