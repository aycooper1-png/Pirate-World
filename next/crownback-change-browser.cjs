const assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path'),http=require('node:http');
const {build}=require('esbuild'),{chromium}=require('playwright');
(async()=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'bear-motion-')),bundle=path.join(dir,'preview.js');
 await build({entryPoints:[path.join(__dirname,'crownback-change-preview.mjs')],bundle:true,format:'iife',outfile:bundle,minify:true});
 const server=http.createServer((req,res)=>{const js=req.url.includes('.bundle.js');res.setHeader('Content-Type',js?'text/javascript':'text/html');res.end(fs.readFileSync(js?bundle:path.join(__dirname,'crownback-change.html')))});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));let browser;
 try{
 browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 if(process.env.SHOTS)fs.mkdirSync(process.env.SHOTS,{recursive:true});
 for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
 const page=await browser.newPage({viewport:{width,height},isMobile:true,hasTouch:true,deviceScaleFactor:1});const err=[];page.on('pageerror',e=>err.push(e.message));
 await page.goto('http://127.0.0.1:'+server.address().port+'/?look='+look);
 await page.waitForFunction(()=>document.body.dataset.ready==='yes',{},{polling:100,timeout:120000});
 const samples=await page.evaluate(()=>window.motionSamples);
 assert.equal(samples.length,100);assert(samples.every(s=>s.finite&&Math.abs(s.min)<.015&&s.height>3));
 for(const [a,b] of [[0,1],[1,2],[2,1],[1,0]]){const take=samples.filter(s=>s.a===a&&s.b===b);assert.equal(take[0].dust,0);assert.equal(take.at(-1).dust,0);assert(take.some(s=>s.dust===42));}
 assert(samples.find(s=>s.a===1&&s.p===1).height>samples.find(s=>s.a===0&&s.p===0).height*2.5);
 assert(samples.find(s=>s.a===0&&s.p===1).height>samples.find(s=>s.a===0&&s.p===0).height*1.30);
 await page.locator('#mode').selectOption('1');await page.locator('#play').scrollIntoViewIfNeeded();const box=await page.locator('#play').boundingBox();await page.touchscreen.tap(box.x+box.width/2,box.y+box.height/2);
 await page.waitForFunction(()=>document.body.dataset.played==='yes',{},{polling:100,timeout:20000});
 assert.equal(await page.locator('#phase').inputValue(),'100');
 await page.waitForFunction(()=>[...document.querySelectorAll('.frames img')].every(i=>i.complete&&i.naturalWidth===640),{},{polling:100});
 await page.evaluate(()=>scrollTo(0,0));if(process.env.SHOTS)await page.screenshot({path:path.join(process.env.SHOTS,'change-'+look+'.jpg'),fullPage:true,type:'jpeg',quality:83});
 assert.deepEqual(err,[]);console.log(look, '100 drawn finite grounded poses, dust expiry, actual touch play; heights',samples.filter(s=>s.p===0||s.p===1).map(s=>[s.a,s.b,s.p,Number(s.height.toFixed(2))]));
 await page.close()
 }
 }finally{await browser?.close();await new Promise(r=>server.close(r));fs.rmSync(dir,{recursive:true,force:true})}
})().catch(e=>{console.error(e);process.exitCode=1});
