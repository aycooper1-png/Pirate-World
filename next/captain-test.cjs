const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
const root='http://127.0.0.1:'+(process.env.PORT||8765)+'/',key='pirate-next.captain',profile=(door='adventure')=>key+(door==='adventure'?'':'.'+door)+'.v1';
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{for(const [look,width,height,door] of [['painted',844,390,'adventure'],['real',390,844,'pirate']]){
  const page=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true}),errors=[];
  page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(/THREE.*(error|shader)|Unknown actor/i.test(m.text()))errors.push(m.text())});
  await page.addInitScript(({door,key})=>{
   requestAnimationFrame=()=>0;
   if(!sessionStorage.getItem('fit-test-seeded')){
    localStorage.setItem(key,JSON.stringify({name:'Old captain',face:0,skin:3,hair:4,coat:2}));
    localStorage.setItem('pirate-next.captain'+(door==='pirate'?'':'.pirate')+'.v1',JSON.stringify({name:'Other door',face:1}));
    localStorage.setItem('pirate-next.captain.marine.v1',JSON.stringify({name:'Marine',face:2,headwear:4,coat:7,iris:2}));
    localStorage.setItem('pirate-next.play.marine.v1',JSON.stringify({v:1,name:'Marine',side:'marine',rank:4,chapter:99}));
    sessionStorage.setItem('fit-test-seeded','1')
   }
  },{door,key:profile(door)});
  const go=async(url)=>{await page.goto(root+url,{waitUntil:'commit',timeout:90000});await page.waitForFunction(()=>!!window.pirateCaptainLikeness&&!!vista,{},{timeout:120000,polling:50})};
  const tap=s=>page.locator(s).tap({timeout:20000});
  const open=async()=>{await tap('#chart');await tap('#fitHero');await page.waitForSelector('#tailor[open]')};
  const data=door=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),profile(door));
  const snap=async name=>{
   const c=await page.context().newCDPSession(page),r=await c.send('Page.captureScreenshot',{format:'jpeg',quality:92,fromSurface:true});
   await c.detach();const b=Buffer.from(r.data,'base64');
   if(process.env.SHOTS){fs.mkdirSync(process.env.SHOTS,{recursive:true});fs.writeFileSync(process.env.SHOTS+'/'+look+'-'+name+'.jpg',b)}
   return b
  };
  const layout=()=>page.locator('#tailor').evaluate(b=>{
   const d=b.getBoundingClientRect(),fits=r=>r.top>=-1&&r.left>=-1&&r.bottom<=innerHeight+1&&r.right<=innerWidth+1;
   const controls=[...b.querySelectorAll('button,input,select')].filter(e=>e.getClientRects().length&&!e.closest('.swatches'));
   return {dialog:fits(d),controls:controls.every(e=>fits(e.getBoundingClientRect())),swatches:[...b.querySelectorAll('.swatches')].filter(e=>e.getClientRects().length).map(e=>[e.clientWidth,e.scrollWidth]),height:b.clientHeight,scrollHeight:b.scrollHeight}
  });
  await go('?roam&voyage='+door+'&look='+look);await open();
  assert.equal(await page.inputValue('#seaName'),'Old captain');assert.equal(await page.inputValue('#captainHeadwear'),'0');assert.equal(await page.inputValue('#captainIris'),'0');
  const original=await data(door),defaultPic=await snap('original');
  const dims=await layout();assert(dims.dialog&&dims.controls&&dims.height+2>=dims.scrollHeight,JSON.stringify(dims));
  await tap('[aria-label="face B"]');await page.selectOption('#captainHeadwear','2');await page.selectOption('#captainIris','3');
  const wrap=await snap('wrap');assert(!defaultPic.equals(wrap));await tap('#tailor .cancel');assert.deepEqual(await data(door),original);
  await tap('#fitHero');assert.equal(await page.inputValue('#captainHeadwear'),'0');assert.equal(await page.inputValue('#captainIris'),'0');
  await page.fill('#seaName','Mira');
  for(const label of ['face C','skin Deep brown','hair Blue slate','coat Tobacco'])await tap('[aria-label="'+label+'"]');
  for(const [v,name] of [[1,'bare'],[3,'watch'],[4,'rain']]){await page.selectOption('#captainHeadwear',String(v));await snap(name)}
  await page.selectOption('#captainIris','5');await snap('amber');
  await tap('#tailor .portrait button');await snap('full');await tap('#tailor .save');
  assert.deepEqual(await data(door),{name:'Mira',face:2,skin:7,hair:7,coat:7,headwear:4,iris:5});
  assert.equal((await data(door==='pirate'?'adventure':'pirate')).name,'Other door');
  assert.equal((await data('marine')).name,'Marine');
  await page.waitForFunction(()=>!document.querySelector('#tailor').open);
  await tap('#chart');
  const image=await page.evaluate(()=>pirateCaptainLikeness());assert(image.startsWith('data:image/jpeg')&&image.length>5000);
  await page.reload({waitUntil:'commit'});await page.waitForFunction(()=>!!window.pirateCaptainLikeness&&!!vista,{},{timeout:120000,polling:50});await open();
  assert.equal(await page.inputValue('#seaName'),'Mira');assert.equal(await page.inputValue('#captainHeadwear'),'4');assert.equal(await page.inputValue('#captainIris'),'5');
  assert.equal(await page.locator('#tailor button[aria-pressed=true]').count(),4);await snap('reload');
  await page.selectOption('#captainHeadwear','3');await tap('#tailor .cancel');assert.equal((await data(door)).headwear,4);
  // A real Marine door, not the test island or roam override. The stored
  // pirate preferences survive while the issued coat and cap take precedence.
  await go('?voyage=marine&look='+look);await page.waitForFunction(()=>Play.on&&Play.save.side==='marine',{},{timeout:90000});
  assert.equal(await page.evaluate(()=>vista.uniformRank()),4);
  await open();assert(await page.locator('[data-k=coat]').isHidden());assert(await page.locator('[data-k=headwear]').isHidden());assert.equal(await page.inputValue('#captainIris'),'2');await snap('marine');
  await page.selectOption('#captainIris','1');await tap('#tailor .save');assert.equal((await data('marine')).headwear,4);assert.equal((await data('marine')).coat,7);assert.equal((await data('marine')).iris,1);
  assert.equal(await page.evaluate(()=>vista.uniformRank()),4);assert.equal((await data(door)).name,'Mira');
  assert.deepEqual(errors,[]);console.log('PASS',look,width+'x'+height,'layout',dims,'legacy profile, five headwear looks, eye palette, live preview, save/cancel/reload, other doors, rank-four Marine cap/coat');await page.close();
 }}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
