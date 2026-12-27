// Staged hostile vessel in actual voyage, but real K actions and moving sea actor.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{
 for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
 const p=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true});const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(()=>{window.requestAnimationFrame=()=>0;localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Rin',coins:20,hp:5,hull:6,stray:{v:1,id:'knockseed',rank:1,uses:0}}))});
 await p.goto('http://localhost:'+(process.env.PORT||8765)+'/?look='+look+'&voyage=adventure',{timeout:90000});await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&!!vista);
 await p.evaluate(()=>{const P=Play;P.fade=m=>m();document.querySelectorAll('dialog[open]').forEach(d=>d.close());P.panel=P.talking=false;$('tip').hidden=true;P.tale.leave();P.tale.land=()=>{};window.ct=20000;window.F=n=>{for(let i=0;i<n;i++){P.talking=P.panel=false;frame(ct+=33.4)}};const b=P.isle('Petalwind'),a=P.shore(b);P.ashore(b);let water=null;for(let r=200;r<6000&&!water;r+=100)for(let i=0;i<16;i++){const x=a.x+r*Math.cos(i*Math.PI/8),z=a.y+r*Math.sin(i*Math.PI/8);if(!P.footAt(x,z)&&climateAt(x,z).offshore>180){water={x,z};break}};if(!water)throw Error('no test sea');P.put(water.x,water.z);P.ship.sync();P.sea.clear();P.foes=[];P.safe=20;P.cutlassBalance=100;F(2)});
 const state=await p.evaluate(()=>({aboard:Play.ship.aboard,land:Play.land()?.name,m:Play.me(),busy:Play.busy(),stray:Play.save.stray}));console.log(state);assert(state.aboard&&!state.land,'on open water');
 const press=async()=>{await p.evaluate(()=>{for(const n of ['keydown','keyup'])dispatchEvent(new KeyboardEvent(n,{key:'k'}))});await p.evaluate(()=>F(2))};
 await press();let result=await p.evaluate(()=>({pending:Play.knockseed.pending().length,balance:Play.cutlassBalance}));assert.equal(result.pending,0);assert(result.balance<100,'wet deck costs Balance and fizzles');
 await p.evaluate(()=>{const P=Play;F(16);const m=P.me();P.cutlassBalance=100;window.hull=P.sea.add('cutter',m.x+30,m.z,{hp:10,t:20});F(1)});
 console.log('before',await p.evaluate(()=>({d:Play.far(hull.x,hull.z),near:Play.sea.nearHull()?.id,hp:hull.hp,aboard:Play.ship.aboard,balance:Play.cutlassBalance,land:Play.land()?.name,button:$('stray')?.hidden,busy:Play.busy()})));await press();result=await p.evaluate(()=>({pend:Play.knockseed.pending(),hp:hull.hp,d:Play.far(hull.x,hull.z),note:$('note')?.textContent,bal:Play.cutlassBalance,near:Play.sea.nearHull()?.id}));console.log('after',result);assert.equal(result.pend.length,1);assert.equal(result.pend[0].id,await p.evaluate(()=>hull.id));assert.equal(result.hp,10);
 await p.evaluate(()=>F(10));const follows=await p.evaluate(()=>{const s=Play.knockseed.pending()[0];return s&&Math.abs(s.x-hull.x)<1e-6&&Math.abs(s.z-hull.z)<1e-6});assert(follows,'seed follows moving vessel');
 if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/knock-'+look+'-'+width+'-hull.jpg',quality:85,timeout:90000});
 await p.evaluate(()=>F(30));result=await p.evaluate(()=>({pending:Play.knockseed.pending().length,hp:hull.hp,own:Play.save.hull}));assert.equal(result.pending,0);assert.equal(result.hp,8);assert.equal(result.own,6);
 assert.deepEqual(errors,[]);console.log('PASS',look,width+'x'+height,'own deck fizzle, moving hull attachment, delayed two-hit blast');await p.close()
 }
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1})
