// Acceptance test for 022, written by the reviewer before the ship exists. next/ served on 8765, CHROME set.
// It only needs this much from the game, name the rest as you like:
//   Play.ship.x .y        where the hull is                Play.ship.aboard      true while the captain is on deck
//   Play.ship.gangway     {x,y} on land, where you stand to climb aboard
//   Play.near.label       /aboard/i beside the ship on foot, /anchor/i when she can be left; Play.act() presses it
const {chromium}=require('playwright');
(async()=>{
const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
let bad=0;const say=(ok,name,info='')=>{if(!ok)bad++;console.log((ok?'ok   ':'FAIL ')+name+(info!==''?' · '+info:''))};
const errors=[];
const page=async(save,q='')=>{const c=await b.newContext({viewport:{width:844,height:390},hasTouch:true,isMobile:true}),p=await c.newPage();p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(s=>{window.requestAnimationFrame=()=>0;if(s&&!localStorage.getItem('pirate-next.play.v1'))localStorage.setItem('pirate-next.play.v1',JSON.stringify(s))},save);
 await p.goto('http://localhost:8765/?look=painted'+q);await p.waitForFunction(()=>typeof Play!=='undefined');await tools(p);return p};
const tools=p=>p.evaluate(()=>{
 window.T0=2e4;Play.fade=m=>m();
 // Run the game by hand. Watches for blinks: no single tick may move the captain further than a running stride.
 window.go=(sec,push,watch)=>{let max=0;for(let i=0;i<sec*30;i++){Play.talking=Play.panel=false;if(Play.foes)Play.foes=[];Play.safe=9;
   if(push){yaw=push.yaw??yaw;priorInput=null;dx=push.x||0;dy=push.y??-1}else dx=dy=0;const a={...player};step(1/30,T0+=33.4);if(Play.on)Play.tick(1/30,T0);max=Math.max(max,Math.hypot(player.x-a.x,player.y-a.y));if(watch?.())break}dx=dy=0;return max};
 window.to=(x,y,near=6,sec=60)=>{for(let i=0;i<sec*30;i++){if(Math.hypot(player.x-x,player.y-y)<near)return true;go(1/30,{yaw:Math.atan2(x-player.x,-(y-player.y))+(Play.rule?.flip&&islandAt(player.x,player.y)?Math.PI:0)})}return false};
 window.press=r=>{go(.1);if(Play.near&&r.test(Play.near.label)){Play.act();return true}return false};
});
const fresh=o=>({v:1,name:'Rin',coins:20,hp:5,hull:6,reached:{Petalwind:1},last:'Petalwind',...o});
{const p=await page(fresh());
 if(!await p.evaluate(()=>!!Play.ship)){console.log('FAIL Play.ship is not there yet');await b.close();process.exit(1)}
 const m=await p.evaluate(()=>{go(1);const s=Play.ship,g=s.gangway;return {sea:!islandAt(s.x,s.y),land:islandAt(g.x,g.y)?.name,free:!vista.blocked(g.x,g.y),far:Math.hypot(player.x-g.x,player.y-g.y),aboard:s.aboard}});
 say(m.sea&&m.land==='Petalwind'&&m.free&&!m.aboard&&m.far<420,'She waits at the shore of Petalwind',JSON.stringify(m));
 const w=await p.evaluate(()=>{const s={...player};let wet=0;for(let k=0;k<8;k++){player.x=s.x;player.y=s.y;let w=0;go(14,{yaw:k*Math.PI/4},()=>w=!islandAt(player.x,player.y)&&!Play.vault);if(w)wet++}player.x=s.x;player.y=s.y;go(.2);return wet});say(w===0,'Nobody walks into the sea and becomes a boat',w+' of 8 directions');
 const a=await p.evaluate(()=>{const g=Play.ship.gangway,there=to(g.x,g.y);const y=()=>({yaw:Math.atan2(Play.ship.x-player.x,-(Play.ship.y-player.y))});const max=go(5,y(),()=>Play.ship.aboard);let k=0;while(!/wheel/i.test(Play.near?.label||'')&&k++<90)go(1/30,y());const pressed=press(/wheel/i);return {there,pressed,max,aboard:Play.ship.aboard}});
 say(a.there&&a.pressed&&a.aboard&&a.max<4,'Walk aboard (045), and take the wheel: a movement, not a blink',JSON.stringify(a));
 const h=await p.evaluate(()=>{const away=Math.atan2(Play.ship.x-Play.isle('Petalwind').x,-(Play.ship.y-Play.isle('Petalwind').y));const v=[];let q={...player};const sp=()=>{const d=Math.hypot(player.x-q.x,player.y-q.y)*5;q={...player};return Math.round(d)};
  for(let i=0;i<30;i++){go(.2,{yaw:away});v.push(sp())}const top=Math.max(...v);const c=[away-Math.PI/2];for(let i=0;i<15;i++){const o={...player};go(.2,{yaw:away+Math.PI/2});c.push(Math.atan2(player.y-o.y,player.x-o.x))}
  let turn=0;for(let i=1;i<c.length;i++)turn=Math.max(turn,Math.abs(Math.atan2(Math.sin(c[i]-c[i-1]),Math.cos(c[i]-c[i-1]))));sp();const r=[];for(let i=0;i<40;i++){go(.2);r.push(sp())}return {start:v[0],top,turn:+turn.toFixed(2),after:r[1],end:r.at(-1)}});
 say(h.start<h.top*.6&&h.top>80,'She gathers way',h.start+' to '+h.top);say(h.turn<.9,'She turns in a curve',h.turn+' rad in 0.2 s');say(h.after>h.top*.15&&h.end<6,'She runs on, then lies still',h.after+' then '+h.end);
 await p.evaluate(()=>Play.keep());await p.reload();await p.waitForFunction(()=>Play.on);await tools(p);const r=await p.evaluate(()=>{go(.5);return [Play.ship.aboard,!islandAt(player.x,player.y)]});say(r[0]&&r[1],'Closed at sea, opened at sea, at the wheel',r.join());
 const l=await p.evaluate(()=>{const w=worlds.filter(w=>w.culture&&w.name!=='Petalwind').sort((a,b)=>Math.hypot(a.x-player.x,a.y-player.y)-Math.hypot(b.x-player.x,b.y-player.y))[0],t=T0;let ok=false;for(let i=0;i<240*5&&!ok;i++){go(.2,{yaw:Math.atan2(w.x-player.x,-(landing(w)-player.y))});ok=/anchor/i.test(Play.near?.label||'')}const pressed=press(/anchor/i),wait=go(3),down={yaw:Math.atan2(Play.ship.gangway.x-player.x,-(Play.ship.gangway.y-player.y))},max=Math.max(wait,go(9,down,()=>!Play.ship.aboard&&!Play.ship.trip));go(.5);return {to:w.name,sec:Math.round((T0-t)/1000),pressed,max,on:islandAt(player.x,player.y)?.name,aboard:Play.ship.aboard,back:Math.hypot(player.x-Play.ship.gangway.x,player.y-Play.ship.gangway.y)}});
 say(l.pressed&&l.on===l.to&&!l.aboard&&l.max<4&&l.back<60,'Sail to a second island, drop anchor, climb down',JSON.stringify(l));await p.context().close()}
// Never stranded: every island, after coming ashore any way at all.
{const p=await page(fresh());const r=await p.evaluate(()=>{const out=[];for(const w of worlds.filter(w=>w.culture)){Play.save.reached[w.name]=1;Play.ashore(w);go(.3);const s=Play.ship,g=s.gangway;let why='';if(s.aboard)why='aboard';else if(islandAt(s.x,s.y))why='hull on land';else if(islandAt(g.x,g.y)!==w)why='gangway not on the island';else if(vista.blocked(g.x,g.y))why='gangway blocked';else if(!to(g.x,g.y,8,90))why='cannot walk there, '+Math.round(Math.hypot(player.x-g.x,player.y-g.y))+' away';else{const sgn=()=>Play.rule?.flip&&!Play.ship.trip?Math.PI:0,wy=Math.atan2(s.x-g.x,-(s.y-g.y));to(g.x,g.y,4);if(!s.trip)go(4,{yaw:wy+sgn()},()=>s.trip||s.aboard);if(!s.trip&&!s.aboard)why='no way up the plank';else s.trip=null}if(why)out.push(w.name+': '+why)}return out});
 say(!r.length,'On all islands she can be reached',r.length?r.length+': '+r.slice(0,12).join('; '):'');
 // Rivers: every place a tale needs must be reachable on foot from the ship. Play.wade(x,y) may say where shallow inland water can be crossed.
 const cut=await p.evaluate(()=>{const out=[];for(const w of worlds.filter(w=>w.culture)){Play.save.reached[w.name]=1;Play.ashore(w);go(.1);const g=Play.ship.gangway,c=20,key=(i,j)=>i+','+j,at=(x,y)=>[Math.round((x-w.x)/c),Math.round((y-w.y)/c)],dry=(x,y)=>islandAt(x,y)===w||!!Play.wade?.(x,y);
  const seen=new Set(),q=[at(g.x,g.y)];seen.add(key(...q[0]));for(let n=0;n<q.length;n++){const [i,j]=q[n];for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){const k=key(i+a,j+b);if(!seen.has(k)&&dry(w.x+(i+a)*c,w.y+(j+b)*c)){seen.add(k);q.push([i+a,j+b])}}}
  const has=(x,y)=>{const [i,j]=at(x,y);for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)if(seen.has(key(i+a,j+b)))return true;return false};
  const T=JSON.stringify(Play.tales[w.name]||{}),names=new Set([...T.matchAll(/"(?:at|from|to)":"([a-z]+\d*)/g)].map(m=>m[1]));for(const m of T.matchAll(/"(?:near|to)":\[([^\]]*)\]/g))for(const k of m[1].matchAll(/"([a-z]+\d*)/g))names.add(k[1]);
  const miss=[];for(const n of names){if(/^sea|^[a-e]$|^end$|^here$/.test(n))continue;let q;try{q=Play.at(n,w)}catch{continue}if(q&&isFinite(q.x)&&islandAt(q.x,q.z)===w&&!has(q.x,q.z))miss.push(n)}
  if(miss.length)out.push(w.name+' ('+miss.join(' ')+')')}return out});
 say(!cut.length,'No river cuts a tale off',cut.length?cut.length+': '+cut.join(', '):'');
 const f=await p.evaluate(()=>{Play.ashore(Play.isle('Petalwind'));go(.3);Play.save.hp=1;Play.safe=0;Play.hurt(9,'x',{air:1});go(.5);const s=Play.ship;return {aboard:s.aboard,d:Math.hypot(player.x-s.gangway.x,player.y-s.gangway.y)}});say(!f.aboard&&f.d<420,'After washing ashore she is there',JSON.stringify(f));await p.context().close()}
{const w={x:0,y:0};const p=await page(fresh({pos:null}));const at=await p.evaluate(()=>{const s=Play.isle('Petalwind');return {x:s.x,y:s.y+s.h*2.2}});await p.context().close();const q=await page(fresh({pos:at}));const r=await q.evaluate(()=>{go(.5);return [Play.ship.aboard,!islandAt(player.x,player.y)]});say(r[0]&&r[1],'An old save made at sea opens at the wheel',r.join());await q.context().close()}
{const p=await page(null,'&roam');const r=await p.evaluate(()=>{go(.5);const s=Play.ship;return !!s&&isFinite(s.x)&&!!s.gangway});say(r,'Free roam has her too');await p.context().close()}
for(const e of new Set(errors))say(false,'page error',e);
console.log(bad?bad+' to do':'The ship is accepted');await b.close();process.exit(bad?1:0)
})().catch(e=>{console.log('FAIL',e.message.split('\n')[0]);process.exit(1)});
