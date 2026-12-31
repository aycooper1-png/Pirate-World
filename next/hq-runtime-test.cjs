const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{for(const [look,width,height] of [['painted',844,390],['real',390,844]].filter(x=>!process.env.LOOK||x[0]===process.env.LOOK)){
const p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true}),errors=[];p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
await p.addInitScript(()=>{window.requestAnimationFrame=()=>0;localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Rin',coins:50,hp:5,hull:3,chapter:99}))});
await p.goto('http://localhost:'+(process.env.PORT||8778)+'/?voyage=adventure&look='+look,{waitUntil:'commit',timeout:90000});
await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&!!vista&&!!Play.ship.hqPass,{},{polling:50,timeout:120000});
const r=await p.evaluate(()=>{
const P=Play,L=pirateMarineHQ,b=worlds[L.HQ.island],H=L.HQ;
document.querySelectorAll('dialog[open]').forEach(d=>d.close());P.panel=P.talking=false;$('tip').hidden=true;P.tale.leave();P.tale.land=()=>{};
for(const k of Object.keys(P.sea.events))P.sea.events[k]=()=>0;
const pt=(u,v)=>({x:b.x+H.x+u,y:b.y+H.shore+H.sign*v});
window.HQpoint=pt;window.HQtime=20000;window.HQframe=()=>frame(HQtime+=33.34);
window.HQplace=(u,v,a)=>{const t=pt(u,v);P.sea.clear();P.put(t.x,t.y);P.ship.sync();P.ship.course=dir=a;yaw=a-Math.PI/2;P.ship.speed=0;P.ship.deck=null;P.helm.anchor=false;P.helm.sail=1;HQframe()};
const wet=pt(0,330),inner=pt(0,180),wall=pt(151,180),pier=pt(81,130),land=pt(0,-235),wing=pt(86,-216),pub={x:b.x+b.port.x,y:b.y+b.port.shore};
HQplace(0,-285,-Math.PI/2);yaw=0;pitch=.15;zoom=.75;HQframe();
return {name:b.name,site:b.marineHQ?.name,publicPort:b.port.name,pub,land:!!P.land(),wing:vista.solid(wing.x,wing.y,.8),court:vista.solid(land.x,land.y,.8),pier:!!P.footAt(pier.x,pier.y),gateBlocked:!P.ship.hqPass(wet,inner),exit:P.ship.hqPass(inner,wet),wallBlocked:!P.ship.hqPass(inner,wall),pierBlocked:!P.ship.hqPass(inner,pier)}
});console.log(look,r);assert.equal(r.site,'Marine Headquarters');assert(r.land&&r.wing&&!r.court&&r.pier&&r.gateBlocked&&r.exit&&r.wallBlocked&&r.pierBlocked,JSON.stringify(r));if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/'+look+'-court.jpg'});
const berth=await p.evaluate(()=>{const P=Play,L=pirateMarineHQ,b=worlds[L.HQ.island],out=[];for(const [u,v] of [[0,-285],[0,-120],[0,-20],[-81,50],[81,140]]){P.ship.island=null;P.ship.gangway=null;HQplace(u,v,-Math.PI/2);const s=P.ship,g=s.gangway,local=L.local(s.x,s.y,b);out.push({u,v,local,gangway:!!g,blocked:L.hullSolid(...local,20,false),plankClear:g&&s.hqPlankPass(g,s),land:!!P.land()})}return out});
console.log('BERTH',look,JSON.stringify(berth));assert(berth.every(x=>x.gangway&&!x.blocked&&x.plankClear&&x.land),JSON.stringify(berth));
const enter=await p.evaluate(()=>{HQplace(0,340,Math.PI/2);for(let j=0;j<180;j++)Play.ship.sail(1/30,0,1,HQtime+=33.34);HQframe();const b=worlds[pirateMarineHQ.HQ.island];return pirateMarineHQ.local(player.x,player.y,b)});
assert(enter[1]>=306,JSON.stringify(enter));if(process.env.SHOTS){await p.evaluate(()=>{eyes=true;yaw=Math.PI;pitch=-.03;HQframe()});await p.screenshot({path:process.env.SHOTS+'/'+look+'-gate.jpg'})}
const exit=await p.evaluate(()=>{HQplace(0,180,-Math.PI/2);for(let j=0;j<180;j++)Play.ship.sail(1/30,0,-1,HQtime+=33.34);HQframe();const b=worlds[pirateMarineHQ.HQ.island];return pirateMarineHQ.local(player.x,player.y,b)});
assert(exit[1]>320,JSON.stringify(exit));assert.deepEqual(errors,[]);console.log('PASS',look,'steering inward blocks; outward clears',enter,exit);await p.close();
}}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1})
