// Actual rendered, level roof support, real K press and safe descent/reload.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{
 for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
 const p=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true}); const errors=[];p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)});
 await p.addInitScript(()=>{window.requestAnimationFrame=()=>0;localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Rin',coins:20,hp:5,hull:6,stray:{v:1,id:'knockseed',rank:1,uses:0}}))});
 await p.goto('http://localhost:'+(process.env.PORT||8765)+'/?look='+look+'&voyage=adventure',{timeout:90000});await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&!!vista);
 const area=await p.evaluate(()=>{
 const P=Play;P.fade=m=>m();document.querySelectorAll('dialog[open]').forEach(d=>d.close());P.panel=P.talking=false;$('tip').hidden=true;P.tale.leave();P.tale.land=()=>{};window.ct=20000;window.F=n=>{for(let i=0;i<n;i++){P.talking=P.panel=false;frame(ct+=33.4)}};
 const b=P.isle('Sunspill'),x=178168.7547642648,z=88026.00876089082,u=178128.18587956065,v=88015.13836099651;P.ashore(b);P.put(u,v);vista.landAt(player);F(3);P.foes=[];P.safe=20;
 const roof=vista.roofAt(x,z);if(!roof||!vista.free(u,v))return null;yaw=Math.atan2(z-v,x-u)+Math.PI/2;pitch=.75;F(8);P.cutlassBalance=100;return {x:u,z:v,roofX:x,roofZ:z,b:b.name,y:roof.y};
 });console.log('roof candidate',look,area);assert(area,'actual broad roof reachable from open ground');
 await p.evaluate(()=>{for(const n of ['keydown','keyup'])dispatchEvent(new KeyboardEvent(n,{key:'k'}))});await p.evaluate(()=>F(80));const r=await p.evaluate(()=>({perch:Play.knockPerch,m:Play.me(),h:jumpHeight(),hp:Play.save.hp}));console.log('perch',look,r.h,r.hp);assert(r.perch&&r.h>4&&r.hp===5,'standing on actual roof');assert(Math.hypot(r.m.x-area.roofX,r.m.z-area.roofZ)<.5);
 await p.keyboard.down('w');await p.evaluate(()=>F(8));await p.keyboard.up('w');const walk=await p.evaluate(()=>({m:Play.me(),perch:!!Play.knockPerch,hit:$('hit').hidden,roll:$('roll').hidden}));assert(walk.perch&&walk.hit&&walk.roll&&Math.hypot(walk.m.x-r.m.x,walk.m.z-r.m.z)>.25,'supported roof walk, ground combat hidden');if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/knock-'+look+'-'+width+'-roof.jpg',quality:85,timeout:90000});
 const saved=await p.evaluate(()=>{Play.keep();return JSON.parse(localStorage.getItem('pirate-next.play.v1')).pos});assert(Math.hypot(saved.x-area.x,saved.y-area.z)<1,'roof save is safe ground');
 await p.keyboard.press('Space');await p.evaluate(()=>F(45));let q=await p.evaluate(()=>({perch:Play.knockPerch,flight:Play.knockFlight,pos:Play.me(),hp:Play.save.hp}));assert(!q.perch&&!q.flight&&q.hp===5&&Math.hypot(q.pos.x-area.x,q.pos.z-area.z)<2,'jump safely descends');
 assert.deepEqual(errors,[]);console.log('PASS',look,width+'x'+height,'real roof, safe save, descent');await p.close()
 }
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1})
