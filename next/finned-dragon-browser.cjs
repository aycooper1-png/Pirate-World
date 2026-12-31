const assert=require('node:assert/strict'),{chromium}=require('playwright'),fs=require('node:fs');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{for(const [look,width,height] of [['painted',844,390],['real',390,844]].filter(v=>!process.env.LOOK||v[0]===process.env.LOOK)){
 const p=await b.newPage({viewport:{width,height},isMobile:true,hasTouch:true}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(/THREE.*(error|shader)|Unknown actor/i.test(m.text()))errors.push(m.text())});
 await p.addInitScript(()=>{requestAnimationFrame=()=>0;Element.prototype.setPointerCapture=()=>0});
 await p.goto('http://127.0.0.1:'+(process.env.PORT||8770)+'/?test&look='+look,{waitUntil:'commit',timeout:90000});
 await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista,{},{timeout:120000,polling:50});
 await p.evaluate(()=>{const P=Play;P.panel=P.talking=P.fading=false;P.fade=m=>m();$('tip').hidden=true;P.tale.leave();window.ct=2e4;
 window.F=n=>{for(let i=0;i<n;i++){ct+=33.4;step(1/30,ct);P.tick(1/30,ct);P.save.hull=P.hullMax();P.save.hp=P.hearts();P.ship.speed=0}};
 window.e=()=>P.sea.list().find(q=>q.kind==='finned');window.draw=()=>{const l=[];for(const q of P.parts)q.draw?.(l,1);return l};
 window.render=q=>{yaw=Math.atan2(q.x-player.x,-(q.z-player.y));pitch=.35;zoom=.74;hold=9;$('wash').style.opacity=0;$('note').classList.remove('on');frame(ct+=33.4);let a={arcs:0};vista.stage.group.traverse(g=>{if(g.name==='Finned dragon: red coil arc')a.arcs++;if(g.name==='Finned dragon: red-sailed storm dancer'){const h=g.children.at(-1);a.headY=h.position.y;a.jaw=h.children[0].rotation.x}});return a;};
 P.testing.sea('finned');F(60)});
 const shot=async name=>{if(!process.env.SHOTS)return;fs.mkdirSync(process.env.SHOTS,{recursive:true});const c=await p.context().newCDPSession(p),r=await c.send('Page.captureScreenshot',{format:'jpeg',quality:86,fromSurface:true});fs.writeFileSync(process.env.SHOTS+'/'+look+'-'+name+'.jpg',Buffer.from(r.data,'base64'));await c.detach()};
 const coil=await p.evaluate(()=>{const q=e(),d=draw();return {mode:q.mode,body:d.find(x=>x.id===q.id).kind,arcs:d.filter(x=>x.kind==='dragoncoil').length,render:render(q)}});assert(coil.mode==='coil'&&coil.body==='finneddragon'&&coil.arcs===8&&coil.render.arcs===8&&coil.render.headY>8,JSON.stringify(coil));await shot('coil');
 const breath=await p.evaluate(()=>{let n=0;while(e()?.mode!=='breath'&&n++<500)F(1);F(29);const q=e();return {mode:q.mode,wind:q.wind,render:render(q)}});assert(breath.mode==='breath'&&breath.wind>.9&&breath.render.jaw>.7,JSON.stringify(breath));await shot('breath');
 const spent=await p.evaluate(()=>{let n=0;while(e()?.mode!=='spent'&&n++<250)F(1);F(7);const q=e();return {mode:q.mode,open:q.open,render:render(q)}});assert(spent.mode==='spent'&&spent.open===1&&spent.render.headY<5&&spent.render.jaw===.12,JSON.stringify(spent));await shot('spent');
 assert.deepEqual(errors,[]);console.log('PASS',look,JSON.stringify({coil,breath,spent}));await p.close();
}}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
