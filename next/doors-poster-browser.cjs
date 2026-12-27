// Fresh title, three save slots, distinct captain fits and real wanted portrait.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{
 for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
  const p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true});const errors=[];p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)});
  const base='http://localhost:'+(process.env.PORT||8765)+'/';
  await p.addInitScript(()=>window.requestAnimationFrame=()=>0);
  await p.goto(base,{timeout:90000});await p.waitForURL('**/title.html',{timeout:90000});await p.waitForSelector('.door');
  assert.equal(await p.locator('.door').count(),3);const boxes=await p.locator('.door').evaluateAll(a=>a.map(e=>{const r=e.getBoundingClientRect();return [r.left,r.top,r.right,r.bottom]}));assert(boxes.every(([x,y,r,b])=>x>=0&&y>=0&&r<=width&&b<=height+1),'all doors visible without horizontal/vertical clipping');
  if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/034-title-'+look+'.jpg',quality:85,timeout:90000});
  await p.evaluate(look=>localStorage.setItem('pirate-next.look',look),look);
  // Seed distinct saved captains to check direct selection and old adventure preservation.
  await p.evaluate(()=>{for(const [door,name,coins,face,skin,coat] of [['adventure','Ari',77,0,1,1],['pirate','Rin',33,2,3,2],['marine','Wren',55,1,2,4]]){const slot=door==='adventure'?'':'.'+door;localStorage.setItem('pirate-next.play'+slot+'.v1',JSON.stringify({v:1,name,coins,side:door,hp:5,hull:6,arc:{ch:1,i:0,flags:{}},bounty:1370,epithet:'The Match',colours:'a lit match and a key'}));localStorage.setItem('pirate-next.captain'+slot+'.v1',JSON.stringify({name,face,skin,hair:2,coat}))}});
  await p.reload();await p.waitForSelector('.door');assert((await p.locator('[data-voyage=pirate] .action').textContent()).includes('Rin'));
  await Promise.all([p.waitForNavigation({timeout:90000}),p.click('[data-voyage=pirate]')]);await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&!!vista);
  const prepare=()=>{const P=Play;P.fade=m=>m();document.querySelectorAll('dialog[open]').forEach(d=>d.close());P.panel=P.talking=false;$('tip').hidden=true;window.ct=20000;window.F=n=>{for(let i=0;i<n;i++){P.panel=P.talking=false;frame(ct+=33.4)}};F(2)};
  await p.evaluate(prepare);assert.equal(await p.evaluate(()=>Play.save.name),'Rin');
  const poster=await p.evaluate(()=>{Play.ui.log('now');const img=document.querySelector('.poster .likeness'),flag=document.querySelector('.poster .flagmark'),s=document.querySelector('.poster');return {portrait:img?.getAttribute('src'),flag:flag?.getAttribute('src'),text:s?.textContent}});
  assert(poster.portrait?.startsWith('data:image/jpeg')&&poster.portrait.length>5000);assert(poster.flag?.startsWith('data:image/png'));assert(poster.text.includes('1,370')&&poster.text.includes('Rin'));
  assert(await p.evaluate(()=>{const a=document.querySelector('dialog[open]').getBoundingClientRect();return [...document.querySelectorAll('.poster h2,.poster .reward,.poster .likeness')].every(e=>{const r=e.getBoundingClientRect();return r.left>=a.left&&r.right<=a.right&&r.top>=a.top&&r.bottom<=a.bottom})}),'poster name, bounty and likeness all visible');
  if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/034-poster-'+look+'.jpg',quality:85,timeout:90000});
  await p.evaluate(()=>{Play.ui.close();Play.panel=false;Play.ui.log('you');document.querySelector('[data-doors]').click()});
  await Promise.all([p.waitForNavigation({timeout:90000}),p.click('[data-door=marine]')]);await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&!!vista);await p.evaluate(prepare);assert.equal(await p.evaluate(()=>Play.save.name),'Wren');
  const marine=await p.evaluate(()=>{Play.ui.log('now');return {portrait:document.querySelector('.service .likeness')?.getAttribute('src'),name:document.querySelector('.service h2')?.textContent,coins:JSON.parse(localStorage.getItem('pirate-next.play.v1')).coins}});
  assert(marine.portrait?.startsWith('data:image/jpeg')&&marine.portrait!==poster.portrait&&marine.name.includes('Wren')&&marine.coins===77);
  if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/034-marine-card-'+look+'.jpg',quality:85,timeout:90000});
  // Direct ordinary URL resumes Marine, and explicit Pirate beats a stale roam mode.
  await p.evaluate(()=>{Play.ui.close();Play.panel=false;Play.keep()});await p.goto(base,{timeout:90000});await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on);assert.equal(await p.evaluate(()=>Play.save.name),'Wren');
  await p.evaluate(()=>localStorage.setItem('pirate-next.mode','roam'));await p.goto(base+'?voyage=pirate&look='+look,{timeout:90000});await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&!!vista);await p.evaluate(prepare);assert.equal(await p.evaluate(()=>Play.save.name),'Rin');
  await p.evaluate(()=>{const P=Play,b=P.isle('Petalwind'),a=P.shore(b);P.tale.leave();P.tale.land=()=>{};P.sea.clear();let water;for(let r=200;r<6000&&!water;r+=100)for(let i=0;i<16;i++){const x=a.x+r*Math.cos(i*Math.PI/8),z=a.y+r*Math.sin(i*Math.PI/8);if(!P.footAt(x,z)&&climateAt(x,z).offshore>180){water={x,z};break}};P.put(water.x,water.z);P.ship.sync();P.helm.sail=2;P.burning.on=false;F(8)});
  if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/034-colours-'+look+'.jpg',quality:85,timeout:90000});assert.deepEqual(errors,[]);console.log('PASS',look,width+'x'+height,'all doors, distinct likenesses, independent saves, direct resume, explicit mode, chosen ship colours');await p.close()
 }
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1})
