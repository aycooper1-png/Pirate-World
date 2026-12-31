const assert=require('node:assert/strict'),{chromium}=require('playwright'),fs=require('node:fs');
(async()=>{
const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{for(const [look,width,height] of [['painted',844,390],['real',390,844]].filter(v=>!process.env.LOOK||v[0]===process.env.LOOK)){
 const p=await b.newPage({viewport:{width,height},isMobile:true,hasTouch:true}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(/THREE.*(error|shader)|Unknown actor/i.test(m.text()))errors.push(m.text())});
 await p.addInitScript(()=>{requestAnimationFrame=()=>0;Element.prototype.setPointerCapture=()=>0});
 await p.goto('http://127.0.0.1:'+(process.env.PORT||8765)+'/?test&look='+look,{waitUntil:'commit',timeout:90000});
 await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista,{},{timeout:120000,polling:50});
 await p.evaluate(()=>{const P=Play;P.panel=P.talking=P.fading=false;P.fade=m=>m();$('tip').hidden=true;P.tale.leave();P.save.shown.neck=1;window.ct=2e4;
 window.F=n=>{for(let i=0;i<n;i++){ct+=33.4;step(1/30,ct);P.tick(1/30,ct);P.save.hull=P.hullMax();P.save.hp=P.hearts();P.ship.speed=0}};
 window.e=()=>P.sea.list().find(q=>q.kind==='squidshark');window.draw=()=>{const l=[];for(const q of P.parts)q.draw?.(l,1);return l};
 window.render=()=>{const q=e();if(q){yaw=Math.atan2(q.x-player.x,-(q.z-player.y))+.18;pitch=q.mode==='belly'?.62:.25;zoom=.72;hold=9}$('wash').style.opacity=0;$('note').classList.remove('on');frame(ct+=33.4);const g=vista.stage.group.getObjectByName('Squid shark: three-tailed abyssal hunter');return g?{y:g.position.y,root:g.children[0].rotation.z,cups:g.children[0].children.filter(x=>x.isInstancedMesh&&x.count===18).length,visible:g.visible}:null};
 P.testing.sea('squidshark');F(60)});
 const shot=async name=>{if(!process.env.SHOTS)return;fs.mkdirSync(process.env.SHOTS,{recursive:true});const c=await p.context().newCDPSession(p),r=await c.send('Page.captureScreenshot',{format:'jpeg',quality:86,fromSurface:true});fs.writeFileSync(process.env.SHOTS+'/'+look+'-'+name+'.jpg',Buffer.from(r.data,'base64'));await c.detach()};
 const under=await p.evaluate(()=>{const o=e(),l=draw(),d=l.find(q=>q.id===o.id);return {mode:o.mode,under:o.under,lift:d.lift,kind:d.kind,lure:l.some(q=>q.id===o.id+'lu')}});assert(under.kind==='squidshark'&&under.under&&under.lift<0&&under.lure,JSON.stringify(under));
 const leap=await p.evaluate(()=>{let n=0;while(e()?.mode!=='aim'&&n++<500)F(1);while(e()?.under&&n++<650)F(1);F(9);const q=e(),d=draw().find(x=>x.id===q.id);return {mode:q.mode,lift:q.lift,draw:d.lift,mesh:render()}});assert(leap.mode==='aim'&&leap.lift>15&&Math.abs(leap.draw-leap.lift)<.01&&leap.mesh?.cups===3&&leap.mesh.y>15,JSON.stringify(leap));await shot('leap');
 const peak=await p.evaluate(()=>{F(12);const q=e(),d=draw().find(x=>x.id===q.id);return {lift:q.lift,draw:d.lift,mesh:render()}});assert(peak.lift>40&&Math.abs(peak.draw-peak.lift)<.01&&peak.mesh.y>40,JSON.stringify(peak));await shot('apex');
 const belly=await p.evaluate(()=>{let n=0;while(e()?.mode==='aim'&&n++<100)F(1);const was=e()?.mode;let tails=Play.sea.list().filter(x=>x.owner===e());for(const a of tails)Play.sea.dismiss(a);while(e()?.mode!=='belly'&&n++<200)F(1);const q=e(),d=draw().find(x=>x.id===q.id);return {was,tails:tails.length,mode:q.mode,open:q.open,lift:d.lift,mesh:render()}});assert(belly.mode==='belly'&&belly.open&&belly.lift===0&&Math.abs(belly.mesh.root-Math.PI)<.14,JSON.stringify(belly));await shot('belly');
 assert.deepEqual(errors,[]);console.log('PASS',look,JSON.stringify({under,leap,peak,belly}));await p.close();
}}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
