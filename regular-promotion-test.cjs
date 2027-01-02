// Run from the promoted root after building: serve its parent on 8765,
// ROOT_URL=http://localhost:8765/Pirate-World/ CHROME=/path/to/chromium node regular-promotion-test.cjs
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const base=process.env.ROOT_URL||'http://localhost:8765/Pirate-World/';
const slots=['adventure','pirate','marine'],suffix=d=>d==='adventure'?'':'.'+d;
const key=(ns,d)=>ns+'.play'+suffix(d)+'.v1';
const ready=p=>p.waitForFunction(()=>typeof Play!=='undefined'&&!!vista&&(Play.on||Play.roam),{},{timeout:90000,polling:100});
const go=async(p,url)=>{await p.goto(url,{timeout:90000});await ready(p)};
const test=async(b,look,width,height)=>{
 const c=await b.newContext({viewport:{width,height},hasTouch:true,isMobile:true});
 const p=await c.newPage();let errors=[],wrong=[],dialogs=0,accept=true;
 p.on('pageerror',e=>{errors.push(e.message);console.log('PAGE ERROR',e.message)});const rootRequests=r=>{if(new URL(r.url()).pathname.includes('/next/'))wrong.push(r.url())}; p.on('request',rootRequests);
 p.on('dialog',d=>{dialogs++;return accept?d.accept():d.dismiss()});
 await p.addInitScript(()=>window.requestAnimationFrame=()=>0);
 await p.goto(base,{timeout:90000});await p.waitForURL('**/title.html',{timeout:90000});
 assert.equal(await p.locator('.door').count(),3);
 assert.equal(await p.locator('a.test').count(),1);
 assert.equal(await p.locator('[href*="next/"]').count(),0);
 await p.evaluate(l=>localStorage.setItem('pirate-world.look',l),look);
 // Genuine new starts via the title links and captain fitting UI.
 for(const d of slots){
  await p.goto(base+'title.html?look='+look,{timeout:90000});
  await p.locator('[data-voyage='+d+']').click();await ready(p);
  assert.equal(await p.evaluate(()=>Play.door),d);
  assert.equal(await p.evaluate(()=>Play.save.name),'');
  await p.locator('#tailor[open] #seaName').fill('Root '+d);
  await p.locator('#tailor[open] .save').click();
  await p.waitForFunction(n=>Play.save.name===n,'Root '+d,{timeout:30000,polling:100});
  await p.evaluate(()=>{Play.keep();});
  assert.equal(await p.evaluate(k=>JSON.parse(localStorage.getItem(k)).name,key('pirate-world',d)),'Root '+d);
  await p.reload({timeout:90000});await ready(p);
  assert.equal(await p.evaluate(()=>Play.save.name),'Root '+d);
  assert.equal(await p.locator('#trial').count(),0);
  assert(!await p.evaluate(()=>document.title.includes('Trial')));
  console.log('  fresh / reload',d,look,width,height);
 }
 const before=await p.evaluate(()=>Object.fromEntries(Object.entries(localStorage).filter(([k])=>/^pirate-world\.(play|captain)(\.|$)/.test(k))));
 await p.goto(base+'title.html',{timeout:90000});await p.locator('a.test').click();await ready(p);
 assert(await p.evaluate(()=>Play.test&&Play.testing&&Play.save.name==='Tester'));
 await p.evaluate(()=>{Play.keep()});
 assert(await p.evaluate(()=>!!localStorage.getItem('pirate-world.play.test.v1')));
 assert.deepEqual(await p.evaluate(keys=>Object.fromEntries(keys.map(k=>[k,localStorage.getItem(k)])),Object.keys(before)),before);
 await p.reload({timeout:90000});await ready(p);assert(await p.evaluate(()=>Play.test));
 // Old root v2 coordinates: use an old open-ocean position, not a manufactured story.
 await p.evaluate(l=>{localStorage.clear();localStorage.setItem('pirate-world.v2',JSON.stringify({x:100,y:100}));localStorage.setItem('pirate-world.look',l)},look);
 await go(p,base);assert(await p.evaluate(()=>Play.roam&&!Play.on));
 const legacy=await p.evaluate(()=>({x:player.x,y:player.y,original:JSON.parse(localStorage.getItem('pirate-world.v2'))}));
 assert.equal(legacy.x,1100);assert.equal(legacy.y,1100);assert.deepEqual(legacy.original,{x:100,y:100});
 // Trial copy with fixture from real root play save, plus appearance; legacy untouched.
 await p.evaluate(({before})=>{localStorage.clear();for(const [k,v] of Object.entries(before))localStorage.setItem(k.replace('pirate-world.','pirate-next.'),v);localStorage.setItem('pirate-next.play.test.v1','{"v":1,"name":"Do not copy"}')},{before});
 const trialBefore=await p.evaluate(()=>Object.fromEntries(Object.entries(localStorage).filter(([k])=>k.startsWith('pirate-next.'))));
 await go(p,base);assert.equal(dialogs,1);
 for(const d of slots)assert.equal(await p.evaluate(k=>JSON.parse(localStorage.getItem(k)).name,key('pirate-world',d)),'Root '+d);
 assert.equal(await p.evaluate(()=>localStorage.getItem('pirate-world.play.test.v1')),null);
 for(const [k,v] of Object.entries(before).filter(([k])=>k.startsWith('pirate-world.captain')))assert.equal(await p.evaluate(k=>localStorage.getItem(k),k),v);
 await p.evaluate(()=>{Play.save.coins=321;Play.keep()});await p.reload({timeout:90000});await ready(p);assert.equal(dialogs,1);assert.equal(await p.evaluate(()=>Play.save.coins),321);
 assert.deepEqual(await p.evaluate(()=>Object.fromEntries(Object.entries(localStorage).filter(([k])=>k.startsWith('pirate-next.')))),trialBefore);
 // Existing root story makes transfer ineligible.
 await p.evaluate(()=>localStorage.removeItem('pirate-world.trial-copy-offered.v1'));await p.reload({timeout:90000});await ready(p);assert.equal(dialogs,1);
 // Decline once, no copy even on reloading title. Leave the active
 // story before cleaning fixture storage so its pagehide save cannot restore it.
 await p.goto(base+'title.html',{timeout:90000});
 await p.evaluate(()=>{for(const k of Object.keys(localStorage))if(k.startsWith('pirate-world.'))localStorage.removeItem(k)});accept=false;
 await p.goto(base,{timeout:90000});await p.waitForURL('**/title.html',{timeout:90000});assert.equal(dialogs,2);
 await p.reload({timeout:90000});assert.equal(dialogs,2);assert.equal(await p.evaluate(()=>localStorage.getItem('pirate-world.play.v1')),null);
 assert.deepEqual(errors,[]);assert.deepEqual(wrong,[]);
 // Deliberately open trial after root-only request assertion: same origin.
 p.off('request',rootRequests);
 const regBefore=await p.evaluate(()=>Object.fromEntries(Object.entries(localStorage).filter(([k])=>k.startsWith('pirate-world.'))));
 if(process.env.CHECK_TRIAL==='1'){await go(p,base+'next/?test&look='+look);assert(await p.evaluate(()=>Play.test));await p.evaluate(()=>Play.keep());assert.deepEqual(await p.evaluate(()=>Object.fromEntries(Object.entries(localStorage).filter(([k])=>k.startsWith('pirate-world.')))),regBefore);}
 console.log('PASS',look,width+'x'+height,'3 fresh starts/reloads, Test Island, v2 roam, accept/decline once, existing root and trial isolated; no root /next/ requests');
 await c.close();
};
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{
 const all=[['real',390,844],['painted',844,390],['real',844,390],['painted',390,844]]; const matrix=process.env.ROOT_MATRIX?process.env.ROOT_MATRIX.split(',').map(x=>all[Number(x)]):all; for(const [look,w,h] of matrix)await test(b,look,w,h)
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
