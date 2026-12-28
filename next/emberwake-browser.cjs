const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{
for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
 const p=await b.newPage({viewport:{width,height},isMobile:true,hasTouch:true}),errors=[];
 p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
 await p.addInitScript(()=>{window.requestAnimationFrame=()=>0;if(!sessionStorage.emberTest){sessionStorage.emberTest=1;localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,flags:{spared:1},name:'Rin',coins:50,hp:5,hull:6}))}});
 const open=async()=>{await p.goto('http://localhost:'+(process.env.PORT||8765)+'/?voyage=adventure&look='+look,{timeout:90000});await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&typeof vista!=='undefined'&&!!Play.emberwake);await p.evaluate(()=>{const P=Play;P.fade=m=>m();P.tale.leave();P.tale.land=()=>{};document.querySelectorAll('dialog[open]').forEach(d=>d.close());P.panel=P.talking=false;$('tip').hidden=true;$('say').hidden=true;window.ct=2e4;
 window.F=(n,draw=true)=>{for(let i=0;i<n;i++){P.panel=P.talking=false;step(1/30,ct+=33.4);P.tick(1/30,ct)}if(draw)frame(ct+=34)};
 window.actors=()=>{let l=[];for(const part of P.parts)part.draw?.(l,P.time);return l};
 window.findOpen=(b=P.isle('Coconut Cay'))=>{P.tale.leave();P.ashore(b);P.foes=[];P.sea.clear();F(2);let s=P.shore(b);for(let r=12;r<220;r+=8)for(let a=0;a<24;a++){let x=s.x+Math.cos(a*Math.PI/12)*r,z=s.y+Math.sin(a*Math.PI/12)*r;if(islandAt(x,z)!==b||vista.solid(x,z,2.0))continue;for(let j=0;j<16;j++){let h=j*Math.PI/8,ok=true,old={x,z};for(let d=.5;d<36;d+=.5){let q={x:x+Math.sin(h)*d,z:z-Math.cos(h)*d};if(islandAt(q.x,q.z)!==b||vista.solid(q.x,q.z,1.2)||Math.abs(P.ground(q.x,q.z)-P.ground(old.x,old.z))>=.8){ok=false;break}old=q}if(ok){P.put(x,z);yaw=h;dir=Math.atan2(-Math.cos(h),Math.sin(h));P.cutlassBalance=100;P.emberwake.reset();P.safe=0;F(1);return {x,z,h}}}}throw Error('no open route')};
 })};
 const shot=async n=>{if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/ember-'+look+'-'+n+'.jpg',quality:85,timeout:90000})};
 const tap=async id=>{const r=await p.locator(id).boundingBox();assert(r,id+' visible');await p.touchscreen.tap(r.x+r.width/2,r.y+r.height/2);await p.evaluate(()=>F(1))};
 await open();
 const point=await p.evaluate(()=>{const P=Play;P.ashore(P.isle('Coconut Cay'));F(3);const q=actors().find(o=>o.id==='stray-ember');if(!q)return null;P.put(q.x,q.z);F(3);return {x:q.x,z:q.z,label:P.near?.label}});
 assert(point?.label==='Take Emberwake',JSON.stringify(point));await shot('find');await tap('#act');assert.equal(await p.evaluate(()=>Play.save.stray.id),'emberwake');assert.equal(await p.locator('#copper-action span').textContent(),'Flame');
 const start=await p.evaluate(()=>findOpen());const foe=await p.evaluate(({x,z,h})=>{const P=Play,f=P.spawn('cutter',x+Math.sin(h)*13,z-Math.cos(h)*13,{hp:25,stay:1});f.state='rest';f.t=9;return f.id},start);
 const before=await p.evaluate(()=>({hp:Play.save.hp,cost:Play.emberwake.cost(),balance:Play.cutlassBalance}));
 await tap('#copper-action');const cast=await p.evaluate(()=>({mode:Play.emberwake.active?.mode,balance:Play.cutlassBalance,body:actors().some(o=>o.id==='ember-body'),uses:Play.save.stray.uses}));assert(cast.mode==='rush'&&cast.body&&cast.uses===1&&cast.balance<=before.balance-before.cost+1,JSON.stringify(cast));
 await p.evaluate(()=>F(8));await shot('rush');let evade=await p.evaluate(()=>{const P=Play,f=P.foes[0],hp=P.save.hp;P.safe=0;return {hurt:P.hurt(1,'ordinary blade',{from:f}),hp:P.save.hp,before:hp,active:!!P.emberwake.active}});assert(evade.hurt===false&&evade.hp===evade.before&&evade.active);
 await p.evaluate(()=>F(25));const end=await p.evaluate(id=>{const P=Play,m=P.me(),f=P.foes.find(f=>f.id===id);return {m,hp:f?.hp,patches:P.emberwake.patches.length,active:!!P.emberwake.active}},foe);assert(Math.hypot(end.m.x-start.x,end.m.z-start.z)>12&&end.patches>=3&&end.hp<25&&!end.active,JSON.stringify(end));
 if(!process.env.BASELINE){
  const art=await p.evaluate(()=>{
   const patches=vista.stage.group.children.filter(g=>g.name==='Emberwake ground fire');
   return {count:patches.length,geometry:patches.every(g=>g.children.length===2&&g.getObjectByName('Scorched rim')&&g.getObjectByName('Flame tongues and sparks')&&g.children.every(m=>m.geometry.attributes.position.array.every(Number.isFinite)))};
  });
  assert(art.count>=3&&art.count<=24&&art.geometry,JSON.stringify(art));
 }
 await shot('trail');
 const place=await p.evaluate(()=>findOpen());await p.evaluate(({x,z,h})=>{const P=Play,radius=P.emberwake.cost()>20?18.36:27,selected=[];for(let i=0;i<2;i++){let point;for(let j=0;j<24;j++){const a=h+j*Math.PI/12,d=radius*[.28,.77][i],q={x:x+Math.sin(a)*d,z:z-Math.cos(a)*d};if(P.copperflash.clear({x,z},q)&&selected.every(v=>Math.abs(P.turn(v.a,a))>1.4)){point={...q,a};break}}if(!point)throw Error('no clear separated target');selected.push(point);const f=P.spawn('cutter',point.x,point.z,{hp:28,stay:1});f.state='rest';f.t=9}},place);
 const r=await p.locator('#copper-action').boundingBox(),at={x:r.x+r.width/2,y:r.y+r.height/2},cd=await p.context().newCDPSession(p);
 await cd.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[at]});await p.waitForTimeout(460);await cd.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await p.evaluate(()=>F(22));const storm=await p.evaluate(()=>({mode:Play.emberwake.active?.mode,waves:Play.emberwake.active?.wave,patches:Play.emberwake.patches.length,balance:Play.cutlassBalance}));assert(storm.mode==='hearth'&&storm.waves>=2&&storm.patches>5,JSON.stringify(storm));await shot('hearthstorm');
 await p.evaluate(()=>F(25));const finished=await p.evaluate(()=>({active:!!Play.emberwake.active,hps:Play.foes.map(f=>f.hp),patches:Play.emberwake.patches.length}));assert(!finished.active&&finished.hps.every(x=>x<28)&&finished.patches>8,JSON.stringify(finished));
 await p.evaluate(()=>findOpen());const weather=await p.evaluate(()=>{const P=Play,b=P.land(),was=b.weather;b.weather='rain';let cost=P.emberwake.cost();b.weather=was;return cost});assert(weather===29);
 await tap('#copper-action');const counter=await p.evaluate(()=>{const P=Play;P.safe=0;const hp=P.save.hp,f={kind:'ice',x:P.me().x,z:P.me().z+2};const hit=P.hurt(1,'ice water',{from:f});return {hit,before:hp,hp:P.save.hp,active:!!P.emberwake.active}});assert(counter.hit&&counter.hp<counter.before&&!counter.active,JSON.stringify(counter));
 await p.evaluate(()=>{Play.keep()});await open();assert.equal(await p.evaluate(()=>Play.save.stray.id),'emberwake');const lost=await p.evaluate(()=>{const P=Play;P.safe=0;P.hurt(99,'defeat');F(4);return {id:P.save.stray.id,lost:P.save.stray.lostId,site:P.save.stray.site,active:!!P.emberwake.active}});assert(!lost.id&&lost.lost==='emberwake'&&lost.site&&!lost.active,JSON.stringify(lost));
 assert.deepEqual(errors,[]);console.log('PASS',look,width+'x'+height,'found/taken, real touch rush and transformed body, hit, ordinary evade, hot trail, held three-front storm, rain cost, ice counter, save and loss');await p.close()
}
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
