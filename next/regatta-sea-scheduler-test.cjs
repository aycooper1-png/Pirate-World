// Staged real Chromium scheduler regression. No synthetic damage.
// Starts the authored Springtide step, holds a fixture position in open water
// with a moving hull, and spies on real ordinary event functions without
// replacing their behavior. This is not a natural race / touch playthrough.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME||'/tmp/chromium',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{
for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
 const p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true}),errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(()=>{window.requestAnimationFrame=()=>0;localStorage.setItem('pirate-next.play.pirate.v1',JSON.stringify({v:1,name:'Rin',side:'pirate',chapter:99,bounty:800,arc:{ch:4,i:2,flags:{}}}))});
 await p.goto((process.env.PW_URL||'http://127.0.0.1:8765/')+'?voyage=pirate&look='+look,{timeout:90000});await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on,{}, {timeout:90000});
 const out=await p.evaluate(()=>{
 const P=Play;P.fade=m=>m();$('tip').hidden=true;const w=P.isle('Springtide');let ct=20000;
 const F=n=>{for(let i=0;i<n;i++){ct+=33.4;if(P.talking){P.ui.next(true);continue}P.ship.speed=100;P.tick(1/30,ct)}};
 P.tale.leave();P.save.arc={ch:4,i:2,flags:{}};P.ashore(w);P.tale.land(w);F(3);
 const race=P.tale.current?.step;if(!race?.gates)return {wrong:P.tale.current?.def?.do};
 const start=race.gates[0],a=Math.atan2(start.z-w.y,start.x-w.x);let q;
 for(let d=300;d<1100;d+=100){const x=start.x+Math.cos(a)*d,z=start.z+Math.sin(a)*d;if(!islandAt(x,z)&&climateAt(x,z).offshore>430){q={x,z};break}}
 if(!q)return {noOpenWater:true};
 const place=({x,z})=>{player.x=x;player.y=z;Object.assign(P.ship,{x,y:z,aboard:true,deck:null,trip:null,moor:null,gangway:null,speed:100,course:a})};
 const originalRandom=Math.random;Math.random=()=>.05;
 const events=[];for(const k of Object.keys(P.sea.events)){const fn=P.sea.events[k];P.sea.events[k]=function(...args){const result=fn.apply(this,args);events.push({event:k,result:!!result});return result}};
 P.sea.clear();place(q);F(1050);const approach=events.splice(0);P.sea.clear();
 place(start);F(3);const started=race.goal.count==='Ready…';F(104);place(q);F(1050);const during=events.splice(0);
 P.sea.clear();P.tale.leave();const flagAfterStop=!!race.seaRace;place(q);F(1050);const after=events.splice(0);
 Math.random=originalRandom;return {open:climateAt(q.x,q.z).offshore,started,approach,during,after,flagAfterStop,stillRace:P.tale.current?.step?.seaRace||false}
 });
 console.log(look,JSON.stringify(out),JSON.stringify(errors));assert.deepEqual(errors,[]);
 if(process.env.BASELINE==='1'){assert(out.approach?.some(e=>e.result)||out.during?.some(e=>e.result),'baseline should spawn a real event');}
 else{assert(out.started,'countdown started');assert.deepEqual(out.approach,[]);assert.deepEqual(out.during,[]);assert.equal(out.flagAfterStop,false);assert(out.after.some(e=>e.result),'ordinary events resume after leaving');}
 await p.close();
}
console.log('PASS',process.env.BASELINE==='1'?'baseline reproduces':'regatta scheduler isolated');
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
