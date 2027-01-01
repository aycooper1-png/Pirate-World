const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{
 for(const [look,width,height] of [['painted',844,390],['real',390,844]].filter(v=>!process.env.LOOK||v[0]===process.env.LOOK)){
 const p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true}),errors=[];p.on('pageerror',e=>{errors.push(e.message);console.error('PAGE ERROR',e.message)});
 await p.addInitScript(()=>{window.requestAnimationFrame=()=>0;if(!sessionStorage.patchwakeTest){sessionStorage.patchwakeTest=1;localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Rin',coins:50,hp:5,hull:3,chapter:99}))}});
 const init=async()=>{await p.goto('http://localhost:'+(process.env.PORT||8765)+'/?voyage=adventure&look='+look,{timeout:90000});await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&!!vista&&!!Play.fleet,{},{timeout:120000,polling:50});await p.evaluate(()=>{const P=Play;document.querySelectorAll('dialog[open]').forEach(d=>d.close());P.panel=P.talking=false;$('tip').hidden=true;P.tale.leave();P.tale.land=()=>{};for(const k of Object.keys(P.sea.events))P.sea.events[k]=()=>0;window.ct=20000;window.F=n=>{for(let i=0;i<n;i++){step(1/30,ct+=33.34);P.tick(1/30,ct)}frame(ct+=33.34)};
 window.walkTo=(x,z)=>{for(let i=0;i<220;i++){const m=P.me(),u=x-m.x,v=z-m.z,d=Math.hypot(u,v);if(d<.35)break;yaw=Math.atan2(u,-v);priorInput=null;dx=0;dy=-Math.min(.70,d*.8);step(1/30,ct+=33.34);P.tick(1/30,ct)}dy=0;F(1);return P.me()};
 window.placeSea=()=>{const w=P.isle('Petalwind');P.sea.clear();P.put(w.x,w.y+w.h*1.25+2200);dir=0;yaw=Math.PI/2;P.ship.sync();P.ship.course=0;P.ship.speed=0;P.ship.deck=null;P.helm.anchor=false;P.helm.sail=1;F(2)};
 window.routeTo=(x,z)=>{const P=Play,m=P.me(),step=.5,ix=q=>Math.round(q/step),start=[ix(m.x),ix(m.z)],goal=[ix(x),ix(z)],key=q=>q.join(','),seen=new Map([[key(start),null]]),queue=[start];let end=null;for(let i=0;i<queue.length;i++){const a=queue[i];if(Math.hypot((a[0]-goal[0])*step,(a[1]-goal[1])*step)<.4){end=a;break}for(const [u,v] of [[1,0],[-1,0],[0,1],[0,-1]]){const b=[a[0]+u,a[1]+v],k=key(b);if(!seen.has(k)&&!P.cave.solid(b[0]*step,b[1]*step)){seen.set(k,a);queue.push(b)}}}if(!end)throw Error('No deck route to '+x+','+z);let path=[];for(let a=end;a;a=seen.get(key(a)))path.push([a[0]*step,a[1]*step]);path.reverse();let i=0;const clear=(a,b)=>{const d=Math.hypot(a[0]-b[0],a[1]-b[1]),n=Math.ceil(d/.2);for(let j=0;j<=n;j++)if(P.cave.solid(a[0]+(b[0]-a[0])*j/Math.max(1,n),a[1]+(b[1]-a[1])*j/Math.max(1,n)))return false;return true};while(i<path.length-1){let j=i+1;while(j+1<path.length&&clear(path[i],path[j+1]))j++;walkTo(...path[j]);i=j}return walkTo(x,z)};
 window.match=(id)=>{const t=P.fleet.target,profile=pirateFleetLayout.vesselProfile(id);for(let i=0;i<240&&!P.fleet.target?.ready;i++){const m=P.me(),fore=(m.x-t.x)*Math.sin(t.angle)+(m.z-t.z)*Math.cos(t.angle);yaw=Math.atan2(Math.sin(t.angle),-Math.cos(t.angle));priorInput=null;dx=0;dy=-Math.max(.10,Math.min(.72,(profile.drift-fore*1.7)/202));step(1/30,ct+=33.34);P.tick(1/30,ct)}dy=0;F(1);return {ready:t.ready,label:P.near?.label,speed:P.ship.speed,delta:Math.hypot(player.x-t.x,player.y-t.z),q:pirateFleetLayout.alongside({x:player.x,z:player.y,course:P.ship.course,speed:P.ship.speed},t)}};
 })};
 const tap=async(sel)=>{const el=p.locator(sel),r=await el.boundingBox();assert(r,sel+' visible');await p.touchscreen.tap(r.x+r.width/2,r.y+r.height/2)};
 const act=async()=>{await tap('#act');await p.waitForTimeout(160);await p.evaluate(()=>F(1))};
 const shot=async n=>{if(!process.env.SHOTS)return;const fs=require('node:fs');fs.mkdirSync(process.env.SHOTS,{recursive:true});const c=await p.context().newCDPSession(p);const image=await c.send('Page.captureScreenshot',{format:'jpeg',quality:83,fromSurface:true});fs.writeFileSync(process.env.SHOTS+'/patchwake-'+look+'-'+n+'.jpg',Buffer.from(image.data,'base64'));await c.detach()};
 await init();
 const id='patchwake';
 const setup=await p.evaluate(()=>{const P=Play;placeSea();const m=P.me();const ok=P.fleet.launch('patchwake',m.x,m.z+34,Math.PI/2);F(4);return {ok,ready:P.fleet.target.ready,atSea:!P.land()}});assert(setup.ok&&setup.atSea&&!setup.ready,JSON.stringify(setup));
 await shot('water');
 const fit=await p.evaluate(()=>{window.P=Play;const t=P.fleet.target;for(let i=0;i<90&&!P.fleet.target.ready;i++){const sx=Math.cos(t.angle),sz=-Math.sin(t.angle);player.x=t.x+sx*30;player.y=t.z+sz*30;P.ship.x=player.x;P.ship.y=player.y;P.ship.course=Math.PI/2-t.angle;P.ship.speed=t.speed;P.helm.sail=0;F(1)}return {ready:P.fleet.target.ready,label:P.near?.label}});assert(fit.ready,JSON.stringify(fit));
 await act();await p.waitForFunction(()=>!Play.fading&&Play.cave?.interior,{},{polling:100});await p.evaluate(()=>F(2));
 // One walk, one scene, no button: your own ship, rope bridge, deck, stairs, three rooms, and back.
 await p.evaluate(()=>{window.scene0=vista.stage.below;window.levels=[];window.go=(x,z)=>{let stuck=0;for(let i=0;i<500;i++){const m=P.me(),u=x-m.x,v=z-m.z,d=Math.hypot(u,v);if(d<.3)break;yaw=Math.atan2(u,-v);priorInput=null;dx=0;dy=-Math.min(.9,d*.8);step(1/30,ct+=33.34);P.tick(1/30,ct);if(!P.cave)break;const c=P.cave;if(levels[levels.length-1]!==c.level)levels.push(c.level);if(0)stuck++}dx=dy=0;if(P.cave)F(1);return P.cave?[+P.cave.x.toFixed(1),+P.cave.y.toFixed(2),+P.cave.z.toFixed(1),P.cave.level,P.near?.label||null]:null};
  window.face=(a,t=.4)=>{yaw=a;pitch=t;for(let i=0;i<40;i++){step(1/30,ct+=33.34);P.tick(1/30,ct);yaw=a;pitch=t;if(i%3===0||i>36)frame(ct)}}});
 const at=(r,x,y,z,l)=>assert(r&&Math.hypot(r[0]-x,r[2]-z)<.7&&Math.abs(r[1]-y)<.25&&r[3]===l,JSON.stringify([r,x,y,z,l]));
 const view=async(n,a,t)=>{if(process.env.SHOTS){await p.evaluate(([a,t])=>face(a,t),[a,t]);await shot(n)}};
 at(await p.evaluate(()=>[P.cave.x,P.cave.y,P.cave.z,P.cave.level]),6,.65,13,'quay');await view('1-ownship',Math.PI/2,.36);
 at(await p.evaluate(()=>go(15,13)),15,.41,13,'bridge');await view('2-bridge',Math.PI/2,.36);
 at(await p.evaluate(()=>go(24.2,13)),24.2,0,13,'deck');await p.evaluate(()=>{go(24.2,19.9);go(26.5,20.1);go(26.5,24);go(27,31)});await view('3-stairhead',Math.PI,.42);
 at(await p.evaluate(()=>go(27,38)),27,-1.89,38,'stairs');await view('4-stairs',Math.PI,.36);
 at(await p.evaluate(()=>go(27,45)),27,-5.19,45,'stairs');await view('5-low',Math.PI,.3);
 at(await p.evaluate(()=>go(27,49.4)),27,-6.6,49.4,'hold');await p.evaluate(()=>go(27,53));await view('6-lockers',Math.PI,.3);await view('6b-lockers-side',Math.PI/2,.3);
 await p.evaluate(()=>go(27,49.4));await p.evaluate(()=>go(23.6,48.6));await p.evaluate(()=>go(23.4,36));at(await p.evaluate(()=>go(27,29)),27,-6.6,29,'hold');await view('7-winch',Math.PI/2+.25,.3);await view('7b-hold',Math.PI,.3);
 at(await p.evaluate(()=>go(27,20.5)),27,-6.6,20.5,'hold');await view('8-chart',0,.3);
 if(process.env.SHOTS){await p.evaluate(()=>{const o=vista.eyes;});}
 // Her errand still works: the lashing is found in the winch bay only after Sabine has asked.
 const errand=await p.evaluate(()=>{go(27,29);const before=P.near?.label||null;P.save.flags.patchwakeOrder=1;F(2);go(28.4,30.4);const near=P.near?.label;P.near?.fn();F(1);return {before,near,done:P.save.flags.patchwakeSalvage}});assert.deepEqual(errand,{before:null,near:'Secure the cargo lashing',done:1});
 // Saved below, loaded below.
 const saved=await p.evaluate(()=>{P.fleet.snapshot?.();F(2);P.keep();return P.save.fleetVisit});assert.equal(saved.level,'hold');
 await p.evaluate(()=>go(27,29));await p.evaluate(()=>go(23.4,33));await p.evaluate(()=>go(23.4,46));await p.evaluate(()=>go(25,49.4));await p.evaluate(()=>go(27,49.4));
 at(await p.evaluate(()=>go(27,32.5)),27,0,32.5,'deck');await p.evaluate(()=>{go(26.5,24);go(26.5,20.1);go(24.2,19.9);go(24.2,13)});
 const same=await p.evaluate(()=>vista.stage.below===scene0);assert(same,'one scene');
 const seen=await p.evaluate(()=>{go(5.4,13);return levels});assert.deepEqual(seen,['quay','bridge','deck','stairs','hold','stairs','deck','bridge','quay'],JSON.stringify(seen));
 await p.waitForFunction(()=>!Play.fading&&!Play.cave,{},{polling:100});assert(await p.evaluate(()=>Play.ship.aboard&&!Play.save.fleetVisit));
 assert.deepEqual(errors,[]);console.log('PASS',look,'walked',seen.join(' > '));await p.close()
}}finally{await b.close()}})().catch(e=>{console.error(String(e.stack||e).slice(0,1200));process.exit(1)});
