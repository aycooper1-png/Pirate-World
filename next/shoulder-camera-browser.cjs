// Run against two local served builds, before instrumented with the same
// shoulderProbe (read-only), and this proposal. Optional SHOTS folder.
const {chromium}=require('playwright'),fs=require('node:fs');
const assert=require('node:assert/strict');
const base=process.env.PW_URL||'http://127.0.0.1:8880/';
const setups=[['painted',844,390],['real',390,844]].filter(s=>!process.env.LOOK||s[0]===process.env.LOOK);
const locations=(process.env.SCENES||'lane,court,meadow,one,three,bracken').split(',');
const inside=(a,b)=>a.front&&b.front&&Math.abs(a.x)<.98&&Math.abs(b.x)<.98&&Math.abs(a.y)<.98&&Math.abs(b.y)<.98;
const dot=(a,b)=>Math.max(-1,Math.min(1,a.reduce((s,e,i)=>s+e*b[i],0)));
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{for(const [look,width,height] of setups)for(const build of (process.env.BUILDS||'before,next').split(',')){
 const p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true});let errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});await p.addInitScript(()=>window.requestAnimationFrame=()=>0);
 await p.goto(base+build+'/?test&look='+look,{timeout:90000});await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista?.shoulderProbe,{},{timeout:90000,polling:100});
 const init=await p.evaluate(()=>{
  const P=Play,w=P.isle('Petalwind');P.fade=m=>m();P.tale.leave();P.tale.land=()=>{};P.ashore(w);P.testing.take(null);document.querySelectorAll('dialog[open]').forEach(d=>d.close());P.ui.close();P.panel=P.talking=false;P.clearFoes();P.shots=[];P.goal=null;P.safe=999;P.ship.aboard=false;P.focus.release();
  let ct=20000;const F=()=>{ct+=33.4;P.safe=999;frame(ct)};
  F();const origin={x:player.x,z:player.y};let lane,meadow;
  for(let r=6;r<700&&(!lane||!meadow);r+=6)for(let a=0;a<32&&(!lane||!meadow);a++){
   const d=a*Math.PI/16,x=origin.x+r*Math.cos(d),z=origin.z+r*Math.sin(d);if(islandAt(x,z)!==w||!vista.free(x,z))continue;
   let wall=null;for(let k=0;k<12&&!wall;k++){const angle=k*Math.PI/6;for(let n=5;n<=15;n+=2)if(vista.walled(x+n*Math.cos(angle),z+n*Math.sin(angle),.3)){wall={angle,n};break}}
   if(wall&&!lane)lane={x,z,yaw:wall.angle-Math.PI/2};if(!wall&&!meadow&&r>170&&w.sites.every(s=>Math.hypot(x-w.x-s.x,z-w.y-s.z)>90)){let clear=true;for(let k=0;k<12;k++)for(let d=8;d<=42;d+=8)if(vista.walled(x+d*Math.cos(k*Math.PI/6),z+d*Math.sin(k*Math.PI/6),.3))clear=false;if(clear)meadow={x,z,yaw:0}};
  }
  const ti=P.isle('Test Island'),s=ti.sites.find(s=>s.kind==='castle'),court={x:ti.x+s.x,z:ti.y+s.z+8,yaw:0};
  const locations={lane,meadow,court,fade:{x:ti.x+s.x-7,z:ti.y+s.z+31,yaw:0}};
  window.camStudy={
   setup:name=>{
    P.brackenFight?.stop();P.clearFoes();P.shots=[];P.focus.release();P.panel=P.talking=false;P.goal=null;P.tale.leave();P.tale.land=()=>{};P.ashore(['lane','meadow','one','three'].includes(name)?w:ti);
    const at=locations[name]||(['one','three'].includes(name)?{...meadow,x:meadow.x,z:meadow.z}:court);if(!at)throw Error('missing fixture '+name);P.put(at.x,at.z);yaw=at.yaw;pitch=.185;zoom=1;eyes=false;dir=yaw-Math.PI/2;vista.landAt(player);F();
    if(name==='one'||name==='three'){const n=name==='one'?1:3;for(let i=0;i<n;i++){const f=P.spawn('cutter',at.x+(i===0?0:i===1?-7:7),at.z-12-(i?4:0),{t:99,state:'rest',born:1,hp:99,home:{x:at.x,z:at.z-12}});if(f){f.t=99;f.hp=99}}}
    if(name==='bracken'||name==='bracken-close'){P.brackenFight.start(ti.x+s.x,ti.y+s.z);F();if(name==='bracken-close'){const f=P.foes.find(f=>f.id==='old-bracken');if(f){P.put(f.x,f.z+14);yaw=0;dir=-Math.PI/2;F()}}}
    if(['one','three','bracken','bracken-close'].includes(name))P.focus.next();
    return {at,foes:P.foes.map(f=>({id:f.id,x:f.x,z:f.z,size:f.size})),land:P.land()?.name};
   },
   sample:()=>{F();const q=vista.shoulderProbe(P.foes);return {...q,lock:!!P.focus.lock,foeCount:P.foes.length,heroGround:P.ground(player.x,player.y)}}
  };
  return {lane,meadow,court};
 });
 assert(init.lane&&init.meadow,'missing actual Petalwind fixtures');
 for(const name of locations){
  const fixture=await p.evaluate(n=>camStudy.setup(n),name),samples=[];
  for(let i=0;i<12;i++)samples.push(await p.evaluate(()=>camStudy.sample()));
  const s=samples.at(-1),pct=100*Math.abs(s.head.y-s.feet.y)/2,horizon=50-50*s.horizon;
  const show=samples.filter(q=>inside(q.feet,q.head)&&(!q.foes.length||inside(q.foes[0].feet,q.foes[0].head))).length;const all=samples.filter(q=>inside(q.feet,q.head)&&q.foes.every(f=>inside(f.feet,f.head))).length;
  const turn=Math.max(0,...samples.slice(1).map((q,i)=>Math.acos(dot(q.direction,samples[i].direction))*180/Math.PI/.0334));
  assert(samples.every(q=>!q.boom||q.boom.length<=q.boom.clear+.026),'camera boom exceeded physical clearance');
  const row={build,look,width,height,name,fixture,captainPct:+pct.toFixed(1),captainXPct:+(50+50*(s.head.x+s.feet.x)/2).toFixed(1),foeXPct:s.foes[0]?+(50+50*(s.foes[0].head.x+s.foes[0].feet.x)/2).toFixed(1):null,faded:s.faded||[],horizonPct:+horizon.toFixed(1),bothVisible:show+'/'+samples.length,allVisible:all+'/'+samples.length,maxTurnDegPerSec:+turn.toFixed(1),boomHitFrames:samples.filter(q=>q.boom?.hit!=null).length,profile:s.profile};
  console.log(JSON.stringify(row));
  if(process.env.CANVAS_SHOTS){fs.mkdirSync(process.env.CANVAS_SHOTS,{recursive:true});const url=await p.evaluate(()=>{camStudy.sample();return (document.getElementById('vista').hidden?document.getElementById('view'):document.getElementById('vista')).toDataURL('image/jpeg',.86)});fs.writeFileSync(process.env.CANVAS_SHOTS+'/'+build+'-'+look+'-'+name+'.jpg',Buffer.from(url.split(',')[1],'base64'))}
  if(process.env.SHOTS){fs.mkdirSync(process.env.SHOTS,{recursive:true});const c=await p.context().newCDPSession(p);try{const snap=await c.send('Page.captureScreenshot',{format:'jpeg',quality:87,fromSurface:true,captureBeyondViewport:false});fs.writeFileSync(process.env.SHOTS+'/'+build+'-'+look+'-'+name+'.jpg',Buffer.from(snap.data,'base64'))}finally{await c.detach()}}
 }
 if(process.env.FADE_CHECK&&build==='next'){
  const baseline=await p.evaluate(()=>{camStudy.setup('court');for(let i=0;i<6;i++)camStudy.sample();const b=Play.isle('Test Island'),s=b.sites.find(s=>s.kind==='castle'),x=b.x+s.x-7,z=b.y+s.z+38;window.fadeFixture=()=>{const g=vista.stage.group.children.find(g=>Math.hypot(g.position.x-x,g.position.z-z)<.1);if(!g)return null;const mats=[];g.traverse(m=>{if(m.isMesh&&m.material)for(const v of [].concat(m.material))mats.push([v.uuid,v.opacity,v.transparent,v.depthWrite])});return mats};return fadeFixture()});
  assert(baseline?.length,'clear sign not present');await p.evaluate(()=>{const b=Play.isle('Test Island'),s=b.sites.find(s=>s.kind==='castle');Play.put(b.x+s.x-7,b.y+s.z+31);yaw=0;pitch=.185;dir=-Math.PI/2});let faded;for(let i=0;i<16;i++)faded=await p.evaluate(()=>camStudy.sample());assert(faded.faded.some(f=>f.id==='test-clear'&&f.alpha<.3),JSON.stringify(faded.faded));const during=await p.evaluate(()=>fadeFixture());assert(during.some(m=>m[1]<.4&&!m[3]));await p.evaluate(()=>{yaw=Math.PI;dir=yaw-Math.PI/2});for(let i=0;i<36;i++)await p.evaluate(()=>camStudy.sample());const restored=await p.evaluate(()=>fadeFixture());assert.deepEqual(restored,baseline);console.log(JSON.stringify({look,fade:'actual sign original material objects fully restored',materials:baseline.length,alpha:faded.faded.find(f=>f.id==='test-clear').alpha}));
 }
 if(process.env.MOTION&&build==='next'){
  await p.evaluate(()=>camStudy.setup('meadow'));
  const before=await p.evaluate(()=>camStudy.sample()),started=await p.evaluate(()=>{Play.rollRest=0;Play.wait=0;return Play.rollStart(0,false,[1,0])});assert(started);
  const samples=[];for(let i=0;i<18;i++)samples.push(await p.evaluate(()=>camStudy.sample()));
  assert(await p.evaluate(()=>!Play.dodge));assert(samples.every(q=>q.eye.every(Number.isFinite)&&q.direction.every(Number.isFinite)&&q.feet.front&&q.head.front));
  const maxStep=Math.max(...samples.slice(1).map((q,i)=>Math.hypot(...q.eye.map((v,j)=>v-samples[i].eye[j]))));const maxAngle=Math.max(...samples.slice(1).map((q,i)=>Math.acos(dot(q.direction,samples[i].direction))*180/Math.PI));
  assert(maxStep<6&&maxAngle<22,JSON.stringify({maxStep,maxAngle}));
  const cd=await p.context().newCDPSession(p),start={x:width*.68,y:height*.35,id:9},end={x:width>height?start.x+25:start.x,y:width>height?start.y:start.y+25,id:9};await cd.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[start]});await cd.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[end]});await cd.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});const touched=await p.evaluate(()=>camStudy.sample());assert(touched.direction.every(Number.isFinite));assert(Math.acos(dot(samples.at(-1).direction,touched.direction))>.005);
  console.log(JSON.stringify({look,motion:'roll + touch look',frames:samples.length,maxStep,maxAngle,touchTurn:Math.acos(dot(samples.at(-1).direction,touched.direction))*180/Math.PI}));
  // Find an actual climbable world obstacle, then exercise the normal game's
  // vault state/path from the same start/end. This is a staged vault, not
  // a claim that a natural thumb approach was tested.
  const v=await p.evaluate(()=>{camStudy.setup('lane');const P=Play,b=P.land(),m=P.me();for(let r=0;r<=20;r+=3)for(let i=0;i<16;i++){let x=m.x+r*Math.cos(i*Math.PI/8),z=m.z+r*Math.sin(i*Math.PI/8);if(!vista.free(x,z)||islandAt(x,z)!==b)continue;for(let j=0;j<16;j++)for(let d=5;d<=20;d+=3){const a=j*Math.PI/8,u=x+d*Math.cos(a),q=z+d*Math.sin(a);if(islandAt(u,q)!==b||!vista.free(u,q))continue;const c=vista.climb(x,z,u,q,false);if(!c||Math.max(c.lift||0,c.top||0)<.5)continue;P.put(x,z);yaw=a+Math.PI/2;dir=a;window.beginStagedVault=()=>{P.vault={x,y:z,u,v:q,t:0};if(c.lift<=8.5){airLift=Math.max(3.4,c.lift+.3);P.vault.T=.42+(airLift-3.4)*.06}else Object.assign(P.vault,{wall:c,h:0,T:.6+c.top*.042});airFor=jumpTime=P.vault.T;return P.vault.T};return {x,z,u,q,top:c.top,lift:c.lift}}}return null});
  if(v){for(let i=0;i<16;i++)await p.evaluate(()=>camStudy.sample());const initial=await p.evaluate(()=>camStudy.sample());v.T=await p.evaluate(()=>beginStagedVault());const frames=[initial];for(let i=0;i<Math.ceil(v.T/.0334)+5;i++)frames.push(await p.evaluate(()=>camStudy.sample()));assert(frames.every(q=>q.eye.every(Number.isFinite)&&q.direction.every(Number.isFinite)&&q.feet.front&&q.head.front));assert(await p.evaluate(()=>!Play.vault));const maxStep=Math.max(...frames.slice(1).map((q,i)=>Math.hypot(...q.eye.map((x,j)=>x-frames[i].eye[j]))));console.log(JSON.stringify({look,motion:'staged real obstacle vault',v,frames:frames.length,maxStep}));assert(maxStep<8)}else console.log(JSON.stringify({look,motion:'vault',skipped:'no reachable climbable obstacle in scanned lane'}));

 }
 assert.deepEqual(errors,[]);await p.close();
}}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
