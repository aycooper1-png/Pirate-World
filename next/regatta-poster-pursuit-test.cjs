// Staged actual Chromium: the independent bounty-hunter clock, not the ordinary
// sea scheduler. Ordinary random event handlers are disabled only in this fixture;
// the poster-pursuit tick, cutter construction and authored race remain real.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME||'/tmp/chromium',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{
for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
 const p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(()=>{window.requestAnimationFrame=()=>0;localStorage.setItem('pirate-next.play.pirate.v1',JSON.stringify({v:1,name:'Rin',side:'pirate',chapter:99,bounty:1100,arc:{ch:4,i:2,flags:{}}}))});
 await p.goto((process.env.PW_URL||'http://127.0.0.1:8765/')+'?voyage=pirate&look='+look,{timeout:90000});await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on,{}, {timeout:90000});
 const out=await p.evaluate(()=>{
 const P=Play;P.fade=m=>m();$('tip').hidden=true;const w=P.isle('Springtide');let ct=20000;
 const F=n=>{for(let i=0;i<n;i++){ct+=33.4;if(P.talking){P.ui.next(true);continue}P.safe=9;P.ship.speed=100;P.tick(1/30,ct)}};
 P.tale.leave();P.save.arc={ch:4,i:2,flags:{}};P.ashore(w);P.tale.land(w);F(3);
 const race=P.tale.current?.step;if(!race?.gates)return {wrong:P.tale.current?.def?.do};
 const start=race.gates[0],a=Math.atan2(start.z-w.y,start.x-w.x);let q;
 for(let d=300;d<1100;d+=100){const x=start.x+Math.cos(a)*d,z=start.z+Math.sin(a)*d;if(!islandAt(x,z)&&climateAt(x,z).offshore>430){q={x,z};break}}
 if(!q)return {noOpenWater:true};
 const place=({x,z})=>{player.x=x;player.y=z;Object.assign(P.ship,{x,y:z,aboard:true,deck:null,trip:null,moor:null,gangway:null,speed:100,course:a})};
 for(const k of Object.keys(P.sea.events))P.sea.events[k]=()=>0;
 const original=P.sea.add,spawns=[];let phase='approach';
 P.sea.add=function(kind,...args){const enemy=original.call(this,kind,...args);if(enemy&&kind==='cutter')spawns.push({phase,t:P.time,kind});return enemy};
 P.sea.clear();place(q);F(4800);
 const approach=spawns.filter(e=>e.phase==='approach');P.sea.clear();
 phase='race';place(start);F(3);const started=race.goal.count==='Ready…';F(105);place(q);F(5100);
 const during=spawns.filter(e=>e.phase==='race'),stillActive=P.tale.current?.step===race;
 P.sea.clear();P.tale.leave();phase='after';place(q);F(5400);
 const after=spawns.filter(e=>e.phase==='after');P.sea.add=original;
 return {started,stillActive,approach,during,after,bounty:P.save.bounty,flagAfterStop:!!race.seaRace}
 });
 console.log(look,JSON.stringify(out),JSON.stringify(errors));assert.deepEqual(errors,[]);assert(out.started&&out.stillActive);
 if(process.env.BASELINE==='1')assert(out.approach.length>=2&&out.during.length>=2,'unprotected original hunter should spawn in both phases');
 else if(process.env.PARTIAL==='1')assert(out.approach.length>=2&&out.during.length>=2,'scheduler-only fix leaves independent hunter');
 else{assert.deepEqual(out.approach,[]);assert.deepEqual(out.during,[]);assert.equal(out.flagAfterStop,false);assert(out.after.length>=2,'bounty pursuit resumes outside race');}
 await p.close();
}
console.log('PASS',process.env.BASELINE==='1'?'baseline reproduces':process.env.PARTIAL==='1'?'scheduler-only partial reproduces':'poster pursuit paused only in regatta');
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
