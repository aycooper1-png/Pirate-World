const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{
 for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
  const p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true}),errors=[];
  p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});p.on('console',m=>{if(m.type()==='error'){errors.push(m.text());console.log(m.text().slice(0,300))}});
  await p.addInitScript(()=>{window.requestAnimationFrame=()=>0;if(!sessionStorage.deckTest){sessionStorage.deckTest=1;localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Rin',coins:50,hp:5,hull:6}))}});
  const open=async()=>{await p.goto('http://localhost:'+(process.env.PORT||8765)+'/?voyage=adventure&look='+look,{timeout:90000});await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&!!vista&&!!Play.ship?.deckWalk);await p.evaluate(()=>{const P=Play;P.fade=m=>m();P.tale.leave();P.tale.land=()=>{};document.querySelectorAll('dialog[open]').forEach(d=>d.close());P.panel=P.talking=false;$('tip').hidden=true;
   window.ct=20000;window.turn=()=>{P.talking=P.panel=false;step(1/30,ct+=33.34);P.tick(1/30,ct)};window.F=n=>{for(let i=0;i<n;i++)turn();frame(ct+=33.34)};
   window.moveWorld=(x,z,n)=>{yaw=Math.atan2(x,-z);priorInput=null;dx=0;dy=-1;F(n);dy=0;F(1)};
   window.deckTo=(x,z)=>{const S=P.ship;for(let i=0;i<220;i++){const d=S.deck,u=x-d.x,v=z-d.z,dist=Math.hypot(u,v);if(dist<.14){dx=dy=0;F(1);return {x:d.x,z:d.z,y:d.y}}const a=Math.PI/2-S.course,c=Math.cos(a),s=Math.sin(a),wx=u*c+v*s,wz=-u*s+v*c;yaw=Math.atan2(wx,-wz);priorInput=null;dx=0;dy=-Math.min(.85,dist*2);turn()}dx=dy=0;F(1);return {x:S.deck.x,z:S.deck.z,y:S.deck.y}};
   window.holdTo=(x,z)=>{for(let i=0;i<250;i++){const m=P.me(),u=x-m.x,v=z-m.z,dist=Math.hypot(u,v);if(dist<.32){dy=0;F(1);return m}yaw=Math.atan2(u,-v);priorInput=null;dx=0;dy=-Math.min(.72,dist*.9);turn()}dy=0;F(1);return P.me()};})};
  const shot=async n=>{if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/deck-'+look+'-'+n+'.jpg',quality:86,timeout:90000})};
  const tap=async id=>{const e=p.locator(id),r=await e.boundingBox();assert(r,id+' visible');await p.touchscreen.tap(r.x+r.width/2,r.y+r.height/2);await p.evaluate(()=>F(2))};
  await open();
  const start=await p.evaluate(()=>{const P=Play,w=P.isle('Petalwind');for(const k of Object.keys(P.sea.events))P.sea.events[k]=()=>0;P.sea.clear();P.put(w.x,w.y+w.h*1.25+2200);dir=-Math.PI/2;yaw=0;P.ship.sync();F(2);moveWorld(0,-1,25);return {speed:P.ship.speed,label:P.near?.label,course:P.ship.course,x:player.x,y:player.y}});
  assert(start.speed>20&&start.label==='Leave the wheel',JSON.stringify(start));await tap('#act');
  const sail=await p.evaluate(()=>{const P=Play,s=P.ship,x=player.x,y=player.y,d={...s.deck},course=s.course;F(22);return {motion:Math.hypot(player.x-x,player.y-y),delta:Math.abs(P.turn(course,s.course)),deck:{...s.deck},model:vista.deckLocal(),start:d,label:P.near?.label}});
  assert(sail.motion>4&&sail.delta<.04,'keeps course while you leave the wheel');assert(Math.hypot(sail.deck.x-sail.start.x,sail.deck.z-sail.start.z)<.01);assert(Math.abs(sail.deck.y-sail.model[1])<.2,'feet on moving platform');await shot('released');
  await p.evaluate(()=>{Play.sea.clear();$('note').classList.remove('on');F(2)});assert.equal(await p.locator('#hit span').textContent(),'Anchor');await tap('#hit');await p.evaluate(()=>F(45));assert(await p.evaluate(()=>Play.helm.anchor&&Play.ship.speed<1));
  const go=async(x,z)=>{let q=await p.evaluate(([x,z])=>deckTo(x,z),[x,z]);assert(Math.hypot(q.x-x,q.z-z)<.18,JSON.stringify({x,z,q}));return q};
  await go(1.28,-4.75);await go(1.28,-2.45);await shot('stairs');let d=await go(1.28,-1.06);assert(d.y<2.5);await go(1.28,2.7);await go(-1.55,2.7);
  assert.equal(await p.evaluate(()=>Play.near?.label),'Go below deck');await shot('hatch');await tap('#act');
  assert(await p.evaluate(()=>Play.cave?.ownShip&&vista.stage.below?.theme==='hold'));
  assert.equal(await p.evaluate(()=>Play.cave.name),'Captain’s cabin');await shot('cabin');
  const detail=await p.evaluate(()=>{const d=vista.stage.below.detail;if(!d)return null;eyes=false;yaw=0;F(2);const one=d.sides.filter(q=>q.assembly.visible).length,p=d.lights[0].pool.position.clone();F(30);const changed=p.distanceTo(d.lights[0].pool.position);eyes=true;yaw=Math.PI/2;pitch=.10;F(3);return {one,lights:d.lights.length,changed,roof:d.ceiling.visible,both:d.sides.every(q=>q.assembly.visible)}});assert(detail&&detail.one===1&&detail.lights===8&&detail.changed>.01&&detail.roof&&detail.both,JSON.stringify(detail));await shot('cabin-first');await p.evaluate(()=>{eyes=false;yaw=Math.PI;pitch=.42;F(2)});

  const walk=async(x,z)=>{let q=await p.evaluate(([x,z])=>holdTo(x,z),[x,z]);assert(Math.hypot(q.x-x,q.z-z)<.35,JSON.stringify({x,z,q}));return q};
  const dimensions=await p.evaluate(()=>({rooms:Play.cave.rooms,fixtures:Play.cave.plan.fixtures.length,meshCount:vista.stage.below.g.children.length}));
  assert(dimensions.rooms.length===3&&dimensions.fixtures===9&&dimensions.meshCount>=11);
  await walk(8.6,19.35);assert.equal(await p.evaluate(()=>Play.cave.name),'Crew quarters');await shot('bunks');await p.evaluate(()=>{eyes=true;yaw=-Math.PI/2;pitch=.15;F(3)});await shot('bunks-first');await p.evaluate(()=>{eyes=false;F(2)});await walk(8.6,36.55);assert.equal(await p.evaluate(()=>Play.cave.name),'Cargo hold');await shot('cargo');
  const collision=await p.evaluate(()=>{const P=Play,m=P.me();moveWorld(-1,0,40);let n=P.me();return {x:n.x,z:n.z,solid:P.cave.solid(n.x,n.z),before:m.x}});assert(!collision.solid&&collision.x>2.2&&collision.x<collision.before);
  await walk(8.6,36.55);await walk(8.6,4.3);assert.equal(await p.evaluate(()=>Play.near?.label),'Climb back to deck');await tap('#act');assert(await p.evaluate(()=>!Play.cave&&!!Play.ship.deck));
  await tap('#act');assert(await p.evaluate(()=>Play.cave?.ownShip));
  const saved=await p.evaluate(()=>{Play.keep();return JSON.parse(localStorage.getItem('pirate-next.play.v1'))});assert(saved.ownDeck?.below&&saved.ownDeck.anchor);
  await open();await p.evaluate(()=>F(3));let resumed=await p.evaluate(()=>({cave:!!Play.cave,deck:Play.ship.deck,center:{x:player.x,y:player.y},saved:Play.save.ownDeck,anchor:Play.helm.anchor}));assert(!resumed.cave&&resumed.deck&&resumed.anchor,JSON.stringify(resumed));assert(Math.hypot(resumed.center.x-saved.pos.x,resumed.center.y-saved.pos.y)<.03);assert(Math.hypot(resumed.deck.x+1.55,resumed.deck.z-2.7)<.18);await shot('resume');
  await go(1.28,2.7);await go(1.28,-1.06);await go(1.28,-4.75);await go(0,-6.15);assert.equal(await p.evaluate(()=>Play.near?.label),'Take the wheel');await tap('#act');assert(await p.evaluate(()=>Play.ship.aboard&&!Play.ship.deck));assert.deepEqual(errors,[]);console.log('PASS',look,width+'x'+height,'beam/porthole/animated floor light cutaway and first person, full ship/deck navigation, anchor, collision, reload, wheel');await p.close()
 }
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
