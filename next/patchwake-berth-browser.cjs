const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{
 for(const [look,width,height] of [['painted',844,390],['real',390,844]].filter(v=>!process.env.LOOK||v[0]===process.env.LOOK)){
 const p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true}),errors=[];p.on('pageerror',e=>{errors.push(e.message);console.error('PAGE ERROR',e.message)});
 await p.addInitScript(()=>{window.requestAnimationFrame=()=>0;if(!sessionStorage.patchwakeTest){sessionStorage.patchwakeTest=1;localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Rin',coins:50,hp:5,hull:3,chapter:99}))}});
 const init=async()=>{await p.goto('http://localhost:'+(process.env.PORT||8765)+'/?test&look='+look,{timeout:90000});await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&!!vista&&!!Play.fleet,{},{timeout:120000,polling:50});await p.evaluate(()=>{const P=Play;document.querySelectorAll('dialog[open]').forEach(d=>d.close());P.panel=P.talking=false;$('tip').hidden=true;P.tale.leave();P.tale.land=()=>{};for(const k of Object.keys(P.sea.events))P.sea.events[k]=()=>0;window.ct=20000;window.F=n=>{for(let i=0;i<n;i++){step(1/30,ct+=33.34);P.tick(1/30,ct)}frame(ct+=33.34)};
 window.walkTo=(x,z)=>{for(let i=0;i<220;i++){const m=P.me(),u=x-m.x,v=z-m.z,d=Math.hypot(u,v);if(d<.35)break;yaw=Math.atan2(u,-v);priorInput=null;dx=0;dy=-Math.min(.70,d*.8);step(1/30,ct+=33.34);P.tick(1/30,ct)}dy=0;F(1);return P.me()};
 window.placeSea=()=>{const w=P.isle('Petalwind');P.sea.clear();P.put(w.x,w.y+w.h*1.25+2200);dir=0;yaw=Math.PI/2;P.ship.sync();P.ship.course=0;P.ship.speed=0;P.ship.deck=null;P.helm.anchor=false;P.helm.sail=1;F(2)};
 window.routeTo=(x,z)=>{const P=Play,m=P.me(),step=.5,ix=q=>Math.round(q/step),start=[ix(m.x),ix(m.z)],goal=[ix(x),ix(z)],key=q=>q.join(','),seen=new Map([[key(start),null]]),queue=[start];let end=null;for(let i=0;i<queue.length;i++){const a=queue[i];if(Math.hypot((a[0]-goal[0])*step,(a[1]-goal[1])*step)<.4){end=a;break}for(const [u,v] of [[1,0],[-1,0],[0,1],[0,-1]]){const b=[a[0]+u,a[1]+v],k=key(b);if(!seen.has(k)&&!P.cave.solid(b[0]*step,b[1]*step)){seen.set(k,a);queue.push(b)}}}if(!end)throw Error('No deck route to '+x+','+z);let path=[];for(let a=end;a;a=seen.get(key(a)))path.push([a[0]*step,a[1]*step]);path.reverse();let i=0;const clear=(a,b)=>{const d=Math.hypot(a[0]-b[0],a[1]-b[1]),n=Math.ceil(d/.2);for(let j=0;j<=n;j++)if(P.cave.solid(a[0]+(b[0]-a[0])*j/Math.max(1,n),a[1]+(b[1]-a[1])*j/Math.max(1,n)))return false;return true};while(i<path.length-1){let j=i+1;while(j+1<path.length&&clear(path[i],path[j+1]))j++;walkTo(...path[j]);i=j}return walkTo(x,z)};
 window.match=(id)=>{const t=P.fleet.target,profile=pirateFleetLayout.vesselProfile(id);for(let i=0;i<240&&!P.fleet.target?.ready;i++){const m=P.me(),fore=(m.x-t.x)*Math.sin(t.angle)+(m.z-t.z)*Math.cos(t.angle);yaw=Math.atan2(Math.sin(t.angle),-Math.cos(t.angle));priorInput=null;dx=0;dy=-Math.max(.10,Math.min(.72,(profile.drift-fore*1.7)/202));step(1/30,ct+=33.34);P.tick(1/30,ct)}dy=0;F(1);return {ready:t.ready,label:P.near?.label,speed:P.ship.speed,delta:Math.hypot(player.x-t.x,player.y-t.z),q:pirateFleetLayout.alongside({x:player.x,z:player.y,course:P.ship.course,speed:P.ship.speed},t)}};
 })};
 const tap=async(sel)=>{const el=p.locator(sel),r=await el.boundingBox();assert(r,sel+' visible');await p.touchscreen.tap(r.x+r.width/2,r.y+r.height/2)};
 const act=async()=>{await tap('#act');await p.waitForTimeout(160);await p.evaluate(()=>F(1))};
 const shot=async n=>{if(!process.env.SHOTS)return;const fs=require('node:fs');fs.mkdirSync(process.env.SHOTS,{recursive:true});const c=await p.context().newCDPSession(p);const image=await c.send('Page.captureScreenshot',{format:'jpeg',quality:83,fromSurface:true});fs.writeFileSync(process.env.SHOTS+'/patchwake-berth-'+look+'-'+n+'.jpg',Buffer.from(image.data,'base64'));await c.detach()};
 await init();
 const id='patchwake';
 
 await shot('water');

 // At Test Island she lies at the dock: board her there, walk, and stand on the dock again.
 const q0=await p.evaluate(()=>{window.P=Play;P.fleet.target=null;const w=worlds.find(w=>w.name==='Test Island')||P.isle('Test Island');const q=w.port;P.ship.aboard=false;P.ship.deck=null;P.ship.trip=null;P.ship.moor=null;player.x=w.x+q.x+3;player.y=w.y+q.shore-6;P.ship.x=w.x+q.x+3;P.ship.y=w.y+q.shore+70;vista.landAt(player);for(let i=0;i<30;i++)F(1);return {land:P.land()?.name,ships:[w.x+q.x,w.y+q.shore]}});
 assert.equal(q0.land,'Test Island');
 await p.evaluate(()=>{yaw=.0;pitch=.5;for(let i=0;i<10;i++)F(1)});await shot('1-dock');
 await p.evaluate(()=>{yaw=Math.PI;pitch=.34;for(let i=0;i<10;i++)F(1)});await shot('2-dock');
 await p.evaluate(()=>{yaw=Math.PI/2;for(let i=0;i<10;i++)F(1)});await shot('3-dock');
 await p.evaluate(([x,z])=>{player.x=x+2;player.y=z-58;vista.landAt(player);yaw=0;pitch=.2;for(let i=0;i<12;i++)F(1)},q0.ships);await shot('5-signs');
 const near=await p.evaluate(([x,z])=>{player.x=x+2;player.y=z+67;vista.landAt(player);F(4);return {l:P.near?.label,at:[player.x-x,player.y-z],land:P.land()?.name}},q0.ships);assert.equal(near.l,'Board the Patchwake',JSON.stringify(near));
 await p.evaluate(()=>{yaw=Math.PI*.78;pitch=.3;for(let i=0;i<10;i++)F(1)});await shot('4-side');
 await p.evaluate(()=>P.near.fn());await p.waitForFunction(()=>!Play.fading&&Play.cave?.interior,{},{polling:100});await p.evaluate(()=>F(3));
 await p.evaluate(()=>{const c=P.cave;Object.assign(c,{x:11,z:13,level:'bridge'});F(2);yaw=-Math.PI/2;for(let i=0;i<60&&P.cave;i++){yaw=-Math.PI/2;dx=0;dy=-.9;step(1/30,ct+=33.34);P.tick(1/30,ct)}dx=dy=0});
 if(await p.evaluate(()=>!!Play.cave&&!Play.fading))await p.evaluate(()=>{P.fleet.active.boardedOnce=true;F(4)});
 await p.waitForFunction(()=>!Play.fading&&!Play.cave,{},{polling:100});
 const home=await p.evaluate(([x,z])=>{F(5);return {land:P.land()?.name,aboard:P.ship.aboard,at:[+(player.x-x).toFixed(1),+(player.y-z).toFixed(1)]}},q0.ships);
 assert(home.land==='Test Island'&&!home.aboard&&Math.abs(home.at[0]-2)<2&&Math.abs(home.at[1]-67)<2,JSON.stringify(home));
 assert.deepEqual(errors,[]);console.log('PASS',look,JSON.stringify(home));await p.close()
}}finally{await b.close()}})().catch(e=>{console.error(String(e.stack||e).slice(0,1200));process.exit(1)});
