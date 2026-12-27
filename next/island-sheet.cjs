// Ten islands from fixed cameras: the town from eye height, and the island from the water. SHOTS=folder. next/ on 8765. LOOKS=painted
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const isles=['Petalwind','Lark Quay','Bellwater','Moondrop','Wolfsnow','Firebell','Ravenport','Green Cathedral','The Singing Reef','Winter Post'];
for(const look of (process.env.LOOKS||'painted').split(',')){const p=await b.newPage({viewport:{width:844,height:390},hasTouch:true,isMobile:true});p.on('pageerror',e=>console.log('ERR',e.message));
await p.addInitScript(()=>{window.requestAnimationFrame=()=>0;localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Rin',chapter:0,strands:0}))});
await p.goto('http://localhost:8765/?look='+look,{timeout:90000});await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on,{},{timeout:60000});
await p.addStyleTag({content:'body>*:not(canvas):not(#stage){visibility:hidden!important}canvas{visibility:visible!important}'});
await p.evaluate(()=>{const P=Play;P.fade=m=>m();window.ct=2e4;P.setRule=()=>0;window.F=n=>{for(let i=0;i<n;i++){ct+=33.4;P.safe=9;P.foes=[];frame(ct)}}});
for(const [i,n] of isles.entries())for(const v of ['town','sea']){await p.evaluate(([n,v])=>{const P=Play,w=P.isle(n);P.tale.leave();P.save.tales[n]={i:99,done:1,choice:'tie',flags:{}};
 if(v==='town'){P.ashore(w);P.tale.land(w);const s=w.sites.find(s=>s.kind==='town'),t=P.at('town',w);P.settle(t,w);P.put(t.x,t.z);vista.landAt(player);player.x=w.x+s.x;player.y=w.y+s.z+64;yaw=0;pitch=.13}
 else{const s=P.at('sea1',w);player.x=s.x+(s.x-w.x)*.12;player.y=s.z+(s.z-w.y)*.12;yaw=Math.atan2(w.x-player.x,-(w.y-player.y));pitch=.16}
 dir=yaw-Math.PI/2;for(let k=0;k<30&&P.talking;k++)P.ui.next(true);F(5)},[n,v]);
 await p.screenshot({path:process.env.SHOTS+'/isle-'+look+'-'+i+'-'+v+'.jpg',quality:84,timeout:90000})}
await p.close()}await b.close()})().catch(e=>{console.log('FAIL',e.message.split('\n')[0]);process.exit(1)});
