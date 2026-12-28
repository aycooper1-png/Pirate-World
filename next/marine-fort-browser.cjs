const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{
for(const [look,width,height] of [['painted',844,390],['real',390,844]])for(const side of ['marine','pirate']){
 const p=await b.newPage({viewport:{width,height},isMobile:true,hasTouch:true}),errors=[];
 p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
 await p.addInitScript(side=>{window.requestAnimationFrame=()=>0;if(!sessionStorage.fortTest){sessionStorage.fortTest=1;localStorage.setItem('pirate-next.play.'+side+'.v1',JSON.stringify({v:1,name:'Rin',side,coins:50,hp:5,hull:6,arc:{ch:1,i:0,flags:{}}}))}},side);
 const open=async()=>{await p.goto('http://localhost:'+(process.env.PORT||8765)+'/?voyage='+side+'&look='+look,{timeout:90000});await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&typeof vista!=='undefined'&&!!Play.fort);await p.evaluate(()=>{const P=Play;P.fade=f=>f();P.tale.leave();P.tale.land=()=>{};P.panel=false;P.talking=false;P.foes=[];P.sea.clear();P.safe=999;document.querySelectorAll('dialog[open]').forEach(d=>d.close());$('tip').hidden=true;$('say').hidden=true;window.ct=20000;window.B=P.isle('Lark Quay');window.S=B.sites.find(s=>s.kind==='fort');window.F=(n,draw=false)=>{for(let i=0;i<n;i++){step(1/30,ct+=33.4);P.tick(1/30,ct)}if(draw)frame(ct+=34)};window.loc=()=>({u:player.x-B.x-S.x,v:player.y-B.y-S.z});window.go=(u,v,a=0,pi=.12)=>{P.ashore(B);P.put(B.x+S.x+u,B.y+S.z+v);P.ship.sync();vista.landAt(player);yaw=a;pitch=pi;eyes=true;F(3,true);return loc()};window.walk=(u,v,max=220)=>{let i=0;for(;i<max;i++){let m=loc(),d=Math.hypot(m.u-u,m.v-v);if(d<1.2)break;let a=Math.atan2(u-m.u,-(v-m.v))-yaw;priorInput=null;dx=Math.sin(a);dy=-Math.cos(a);if(d<4){dx*=.5;dy*=.5}F(1)}dx=dy=0;priorInput=null;F(1,true);return {...loc(),frames:i,vault:!!P.vault}};window.actors=()=>{let l=[];for(const part of P.parts)part.draw?.(l,P.time);return l};window.nav=(a,pi=.12)=>{yaw=a;pitch=pi;F(1,true)}})};
 const screenshot=async n=>{if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/fort-'+look+'-'+side+'-'+n+'.jpg',quality:85,timeout:90000})};
 const tap=async loc=>{const r=await p.locator(loc).boundingBox();assert(r,loc+' not visible');await p.touchscreen.tap(r.x+r.width/2,r.y+r.height/2)};
 const advance=async()=>p.evaluate(()=>{for(let i=0;i<8&&Play.talking&&!$('choices').childElementCount;i++)Play.ui.next(true);return [...$('choices').children].map(b=>b.textContent)});
 const choose=async str=>{const c=p.getByRole('button',{name:str});await c.waitFor({state:'visible'});await p.waitForTimeout(400);const r=await c.boundingBox();await p.touchscreen.tap(r.x+r.width/2,r.y+r.height/2);await p.evaluate(()=>F(2,true))};
 await open();
 const town=await p.evaluate(()=>{
  const x=B.x+S.x,z=B.y+S.z,plots=[];
  for(const v of [107,130,153,176])for(const [j,u] of [-69,-46,-23,23,46,69].entries()){
   const k=v+(j%2?2:-2);
   plots.push(islandAt(x+u,z+k)===B&&vista.solid(x+u,z+k));
  }
  const lane=[104,125,150,180].map(v=>islandAt(x,z+v)===B&&!vista.solid(x,z+v));
  return {plots:plots.filter(Boolean).length,lane};
 });
 assert.equal(town.plots,24);assert(town.lane.every(Boolean),JSON.stringify(town));
 await p.evaluate(()=>go(0,160,0,.03));await screenshot('garrison-lane');
 const climb=await p.evaluate(()=>walk(0,103,185));
 assert(Math.abs(climb.u)<2&&climb.v<106&&!climb.vault,JSON.stringify(climb));
 const start=await p.evaluate(()=>{go(0,96,0,.06);const P=Play,s=S,x=B.x+s.x,z=B.y+s.z,solid=(u,v,r=1.2)=>vista.solid(x+u,z+v,r);return {loc:loc(),island:P.land()?.name,gate:solid(0,66),walls:[solid(72,0),solid(0,-66),solid(-72,-20)],yard:solid(0,0),actors:actors().filter(a=>a.id.startsWith('breakwater-')).length}});
 assert(start.island==='Lark Quay'&&start.walls.every(Boolean)&&!start.yard&&start.gate===(side==='pirate')&&start.actors>=11,JSON.stringify(start));await screenshot('gate');
 const gait=await p.evaluate(()=>walk(0,49,170));console.log(look,side,'gate path',gait);
 if(side==='marine'){assert(gait.v<55&&!gait.vault,JSON.stringify(gait))}
 else {assert(gait.v>67&&!gait.vault,JSON.stringify(gait));let points=await p.evaluate(()=>[[-90,91],[-90,3],[-65,3],[-65,12],[-31,12],[-31,2]].map(([u,v])=>walk(u,v)));console.log('service route',points);assert(points.at(-1).u>-40&&points.at(-1).v<7,JSON.stringify(points));await screenshot('service')}
 const court=await p.evaluate(()=>{const result=walk(4,3);nav(-.25,.12);return {result,people:actors().filter(a=>a.id.startsWith('breakwater-')&&a.kind==='person').length}});assert(Math.hypot(court.result.u-4,court.result.v-3)<4&&court.people>=(side==="pirate"?9:11),JSON.stringify(court));await screenshot('court');
 await p.evaluate(()=>{walk(24,-4);nav(0,.1)});const label=await p.evaluate(()=>Play.near?.label);assert(label==='Talk to Commander Fenwick',label);await tap('#act');assert((await advance()).includes('I will hear him.'));await screenshot('commander');await choose('I will hear him.');assert.equal(await p.evaluate(()=>Play.save.flags.breakwater),1);
 await p.evaluate(()=>{walk(7,-21);nav(0,.1)});assert.equal(await p.evaluate(()=>Play.near?.label),'Speak through the cell grille');await screenshot('cells');await tap('#act');assert((await advance()).includes('Take the statement.'));await choose('Take the statement.');assert.equal(await p.evaluate(()=>Play.save.flags.breakwater),2);
 await p.evaluate(()=>{walk(24,-4);nav(0,.1)});await tap('#act');assert((await advance()).includes('Put the papers together.'));await choose('Put the papers together.');assert.deepEqual(await p.evaluate(()=>({flag:Play.save.flags.breakwater,coins:Play.save.coins,log:Play.save.log.some(l=>l.text.includes('Ivo Brann'))})),{flag:3,coins:62,log:true});await open();assert.deepEqual(await p.evaluate(()=>({flag:Play.save.flags.breakwater,coins:Play.save.coins})),{flag:3,coins:62});
 // Captain can still return to the existing port and kite landmark.
 const old=await p.evaluate(()=>{const p=Play;let a=p.at('kites',B),q=p.at('port',B);return [islandAt(a.x,a.z)?.name,islandAt(q.x,q.z)?.name,B.sites.find(s=>s.kind==='town')?.name]});assert.deepEqual(old,['Lark Quay','Lark Quay','Lantern Row']);
 assert.deepEqual(errors,[]);console.log('PASS',look,side,'gate and actual route, walkable court, sentry/drills, signed statement dialogue, atomic reward and reload');await p.close()
}
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1})
