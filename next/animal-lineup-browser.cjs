const assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path'),http=require('node:http');
const {build}=require('esbuild'),{chromium}=require('playwright');
(async()=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'beast-lineup-')),bundle=path.join(dir,'animal-lineup.bundle.js');
 await build({entryPoints:[path.join(__dirname,'animal-lineup.mjs')],bundle:true,format:'iife',outfile:bundle,minify:true});
 const server=http.createServer((req,res)=>{const js=req.url.includes('.bundle.js');res.setHeader('Content-Type',js?'text/javascript':'text/html');res.end(fs.readFileSync(js?bundle:path.join(__dirname,'animal-lineup.html')))});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 let browser;
 try{
  browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
  if(process.env.SHOTS)fs.mkdirSync(process.env.SHOTS,{recursive:true});
  for(const [look,width,height] of [['painted',844,390],['painted',390,844],['real',844,390],['real',390,844]]){
   const page=await browser.newPage({viewport:{width,height},isMobile:true,hasTouch:true,deviceScaleFactor:1});const errors=[];page.on('pageerror',e=>errors.push(e.message));
   await page.goto('http://127.0.0.1:'+server.address().port+'/?look='+look);
   await page.waitForFunction(()=>document.body.dataset.ready==='yes',{},{timeout:90000,polling:100});
   const stats=await page.evaluate(()=>window.lineupStats);
   assert.equal(stats.length,12);for(const s of stats){assert(s.size.every(Number.isFinite));assert(s.vertices>200);assert(Math.abs(s.min)<.01);}
   const audit=await page.evaluate(()=>[...document.querySelectorAll('.art')].map(i=>({loaded:i.complete&&i.naturalWidth===576,inside:i.getBoundingClientRect().left>=0&&i.getBoundingClientRect().right<=innerWidth})));
   assert(audit.every(s=>s.loaded&&s.inside));
   if(process.env.SHOTS)await page.screenshot({path:path.join(process.env.SHOTS,'lineup-'+look+'-'+width+'.jpg'),fullPage:true,type:'jpeg',quality:82});
   const b=await page.locator('#outline').boundingBox();await page.touchscreen.tap(b.x+b.width/2,b.y+b.height/2);
   await page.waitForFunction(()=>document.body.dataset.mode==='outline',{},{timeout:60000,polling:100});
   await page.waitForFunction(()=>[...document.querySelectorAll('.art')].every(i=>i.complete&&i.naturalWidth===576),{},{timeout:60000,polling:100});
   const ink=await page.evaluate(()=>window.lineupStats.map(s=>s.ink));
   for(const k of ink)assert(k&&k.count>100&&k.minX>3&&k.minY>3&&k.maxX<572&&k.maxY<428,JSON.stringify(k));
   if(process.env.SHOTS)await page.screenshot({path:path.join(process.env.SHOTS,'outline-'+look+'-'+width+'.jpg'),fullPage:true,type:'jpeg',quality:86});
   assert.deepEqual(errors,[]);console.log(look,width,height,JSON.stringify(stats.map(s=>({r:s.row,f:s.form,size:s.size.map(n=>Math.round(n*100)/100)}))));
   await page.close()
  }
 }finally{await browser?.close();await new Promise(r=>server.close(r));fs.rmSync(dir,{recursive:true,force:true})}
})().catch(e=>{console.error(e);process.exitCode=1});
