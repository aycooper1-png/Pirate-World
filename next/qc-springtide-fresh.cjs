// Fresh controller at Springtide's falls, on joined #243. No preceding synthetic pushes.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{for(const [look,w,h] of [['painted',844,390],['real',390,844]]){
 const p=await b.newPage({viewport:{width:w,height:h},hasTouch:true,isMobile:true}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())});
 await p.addInitScript(()=>{requestAnimationFrame=()=>0});
 await p.goto('http://localhost:8765/?test&look='+look,{waitUntil:'commit',timeout:120000});await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista,{},{polling:50,timeout:120000});
 const out=await p.evaluate(()=>{
  const P=Play,w=P.isle('Springtide');P.fade=m=>m();P.giveStray('bulwarkhand');P.ashore(w);P.safe=200;P.talking=P.panel=P.fading=false;
  P.put(w.x-26.35,w.y+1411.07);vista.landAt(player);let ct=20000;
  const F=()=>{ct+=1000/60;step(1/60,ct);P.tick(1/60,ct)};
  held.clear();stop();F();F();yaw=0;priorInput=null;
  const start=P.me(),samples=[];held.add('w');
  for(let i=0;i<120;i++){F();if(i===0||i===19||i===39||i===59||i===89||i===119){const q=P.me();samples.push({tick:i+1,d:Math.hypot(q.x-start.x,q.z-start.z),x:q.x-w.x,z:q.z-w.y,walking,vault:P.vault&&{...P.vault},jump:jumpTime,blocked:vista.blocked(q.x,q.z),wallStop:P.wallStop})}}
  held.clear();return {start:{x:start.x-w.x,z:start.z-w.y},samples};
 });
 console.log('FRESH',look,JSON.stringify(out));assert(out.samples.some(q=>q.vault),'route did not exercise auto-vault');assert(out.samples.at(-1).d>10&&!out.samples.at(-1).vault,'auto-vault did not complete and walk away within two seconds');assert.deepEqual(errors,[]);await p.close();
}}finally{await b.close();}})().catch(e=>{console.error(e);process.exit(1)});
