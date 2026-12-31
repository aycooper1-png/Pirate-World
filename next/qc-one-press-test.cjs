// 109 · One press is enough. Something is pressed once, at any moment of a cut, a heavy cut, a roll or a jump: does it happen, and how long after the press?
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});let bad=0;
const p=await b.newPage({viewport:{width:320,height:160},hasTouch:true,isMobile:true});p.on('pageerror',e=>{bad++;console.log('FAIL page error',e.message)});await p.addInitScript(()=>{window.requestAnimationFrame=()=>0});await p.goto('http://localhost:8765/?test&look=painted',{waitUntil:"commit",timeout:90000});await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista,{},{timeout:120000,polling:50});
const r=await p.evaluate(()=>{const P=Play;let ct=2e4;P.fade=m=>m();$('tip').hidden=true;const F=n=>{for(let i=0;i<n;i++){ct+=16.7;step(1/60,ct);P.tick(1/60,ct)}};P.giveStray(null);const w=P.isle('Test Island'),s=w.sites.find(s=>s.kind==='castle'),X=w.x+s.x,Z=w.y+s.z+30;
 const strike=()=>{P.cutlassPress();F(1);P.cutlassRelease()},heavy=()=>{P.cutlassPress();F(26);P.cutlassRelease()},roll=()=>P.requestMotion('roll'),leap=()=>jump();
 const start={cut:[strike,()=>P.cutlassActive()],'heavy cut':[heavy,()=>P.cutlassActive()],roll:[roll,()=>!!P.dodge],jump:[leap,()=>jumpTime>0]};
 const then={roll:[roll,()=>!!P.dodge],jump:[leap,()=>jumpTime>0],Strike:[strike,()=>P.cutlassActive()],guard:[()=>P.cutlassGuardDown(3),()=>P.cutlassGuard()]};const out=[];
 for(const [a,[go,on]] of Object.entries(start))for(const [k,[press,done]] of Object.entries(then)){if(a===k||a==='cut'&&k==='Strike'||a==='heavy cut'&&k==='Strike')continue;const row=[];
  for(const ms of [30,80,130,180,250,320,400]){P.foes=[];P.shots=[];P.cutlassGuardUp?.(3);P.cutlassCancel();P.cutlassGuardUp?.(3);P.rollCancel?.();P.clearMotionRequest();jumpTime=0;P.put(X,Z);F(45);P.cutlassBalance=100;P.wait=0;P.rollRest=0;P.safe=20;go();F(1);if(!on()){row.push([ms,'not started']);continue}F(Math.round(ms/16.7)-1);if(!on()){row.push([ms,'over']);continue}
   press();let t=null;for(let i=0;i<72;i++){if(done()){t=Math.round(i*16.7);break}F(1)}row.push([ms,t===null?'LOST':t])}
  out.push([a+' → '+k,row])}
 return out});
for(const [n,row] of r){const lost=row.filter(q=>q[1]==='LOST').length;if(lost)bad++;console.log((lost?'FAIL ':'ok   ')+n.padEnd(20)+row.map(q=>q.join(':')).join('  '))}
await b.close();console.log(bad?bad+' to do':'One press is enough');process.exit(bad?1:0)})().catch(e=>{console.log('FAIL',e.message.split('\n').slice(0,4).join(' '));process.exit(1)});
