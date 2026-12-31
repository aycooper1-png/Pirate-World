const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{
 for(const [width,height] of [[932,430],[844,390],[740,360],[667,375],[390,844],[375,667]]){
 const p=await b.newPage({viewport:{width,height},isMobile:true,hasTouch:true});await p.addInitScript(()=>window.requestAnimationFrame=()=>0);await p.goto((process.env.PW_URL||'http://127.0.0.1:8904/')+'?test&look=painted');await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista,{},{timeout:90000});
 const r=await p.evaluate(()=>{const P=Play;P.ui.bar('Drillmaster Brandt',.65);P.ui.title('Drillmaster Brandt','The Iron Instructor');const box=id=>{const r=document.getElementById(id).getBoundingClientRect();return [r.left,r.top,r.right,r.bottom]};const b=box('bar'),t=box('postcard');const overlap=b[0]<t[2]&&b[2]>t[0]&&b[1]<t[3]&&b[3]>t[1];return {b,t,overlap,bar:document.getElementById('bar').textContent,title:document.getElementById('postcard').textContent}});console.log(width,height,JSON.stringify(r));assert(!r.overlap);await p.close()
 }
}finally{await b.close()}})().catch(e=>{console.error(e);process.exit(1)});
