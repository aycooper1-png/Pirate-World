// Playwright visual review: both viewport rotations, dry and rainy town,
// before/after in Realistic; Painted must keep its existing look. Serve 8765.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
 for(const look of ['real','painted'])for(const viewport of [{width:844,height:390},{width:390,height:844}]){
  const p=await browser.newPage({viewport,hasTouch:true,isMobile:true,deviceScaleFactor:1});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  for(const island of ['Petalwind','Low Lantern'])for(const state of ['ao,bloom,shadows','ao,bloom,shadows,roughness,wetness']){
   const url='http://127.0.0.1:8765/?island='+encodeURIComponent(island)+'&site=people&look='+look+'&light=sunset&speed&effects='+state;
   await p.goto(url);await p.waitForFunction(()=>typeof vista!=='undefined'&&vista?.lightDiagnostic?.()?.count>=5,{},{timeout:90000});
   const d=await p.evaluate(()=>({stats:vista.lightDiagnostic(),gl:canvas.getContext('webgl2')?.drawingBufferWidth,weather:islandAt(player.x,player.y)?.weather}));
   const on=look==='real'&&state.includes('roughness');assert.deepEqual(d.stats.features,{ao:true,bloom:true,shadows:true,roughness:on,wetness:on,softao:false,steady:false,transmission:false});
   assert.ok(d.gl>0&&d.stats.triangles>0&&d.stats.calls>0);assert.equal(d.weather,island==='Low Lantern'?'rain':'bloom');assert.ok(d.stats.worst>=d.stats.median);
   const label=look+'-'+viewport.width+'-'+island.replaceAll(' ','-')+'-'+(!state.includes('roughness')?'before':'after');console.log(label,d);
   if(process.env.SHOTS){fs.mkdirSync(process.env.SHOTS,{recursive:true});await p.screenshot({path:process.env.SHOTS+'/039b-'+label+'.jpg',type:'jpeg',quality:78})}
  }
  assert.deepEqual(errors,[]);await p.close()
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

