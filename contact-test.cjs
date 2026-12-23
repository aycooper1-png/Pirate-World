// Run under Node with CHROME set and this directory served on port 8765.
// --capture also refreshes the independent, on-demand atlas photographs.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
const capture=process.argv.includes('--capture');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:capture?{width:850,height:530}:{width:390,height:844},hasTouch:true});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  await p.addInitScript(()=>{window.requestAnimationFrame=fn=>window.draw=fn;let n=145;Math.random=()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296)});
  await p.goto('http://127.0.0.1:8765/');
  const entries=await p.evaluate(()=>{draw(1000);return playable.filter(b=>b.alien).map(b=>[b.id,b.alien,b.name])});
  assert.deepEqual(entries.map(e=>e[1]),['velshari','lumen','stone','myco','thal','skaari','arb','rem','choir','arch']);
  for(const [id,key,name] of entries){
   for(const [i,site] of ['people','heart','tech'].entries()){
    const result=await p.evaluate(([id,i])=>{
     $('chart').click();$('guide').click();
     const select=$('contact');select.value=id;select.dispatchEvent(new Event('change'));
     $('colony').querySelectorAll('button')[i].click();
     $('postcard').classList.remove('arrive');$('tip').hidden=true;
     draw(1700);
     if(!vista||atlas||book.open||!eyes)throw Error('Scene lost');
     if(i===2){
      if($('operate').hidden)throw Error('Missing technology control');
      $('operate').click();draw(4000)
     }
     return [islandAt(player.x,player.y).id,$('place').textContent,!!vista.action]
    },[id,i]);
    assert.deepEqual(result,[id,name,site==='tech']);
    if(capture)await p.locator('#vista').screenshot({path:'contact/'+key+'-'+site+'.jpg',quality:86});
    assert.deepEqual(errors,[])
   }
   console.log(name,'passed')
  }
  await p.goto('http://127.0.0.1:8765/contact/');
  for(const width of [390,1280]){
   await p.setViewportSize({width,height:844});
   const counts=await p.evaluate(async()=>{
    const urls=new Set(),shots=new Set();
    for(const x of document.querySelectorAll('nav button')){
     x.click();
     for(const y of document.querySelectorAll('#views button')){
      y.click();
      const choices=document.querySelector('#compare').hidden?[null]:document.querySelectorAll('#compare button');
      for(const edition of choices){
       edition?.click();
       const img=document.images[0];
       await img.decode();
       if(document.documentElement.scrollWidth>innerWidth)throw Error('Atlas overflow');
       urls.add(document.links[0].href);shots.add(img.src)
      }
     }
    }
    return [urls.size,shots.size]
   });
   assert.deepEqual(counts,[30,40]);assert.deepEqual(errors,[]);
   console.log('Atlas passed at',width)
  }
 }finally{await browser.close()}
})()
