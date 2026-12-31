const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{
 for(const [look,width,height] of [['painted',844,390],['real',390,844]].filter(r=>!process.env.LOOK||r[0]===process.env.LOOK)){
 const p=await b.newPage({viewport:{width,height},isMobile:true,hasTouch:true}),errors=[];p.on('pageerror',e=>errors.push(e.message));await p.addInitScript(()=>window.requestAnimationFrame=()=>0);await p.goto((process.env.PW_URL||'http://localhost:8765/')+'?test&look='+look,{timeout:90000});await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&Play.helmTouch,{},{timeout:90000,polling:100});
 const init=await p.evaluate(()=>{const P=Play;P.fade=m=>m();P.ui.close();P.panel=P.talking=false;P.roam=false;const w=P.isle('Petalwind');player.x=w.x;player.y=w.y+w.h*1.25+1450;P.ship.sync();P.ship.aboard=true;P.ship.deck=null;P.ship.trip=null;P.ship.moor=null;P.helm.release();P.ship.course=0;P.helm.setSail(1.5);P.sea.clear();P.safe=999;let ct=30000;window.helmF=(n=1)=>{for(let i=0;i<n;i++){ct+=33.4;P.safe=999;frame(ct)}};helmF();return {active:P.helmTouch.active(),port:P.sea.sideState('port'),starboard:P.sea.sideState('starboard')}});assert(init.active,JSON.stringify(init));
 const wheel=await p.locator('#helm-wheel').boundingBox();assert(wheel.width>=130&&wheel.height>=130);
 const cd=await p.context().newCDPSession(p),wc={x:wheel.x+wheel.width/2,y:wheel.y+wheel.height/2};
 const logical=(c,x,y,id)=>width>height?{x:c.x+x,y:c.y+y,id}:{x:c.x-y,y:c.y+x,id};
 const point=logical(wc,-48,-45,1),moved=logical(wc,12,-58,1);
 assert(point.x>=0&&point.x<width&&point.y>=0&&point.y<height&&moved.x>=0&&moved.x<width&&moved.y>=0&&moved.y<height,JSON.stringify({wheel,point,moved,width,height}));
 const c0=await p.evaluate(()=>Play.ship.course);await cd.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[point]});await cd.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[moved]});
 let steer=await p.evaluate(()=>({rudder:Play.helmTouch.rudder,course:Play.ship.course}));assert(steer.rudder>.4,JSON.stringify(steer));await p.evaluate(()=>helmF(6));let c1=await p.evaluate(()=>Play.ship.course);assert(c1-c0>.05,{c0,c1});await cd.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});assert.equal(await p.evaluate(()=>Play.helmTouch.rudder),0);
 const guns=await p.evaluate(()=>{const P=Play;P.sea.clear();P.ship.course=0;const m=P.me();P.sea.add('cutter',m.x,m.z-120);P.sea.add('cutter',m.x,m.z+130);P.sea.add('cutter',m.x+90,m.z);const before={port:P.sea.sideState('port'),starboard:P.sea.sideState('starboard'),bow:P.sea.sideState('bow')};P.sea.fire('port');const port=P.sea.guns().slice();P.sea.fire('port');P.sea.fire('bow');P.sea.fire('starboard');const all=P.sea.guns().slice();return {before,port:port.map(g=>({side:g.side,gun:g.gun})),all:all.map(g=>({side:g.side,gun:g.gun})),after:{port:P.sea.sideState('port'),starboard:P.sea.sideState('starboard')}}});
 assert(guns.before.port.ready&&guns.before.starboard.ready&&!guns.before.bow.ready);assert.equal(guns.port.length,3);assert.equal(guns.all.length,6);assert(guns.port.every(g=>g.side===1));assert(guns.all.slice(3).every(g=>g.side===-1));assert(!guns.after.port.ready&&!guns.after.starboard.ready);
 await p.evaluate(()=>{const P=Play;P.sea.clear();P.ship.course=0;const m=P.me();P.sea.add('cutter',m.x,m.z-120);helmF()});
 const port=await p.locator('#helm-ring [data-side=port]').boundingBox(),tap={x:port.x+port.width/2,y:port.y+port.height/2,id:2};assert(Math.min(port.width,port.height)>=48);
 await cd.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[point]});await cd.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[moved]});
 await cd.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[moved,tap]});
 assert.equal(await p.evaluate(()=>Play.sea.aimSector),'port');
 const lines=await p.evaluate(()=>{const l=[];Play.parts.find(p=>p.draw&&p.draw.toString().includes('helm-aim-')).draw(l);return l.filter(o=>o.id.startsWith('helm-aim-')).length});assert.equal(lines,15);
 // CDP's partial touchEnd names the finger being released, not the one left down.
 await cd.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[tap]});
 const fingers=await p.evaluate(()=>({rudder:Play.helmTouch.rudder,shots:Play.sea.guns().length}));assert(fingers.rudder>.4&&fingers.shots===3,JSON.stringify(fingers));assert.equal(await p.evaluate(()=>Play.sea.aimSector),null);
 await cd.send('Input.dispatchTouchEvent',{type:'touchCancel',touchPoints:[]});await p.waitForFunction(()=>Play.helmTouch.rudder===0,{},{timeout:2000,polling:50});assert.equal(await p.evaluate(()=>Play.helmTouch.rudder),0);
 await p.evaluate(()=>{const P=Play;P.sea.clear();P.ship.course=0;const m=P.me();P.sea.add('cutter',m.x,m.z-120);helmF()});
 const port2=await p.locator('#helm-ring [data-side=port]').boundingBox(),ring=await p.locator('#helm-ring').boundingBox(),aimTouch={x:port2.x+port2.width/2,y:port2.y+port2.height/2,id:4},cancelTouch={x:ring.x+ring.width/2,y:ring.y+ring.height/2,id:4};
 await cd.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[aimTouch]});assert.equal(await p.evaluate(()=>Play.sea.aimSector),'port');await cd.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[cancelTouch]});assert.equal(await p.evaluate(()=>Play.sea.aimSector),null);
 await cd.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});assert.equal(await p.evaluate(()=>Play.sea.guns().length),0);
 const trim=await p.locator('#helm-trim').boundingBox(),mid=logical({x:trim.x+trim.width/2,y:trim.y+trim.height/2},0,0,3);assert((width>height?trim.width:trim.height)>=64);
 await cd.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[point]});await cd.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[moved]});
 await cd.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[moved,mid]});await cd.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[mid]});
 const trimDual=await p.evaluate(()=>({sail:Play.helm.sail,rudder:Play.helmTouch.rudder}));assert.equal(trimDual.sail,1);assert(trimDual.rudder>.4);
 await cd.send('Input.dispatchTouchEvent',{type:'touchCancel',touchPoints:[]});await p.waitForFunction(()=>Play.helmTouch.rudder===0,{},{timeout:2000,polling:50});assert.equal(await p.evaluate(()=>Play.helmTouch.rudder),0);
 await p.locator('#helm-swap').click();assert(await p.evaluate(()=>document.body.classList.contains('helm-left')));
 const damage=await p.evaluate(()=>{const P=Play;P.sea.clear();P.ship.course=0;const m=P.me(),e=P.sea.add('cutter',m.x,m.z-110,{t:999});e.k={...e.k,v:0};P.sea.fire('port');const tick=P.parts.find(p=>p.tick&&p.tick.toString().includes('sideReload'));for(let i=0;i<45;i++)tick.tick(.0334);return {hp:e.hp,max:e.max,ready:P.sea.sideState('port').ready}});assert(damage.hp<damage.max&&damage.ready,JSON.stringify(damage));
 await p.evaluate(()=>{const P=Play;P.ashore(P.isle('Petalwind'));P.ship.aboard=false;P.ship.deck=null;helmF()});assert(!await p.evaluate(()=>Play.helmTouch.active()));assert(await p.locator('#helm-touch').isHidden());assert.deepEqual(errors,[]);console.log(look,JSON.stringify({steer,c0,c1,guns,fingers,trimDual,lines,damage}));await p.close()
 }
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1})
