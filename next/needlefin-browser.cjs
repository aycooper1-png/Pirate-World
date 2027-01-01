const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{
 for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
 const p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true}),errors=[];p.on('pageerror',e=>{errors.push(e.message);console.error('PAGE ERROR',e.message)});
 await p.addInitScript(()=>{window.requestAnimationFrame=()=>0;if(!sessionStorage.fleetTest){sessionStorage.fleetTest=1;localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Rin',coins:50,hp:5,hull:3,chapter:99}))}});
 const init=async()=>{await p.goto('http://127.0.0.1:'+(process.env.PORT||8765)+'/?voyage=adventure&look='+look,{timeout:90000});await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&!!vista&&!!Play.fleet,{},{timeout:60000});await p.evaluate(()=>{const P=Play;document.querySelectorAll('dialog[open]').forEach(d=>d.close());P.panel=P.talking=false;$('tip').hidden=true;P.tale.leave();P.tale.land=()=>{};for(const k of Object.keys(P.sea.events))P.sea.events[k]=()=>0;window.ct=20000;window.F=n=>{for(let i=0;i<n;i++){step(1/30,ct+=33.34);P.tick(1/30,ct)}frame(ct+=33.34)};
 window.walkTo=(x,z)=>{for(let i=0;i<220;i++){const m=P.me(),u=x-m.x,v=z-m.z,d=Math.hypot(u,v);if(d<.35)break;yaw=Math.atan2(u,-v);priorInput=null;dx=0;dy=-Math.min(.70,d*.8);step(1/30,ct+=33.34);P.tick(1/30,ct)}dy=0;F(1);return P.me()};
 window.placeSea=()=>{const w=P.isle('Petalwind');P.sea.clear();P.put(w.x,w.y+w.h*1.25+2200);dir=0;yaw=Math.PI/2;P.ship.sync();P.ship.course=0;P.ship.speed=0;P.ship.deck=null;P.helm.anchor=false;P.helm.sail=1;F(2)};
 window.routeTo=(x,z)=>{const P=Play,m=P.me(),step=.5,ix=q=>Math.round(q/step),start=[ix(m.x),ix(m.z)],goal=[ix(x),ix(z)],key=q=>q.join(','),seen=new Map([[key(start),null]]),queue=[start];let end=null;for(let i=0;i<queue.length;i++){const a=queue[i];if(Math.hypot((a[0]-goal[0])*step,(a[1]-goal[1])*step)<.4){end=a;break}for(const [u,v] of [[1,0],[-1,0],[0,1],[0,-1]]){const b=[a[0]+u,a[1]+v],k=key(b);if(!seen.has(k)&&!P.cave.solid(b[0]*step,b[1]*step)){seen.set(k,a);queue.push(b)}}}if(!end)throw Error('No deck route to '+x+','+z);let path=[];for(let a=end;a;a=seen.get(key(a)))path.push([a[0]*step,a[1]*step]);path.reverse();let i=0;const clear=(a,b)=>{const d=Math.hypot(a[0]-b[0],a[1]-b[1]),n=Math.ceil(d/.2);for(let j=0;j<=n;j++)if(P.cave.solid(a[0]+(b[0]-a[0])*j/Math.max(1,n),a[1]+(b[1]-a[1])*j/Math.max(1,n)))return false;return true};while(i<path.length-1){let j=i+1;while(j+1<path.length&&clear(path[i],path[j+1]))j++;walkTo(...path[j]);i=j}return walkTo(x,z)};
 window.match=(id)=>{const t=P.fleet.target,profile=pirateFleetLayout.vesselProfile(id);for(let i=0;i<360&&!P.fleet.target?.ready;i++){
   const ux=Math.sin(t.angle),uz=Math.cos(t.angle),gap=(profile.clearance||16)+4;
   const tx=t.x+uz*gap,tz=t.z-ux*gap,m=P.me(),toX=tx-m.x,toZ=tz-m.z,d=Math.hypot(toX,toZ);
   const parallel=Math.PI/2-t.angle,aim=d>18?Math.atan2(toZ,toX):parallel;
   yaw=parallel-Math.PI/2;priorInput=null;dx=Math.cos(aim);dy=Math.sin(aim);
   step(1/30,ct+=33.34);P.tick(1/30,ct)
  }dx=dy=0;F(1);return {ready:t.ready,label:P.near?.label,speed:P.ship.speed,delta:Math.hypot(player.x-t.x,player.y-t.z),q:pirateFleetLayout.alongside({x:player.x,z:player.y,course:P.ship.course,speed:P.ship.speed},t)}};
 })};
 const tap=async(sel)=>{const el=p.locator(sel),r=await el.boundingBox();assert(r,sel+' visible');await p.touchscreen.tap(r.x+r.width/2,r.y+r.height/2)};
 const act=async()=>{await tap('#act');await p.waitForTimeout(160);await p.evaluate(()=>F(1))};
 const shot=async n=>{if(process.env.SHOTS){await p.waitForTimeout(1000);await p.screenshot({path:process.env.SHOTS+'/fleet-'+look+'-'+n+'.jpg',quality:85,timeout:90000})}};
 await init();

 const setup=await p.evaluate(()=>{const P=Play;placeSea();const m=P.me();const ok=P.fleet.launch('needlefin',m.x,m.z+22,Math.PI/2);F(4);return {ok,ready:P.fleet.target.ready,atSea:!P.land()}});
 assert(setup.ok&&setup.atSea&&!setup.ready,JSON.stringify(setup));await shot('needlefin-water');
 const fit=await p.evaluate(()=>match('needlefin'));assert(fit.ready&&fit.label==='Board the fishing boat',JSON.stringify(fit));
 await act();await p.waitForFunction(()=>!Play.fading&&Play.cave?.plan?.flag==='needlefin',{},{polling:100});await p.evaluate(()=>F(2));
 assert(await p.evaluate(()=>Play.cave.plan.boarding&&!!vista.stage.below.water));
 const data=await p.evaluate(()=>({len:Play.cave.plan.outline.bow-Play.cave.plan.outline.stern,rooms:Play.cave.plan.rooms}));assert.equal(data.len,20);
 const bow=data.rooms[3];await p.evaluate(e=>routeTo(e.x,e.z),bow);let m=await p.evaluate(()=>Play.me());assert(Math.hypot(m.x-bow.x,m.z-bow.z)<.7,JSON.stringify({m,bow}));await shot('needlefin-deck');
 const ds=await p.evaluate(()=>{Play.keep();return JSON.parse(localStorage.getItem('pirate-next.play.v1')).fleetVisit});assert.equal(ds.level,'deck');
 await init();await p.evaluate(()=>F(3));m=await p.evaluate(()=>Play.me());assert(Math.hypot(m.x-ds.x,m.z-ds.z)<.5);
 const hatch=await p.evaluate(()=>Play.cave.plan.hatchStand);await p.evaluate(e=>routeTo(e.x,e.z),hatch);assert.equal(await p.evaluate(()=>Play.near?.label),'Go below deck');
 await act();await p.waitForFunction(()=>!Play.fading&&Play.cave?.plan?.visitorHold,{},{polling:100});await p.evaluate(()=>F(2));
 assert(await p.evaluate(()=>Play.cave.plan.lowCuddy&&Play.cave.plan.headroom===3.6));
 const cargo=await p.evaluate(()=>Play.cave.rooms[2]);await p.evaluate(e=>routeTo(e.x,e.z),cargo);m=await p.evaluate(()=>Play.me());assert(Math.hypot(m.x-cargo.x,m.z-cargo.z)<.7);await shot('needlefin-cuddy');
 const hs=await p.evaluate(()=>{Play.keep();return JSON.parse(localStorage.getItem('pirate-next.play.v1')).fleetVisit});assert.equal(hs.level,'hold');
 await init();await p.evaluate(()=>F(3));assert(await p.evaluate(()=>Play.cave?.plan?.visitorHold));m=await p.evaluate(()=>Play.me());assert(Math.hypot(m.x-hs.x,m.z-hs.z)<.5);
 const he=await p.evaluate(()=>Play.cave.plan.exit);await p.evaluate(e=>routeTo(e.x,e.z),he);assert.equal(await p.evaluate(()=>Play.near?.label),'Climb back to deck');
 await act();await p.waitForFunction(()=>!Play.fading&&Play.cave?.plan?.boarding,{},{polling:100});await p.evaluate(()=>F(2));
 const exit=await p.evaluate(()=>Play.cave.plan.exit);await p.evaluate(e=>routeTo(e.x,e.z),exit);assert.equal(await p.evaluate(()=>Play.near?.label),'Return to your ship');
 await act();await p.waitForFunction(()=>!Play.fading&&!Play.cave,{},{polling:100});await p.evaluate(()=>F(2));assert(await p.evaluate(()=>Play.ship.aboard&&!Play.save.fleetVisit));
 assert.deepEqual(errors,[]);console.log('PASS',look,'Needlefin alongside, touch boarding, walk bow/cuddy, real save reload in both levels, return wheel');await p.close();
 }
 }finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
