// 111 · Ordinary voyage, real localStorage and actual damage/recovery timers.
// Seed each fresh browser's adventure once, not on reload. Test mode is deliberately not used.
const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const key='pirate-next.play.v1',tall=process.env.LAYOUT==='portrait',look=process.env.LOOK||'painted';
 try{for(const c of [{kind:'land',wait:0,grace:true},{kind:'deck',wait:0,grace:false},{kind:'land',wait:600,grace:false}]){
 const ctx=await b.newContext({viewport:tall?{width:390,height:844}:{width:844,height:390},hasTouch:true,isMobile:true}),p=await ctx.newPage(),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())});
 await p.addInitScript(([key,grace])=>{
  requestAnimationFrame=()=>0;
  if(sessionStorage.getItem('pw-111-seeded'))return;
  sessionStorage.setItem('pw-111-seeded','1');
  localStorage.setItem(key,JSON.stringify({v:1,name:'Rin',side:'adventure',coins:20,hp:5,hull:6,falls:0,chapter:99,flags:{over:1,spared:grace?0:1},last:'Petalwind',shown:{stray:1,guard:1,wakes:1},reached:{Petalwind:1},tales:{Petalwind:{i:2,flags:{}}},stray:{v:1,id:'copperflash',rank:3,uses:24,site:null,lostId:null}}));
 },[key,c.grace]);
 await p.goto('http://localhost:8765/?voyage=adventure&look='+look,{waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista,{},{polling:50,timeout:120000});
 const pre=await p.evaluate(([key,kind])=>{
  const P=Play,S=P.ship,w=P.isle('Petalwind');
  P.tale.leave();P.ashore(w);P.talking=P.panel=P.fading=false;P.foes=[];P.shots=[];P.save.last=w.name;P.safe=0;
  if(kind==='deck'){
   let sea=null;for(let d=5000;d<=16000&&!sea;d+=1000)for(let a=0;a<8&&!sea;a++){const x=w.x+d*Math.cos(a*Math.PI/4),y=w.y+d*Math.sin(a*Math.PI/4);if(!islandAt(x,y))sea={x,y}}
   if(!sea)throw Error('no open sea');
   player.x=sea.x;player.y=sea.y;S.x=sea.x;S.y=sea.y;S.aboard=true;S.course=0;S.speed=0;S.gangway=null;S.moor=null;S.boardDeck(pirateDeckLayout.WHEEL);
  }else{S.aboard=false;S.deck=null;}
  P.keep();const prior=JSON.parse(localStorage.getItem(key));P.safe=0;
  if(kind==='deck'){P.save.hull=.5;P.sea.hurt(12,'QC sinking');}
  else{P.save.hp=1;P.hurt(12,'QC blow',{air:1});}
  const s=JSON.parse(localStorage.getItem(key));return {prior,s,falling:P.falling,shore:P.shore(w)};
 },[key,c.kind]);
 console.log("SETUP",look,c.kind,c.wait,JSON.stringify({prior:pre.prior.stray,after:pre.s.stray,falling:pre.falling,deck:!!pre.prior.ownDeck}));
 assert.equal(pre.prior.stray.id,'copperflash');assert.equal(pre.prior.falls,0);if(c.kind==='deck')assert(pre.prior.ownDeck);
 assert(pre.falling&&pre.s.falls===1,'actual damage must lead to real fall');
 assert.deepEqual(pre.s.pos,pre.shore);assert.equal(pre.s.coins,17);assert.equal(pre.s.hp,5);assert.equal(pre.s.hull,6);assert(!pre.s.ownDeck);
 assert.equal(pre.s.stray.id,c.grace?'copperflash':null);assert.equal(pre.s.flags.spared,1);
 if(!c.grace){assert.equal(pre.s.stray.lostId,'copperflash');assert(pre.s.stray.site);}
 if(c.wait)await p.waitForTimeout(c.wait);
 await p.reload({waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista,{},{polling:50,timeout:120000});
 const after=await p.evaluate(key=>{
  const P=Play;return {s:P.save,pos:{x:player.x,y:player.y},land:P.land()?.name,deck:P.ship.deck,aboard:P.ship.aboard,falling:P.falling,stored:JSON.parse(localStorage.getItem(key))};
 },key);
 assert.equal(after.s.falls,1);assert.equal(after.s.coins,17);assert.equal(after.s.hp,5);assert.equal(after.s.hull,6);
 assert.equal(after.s.stray.id,c.grace?'copperflash':null);assert.equal(after.s.stray.lostId,pre.s.stray.lostId);assert.equal(after.s.stray.site,pre.s.stray.site);assert.equal(after.s.flags.spared,1);
 assert.equal(after.land,'Petalwind');assert(!after.deck&&!after.aboard&&!after.falling&&!after.s.ownDeck);
 assert.deepEqual(after.s.tales.Petalwind,pre.s.tales.Petalwind);assert.deepEqual(errors,[]);
 console.log('PASS',look,tall?'portrait':'landscape',c.kind,c.wait+'ms',c.grace?'first grace':'true loss',JSON.stringify({coins:after.s.coins,falls:after.s.falls,power:after.s.stray.id,lost:after.s.stray.site,land:after.land,deck:after.deck}));
 await ctx.close();
 }}finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)});
