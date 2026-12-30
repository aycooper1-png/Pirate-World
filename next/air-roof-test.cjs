// 109 · Flight near houses: rising must stop at the roof, not enter it from below.
// Serve next/ on port 8765, then run:
// CHROME=/path/to/chromium node next/air-roof-test.cjs
const {chromium}=require('playwright');
(async()=>{
 const exe=process.env.CHROME;if(!exe)throw Error('Set CHROME to a Chromium executable');
 const b=await chromium.launch({executablePath:exe,args:['--no-sandbox','--enable-unsafe-swiftshader']});
 try{
  for(const look of ['painted','real'])for(const [layout,width,height] of [['wide',844,390],['tall',390,844]]){
   const p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true});
   await p.addInitScript(()=>{window.requestAnimationFrame=()=>0});
   await p.goto('http://localhost:8765/?look='+look,{timeout:90000});
   await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista,{},{timeout:60000});
   const r=await p.evaluate(()=>{
    const P=Play;frame(12000);P.ui.close();P.panel=false;P.talking=false;$('tip').hidden=true;
    let candidate=null;
    for(const w of worlds)for(const s of (w.sites||[])){
      for(const [dx,dz] of [[0,0],[2,0],[-2,0],[0,2],[0,-2],[3,3],[-3,-3]]){
       const x=w.x+s.x+dx,z=w.y+s.z+dz,q=vista.roofAt?.(x,z);
       if(q&&Number.isFinite(q.y)){candidate={x,z,roof:q.y,ground:P.ground(x,z)};break}
      }
      if(candidate)break
    }
    if(!candidate)throw Error('No roof candidate found');
    P.put(candidate.x,candidate.z);P.air.stop?.();P.air.go({a:0,speed:0,lift:18,time:.8,hold:0});
    let maxY=P.air.y,minV=Infinity,frames=0;
    for(;frames<100&&P.air.on;frames++){P.air.advance(1/60,[0,0]);P.tick?.(1/60,12000+frames*16.7);maxY=Math.max(maxY,P.air.y);minV=Math.min(minV,P.air.v)}
    return {candidate,maxY,over:maxY-candidate.roof,airOn:P.air.on,frames,minV};
   });
   const ok=r.over<=.7;
   console.log(look,layout,ok?'ok':'FAIL',JSON.stringify(r));
   if(!ok)throw Error('Flight crossed roof by '+r.over.toFixed(2));
   await p.close();
  }
 }finally{await b.close()}
})().catch(e=>{console.error('FAIL '+e.message);process.exit(1)});
