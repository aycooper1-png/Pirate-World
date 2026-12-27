const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{
for(const [look,width,height] of [['painted',844,390],['real',390,844]].filter(([look])=>!process.env.LOOKS||process.env.LOOKS.includes(look))){
 const p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true}),errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(()=>{window.requestAnimationFrame=()=>0;localStorage.setItem('pirate-next.play.marine.v1',JSON.stringify({v:1,name:'Rook',side:'marine',chapter:99,arc:{ch:0,i:0,flags:{}}}));localStorage.setItem('pirate-next.captain.marine.v1',JSON.stringify({name:'Rook',skin:2,face:1,hair:1,coat:0}))});
 await p.goto('http://localhost:'+(process.env.PORT||8765)+'/?voyage=marine&look='+look,{timeout:90000});await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&!!vista);
 const shot=async(name)=>{if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/034b-academy-'+name+'-'+look+'.jpg',quality:85,timeout:90000})};
 const info=await p.evaluate(()=>{const P=Play;P.fade=f=>f();P.tale.leave();window.LAND=P.tale.land;P.tale.land=()=>{};P.safe=9;P.panel=false;P.talking=false;$('tip').hidden=true;window.ct=20000;window.M=P.isle('Moondrop');window.A=M.sites.find(s=>s.kind==='town');window.F=n=>{for(let i=0;i<n;i++){P.panel=P.talking=false;frame(ct+=33.4)}};window.GO=(x,z,y=0,pi=.12)=>{P.put(M.x+A.x+x,M.y+A.z+z);P.ship.sync();vista.landAt(player);eyes=true;yaw=y;pitch=pi;F(5)};GO(0,118,0,.02);return {name:A.name,townCount:M.sites.filter(s=>s.kind==='town').length,shore:P.land()?.name}});
 assert.deepEqual(info,{name:'Four Seas Academy',townCount:2,shore:'Moondrop'});await shot('gate');
 const q=await p.evaluate(()=>{GO(0,48,0,.14);for(let i=0;i<50;i++)vista.bodies();const x=M.x+A.x,z=M.y+A.z;const s=(u,v,r=1.2)=>vista.solid(x+u,z+v,r);const c=vista.bodies().filter(([u,v])=>u>x-42&&u<x-5&&v>z-10&&v<z+12).length;return {center:s(0,73),gate:s(18,73)||s(26,73),gateBlock:!vista.free(x+22,z+73),yard:s(0,0),side:s(-82,0),wall:s(-80,38)||s(-84,38),wallBlock:!vista.free(x-82,z+38),recruits:c}});
 console.log(look,q);assert(!q.center&&q.gate&&q.gateBlock&&!q.yard&&!q.side&&q.wall&&q.wallBlock&&q.recruits>=6);
 await shot('court');
 await p.evaluate(()=>GO(0,18,-.85,.19));await shot('drill');
 const quests=await p.evaluate(()=>{let a=[];for(const key of ['town','town+20+16','town+20+20','town+30+34']){const q=Play.at(key,M);a.push([key,vista.free(q.x,q.z),vista.solid(q.x,q.z,1.2)])}return a});
 console.log(look,quests);assert(quests.every(x=>!x[2]),'canonical story points still clear');
 const race=await p.evaluate(()=>{const P=Play;P.tale.leave();P.tale.land=LAND;P.save.arc={ch:0,i:2,flags:{}};P.safe=999;P.tale.land(M);let n=0;while(!P.goal?.x&&n++<30){step(1/30,ct+=33.4);P.tick(1/30,ct)}const start=P.goal;P.put(start.x,start.z);P.ship.sync();eyes=false;yaw=0;let frames=0;while(P.save.arc.i===2&&frames++<1500){if(P.talking){P.ui.next(true);continue}const g=P.goal;if(g&&Number.isFinite(g.x)){const a=Math.atan2(g.x-player.x,-(g.z-player.y))-yaw;priorInput=null;dx=Math.sin(a);dy=-Math.cos(a)}step(1/30,ct+=33.4);P.tick(1/30,ct);dx=dy=0}return {step:P.save.arc.i,seconds:frames/30,goal:P.goal?.text}});
 console.log(look,race);assert(race.step===3&&race.seconds<20,'real movement completes course around physical academy walls');
 assert.deepEqual(errors,[]);console.log('PASS',look,'two towns, gates, solid wall, drill row, clear existing story points');await p.close()
}
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1})
