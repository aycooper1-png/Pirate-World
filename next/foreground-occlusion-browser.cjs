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
 const fixture=await p.evaluate(()=>camStudy.setup('one'));assert(fixture.foes.length===1);
 const setup=await p.evaluate(()=>{for(let i=0;i<24;i++)camStudy.sample();const P=Play,hero=P.me(),probe=vista.cameraProbe(),x=hero.x+(probe.eye[0]-hero.x)*.38,z=hero.z+(probe.eye[2]-hero.z)*.38;const f=P.spawn('crab',hero.x+35,hero.z,{id:'foreground-crab',size:5,t:999,state:'rest',born:1,hp:99});window.crab=f;window.crabNear=[x,z];for(let i=0;i<5;i++)camStudy.sample();window.crabGroup=()=>vista.stage.group.children.filter(g=>Math.hypot(g.position.x-crab.x,g.position.z-crab.z)<.1).sort((a,b)=>b.children.length-a.children.length)[0];window.crabMaterials=()=>{const g=crabGroup();let m=[];g?.traverse(o=>{if(o.isMesh)for(const v of [].concat(o.material))m.push([v.uuid,v.opacity])});return m};return {eye:probe.eye,hero:[hero.x,hero.z],near:crabNear}});
 await p.waitForFunction(()=>crabGroup()?.userData.sculpted===true,{},{timeout:60000,polling:100});setup.materials=await p.evaluate(()=>{camStudy.sample();return crabMaterials()});
 assert(setup.materials.length);
 await p.evaluate(()=>{[crab.x,crab.z]=crabNear;crab.home={x:crab.x,z:crab.z};crab.t=999});
 let close;for(let i=0;i<20;i++)close=await p.evaluate(()=>{[crab.x,crab.z]=crabNear;return camStudy.sample()});
 console.log(JSON.stringify({look,case:'foreground crab',fade:close.faded,hero:[close.feet,close.head],setup,actor:await p.evaluate(()=>({x:crab.x,z:crab.z,eye:vista.cameraProbe().eye,body:vista.cameraProbe().hero}))}));
 assert.equal(close.faded.some(f=>f.id==='foreground-crab'&&f.alpha<.45),build==='next');
 if(process.env.CANVAS_SHOTS){fs.mkdirSync(process.env.CANVAS_SHOTS,{recursive:true});const u=await p.evaluate(()=>{camStudy.sample();return document.getElementById('vista').toDataURL('image/jpeg',.86)});fs.writeFileSync(process.env.CANVAS_SHOTS+'/'+build+'-'+look+'-crab-near.jpg',Buffer.from(u.split(',')[1],'base64'))}
 await p.evaluate(()=>{const h=Play.me();crab.x=h.x+35;crab.z=h.z;crab.home={x:crab.x,z:crab.z}});
 let far;for(let i=0;i<32;i++)far=await p.evaluate(()=>camStudy.sample());
 const actual=await p.evaluate(()=>crabMaterials());assert(!far.faded.some(f=>f.id==='foreground-crab'));assert.deepEqual(actual,setup.materials);console.log(JSON.stringify({look,build,case:'crab moved away; exact materials restored',count:actual.length}));if(process.env.CANVAS_SHOTS){const u=await p.evaluate(()=>{camStudy.sample();return document.getElementById('vista').toDataURL('image/jpeg',.86)});fs.writeFileSync(process.env.CANVAS_SHOTS+'/'+build+'-'+look+'-crab-far.jpg',Buffer.from(u.split(',')[1],'base64'))}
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
