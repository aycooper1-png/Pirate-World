// Serve next/ on 8765. Real phone-sized WebGL regression test, run with CHROME.
// This checks output/counters and toggles, not actual iPhone GPU performance.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
 for(const look of ['painted','real'])for(const viewport of [{width:844,height:390},{width:390,height:844}]){
  const p=await browser.newPage({viewport,hasTouch:true,isMobile:true,deviceScaleFactor:1});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  for(const [switches,expected] of [['',{ao:true,bloom:true,shadows:true,roughness:look==='real',wetness:look==='real',softao:look==='real',steady:true,transmission:true}],['&light=ao',{ao:true,bloom:false,shadows:false,roughness:false,wetness:false,softao:false,steady:false,transmission:false}],['&light=none',{ao:false,bloom:false,shadows:false,roughness:false,wetness:false,softao:false,steady:false,transmission:false}]]){
   await p.goto('http://127.0.0.1:8765/?island=Petalwind&look='+look+'&speed'+switches);
   await p.waitForFunction(()=>typeof vista!=='undefined'&&vista?.lightDiagnostic?.()?.count>=3,{},{timeout:60000});
   const d=await p.evaluate(()=>({stats:vista.lightDiagnostic(),gl:canvas.getContext('webgl2')?.drawingBufferWidth,display:getComputedStyle(document.getElementById('speed-meter')).display}));
   assert.deepEqual(d.stats.features,expected);assert.ok(d.gl>0&&d.stats.triangles>0&&d.stats.calls>0&&d.display==='block');assert.ok(d.stats.worst>=d.stats.median);
   const panel=await p.evaluate(()=>{const r=document.querySelector('#speed-meter').getBoundingClientRect(),h=document.querySelector('#heart')?.getBoundingClientRect();return {top:r.top,bottom:r.bottom,left:r.left,right:r.right,heartBottom:h?.bottom||0,overlaps:[...document.querySelectorAll('#roll,#jump,#hit,#pad,#operate')].filter(e=>e.getClientRects().length).some(e=>{const t=e.getBoundingClientRect();return r.left<t.right&&r.right>t.left&&r.top<t.bottom&&r.bottom>t.top})}});
   assert(!panel.overlaps,JSON.stringify(panel));
   console.log(look,viewport.width,switches||'baseline',d.stats);
   if(!switches){await p.click('#chart');assert.equal(await p.locator('#speed-meter').isVisible(),false);await p.selectOption('#quality','lite');await p.click('#chart');await p.waitForFunction(()=>vista.lightDiagnostic().mode==='lite');assert.deepEqual(await p.evaluate(()=>vista.lightDiagnostic().features),{ao:look==='painted',bloom:look==='painted',shadows:false,roughness:false,wetness:false,softao:false,steady:false,transmission:false});await p.click('#chart');await p.selectOption('#quality','balanced');await p.click('#chart')}
  }
  await p.goto('http://127.0.0.1:8765/?island=Petalwind&look='+look);assert.equal(await p.locator('#speed-meter').count(),0);
  assert.deepEqual(errors,[]);await p.close()
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

