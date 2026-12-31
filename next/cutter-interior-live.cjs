const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{for(const [look,width,height] of [['painted',844,390],['real',390,844]].filter(a=>!process.env.LOOK||a[0]===process.env.LOOK)){
 const p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true}),errors=[];
 p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});p.on('console',m=>{if(m.type()==='error'){errors.push(m.text());console.log(m.text().slice(0,300))}});
 await p.addInitScript(()=>{window.requestAnimationFrame=()=>0;if(!sessionStorage.holdTest){sessionStorage.holdTest=1;localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Rin',coins:50,hp:5,hull:6}))}});
 const open=async()=>{await p.goto((process.env.PW_URL||'http://localhost:8917/')+'?voyage=adventure&look='+look,{waitUntil:'commit',timeout:90000});await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista&&Play.ship?.deckWalk,{},{timeout:120000,polling:100});await p.evaluate(()=>{const P=Play;P.fade=m=>m();P.tale.leave();P.tale.land=()=>{};P.talking=P.panel=false;document.querySelectorAll('dialog[open]').forEach(d=>d.close());$('tip').hidden=true;for(const k of Object.keys(P.sea.events))P.sea.events[k]=()=>0;window.ct=20000;window.adv=n=>{for(let i=0;i<n;i++){P.talking=P.panel=false;step(1/30,ct+=33.34);P.tick(1/30,ct)}frame(ct+=33.34)};})};
 await open();const cd=await p.context().newCDPSession(p);
 const shot=async n=>{if(!process.env.SHOTS)return;fs.mkdirSync(process.env.SHOTS,{recursive:true});let u=await p.evaluate(()=>{adv(1);return document.getElementById('vista').toDataURL('image/jpeg',.84)});fs.writeFileSync(process.env.SHOTS+'/'+look+'-'+n+'.jpg',Buffer.from(u.split(',')[1],'base64'))};
 const drag=async (n,reverse=false,d=.85)=>{let box=await p.locator('#pad').boundingBox();assert(box,'pad visible');let x=box.x+box.width/2,y=box.y+box.height/2,r=Math.min(box.width,box.height)*.31*d*(reverse?-1:1),a={x,y,id:1},c=width>height?{x,y:y-r,id:1}:{x:x+r,y,id:1};await cd.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[a]});await cd.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[c]});await p.evaluate(n=>adv(n),n);await cd.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await p.evaluate(()=>adv(1))};
 const state=()=>p.evaluate(()=>{const s=Play.ship;return {deck:s.deck&&{...s.deck},aboard:s.aboard,trip:s.trip&&{t:s.trip.t},cave:!!Play.cave,near:Play.near?.label,loc:vista.deckLocal(),eye:vista.cameraProbe(),x:player.x,y:player.y}});
 const orient=async (x,z)=>p.evaluate(([x,z])=>{const s=Play.ship,d=s.deck,u=x-d.x,v=z-d.z,a=Math.PI/2-s.course,c=Math.cos(a),h=Math.sin(a);yaw=Math.atan2(u*c+v*h,-(-u*h+v*c));priorInput=null;return Math.hypot(u,v)},[x,z]);
 const go=async(x,z)=>{for(let i=0;i<16;i++){let d=await orient(x,z);if(d<.16)return state();await drag(Math.max(1,Math.min(24,Math.floor(d/(4.6*.0334*.82)))),false,.85)}let q=await state();assert(Math.hypot(q.deck.x-x,q.deck.z-z)<.19,JSON.stringify({goal:[x,z],q}));return q};
 let start=await p.evaluate(()=>{const P=Play,w=P.isle('Petalwind');P.ashore(w);adv(2);const s=P.ship,g=s.gangway;if(!g)throw Error('no gangway');P.put(g.x,g.y);s.sync();yaw=Math.atan2(s.x-g.x,g.y-s.y);pitch=.185;eyes=false;zoom=1;priorInput=null;adv(1);return {near:P.near?.label,g}});assert.notEqual(start.near,'Board ship');
 await drag(12);let a=await state();assert(a.trip&&a.trip.t>0&&a.trip.t<1,JSON.stringify(a));await p.evaluate(()=>adv(10));let stop=await state();assert.equal(stop.trip.t,a.trip.t);
 await drag(45,true);assert(!(await state()).aboard&&!(await state()).trip,'reverse to land');
 await p.evaluate(()=>{const s=Play.ship,g=s.gangway;Play.put(g.x,g.y);s.sync();yaw=Math.atan2(s.x-g.x,g.y-s.y);priorInput=null;adv(1)});
 for(let i=0;i<10&&!(await state()).aboard;i++)await drag(24);
 let q=await state();assert(q.aboard&&q.deck&&!q.trip&&!q.cave,JSON.stringify(q));console.log(look,'plank stop/reverse/board',JSON.stringify(q.deck));await shot('deck');
 await go(1.28,-7.6);await go(1.28,-4.75);await go(1.28,-1.06);await go(1.28,.85);await go(-1.55,.85);
 q=await go(-1.48,1.65);assert.equal(q.deck.level,'stairs',JSON.stringify(q));await shot('stair');let paused=q.deck;await p.evaluate(()=>adv(10));assert.deepEqual((await state()).deck,paused);
 await go(-1.32,3);await go(-1.12,4.65);q=await go(-1.1,5.15);assert.equal(q.deck.level,'hold',JSON.stringify(q));assert(!q.cave&&Math.abs(q.loc[1]-q.deck.y)<.2);
 await go(0,5.12);await shot('cargo');await go(0,2.5);await go(0,.1);await shot('crew');await go(0,-4.4);await shot('cabin');
 const before=await state();await p.evaluate(()=>Play.keep());let save=await p.evaluate(()=>JSON.parse(localStorage.getItem('pirate-next.play.v1')));assert.equal(save.ownDeck.level,'hold');assert(!save.ownDeck.below);await open();await p.evaluate(()=>adv(2));q=await state();assert(q.aboard&&q.deck.level==='hold'&&!q.cave&&Math.hypot(q.deck.x-before.deck.x,q.deck.z-before.deck.z)<.05,JSON.stringify(q));await shot('reload');
 await go(0,5.12);await go(-1.1,5.14);await go(-1.13,4.52);await go(-1.30,3.0);await go(-1.49,1.56);q=await go(-1.55,.85);assert(!q.deck.level&&!q.cave);
 await go(1.28,.85);await go(1.28,-1.06);await go(1.28,-4.75);await go(1.28,-7.6);await go(0,-7.85);
 await p.evaluate(()=>{const s=Play.ship,m=s.moor;yaw=Math.atan2(m.g.x-s.x,s.y-m.g.y);priorInput=null;adv(1)});
 for(let i=0;i<10&&(await state()).aboard;i++)await drag(24);q=await state();assert(!q.aboard&&!q.trip&&!q.cave,'walk plank ashore');
 assert.deepEqual(errors,[]);console.log('PASS',look,'actual touch plank both ways, stair pause and descent, three rooms, same hull saved level/restored, stairs up, no cave');await cd.detach();await p.close()
 }}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
