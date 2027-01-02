// Staged actual input for burden, throw, drop, recovery, weak Spirit final hold.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{
for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
 const p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true}),errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',e=>{if(e.type()==='error')errors.push(e.text())});
 const tap=async()=>{const el=p.locator('#act');await el.waitFor({state:'visible',timeout:30000});const q=await el.boundingBox();assert(q&&q.width>0&&q.height>0);await p.touchscreen.tap(q.x+q.width/2,q.y+q.height/2)};
 await p.addInitScript(()=>requestAnimationFrame=()=>0);await p.goto((process.env.PW_URL||'http://127.0.0.1:8765/')+'?test&look='+look,{timeout:90000});await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&Play.osricFight&&vista,{},{timeout:90000,polling:100});
 await p.evaluate(()=>{const P=Play,b=P.isle('Test Island'),c=b.sites.find(s=>s.kind==='castle');window.X=b.x+c.x;window.Z=b.y+c.z;P.fade=m=>m();P.ui.close();P.panel=P.talking=false;P.testing.take(null);P.ship.aboard=false;P.ship.trip=null;let ct=30000;window.F=(n=1,render=false)=>{for(let i=0;i<n;i++){ct+=33.4;if(render)frame(ct);else{step(1/30,ct);P.tick(1/30,ct)}}};window.at=(x,z)=>{player.x=x;player.y=z;vista.landAt(player);P.push.x=P.push.z=0};window.tier=q=>{for(const k of ['listen','hold','press'])P.keel.testTier(k,q)};at(X+8,Z-38);F(3,true)});
 await tap();await p.evaluate(()=>{at(X,Z-7);F(2,true)});await tap();
 const throwBefore=await p.evaluate(()=>{const P=Play,H=P.osricFight,s=H.state();tier(0);P.safe=999;at(X,Z+8);let i=0;while(s.phase!=='recover'&&i++<150)F();F(1,true);return {label:P.near?.label,hp:s.hp,burden:s.burden,phase:s.phase}});assert.equal(throwBefore.label,'Throw the borrowed spear');
 await tap();const thrown=await p.evaluate(()=>{const P=Play,s=P.osricFight.state();F(1,true);return {hp:s.hp,burden:s.burden,carried:s.carried,label:P.near?.label}});assert(thrown.hp<throwBefore.hp&&thrown.burden-throwBefore.burden>=17&&thrown.carried);
 const dropped=await p.evaluate(()=>{const P=Play,H=P.osricFight,s=H.state();let i=0;while(s.burden<33&&i++<150)F();F(1,true);return {label:P.near?.label,burden:s.burden}});assert.equal(dropped.label,'Put the spear down');
 await tap();const recovery=await p.evaluate(()=>{const P=Play,s=P.osricFight.state();F(130);F(1,true);return {carried:s.carried,burden:s.burden,label:P.near?.label}});assert(!recovery.carried&&recovery.burden===0&&recovery.label==='Lift the spear again');
 await tap();await p.evaluate(()=>{tier(4);F(1,true)});assert(await p.evaluate(()=>Play.osricFight.state().carried));
 // Through the actual wound API, staged (not a natural 15-man victory).
 const victory=await p.evaluate(()=>{const P=Play,H=P.osricFight,s=H.state();at(X+21,Z+20);let n=0;while(s.defeated.length<15&&n++<120){for(const f of H.retainers())if(f.hp>0)P.wound(f,12,true,false,'sword');F(9)}let k=0;while(s.hp>0&&k++<40){const f=P.foes.find(f=>f.id==='osric-memory');if(f)P.wound(f,8,true,false,'sword');F(9)}at(X,Z);tier(3);F(3,true);return {label:P.near?.label,defeated:s.defeated.length,hp:s.hp}});assert(victory.label==='Hold the spear in his place'&&victory.defeated===15&&victory.hp===0);
 await tap();const weak=await p.evaluate(()=>{const P=Play,s=P.osricFight.state();F(380);F(1,true);return {phase:s.phase,result:s.result,burden:s.burden,view:!!vista}});assert(weak.phase==='failed'&&weak.result!=='restored'&&weak.view);assert.deepEqual(errors,[]);
 console.log('PASS',look,{throwBefore,thrown,dropped,recovery,weak});await p.close();
}
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
