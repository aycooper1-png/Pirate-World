const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{
for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
 const p=await browser.newPage({viewport:{width,height},isMobile:true,hasTouch:true});const err=[];p.on('pageerror',e=>err.push(e.message));await p.addInitScript(()=>window.requestAnimationFrame=()=>0);await p.goto((process.env.PW_URL||'http://127.0.0.1:8903/')+'?test&look='+look);await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista?.rockTop,{},{timeout:90000});
 const r=await p.evaluate(()=>{const P=Play,b=P.isle('Lark Quay');P.fade=f=>f();P.ui.close();P.ashore(b);let ct=20000;const draw=n=>{for(let i=0;i<n;i++)frame(ct+=33)};draw(6);
 const X=211778.8356342611,Z=68986.79573350797,SX=211852.06792241393,SZ=68989.79573350797,inside=(x,z)=>vista.rockTop(x,z,.8)>0;
 const start=()=>{P.air.cancel();P.put(SX,SZ);vista.landAt(player);P.foes=[];P.safe=100;P.ui.close();P.panel=P.talking=false;draw(4);return P.me()};
 const at=start(),top=vista.rockTop(X,Z),standing=vista.standing(X,Z),solid=vista.solid(X,Z,1.2),clear=!inside(at.x,at.z);const e=P.spawn('hound',at.x,at.z,{born:1}),moved=P.move(e,X-e.x,Z-e.z,false),foe={moved,inside:inside(e.x,e.z)};
 start();P.air.go({a:-Math.PI/2,speed:48,lift:5,time:.65,hold:48});let lowEntered=false;for(let i=0;i<180&&P.air.on;i++){P.air.advance(1/60,[-1,0]);if(inside(player.x,player.y)&&P.air.y<P.ground(player.x,player.y)+vista.rockTop(player.x,player.y,.8)-.5)lowEntered=true}
 const low={entered:lowEntered,landed:!P.air.on,inside:inside(player.x,player.y),x:player.x,z:player.y};
 start();P.air.go({a:-Math.PI/2,speed:48,lift:5,time:.65,hold:48});let crest=0;for(let i=0;i<=100;i++){const x=SX+(X-SX)*i/100;crest=Math.max(crest,P.ground(x,Z)+vista.rockTop(x,Z,.8))};
 P.air.y=crest+80;P.air.v=0;let highCross=false;for(let i=0;i<120&&P.air.on;i++){P.air.advance(1/60,[-1,0]);if(inside(player.x,player.y)&&P.air.y>=P.ground(player.x,player.y)+vista.rockTop(player.x,player.y,.8)-.5)highCross=true}
 const high={crossed:highCross,crest};const q={x:X,y:Z};vista.landAt(q);return {top,standing,solid,clear,foe,low,high,settled:!inside(q.x,q.y),q}
 });console.log(look,JSON.stringify(r));assert.deepEqual(err,[]);assert(r.top>5&&r.standing>=r.top-.01&&r.solid&&r.clear);assert(!r.foe.moved&&!r.foe.inside);assert(!r.low.entered&&r.low.landed&&!r.low.inside);assert(r.high.crossed&&r.settled);await p.close()
}}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
