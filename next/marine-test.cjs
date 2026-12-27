// The Marine's door from nothing: name, first words, service card, walking the first steps. SHOTS=folder. next/ served on 8765.
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
let bad=0;const say=(ok,n,i='')=>{if(!ok)bad++;console.log((ok?'ok   ':'FAIL ')+n+' · '+i)};
for(const [look,width,height] of [['painted',844,390],['real',390,844]]){const p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true});p.on('pageerror',e=>say(false,'page error',e.message));
 await p.addInitScript(()=>{window.requestAnimationFrame=()=>0});
 const shot=async n=>{if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/034m-'+look+'-'+n+'.jpg',quality:87,timeout:90000})};
 await p.goto('http://localhost:8765/?voyage=marine&look='+look,{timeout:90000});await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on,{},{timeout:60000});
 await p.evaluate(()=>{const P=Play;P.fade=m=>m();$('tip').hidden=true;window.ct=2e4;window.F=(n,see,talk)=>{for(let i=0;i<n;i++){ct+=33.4;P.safe=9;if(P.talking&&!talk){P.ui.next(true);continue}if(see)frame(ct);else{step(1/30,ct);P.tick(1/30,ct)}}};
  window.STEER=(x,z)=>{const a=Math.atan2(x-player.x,-(z-player.y))-yaw;priorInput=null;dx=Math.sin(a);dy=-Math.cos(a);F(1);dx=dy=0}});
 await p.waitForSelector('#seaName',{timeout:30000});await p.evaluate(()=>{F(5,0,1)});const under=await p.evaluate(()=>Play.talking);await p.fill('#seaName','Wren');await p.evaluate(()=>document.querySelector('#tailor .save').click());await p.waitForTimeout(400);
 const a=await p.evaluate(()=>{F(4,1,1);return {isle:Play.land()?.name,side:Play.save.side,name:Play.save.name,talk:document.querySelector('#say p').textContent.slice(0,40),shown:!$('say').hidden}});say(!under&&a.isle==='Moondrop'&&a.side==='marine'&&a.name==='Wren'&&a.shown,look+': the first day begins',JSON.stringify(a));await shot('first');
 const c=await p.evaluate(()=>{const P=Play;F(20);let n=0;while(n++<700&&P.near?.label!=='Talk to Ansel')STEER(P.goal.x,P.goal.z);F(2,1);return {near:P.near?.label,goal:P.goal?.text,secs:Math.round(n/30)}});say(c.near==='Talk to Ansel',look+': Ansel can be walked to',JSON.stringify(c));await shot('ansel');
 const d=await p.evaluate(()=>{const P=Play;P.regard(1,-1,'for the test');P.ui.log('now');return !!document.querySelector('.service')});say(d,look+': the service card is in the log');await shot('card');
 const e=await p.evaluate(()=>{const P=Play;P.ui.close();P.panel=false;P.keep();return [!!localStorage.getItem('pirate-next.play.marine.v1'),localStorage.getItem('pirate-next.play.v1')]});say(e[0]&&!e[1],look+': a save of its own');await p.close()}
await b.close();console.log(bad?bad+' to do':'The coat fits, nearly');process.exit(bad?1:0)})().catch(e=>{console.log('FAIL',e.message.split('\n')[0]);process.exit(1)});
