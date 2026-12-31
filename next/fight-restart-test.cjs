const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const url=process.env.PW_URL||'http://localhost:8765/',key='pirate-next.play.pirate.v1';
try{for(const [look,viewport] of [['painted',{width:844,height:390}],['real',{width:390,height:844}]]){
 const ctx=await b.newContext({viewport,hasTouch:true,isMobile:true}),p=await ctx.newPage(),errors=[];p.on('pageerror',e=>{errors.push(e.message);console.error('PAGE',e.message)});
 await p.addInitScript(()=>{requestAnimationFrame=()=>0;if(!sessionStorage.getItem('pw137seed')){sessionStorage.setItem('pw137seed','1');localStorage.setItem('pirate-next.play.pirate.v1',JSON.stringify({v:1,name:'Rin',side:'pirate',chapter:99,arc:{ch:1,i:7,flags:{},saved:{}},last:'Lark Quay',reached:{'Lark Quay':1},shown:{stray:1,guard:1,wakes:1},flags:{over:1}}))}});
 await p.goto(url+'?voyage=pirate&look='+look,{waitUntil:'commit',timeout:120000});await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista,{},{polling:50,timeout:120000});
 const pre=await p.evaluate(()=>{
  const P=Play,b=P.isle('Lark Quay');P.tale.leave();P.save.name='Rin';P.save.side='pirate';P.save.chapter=99;P.save.arc={ch:1,i:7,flags:{},saved:{}};P.save.reached[b.name]=1;P.save.coins=100;P.save.hp=P.hearts();P.save.falls=0;P.save.last=b.name;P.save.stray={v:1,id:'copperflash',rank:3,uses:24,site:null,lostId:null};P.save.flags.spared=1;P.ship.aboard=false;P.ship.trip=null;P.ship.deck=null;P.talking=P.panel=P.fading=false;
  P.ashore(b);P.tale.land(b);const c=P.tale.side;if(c?.def?.do!=='fight')throw Error('not fight '+JSON.stringify(c?.def));
  const g=P.at(c.def.at,b);player.x=g.x;player.y=g.z;vista.landAt(player);c.step.tick(.016);P.tale.current=c;
  const foes=P.foes.map(f=>({x:f.x,z:f.z,group:f.group}));if(foes.length!==3)throw Error('expected three live foes: '+JSON.stringify(foes));
  P.safe=0;P.keep();P.hurt(100,'QC actual fatal blow',{air:1});const pos=P.save.pos;
  return {pos,dist:Math.hypot(pos.x-g.x,pos.y-g.z),foes,closest:Math.min(...foes.map(f=>Math.hypot(pos.x-f.x,pos.y-f.z))),clear:vista.free(pos.x,pos.y)&&!vista.solid(pos.x,pos.y,1),falls:P.save.falls,coins:P.save.coins,arc:P.save.arc.i,power:P.save.stray,falling:P.falling,shore:P.shore(b)}
 });
 console.log(look,'fatal',JSON.stringify(pre));assert(pre.falling&&pre.falls===1);assert(pre.dist>=60-.001&&pre.dist<=100+.001);assert(pre.closest>=66&&pre.clear);assert.equal(pre.coins,85);assert.equal(pre.arc,7);assert.equal(pre.power.id,null);assert.equal(pre.power.lostId,'copperflash');assert(pre.power.site);assert.notDeepEqual(pre.pos,pre.shore);
 await p.waitForTimeout(650);
 const mid=await p.evaluate(()=>({pos:{x:player.x,y:player.y},saved:Play.save.pos,foes:Play.foes.length,falling:Play.falling}));assert.deepEqual(mid.pos,pre.pos);assert.deepEqual(mid.saved,pre.pos);assert.equal(mid.foes,0);assert(!mid.falling);
 await p.reload({waitUntil:'commit',timeout:120000});await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista,{},{polling:50,timeout:120000});
 const after=await p.evaluate(()=>({pos:{x:player.x,y:player.y},saved:Play.save.pos,falls:Play.save.falls,coins:Play.save.coins,arc:Play.save.arc.i,power:Play.save.stray,land:Play.land()?.name}));assert.deepEqual(after.pos,pre.pos);assert.deepEqual(after.saved,pre.pos);assert.equal(after.falls,1);assert.equal(after.coins,85);assert.equal(after.arc,7);assert.equal(after.power.lostId,'copperflash');assert.equal(after.land,'Lark Quay');assert.deepEqual(errors,[]);
 console.log('PASS',look,'actual fall/fade/reload',JSON.stringify(after));await ctx.close();
}}finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)});
