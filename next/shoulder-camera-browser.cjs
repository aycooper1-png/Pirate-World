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
  for(let r=6;r<180&&(!lane||!meadow);r+=4)for(let a=0;a<32&&(!lane||!meadow);a++){
   const d=a*Math.PI/16,x=origin.x+r*Math.cos(d),z=origin.z+r*Math.sin(d);if(islandAt(x,z)!==w||!vista.free(x,z))continue;
   let wall=null;for(let k=0;k<12&&!wall;k++){const angle=k*Math.PI/6;for(let n=5;n<=15;n+=2)if(vista.walled(x+n*Math.cos(angle),z+n*Math.sin(angle),.3)){wall={angle,n};break}}
   if(wall&&!lane)lane={x,z,yaw:wall.angle-Math.PI/2};if(!wall&&!meadow)meadow={x,z,yaw:0};
  }
  const ti=P.isle('Test Island'),s=ti.sites.find(s=>s.kind==='castle'),court={x:ti.x+s.x,z:ti.y+s.z+24,yaw:0};
  const locations={lane,meadow,court};
  window.camStudy={
   setup:name=>{
    P.brackenFight?.stop();P.clearFoes();P.shots=[];P.focus.release();P.panel=P.talking=false;P.goal=null;P.tale.leave();P.tale.land=()=>{};P.ashore(['lane','meadow'].includes(name)?w:ti);
    const at=locations[name]||court;if(!at)throw Error('missing fixture '+name);P.put(at.x,at.z);yaw=at.yaw;pitch=.185;zoom=1;eyes=false;dir=yaw-Math.PI/2;vista.landAt(player);F();
    if(name==='one'||name==='three'){const n=name==='one'?1:3;for(let i=0;i<n;i++){const f=P.spawn('cutter',at.x+(i===0?0:i===1?-7:7),at.z-12-(i?4:0),{t:99,state:'rest',born:1,hp:99,home:{x:at.x,z:at.z-12}});if(f){f.t=99;f.hp=99}}}
    if(name==='bracken'){P.brackenFight.start(ti.x+s.x,ti.y+s.z);F()}
    if(['one','three','bracken'].includes(name))P.focus.next();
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
  const show=samples.filter(q=>inside(q.feet,q.head)&&(!q.foes.length||inside(q.foes[0].feet,q.foes[0].head))).length;
  const turn=Math.max(0,...samples.slice(1).map((q,i)=>Math.acos(dot(q.direction,samples[i].direction))*180/Math.PI/.0334));
  const row={build,look,width,height,name,fixture,captainPct:+pct.toFixed(1),horizonPct:+horizon.toFixed(1),bothVisible:show+'/'+samples.length,maxTurnDegPerSec:+turn.toFixed(1),boomHitFrames:samples.filter(q=>q.boom?.hit!=null).length,profile:s.profile};
  console.log(JSON.stringify(row));
  if(process.env.SHOTS){fs.mkdirSync(process.env.SHOTS,{recursive:true});const c=await p.context().newCDPSession(p);try{const snap=await c.send('Page.captureScreenshot',{format:'jpeg',quality:87,fromSurface:true,captureBeyondViewport:false});fs.writeFileSync(process.env.SHOTS+'/'+build+'-'+look+'-'+name+'.jpg',Buffer.from(snap.data,'base64'))}finally{await c.detach()}}
 }
 assert.deepEqual(errors,[]);await p.close();
}}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
