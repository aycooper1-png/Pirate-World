const assert=require('node:assert/strict');
const {chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox']});
 try{
  for(const [width,height] of [[844,390],[390,844]]){
   const page=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true});
   const errors=[];page.on('pageerror',error=>errors.push(error.message));
   await page.goto('http://127.0.0.1:'+(process.env.PORT||8765)+'/fishing-sketch.html');
   const picture=()=>page.locator('#boat').evaluate(c=>c.toDataURL());
   const initial=await picture();
   assert(await page.evaluate(()=>document.documentElement.scrollWidth===innerWidth));
   const save=label=>process.env.SHOTS&&page.screenshot({path:process.env.SHOTS+'/needlefin-'+width+'-'+label+'.jpg',quality:86});
   await save('water');
   await page.getByRole('button',{name:'Turn boat'}).tap();assert.notEqual(await picture(),initial);
   await page.getByRole('button',{name:'Deck',exact:true}).tap();const deck=await picture();
   assert.notEqual(deck,initial);assert.match(await page.locator('output').textContent(),/boarding gate.*lookout/);
   await save('deck');
   await page.getByRole('button',{name:'Cuddy and hold'}).tap();assert.notEqual(await picture(),deck);
   assert.match(await page.locator('output').textContent(),/berth.*fish boxes/);
   assert(await page.getByRole('button',{name:'Turn boat'}).isDisabled());
   await save('hold');
   assert.deepEqual(errors,[]);
   console.log('PASS',width,height,'touch turning, deck, hold and visible route notes');
   await page.close();
  }
 }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
