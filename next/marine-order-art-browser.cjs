const {chromium}=require('playwright');
const assert=require('node:assert/strict');

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
  const layouts=process.env.LARGE?[['painted',1440,900],['real',1440,900]]:[['painted',844,390],['real',390,844]];
  for(const [look,width,height] of layouts){
   const p=await browser.newPage({viewport:{width,height},isMobile:!process.env.LARGE,hasTouch:!process.env.LARGE});
   const errors=[];p.on('pageerror',e=>errors.push(e.message));
   await p.addInitScript(()=>{
    window.requestAnimationFrame=()=>0;
    if(sessionStorage.artReady)return;
    sessionStorage.artReady='yes';
    localStorage.setItem('pirate-next.play.marine.v1',JSON.stringify({v:1,name:'Mara',side:'marine',rank:5,ranks10:1,arc:{ch:9,i:0,flags:{}},flags:{over:1}}));
   });
   const open=async()=>{
    await p.goto('http://127.0.0.1:'+(process.env.PORT||8765)+'/?voyage=marine&look='+look,{waitUntil:'commit',timeout:90000});
    await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista&&Play.orders,undefined,{polling:25,timeout:90000});
    await p.evaluate(()=>{
     const P=Play,b=P.isle('Lark Quay');let clock=19000;
     P.ashore(b);P.tale.leave();P.tale.land=()=>{};P.foes=[];P.talking=P.panel=false;
     const origin={x:player.x,z:player.y};window.artPlace=origin;
     const objects=[{id:'order-art-check-board',kind:'marine-order-board',x:origin.x-4,z:origin.z-11,rot:.14},{id:'order-art-check-parcel',kind:'marine-order-parcel',x:origin.x-1,z:origin.z-8.8,rot:.42,size:1.24}];
     P.parts.push({draw(list){list.push(...objects)}});
     $('tip').hidden=true;
     window.artFrame=(a,first=false)=>{yaw=a;pitch=first?.64:.24;zoom=first?1.24:1.87;eyes=first;clock+=33.4;vista(clock,b,yaw,pitch,eyes)};
     artFrame(0);
    });
    await p.addStyleTag({content:'#note,#banner,#goal{visibility:hidden!important}'});
   };
   await open();
   const shots=process.env.SHOTS;
   const snap=async name=>{if(shots)await p.screenshot({path:shots+'/'+look+'-'+name+'.png',timeout:90000})};
   const baseline=await p.evaluate(()=>vista.uniformRank());assert.equal(baseline,5);
   const portraits=[];
   for(const rank of [6,7,8,9]){
    const seen=await p.evaluate(rank=>{Play.promote(rank);artFrame(0);return vista.uniformRank()},rank);
    assert.equal(seen,rank);await snap('rank'+rank+'-back');
    await p.evaluate(()=>artFrame(Math.PI));
    await snap('rank'+rank+'-front');
    portraits.push(await p.evaluate(()=>pirateCaptainLikeness()));
   }
   assert.equal(new Set(portraits).size,4);
   const props=await p.evaluate(()=>{
    const P=Play,x=artPlace.x,z=artPlace.z;
    P.put(x-3,z-2);artFrame(0,true);
    const g=vista.stage.group.children.filter(o=>o.userData.orderArt).map(o=>o.userData.orderArt);
    const board=vista.stage.group.children.find(o=>o.userData.orderArt==='marine-order-board'),before=board.children.map(o=>o.rotation.x);
    for(let i=0;i<17;i++)artFrame(0,true);
    return {kinds:g.sort(),flutter:board.children.filter((o,i)=>Math.abs(o.rotation.x-before[i])>.001).length};
   });
   assert.deepEqual([...new Set(props.kinds)],['marine-order-board','marine-order-parcel']);assert.equal(props.flutter,4);
   await snap('props');
   await open();assert.equal(await p.evaluate(()=>vista.uniformRank()),9);
   assert.deepEqual(errors,[]);
   console.log('PASS',look,width,height,'four distinct captain uniforms, parcel, four fluttering papers, rank after reload');
   await p.close();
  }
 }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
