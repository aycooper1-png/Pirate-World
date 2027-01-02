const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{for(const [look,width,height] of [['painted',844,390],['real',390,844]].filter(x=>!process.env.LOOK||x[0]===process.env.LOOK)){
 const p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true}),errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error'){errors.push(m.text());console.log(m.text().slice(0,550))}});
 await p.addInitScript(()=>window.requestAnimationFrame=()=>0);
 await p.goto((process.env.PW_URL||'http://127.0.0.1:8924/')+'?test&look='+look,{waitUntil:'commit'});
 await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista&&Play.ship?.deckWalk,{},{timeout:120000,polling:100});
 await p.evaluate(()=>{const P=Play;P.fade=m=>m();P.tale.leave();P.tale.land=()=>{};P.clearFoes();P.sea.clear();for(const k of Object.keys(P.sea.events))P.sea.events[k]=()=>0;P.talking=P.panel=false;document.querySelectorAll('dialog[open]').forEach(d=>d.close());window.ct=20000;
 window.adv=n=>{for(let i=0;i<n;i++)frame(ct+=33.34)};
 window.moor=()=>{const s=P.ship;P.ashore(P.isle('Tanglewood'));s.sync();if(!s.gangway)throw Error('No Tanglewood berth');P.put(s.x,s.y);s.aboard=true;s.moor={g:s.gangway,x:s.x,y:s.y,course:s.course,t:1};P.helm.anchor=true;s.boardDeck({x:0,z:-6.15});};
 window.pick=(x,z,level,angle,first)=>{const d=pirateCutterInterior.stateAt(level,x,z);if(!d)throw Error('invalid fixture');Object.assign(Play.ship.deck,d,{level:level==='deck'?null:level,face:angle});yaw=angle+Math.PI/2;pitch=.14;eyes=first;zoom=1;adv(20);};
 window.capture=()=>{const c=document.getElementById('vista');return {url:c.toDataURL('image/png'),probe:vista.dryCutterProbe(),cam:vista.cameraProbe(),rays:Play.ship.deck.level==='hold'?vista.holdRayProbe():[]}};
 moor();adv(4);
 });
 for(const [name,level,x,z,angle,first] of [['cabin','hold',0,-4.2,-Math.PI/2,false],['crew','hold',0,.45,-Math.PI/2,false],['cargo','hold',0,4.8,-Math.PI/2,false],['cabin-first','hold',0,-4.2,-Math.PI/2,true],['stairs','stairs',-1.48,1.65,Math.PI/2,false],['deck','deck',-1.55,.85,Math.PI/2,false]].filter(q=>q[0]==='stairs'||q[0]==='deck')){
  const r=await p.evaluate(([x,z,level,angle,first])=>{pick(x,z,level,angle,first);const fixed=capture();vista.dryCutterTest(true);adv(1);const broken=capture();vista.dryCutterTest(false);adv(1);return {fixed,broken}},[x,z,level,angle,first]);
  const path=process.env.SHOTS||'../dry-shots';fs.mkdirSync(path,{recursive:true});for(const k of ['fixed','broken'])fs.writeFileSync(path+'/'+look+'-'+name+'-'+k+'.png',Buffer.from(r[k].url.split(',')[1],'base64'));
  assert(r.fixed.probe.active&&r.fixed.probe.objects>0,JSON.stringify(r.fixed.probe));assert(!r.broken.probe.active);if(level==='hold'&&first)assert(r.fixed.rays.every(q=>q.hit));console.log(look,name,JSON.stringify({probe:r.fixed.probe,cam:r.fixed.cam.hold,ray:r.fixed.rays.length}));
 }
 assert.deepEqual(errors,[]);await p.close();
 }}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
