'use strict';
// Serve next/ on PORT (default 8765); CHROME is an actual Chromium executable.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const tests=process.env.ALL?[['painted',844,390],['painted',390,844],['real',844,390],['real',390,844]]:[['painted',844,390],['real',390,844]];
 let passed=0;
 try{for(const [look,width,height] of tests){
  const p=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.addInitScript(()=>{window.requestAnimationFrame=()=>0;if(!sessionStorage.go){sessionStorage.go=1;localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Rin',coins:31,hp:5,hull:6}))}});
  const open=async()=>{await p.goto('http://localhost:'+(process.env.PORT||8765)+'/?look='+look,{timeout:90000});await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on);await p.evaluate(()=>{const P=Play;P.fade=m=>m();window.ct=window.ct||2e4;window.F=n=>{for(let i=0;i<n;i++){P.talking=false;P.panel=false;frame(ct+=33.4)}};document.querySelectorAll('dialog[open]').forEach(d=>d.close());$('tip').hidden=true;$('say').hidden=true})};
  const shot=async n=>{if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/crown-'+look+'-'+width+'-'+n+'.jpg',quality:88,timeout:90000})};
  await open();
  const pickup=await p.evaluate(()=>{const P=Play,b=P.isle('Green Cathedral');P.tale.leave();P.ashore(b);F(3);const a=P.shore(b);
   for(let r=4;r<90;r+=3)for(let k=0;k<24;k++){const x=a.x+Math.sin(k*.262)*r,z=a.y+Math.cos(k*.262)*r;if(islandAt(x,z)!==b)continue;P.put(x,z);P.tick(.03,ct+=33);if(P.near?.label==='Take Crownback'){F(2);return {x,z}}}return null});
  assert(pickup,look+' pickup');await shot('pickup');
  const owner=await p.evaluate(()=>{Play.act();F(3);return Play.save.stray?.id});assert.equal(owner,'crownback');
  const area=await p.evaluate(()=>{const P=Play,b=P.isle('Green Cathedral'),a=P.me();for(let r=0;r<250;r+=7)for(let i=0;i<32;i++){const x=a.x+Math.sin(i*Math.PI/16)*r,z=a.z+Math.cos(i*Math.PI/16)*r;if(islandAt(x,z)!==b||!vista.strayFit(x,z,13.4))continue;let safe=true;for(let j=0;j<8;j++){const u=x+13.4*Math.cos(j*Math.PI/4),v=z+13.4*Math.sin(j*Math.PI/4);if(islandAt(u,v)!==b||Math.abs(P.ground(u,v)-P.ground(x,z))>5)safe=false}if(safe&&!P.bodies().some(([u,v,q])=>Math.hypot(u-x,v-z)<13.4+q)){P.put(x,z);F(2);return {x,z,r}}}return null});
  assert(area,look+' found safe open area near landing');
  // Down and up in one go: on a slow machine the wait between them became a hold.
  const tap=async()=>p.evaluate(()=>{for(const n of ['keydown','keyup'])dispatchEvent(new KeyboardEvent(n,{key:'k'}));F(2)});
  await tap();let state=await p.evaluate(()=>({form:Play.crownback.form,balance:Play.cutlassBalance}));assert.equal(state.form,1);await shot('hybrid');
  await tap();state=await p.evaluate(()=>({form:Play.crownback.form,balance:Play.cutlassBalance}));assert.equal(state.form,2);await shot('whole');
  const boxes=await p.evaluate(()=>[...document.querySelectorAll('button')].filter(e=>e.offsetParent&&e.getBoundingClientRect().width>30).map(e=>{const r=e.getBoundingClientRect();return [e.id||e.textContent.trim().slice(0,12),r.x,r.y,r.right,r.bottom]}));
  const over=[];for(let i=0;i<boxes.length;i++)for(let j=0;j<i;j++){const u=boxes[i],v=boxes[j];if(u[1]<v[3]-3&&v[1]<u[3]-3&&u[2]<v[4]-3&&v[2]<u[4]-3)over.push(u[0]+'/'+v[0])}
  assert(!over.length,'overlap '+over.join(','));
  await p.keyboard.down('k');await p.waitForTimeout(475);await p.keyboard.up('k');
  const roar=await p.evaluate(()=>{F(11);return {action:Play.crownback.action,phase:Play.crownback.phase}});assert.equal(roar.action,'roar');await shot('rear');
  const impact=await p.evaluate(()=>{F(23);return {impact:!!Play.crownback.impact,phase:Play.crownback.phase}});assert(impact.impact);await shot('impact');
  await p.evaluate(()=>{Play.keep()});await open();const saved=await p.evaluate(()=>({id:Play.save.stray?.id,form:Play.crownback.form}));assert.equal(saved.id,'crownback');assert.equal(saved.form,0);
  assert.deepEqual(errors,[]);console.log('PASS',look,width+'x'+height,'pickup, forms, roar, impact, buttons, reload',JSON.stringify(area));passed++;await p.close()
 }}finally{await browser.close()}console.log(passed+' actual-browser cases passed')
})().catch(e=>{console.error(e);process.exitCode=1});
