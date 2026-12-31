// Serve the verified pre-HQ release and this candidate on separate local origins.
// OLD_PORT=8766 PORT=8773 CHROME=/tmp/chromium node hq-old-save-browser.cjs
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const cases=[['breakwater',151,170,'wheel'],['gate',0,278,'wheel'],['pier',81,120,'deck'],['clear sea',0,360,'wheel'],['wing',-86,-216,'land'],['court',0,-285,'land']];
const oldPort=process.env.OLD_PORT||8766,port=process.env.PORT||8773;
(async()=>{const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{for(const [look,width,height] of [['painted',844,390],['real',390,844]].filter(x=>!process.env.LOOK||x[0]===process.env.LOOK)){
 const context=await browser.newContext({viewport:{width,height},hasTouch:true,isMobile:true}),p=await context.newPage(),q=await context.newPage(),errors=[];
 for(const page of [p,q]){page.on('pageerror',e=>errors.push(e.message));await page.addInitScript(()=>{window.requestAnimationFrame=()=>0})}
 const game=(n)=>'http://127.0.0.1:'+n+'/?voyage=adventure&look='+look;
 const wait=page=>page.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista,{},{timeout:120000,polling:100});
 const seed=async(page,n,save)=>{await page.goto('http://127.0.0.1:'+n+'/not-a-game.txt');await page.evaluate(data=>localStorage.setItem('pirate-next.play.v1',JSON.stringify(data)),save);await page.goto(game(n),{waitUntil:'commit'});await wait(page)};
 await seed(p,oldPort,{v:1,name:'Legacy sailor',coins:73,hp:5,hull:6,chapter:99});
 const saves=await p.evaluate(list=>{
  const P=Play,b=worlds[11],out=[];
  document.querySelectorAll('dialog[open]').forEach(d=>d.close());P.panel=P.talking=false;P.tale.leave();P.tale.land=()=>{};P.sea.clear();
  for(const [name,u,v,mode] of list){
   const x=b.x-4170+u,z=b.y-3630-v;P.ship.deck=null;P.ship.moor=null;P.ship.island=null;P.ship.aboard=false;P.save.ownDeck=null;
   P.put(x,z);P.ship.sync();
   if(mode==='deck'){P.ship.boardDeck(pirateDeckLayout.WHEEL);P.helm.anchor=true}
   P.keep();
   out.push({name,u,v,mode,save:JSON.parse(localStorage.getItem('pirate-next.play.v1')),land:!!P.land(),solid:!!P.land()&&vista.solid(x,z,.8),pos:[player.x,player.y]})
  }return out
 },cases.filter(x=>!process.env.CASE||x[0]===process.env.CASE));
 assert(saves.every(s=>s.save.hqLayout===undefined),'baseline is not a pre-HQ save');
 for(const old of saves){
  assert.equal(old.land,old.mode==='land',old.name+' baseline location type');assert(!old.solid,old.name+' old location solid');
  await seed(q,port,old.save);
  const result=await q.evaluate(({mode,u,v})=>{
   const P=Play,L=pirateMarineHQ,b=worlds[L.HQ.island];document.querySelectorAll('dialog[open]').forEach(d=>d.close());P.panel=P.talking=false;P.tale.leave();P.tale.land=()=>{};P.sea.clear();
   for(const k of Object.keys(P.sea.events))P.sea.events[k]=()=>0;
   P.ship.sync();const local=()=>L.local(player.x,player.y,b),start=local(),land=!!P.land(),deck=P.ship.deck?{u:P.ship.deck.x,v:P.ship.deck.z,anchor:!!P.helm.anchor}:null;
   const inside=land?vista.solid(player.x,player.y,.8):L.hullSolid(...start,20,false),gateBlocked=!P.ship.hqPass({x:b.x+L.HQ.x,y:b.y+L.HQ.shore-340},{x:b.x+L.HQ.x,y:b.y+L.HQ.shore-180});
   P.keep();const persisted=JSON.parse(localStorage.getItem('pirate-next.play.v1'));let ct=20000;
   if(!land){P.helm.anchor=false;P.helm.sail=1;P.ship.deck=null;P.ship.course=dir=-Math.PI/2;for(let j=0;j<180;j++)P.ship.sail(1/30,0,-1,ct+=33.34)}
   const after=local();
   return {start,after,land,inside,gateBlocked,moved:Math.hypot(...after.map((x,i)=>x-start[i])),deck,coins:P.save.coins,name:P.save.name,mark:persisted.hqLayout,pos:persisted.pos,ownDeck:persisted.ownDeck}
  },old);
  console.log(look,old.name,JSON.stringify(result));assert.equal(result.coins,old.save.coins);assert.equal(result.name,old.save.name);assert.equal(result.mark,1);assert(!result.inside&&result.gateBlocked,old.name+' unsafe');assert.equal(result.land,old.land);
  if(!old.land){assert(result.moved>5,'ship still trapped: '+old.name);if(old.mode==='deck'){assert(result.deck,'old captain deck lost');assert.equal(result.deck.u,old.save.ownDeck.u);assert.equal(result.deck.v,old.save.ownDeck.v)}}
  if(old.name==='gate')assert(result.start[1]>307,'gate migration allowed inward');
  if(old.name==='clear sea'||old.name==='court')assert(Math.hypot(result.start[0]-old.u,result.start[1]-old.v)<.01,'clear save moved');
  if(old.name==='pier')assert(result.ownDeck&&Math.hypot(result.ownDeck.x-result.pos.x,result.ownDeck.y-result.pos.y)<.01,'deck centre not migrated');
 }
 if(!process.env.CASE){
  // A genuine post-upgrade save on foot on the new pier must stay on foot.
  await q.evaluate(()=>{const P=Play,L=pirateMarineHQ,b=worlds[L.HQ.island];P.ship.deck=null;P.ship.island=null;P.put(b.x+L.HQ.x+81,b.y+L.HQ.shore-120);P.ship.sync();P.keep()});
  await q.reload({waitUntil:'commit'});await wait(q);
  const newPier=await q.evaluate(()=>{const P=Play,L=pirateMarineHQ,b=worlds[L.HQ.island];P.ship.sync();return{at:L.local(player.x,player.y,b),land:!!P.land(),mark:P.save.hqLayout}});
  console.log(look,'new pier',newPier);assert(newPier.land&&newPier.mark===1&&Math.hypot(newPier.at[0]-81,newPier.at[1]-120)<.01);
 }
 assert.deepEqual(errors,[]);await context.close();
}}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
