// A held guard in the very first picture after loading must draw (GPT's find: the shimmer asked for the body before there was one).
const {chromium}=require('playwright-core'),assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
for(const look of ['painted','real']){const p=await b.newPage({viewport:{width:844,height:390},hasTouch:true,isMobile:true}),errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error'&&/TypeError|shader/i.test(m.text()))errors.push(m.text())});
 await p.addInitScript(()=>{window.requestAnimationFrame=()=>0});await p.goto((process.env.PW_URL||'http://127.0.0.1:8765/')+'?test&look='+look,{timeout:90000});await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista,{},{polling:100,timeout:90000});
 const r=await p.evaluate(()=>{const P=Play;P.fade=m=>m();P.testing.take(null);P.ui.close();P.panel=P.talking=false;document.querySelectorAll('dialog[open]').forEach(d=>d.close());const b=P.isle('Test Island'),c=b.sites.find(s=>s.kind==='castle'),s={x:b.x+c.x,z:b.y+c.z};P.ship.aboard=false;P.put(s.x,s.z);P.clearFoes();P.spawn('duelist',s.x,s.z+5,{hp:40,born:1});
  P.cutlassGuardDown();let ct=5000;for(let i=0;i<8;i++){ct+=33;step(.033,ct);P.tick(.033,ct)}const on=P.cutlassGuard();frame(ct+33);const first=!!vista;P.cutlassBlock(1,P.foes[0]);frame(ct+66);P.cutlassGuardUp();frame(ct+99);return {on,first,after:!!vista,state:P.cutlassGuardState()}});
 assert(r.on&&r.first&&r.after,JSON.stringify(r));assert.deepEqual(errors,[]);console.log(look,'ok');await p.close()}
await b.close();console.log('PASS guard first frame')})().catch(e=>{console.error(e);process.exit(1)});
