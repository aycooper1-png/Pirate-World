// Staged runtime regression: preserve an authored sea objective, but show the next chapter's destination on departure from an unfinished land errand.
const {chromium}=require('playwright'),A=require('node:assert/strict');
(async()=>{const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{
for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
 const p=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true}),errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(()=>{requestAnimationFrame=()=>0;});await p.goto((process.env.PW_URL||'http://127.0.0.1:8765/')+'?test&look='+look,{timeout:90000});await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista,{},{timeout:90000});
 const result=await p.evaluate(()=>{
 const P=Play;let t=30000;const tick=()=>{P.ui.close();P.panel=P.talking=P.fading=false;P.tick(1/30,t+=33.4)};P.safe=1e9;
 const setup=(name,i)=>{P.tale.leave();P.save.side='pirate';P.save.arc={ch:2,i,flags:{pay:1}};P.save.aim=null;const b=P.isle(name);P.save.tales[name]={i:0,flags:{}};P.save.reached[name]=1;P.ashore(b);P.ship.sync();tick();if(!P.tale.current?.step)throw Error('No active '+name);return b};
 const wet=b=>{for(let r=0;r<1.25;r+=.015)for(let k=0;k<64;k++){const a=k*Math.PI/32,x=b.x+Math.cos(a)*b.w*r,z=b.y+Math.sin(a)*b.h*r;if(!P.footAt(x,z)&&Math.abs(x-b.x)<b.w*1.25&&Math.abs(z-b.y)<b.h*1.25)return{x,z}}throw Error('no nearby water')};
 const sail=b=>{const q=wet(b);P.put(q.x,q.z);P.ship.sync();P.ship.deck=null;P.ship.moor=null;P.ship.trip=null;P.ship.aboard=true;tick();return {goal:P.goal,story:P.story.pointer(),step:P.tale.current?.def?.do,seaStep:!!P.tale.current?.step?.sea,land:P.land()?.name||null}};
 const b=setup('Lark Quay',0),land={goal:P.goal,step:P.tale.current?.def?.do};const departure=sail(b);
 // A real authored chapter-2 cannon encounter must retain the hunt objective, not replace it with generic destination text.
 const m=b,mpos=wet(m);P.put(mpos.x,mpos.z);P.ship.sync();P.ship.deck=null;P.ship.trip=null;P.ship.aboard=true;P.ship.moor={t:1,x:mpos.x,y:mpos.z,course:P.ship.course,g:{x:m.x,y:m.y}};tick();const moored={goal:P.goal,story:P.story.pointer()};
 const c=setup('Coconut Cay',5),sea=sail(c);
 return {land,departure,moored,sea};
 });
 console.log(JSON.stringify({look,result,errors}));A.deepEqual(errors,[]);A(result.land.goal?.text);A.equal(result.departure.land,null);A.equal(result.departure.seaStep,false);if(process.env.EXPECT_BASELINE==='1'){A.equal(result.departure.goal?.text,result.land.goal?.text);A.equal(result.departure.goal?.sea,1);A.notEqual(result.departure.goal?.text,result.departure.story?.text)}else{A.equal(result.departure.goal?.text,result.departure.story?.text,'departing land errand must not mask destination');A.equal(result.departure.goal?.sea,undefined)}A.equal(result.moored.goal?.text,result.land.goal?.text);A.equal(result.moored.goal?.sea,1);A.equal(result.sea.seaStep,true);A.equal(result.sea.goal?.sea,1);A.match(result.sea.goal.text,/Two cutters/);await p.close();
}
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
