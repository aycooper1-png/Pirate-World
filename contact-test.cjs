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
 }finally{await browser.close()}
})()
