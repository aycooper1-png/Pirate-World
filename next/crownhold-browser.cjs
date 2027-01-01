const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{
 for(const [look,width,height] of [['painted',844,390],['real',390,844]].filter(v=>!process.env.LOOK||v[0]===process.env.LOOK)){
 const p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true}),errors=[];p.on('pageerror',e=>{errors.push(e.message);console.error('PAGE ERROR',e.message)});
 await p.addInitScript(()=>{window.requestAnimationFrame=()=>0;if(!sessionStorage.crownholdTest){sessionStorage.crownholdTest=1;localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Rin',coins:50,hp:5,hull:3,chapter:99}))}});
 const init=async()=>{await p.goto('http://localhost:'+(process.env.PORT||8765)+'/?voyage=adventure&look='+look,{timeout:90000});await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&!!vista&&!!Play.fleet,{},{timeout:120000,polling:50});await p.evaluate(()=>{const P=Play;document.querySelectorAll('dialog[open]').forEach(d=>d.close());P.panel=P.talking=false;$('tip').hidden=true;P.tale.leave();P.tale.land=()=>{};for(const k of Object.keys(P.sea.events))P.sea.events[k]=()=>0;window.ct=20000;window.F=n=>{for(let i=0;i<n;i++){step(1/30,ct+=33.34);P.tick(1/30,ct)}frame(ct+=33.34)};
 window.walkTo=(x,z)=>{for(let i=0;i<220;i++){const m=P.me(),u=x-m.x,v=z-m.z,d=Math.hypot(u,v);if(d<.35)break;yaw=Math.atan2(u,-v);priorInput=null;dx=0;dy=-Math.min(.70,d*.8);step(1/30,ct+=33.34);P.tick(1/30,ct)}dy=0;F(1);return P.me()};
 window.placeSea=()=>{const w=P.isle('Petalwind');P.sea.clear();P.put(w.x,w.y+w.h*1.25+2200);dir=0;yaw=Math.PI/2;P.ship.sync();P.ship.course=0;P.ship.speed=0;P.ship.deck=null;P.helm.anchor=false;P.helm.sail=1;F(2)};
 window.routeTo=(x,z)=>{const P=Play,m=P.me(),step=.5,ix=q=>Math.round(q/step),start=[ix(m.x),ix(m.z)],goal=[ix(x),ix(z)],key=q=>q.join(','),seen=new Map([[key(start),null]]),queue=[start];let end=null;for(let i=0;i<queue.length;i++){const a=queue[i];if(Math.hypot((a[0]-goal[0])*step,(a[1]-goal[1])*step)<.4){end=a;break}for(const [u,v] of [[1,0],[-1,0],[0,1],[0,-1]]){const b=[a[0]+u,a[1]+v],k=key(b);if(!seen.has(k)&&!P.cave.solid(b[0]*step,b[1]*step)){seen.set(k,a);queue.push(b)}}}if(!end)throw Error('No deck route to '+x+','+z);let path=[];for(let a=end;a;a=seen.get(key(a)))path.push([a[0]*step,a[1]*step]);path.reverse();let i=0;const clear=(a,b)=>{const d=Math.hypot(a[0]-b[0],a[1]-b[1]),n=Math.ceil(d/.2);for(let j=0;j<=n;j++)if(P.cave.solid(a[0]+(b[0]-a[0])*j/Math.max(1,n),a[1]+(b[1]-a[1])*j/Math.max(1,n)))return false;return true};while(i<path.length-1){let j=i+1;while(j+1<path.length&&clear(path[i],path[j+1]))j++;walkTo(...path[j]);i=j}return walkTo(x,z)};
 window.match=(id)=>{const t=P.fleet.target,profile=pirateFleetLayout.vesselProfile(id);for(let i=0;i<360&&!P.fleet.target?.ready;i++){
   const ux=Math.sin(t.angle),uz=Math.cos(t.angle),gap=(profile.clearance||16)+4;
   const tx=t.x+uz*gap,tz=t.z-ux*gap,m=P.me(),toX=tx-m.x,toZ=tz-m.z,d=Math.hypot(toX,toZ);
   // Drive toward the alongside point with the live ship input path, then
   // settle onto the target's parallel course. This replaces the pre-helm
   // camera/backward-steering fixture that could sail past large hulls.
   const parallel=Math.PI/2-t.angle,aim=d>18?Math.atan2(toZ,toX):parallel;
   yaw=parallel-Math.PI/2;priorInput=null;dx=Math.cos(aim);dy=Math.sin(aim);
   step(1/30,ct+=33.34);P.tick(1/30,ct)
  }dx=dy=0;F(1);return {ready:t.ready,label:P.near?.label,speed:P.ship.speed,delta:Math.hypot(player.x-t.x,player.y-t.z),q:pirateFleetLayout.alongside({x:player.x,z:player.y,course:P.ship.course,speed:P.ship.speed},t)}};
 })};
 const tap=async(sel)=>{const el=p.locator(sel),r=await el.boundingBox();assert(r,sel+' visible');await p.touchscreen.tap(r.x+r.width/2,r.y+r.height/2)};
 const act=async()=>{await tap('#act');await p.waitForTimeout(160);await p.evaluate(()=>F(1))};
 const shot=async n=>{if(!process.env.SHOTS)return;const fs=require('node:fs');fs.mkdirSync(process.env.SHOTS,{recursive:true});const c=await p.context().newCDPSession(p);const image=await c.send('Page.captureScreenshot',{format:'jpeg',quality:83,fromSurface:true});fs.writeFileSync(process.env.SHOTS+'/crownhold-'+look+'-'+n+'.jpg',Buffer.from(image.data,'base64'));await c.detach()};
 await init();
 const id='crownhold';
 const setup=await p.evaluate(()=>{const P=Play;placeSea();const m=P.me();const ok=P.fleet.launch('crownhold',m.x,m.z+40,Math.PI/2);F(4);return {ok,ready:P.fleet.target.ready,atSea:!P.land()}});assert(setup.ok&&setup.atSea&&!setup.ready,JSON.stringify(setup));
 const dims=await p.evaluate(()=>pirateFleetLayout.vesselProfile('crownhold'));assert.equal(dims.H,5.625);assert.equal(dims.actorScale,2.5);assert.equal(dims.masts.length,3);assert(Math.max(...dims.masts.map(m=>m.h))>35);
 for(let i=0;i<6;i++)await tap('#minus');await p.evaluate(()=>F(1));await shot('water');
 const fit=await p.evaluate(id=>match(id),id);assert(fit.ready&&fit.label==='Hail the flagship',JSON.stringify(fit));await shot('alongside');
 await act();await p.waitForFunction(()=>!Play.fading&&Play.cave?.plan?.visitor,{},{polling:100});await p.evaluate(()=>F(2));assert(await p.evaluate(()=>Play.cave?.plan?.flag==='crownhold'&&!!vista.stage.below.water));
 await p.waitForTimeout(1500);await p.evaluate(()=>F(1));await shot('deck');
 const rail=await p.evaluate(()=>{
  const plan=Play.cave.plan,start=plan.exit,outline=plan.outline;
  routeTo(outline.center,33.5);
  const before=Play.me();
  const after=walkTo(outline.center-85,33.5);
  return {moved:before.x-after.x,gap:after.x-(outline.center-outline.width(after.z)),inside:outline.contains(after.x,after.z,plan.radius)};
 });
 assert(rail.moved>6&&rail.gap>=1.05&&rail.gap<2.6&&rail.inside,JSON.stringify(rail));
 const difference=await p.evaluate(()=>{
  const live=Play.cave,plan=live.plan,{center,stern,bow,width}=plan.outline;
  const tiles={...plan,outline:null};
  let cases=0,misses=0;
  for(let z=stern;z<=bow;z+=.25)for(const side of [-1,1])for(let d=-2;d<=2;d+=.5){
   const x=center+side*(width(z)+d);
   if(plan.outline.contains(x,z,plan.radius)||pirateFleetLayout.deckBlocked(tiles,x,z))continue;
   cases++;
   if(!live.solid(x,z))misses++;
  }
  return {cases,misses};
 });
 assert(difference.cases>30&&!difference.misses,JSON.stringify(difference));
 console.log('PASS',look,'collision follows rendered outline at',difference.cases,'legacy-tile-only sample points');
 async function talk(npc){await p.evaluate(o=>routeTo(o.x-2.7,o.z),npc);const arrived=await p.evaluate(()=>({label:Play.near?.label,me:Play.me(),busy:Play.busy()}));assert(arrived.label?.includes(npc.name),JSON.stringify(arrived));await act();await p.waitForTimeout(750)}
 async function pick(text){await p.evaluate(()=>{for(let i=0;i<12&&Play.talking&&!$('choices').childElementCount;i++)Play.ui.next(true)});const el=p.locator('#choices button').filter({hasText:text}),r=await el.boundingBox();assert(r,text);await p.touchscreen.tap(r.x+r.width/2,r.y+r.height/2);await p.waitForTimeout(400);await p.evaluate(()=>F(2))}
 const officer=await p.evaluate(()=>Play.cave.plan.people[0]);await talk(officer);await pick('Accept the convoy tally');
 assert(await p.evaluate(()=>Play.save.flags.crownholdOrder===1&&!Play.save.flags.crownholdTally));
 const deckSave=await p.evaluate(()=>{Play.keep();return JSON.parse(localStorage.getItem('pirate-next.play.v1')).fleetVisit});
 assert.equal(deckSave.layoutVersion,2);await init();await p.evaluate(()=>F(3));assert(await p.evaluate(()=>Play.cave.plan.flag==='crownhold'&&Play.save.flags.crownholdOrder===1));
 const deckPoint=await p.evaluate(()=>Play.me());assert(Math.hypot(deckPoint.x-deckSave.x,deckPoint.z-deckSave.z)<.6);
 const hatch=await p.evaluate(()=>Play.cave.plan.hatchStand);await p.evaluate(e=>routeTo(e.x,e.z),hatch);assert.equal(await p.evaluate(()=>Play.near?.label),'Go below deck');await act();await p.waitForFunction(()=>!Play.fading,{},{polling:100});await p.evaluate(()=>F(2));assert(await p.evaluate(()=>Play.cave.plan.visitorHold&&vista.stage.below.detail));
 const stores=await p.evaluate(()=>Play.cave.plan.rooms[1]);await p.evaluate(e=>routeTo(e.x,e.z),stores);assert.equal(await p.evaluate(()=>Play.near?.label),'Count the sealed stores');await act();assert(await p.evaluate(()=>Play.save.flags.crownholdTally===1&&!Play.save.flags.crownholdPaid));await shot('hold');
 const holdSave=await p.evaluate(()=>{Play.keep();return JSON.parse(localStorage.getItem('pirate-next.play.v1')).fleetVisit});assert.equal(holdSave.layoutVersion,2);await init();await p.evaluate(()=>F(3));assert(await p.evaluate(()=>Play.cave.plan.visitorHold&&Play.save.flags.crownholdTally===1));
 const holdPoint=await p.evaluate(()=>Play.me());assert(Math.hypot(holdPoint.x-holdSave.x,holdPoint.z-holdSave.z)<.6);
 const he=await p.evaluate(()=>Play.cave.plan.exit);await p.evaluate(e=>routeTo(e.x,e.z),he);assert.equal(await p.evaluate(()=>Play.near?.label),'Climb back to deck');await act();await p.waitForFunction(()=>!Play.fading,{},{polling:100});await p.evaluate(()=>F(2));
 const stair=await p.evaluate(()=>Play.cave.plan.commandStand);await p.evaluate(e=>routeTo(e.x,e.z),stair);assert.equal(await p.evaluate(()=>Play.near?.label),'Climb to command stern');await act();await p.waitForFunction(()=>!Play.fading,{},{polling:100});await p.evaluate(()=>F(2));assert(await p.evaluate(()=>Play.cave.plan.visitorCommand&&!!vista.stage.below.water));
 await p.waitForTimeout(1500);await p.evaluate(()=>F(1));await shot('command');await p.evaluate(()=>{const q=Play.cave.plan.rooms[1];routeTo(q.x,q.z)});
 const commandSave=await p.evaluate(()=>{Play.keep();return JSON.parse(localStorage.getItem('pirate-next.play.v1')).fleetVisit});assert.equal(commandSave.level,'command');assert.equal(commandSave.layoutVersion,2);await init();await p.evaluate(()=>F(3));assert(await p.evaluate(()=>Play.cave.plan.visitorCommand&&Play.save.flags.crownholdTally===1));
 const commandPoint=await p.evaluate(()=>Play.me());assert(Math.hypot(commandPoint.x-commandSave.x,commandPoint.z-commandSave.z)<.6);
 const admiral=await p.evaluate(()=>Play.cave.plan.people[0]);await talk(admiral);await pick('Submit the stores tally');assert.deepEqual(await p.evaluate(()=>[Play.save.flags.crownholdPaid,Play.save.coins]),[1,60]);await talk(admiral);assert(await p.evaluate(()=>!$('choices').children.length));await p.evaluate(()=>{for(let i=0;i<15&&Play.talking;i++)Play.ui.next(true);F(2)});assert.equal(await p.evaluate(()=>Play.save.coins),60);
 const ce=await p.evaluate(()=>Play.cave.plan.exit);await p.evaluate(e=>routeTo(e.x,e.z),ce);assert.equal(await p.evaluate(()=>Play.near?.label),'Descend to main deck');await act();await p.waitForFunction(()=>!Play.fading,{},{polling:100});await p.evaluate(()=>F(2));
 assert(await p.evaluate(()=>!Play.cave.plan.visitorCommand&&!Play.cave.plan.visitorHold));const ex=await p.evaluate(()=>Play.cave.plan.exit);await p.evaluate(e=>routeTo(e.x,e.z),ex);assert.equal(await p.evaluate(()=>Play.near?.label),'Return to your ship');await act();await p.waitForFunction(()=>!Play.fading,{},{polling:100});await p.evaluate(()=>F(2));assert(await p.evaluate(()=>!Play.cave&&Play.ship.aboard&&!Play.save.fleetVisit));
 assert.deepEqual(errors,[]);console.log('PASS',look,'flagship approach, actual touch tally, gun deck reload, command deck stairs/reload, once-only commission and own wheel');await p.close();
 }
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
