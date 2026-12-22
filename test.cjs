const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox']});
try{for(const [width,height] of [[1280,780],[390,844],[844,390]]){
const p=await browser.newPage({viewport:{width,height},hasTouch:true});
const errors=[];p.on('pageerror',e=>errors.push(e.message));await p.goto('http://127.0.0.1:8765/?flat=1');await p.waitForTimeout(180);
const snap=s=>p.screenshot({path:'/tmp/pw'+width+s+'.png'});await snap('');await p.click('#chart');await snap('c');await p.click('#chart');
console.log(width,errors,await p.locator('#place').innerText());
assert.deepEqual(errors,[]);assert.equal(await p.locator('#place').innerText(),'Coconut Cay');
let b=await p.locator('#pad').boundingBox();let x=b.x+b.width/2,y=b.y+b.height/2;
const client=await p.context().newCDPSession(p);
const touch=(type,yy)=>client.send('Input.dispatchTouchEvent',{type,touchPoints:yy?[{x,y:yy}]:[]});
await touch('touchStart',y);await touch('touchMove',y+70);
await p.waitForFunction(()=>document.querySelector('#place').textContent==='Open water',null,{timeout:6000});await touch('touchEnd');await snap('s');
await p.keyboard.down('ArrowUp');await p.waitForFunction(()=>document.querySelector('#place').textContent==='Coconut Cay',null,{timeout:5000});await p.keyboard.up('ArrowUp');
await p.click('#chart');const m=await p.evaluate(()=>{const {u,v}=marks[1];return [u,v]});await p.touchscreen.tap(...m);await p.waitForSelector('#target',{timeout:2000});assert.match(await p.locator('#target').innerText(),/Copperlight/);await p.click('#plus');await p.click('#minus');assert.deepEqual(errors,[]);await p.reload();await p.waitForFunction(()=>document.querySelector('#place').textContent==='Coconut Cay');
assert.ok(await p.evaluate(()=>player.y>1740));
if(width===1280)assert.equal(await p.evaluate(()=>worlds.filter(b=>{const t=paint(b);return t.img.width&&islandAt(b.x,b.y)===b}).length),57);
await p.click('nav a');await p.click('footer a');await p.waitForSelector('#pad');assert.deepEqual(errors,[]);await p.close()
}}finally{await browser.close()}})()
