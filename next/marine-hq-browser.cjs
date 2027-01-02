// 171 · Walks the whole Marine headquarters in the real game, both phone layouts, without one button. SHOTS=dir takes pictures.
const {chromium}=require('playwright'),A=require('node:assert/strict'),fs=require('fs');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{
for(const [look,width,height] of [['painted',844,390],['real',390,844]].filter(f=>!process.env.LOOK||f[0]===process.env.LOOK)){
const p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true,deviceScaleFactor:process.env.SHOTS?2:1}),errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(/shader error/i.test(m.text()))errors.push(m.text().slice(0,200))});
await p.addInitScript(()=>{window.requestAnimationFrame=()=>0;localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Rin',coins:50,hp:5,hull:3,chapter:99}))});
await p.goto((process.env.PW_URL||'http://localhost:'+(process.env.PORT||8765)+'/')+'?voyage=adventure&look='+look,{waitUntil:'commit',timeout:90000});
await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&!!vista&&!!Play.ship.hqPass,{},{polling:50,timeout:120000});
await p.evaluate(()=>{const P=Play,L=pirateMarineHQ,b=worlds[L.HQ.island],H=L.HQ;document.querySelectorAll('dialog[open]').forEach(d=>d.close());P.panel=P.talking=false;$('tip').hidden=true;P.tale.leave();P.tale.land=()=>{};P.safe=1e9;for(const k of Object.keys(P.sea.events))P.sea.events[k]=()=>0;
 let t=20000;window.F=(n=1)=>{for(let i=0;i<n;i++)frame(t+=33.34)};window.at=(u,v)=>({x:b.x+H.x+u,y:b.y+H.shore+H.sign*v});window.me=()=>L.local(player.x,player.y,b);window.lev=()=>Play.ground(player.x,player.y);
 window.put=(u,v)=>{const q=at(u,v);P.sea.clear();P.put(q.x,q.y);vista.landAt(player);P.ship.sync();F(2)};
 window.look=(u,v,up=.12,z=1.2)=>{const q=at(u,v);yaw=Math.atan2(q.x-player.x,player.y-q.y);dir=yaw-Math.PI/2;pitch=up;zoom=z};
 window.walk=(u,v)=>{const q=at(u,v);for(let i=0;i<4000;i++){const dx=q.x-player.x,dz=q.y-player.y,d=Math.hypot(dx,dz);if(d<.3)break;const k=Math.min(.5,d)/d;Play.shove(dx*k,dz*k)}F(1);return {gap:+Math.hypot(q.x-player.x,q.y-player.y).toFixed(2),y:+lev().toFixed(2),near:Play.near?.label||null}}});
const shot=async n=>{if(!process.env.SHOTS)return;const d=await p.evaluate(()=>{F(3);return document.querySelector('canvas').toDataURL('image/jpeg',.86)});fs.writeFileSync(`${process.env.SHOTS}/hq-${look}-${n}.jpg`,Buffer.from(d.split(',')[1],'base64'))};
const R=await p.evaluate(()=>pirateMarineHQ.walkRoute),want=await p.evaluate(()=>pirateMarineHQ.walkRoute.map(r=>pirateMarineHQ.levelAt(r.u,r.v)));
await p.evaluate(r=>put(r.u,r.v),R[0]);const log=[];let i=0;
const views={'chart room':[90,-214,.10,1.1],'armoury':[124,-214,.06,1.1],'east front door':[100,-204,.02,1.2],'side door':[100,-204,.02,1.2],'quay':[0,-200,.06,1.3],'yard':[0,-200,-.02,1.3],'terrace':[0,-200,-.04,1.3],'nave':[0,-260,.05,1.1],'east terrace':[-100,-170,.08,1.3],'wall walk':[120,0,.2,1.5],'sea wall':[151,278,.12,1.3],'sea bastion':[0,-200,.1,1.4],'over the gate':[0,-200,.1,1.4]};
for(const r of R){const o=i?await p.evaluate(r=>walk(r.u,r.v),r):await p.evaluate(()=>({gap:0,y:lev()}));log.push([r.name,o.gap,o.y]);A(o.gap<.6,look+' stuck before '+r.name+' '+JSON.stringify([o,await p.evaluate(()=>me())]));A(Math.abs(o.y-want[i])<1.3,r.name+' height '+o.y+' wanted '+want[i]);
 const w=views[r.name];if(w&&process.env.SHOTS){await p.evaluate(w=>look(...w),w);await shot(String(i).padStart(2,'0')+'-'+r.name.replace(/ /g,'-'))}i++}
const edge=await p.evaluate(()=>{put(0,-150);walk(80,-140);const a=walk(80,-110);put(80,-110);const b=walk(80,-150);put(151,-150);const c=walk(120,-150);return {a:a.y,b:b.y,c:c.y,solid:vista.solid(at(100,-226).x,at(100,-226).y,.8),free:vista.free(at(0,-160).x,at(0,-160).y)}});
A(edge.a>20&&edge.b<9&&edge.c>30&&edge.solid&&edge.free,'levels stay apart '+JSON.stringify(edge));
const road=await p.evaluate(()=>{put(0,-300);const s=me().map(v=>+v.toFixed(1)),a=walk(0,-280);look(0,-200,.02,1.3);return {s,a}});A(road.a.gap<.6,'land road '+JSON.stringify(road));await shot('91-land-gate');const up=await p.evaluate(()=>walk(0,-200));A(up.gap<.6&&Math.abs(up.y-23)<.1,'land gate to hall '+JSON.stringify(up));
if(process.env.SHOTS){await p.evaluate(()=>{const q=at(60,440);P0=Play;Play.sea.clear();Play.put(q.x,q.y);Play.ship.sync();F(2);look(0,-60,.10,1.5)});await shot('90-from-the-sea');}
A.deepEqual(errors,[]);console.log('PASS',look,JSON.stringify(log),JSON.stringify(edge));await p.close()}
}finally{await b.close()}})().catch(e=>{console.error(String(e.stack||e).slice(0,1200));process.exit(1)});
