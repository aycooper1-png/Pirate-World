// Acceptance test for 023, written by the reviewer before the waves exist. next/ served on 8765, CHROME set.
// Needs: Play.sea.wave(x,z,t) → {h,sx,sz}, the height of the water and its slope, the same numbers the picture uses (t = Play.time).
//        Play.sea.events.storm() starts a storm, Play.sea.storm > 0 while it lasts.
const {chromium}=require('playwright');
(async()=>{
const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
let bad=0;const say=(ok,name,info='')=>{if(!ok)bad++;console.log((ok?'ok   ':'FAIL ')+name+(info!==''?' · '+info:''))};const errors=[];
const c=await b.newContext({viewport:{width:844,height:390}}),p=await c.newPage();p.on('pageerror',e=>errors.push(e.message));
await p.addInitScript(()=>{window.requestAnimationFrame=()=>0;localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Rin',coins:20,hp:5,hull:6}))});
await p.goto('http://localhost:8765/?look=painted');await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on);
if(!await p.evaluate(()=>typeof Play.sea.wave==='function')){console.log('FAIL Play.sea.wave is not there yet');await b.close();process.exit(1)}
const r=await p.evaluate(()=>{
 let now=2e4;Play.fade=m=>m();const home=Play.isle('Petalwind');
 // Only storms today: other meetings at sea bring rings of their own.
 for(const k of Object.keys(Play.sea.events))if(k!=='storm')Play.sea.events[k]=()=>0;
 const sea=()=>{Play.sea.clear();player.x=home.x;player.y=home.y+home.h*1.25+1400;if(Play.ship)Object.assign(Play.ship,{x:player.x,y:player.y,aboard:true});Play.save.hull=1e4;for(let i=0;i<10;i++)tick()};
 const tick=()=>{Play.talking=Play.panel=false;now+=33.4;step(1/30,now);Play.tick(1/30,now)};
 const W=(x,z)=>Play.sea.wave(x,z,Play.time);
 // One storm. steer(wave) gives the wanted heading, or null to do nothing.
 const storm=(steer)=>{sea();const h0=Play.save.hull;Play.sea.events.storm();let top=0,marks=0,t=0,jump=0,slope=0,last=null,seen=null,warn=9,len=0;
  for(;t<75*30&&(t<30||Play.sea.storm>0);t++){
   const w=W(player.x,player.y);top=Math.max(top,w.h);if(last!=null)jump=Math.max(jump,Math.abs(w.h-last));last=w.h;
   if(t%10===0){const e=.5,nx=(W(player.x+e,player.y).h-W(player.x-e,player.y).h)/(2*e),nz=(W(player.x,player.y+e).h-W(player.x,player.y-e).h)/(2*e);slope=Math.max(slope,Math.hypot(nx-w.sx,nz-w.sz))}
   // How long before it arrives does a great crest stand within sight?
   if(t%6===0){let far=0;for(let a=0;a<6.28;a+=.4)for(let d=40;d<420;d+=20)if(W(player.x+Math.cos(a)*d,player.y+Math.sin(a)*d).h>9)far=1;if(far&&seen==null)seen=t;if(!far)seen=null}
   if(w.h>9&&seen!=null)warn=Math.min(warn,(t-seen)/30);
   if(t%5===0){const l=[];for(const q of Play.parts)q.draw?.(l,now/1000);marks+=l.filter(o=>o.kind==='mark'||o.kind==='ring').length}
   const g=steer?.(w);if(g!=null){yaw=g+Math.PI/2;priorInput=null;dx=0;dy=-1}else dx=dy=0;tick()}
  dx=dy=0;return {top,marks,jump,slope,warn,len:t/30,loss:h0-Play.save.hull}};
 // The way uphill is where the wave comes from.
 let keep=0;const bow=w=>{if(Math.hypot(w.sx,w.sz)>.08&&w.h<9)keep=Math.atan2(w.sz,w.sx);return keep},beam=w=>bow(w)+Math.PI/2;
 sea();let calm=0;for(let i=0;i<90;i++){tick();calm=Math.max(calm,Math.abs(W(player.x,player.y).h))}
 const run=f=>Array.from({length:12},()=>storm(f)),avg=(l,k)=>l.reduce((s,o)=>s+o[k],0)/l.length,A=run(bow),B=run(beam),N=run(null);
 return {calm,top:Math.max(...N.map(o=>o.top)),low:Math.min(...N.map(o=>o.top)),marks:[...A,...B,...N].reduce((s,o)=>s+o.marks,0),jump:Math.max(...A.map(o=>o.jump)),slope:Math.max(...A.map(o=>o.slope)),warn:Math.min(...N.map(o=>o.warn)),len:avg(N,'len'),bow:avg(A,'loss'),beam:avg(B,'loss'),none:avg(N,'loss'),worst:Math.max(...A.map(o=>o.loss))}
});
const f=x=>+x.toFixed(2);
say(r.calm<3,'Fair weather stays fair',f(r.calm));say(r.low>14,'Every storm has a great wave, higher than the deck and half the mast',f(r.low)+' to '+f(r.top));
say(r.marks===0,'No rings on the water',r.marks);say(r.jump<2.5,'The water never jumps',f(r.jump)+' in a tick');say(r.slope<.15,'The slope belongs to the height',f(r.slope));
say(r.warn>=3,'A great wave is in sight for 3 seconds',f(r.warn));say(r.len>18&&r.len<50,'About half a minute',f(r.len)+' s');
say(r.bow<=1.2&&r.worst<5,'Bow first: she rides them',f(r.bow)+' planks, worst '+f(r.worst));say(r.beam>=r.bow+1.5,'Side on: it costs',f(r.beam));say(r.none>=1,'Doing nothing costs too',f(r.none));
for(const e of new Set(errors))say(false,'page error',e);
console.log(bad?bad+' to do':'The waves are accepted');await b.close();process.exit(bad?1:0)
})().catch(e=>{console.log('FAIL',e.message.split('\n')[0]);process.exit(1)});
