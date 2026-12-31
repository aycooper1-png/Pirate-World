// 111: two matched scenes, one active Chromium page at a time. Raw WebGL draw submissions include
// shadow, instanced and post-process passes; these are not unique triangles or physical iPhone FPS.
// Serve unoptimized #243 on 8778 and this optimized review branch on 8777. CHROME=/... node render-budget-browser.cjs
// Optional LOOK=painted|real, ROUNDS=1|2, SAMPLES=8. Run alone for meaningful software GL timing.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
if(process.env.SHOTS)fs.mkdirSync(process.env.SHOTS,{recursive:true});
const SAMPLES=Number(process.env.SAMPLES||8),ROUNDS=Number(process.env.ROUNDS||2);
const median=a=>{const s=[...a].sort((x,y)=>x-y),n=s.length;return(s[(n-1)>>1]+s[n>>1])/2};
const round=x=>+x.toFixed(3);
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
  for(const [look,width,height] of [['painted',844,390],['real',390,844]].filter(x=>!process.env.LOOK||x[0]===process.env.LOOK)){
   const result={before:[],after:[]};
   for(let rep=0;rep<ROUNDS;rep++)for(const version of rep%2?['after','before']:['before','after']){
    // Close each page/context before making another: no hidden renderer competes.
    const ctx=await browser.newContext({viewport:{width,height},isMobile:true,hasTouch:true}),p=await ctx.newPage(),errors=[];
    p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())});
    await p.addInitScript(()=>{
     requestAnimationFrame=()=>0;let seed=4789;Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296;
     window.budget=null;
     for(const [name,countAt,instancesAt] of [['drawArrays',2,-1],['drawElements',1,-1],['drawArraysInstanced',2,3],['drawElementsInstanced',1,4]]){
      const old=WebGL2RenderingContext.prototype[name];WebGL2RenderingContext.prototype[name]=function(...args){
       const q=window.budget;
       if(q&&this.canvas.id==='vista'){
        const n=args[countAt],instances=instancesAt<0?1:args[instancesAt],mode=args[0];
        q.calls++;q.instances+=instances;q.vertices+=n*instances;
        if(mode===this.TRIANGLES)q.tris+=Math.floor(n/3)*instances;
        else if(mode===this.TRIANGLE_STRIP||mode===this.TRIANGLE_FAN)q.tris+=Math.max(0,n-2)*instances;
       }return old.apply(this,args);
      };
     }
    });
    let scenes={};
    try{
     const port=version==='before'?(process.env.BASE_PORT||8778):(process.env.PORT||8777);
     await p.goto('http://localhost:'+port+'/?test&look='+look+'&speed',{waitUntil:'commit',timeout:120000});
     await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista,{},{polling:50,timeout:120000});
     await p.evaluate(()=>{
      const P=Play;P.tale.leave();P.fade=f=>f();P.talking=P.panel=P.fading=false;P.safe=500;P.wild.enabled=false;
      vista.quality('balanced');window.ct=20000;
      window.tickQC=n=>{for(let i=0;i<n;i++){ct+=1000/60;step(1/60,ct);P.tick(1/60,ct);P.save.hp=P.hearts();P.save.hull=P.hullMax();P.ship.speed=0;}};
      window.frameQC=()=>{budget={calls:0,instances:0,vertices:0,tris:0};const gl=$('vista').getContext('webgl2');if(!gl)throw Error('No WebGL2');const t=performance.now();frame(ct+=1000/60);const submitted=performance.now()-t;gl.finish();const complete=performance.now()-t;const data={...budget,submitted,complete};budget=null;return data;};
      window.setupQC=scene=>{
       let sceneSeed=scene==='port'?101831:492271;Math.random=()=>((sceneSeed=Math.imul(sceneSeed,1664525)+1013904223|0)>>>0)/4294967296;
       P.tale.leave();P.sea.clear();P.foes=[];P.shots=[];P.talking=P.panel=P.fading=false;P.save.hp=P.hearts();P.save.hull=P.hullMax();P.safe=500;
       if(scene==='port'){
        const b=P.isle('Pepper Pot'),s=b.sites.find(s=>s.name==='Cap Quarter');P.put(b.x+s.x-24,b.y+s.z+1);P.ship.aboard=false;P.ship.deck=P.ship.trip=P.ship.moor=null;P.ship.island=b;P.ship.speed=0;
        yaw=0;pitch=-.02;zoom=.88;hold=50;dir=-Math.PI/2;heading=yaw;priorInput=null;vista.landAt(player);
        const kinds=['hound','boar','duelist','gunner','wasp','golem','cutter','brute'];for(let i=0;i<kinds.length;i++){const a=i*Math.PI/4;P.spawn(kinds[i],player.x+Math.cos(a)*18,player.y+Math.sin(a)*18,{hp:200,born:1});}
        return {x:player.x,z:player.y,foes:P.foes.length,site:s.name,yaw,pitch,zoom};
       }
       P.testing.sea('squidshark');tickQC(60);
       const q=P.sea.list().find(e=>e.kind==='squidshark');if(!q)throw Error('missing squidshark');yaw=Math.atan2(q.x-player.x,-(q.z-player.y));pitch=.36;zoom=.82;hold=9;
       return {x:player.x,z:player.y,kind:q.kind,mode:q.mode,n: P.sea.list().length,yaw,pitch,zoom};
      };
     });
     for(const scene of ['squidshark']){
      const setup=await p.evaluate(s=>setupQC(s),scene);
      assert(scene==='port'?setup.foes===8:setup.kind==='squidshark');console.log('SETUP',look,rep,version,scene,JSON.stringify(setup));
      // Give model uploads/shaders a chance to settle before timed measurements.
      await p.evaluate(()=>frameQC());await p.waitForTimeout(1000);
      await p.evaluate(()=>{frameQC();frameQC();});await p.waitForTimeout(500);
      if(process.env.SHOTS)await p.screenshot({path:path.join(process.env.SHOTS,`${look}-${version}-${scene}-${rep}.png`),timeout:120000});
      const samples=await p.evaluate(n=>Array.from({length:n},()=>frameQC()),SAMPLES);
      const diag=await p.evaluate(()=>({canvas:[$('vista').width,$('vista').height],ratio:vista.sharpness(),lighting:vista.lightDiagnostic?.()}));
      assert(samples.every(s=>Number.isFinite(s.complete)&&s.calls>0&&s.tris>0));
      const stats={setup,canvas:diag.canvas,ratio:diag.ratio,calls:median(samples.map(s=>s.calls)),tris:median(samples.map(s=>s.tris)),submitted:round(median(samples.map(s=>s.submitted))),complete:round(median(samples.map(s=>s.complete))),worst:round(Math.max(...samples.map(s=>s.complete))),samples};
      scenes[scene]=stats;console.log('BUDGET',look,rep,version,scene,JSON.stringify(stats));
     }
     assert.deepEqual(errors,[]);result[version].push(scenes);
    }finally{await ctx.close();}
   }
   for(const scene of ['squidshark']){
    const before=result.before.map(r=>r[scene]),after=result.after.map(r=>r[scene]),out={};
    assert.deepEqual(before[0].setup,after[0].setup,'matched scene setup '+scene);assert.deepEqual(before[0].canvas,after[0].canvas,'matched render dimensions '+scene);
    for(const key of ['calls','tris','submitted','complete']){const a=median(before.map(x=>x[key])),b=median(after.map(x=>x[key]));out[key]={before:a,after:b,pct:a?round(100*(b/a-1)):null};}
    console.log('COMPARE',look,scene,JSON.stringify(out));
   }
  }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1)});
