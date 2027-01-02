// Actual browser input, real voyage step/Play.tick, staged neutral encounter.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{
for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
const p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true}),errors=[];p.on('pageerror',e=>errors.push(e.message));
await p.addInitScript(()=>{window.requestAnimationFrame=()=>0;localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Rin',coins:50,hp:5,hull:3,chapter:99}))});
await p.goto((process.env.PW_URL||'http://localhost:8765/')+'?voyage=adventure&look='+look,{timeout:90000});
await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista&&Play.fleet,{},{polling:100,timeout:90000});
await p.evaluate(()=>{const P=Play;document.querySelectorAll('dialog[open]').forEach(d=>d.close());P.ui.close();P.panel=P.talking=false;$('tip').hidden=true;P.tale.leave();P.tale.land=()=>{};for(const k of Object.keys(P.sea.events))P.sea.events[k]=()=>0;
 let ct=20000;window.F=n=>{for(let i=0;i<n;i++){step(1/60,ct+=16.67);P.tick(1/60,ct)}};
 window.view=()=>{frame(ct+=16.67);$('tip').hidden=true};
 window.setup=(kind,side)=>{const w=P.isle('Petalwind');P.helm.cancelMatch();P.fleet.target=null;P.sea.clear();P.put(w.x,w.y+w.h*1.25+2200);dir=0;yaw=Math.PI/2;P.ship.sync();P.ship.course=0;P.ship.speed=100;P.ship.deck=null;P.helm.anchor=false;P.helm.setSail(1.3);P.helm.crew=false;const m=P.me(),profile=pirateFleetLayout.vesselProfile(kind);
 const ok=P.fleet.launch(kind,m.x+15,m.z+side*(profile.alongsideLimit+4),Math.PI/2);F(2);view();return {ok,label:P.near?.label,speed:P.ship.speed,active:P.helmTouch.active()}}
 window.measure=()=>{const t=P.fleet.target,S=P.ship;return {matching:P.helm.matching(),ready:t?.ready,label:P.near?.label,q:pirateFleetLayout.alongside({x:player.x,z:player.y,course:S.course,speed:S.speed},t),speed:S.speed,target:t?.speed,course:S.course}};
});
const tap=async()=>{const r=await p.locator('#act').boundingBox();assert(r,'actual action visible');await p.touchscreen.tap(r.x+r.width/2,r.y+r.height/2)};
for(const [kind,side] of [['needlefin',1],['bluecant',-1],['hearthbell',1],['patchwake',-1],['crownhold',1]]){
 const begin=await p.evaluate(([kind,side])=>setup(kind,side),[kind,side]);assert(begin.ok&&begin.active&&begin.label==='Match course and speed',JSON.stringify(begin));await tap();await p.waitForFunction(()=>Play.helm.matching(),{},{polling:50,timeout:5000});
 const r=await p.evaluate(()=>{let min=Infinity,ready=0,snap=null;for(let i=0;i<480;i++){F(1);const a=measure();min=Math.min(min,a.q.wide-a.q.gap);if(a.ready)ready++;if(!snap&&a.ready)snap={...a,i};if(!a.matching)break}return {ready,min,snap,final:measure()}});
 assert(r.ready>=60&&r.min>1.9&&r.final.ready&&r.final.matching,JSON.stringify({kind,r}));console.log(look,kind,JSON.stringify(r));
 await p.evaluate(()=>{Play.helm.setSail(1.1);F(1)});assert.equal(await p.evaluate(()=>Play.helm.matching()),false);
}
const begin=await p.evaluate(()=>setup('hearthbell',-1));assert.equal(begin.label,'Match course and speed');await tap();await p.waitForFunction(()=>Play.helm.matching(),{},{polling:50});
const wheel=await p.locator('#helm-wheel').boundingBox(),wc={x:wheel.x+wheel.width/2,y:wheel.y+wheel.height/2},logical=(x,y)=>width>height?{x:wc.x+x,y:wc.y+y,id:1}:{x:wc.x-y,y:wc.y+x,id:1},center=logical(-48,-45),edge=logical(12,-58);
const cd=await p.context().newCDPSession(p);await cd.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[center]});await cd.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[edge]});await p.waitForFunction(()=>Math.abs(Play.helmTouch.rudder)>.15,{},{polling:50,timeout:5000});await p.evaluate(()=>F(1));assert.equal(await p.evaluate(()=>Play.helm.matching()),false);await cd.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
const blocked=await p.evaluate(()=>{const P=Play,S=P.ship,old=P.footAt;P.fleet.target=null;P.helm.cancelMatch();const from={x:S.x,y:S.y,course:S.course,speed:S.speed},g={x:S.x+35,y:S.y};let refusal;try{P.footAt=()=>({name:'staged dry obstacle'});refusal=S.moorAt(g)}finally{P.footAt=old}return {refusal,same:S.x===from.x&&S.y===from.y&&S.course===from.course&&S.speed===from.speed&&!S.moor&&!S.deck}});assert.deepEqual(blocked,{refusal:false,same:true});
assert.deepEqual(errors,[]);console.log(look,'PASS 5 real holds, trim and touch steering cancel, blocked berth leaves ship unchanged');await cd.detach();await p.close();
}
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
