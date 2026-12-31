// Actual Chromium combat contact regression: fixed front and rear human targets,
// both looks, 30/60Hz, multiple headings and rear offsets; no production edits.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{
for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
 const p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(()=>{window.requestAnimationFrame=()=>0;localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Rin'}))});
 await p.goto('http://127.0.0.1:'+(process.env.PORT||8902)+'/?look='+look,{timeout:90000});
 await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista,{},{timeout:90000});
 const rows=await p.evaluate(()=>{
 let clock=60000;const P=Play;P.fade=m=>m();P.tale.leave();P.tale.land=()=>{};P.foes=[];P.safe=999;P.calm=99;P.talking=false;P.panel=false;P.fading=false;
 const origin=P.me(),results=[];
 const wound=P.cutlassWound,record=[];P.cutlassWound=(f,...args)=>{const m=P.me(),a=Math.atan2(f.x-m.x,f.z-m.z),delta=Math.abs(P.turn(P.attackAngle,a));record.push({who:f.mark,delta,d:P.far(f.x,f.z),angle:P.attackAngle,x:f.x-m.x,z:f.z-m.z,pose:P.cutlassPose()?.phase});return wound(f,...args)};
 for(const hz of [30,60])for(const angle of [-Math.PI/2,0,Math.PI/2,Math.PI])for(const rear of [2,3.2,5,6.5])for(const side of [0,.9]){
 P.foes=[];P.cutlassCancel();P.wait=0;P.cutlassBalance=100;P.safe=999;P.calm=99;P.focus?.unlock?.();P.put(origin.x,origin.z);held.clear();dx=dy=0;walking=false;dir=angle;yaw=angle+Math.PI/2;
 const m=P.me(),put=(d,l,mark)=>{const f=P.spawn('duelist',m.x+d*Math.cos(angle)-l*Math.sin(angle),m.z+d*Math.sin(angle)+l*Math.cos(angle),{hp:40,t:20,born:1,state:'rest'});f.mark=mark;return f};
 const front=put(5,0,'front'),back=put(-rear,side,'back');const before=front.hp;record.length=0;
 const started=P.strike();const windup=front.hp===before;
 for(let i=0;i<hz;i++){clock+=1000/hz;step(1/hz,clock);P.tick(1/hz,clock)}
 results.push({hz,angle,rear,side,started,windup,front:front.hp,back:back.hp,record:record.slice()});
 }
 P.cutlassWound=wound;return results;
 });
 const rear=rows.filter(r=>r.back<40),front=rows.filter(r=>!r.started||!r.windup||r.front===40);
 console.log(look,JSON.stringify({cases:rows.length,rear:rear.length,frontMiss:front.length,examples:rear.slice(0,8),frontExamples:front.slice(0,3),errors}));
 if(!process.env.DIAG){assert.equal(rear.length,0);assert.equal(front.length,0);assert.deepEqual(errors,[])}
 await p.close()
}
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
