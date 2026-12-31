// Actual Chromium frames; cave entrance/exit and the ordinary air controller
// are invoked on a clear Petalwind meadow (staged fixture, not a voyage).
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{for(const [look,width,height] of [['painted',844,390],['real',390,844]].filter(r=>!process.env.LOOK||r[0]===process.env.LOOK)){
 const p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true}),err=[];p.on('pageerror',e=>err.push(e.message));
 await p.addInitScript(()=>window.requestAnimationFrame=()=>0);
 await p.goto('http://127.0.0.1:'+(process.env.PORT||8901)+'/?test&look='+look,{waitUntil:'commit',timeout:90000});await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista?.shoulderProbe,{},{timeout:120000,polling:100});
 const r=await p.evaluate(()=>{
  const P=Play,w=P.isle('Petalwind');P.fade=fn=>fn();P.tale.leave();P.tale.land=()=>{};P.testing.take(null);P.ashore(w);P.clearFoes();P.sea.clear();P.safe=999;P.panel=P.talking=false;document.querySelectorAll('dialog[open]').forEach(d=>d.close());$('tip').hidden=true;
  let ct=20000;const F=()=>{P.safe=999;P.panel=P.talking=false;ct+=33.34;frame(ct);const q=vista.cameraProbe(),s=vista.shoulderProbe();return {eye:q.eye,hero:q.hero,offset:q.eye.map((v,i)=>v-q.hero[i]),dir:q.direction,fov:q.fov,head:s.head,feet:s.feet}};
  F();let at;for(let r=80;r<650&&!at;r+=6)for(let i=0;i<32&&!at;i++){let x=player.x+r*Math.cos(i*Math.PI/16),z=player.y+r*Math.sin(i*Math.PI/16);if(islandAt(x,z)!==w||!vista.free(x,z))continue;let good=true;for(let j=0;j<12;j++)for(let d=6;d<=36;d+=6)if(vista.walled(x+d*Math.cos(j*Math.PI/6),z+d*Math.sin(j*Math.PI/6),.3))good=false;if(good)at={x,z}}
  if(!at)throw Error('no clear meadow');P.put(at.x,at.z);yaw=0;dir=-Math.PI/2;pitch=.185;zoom=1;eyes=false;for(let i=0;i<22;i++)F();
  P.enterCave(w,{name:'Camera fixture',theme:'cave',size:3});for(let i=0;i<22;i++)F();const c0=F();P.leaveCave();const cave=[c0];for(let i=0;i<26;i++)cave.push(F());
  // A real burst with the normal gravity/contact tick. No manual landing or camera writes.
  P.air.go({a:0,speed:0,lift:9,time:.15,hold:0});let airborne=0,landAt=-1,air=[F()];for(let i=0;i<150;i++){const q=F();air.push(q);if(P.air.on)airborne++;else if(airborne&&landAt<0)landAt=i+1;if(landAt>=0&&i>landAt+26)break;}
  const max=(a,key)=>Math.max(...a.slice(1).map((q,i)=>Math.hypot(...q[key].map((v,j)=>v-a[i][key][j])))),angle=a=>Math.max(...a.slice(1).map((q,i)=>Math.acos(Math.max(-1,Math.min(1,q.dir.reduce((s,v,j)=>s+v*a[i].dir[j],0))))*180/Math.PI));
  const landFrames=air.slice(Math.max(0,landAt-2));return {at,cave:{relativeMax:max(cave,'offset'),first:Math.hypot(...cave[1].offset.map((v,i)=>v-cave[0].offset[i])),angle:angle(cave),end:cave.at(-1)},air:{airborne,landAt,max:max(landFrames,'eye'),relativeMax:max(landFrames,'offset'),angle:angle(landFrames),end:air.at(-1)},finite:[...cave,...air].every(q=>q.eye.every(Number.isFinite)&&q.dir.every(Number.isFinite))};
 });
 console.log(look,JSON.stringify(r));assert(r.finite&&r.cave.relativeMax<8&&r.cave.angle<22&&r.air.airborne>4&&r.air.landAt>0&&r.air.max<8&&r.air.angle<22);for(const q of [r.cave.end,r.air.end])assert(q.head.front&&q.feet.front&&Math.abs(q.head.y)<1&&Math.abs(q.feet.y)<1);assert.deepEqual(err,[]);await p.close();
}}finally{await b.close()}})().catch(e=>{console.error(e);process.exit(1)});
