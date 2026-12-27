const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{
 for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
  const p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true}),errors=[];
  p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});p.on('console',m=>{if(m.type()==='error'){errors.push(m.text());console.log(m.text().slice(0,300))}});
  await p.addInitScript(()=>{window.requestAnimationFrame=()=>0;if(!sessionStorage.deckTest){sessionStorage.deckTest=1;localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Rin',coins:50,hp:5,hull:6}))}});
  const open=async()=>{await p.goto('http://localhost:'+(process.env.PORT||8765)+'/?voyage=adventure&look='+look,{timeout:90000});await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&!!vista&&!!Play.ship?.deckWalk);await p.evaluate(()=>{const P=Play;P.fade=m=>m();P.tale.leave();P.tale.land=()=>{};document.querySelectorAll('dialog[open]').forEach(d=>d.close());P.panel=P.talking=false;$('tip').hidden=true;
   window.ct=20000;window.turn=()=>{P.talking=P.panel=false;step(1/30,ct+=33.34);P.tick(1/30,ct)};window.F=n=>{for(let i=0;i<n;i++)turn();frame(ct+=33.34)};
   window.moveWorld=(x,z,n)=>{yaw=Math.atan2(x,-z);priorInput=null;dx=0;dy=-1;F(n);dy=0;F(1)};
   window.deckTo=(x,z)=>{const S=P.ship;for(let i=0;i<270;i++){const d=S.deck,u=x-d.x,v=z-d.z,dist=Math.hypot(u,v);if(dist<.14){dx=dy=0;F(1);return {x:d.x,z:d.z,y:d.y}}const a=Math.PI/2-S.course,c=Math.cos(a),s=Math.sin(a),wx=u*c+v*s,wz=-u*s+v*c;yaw=Math.atan2(wx,-wz);priorInput=null;dx=0;dy=-Math.min(.85,dist*2);turn()}dx=dy=0;F(1);return {x:S.deck.x,z:S.deck.z,y:S.deck.y}};
   window.holdTo=(x,z)=>{for(let i=0;i<250;i++){const m=P.me(),u=x-m.x,v=z-m.z,dist=Math.hypot(u,v);if(dist<.32){dy=0;F(1);return m}yaw=Math.atan2(u,-v);priorInput=null;dx=0;dy=-Math.min(.72,dist*.9);turn()}dy=0;F(1);return P.me()};})};
  const shot=async n=>{if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/lookout-'+look+'-'+n+'.jpg',quality:86,timeout:90000})};
  const tap=async id=>{const e=p.locator(id),r=await e.boundingBox();assert(r,id+' visible');await p.touchscreen.tap(r.x+r.width/2,r.y+r.height/2);await p.evaluate(()=>F(2))};
  await open();
  const start=await p.evaluate(()=>{const P=Play,w=P.isle('Petalwind');P.sea.clear();P.put(w.x,w.y+w.h*1.25+2200);dir=-Math.PI/2;yaw=0;P.ship.sync();F(2);moveWorld(0,-1,25);return {speed:P.ship.speed,label:P.near?.label,course:P.ship.course,x:player.x,y:player.y}});
  assert(start.speed>20&&start.label==='Leave the wheel',JSON.stringify(start));await tap('#act');
  const sail=await p.evaluate(()=>{const P=Play,s=P.ship,x=player.x,y=player.y,d={...s.deck},course=s.course;F(22);return {motion:Math.hypot(player.x-x,player.y-y),delta:Math.abs(P.turn(course,s.course)),deck:{...s.deck},model:vista.deckLocal(),start:d,label:P.near?.label}});
  assert(sail.motion>4&&sail.delta<.04,'keeps course while you leave the wheel');assert(Math.hypot(sail.deck.x-sail.start.x,sail.deck.z-sail.start.z)<.01);assert(Math.abs(sail.deck.y-sail.model[1])<.2,'feet on moving platform');await shot('released');

  const go=async(x,z)=>{let q=await p.evaluate(([x,z])=>deckTo(x,z),[x,z]);assert(Math.hypot(q.x-x,q.z-z)<.18,JSON.stringify({x,z,q}));return q};
  await p.evaluate(()=>{const P=Play;P.sea.clear();for(const k of Object.keys(P.sea.events))P.sea.events[k]=()=>0});
  await go(1.28,-4.75);await go(1.28,-1.06);await go(0,-1.1);
  assert.equal(await p.evaluate(()=>Play.near?.label),'Climb to the lookout');await shot('ladder');
  const base=await p.evaluate(()=>({x:player.x,y:player.y,height:Play.ship.deck.y,speed:Play.ship.speed}));await tap('#act');
  assert(await p.evaluate(()=>!!Play.ship.deck.climb));
  await p.evaluate(()=>F(63));const mid=await p.evaluate(()=>({h:Play.ship.deck.y,local:vista.deckLocal(),progress:Play.ship.deck.climb?.t}));assert(mid.h>4&&mid.h<16&&Math.abs(mid.h-mid.local[1])<.15,JSON.stringify(mid));await shot('climbing');
  await p.evaluate(()=>F(90));const top=await p.evaluate(()=>({d:{...Play.ship.deck},x:player.x,y:player.y,local:vista.deckLocal(),label:Play.near?.label}));assert(top.d.level==='lookout'&&top.d.y>16&&Math.abs(top.local[1]-top.d.y)<.18&&Math.hypot(top.x-base.x,top.y-base.y)>10,JSON.stringify(top));assert(top.label==='Climb down');await shot('lookout');
  // Walk around the mast and prove both the rim and mast stop the player.
  await go(.85,-.85);await go(1.1,0);await go(.85,.85);await go(0,1.1);await go(-.85,.85);await go(-1.1,0);await shot('far-rail');
  const edge=await p.evaluate(()=>{const S=Play.ship;deckTo(-3,0);return {radius:Math.hypot(S.deck.x,S.deck.z),y:S.deck.y}});assert(edge.radius<=1.471&&edge.radius>1.3&&edge.y>16,JSON.stringify(edge));
  await go(-1.1,0);await go(-.85,-.85);await go(0,-1.1);
  await p.evaluate(()=>{Play.keep()});await open();await p.evaluate(()=>F(3));const resumed=await p.evaluate(()=>({deck:Play.ship.deck,local:vista.deckLocal()}));assert(resumed.deck.level==='lookout'&&Math.abs(resumed.local[1]-resumed.deck.y)<.18,JSON.stringify(resumed));await shot('reload');
  assert.equal(await p.evaluate(()=>Play.near?.label),'Climb down');await tap('#act');await p.evaluate(()=>F(145));const down=await p.evaluate(()=>({...Play.ship.deck}));assert(!down.level&&!down.climb&&down.y<3,JSON.stringify(down));
  await go(1.28,-1.06);await go(1.28,-4.75);await go(0,-6.15);assert.equal(await p.evaluate(()=>Play.near?.label),'Take the wheel');await tap('#act');assert(await p.evaluate(()=>Play.ship.aboard&&!Play.ship.deck));assert.deepEqual(errors,[]);console.log('PASS',look,width+'x'+height,'moving climb, masthead step/rim, saved lookout, descent and wheel');await p.close()
 }
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
