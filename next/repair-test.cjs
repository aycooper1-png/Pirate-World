// The voyage must survive being closed at any moment. Rewards, defeat, the captain's name, the end of the story, the Rings in any order.
// node repair-test.cjs   (next/ served on 8765)
const {chromium}=require('playwright'),assert=require('assert');
(async()=>{
const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const errors=[];let n=0;
const K='pirate-next.play.v1',L='pirate-next.captain.v1';
const page=async(save,look='painted',store={})=>{const c=await b.newContext({viewport:{width:844,height:390}}),p=await c.newPage();p.on('pageerror',e=>errors.push(e.message));
 await p.goto('http://localhost:8765/?look='+look);await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on);
 await p.evaluate(([K,save,store])=>{Play.on=false;const s=Object.assign(Play.fresh(),{name:'Rin'},save);localStorage.setItem(K,JSON.stringify(s));for(const k in store)localStorage.setItem(k,JSON.stringify(store[k]))},[K,save,store]);
 await again(p);return p};
const again=async p=>{await p.reload();await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on);await p.waitForTimeout(250)};
const saved=p=>p.evaluate(K=>JSON.parse(localStorage.getItem(K)),K);
const ok=(name,f)=>{f();n++;console.log('ok   '+name)};
const at=(p,name)=>p.evaluate(name=>{const w=Play.isle(name);player.x=w.x;player.y=landing(w);if(islandAt(player.x,player.y)!==w)Play.ashore(w)},name);
const next=async p=>{await p.waitForTimeout(400);await p.evaluate(()=>Play.ui.next())};
// Settle an island's strand, stop on result page `pages`, close the game, open it again.
const settle=async(name,choice,pages,extra={})=>{
 const p=await page({coins:20,reached:{[name]:1},tales:{...(extra.tales||{}),[name]:{i:99,flags:{}}},...{},...extra.save,tales:{...(extra.save?.tales||{}),...(extra.tales||{}),[name]:{i:99,flags:{}}}});await at(p,name);for(let i=0;i<60&&await p.evaluate(()=>Play.talking);i++)await next(p);
 await p.waitForFunction(()=>Play.tale.current?.step?.beam);
 await p.evaluate(()=>{const g=Play.tale.current.step.beam;Play.put(g.x,g.z)});await p.waitForFunction(()=>Play.near?.label==='Take the rope end');await p.evaluate(()=>Play.act());
 for(let i=0;i<30&&!await p.evaluate(()=>document.querySelector('#choices').childElementCount);i++)await next(p);
 await p.waitForTimeout(400);await p.locator('#choices button').nth(choice==='tie'?0:1).click();for(let i=0;i<pages;i++)await next(p);
 const before=await saved(p);await again(p);const after=await saved(p),open=await p.evaluate(()=>Play.talking);
 for(let i=0;i<40&&await p.evaluate(()=>Play.talking);i++){await next(p);await p.waitForTimeout(20)}
 await again(p);const last=await saved(p),again2=await p.evaluate(()=>Play.talking&&Play.speaker==='Your log');await p.context().close();return {before,after,last,open,again2}};
for(const how of ['tie','loose'])for(const pages of [0,2]){const r=await settle('Petalwind',how,pages);
 ok('Petalwind '+how+', closed on page '+pages,()=>{for(const s of [r.before,r.after,r.last]){assert.equal(s.coins,60);assert.equal(s.strands,1);assert.deepEqual(s.crew,['oru']);assert(Object.keys(s.leads).length);assert.equal(s.log.filter(l=>l.where==='Petalwind').length,1)}assert(!r.last.unread);assert(!r.again2)})}
{const r=await settle('Wind Harp','tie',0);const k=r.last.knots;ok('A knot island ('+k+')',()=>{assert.equal(k.length,1);assert.deepEqual(r.last.worn,k)})}
{const r=await settle('Wind Harp','tie',0,{save:{chapter:10,flags:{ending:'splice'},knots:['heron'],worn:['heron'],tales:{Petalwind:{i:7,done:1,choice:'tie',flags:{}}}}});ok('A new knot can be learned after the splice',()=>assert.deepEqual(r.last.knots,['heron','gull']))}
{const q=await page({});const rings=await q.evaluate(()=>worlds.filter(w=>/ Ring$/.test(w.name)).map(w=>w.name));await q.context().close();
 const done={};for(const r of rings.slice(1))done[r]={i:99,done:1,choice:'tie',flags:{}};
 for(const pages of [0,2,4]){const r=await settle(rings[0],'tie',pages,{tales:done,save:{strands:9,log:Object.keys(done).map(w=>({where:w,text:'Tied fast. x',day:1}))}});ok('The tenth Ring, closed on page '+pages,()=>{assert.equal(r.last.coins,20+30+200);assert.equal(r.last.flags.rings,1);assert.equal(r.last.log.filter(l=>l.where==='The Ten Rings').length,1);assert.equal(r.last.strands,10)})}}
{const p=await page({coins:60,strands:1,tied:['Petalwind'],reached:{Petalwind:1},tales:{Petalwind:{i:7,done:1,choice:'tie',flags:{}}}});await again(p);const s=await saved(p)||{};const live=await p.evaluate(()=>Play.save);await p.context().close();ok('An older save that lost Oru gets her back, unpaid',()=>{assert.deepEqual(live.crew,['oru']);assert.equal(live.coins,60);assert.equal(live.strands,1);assert.equal(live.log.filter(l=>l.where==='Petalwind').length,1)})}
for(const [coins,left] of [[20,17],[0,0]])for(const sea of [0,1])for(const wait of [0,250,600]){
 const p=await page({coins,reached:{Petalwind:1},last:'Petalwind',tales:{Petalwind:{i:2,flags:{}}}});await at(p,'Petalwind');await p.waitForTimeout(300);
 await p.evaluate(sea=>{if(sea){player.y+=6000;Play.save.hull=.5;Play.safe=0;Play.sea.hurt(3,'x')}else{Play.save.hp=1;Play.safe=0;Play.hurt(3,'x',{air:1})}},sea);if(wait)await p.waitForTimeout(wait);await again(p);
 const s=await saved(p),live=await p.evaluate(()=>({land:Play.land()?.name,hurt:(Play.safe=0,Play.hurt(1,'x',{air:1})),hp:Play.save.hp}));await p.context().close();
 ok((sea?'Sunk':'Struck down')+' with '+coins+' coins, closed after '+wait+' ms',()=>{assert.equal(s.coins,left);assert.equal(s.falls,1);assert.equal(s.hp,5);assert.equal(s.hull,6);assert.equal(live.land,'Petalwind');assert.equal(s.tales.Petalwind.i,2);assert(live.hurt);assert(live.hp<5)})}
{const p=await page({chapter:10,strands:60,tied:['a','b','c','d','e'],loosed:['a','b','c','d','e']});await p.waitForTimeout(300);const asks=await p.evaluate(()=>Play.talking&&Play.speaker);for(let i=0;i<9&&!await p.evaluate(()=>document.querySelector('#choices').childElementCount);i++)await next(p);await p.locator('#choices button').nth(1).click();await again(p);const s=await saved(p);const t=await p.evaluate(()=>Play.talking);await p.context().close();
 ok('The Great Knot still asks, and answers once',()=>{assert.equal(asks,'The Great Knot');assert.equal(s.flags.ending,'cut');assert.equal(s.log.filter(l=>l.where==='The Great Knot').length,1);assert(!t)})}
for(const look of ['painted','real']){
 const p=await page({},look,{[L]:{name:'Rin',face:0,skin:0,hair:0,coat:1}});
 const fit=async(name,how)=>{await p.evaluate(()=>document.querySelector('#fitHero').click());await p.fill('#seaName',name);await p.evaluate(how=>document.querySelector('#tailor .'+how).click(),how);await p.waitForTimeout(200)};
 const both=async()=>{await again(p);return p.evaluate(([K,L])=>[Play.save.name,JSON.parse(localStorage.getItem(K)).name,JSON.parse(localStorage.getItem(L)).name],[K,L])};
 await fit('Pearl','save');const a=await both();await fit('Nobody','cancel');const c=await both();await fit('   ','save');const d=await both();
 const log=async v=>{await p.evaluate(()=>Play.ui.log('you'));await p.fill('#cname',v);await p.evaluate(()=>document.querySelector('#cname').dispatchEvent(new Event('change')))};
 await log('Mara');const e=await both();await log('  ');const f=await both();await p.context().close();
 ok('One name, '+look,()=>{assert.deepEqual([...new Set(a)],['Pearl']);assert.deepEqual([...new Set(c)],['Pearl']);assert.deepEqual([...new Set(d)],['Pearl']);assert.deepEqual([...new Set(e)],['Mara']);assert.deepEqual([...new Set(f)],['Mara'])})}
{const p=await page({},'real');await p.evaluate(()=>Play.rename('Mara'));const l=await p.evaluate(L=>localStorage.getItem(L),L);await p.context().close();ok('A new name alone does not dress an undressed captain',()=>assert.equal(l,null))}
for(const e of new Set(errors)){console.log('ERROR',e)}
console.log(errors.length?'problems':n+' repairs hold');await b.close();process.exit(errors.length?1:0)
})().catch(e=>{console.log('FAIL',e.message);process.exit(1)});
