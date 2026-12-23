// Serve this checkout on localhost:8765. Exercise all arrivals and sample
// the full walking and sailing circuits before enabling the guide links.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:390,height:844},hasTouch:true});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  await p.addInitScript(()=>window.requestAnimationFrame=fn=>window.draw=fn);
  await p.goto('http://127.0.0.1:8765/');
  const result=await p.evaluate(()=>{
   draw(performance.now());
   const {list,route,meet}=vista.visitors;
   if(list.filter(o=>o.trip).length!==8)throw Error('Missing sea routes');
   for(const o of list)for(let j=0;j<720;j++){
    const t=j*.5,p=route(o,t),q=meet(o,t);
    for(const [x,z] of [[p.x,p.z],[q.x,q.y]]){
     if(!Number.isFinite(x+z)||islandAt(x,z)?.id!==(p.sailing?undefined:p.id))throw Error(o.name+' on wrong surface')
    }
   }
   return [list.length,new Set(list.map(o=>o.name)).size,new Set(list.map(o=>o.id)).size]
  });
  assert.deepEqual(result,[25,25,25]);
  for(let i=1;i<=25;i++){
   const ok=await p.evaluate(i=>{
    $('chart').click();$('guide').click();
    const menu=$('guests'),o=vista.visitors.list[i-1];
    menu.selectedIndex=i;menu.dispatchEvent(new Event('change'));
    draw(performance.now());
    return !atlas&&!book.open&&eyes&&vista.visitor.startsWith(o.name)
   },i);
   assert.ok(ok,'Guide arrival '+i)
  }
  assert.deepEqual(errors,[]);
  console.log('24 wanderers and one ship, all routes and mobile guide arrivals passed')
 }finally{await browser.close()}
})()
