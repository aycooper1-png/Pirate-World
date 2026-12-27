// A real race with the real wheel: half sail all the way loses or nearly, using the wind wins; nothing stays behind. next/ served on 8765.
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
let bad=0;const say=(ok,n,i='')=>{if(!ok)bad++;console.log((ok?'ok   ':'FAIL ')+n+' · '+i)};
const p=await b.newPage({viewport:{width:844,height:390},hasTouch:true,isMobile:true});p.on('pageerror',e=>say(false,'page error',e.message));
await p.addInitScript(()=>{window.requestAnimationFrame=()=>0;localStorage.setItem('pirate-next.play.pirate.v1',JSON.stringify({v:1,name:'Rin',side:'pirate',chapter:99,bounty:800,arc:{ch:4,i:2,flags:{}}}))});
await p.goto('http://localhost:8765/?voyage=pirate&look='+(process.env.LOOK||'painted'),{timeout:90000});await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on,{},{timeout:60000});
await p.evaluate(()=>{const P=Play;P.fade=m=>m();$('tip').hidden=true;window.ct=2e4;P.sea.events.storm=()=>0;for(const k of Object.keys(P.sea.events))P.sea.events[k]=()=>0;
 window.F=n=>{for(let i=0;i<n;i++){ct+=33.4;P.safe=9;if(P.talking){P.ui.next(true);continue}step(1/30,ct);P.tick(1/30,ct)}};
 window.RACE=(smart,sloppy=0)=>{const w=P.isle('Springtide');P.tale.leave();P.save.arc={ch:4,i:2,flags:{}};P.ashore(w);P.tale.land(w);F(3);const s=P.tale.current?.step;if(!s?.gates)return {none:P.tale.current?.def?.do};const g=s.gates;P.sea.clear();player.x=g[0].x;player.y=g[0].z+200;P.ship.x=player.x;P.ship.y=player.y;P.ship.aboard=true;P.ship.gangway=null;P.ship.speed=0;P.helm.sail=1;let n=0,near=0,out={};
  const wet=g.every(q=>!islandAt(q.x,q.z));
  while(n++<9000){const t=P.tale.current;if(!t?.step||t.step!==s){out.won=P.save.arc.i>2;break}const x=s.goal.x,z=s.goal.z,m=P.me(),a=Math.atan2(x-m.x,-(z-m.z))+sloppy*Math.sin(n*.05)-yaw;if(smart&&n%15===0){const rel=P.turn(P.helm.windAt(player.x,player.y,P.time),P.ship.course),drive=.53+.29*Math.cos(rel)+.59*Math.sin(rel)**2;P.helm.sail=drive>.4?2:1}priorInput=null;dx=Math.sin(a);dy=-Math.cos(a);F(1);dx=dy=0;if(P.land()){out.aground=[Math.round(player.x-w.x),Math.round(player.y-w.y)];}if(n===1500)out.mid=s.goal.count}
  out.secs=Math.round(n/30);out.gates=g.length;out.wet=wet;out.last=s.goal.count;return out}});
const slow=await p.evaluate(()=>RACE(false,.5)),mid=await p.evaluate(()=>RACE(false)),fast=await p.evaluate(()=>RACE(true));
say(mid.wet&&!mid.aground&&!fast.aground,'every gate lies in open water and the line between them too',JSON.stringify([mid.gates,mid.aground,fast.aground]));
say(slow.won===false,'zigzag at half sail: she wins',JSON.stringify(slow));say(fast.won===true,'with the wind: you win',JSON.stringify(fast));console.log('     half sail, straight',JSON.stringify(mid));
if(process.env.SHOTS){await p.evaluate(()=>{const P=Play,w=P.isle('Springtide');P.tale.leave();P.save.arc={ch:4,i:2,flags:{}};P.ashore(w);P.tale.land(w);F(3);const s=P.tale.current.step,g=s.gates;player.x=g[0].x;player.y=g[0].z;P.ship.aboard=true;P.ship.gangway=null;P.ship.x=player.x;P.ship.y=player.y;P.helm.sail=2;for(let i=0;i<420;i++){const m=P.me(),a=Math.atan2(s.goal.x-m.x,-(s.goal.z-m.z))-yaw;priorInput=null;dx=Math.sin(a);dy=-Math.cos(a);if(i>410)frame(ct+=33.4);else F(1);dx=dy=0}});await p.screenshot({path:process.env.SHOTS+'/034-regatta.jpg',quality:87,timeout:90000})}
await b.close();console.log(bad?bad+' to do':'A fair race');process.exit(bad?1:0)})().catch(e=>{console.log('FAIL',e.message.split('\n')[0]);process.exit(1)});
