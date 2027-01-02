const {chromium}=require('playwright'),A=require('node:assert/strict'),fs=require('fs');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{
for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
 const p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(/shader error/i.test(m.text()))errors.push(m.text())});
 await require('./nodraw.cjs')(p);
 await p.addInitScript(()=>{requestAnimationFrame=()=>0;localStorage.setItem('pirate-next.play.marine.v1',JSON.stringify({v:1,name:'Rin',side:'marine',coins:500,hp:5,hull:3,chapter:99,arc:{ch:1,i:0,flags:{}}}))});
 await p.goto((process.env.PW_URL||'http://localhost:8950/')+'?voyage=marine&look='+look,{timeout:90000});
 await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista&&Play.hqWatch?.residents,{},{timeout:90000});
 await p.evaluate(()=>{const P=Play,L=pirateMarineHQ,b=worlds[L.HQ.island],H=L.HQ;P.ui.close();P.panel=P.talking=false;$('tip').hidden=true;P.tale.leave();P.tale.land=()=>{};P.safe=1e9;P.save.side='marine';P.save.rank=0;
 let t=20000;window.F=(n=1)=>{for(let i=0;i<n;i++){t+=16.667;step(1/60,t);P.tick(1/60,t)}};
 window.at=(u,v)=>({x:b.x+H.x+u,z:b.y+H.shore+H.sign*v});window.put=(u,v)=>{const q=at(u,v);P.sea.clear();P.ship.aboard=false;P.put(q.x,q.z);vista.landAt(player);P.ship.sync();F(3)};
 window.notes=[];const note=P.ui.note;P.ui.note=(s,...a)=>{notes.push(s);return note(s,...a)};
 });
 const residents=await p.evaluate(()=>{put(-100,-200);return Play.hqWatch.residents().map(f=>[f.r.id,f.x,f.z])});
 A.equal(residents.length,6);
 const lines=await p.evaluate(()=>{const G=marineHQGuards,out=[];for(const r of G.residents){put(0,-150);F(260);put(...r.post);F(6);const near=Play.near?.label||'';out.push({id:r.id,line:notes.some(n=>n.includes(r.line)),near});F(260)}return out});
 A(lines.every(x=>x.line),JSON.stringify(lines));A(!lines.some(x=>/Talk to|Speak to/.test(x.near)));
 await p.evaluate(()=>{put(120.5,-210);F(3)});A.equal(await p.evaluate(()=>Play.near?.label),'Inspect the armoury rack');
 A(await p.evaluate(()=>Play.hqWatch.armoryAccess()));
 await p.evaluate(()=>Play.act());A(await p.locator('[data-armory=twins]').count(),'existing armory');
 const tap=async sel=>{const r=await p.locator(sel).boundingBox();A(r,sel);await p.touchscreen.tap(r.x+r.width/2,r.y+r.height/2)};
 const before=await p.evaluate(()=>({coins:Play.save.coins,price:Play.weaponCatalog().twins.price}));
 await tap('[data-armory=twins]');A.deepEqual(await p.evaluate(()=>({owned:Play.weaponOwned('twins'),coins:Play.save.coins})),{owned:true,coins:before.coins-before.price});
 await tap('[data-equip=twins]');A.equal(await p.evaluate(()=>Play.weaponId()),'twins');
 await p.evaluate(()=>Play.ui.close());await p.waitForFunction(()=>!Play.panel,{},{polling:20,timeout:5000});await p.evaluate(()=>{put(90,-206);F(3)});
 A.equal(await p.evaluate(()=>Play.near?.label),'Consult the chart table');
 const knowledge=await p.evaluate(()=>JSON.stringify([Play.save.reached,Play.save.leads,Play.save.arc]));
 await p.evaluate(()=>Play.act());A(await p.evaluate(()=>document.body.classList.contains('atlas')));
 A.equal(await p.evaluate(()=>JSON.stringify([Play.save.reached,Play.save.leads,Play.save.arc])),knowledge);
 await p.evaluate(()=>{$('chart').click();Play.save.side='pirate';Play.save.bounty=900;Play.watch.close();put(119.5,-216.8);F(4)});
 const wanted=await p.evaluate(()=>({res:Play.hqWatch.residents(),watch:Play.watch.cur?.s.id,n:Play.watch.cur?.guards.length,access:Play.hqWatch.armoryAccess(),near:Play.near?.label}));
 A.equal(wanted.res,null);A.equal(wanted.watch,'marine-hq');A.equal(wanted.n,16);A.equal(wanted.access,false);
 A(!/armoury rack|chart table/.test(wanted.near||''));
 A.deepEqual(errors,[]);console.log('PASS',look,JSON.stringify({lines,before,wanted}));await p.close();
}
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
