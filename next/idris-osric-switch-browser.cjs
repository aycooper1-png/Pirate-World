// 193 joined test: ordinary sign taps, no duplicate combat/bar, mutually exclusive challenges.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
const p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true}),errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',e=>{if(e.type()==='error')errors.push(e.text())});
await p.addInitScript(()=>requestAnimationFrame=()=>0);await p.goto((process.env.PW_URL||'http://127.0.0.1:8765/')+'?test&look='+look,{timeout:90000});
await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&Play.idrisFight&&Play.osricFight&&vista,{},{timeout:90000,polling:100});
await p.evaluate(()=>{const P=Play,b=P.isle('Test Island'),c=b.sites.find(s=>s.kind==='castle');window.X=b.x+c.x;window.Z=b.y+c.z;P.fade=m=>m();P.ui.close();P.panel=P.talking=false;P.testing.take(null);P.ship.aboard=false;P.ship.trip=null;let ct=30000;window.F=(n=1)=>{for(let i=0;i<n;i++)frame(ct+=33.4)};window.at=(x,z)=>{player.x=x;player.y=z;vista.landAt(player);P.push.x=P.push.z=0;F(3)};});
const sign=async(dx,dz,label)=>{const s=await p.evaluate(([dx,dz])=>{at(X+dx,Z+dz);return Play.near?.label},[dx,dz]);assert.equal(s,'Press: '+label);const r=await p.locator('#act').boundingBox();assert(r);await p.touchscreen.tap(r.x+r.width/2,r.y+r.height/2);await p.evaluate(()=>F(2));};
const state=()=>p.evaluate(()=>({idris:Play.idrisFight.on,osric:Play.osricFight.on,retainers:Play.osricFight.retainers().length,view:!!vista}));
await sign(-8,-38,'Idris · rope memory');assert.deepEqual(await state(),{idris:true,osric:false,retainers:0,view:true});
await sign(8,-38,'Osric · Winter King');assert.deepEqual(await state(),{idris:false,osric:true,retainers:0,view:true});
await p.evaluate(()=>at(X,Z-7));assert.equal(await p.evaluate(()=>Play.near?.label),'Take the frozen spear');const r=await p.locator('#act').boundingBox();await p.touchscreen.tap(r.x+r.width/2,r.y+r.height/2);await p.evaluate(()=>F(3));assert((await state()).retainers>0);
await sign(-8,-38,'Idris · rope memory');assert.deepEqual(await state(),{idris:true,osric:false,retainers:0,view:true});assert(await p.evaluate(()=>!Play.foes.some(f=>f.group==='osric-retinue'||f.id==='osric-memory')));
await sign(-7,38,'Clear');assert.deepEqual(await state(),{idris:false,osric:false,retainers:0,view:true});assert.deepEqual(errors,[]);console.log('PASS',look,width,height,'both signs, activated retinue, switching, Clear');await p.close()
}}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
