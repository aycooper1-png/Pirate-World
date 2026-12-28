// lead and balance: they can be won, they can be lost, and nothing stays behind when they're broken off. SHOTS=folder. next/ served on 8765.
const {chromium}=require('playwright');
(async()=>{
const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
let bad=0;const say=(ok,n,i='')=>{if(!ok)bad++;console.log((ok?'ok   ':'FAIL ')+n+' · '+i)};
for(const look of (process.env.LOOKS||'painted,real').split(',')){const p=await b.newPage({viewport:process.env.TALL?{width:390,height:844}:{width:844,height:390},hasTouch:true,isMobile:true});p.on('pageerror',e=>say(false,'page error',e.message));
 await p.addInitScript(()=>{window.requestAnimationFrame=()=>0;localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Rin',coins:20,hp:5,hull:6}))});
 await p.goto('http://localhost:8765/?look='+look);await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on);say(new URL(p.url()).searchParams.get('look')===look,look+': this look runs');
 await p.evaluate(()=>{const P=Play;P.fade=m=>m();window.T0=2e4;
  window.TK=k=>{for(let q=0;q<k;q++){T0+=33.4;P.panel=false;P.safe=9;if(P.talking)P.ui.next(true);step(1/30,T0);P.tick(1/30,T0)}};
  window.SEE=()=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());$('tip').hidden=true;vista(T0,islandAt(player.x,player.y),yaw,pitch,false)};
  // Walk towards a place as a thumb would: the stick points there, the eye comes along by itself.
  window.WALK=(x,z,n=1,power=1)=>{for(let i=0;i<n;i++){const a=Math.atan2(x-player.x,-(z-player.y))-yaw;priorInput=null;dx=Math.sin(a)*power;dy=-Math.cos(a)*power;TK(1)}dx=dy=0};
  window.GO=(n,d)=>{const w=P.isle(n),i=P.tales[n].steps.findIndex(s=>s.do===d);P.tale.leave();P.save.tales[n]={i,flags:{arrived:1}};P.ashore(w);P.tale.land(w);TK(8);for(let k=0;k<60&&P.tale.current?.def?.do!==d;k++)TK(5);const s=P.tale.current.step;player.x=s.goal.x;player.y=s.goal.z;vista.landAt(player);TK(3);return s}});
 const shot=async n=>{if(process.env.SHOTS){await p.evaluate(()=>{for(let i=0;i<4;i++){TK(1);SEE()}});await p.screenshot({path:process.env.SHOTS+'/029-'+look+'-'+n+'.jpg',quality:88,timeout:90000})}};
 // Lead
 const a=await p.evaluate(()=>{const s=GO('Low Lantern','lead');const out={on:!!s.lead()};for(let i=0;i<160;i++)WALK(s.goal.x,s.goal.z,1,.6);out.same=Play.tale.current.step===s;out.seen=s.lead().fade;out.d=Math.round(Play.far(s.lead().x,s.lead().z));return out});
 say(a.on&&a.seen>.95&&a.d>20&&a.d<60,look+' Low Lantern: he comes after you',JSON.stringify(a));await shot('lead');
 const r=await p.evaluate(()=>{const s=Play.tale.current.step,y=yaw;let gone=0;yaw+=Math.PI;for(let i=0;i<45;i++){TK(1);if(i===8)window.F8=s.lead().fade;if(s.lead().fade===0)gone++}const still=Play.tale.current.step===s;yaw=y;TK(80);return {gone,still,back:s.lead().fade}});
 say(r.gone>10&&r.still&&r.back>.95,look+' Low Lantern: look round and he is gone, look ahead and he comes again',JSON.stringify(r));
 await p.evaluate(()=>{window.keepYaw=yaw;const s=Play.tale.current.step,h=s.lead();yaw+=Math.PI;TK(7)});await shot('look-back');await p.evaluate(()=>{yaw=keepYaw;TK(120)});
 const w=await p.evaluate(()=>{const P=Play,s=P.tale.current.step;let n=0;while(P.tale.current?.step===s&&n++<4500){if(s.lead()&&s.lead().fade===0)window.VAN=(window.VAN||0)+1;const g=s.goal;if(!window.WY||WY.g!==g.x)window.WY={g:g.x,l:P.way(P.land(),P.me(),{x:g.x,z:g.z})};const h=WY.l[0]||{x:g.x,z:g.z};if(WY.l.length>1&&P.far(h.x,h.z)<8)WY.l.shift();{const u=player.x,v=player.y;WALK(h.x,h.z,1,.7);if(Math.hypot(player.x-u,player.y-v)<.05&&(window.STK=(window.STK||0)+1)>20){window.STK=0;const a=Math.atan2(h.x-player.x,h.z-player.y)+1.35;WALK(player.x+Math.sin(a)*20,player.y+Math.cos(a)*20,22,.7)}}}return {secs:Math.round(n/30),next:P.tale.current?.def?.do||'strand',gone:window.VAN||0,where:[player.x-P.land().x|0,player.y-P.land().y|0],meter:$('meter').hidden}});
 say(w.secs<140&&w.meter,look+' Low Lantern: he gets home',JSON.stringify(w));
 // Balance
 const q=await p.evaluate(()=>{const s=GO('Little Pearl','balance'),out={};let n=0,most=0;out.start=!!s.axis()[0]||!!s.axis()[1];while(n++<900&&Math.abs(s.tilt())<.98)TK(1);out.alone=(n/30).toFixed(1);TK(5);return out});
 say(q.start&&+q.alone<25,look+' Little Pearl: if you do nothing, it goes over',JSON.stringify(q));
 const e=await p.evaluate(()=>{const P=Play,s=P.tale.current.step;let n=0,most=0,over=0;window.LEAN=()=>{const [ax,az,m,R]=s.axis(),t=s.tilt(),want=Math.max(-1,Math.min(1,-t*3.2));WALK(m.x+ax*want*R,m.z+az*want*R,1,Math.min(1,Math.abs(want-((player.x-m.x)*ax+(player.y-m.z)*az)/R)*3))};for(let i=0;i<150;i++)LEAN();return P.tilt!==0});await shot('balance');
 const f=await p.evaluate(()=>{const P=Play,s=P.tale.current.step;let n=0,most=0;while(P.tale.current?.step===s&&n++<4000){LEAN();most=Math.max(most,Math.abs(s.tilt()))}return {secs:Math.round(n/30),most:+most.toFixed(2),tilt:P.tilt,next:P.tale.current?.def?.do||'strand',isle:P.land()?.name}});
 say(f.secs<70&&f.tilt===0&&f.isle==='Little Pearl',look+' Little Pearl: level to the end',JSON.stringify(f));
 const x=await p.evaluate(()=>{const P=Play,s=GO('Little Pearl','balance');TK(60);P.tale.leave();const t=P.tilt;GO('Low Lantern','lead');TK(40);P.tale.leave();return {tilt:t,meter:$('meter').hidden}});
 say(x.tilt===0&&x.meter,look+': nothing stays behind',JSON.stringify(x));await p.close()}
await b.close();console.log(bad?bad+' to do':'Both moments hold');process.exit(bad?1:0)
})().catch(e=>{console.log('FAIL',e.message.split('\n')[0]);process.exit(1)});
