const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {createHash}=require('node:crypto');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
  for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
   const page=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true});page.setDefaultTimeout(90000);page.setDefaultNavigationTimeout(180000);
   const errors=[];page.on('pageerror',e=>errors.push(e.message));
   await page.addInitScript(()=>{
    window.requestAnimationFrame=()=>0;
    if(!sessionStorage.yard){
     sessionStorage.yard='1';
     localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Rin',coins:125,hp:5,gear:{hull:2,sail:3,cannon:2},hull:10,strands:3,reached:{Petalwind:1},last:'Petalwind'}))
    }
   });
   await page.goto('http://127.0.0.1:'+(process.env.PORT||8765)+'/?look='+look,{timeout:90000});
   async function setup(){
    await page.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&!!vista,{},{timeout:60000});
    await page.evaluate(()=>{
     const P=Play;P.fade=middle=>middle();P.tale.leave();P.tale.land=()=>{};
     window.clock=60000;
     window.tickN=(n=3,heading=null,draw=false)=>{
      for(let j=0;j<n;j++){
       for(let i=0;i<24&&P.talking;i++)P.ui.next(true);
       P.foes=[];P.safe=9;
       if(heading!==null){yaw=heading;hold=1;dx=0;dy=-1}else dx=dy=0;
       clock+=33.4;if(draw)frame(clock);else{step(1/30,clock);P.tick(1/30,clock)}
      }
      dx=dy=0
     };
     window.atYard=name=>{
      const island=P.isle(name);if(!island?.port)throw Error(name+' missing real port');
      P.ship.trip=P.ship.deck=P.ship.moor=null;P.ashore(island);tickN();
      if(!P.ship.gangway)throw Error('No physical gangplank at '+name);
      const g=P.ship.gangway;
      P.put(g.x,g.y);tickN();
      const board=P.near?.label;
      for(const r of [8,11,14,17,19])for(let k=0;k<24;k++){
       const x=g.x+r*Math.cos(k*Math.PI/12),y=g.y+r*Math.sin(k*Math.PI/12);
       if(P.footAt(x,y)!==island||vista.blocked(x,y))continue;
       P.put(x,y);tickN();
       if(P.near?.label==='Shipyard')return 'Shipyard'
      }
      throw Error(name+' no yard approach; gangway prompt '+board+' last '+P.near?.label)
     };
     window.walkAboard=()=>{
      const s=P.ship,g=s.gangway;P.put(g.x,g.y);tickN();
      const heading=Math.atan2(s.x-player.x,-(s.y-player.y));
      let n=0;while(!s.aboard&&n++<420)tickN(1,heading);
      tickN();return {aboard:s.aboard,moor:s.moor?.t,near:P.near?.label}
     };
    })
   }
   await setup();
   const tap=name=>page.getByRole('button',{name,exact:true}).tap();
   const option=name=>page.getByRole('button',{name:new RegExp('^'+name)}).tap();
   const pic=async()=>createHash('sha256').update(await page.locator('#yard-model').evaluate(c=>c.toDataURL())).digest('hex');
   assert.equal(await page.evaluate(()=>atYard('Copperlight')),'Shipyard');
   await tap('Shipyard');
   await page.locator('#yard-model').waitFor();
   assert(await page.locator('#yard-model').evaluate(c=>c.width>=150&&c.height>=120));
   if(process.env.SHOTS)await page.locator('#yard-model').screenshot({path:process.env.SHOTS+'/'+look+'-cutter.png'});
   const original=await pic();
   for(const [part,choice] of [['Hull','Trade hull'],['Sails','Twin teal sails'],['Cannons','Plated battery'],['Rudder','Fan rudder'],['Figurehead','Brass lantern'],['Colours','Wine and cream'],['Flag','Chevron']]){
    await tap(part);const before=await pic();await option(choice);assert.notEqual(await pic(),before,part+' preview geometry or paint');
   }
   assert.equal(await page.locator('#yard-cost').textContent(),'142');
   assert(await page.getByRole('button',{name:'Fit changes'}).isDisabled());
   assert.equal(await page.evaluate(()=>Play.save.coins),125);
   assert.equal(await page.evaluate(()=>Play.shipyard.fit().key),0);
   await tap('Compare current');assert.equal(await pic(),original);
   await tap('Show preview');assert.notEqual(await pic(),original);
   await tap('Cannons');await option('Bronze guns');assert.equal(await page.locator('#yard-cost').textContent(),'108');
   if(process.env.SHOTS)await page.screenshot({path:process.env.SHOTS+'/'+look+'-yard.jpg',quality:87});
   await tap('Fit changes');
   assert.deepEqual(await page.evaluate(()=>({coins:Play.save.coins,fit:Play.shipyard.fit().key,h:Play.save.gear.hull,s:Play.save.gear.sail,c:Play.save.gear.cannon})),{coins:17,fit:123,h:2,s:3,c:2});
   await tap('Close shipyard');await page.waitForFunction(()=>!Play.panel,{},{polling:50});
   assert.deepEqual(await page.evaluate(()=>walkAboard()),{aboard:true,moor:1,near:'Go ashore'});
   await page.evaluate(()=>{tickN(2,null,true);Play.keep()});
   if(process.env.SHOTS)await page.screenshot({path:process.env.SHOTS+'/'+look+'-aboard.jpg',quality:87});
   await page.reload({timeout:180000});await setup();
   assert.deepEqual(await page.evaluate(()=>{tickN();return [Play.ship.moor?.t,Play.save.coins,Play.shipyard.fit().key]}),[1,17,123]);
   await tap('Log');await tap('Ship');await tap('Open shipyard');await tap('Hull');assert.match(await page.getByRole('button',{name:/Trade hull/}).textContent(),/Owned/);
   await option('Coastal cutter');await tap('Reset preview');assert.equal(await page.getByRole('button',{name:/Trade hull/}).getAttribute('aria-pressed'),'true');
   await tap('Close shipyard');await page.waitForFunction(()=>!Play.panel,{},{polling:50});
   const other=await page.evaluate(()=>worlds.filter(w=>w.port&&w.name!=='Copperlight').slice(0,2).map(w=>[w.name,atYard(w.name)]));
   assert.equal(other.length,2);assert.deepEqual(other.map(x=>x[1]),['Shipyard','Shipyard']);
   await tap('Shipyard');assert.equal(await page.locator('#yard-wallet').textContent(),'17');
   assert.equal(await page.evaluate(()=>Play.shipyard.fit().key),123);
   await tap('Close shipyard');await page.waitForFunction(()=>!Play.panel,{},{polling:50});
   const many=await page.evaluate(async()=>{const here=Play.land().name,dialog=document.querySelector('#log');for(let i=0;i<20;i++){
    atYard(here);for(let k=0;k<9&&Play.near?.label!=="Shipyard";k++){Play.near=null;tickN()}
    Play.act();if(!dialog.open||!Play.panel)return 'shut at '+i+' '+Play.near?.label;
    const closed=new Promise(resolve=>dialog.addEventListener('close',resolve,{once:true}));
    Play.ui.close();await closed;
   }
    Play.near=null;tickN();Play.act();const c=document.querySelector('#yard-model'),g=c.getContext('webgl2'),q=new Uint8Array(4*c.width*c.height);g.readPixels(0,0,c.width,c.height,g.RGBA,g.UNSIGNED_BYTE,q);const colours=new Set();for(let i=0;i<q.length;i+=64)colours.add(q[i]+','+q[i+1]+','+q[i+2]);Play.ui.close();return [!!vista,!vista?.lost&&c.width>100,colours.size>20]});
   assert.deepEqual(many,[true,true,true],'opening the yard twenty times keeps the world and the preview');
   await page.waitForFunction(()=>!Play.panel,{},{polling:50});
   assert.equal(await page.evaluate(()=>{
    const b=worlds.find(w=>w.port&&Math.hypot(w.port.x,w.port.z)>205);
    Play.ashore(b);Object.assign(player,{x:b.x,y:b.y});tickN();return Play.near?.label==='Shipyard'
   }),false);
   if(look==='painted'){
    const unavailable=await page.evaluate(()=>worlds.filter(w=>w.port).map(w=>{
     try{return atYard(w.name)==='Shipyard'?null:w.name}
     catch(e){return w.name+': '+e.message}
    }).filter(Boolean));
    assert.deepEqual(unavailable,[],'yard prompt beside the gangplank in every actual port, without overriding Board ship')
   }
   assert.deepEqual(errors,[]);
   console.log('PASS',look,width,height,'seven visible changes, affordability, compare, actual gangplank, old gear, embarked reload; ports',other);
   await page.close()
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
