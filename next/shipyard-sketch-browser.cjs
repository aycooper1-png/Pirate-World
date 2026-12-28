const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {createHash}=require('node:crypto');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox']});
 try{
  for(const [width,height] of [[844,390],[390,844]]){
   const p=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true});
   const errors=[];p.on('pageerror',e=>errors.push(e.message));
   await p.goto('http://127.0.0.1:'+(process.env.PORT||8765)+'/shipyard-sketch.html');
   const start=await p.locator('#wallet').textContent();assert.equal(start,'125');
   const picture=async()=>createHash('sha256').update(await p.locator('#ship').evaluate(c=>c.toDataURL())).digest('hex');
   const tap=name=>p.getByRole('button',{name,exact:true}).tap();
   const option=name=>p.getByRole('button',{name:new RegExp('^'+name)}).tap();
   assert(await p.evaluate(()=>document.documentElement.scrollWidth===innerWidth),'no horizontal overflow');
   const before=await picture();
   if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/shipyard-'+width+'-current.jpg',quality:86,fullPage:true});
   for(const [part,change] of [
    ['Hull','Wide trade hull'],['Sails','Twin teal sails'],['Cannons','Three-gun battery'],
    ['Rudder','Fan rudder'],['Figurehead','Brass lantern'],['Colours','Wine and cream'],['Flag','Chevron']
   ]){
    await tap(part);const a=await picture();await option(change);
    assert.notEqual(await picture(),a,part+' changes the preview geometry or paint')
   }
   assert.equal(await p.locator('#cost').textContent(),'142');
   assert(await p.locator('#apply').isDisabled(),'unaffordable preview cannot be installed');
   assert.equal(await p.locator('#wallet').textContent(),'125','preview does not spend');
   await tap('Compare current');assert.equal(await picture(),before);
   await tap('Show preview');assert.notEqual(await picture(),before);
   await tap('Cannons');await option('One deck pair');
   assert.equal(await p.locator('#cost').textContent(),'108');
   if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/shipyard-'+width+'-preview.jpg',quality:86,fullPage:true});
   await tap('Fit changes');assert.equal(await p.locator('#wallet').textContent(),'17');
   const fitted=await picture();
   await tap('Hull');assert.match(await p.getByRole('button',{name:/Wide trade hull/}).textContent(),/Owned/);
   await option('Coastal sloop');await tap('Reset preview');assert.equal(await picture(),fitted);
   const face=await picture();await tap('Turn ship');assert.notEqual(await picture(),face);
   for(const name of ['Nacre Key','Ravenport']){
    await p.locator('#port').selectOption(name);assert.equal(await p.locator('#wallet').textContent(),'17');
    assert(await p.getByRole('button',{name:/Wide trade hull/}).getAttribute('aria-pressed')==='true');
   }
   assert.deepEqual(errors,[]);
   console.log('PASS',width,height,'all seven visual changes, affordability, compare, fit, turn and three ports');
   await p.close()
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
