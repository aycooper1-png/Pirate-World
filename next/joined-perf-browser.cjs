// 111 · Matched busy-port frame-time diagnostic, same Chromium and viewport.
// Serve exact approved main on BASE_PORT=8778, joined candidate on PORT=8777.
// CHROME=... node joined-perf-browser.cjs. Software GPU timing is not iPhone FPS.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const median=a=>{const s=[...a].sort((x,y)=>x-y);return (s[(s.length-1)>>1]+s[s.length>>1])/2};
 try{for(const [look,w,h] of [['painted',844,390],['real',390,844]]){
  const pages={},errors=[];
  for(const k of ['before','after']){
   const p=pages[k]=await browser.newPage({viewport:{width:w,height:h},hasTouch:true,isMobile:true});
   p.on('pageerror',e=>errors.push(k+': '+e.message));p.on('response',r=>{if(r.status()>=400)errors.push(k+': '+r.status()+' '+r.url())});
   await p.addInitScript(()=>{requestAnimationFrame=()=>0;let seed=4789;Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296;});
   await p.goto('http://localhost:'+(k==='before'?(process.env.BASE_PORT||8778):(process.env.PORT||8777))+'/?test&look='+look,{waitUntil:'commit',timeout:120000});
   await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista,{},{polling:50,timeout:120000});
   const setup=await p.evaluate(()=>{
    const P=Play,b=P.isle('Pepper Pot'),s=b.sites.find(s=>s.name==='Cap Quarter');
    P.tale.leave();P.sea.clear();P.fade=f=>f();P.talking=P.panel=P.fading=false;P.foes=[];P.shots=[];P.save.hp=P.hearts();
    P.put(b.x+s.x-24,b.y+s.z+1);P.ship.aboard=false;P.ship.deck=P.ship.trip=P.ship.moor=null;P.ship.island=b;P.ship.speed=0;
    yaw=0;pitch=-.02;zoom=.88;hold=50;dir=-Math.PI/2;heading=yaw;priorInput=null;vista.landAt(player);P.safe=200;
    const kinds=['hound','boar','duelist','gunner','wasp','golem','cutter','brute'];for(let i=0;i<kinds.length;i++){const a=i*Math.PI/4;P.spawn(kinds[i],player.x+Math.cos(a)*18,player.y+Math.sin(a)*18,{hp:200,born:1});}
    window.pt=20000;window.qcFrame=()=>{frame(pt+=1000/60);const gl=$('vista').getContext('webgl2');if(!gl)throw Error('No WebGL2 context');gl.finish()};
    qcFrame();return {x:player.x,z:player.y,foes:P.foes.length,site:s.name,pitch,yaw,zoom};
   });console.log('SETTING',look,k,JSON.stringify(setup));
   assert.equal(setup.foes,8);await p.waitForTimeout(1000);
   await p.evaluate(()=>{for(let i=0;i<12;i++)qcFrame()});await p.waitForTimeout(750);
  }
  const rounds={before:[],after:[]};
  for(const order of [['before','after'],['after','before'],['before','after']]){
   for(const k of order){
    const p=pages[k];await p.bringToFront();
    const sample=await p.evaluate(()=>{const times=[];for(let i=0;i<24;i++){const t=performance.now();qcFrame();times.push(performance.now()-t)}return times});
    const m=median(sample);rounds[k].push(m);console.log('ROUND',look,k,'median ms',m.toFixed(2),'min',Math.min(...sample).toFixed(2),'max',Math.max(...sample).toFixed(2));
   }
  }
  const a=median(rounds.before),b=median(rounds.after);console.log('PERF',look,JSON.stringify({before:rounds.before,after:rounds.after,medianBefore:a,medianAfter:b,pct:100*(b/a-1)}));
  assert.deepEqual(errors,[]);await pages.before.close();await pages.after.close();
 }}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
