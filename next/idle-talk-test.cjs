const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{for(const [look,viewport] of [['painted',{width:844,height:390}],['real',{width:390,height:844}]]){
 const ctx=await b.newContext({viewport,hasTouch:true,isMobile:true}),p=await ctx.newPage(),errors=[];p.on('pageerror',e=>{errors.push(e.message);console.error('PAGE',e.message)});
 await p.addInitScript(()=>{requestAnimationFrame=()=>0;localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Rin',side:'adventure',chapter:99,last:'Lark Quay',reached:{'Lark Quay':1},shown:{stray:1,guard:1,wakes:1},flags:{over:1}}))});
 await p.goto((process.env.PW_URL||'http://localhost:8765/')+'?voyage=adventure&look='+look,{waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista,{},{polling:50,timeout:120000});
 const r=await p.evaluate(()=>{
  const P=Play,b=P.isle('Lark Quay');P.tale.leave();P.save.name='Rin';P.save.side='adventure';P.save.chapter=99;P.save.reached[b.name]=1;P.save.tales[b.name]={i:1,flags:{arrived:1}};P.ship.aboard=false;P.talking=P.panel=P.fading=false;
  P.ashore(b);
  const part=P.parts.find(o=>o.draw?.toString().includes('onStage()'));if(!part)throw Error('tale part missing');
  part.tick(.016);const c=P.tale.now,person=c.people.mast;P.settle(person,b);player.x=person.x;player.y=person.z;vista.landAt(player);person.x=player.x;person.z=player.y;person.raw=0;
  const prompt=(foes)=>{P.foes=foes;P.near=null;part.tick(.016);return P.near?.label||null},base={x:player.x+12,z:player.y,hp:3,k:{}};
  const out={quiet:prompt([]),awake:prompt([base]),sleeping:prompt([{...base,asleep:1}]),dead:prompt([{...base,hp:0}]),distant:prompt([{...base,x:player.x+70}]),fleeing:prompt([{...base,fear:1}]),peaceful:prompt([{...base,k:{peaceful:1}}])};
  P.tale.leave();P.save.tales[b.name]={i:0,flags:{arrived:1}};P.tale.land(b);const n=P.tale.now.people.nemi;player.x=n.x;player.y=n.z;vista.landAt(player);n.x=player.x;n.z=player.y;n.raw=0;out.required=prompt([{...base,x:player.x+10,z:player.y}]);
  P.foes=[];P.near=null;P.save.flags.ending='tie';P.talking=P.panel=P.fading=false;const town=P.at('town',b);player.x=town.x;player.y=town.z;vista.landAt(player);
  const after=P.parts.find(o=>o.draw?.toString().includes("'after'+i+was"));if(!after)throw Error('aftermath part missing');after.tick();const list=[];after.draw(list);const q=list[0];if(!q)throw Error('no aftermath resident');
  player.x=q.x;player.y=q.z;vista.landAt(player);P.near=null;after.tick();out.afterQuiet=P.near?.label||null;
  P.foes=[{...base,x:player.x+12,z:player.y}];P.near=null;after.tick();out.afterAwake=P.near?.label||null;return out
 });
 console.log(look,JSON.stringify(r));assert.match(r.quiet,/Talk to/);assert.equal(r.awake,null);for(const k of ['sleeping','dead','distant','fleeing','peaceful','required'])assert.match(r[k],/Talk to/,k);assert.match(r.afterQuiet,/Talk to/);assert.equal(r.afterAwake,null);assert.deepEqual(errors,[]);await ctx.close();
 }}finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)});
