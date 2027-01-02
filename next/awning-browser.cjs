// Same game render, same camera snapshot; staged natural encounter coordinates.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{
for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
 const p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true}),errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',e=>{if(e.type()==='error'&&!/favicon|404/.test(e.text()))errors.push(e.text())});
 await p.addInitScript(()=>requestAnimationFrame=()=>0);
 await p.goto((process.env.PW_URL||'http://127.0.0.1:8765/')+'?test&awningtest&look='+look,{timeout:90000});await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista?.awningAudit,{},{timeout:90000,polling:100});
 const start=await p.evaluate(()=>{const P=Play,w=P.isle('Lark Quay');P.fade=m=>m();P.tale.leave();P.tale.land=()=>{};P.ashore(w);P.testing.take(null);P.ui.close();P.panel=P.talking=false;P.clearFoes();P.shots=[];P.goal=null;P.safe=999;P.ship.aboard=false;P.ship.trip=null;P.focus.release();let ct=20000;
 window.F=(n=1)=>{for(let i=0;i<n;i++){ct+=33.4;P.safe=999;frame(ct)}};
 window.at=(x,z,a)=>{P.put(x,z);vista.landAt(player);yaw=a;dir=yaw-Math.PI/2;pitch=.24;P.push.x=P.push.z=0};
 at(212802.18,68160.97,1.77);F(6);
 const foe=P.spawn('duelist',212813.73,68155.82,{name:'Sergeant proxy',size:1.5,hp:14,group:'awning-test'});P.spawn('duelist',212793.2,68148.2,{hp:8,group:'awning-test'});P.spawn('duelist',212797.5,68170.0,{hp:8,group:'awning-test'});
 F(18);return {land:P.land()?.name,hero:P.me(),foe:!!foe,initial:vista.awningAudit(),view:!!vista};});
 console.log('START',look,JSON.stringify(start));assert(start.land==='Lark Quay'&&start.view&&start.foe&&start.initial.panels>0&&start.initial.untagged>0);
 // The prior natural positions are used first; if camera geometry varies, scan
 // only actual player camera yaw and nearby open ground to find cloth in the ray.
 const q=await p.evaluate(()=>{let best=vista.awningAudit(),pose={x:player.x,z:player.y,a:yaw};for(const [x,z] of [[212802.18,68160.97],[212803.9,68159.37],[212802.55,68160.73],[212805,68157],[212800,68164]]){for(let i=0;i<8;i++){if(best.peak>.90&&best.cut>=2)break;at(x,z,i*Math.PI/4);F(10);const n=vista.awningAudit();if(n.peak>best.peak||n.peak===best.peak&&n.cut>best.cut){best=n;pose={x,z,a:i*Math.PI/4}}}if(best.peak>.90&&best.cut>=2)break}
 at(pose.x,pose.z,pose.a);F(18);return {pose,audit:vista.awningAudit(),solid: vista.solid(pose.x,pose.z,.4),cam:vista.cameraProbe()};});console.log('MATCH',look,JSON.stringify(q));
 assert(q.audit.on&&q.audit.cut>0&&q.audit.peak>.25,JSON.stringify(q));
 const out=process.env.SHOTS;if(out){for(const [label,on] of [['before',false],['after',true]]){const u=await p.evaluate(on=>{vista.awningPicture(on);return document.getElementById('vista').toDataURL('image/jpeg',.9)},on);fs.writeFileSync(out+'/'+look+'-'+label+'.jpg',Buffer.from(u.split(',')[1],'base64'))}}
 const locked=await p.evaluate(()=>{const P=Play;P.focus.next();F(20);return vista.awningAudit()});console.log('LOCK',look,JSON.stringify(locked));assert(locked.on&&locked.foe);
 const off=await p.evaluate(()=>{const P=Play;P.clearFoes();P.focus.release();at(212802.18,68160.97,1.77+Math.PI);F(20);return vista.awningAudit()});console.log('AWAY',look,JSON.stringify(off));
 assert(off.on&&off.untagged>0&&off.panels>0);assert.deepEqual(errors,[]);console.log('PASS',look);await p.close();
}
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
