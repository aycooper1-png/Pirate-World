// Actual fleet dispatcher, real touch actions, scripted joystick movement on the
// continuous geometry (not a natural sea encounter). No hatch teleport.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const configs={
 hearthbell:{board:[[6,14],[22.8,14],[24.4,24],[28.3,26.8]],name:'Bettine Harrow',choice:'Mend my hull',
  down:[[28.3,28.6],[31.3,28.6],[31.3,38]],cargo:[[31.3,46.6],[28.2,46.4],[25,45],[25,35]],other:[[25,27],[26.2,24],[24.5,21],[24.6,16.6],[27,14.6]],up:[[24.6,16.6],[24.5,21],[26.2,24],[25,27],[25,45],[28.2,46.6],[31.3,46.4],[31.3,28.6],[28.3,28.6],[28.3,26.8],[24.4,24],[22.8,14],[5.2,14]]},
 bluecant:{board:[[2,14],[17,14],[14.9,16.5],[14.9,20.8],[18,21.6]],name:'Officer Ada Mere',choice:'Show papers',
  down:[[18,31]],cargo:[[18,39.5],[21.5,39.5],[21.5,44.6],[18,45],[18,48.4]],other:[[18,45],[21.5,44.6],[21.5,39.5],[22,31],[21.5,24.5],[18,22.4],[15.2,20.6],[15.2,17.4],[18,16.8]],up:[[15.2,17.4],[15.2,20.6],[18,22.4],[21.5,24.5],[21.5,39.5],[18,39.5],[18,21.6],[14.9,20.8],[14.9,16.5],[17,14],[1.2,14]]}
};
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{
for(const [look,width,height] of [['painted',844,390],['real',390,844]].filter(v=>!process.env.LOOK||v[0]===process.env.LOOK))for(const id of (process.env.IDS||'hearthbell,bluecant').split(',')){
 const cfg=configs[id],p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true}),errors=[];p.on('pageerror',e=>errors.push(e.message));
 await require('./nodraw.cjs')(p);
 await p.addInitScript(()=>{window.requestAnimationFrame=()=>0;if(!sessionStorage.tradeTest){sessionStorage.tradeTest=1;localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Rin',coins:50,hp:5,hull:3,chapter:99}))}});
 const init=async()=>{await p.goto('http://localhost:'+(process.env.PORT||8765)+'/?voyage=adventure&look='+look,{timeout:90000});await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista&&Play.fleet,{},{polling:100,timeout:90000});
 await p.evaluate(()=>{window.P=Play;document.querySelectorAll('dialog[open]').forEach(d=>d.close());P.panel=P.talking=false;$('tip').hidden=true;P.tale.leave();P.tale.land=()=>{};for(const k of Object.keys(P.sea.events))P.sea.events[k]=()=>0;window.ct=20000;
 window.F=n=>{for(let i=0;i<n;i++){step(1/30,ct+=33.34);P.tick(1/30,ct)}frame(ct+=33.34)};window.go=(x,z)=>{for(let i=0;i<500;i++){const m=P.me(),u=x-m.x,v=z-m.z,d=Math.hypot(u,v);if(d<.3)break;yaw=Math.atan2(u,-v);priorInput=null;dx=0;dy=-Math.min(.9,d*.8);step(1/30,ct+=33.34);P.tick(1/30,ct);if(!P.cave)break}dx=dy=0;if(P.cave)F(1);return P.cave?{x:P.cave.x,y:P.cave.y,z:P.cave.z,level:P.cave.level,label:P.near?.label}:null};
 F(3);window.scene0=vista.stage.below;
 })};
 const to=async path=>p.evaluate(path=>{let q;for(let i=0;i<path.length;i++){const [x,z]=path[i];q=go(x,z);if(i<path.length-1&&(!q||Math.hypot(q.x-x,q.z-z)>.8))throw Error('blocked route '+JSON.stringify({i,x,z,q}))}return q},path);
 const tap=async sel=>{const r=await p.locator(sel).boundingBox();assert(r,sel+' visible');await p.touchscreen.tap(r.x+r.width/2,r.y+r.height/2)};
 const act=async()=>{await tap('#act');await p.waitForTimeout(200);await p.evaluate(()=>F(1))};
 const save=()=>p.evaluate(()=>{P.keep();return {...JSON.parse(localStorage.getItem('pirate-next.play.v1')),_y:P.cave?.y}});
 const reload=async(level,saved)=>{await init();const r=await p.evaluate(()=>({level:P.cave?.level,x:P.cave?.x,y:P.cave?.y,z:P.cave?.z,spoken:P.fleet.active?.spoken,coins:P.save.coins,hull:P.save.hull,interior:!!P.cave?.interior}));assert(r.interior&&r.level===level&&r.spoken&&Math.hypot(r.x-saved.fleetVisit.x,r.z-saved.fleetVisit.z)<.8&&Math.abs(r.y-saved._y)<.4&&r.coins===saved.coins&&r.hull===saved.hull,JSON.stringify({r,saved:saved.fleetVisit}));return r};
 await init();
 const fit=await p.evaluate(id=>{const w=P.isle('Petalwind');P.sea.clear();P.put(w.x,w.y+w.h*1.25+2200);P.ship.sync();P.ship.course=0;P.ship.deck=null;P.helm.anchor=false;P.helm.sail=0;const m=P.me();if(!P.fleet.launch(id,m.x,m.z+48,Math.PI/2))return false;const t=P.fleet.target,d=pirateFleetLayout.vesselProfile(id).clearance+9;for(let i=0;i<90&&!t.ready;i++){player.x=t.x+Math.cos(t.angle)*d;player.y=t.z-Math.sin(t.angle)*d;P.ship.x=player.x;P.ship.y=player.y;P.ship.course=Math.PI/2-t.angle;P.ship.speed=t.speed;F(1)}return t.ready},id);assert(fit);
 await act();await p.waitForFunction(()=>!Play.fading&&Play.cave?.interior,{},{polling:100});await p.evaluate(()=>{F(2);window.scene0=vista.stage.below});
 let q=await to(cfg.board);assert(q?.level==='deck'&&q.label==='Talk to '+cfg.name,JSON.stringify(q));await act();await p.waitForTimeout(750);
 const choice=p.locator('#choices button').filter({hasText:cfg.choice});assert(await choice.isEnabled());await choice.tap();await p.waitForTimeout(500);
 if(id==='bluecant'){assert(await p.locator('#say').isVisible());await tap('#say p');await p.waitForTimeout(350)}
 await p.evaluate(()=>F(2));let s=await save();assert(s.fleetVisit.spoken&&s.fleetVisit.kind===id);if(id==='hearthbell'){assert.equal(s.coins,42);assert.equal(s.hull,6)}else{assert.equal(s.coins,50);assert.equal(s.hull,3)}
 await reload('deck',s);
 if(id==='hearthbell'){await act();await p.waitForTimeout(750);assert(await p.locator('#choices button').filter({hasText:'Mend my hull'}).isDisabled());await p.locator('#choices button').filter({hasText:'Fair winds'}).tap();await p.waitForTimeout(300);await p.evaluate(()=>F(2))}
 q=await to(cfg.down);assert(q?.level==='stairs'&&!/below|back/i.test(q.label||''),JSON.stringify(q));assert(await p.evaluate(()=>vista.stage.below===scene0&&!P.fleet.goBelow()));s=await save();await reload('stairs',s);
 q=await to(cfg.cargo);assert(q?.level==='hold',JSON.stringify(q));assert(await p.evaluate(()=>vista.stage.below===scene0&&!P.fleet.goDeck()));s=await save();await reload('hold',s);
 q=await to(cfg.other);assert(q?.level==='hold',JSON.stringify(q));
 if(id==='hearthbell'){const warm=await p.evaluate(()=>{P.save.hp=1;P.fleet.active.warm=0;P.calm=0;for(let i=0;i<30;i++){P.calm=0;step(1/30,ct+=33.34);P.tick(1/30,ct)}const before=P.save.hp;for(let i=0;i<15;i++){P.calm=0;step(1/30,ct+=33.34);P.tick(1/30,ct)}return {before,after:P.save.hp}});assert.deepEqual(warm,{before:1,after:1.5});}
 assert(await p.evaluate(()=>vista.stage.below===scene0));q=await to(cfg.up);await p.waitForFunction(()=>!Play.fading&&!Play.cave,{},{polling:100,timeout:10000});assert(await p.evaluate(()=>P.ship.aboard&&!P.save.fleetVisit));const finale=await save();assert.equal(finale.coins,id==='hearthbell'?42:50);assert.equal(finale.hull,id==='hearthbell'?6:3);assert.deepEqual(errors,[]);console.log('PASS',look,id,'actual trade/papers, deck stairs hold reload, continuous return, final coins/hull',finale.coins,finale.hull);await p.close()
}
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
