// 110 · Diagnostic only: legal approaches to actual house walls/roofs.
// This is NOT a proof of clipping or an assertion that a roof fix is needed.
// If a path is found, report coordinates, contact height, and the first deeply
// solid sample under the measured top. Review pictures before changing physics.
const {chromium}=require('playwright');
(async()=>{
 const exe=process.env.CHROME;if(!exe)throw Error('Set CHROME to Chromium executable');
 const b=await chromium.launch({executablePath:exe,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
 for(const look of ['painted','real'])for(const [layout,width,height] of [['wide',844,390],['tall',390,844]]){
  const p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true}),errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.addInitScript(()=>{window.requestAnimationFrame=()=>0});
  await p.goto((process.env.URL||'http://localhost:8765/')+'?test&look='+look,{timeout:90000});
  await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista,{},{timeout:60000});
  const r=await p.evaluate(()=>{
   const P=Play,home=P.isle('Test Island'),site=home?.sites.find(s=>s.kind==='castle');
   if(!site)throw Error('Test Island castle missing');
   P.fade=m=>m();P.ui.close();P.panel=false;P.talking=false;$('tip').hidden=true;
   P.put(home.x+site.x,home.y+site.z+24);vista.landAt(player);
   if(!vista.solid||!vista.standing)throw Error('Live wall/standing geometry unavailable');
   const origin=P.me(),candidates=[];
   // Start on clear legal ground; scan to a point well inside a measured solid.
   // The start must remain unchanged by landAt and must not be a staged point inside a wall.
   for(let dz=-32;dz<=32&&candidates.length<8;dz+=2)for(let dx=-32;dx<=32&&candidates.length<8;dx+=2){
    const x=origin.x+dx,z=origin.z+dz;
    if(islandAt(x,z)!==home||vista.solid(x,z,.9))continue;
    for(let a=0;a<Math.PI*2&&candidates.length<8;a+=Math.PI/2){
     for(let d=2;d<=11;d+=.75){
      const X=x+Math.sin(a)*d,Z=z-Math.cos(a)*d;
      if(islandAt(X,Z)!==home)break;
      if(!vista.solid(X,Z,.1))continue;
      const top=vista.standing(X,Z);
      if(Number.isFinite(top)&&top>2&&candidates.every(c=>Math.hypot(c.x-x,c.z-z)>4)){candidates.push({x,z,a,target:{x:X,z:Z,top}})}
      break
     }
    }
   }
   let ct=20000;const rows=[];
   for(const c of candidates){
    for(const mode of ['toward','parallel','vertical']){
     P.air.stop();P.put(c.x,c.z);vista.landAt(player);
     const start=P.me();if(Math.hypot(start.x-c.x,start.z-c.z)>.15||vista.solid(start.x,start.z,.9)){rows.push({c,mode,invalidStart:true});continue}
     P.foes=[];P.shots=[];P.push.x=P.push.z=0;held.clear();jumpTime=0;P.safe=100;
     const a=c.a+(mode==='parallel'?Math.PI/2:0),speed=mode==='vertical'?0:22;
     P.air.go({a,speed,lift:18,time:.8,hold:20});
     let maxY=P.air.y,under=null,approach=null;
     for(let n=0;n<100&&P.air.on;n++){
      ct+=1000/60;P.air.advance(1/60,[0,0]);P.tick(1/60,ct);
      const m=P.me(),y=P.air.y;maxY=Math.max(maxY,y);
      if(vista.solid(m.x,m.z,.8)&&!approach)approach={frame:n,x:m.x,z:m.z,y};
      if(!under&&vista.solid(m.x,m.z,.1)){
       const top=vista.standing(m.x,m.z),floor=P.ground(m.x,m.z);
       if(Number.isFinite(top)&&top>2&&y<floor+top-.5)under={frame:n,x:m.x,z:m.z,y,top,floor}
      }
     }
     rows.push({c,mode,start,maxY,approach,under});
    }
   }
   return {origin,candidates:candidates.length,rows};
  });
  console.log(look,layout,JSON.stringify(r));
  if(errors.length)throw Error(errors.join(' | '));
  if(!r.candidates)console.log('INCONCLUSIVE: no legal measured roof approach');
  if(r.rows.some(r=>r.under))console.log('CANDIDATE: inspect exact path and pictures; not confirmed clipping');
  else console.log('No deep-solid under-top sample in these paths; not proof of universal clearance');
  await p.close();
 }
 }finally{await b.close()}
})().catch(e=>{console.error('FAIL '+e.message);process.exit(1)});
