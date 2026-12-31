// 60 seconds of actual simultaneous held Chromium contacts per layout.
// Game frames are stepped through the same ship rule (not benchmark FPS).
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const delay=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{
for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
const p=await b.newPage({viewport:{width,height},isMobile:true,hasTouch:true}),errors=[];p.on('pageerror',e=>errors.push(e.message));await p.addInitScript(()=>window.requestAnimationFrame=()=>0);await p.goto((process.env.PW_URL||'http://localhost:8765/')+'?test&look='+look,{timeout:90000});await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&Play.helmTouch,{},{timeout:90000});
await p.evaluate(()=>{const P=Play;P.fade=m=>m();P.ui.close();P.panel=P.talking=false;P.roam=false;const w=P.isle('Petalwind');player.x=w.x;player.y=w.y+w.h*1.25+1450;P.ship.sync();P.ship.aboard=true;P.ship.deck=null;P.ship.trip=null;P.ship.moor=null;P.ship.course=0;P.helm.release();P.helm.setSail(1.5);P.sea.clear();P.safe=999;frame(30000)});
const cd=await p.context().newCDPSession(p),wheel=await p.locator('#helm-wheel').boundingBox(),trim=await p.locator('#helm-trim').boundingBox(),center=r=>({x:r.x+r.width/2,y:r.y+r.height/2}),local=(c,x,y,id)=>width>height?{x:c.x+x,y:c.y+y,id}:{x:c.x-y,y:c.y+x,id};
const w0=local(center(wheel),-48,-45,1),w1=local(center(wheel),12,-58,1),t0=local(center(trim),0,0,2),t1=local(center(trim),0,-20,2);
await cd.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[w0]});await cd.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[w0,t0]});let cycles=0,started=Date.now();
while(Date.now()-started<60000){await cd.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[w1,t1]});await delay(100);let q=await p.evaluate(()=>({r:Play.helmTouch.rudder,s:Play.helm.sail,active:Play.helmTouch.active()}));assert(q.active&&q.r>.4&&q.s>1,JSON.stringify(q));await p.evaluate(()=>{const P=Play,r=P.helmTouch.rudder;for(let j=0;j<5;j++){const a=P.ship.course+r*1.12;P.ship.sail(.0167,Math.cos(a),Math.sin(a),P.time,r)}});await cd.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[w0,t0]});await delay(100);q=await p.evaluate(()=>({r:Play.helmTouch.rudder,s:Play.helm.sail,active:Play.helmTouch.active()}));assert(q.active&&Math.abs(q.r)<.02&&Math.abs(q.s-1)<.001,JSON.stringify(q));cycles++;await delay(350)}
await cd.send('Input.dispatchTouchEvent',{type:'touchCancel',touchPoints:[]});assert.equal(await p.evaluate(()=>Play.helmTouch.rudder),0);assert.deepEqual(errors,[]);console.log(look,JSON.stringify({seconds:(Date.now()-started)/1000,cycles,interruptions:0}));await p.close();
}
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
