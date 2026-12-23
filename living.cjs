// Run from this checkout. Serve its parent directory locally on port 8721
// with the original release in v16 and the reviewed version in pirate.
const {chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:1080,height:660}});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  await p.addInitScript(()=>{window.requestAnimationFrame=fn=>window.draw=fn;Math.random=(()=>{let n=398;return ()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296)})()});
  for(const [key,island,site] of [['hero','Glass Harbor','lane'],['spring','Petalwind',''],["unicorn","Petalwind","legend"],['forest','Green Cathedral',''],['local','Petalwind','people'],['folk','Brasshorn','people']]){
   if(process.argv[2]&&process.argv[2]!==key)continue;
   for(const path of ['v16','pirate']){
    await p.goto('http://127.0.0.1:8721/'+path+'/?island='+encodeURIComponent(island)+'&site='+site);
    await p.evaluate(key=>{
     if(!vista)throw Error('WebGL unavailable');
     if(key==='hero'){player.x+=5;yaw=Math.PI+.24;zoom=2;pitch=.51}
     if(key==='local'){player.x-=23;player.y-=39;yaw=-.34;pitch=.71}
     draw(1180)
    },key);
    await p.locator('#vista').screenshot({path:'living/'+key+'-'+path+'.jpg',quality:89});
    if(errors.length)throw Error(errors.join('\n'));
    console.log(path,key)
   }
  }
 }finally{await browser.close()}
})()
