// Real Chromium pointer input, ordinary sail/sea rules ticked directly to
// avoid measuring software-GPU rendering as steering speed.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{
for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
const p=await browser.newPage({viewport:{width,height},isMobile:true,hasTouch:true}),errors=[];p.on('pageerror',e=>errors.push(e.message));await p.addInitScript(()=>window.requestAnimationFrame=()=>0);await p.goto((process.env.PW_URL||'http://localhost:8765/')+'?test&look='+look,{timeout:90000});await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&Play.helmTouch,{},{timeout:90000});
await p.evaluate(()=>{let P=Play;P.fade=m=>m();P.ui.close();P.panel=P.talking=false;P.roam=false;const w=P.isle('Petalwind');player.x=w.x;player.y=w.y+w.h*1.25+1450;P.ship.sync();P.ship.aboard=true;P.ship.deck=null;P.ship.trip=null;P.ship.moor=null;P.ship.course=0;P.helm.release();P.helm.setSail(1.5);P.sea.clear();P.safe=999;frame(30000)});
const cd=await p.context().newCDPSession(p),wheel=await p.locator('#helm-wheel').boundingBox(),c={x:wheel.x+wheel.width/2,y:wheel.y+wheel.height/2},pt=(x,y,id)=>width>height?{x:c.x+x,y:c.y+y,id}:{x:c.x-y,y:c.y+x,id};
const a=pt(-48,-45,1),z=pt(12,-58,1);await cd.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[a]});await cd.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[z]});
const turn=await p.evaluate(()=>{const P=Play,r=P.helmTouch.rudder,start=P.ship.course;let steps=0;while(P.turn(start,P.ship.course)<Math.PI/2&&steps<100){const a=P.ship.course+r*1.12;P.ship.sail(.0167,Math.cos(a),Math.sin(a),P.time,r);steps++}return {r,steps,error:180/Math.PI*Math.abs(P.turn(start,P.ship.course)-Math.PI/2),course:P.ship.course}});assert(turn.r>.4&&turn.error<3,JSON.stringify(turn));await cd.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});assert.equal(await p.evaluate(()=>Play.helmTouch.rudder),0);
await p.evaluate(()=>{Play.ship.course=0;frame(30033.4)});
const boxes={};for(const side of ['port','starboard']){const box=await p.locator('#helm-ring [data-side='+side+']').boundingBox();boxes[side]={x:box.x+box.width/2,y:box.y+box.height/2,id:2}}
let shots=0;for(let i=0;i<20;i++){const side=i%2?'starboard':'port';await p.evaluate(side=>{const P=Play;P.sea.clear();const m=P.me();P.sea.add('cutter',m.x,m.z+(side==='port'?-120:120),{t:999});P.sea.add('cutter',m.x+120,m.z,{t:999})},side);await cd.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[boxes[side]]});await cd.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});const g=await p.evaluate(()=>Play.sea.guns().map(g=>[g.side,g.gun]));assert.deepEqual(g,[[side==='port'?1:-1,0],[side==='port'?1:-1,1],[side==='port'?1:-1,2]]);shots++}
assert.deepEqual(errors,[]);console.log(look,JSON.stringify({turn,correctSide:shots,attempts:20}));await p.close();
}
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
