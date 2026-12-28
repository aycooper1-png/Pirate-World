const assert=require('node:assert/strict');
const fs=require('node:fs');
const {chromium}=require('playwright');

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox']});
 try{
  const shots=process.env.SHOTS;if(shots)fs.mkdirSync(shots,{recursive:true});
  for(const [layout,width,height] of [['landscape',844,390],['portrait',390,844]]){
   const page=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true});
   const errors=[];page.on('pageerror',error=>errors.push(error.message));
   await page.goto('http://127.0.0.1:'+(process.env.PORT||8765)+'/bulwark-sketch.html');
   const tap=async name=>page.getByRole('button',{name,exact:true}).tap();
   const message=()=>page.getByRole('status').innerText();
   const result=()=>page.getByRole('status').getAttribute('data-result');
   await tap('Raise Slipwall');
   assert.equal(await result(),'placed');
   assert.match(await message(),/Both flanks/);
   if(shots)await page.screenshot({path:shots+'/'+layout+'-quay.jpg',quality:88});
   await tap('Narrow alley');await tap('Raise Slipwall');
   assert.equal(await result(),'refused');
   assert.match(await message(),/Leave a gap/);
   if(shots)await page.screenshot({path:shots+'/'+layout+'-alley.jpg',quality:88});
   await tap('Raise low step');
   assert.equal(await result(),'placed');
   await tap('Occupied quay');await tap('Raise Slipwall');
   assert.equal(await result(),'refused');
   assert.match(await message(),/crew to move/);
   await tap('Open quay');await tap('Rotate preview');await tap('Raise counter shield');
   assert.equal(await result(),'placed');
   const bounds=await page.evaluate(()=>({width:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight}));
   assert(bounds.width<=width&&bounds.height<=height,JSON.stringify(bounds));
   assert.deepEqual(errors,[]);
   console.log(layout,'touch placement, blocked exit, occupied footprint, angle and third shape passed');
   await page.close();
  }
 }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
