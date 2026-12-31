// Serve this directory; CHROME=/path/to/chromium node cutter-interior-browser.cjs
const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox']});try{
for(const [name,width,height] of [['landscape',844,390],['portrait',390,844]]){
 const p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true});const errors=[];p.on('pageerror',e=>errors.push(e.message));await p.goto((process.env.PW_URL||'http://127.0.0.1:8887/')+'cutter-interior-study.html');await p.waitForFunction(()=>window.cutStudy);const cd=await p.context().newCDPSession(p),r=await p.locator('#joystick').boundingBox(),at=(dx,dy)=>({x:r.x+r.width/2+dx*r.width*.43,y:r.y+r.height/2+dy*r.height*.43,id:1});
 const press=(dx,dy)=>cd.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[at(dx,dy)]});const release=()=>cd.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});const state=()=>p.evaluate(()=>cutStudy.state());
 const shots=process.env.SHOTS;if(shots)fs.mkdirSync(shots,{recursive:true});const shot=async phase=>{if(shots)await p.screenshot({path:`${shots}/${name}-${phase}.jpg`,type:'jpeg',quality:85})};
 const start=await state();assert.equal(start.level,'deck');await shot('deck');await press(.90,-.105);await p.waitForFunction(()=>cutStudy.state().level==='stairs'&&cutStudy.state().z>2.45,{},{timeout:10000});await release();let mid=await state();assert(mid.y<start.y-.5);await p.waitForTimeout(320);assert.deepEqual(await state(),mid);await shot('stair');
 await press(.90,-.105);await p.waitForFunction(()=>cutStudy.state().level==='hold',{},{timeout:10000});await release();let hold=await state();assert.equal(hold.y,-.55);await shot('hold');
 await press(-.90,.105);await p.waitForFunction(()=>cutStudy.state().level==='stairs'&&cutStudy.state().z<3.25,{},{timeout:10000});await release();await press(-.90,.105);await p.waitForFunction(()=>cutStudy.state().level==='deck',{},{timeout:10000});await release();let back=await state();assert(back.y>1.8);assert.deepEqual(errors,[]);console.log('PASS',name,JSON.stringify({start,mid,hold,back,paused:true,errors}));await p.close();
}
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
