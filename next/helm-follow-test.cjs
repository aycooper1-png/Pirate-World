const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{
for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
 const p=await b.newPage({viewport:{width,height},isMobile:true,hasTouch:true}),errors=[];p.on('pageerror',e=>errors.push(e.message));await p.addInitScript(()=>requestAnimationFrame=()=>0);
 await p.goto((process.env.PW_URL||'http://localhost:8765/')+'?test&look='+look,{timeout:90000});await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&Play.helmTouch&&vista,{},{polling:100,timeout:90000});
 const first=await p.evaluate(()=>{const P=Play,S=P.ship,w=P.isle('Petalwind');P.ui.close();P.panel=P.talking=false;player.x=w.x;player.y=w.y+w.h*1.25+1450;S.sync();S.aboard=true;S.deck=null;S.trip=null;S.moor=null;P.helm.release();P.helm.setSail(0);S.course=0;S.speed=0;eyes=false;yaw=-Math.PI/2;hold=0;P.sea.clear();window.err=()=>Math.abs(angleDelta(S.course+Math.PI/2-yaw));window.tickHelm=n=>{for(let i=0;i<n;i++)step(1/30,30000+i*33.3)};const before=err();let worst=0,prev=yaw;for(let i=0;i<70;i++){tickHelm(1);worst=Math.max(worst,Math.abs(angleDelta(yaw-prev)));prev=yaw}return {before,after:err(),worst,active:P.helmTouch.active()}});
 assert(first.active&&first.before>3&&first.after<.02&&first.worst<.12,JSON.stringify(first));
 await p.evaluate(()=>frame(33000));const c=await p.context().newCDPSession(p),wheel=await p.locator('#helm-wheel').boundingBox(),wc={x:wheel.x+wheel.width/2,y:wheel.y+wheel.height/2},logical=(x,y,id)=>width>height?{x:wc.x+x,y:wc.y+y,id}:{x:wc.x-y,y:wc.y+x,id};
 const start=logical(-48,-45,1),end=logical(12,-58,1);await c.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[start]});await c.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[end]});
 const steering=await p.evaluate(()=>{const from=Play.ship.course;tickHelm(50);return{turn:angleDelta(Play.ship.course-from),err:err(),rudder:Play.helmTouch.rudder}});assert(steering.turn>.6&&steering.err<.3&&steering.rudder>.4,JSON.stringify(steering));
 // The second finger stays on the open camera canvas while the first still steers.
 const a={x:width*.48,y:height*.45,id:2},z={x:a.x+(width>height?55:0),y:a.y+(width>height?0:55),id:2};
 await c.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[end,a]});await c.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[end,z]});
 const dragData=await p.evaluate(()=>{const on=!!drag,y=yaw,course=Play.ship.course;tickHelm(15);return{on,viewMotion:Math.abs(angleDelta(yaw-y)),turn:Math.abs(angleDelta(Play.ship.course-course)),offset:err()}});assert(dragData.on&&dragData.viewMotion<.001&&dragData.turn>.1,JSON.stringify(dragData));
 await c.send('Input.dispatchTouchEvent',{type:'touchCancel',touchPoints:[]});
 const endData=await p.evaluate(()=>{tickHelm(90);return {err:err(),rudder:Play.helmTouch.rudder,drag:!!drag}});assert(endData.err<.02&&!endData.drag&&endData.rudder===0,JSON.stringify(endData));assert.deepEqual(errors,[]);console.log('PASS',look,JSON.stringify({first,steering,dragData,endData}));await p.close();
}
}finally{await b.close()}})().catch(e=>{console.error(e);process.exit(1)});
