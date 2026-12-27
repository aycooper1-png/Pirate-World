// Actual browser/touch layout checks. Serve next/ on localhost:8765.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox']});
try{for(const [width,height] of [[844,390],[390,844],[1280,720]]){
 const p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:width<1000});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
 await p.goto('http://localhost:8765/combat-choices.html');await p.waitForFunction(()=>document.querySelector('#hp').textContent==='5.0/5');
 assert.equal(await p.locator('#weapon option').count(),7);assert.equal(await p.locator('#style option').count(),12);
 await p.locator('#weapon').selectOption('greatblade');await p.locator('#style').selectOption('still');await p.locator('#count').selectOption('3');
 await p.locator('#guard').tap();assert.equal(await p.locator('#event').textContent(),'Roll');
 await p.waitForTimeout(500);await p.locator('#reset').click();
 let r=await p.locator('#strike').boundingBox();assert(r&&r.height>=44);await p.mouse.move(r.x+r.width/2,r.y+r.height/2);await p.mouse.down();await p.waitForTimeout(400);await p.mouse.up();
 await p.waitForTimeout(800);assert.notEqual(await p.locator('#event').textContent(),'Approach the opponent.');
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'horizontal overflow');
 if(process.env.SHOTS)await p.screenshot({path:'board/shots/028-sketch-'+width+'.png',fullPage:true});
 assert.deepEqual(errors,[]);console.log(width,height,'practice controls and layout passed');await p.close()
}}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
