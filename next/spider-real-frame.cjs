const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
 const p=await b.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true}),errors=[],missing=[];
 p.on('pageerror',e=>{errors.push(e.message);console.log('PAGEERROR',e.message)});p.on('console',m=>{if(m.type()==='error'){(/404|Failed to load resource/.test(m.text())?missing:errors).push(m.text());console.log('CONSOLEERROR',m.text().slice(0,500))}});
 await p.addInitScript(()=>{requestAnimationFrame=()=>0;Element.prototype.setPointerCapture=()=>0});
 await p.goto('http://127.0.0.1:8779/?test&look=real',{waitUntil:'commit',timeout:90000});
 await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista,{},{timeout:70000,polling:50}).catch(async e=>{console.log('BOOT',await p.evaluate(()=>({play:typeof Play==='undefined'?null:{on:Play.on,roam:Play.roam},vista:typeof vista!=='undefined'&&!!vista,body:document.body.innerText.slice(0,500)})));throw e});
 const prep=await p.evaluate(async()=>{
  const P=Play,w=P.isle('Test Island'),s=w.sites.find(s=>s.kind==='castle');
  P.panel=P.talking=P.fading=false;P.fade=m=>m();P.tale.leave();P.sea.clear();P.calm=7;P.ship.aboard=false;P.ship.trip=null;P.ship.deck=null;
  player.x=w.x+s.x;player.y=w.y+s.z+130;P.safe=1e6;P.foes=[];yaw=0;pitch=.25;zoom=1.05;hold=50;
  vista.landAt(player);window.ct=20000;frame(ct+=100);$('wash').style.opacity=0;$('note').classList.remove('on');
  const o={id:'qc-real-spider',kind:'spider',x:player.x+6,z:player.y-9,y:P.ground(player.x+6,player.y-9),rot:0,size:1,move:1,wind:0};let list=[o];P.parts.push({combat:true,draw:l=>l.push(...list)});
  window.qcSpider=o;window.findSpider=()=>{let g;vista.stage.group.traverse(q=>{if(q.userData.sculptKind==='spider')g=q});return g};
  for(let i=0;i<60;i++){vista.stage.sync(list,(ct+=33.4)/1000);if(findSpider()?.userData.sculpted)break;await new Promise(r=>setTimeout(r,50))}
  const g=findSpider();if(!g?.userData.sculpted)throw Error('no dressed spider');
  return {dressed:g.userData.sculpted,visible:g.visible};
 });
 console.log('STAGE_READY',prep);
 for(const pose of ['walk','threat-display']){
  const r=await p.evaluate(pose=>{
   qcSpider.pose=[pose,.5];qcSpider.move=pose==='walk'?1:0;qcSpider.wind=pose==='walk'?0:.8;
   const start=performance.now();frame(ct+=100);const elapsed=performance.now()-start,g=findSpider(),meshes=[];$('tip').hidden=true;$('note').classList.remove('on');
   g.traverse(q=>{if(q.isSkinnedMesh)meshes.push(q)});
   const s=meshes[0].skeleton;s.update();
   const finite=s.bones.every(q=>q.quaternion.toArray().every(Number.isFinite));
   const c=document.createElement('canvas');c.width=160;c.height=90;const cx=c.getContext('2d',{willReadFrequently:true});cx.drawImage($('vista'),0,0,160,90);const vals=cx.getImageData(0,0,160,90).data;
   return {dressed:g.userData.sculpted,meshes:meshes.length,joints:s.bones.length,finite,visible:g.visible,elapsed,colors:new Set(Array.from({length:vals.length/4},(_,i)=>vals[i*4]+','+vals[i*4+1]+','+vals[i*4+2])).size}
  },pose);
  assert(r.dressed&&r.meshes===9&&r.joints===28&&r.finite&&r.visible&&r.colors>100);
  console.log('FULL_REAL_FRAME',pose,JSON.stringify(r));
  if(process.env.SHOTS){fs.mkdirSync(process.env.SHOTS,{recursive:true});const c=await p.context().newCDPSession(p),r=await c.send('Page.captureScreenshot',{format:'jpeg',quality:88,fromSurface:true});fs.writeFileSync(process.env.SHOTS+'/'+pose+'.jpg',Buffer.from(r.data,'base64'));await c.detach()}
 }
 assert.deepEqual(errors,[]);console.log('PASS real portrait full rendered frames, missing assets:',missing.length);
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
