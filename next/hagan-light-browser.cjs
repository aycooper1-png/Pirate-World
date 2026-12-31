// Actual game canvas closeups of the original Hagan skin in the arena.
// Staged heat/position only. This complements the full encounter input test.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{
for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
 const p=await b.newPage({viewport:{width,height},isMobile:true,hasTouch:true});let errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(/shader error|THREE.WebGLProgram: Shader Error/i.test(m.text()))errors.push(m.text())});
 await p.addInitScript(()=>{requestAnimationFrame=()=>0});await p.goto((process.env.PW_URL||'http://127.0.0.1:8904/')+'?test&look='+look,{timeout:90000});await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&Play.haganFight&&vista,{},{timeout:90000});
 await p.evaluate(()=>{const P=Play,b=P.isle('Test Island'),c=b.sites.find(s=>s.kind==='castle');window.X=b.x+c.x;window.Z=b.y+c.z;P.fade=m=>m();P.ui.close();P.panel=P.talking=false;P.testing.take(null);P.ship.aboard=false;P.ship.trip=null;P.safe=100;window.ct=30000;window.F=(n=1)=>{for(let i=0;i<n;i++){ct+=33.4;frame(ct)}};P.put(X,Z+16);P.haganFight.start(X,Z);F(2)});
 for(const [name,heat] of [['cool',0],['red',48],['white',98]]){
 const row=await p.evaluate(([name,heat])=>{const P=Play,H=P.haganFight;H.stop();H.start(X,Z);const h=H.he(),s=H.state();P.safe=100;P.put(h.x+2,h.z+11);P.push.x=P.push.z=0;vista.landAt(player);pirateHagan.heatContact(s,heat);if(name==='white')pirateHagan.vent(s);eyes=true;yaw=Math.atan2(h.x-player.x,player.y-h.z);pitch=.27;zoom=1;F(2);return {heat:s.heat,phase:s.phase,dist:P.far(h.x,h.z),url:document.querySelector('canvas').toDataURL('image/jpeg',.87)}},[name,heat]);
 assert(row.dist>6&&row.dist<16);assert(row.heat>=Math.max(0,heat-3));if(name==='white')assert.equal(row.phase,'vent');const bytes=Buffer.from(row.url.split(',')[1],'base64');assert(bytes.length>10000);if(process.env.SHOTS)fs.writeFileSync(process.env.SHOTS+'/'+look+'-close-'+name+'.jpg',bytes);console.log(look,name,row.heat,row.phase,row.dist,bytes.length)
 }
 assert.deepEqual(errors,[]);await p.close()
}
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
