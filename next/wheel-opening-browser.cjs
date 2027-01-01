// Staged fresh Pirate save; actual story dialog taps, tutorial HUD and timer.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{
 for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
  const p=await b.newPage({viewport:{width,height},isMobile:true,hasTouch:true}),errors=[];p.on('pageerror',e=>errors.push(e.message));await require('./nodraw.cjs')(p);
  await p.addInitScript(()=>{window.requestAnimationFrame=()=>0;localStorage.setItem('pirate-next.play.pirate.v1',JSON.stringify({v:1,name:'Rin',side:'pirate'}))});
  await p.goto((process.env.PW_URL||'http://localhost:8765/')+'?voyage=pirate&look='+look,{timeout:90000});await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on,{},{timeout:90000,polling:100});
  await p.evaluate(()=>{let ct=20e3;window.F=n=>{for(let i=0;i<n;i++){step(1/30,ct+=33.34);Play.tick(1/30,ct)}frame(ct+=33.34)};F(2)});
  await p.waitForFunction(()=>Play.talking&&Play.burning.on,{},{timeout:10000,polling:50});
  for(let i=0;i<8&&await p.evaluate(()=>Play.talking);i++){const r=await p.locator('#say p').boundingBox();assert(r);await p.touchscreen.tap(r.x+r.width/2,r.y+r.height/2);await p.waitForTimeout(150)}
  await p.evaluate(()=>F(1));await p.waitForFunction(()=>!Play.talking&&Play.burning.t>50&&Play.helmTouch.active(),{},{timeout:10000,polling:50});
  await p.waitForFunction(()=> $('note').classList.contains('on')&&$('note').textContent.includes('Drag the wheel'),{},{timeout:6000,polling:100});await p.waitForTimeout(350);
  const out=await p.evaluate(()=>({shown:!!Play.save.shown.helm,t:Play.burning.t,finds:Play.burning.list.length,got:Play.burning.got.size,note:$('note').textContent}));
  assert(!out.shown&&out.finds===3&&out.got===0&&out.t>50&&out.t<=52&&out.note.includes('Drag the wheel')&&out.note.includes('gold arrow')&&out.note.includes('Release'),JSON.stringify(out));assert.deepEqual(errors,[]);console.log('PASS',look,out);await p.close();
 }
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
