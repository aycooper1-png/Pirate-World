const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{
for(const [look,width,height] of [['painted',844,390],['real',390,844]].filter(([look])=>!process.env.LOOKS||process.env.LOOKS.includes(look))){
 const p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true});const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(()=>window.requestAnimationFrame=()=>0);
 const base='http://localhost:'+(process.env.PORT||8765)+'/';
 const shot=async(name)=>{if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/034b-'+name+'-'+look+'.jpg',quality:85,timeout:90000})};
 await p.goto(base+'?voyage=marine&look='+look,{timeout:90000});await p.waitForSelector('#seaName',{timeout:90000});
 await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&!!vista);
 await p.fill('#seaName','Cadet Wren');
 assert(await p.locator('#tailor [data-k=coat]').isHidden());
 await p.locator('[aria-label="face C"]').click();await p.locator('[aria-label="skin Bronze"]').click();
 await p.locator('#tailor .portrait button').click();await shot('fit');
 await p.locator('#tailor .save').click();
 await p.evaluate(()=>{Play.fade=f=>f();window.ct=20000;window.F=n=>{for(let i=0;i<n;i++){if(Play.talking)Play.ui.next(true);Play.panel=false;frame(ct+=33.4)}};$('tip').hidden=true;F(4)});
 assert.equal(await p.evaluate(()=>vista.uniformRank()),0);
 await shot('cadet');
 const a=await p.evaluate(()=>pirateCaptainLikeness());assert(a.length>5000);
 await p.evaluate(()=>{Play.promote(3);F(2)});
 assert.equal(await p.evaluate(()=>vista.uniformRank()),3);const promoted=await p.evaluate(()=>pirateCaptainLikeness());assert(promoted!==a);
 await p.evaluate(()=>{Play.ui.log('now')});await shot('rank');await p.evaluate(()=>{Play.ui.close();Play.panel=false});
 await p.evaluate(()=>{const P=Play,b=P.isle('Moondrop'),a=P.shore(b);P.tale.leave();P.tale.land=()=>{};P.sea.clear();let water;for(let r=200;r<6000&&!water;r+=100)for(let i=0;i<16;i++){const x=a.x+r*Math.cos(i*Math.PI/8),z=a.y+r*Math.sin(i*Math.PI/8);if(!P.footAt(x,z)&&climateAt(x,z).offshore>180){water={x,z};break}};P.put(water.x,water.z);P.ship.sync();P.helm.sail=2;F(6)});
 await shot('ship');
 const saved=await p.evaluate(()=>localStorage.getItem('pirate-next.captain.marine.v1'));
 await p.evaluate(()=>{Play.save.side='pirate';Play.save.colours='one broken link';Play.keep();F(3)});
 assert.equal(await p.evaluate(()=>vista.uniformRank()),-1);assert.notEqual(await p.evaluate(()=>pirateCaptainLikeness()),promoted);
 assert.equal(await p.evaluate(()=>localStorage.getItem('pirate-next.captain.marine.v1')),saved);
 await p.reload({timeout:90000});await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&!!vista);assert.equal(await p.evaluate(()=>Play.save.side),'pirate');assert.equal(await p.evaluate(()=>vista.uniformRank()),-1);
 assert.deepEqual(errors,[]);console.log('PASS',look,width+'x'+height,'fresh Marine fitting, coat/rank, ship, turned side, saved captain and reload');await p.close()
}
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1})
