// The captain faces where he walks, also after a voyage and while he strikes; a jump stays a jump. next/ served on 8765.
const {chromium}=require('playwright');
(async()=>{
const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
let bad=0;const say=(ok,n,i='')=>{if(!ok)bad++;console.log((ok?'ok   ':'FAIL ')+n+' · '+i)};
for(const look of ['painted','real']){const p=await b.newPage({viewport:process.env.TALL?{width:390,height:844}:{width:844,height:390},hasTouch:true,isMobile:true});p.on('pageerror',e=>say(false,'page error',e.message));
 await p.addInitScript(()=>{window.requestAnimationFrame=()=>0;localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Rin',coins:20,hp:5,hull:6}))});
 await p.goto('http://localhost:8765/?look='+look);await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on);
 say(new URL(p.url()).searchParams.get('look')===look&&await p.evaluate(()=>{const g=canvas.getContext('webgl2');return !!vista&&!canvas.hidden&&!!g&&!g.isContextLost()&&g.drawingBufferWidth>100}),look+': this look runs, in 3D');
 const r=await p.evaluate(()=>{const P=Play,out={turned:[],swing:[],jump:{}};P.fade=m=>m();P.tale.land=()=>{};let T=2e4;const w=P.isle('Petalwind');
  const go=(yw,push=1)=>{P.talking=P.panel=false;P.safe=9;yaw=yw;priorInput=null;dx=0;dy=push?-1:0;T+=33.4;step(1/30,T);P.tick(1/30,T);vista(T,islandAt(player.x,player.y),yaw,pitch,false)};
  const off=()=>{const q=vista.facing(),a=Math.atan2(q.x,q.z),want=Math.PI/2-dir;return Math.abs(P.turn(want,a))};
  P.ashore(w);const o={...player};
  for(let k=0;k<12;k++){const c=k*Math.PI/6;// at the wheel on every course, then ashore again
   P.ship.aboard=true;P.ship.course=dir=c;player.x=P.ship.x;player.y=P.ship.y;vista(T+=33,null,yaw,pitch,false);P.ship.aboard=false;player.x=o.x;player.y=o.y;
   for(const a of [0,1.5,3,4.5]){player.x=o.x;player.y=o.y;go(a);const e=off();if(e>.05)out.turned.push([k,a,+e.toFixed(2)])}}
  // Strike at somebody behind, and run on.
  player.x=o.x;player.y=o.y;let away=0;for(const a of [0,1.5,3,4.5]){player.x=o.x;player.y=o.y;go(a);P.foes=[];const f=P.spawn('boar',player.x-Math.cos(dir)*6,player.y-Math.sin(dir)*6);f.asleep=1;f.wake=0;P.wait=0;P.strike();let n=0;for(let i=0;i<12;i++){const x=player.x,y=player.y;go(a);if(off()>.6&&Math.hypot(player.x-x,player.y-y)>.35)n++}away=Math.max(away,n)}out.away=away;P.foes=[];
  const high=()=>{jumpTime=0;for(let i=0;i<4;i++)go(0,0);P.talking=P.panel=false;jump();let h=0,n=0;while(jumpTime>0&&n++<200){h=Math.max(h,jumpHeight());go(0,0)}return [+h.toFixed(1),+(n/30).toFixed(2)]};
  for(const n of ['Petalwind','Sweetwater','Thundercap','Petalwind']){const i=P.isle(n);P.ashore(i);for(let k=0;k<4;k++)go(0,0);P.setRule(P.tales[n].rule||null,n);out.jump[n+(out.jump[n]?' again':'')]=high()}
  P.ashore(P.isle('Sweetwater'));for(let k=0;k<4;k++)go(0,0);P.setRule(P.tales.Sweetwater.rule,'Sweetwater');P.save.worn=['gull'];out.jump['Sweetwater, Gull Knot']=high();
  return out});
 say(!r.turned.length,look+': faces where he walks after steering a ship',r.turned.length+' of 48 '+JSON.stringify(r.turned.slice(0,4)));
 say(r.away<=4,look+': a blow behind you: feet still while you look back, never running backwards',r.away+' of 12 steps');
 const hs=Object.values(r.jump).map(v=>v[0]);say(Math.max(...hs)<=7,look+': no jump over the roofs',JSON.stringify(r.jump));
 if(process.env.SHOTS){const shot=async(n,f)=>{await p.evaluate(f);await p.screenshot({path:process.env.SHOTS+'/035-'+look+'-'+(process.env.TALL?'tall':'wide')+'-'+n+'.jpg',quality:88,timeout:90000})};
  await p.evaluate(()=>{const P=Play;window.T1=9e6;window.G=(yw,push)=>{P.talking=P.panel=false;P.safe=9;yaw=yw;priorInput=null;dx=0;dy=push?-1:0;T1+=33.4;step(1/30,T1);P.tick(1/30,T1);document.querySelectorAll('dialog[open]').forEach(d=>d.close());$('tip').hidden=true;vista(T1,islandAt(player.x,player.y),yaw,pitch,false)};P.save.worn=[];P.foes=[]});
  await shot('gait-after-helm',()=>{const P=Play,w=P.isle('Petalwind');P.ashore(w);for(let i=0;i<5;i++)G(.6,0);const o={...player};P.ship.aboard=true;P.ship.course=dir=2.6;player.x=P.ship.x;player.y=P.ship.y;vista(T1+=33,null,yaw,pitch,false);P.ship.aboard=false;player.x=o.x;player.y=o.y;for(let i=0;i<14;i++)G(.6,1)});
  await shot('light-jump-peak',()=>{const P=Play,w=P.isle('Sweetwater');P.ashore(w);for(let i=0;i<5;i++)G(.6,0);P.setRule(P.tales.Sweetwater.rule,'Sweetwater');jumpTime=0;jump();for(let i=0;i<18;i++)G(.6,1)})}
 await p.close()}
await b.close();console.log(bad?bad+' to do':'Facing and jumping are right');process.exit(bad?1:0)
})().catch(e=>{console.log('FAIL',e.message.split('\n')[0]);process.exit(1)});
