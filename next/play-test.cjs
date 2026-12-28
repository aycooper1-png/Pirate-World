// The promises the voyage makes: no shortcuts, nothing lost in a reload, losing costs a little, Free roam unlocks nothing.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const c=await b.newContext({viewport:{width:844,height:390},hasTouch:true,isMobile:true});const p=await c.newPage();const errors=[];p.on('pageerror',e=>errors.push(e.message+(e.stack||'').split('\n')[1]));
const ready=()=>p.waitForFunction(()=>typeof Play!=='undefined'&&typeof frame!=='undefined'&&Play.story);
await p.goto('http://localhost:8765/?look=painted');await ready();
assert.ok(await p.evaluate(()=>Play.on),'a new player starts in the voyage');
await p.fill('#seaName','Mira');await p.locator('#tailor .save').tap();await p.waitForFunction(()=>Play.talking);
assert.equal(await p.evaluate(()=>Play.save.name),'Mira');
for(let i=0;i<4;i++){await p.waitForTimeout(300);await p.evaluate(()=>Play.ui.next(true))}
await p.waitForFunction(()=>Play.goal?.text&&!Play.talking,{timeout:20000});
// Shortcuts
const spot=()=>p.evaluate(()=>[Math.round(player.x),Math.round(player.y)]);
const before=await spot();
await p.evaluate(()=>{toggle();const s=$('voyages');s.value=worlds.find(b=>b.name==='Mirage').id;s.onchange({target:s})});await p.waitForTimeout(1200);
assert.deepEqual(await spot(),before,'the island list is no shortcut');
await p.evaluate(()=>arrive(worlds[20].x,worlds[20].y));await p.evaluate(()=>arrive(player.x+90000,player.y));await p.waitForTimeout(1200);
assert.deepEqual(await spot(),before,'nor the globe, nor the open sea');
await p.evaluate(()=>{if(atlas)toggle();$('guide').onclick();$('entries').querySelector('button').click()});await p.waitForTimeout(600);
assert.deepEqual(await spot(),before,'nor the field guide');
// A reached island may be travelled to
await p.evaluate(()=>{Play.save.reached['Copperlight']=1;Play.calm=9;const b=Play.isle('Copperlight');arrive(b.x,b.y)});await p.waitForFunction(()=>Play.land()?.name==='Copperlight'&&!Play.fading&&Play.save.tales.Copperlight,{timeout:15000});
// Reload in the middle of a tale
await p.evaluate(()=>{Play.save.tales.Copperlight.i=2;Play.save.coins=77;Play.keep()});
await p.reload();await ready();await p.waitForFunction(()=>Play.tale.now);
assert.deepEqual(await p.evaluate(()=>[Play.save.name,Play.save.coins,Play.land().name,Play.tale.now.rec.i]),['Mira',77,'Copperlight',2]);
// Losing: ashore, 15% poorer, tale kept
await p.evaluate(()=>{Play.ui.next(true);Play.safe=0;Play.save.hp=1;Play.hurt(3,'Test.',{air:1})});await p.waitForFunction(()=>Play.save.falls===1&&Play.save.hp===5,{timeout:15000});
assert.deepEqual(await p.evaluate(()=>[Play.save.coins,Play.save.tales.Copperlight.i]),[65,2]);
await p.waitForFunction(()=>!Play.falling);// nobody falls twice at once
await p.evaluate(()=>{Play.save.coins=0;Play.safe=0;Play.fading=false;Play.save.hp=1;Play.hurt(3,'Test.',{air:1})});await p.waitForFunction(()=>Play.save.falls===2,{timeout:15000});
assert.equal(await p.evaluate(()=>Play.save.coins),0,'nobody goes into debt');
// Knots are gone. An old save gets forty coins for each it had, once, and reads about it once.
{const k=await p.evaluate(()=>{Play.keep();const s=JSON.parse(localStorage.getItem('pirate-next.play.v1'));s.knots=['gull','anchor'];s.worn=['anchor'];if(s.stray)s.stray.archive={learned:['gull'],worn:[]};s.unread=null;Play.on=false;localStorage.setItem('pirate-next.play.v1',JSON.stringify(s));return s.coins});
const again=async()=>{await p.reload();await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on);return p.evaluate(()=>{const s=Play.save,r=[s.coins,'knots' in s,'worn' in s,s.log.filter(l=>l.where==='Your rope').length,/undone/.test(JSON.stringify(s.unread)||'')||/undone/.test(document.body.textContent)];Play.keep();return r})};
assert.deepEqual(await again(),[k+80,false,false,1,true]);assert.equal((await again())[0],k+80)
// After the splice ending only the knot still in hand is paid for.
{const c=await p.evaluate(()=>{Play.save.unread=null;Play.keep();const s=JSON.parse(localStorage.getItem('pirate-next.play.v1')),was=JSON.stringify(s);window.name=was;s.flags.ending='splice';s.knots=['gull'];s.worn=[];s.stray={...(s.stray||{v:1,id:null,rank:0,uses:0,site:'Petalwind'}),archive:{learned:['gull','anchor','lantern'],worn:[]}};Play.on=false;localStorage.setItem('pirate-next.play.v1',JSON.stringify(s));return s.coins});
assert.equal((await again())[0],c+40);await p.evaluate(()=>{Play.on=false;localStorage.setItem('pirate-next.play.v1',window.name)});await again()}
await p.evaluate(()=>{Play.save.unread=null;Play.keep();Play.talking=false;document.querySelectorAll('dialog[open]').forEach(d=>d.close());Play.ui.log('rope')});assert(await p.evaluate(()=>/Your power/.test(document.querySelector('#log').textContent)&&!document.querySelector('[data-knot]')))}
for(const t of ['now','world','crew','ship','you'])await p.evaluate(t=>document.querySelector('#log [data-tab='+t+']').click(),t);
await p.evaluate(()=>Play.ui.close());
// Free roam: everything open, and nothing carried over
await p.evaluate(()=>Play.setMode('roam'));await p.waitForTimeout(1500);await ready();
assert.equal(await p.evaluate(()=>Play.on),false);
await p.evaluate(()=>{const b=worlds.find(b=>b.name==='Mirage');arrive(b.x,b.y+200)});await p.waitForTimeout(800);
assert.equal(await p.evaluate(()=>islandAt(player.x,player.y)?.name),'Mirage');
await p.evaluate(()=>Play.setMode('voyage'));await p.waitForTimeout(1500);await ready();await p.waitForFunction(()=>Play.on);
assert.equal(await p.evaluate(()=>!!Play.save.reached.Mirage),false,'Free roam unlocks nothing');
assert.equal(await p.evaluate(()=>Play.land()?.name),'Copperlight');
assert.equal(await p.evaluate(()=>Object.keys(localStorage).some(k=>k.startsWith('pirate-world.'))),false,'the real game is left alone');
assert.deepEqual(errors,[]);console.log('Voyage passed: name, four shortcuts closed, travel to reached islands, reload, losing twice, no knots, log, Free roam');await b.close()
})().catch(e=>{console.error(e);process.exit(1)});
