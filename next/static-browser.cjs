// Test Island condition rehearsal. Actual sign/action touches; positions and proxy wounds are staged.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
const p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true}),errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',e=>{if(e.type()==='error')errors.push(e.text())});await p.addInitScript(()=>requestAnimationFrame=()=>0);
await p.goto((process.env.PW_URL||'http://127.0.0.1:8765/')+'?test&look='+look,{timeout:90000});await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&Play.staticFight&&vista,{},{timeout:90000,polling:100});
await p.evaluate(()=>{const P=Play,b=P.isle('Test Island'),c=b.sites.find(s=>s.kind==='castle');window.X=b.x+c.x;window.Z=b.y+c.z;P.fade=m=>m();P.ui.close();P.panel=P.talking=false;P.testing.take(null);P.ship.aboard=false;P.ship.trip=null;let ct=30000;window.F=(n=1,render=false)=>{for(let i=0;i<n;i++){ct+=33.4;if(render)frame(ct);else{step(1/30,ct);P.tick(1/30,ct)}}};window.at=(x,z)=>{player.x=x;player.y=z;vista.landAt(player);P.push.x=P.push.z=0};});
const press=async(dx,dz,label)=>{const q=await p.evaluate(([dx,dz])=>{at(X+dx,Z+dz);F(3,true);return Play.near?.label},[dx,dz]);assert.equal(q,label);const r=await p.locator('#act').boundingBox();assert(r);await p.touchscreen.tap(r.x+r.width/2,r.y+r.height/2);await p.evaluate(()=>F(2,true))};
await press(-40,54,'Press: Static · conditions');assert.equal(await p.evaluate(()=>Play.staticFight.state().stage),'locked');assert(!await p.evaluate(()=>Play.staticFight.foe()));
await press(0,0,'Test: Ordo has fallen');assert.equal(await p.evaluate(()=>Play.staticFight.state().stage),'duel');assert(await p.evaluate(()=>Play.foes.includes(Play.staticFight.foe())));
const prior=await p.evaluate(()=>{const P=Play,f=P.staticFight.foe();return {hp:f.hp,flags:Object.keys(P.save.flags)} });assert.equal(prior.hp,10);
// Stage an ordinary engine wound, not an edited completion flag; defeat must follow actual hp.
await p.evaluate(()=>{const P=Play,f=P.staticFight.foe();P.wound(f,20,true,false,'sword');F(3,true)});assert.equal(await p.evaluate(()=>Play.staticFight.state().stage),'restore');
await press(-13,9,'Release the still wind');assert.equal(await p.evaluate(()=>Play.staticFight.state().released.length),1);
assert.notEqual(await p.evaluate(()=>Play.near?.label),'Release the still wind');
await press(13,9,'Release the still bell');await press(0,-14,'Release the still bird');assert.equal(await p.evaluate(()=>Play.staticFight.state().stage),'show');
await press(0,0,'Test: show the change he likes');assert(await p.evaluate(()=>pirateStatic.eligible(Play.staticFight.state())));assert.equal(await p.evaluate(()=>Play.staticFight.state().stage),'complete');
await press(-7,38,'Press: Clear');assert.equal(await p.evaluate(()=>Play.staticFight.on),false);assert.equal(await p.evaluate(()=>Play.foes.filter(f=>f.group==='static-proxy').length),0);assert.deepEqual(errors,[]);console.log('PASS',look,width,height,'sign, Ordo gate, proxy wound, three distinct release taps, accepted change, Clear');await p.close();
}}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
