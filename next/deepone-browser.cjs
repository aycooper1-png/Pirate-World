const assert=require('node:assert/strict'),{chromium}=require('playwright'),fs=require('node:fs');
(async()=>{
const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{for(const [look,width,height] of [['painted',844,390],['real',390,844]].filter(v=>!process.env.LOOK||v[0]===process.env.LOOK)){
 const p=await b.newPage({viewport:{width,height},isMobile:true,hasTouch:true}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(/THREE.*(error|shader)|Unknown actor/i.test(m.text()))errors.push(m.text())});
 await p.addInitScript(()=>{requestAnimationFrame=()=>0;Element.prototype.setPointerCapture=()=>0});
 await p.goto('http://127.0.0.1:'+(process.env.PORT||8767)+'/?test&look='+look,{waitUntil:'commit',timeout:90000});
 await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista,{},{timeout:120000,polling:50});
 await p.evaluate(()=>{const P=Play;P.panel=P.talking=P.fading=false;P.fade=m=>m();$('tip').hidden=true;P.tale.leave();P.save.shown.neck=1;window.ct=2e4;
 window.F=n=>{for(let i=0;i<n;i++){ct+=33.4;step(1/30,ct);P.tick(1/30,ct);P.save.hull=P.hullMax();P.save.hp=P.hearts();P.ship.speed=0}};
 window.e=()=>P.sea.list().find(q=>q.kind==='deepone');window.draw=()=>{const l=[];for(const q of P.parts)q.draw?.(l,1);return l};
 window.render=(q)=>{if(q){yaw=Math.atan2(q.x-player.x,-(q.z-player.y));pitch=.36;zoom=.82;hold=9}$('wash').style.opacity=0;$('note').classList.remove('on');frame(ct+=33.4);const a=[];vista.stage.group.traverse(g=>{if(g.name==='Deep One: biting neck')a.push({y:g.position.y,jaw:g.children[0].children[0].rotation.x});
 if(g.name==='Deep One: abyssal brood maw')a.push({body:g.position.y,open:g.getObjectByName('maw opening').scale.y})});return a};
 P.testing.sea('deepone');F(60)});
 const shot=async name=>{if(!process.env.SHOTS)return;fs.mkdirSync(process.env.SHOTS,{recursive:true});const c=await p.context().newCDPSession(p),r=await c.send('Page.captureScreenshot',{format:'jpeg',quality:86,fromSurface:true});fs.writeFileSync(process.env.SHOTS+'/'+look+'-'+name+'.jpg',Buffer.from(r.data,'base64'));await c.detach()};
 const below=await p.evaluate(()=>{const q=e(),d=draw().find(x=>x.id===q.id);return {kind:d.kind,lift:d.lift,mode:q.mode}});assert(below.kind==='deepone'&&below.lift<0);
 const heads=await p.evaluate(()=>{let n=0;while(e()?.mode!=='heads'&&n++<500)F(1);F(50);let l=Play.sea.list().filter(x=>x.kind==='deephead'),d=draw().filter(x=>x.kind==='deephead');let attempts=0;while(!l.some(x=>x.wind>.75)&&attempts++<220){F(1);l=Play.sea.list().filter(x=>x.kind==='deephead')}const active=l.find(x=>x.wind>.75)||l[0];return {count:l.length,draw:d.length,wind:active.wind,actors:render(active)}});assert(heads.count===4&&heads.draw===4&&heads.wind>.75&&heads.actors.filter(x=>x.jaw!==undefined).length===4&&heads.actors.some(x=>x.jaw>.6),JSON.stringify(heads));await shot('heads');
 const maw=await p.evaluate(()=>{for(const h of Play.sea.list().filter(x=>x.kind==='deephead'))Play.sea.dismiss(h);let n=0;while(e()?.mode!=='maw'&&n++<300)F(1);F(20);const q=e(),d=draw().find(x=>x.id===q.id);return {mode:q.mode,open:q.open,lift:d.lift,wind:q.wind,actors:render(q)}});assert(maw.mode==='maw'&&maw.open===1&&maw.lift===0&&maw.actors.some(x=>x.body===0&&x.open>.7),JSON.stringify(maw));await shot('maw');
 assert.deepEqual(errors,[]);console.log('PASS',look,JSON.stringify({below,heads,maw}));await p.close();
}}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
