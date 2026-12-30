#!/usr/bin/env node
// 108 · actual map camera/obstacle evidence. Serve next/ on 8765.
// CHROME=/path/to/chromium SHOTS=board/shots/camera-before node land-camera-test.cjs
// Compare identical fixtures, cache versions and viewports before/after.
// The obstruction estimate is collision geometry, not pixel/triangle visibility.
// Actual screenshots are required before calling the captain visually unobscured.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
const root=process.env.PW_URL||'http://localhost:8765/';
const angle=(a,b)=>{const n=Math.hypot(...a)*Math.hypot(...b);return n?Math.acos(Math.max(-1,Math.min(1,a.reduce((s,v,i)=>s+v*b[i],0)/n)))*180/Math.PI:null};
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const results=[];
 try{for(const look of ['painted','real'])for(const [width,height] of [[844,390],[390,844]]){
  const p=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',e=>{if(e.type()==='error')errors.push(e.text())});
  await p.addInitScript(()=>{
   window.requestAnimationFrame=()=>0;
   localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Camera',hp:5,reached:{Petalwind:1},tales:{Petalwind:{i:3,flags:{}}}}));
   localStorage.setItem('pirate-next.captain.v1',JSON.stringify({name:'Camera',face:0}));
  });
  await p.goto(root+'?look='+look);await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on);
  const initial=await p.evaluate(()=>{
   const P=Play,w=P.isle('Petalwind');P.tale.leave();P.tale.land=()=>{};P.ashore(w);
   P.ui.close();P.panel=P.talking=false;P.clearFoes();P.shots=[];P.goal=null;P.safe=60;
   P.ship.aboard=false;P.ship.trip=null;P.rule=null;P.focus?.release();eyes=false;pitch=.215;zoom=1;
   document.querySelectorAll('dialog[open]').forEach(d=>d.close());$('tip').hidden=true;
   let t=12000;frame(t);vista.measure(30);
   const origin={x:player.x,z:player.y};
   const clear=(x,z)=>islandAt(x,z)===w&&vista.free(x,z)&&P.bodies().every(([a,b,r])=>Math.hypot(a-x,b-z)>r+2);
   // Actual broad walls, not synthetic obstacles. Scan around the landing.
   // Candidate paths start clear and put the wall behind the captain/eye ray.
   const fixtures=[];
   for(let r=8;r<=120&&fixtures.length<3;r+=4)for(let i=0;i<24&&fixtures.length<3;i++){
    const q=i*Math.PI/12,x=origin.x+r*Math.cos(q),z=origin.z+r*Math.sin(q);
    if(!clear(x,z)||fixtures.some(f=>Math.hypot(x-f.x,z-f.z)<12))continue;
    for(let a=0;a<8;a++){
     const dir=a*Math.PI/4;
     let wall=null;
     for(let d=5;d<20;d+=1.5){const u=x+d*Math.cos(dir),v=z+d*Math.sin(dir);
      if(vista.walled(u,v,.35)){wall={x:u,z:v,d};break}}
     if(wall){fixtures.push({x,z,yaw:dir-Math.PI/2,wall});break}
    }
   }
   const render=(dt=20)=>{t+=dt;frame(t)};
   const probe=()=>{
    const c=vista.cameraProbe(),from=[c.hero[0],c.hero[1]+3.2,c.hero[2]],to=c.eye,d=Math.hypot(...to.map((v,i)=>v-from[i]));
    const n=Math.max(1,Math.ceil(d/.6));let wallSamples=0,terrainSamples=0,first=null,approxHeightUnknown=0;
    for(let i=1;i<=n;i++){
     const q=i/n,x=from[0]+(to[0]-from[0])*q,y=from[1]+(to[1]-from[1])*q,z=from[2]+(to[2]-from[2])*q,g=P.ground(x,z);
     if(y<g+.25){terrainSamples++;first??={kind:'terrain',x,y,z,g,q}}
     if(vista.walled(x,z,.3)){
      // standing() uses the actual district solid-height map, not a rendered ray.
      const h=vista.standing(x,z);
      if(h>=99)approxHeightUnknown++;
      else if(h>0&&y<g+h+.25){wallSamples++;first??={kind:'wall-height-proxy',x,y,z,g,h,q}}
     }
    }
    return {t,player:{x:player.x,z:player.y},eye:to,hero:c.hero,direction:c.direction,distance:d,wallSamples,terrainSamples,first,approxHeightUnknown,wallStop:!!P.wallStop,vault:!!P.vault,prompt:P.near?.label||null};
   };
   const put=(f)=>{stop();player.x=f.x;player.y=f.z;P.safe=60;P.wait=P.swing=P.slow=0;P.push.x=P.push.z=0;P.dodge=null;P.goal=null;P.ui.close();P.talking=P.panel=false;yaw=f.yaw;dir=yaw-Math.PI/2;eyes=false;pitch=.215;zoom=1;P.focus?.release();render();return probe()};
   window.landCamera={fixtures,put,render,probe};
   const gl=canvas.getContext('webgl2');return {fixtures,webgl:!!gl&&!gl.isContextLost()&&gl.drawingBufferWidth>100&&!canvas.hidden};
  });
  assert(initial.webgl,'actual WebGL required');assert(initial.fixtures.length>0,'no real broad-wall fixture; report as missing, not pass');
  const client=await p.context().newCDPSession(p);
  const touch=(type,point)=>client.send('Input.dispatchTouchEvent',{type,touchPoints:point?[{x:point[0],y:point[1],id:0}]:[]});
  const shot=async (label)=>{if(!process.env.SHOTS)return;fs.mkdirSync(process.env.SHOTS,{recursive:true});await p.screenshot({path:process.env.SHOTS+'/'+look+'-'+width+'-'+label+'.jpg',quality:88,timeout:90000})};
  const rows=[];
  for(const [j,f] of initial.fixtures.entries()){
   const start=await p.evaluate(f=>landCamera.put(f),f);await shot(j+'-wall-start');
   const pad=await p.locator('#pad').boundingBox();assert(pad,'pad is visible');
   const x=pad.x+pad.width/2,y=pad.y+pad.height/2,d=Math.min(pad.width,pad.height)*.28;
   // Sideways movement in the camera frame, actual touch in both layouts.
   await touch('touchStart',[x,y]);await touch('touchMove',width<height?[x,y+d]:[x+d,y]);
   const samples=[start];
   try{for(let k=0;k<10;k++)samples.push(await p.evaluate(()=>{landCamera.render(40);return landCamera.probe()}))}
   finally{await touch('touchEnd')}
   await shot(j+'-sidewalk');
   for(let k=0;k<5;k++)samples.push(await p.evaluate(()=>{landCamera.render(40);return landCamera.probe()}));
   await shot(j+'-released');
   let maxDirectionStep=0,maxCameraRelativeStep=0,promptChanges=0;
   for(let k=1;k<samples.length;k++){
    const a=samples[k-1],b=samples[k],r=v=>v.eye.map((x,i)=>x-v.hero[i]);
    maxDirectionStep=Math.max(maxDirectionStep,angle(a.direction,b.direction)||0);
    maxCameraRelativeStep=Math.max(maxCameraRelativeStep,Math.hypot(...r(b).map((x,i)=>x-r(a)[i])));
    if(a.prompt!==b.prompt)promptChanges++;
   }
   rows.push({fixture:f,blockedProxyFrames:samples.filter(s=>s.wallSamples||s.terrainSamples).length,unknownHeightFrames:samples.filter(s=>s.approxHeightUnknown).length,
    maxDirectionStepDeg:maxDirectionStep,maxCameraRelativeStep,promptChanges,stuckMs:samples.slice(1,11).filter(s=>s.wallStop).length*40,samples});
  }
  results.push({look,width,height,fixtures:rows,errors,limitation:'Collision-height proxy plus actual screenshots; not an exact triangle visibility or iPhone frame-time measurement'});
  await p.close();
 }}finally{await browser.close()}
 console.log(JSON.stringify(results,null,2));if(results.some(r=>r.errors.length))process.exitCode=1;
})().catch(e=>{console.error(e.stack||e);process.exitCode=1});
