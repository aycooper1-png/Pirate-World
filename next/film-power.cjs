// film a power: ID=…, frames per gesture as crops
// Film a power in the open, both looks, frame by frame: ID=emberwake SHOTS=folder [LOOKS=painted] [ONLY=1,4] node film-power.cjs with next/ served on 8765.
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
for(const look of (process.env.LOOKS||'painted,real').split(',')){const p=await b.newPage({viewport:{width:640,height:400}});p.on('pageerror',e=>console.log('ERR',e.message));await p.addInitScript(()=>{window.requestAnimationFrame=()=>0});
await p.goto('http://localhost:8765/?test&look='+look,{timeout:90000});await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista,{},{timeout:60000});
await p.evaluate(id=>{const P=Play;window.ct=2e4;P.fade=m=>m();$('tip').hidden=true;window.F=(n,see)=>{for(let i=0;i<n;i++){ct+=33.4;if(see&&i===n-1)frame(ct);else{step(1/30,ct);P.tick(1/30,ct)}}};F(3);const I=P.isle('Test Island'),s=I.sites.find(s=>s.kind==='castle');window.O={x:I.x+s.x,z:I.y+s.z+118};P.testing.take(id);
window.NEW=()=>{P.foes=[];P.shots=[];held.clear();P.put(O.x,O.z);yaw=0;dir=-Math.PI/2;pitch=.14;zoom=1.05;P.save.hp=P.hearts();P.cutlassBalance=100;P.air?.on&&P.air.cancel?.();F(60);P.put(O.x,O.z);yaw=0;for(const x of [-5,5])P.spawn('cutter',O.x+x,O.z-15,{hp:60,name:'T'});P.foes.forEach((f,i)=>{f.t=99;f.x=O.x+(i?5:-5);f.z=O.z-15;f.state='rest'});F(2);P.safe=1e9;P.near=null};
for(const e of document.querySelectorAll('body>*:not(canvas):not(script)'))e.style.visibility='hidden'},process.env.ID);
const seq=async(n,start,steps,mid)=>{await p.evaluate(()=>NEW());await p.evaluate(start);let i=0;for(const s of steps){await p.evaluate(([s,m,i])=>{if(m)eval(m)(i);F(s,1)},[s,mid,i]);await p.screenshot({path:process.env.SHOTS+'/f-'+look+'-'+n+i+'.jpg',type:'jpeg',quality:84,timeout:90000,clip:{x:120,y:0,width:400,height:400}});i++}};
const only=process.env.ONLY?process.env.ONLY.split(','):null,run=(n,...a)=>!only||only.includes(n[0])?seq(n,...a):0;
await run('1tap',()=>Play.strayPlug().cast(false,0),[1,2,3,3,4,5]);
await run('2hold',()=>1,[1,1,1,2,4,8],"(i)=>{const s=Play.strayPlug();if(i<3)for(let k=0;k<12;k++){s.hold?.((i*12+k)/30,0);F(1)}if(i===3)s.cast(true,0,1.3)}");
await run('3tap',()=>Play.strayPlug().cast(false,1),[1,2,3,4,8,12]);
await run('4hold',()=>1,[1,1,1,2,4,8],"(i)=>{const s=Play.strayPlug();if(i<3)for(let k=0;k<12;k++){s.hold?.((i*12+k)/30,1);F(1)}if(i===3)s.cast(true,1,1.3)}");
await run('5pass',()=>{Play.safe=0;const f=Play.foes[0];f.x=O.x;f.z=O.z-4;F(1);Play.hurt(1,'',{from:f})},[1,2,3,5,8,12]);
if(process.env.ROLL)await run('6roll',()=>{Play.strayPlug().cast(false,1);F(14);Play.strayPlug().roll?.()},[1,2,3,4,5,8]);
await p.close()}
await b.close()})().catch(e=>{console.log('FAIL',e.message.slice(0,600));process.exit(1)})
