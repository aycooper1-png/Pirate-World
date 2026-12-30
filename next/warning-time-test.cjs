// 109 · Warning timing for every enemy kind.
// Serve next/ on port 8765, then run:
// CHROME=/path/to/chromium node next/warning-time-test.cjs
// The harness grants only Adept Spirit Sense to expose the real warning lane,
// then measures lane appearance against the first damaging blow. It never edits saves.
const {chromium}=require('playwright');
(async()=>{
 const exe=process.env.CHROME;if(!exe)throw Error('Set CHROME to a Chromium executable');
 const browser=await chromium.launch({executablePath:exe,args:['--no-sandbox','--enable-unsafe-swiftshader']});
 let bad=0;
 try{
  for(const look of ['painted','real'])for(const [layout,width,height] of [['wide',844,390],['tall',390,844]]){
   const p=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true});
   const errors=[];p.on('pageerror',e=>errors.push(e.message));
   await p.addInitScript(()=>{window.requestAnimationFrame=()=>0});
   await p.goto('http://localhost:8765/?look='+look,{timeout:90000});
   await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista,{},{timeout:60000});
   const rows=await p.evaluate(()=>{
    let bad=0;const P=Play;frame(12000);P.ui.close();P.panel=false;P.talking=false;$('tip').hidden=true;
    const out=[];
    const laneFor=f=>vista.stage.group.children.find(g=>
      Math.hypot(g.position.x-f.x,g.position.z-f.z)<.01&&
      g.children.some(m=>m.geometry?.type==='ShapeGeometry'&&m.material?.depthTest===true));
    const advance=n=>{for(let i=0;i<n;i++){step(.02,12000+i*20);P.tick(.02,12000+i*20)}};
    for(const [kind,k] of Object.entries(P.foeKinds||{})){
      P.clearFoes();P.save.keel.listen=2;P.save.hp=P.hearts();P.safe=0;P.lastHit=-20;
      const m=P.me(),f=P.spawn(kind,m.x,m.z-7,{born:2,rot:0,hp:8,state:k.ai==='drain'?'come':'wind',wind:.76,w:k.w,sip:.8});
      const hp=P.save.hp;let warning=null,damage=null,frames=0;
      for(;frames<220;frames++){
       const lane=laneFor(f);if(warning===null&&lane)warning=frames*20;
       advance(1);
       if(damage===null&&P.save.hp<hp)damage=frames*20;
       if(damage!==null&&warning!==null)break;
      }
      const row={kind,attack:f.attack||k.ai,warning_ms:warning,damage_ms:damage,warning_before_damage:warning!==null&&(damage===null||warning<damage)};
      out.push(row);
      if(damage!==null&&warning===null)bad++;
      if(warning!==null&&damage!==null&&warning>=damage)bad++;
    }
    return {out,bad};
   });
   for(const r of rows.out)console.log(look,layout,r.kind,'attack='+r.attack,'warning='+r.warning_ms,'damage='+r.damage_ms,(r.warning_before_damage?'ok':'FAIL'));
   bad+=rows.bad;
   if(errors.length){bad+=errors.length;console.log('FAIL page errors '+errors.join(' | '))}
   await p.close();
  }
 }finally{await browser.close()}
 console.log(bad?'FAIL '+bad+' warning/timing issues':'All warning lanes preceded damage');
 process.exit(bad?1:0)
})().catch(e=>{console.error('FAIL '+e.message);process.exit(1)});
