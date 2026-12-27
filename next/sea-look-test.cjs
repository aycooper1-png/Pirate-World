// The sea and the ship: no shaking at any speed, boards that lie flat, a picture that gets sharp again. next/ served on 8765.
const {chromium}=require('playwright');
(async()=>{
const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
let bad=0;const say=(ok,n,i='')=>{if(!ok)bad++;console.log((ok?'ok   ':'FAIL ')+n+' · '+i)};
for(const look of (process.env.LOOKS||'painted,real').split(',')){const p=await b.newPage({viewport:{width:844,height:390},hasTouch:true,isMobile:true});p.on('pageerror',e=>say(false,'page error',e.message));p.on('console',m=>/shader error/i.test(m.text())&&say(false,'shader',m.text().slice(0,200)));
 await p.addInitScript(()=>{window.requestAnimationFrame=()=>0;localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Rin',coins:20,hp:5,hull:6}))});
 await p.goto('http://localhost:8765/?look='+look);await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on);say(new URL(p.url()).searchParams.get('look')===look,look+': this look runs');
 const r=await p.evaluate(()=>{const P=Play,out={bob:[]};let T=2e4;const F=(n,ms=16.7)=>{for(let i=0;i<n;i++){P.talking=P.panel=false;frame(T+=ms)}};P.fade=m=>m();P.tale.land=()=>{};const w=P.isle('Sweetwater');P.ashore(w);F(4);
  const g={...P.ship.gangway};out.tilt=0;for(let k=0;k<16;k++){const a=k*Math.PI/8;P.ship.x=g.x+Math.sin(a)*46;P.ship.y=g.y+Math.cos(a)*46;P.ship.course=Math.atan2(Math.cos(a),Math.sin(a));P.ship.gangway=g;vista(T,w,yaw,pitch,false);const u=vista.plankUp();out.tilt=Math.max(out.tilt,Math.abs(u.tilt),u.y<.7?1:0)}
  P.sea.clear();player.x=w.x;player.y=w.y+w.h*1.3+3500;P.ship.x=player.x;P.ship.y=player.y;P.ship.gangway=null;P.ship.aboard=true;P.ship.course=dir=1.2;yaw=dir+Math.PI/2;F(20);
  for(const speed of [0,202,1010]){const h=[];for(let i=0;i<240;i++){player.x+=Math.cos(1.2)*speed/60;player.y+=Math.sin(1.2)*speed/60;P.ship.x=player.x;P.ship.y=player.y;P.ship.speed=speed;T+=16.7;vista(T,null,yaw,pitch,false);if(i>40)h.push(vista.deckHeight())}let step=0,turns=0;for(let i=2;i<h.length;i++){step=Math.max(step,Math.abs(h[i]-h[i-1]));if((h[i]-h[i-1])*(h[i-1]-h[i-2])<0)turns++}out.bob.push([speed,+step.toFixed(3),+(turns/2/(h.length/60)).toFixed(1)])}
  // A slow spell, then a smooth one.
  const S=n=>{for(let i=0;i<n;i++)vista(T+=n>300?16.7:45,null,yaw,pitch,false)};const a=vista.sharpness()[1];S(80);const low=vista.sharpness()[0];S(1300);out.sharp=[a,low,vista.sharpness()[0]].map(v=>+v.toFixed(2));return out});
 say(r.tilt<.02,look+': the gangplank lies flat from sixteen sides',r.tilt.toFixed(3));
 say(r.bob.every(([,s])=>s<.05),look+': the ship rides the sea without shaking (speed, biggest step in one picture, bobs a second)',JSON.stringify(r.bob));
 say(r.sharp[1]<r.sharp[0]&&r.sharp[2]===r.sharp[0],look+': coarser when slow, sharp again when smooth',JSON.stringify(r.sharp));await p.close()}
await b.close();console.log(bad?bad+' to do':'The sea is calm');process.exit(bad?1:0)
})().catch(e=>{console.log('FAIL',e.message.split('\n')[0]);process.exit(1)});
