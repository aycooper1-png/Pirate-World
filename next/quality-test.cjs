// With the game served on 8765, exercise preset switches without resetting the voyage.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,deviceScaleFactor:2});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  await p.addInitScript(()=>window.requestAnimationFrame=fn=>window.draw=fn);
  await p.goto('http://127.0.0.1:8765/?island=Petalwind&site=people');
  const widths=[];
  for(const mode of ['balanced','lite','ultra','balanced','lite']){
   await p.click('#chart');
   await p.selectOption('#quality',mode);
   await p.click('#chart');
   widths.push(await p.evaluate(()=>{
    draw(1200);
    if(!vista||atlas)throw Error('Lost 3D scene');
    return canvas.width
   }))
  }
  console.log('Canvas widths',widths);
  assert.ok(widths[1]<widths[0]&&widths[2]>widths[0]&&widths[0]===widths[3]);
  await p.reload();
  assert.equal(await p.inputValue('#quality'),'lite');
  const names=await p.evaluate(()=>{
   draw(1234);
   const names=new Set();
   for(const b of playable){
    const s=townView(b),ring=b.name.endsWith(' Ring');
    if(islandAt(b.x+(ring?4:s.x),b.y+(ring?b.name==='Heron Ring'?-130:130:s.z+48))!==b)throw Error(b.name);
    names.add(vista.skySpecies(b))
   }
   return [...names]
  });
  assert.equal(names.length,6);
  await p.click('#chart');await p.click('#guide');await p.click('#spot');
  assert.ok(await p.evaluate(()=>{draw(1245);return !!vista&&eyes&&!atlas&&!book.open}));
  assert.deepEqual(errors,[]);console.log('Live presets, persistence and wildlife guide passed',names)
 }finally{await browser.close()}
})()
