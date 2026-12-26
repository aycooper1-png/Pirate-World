const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--enable-unsafe-swiftshader']});
 try{
  const page=await browser.newPage({viewport:{width:844,height:390},hasTouch:true,isMobile:true});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  const tap=s=>page.locator(s).tap();
  const open=async()=>{await tap('#chart');await tap('#fitHero')};
  const profile=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('pirate-next.captain.v1')));
  const snap=async name=>{if(process.env.SHOTS)await page.screenshot({path:process.env.SHOTS+'/003-'+name+'.jpg',quality:90})};
  await page.goto('http://127.0.0.1:8765/?roam');
  await open();await snap('default');
  await tap('[aria-label="face B"]');await tap('#tailor .cancel');
  assert.equal(await profile(),null);
  await tap('#fitHero');await page.fill('#seaName','Mira');
  for(const label of ['face C','skin Chestnut','hair Silver','coat Jade'])await tap('[aria-label="'+label+'"]');
  await snap('custom');await tap('#tailor .portrait button');await snap('full');
  await tap('#tailor .save');
  assert.deepEqual(await profile(),{name:'Mira',face:2,skin:3,hair:4,coat:2});
  await tap('#chart');await page.waitForTimeout(600);await snap('shore');
  await page.setViewportSize({width:390,height:844});await page.reload();await open();
  assert.equal(await page.inputValue('#seaName'),'Mira');
  assert.equal(await page.locator('#tailor button[aria-pressed=true]').count(),4);
  await snap('vertical');
  assert.ok(await page.locator('#tailor').evaluate(b=>[...b.querySelectorAll('button,input')].every(el=>{const r=el.getBoundingClientRect();return r.top>=0&&r.left>=0&&r.bottom<=innerHeight&&r.right<=innerWidth})), 'All controls must fit after rotation');
  await tap('[aria-label="coat Violet"]');await tap('#tailor .cancel');
  assert.equal((await profile()).coat,2);
  assert.equal(await page.evaluate(()=>Object.keys(localStorage).some(k=>k.startsWith('pirate-world.'))),false);
  assert.deepEqual(errors,[]);
  console.log('Captain passed: touch, cancel, preview, save, return to shore, portrait reload, save isolation');
 }finally{await browser.close()}
})()
