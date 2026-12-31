const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{
for(const [look,width,height] of [['painted',844,390],['real',390,844]].filter(q=>!process.env.LOOK||q[0]===process.env.LOOK)){
 const p=await b.newPage({viewport:{width,height},isMobile:true,hasTouch:true});const errors=[];p.on('pageerror',e=>errors.push(e.message));await p.addInitScript(()=>window.requestAnimationFrame=()=>0);
 await p.goto((process.env.PW_URL||'http://127.0.0.1:8891/')+'hagan-body-study.html');await p.waitForFunction(()=>window.haganStudy,{},{timeout:90000});
 await p.evaluate(look=>haganStudy.look(look),look);
 for(const [mode,angle,id] of [['idle',.12,'idle'],['kind',.12,'kind'],['throw',-.60,'throw'],['vent',.05,'vent'],['idle',Math.PI,'back'],['compare',.03,'scale']]){
  await p.locator('[data-mode='+mode+']').tap();await p.evaluate(a=>haganStudy.angle(a),angle);
  const q=await p.evaluate(()=>haganStudy.probe());assert(q.mode===(mode==='compare'?'idle':mode)&&q.skewers===6&&q.skinVertices>1000&&q.bones===5&&q.headY>4&&q.skewerLength>5.5);console.log(look,id,q);
  if(process.env.SHOTS){fs.mkdirSync(process.env.SHOTS,{recursive:true});const url=await p.evaluate(()=>haganStudy.capture());fs.writeFileSync(process.env.SHOTS+'/'+look+'-'+id+'.jpg',Buffer.from(url.split(',')[1],'base64'))}
 }const frames=await p.evaluate(()=>[0,.15,.30,.45,.55,.64,.76,.88,1].map(t=>{haganStudy.animate(t);const q=haganStudy.probe();return {t,feet:q.feet,headY:q.headY}}));
 const footMax=Math.max(...frames.flatMap(q=>q.feet.map((f,j)=>Math.hypot(...f.map((v,i)=>v-frames[0].feet[j][i])))));
 assert(footMax<.001,JSON.stringify(frames));console.log(look,'9 animation samples, planted foot bones, max',footMax);assert.deepEqual(errors,[]);await p.close()
}
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
