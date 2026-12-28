const assert = require('node:assert/strict');
const { chromium } = require('playwright');

const base = 'http://127.0.0.1:' + (process.env.PORT || 8765);
const layouts = [['painted', 844, 390], ['real', 390, 844]];

async function touch(page, client, selector, duration) {
 const box = await page.locator(selector).boundingBox();
 assert(box?.width > 0, selector + ' is hidden');
 const x = box.x + box.width / 2, y = box.y + box.height / 2;
 assert(await page.evaluate(([selector, x, y]) => !!document.elementFromPoint(x, y)?.closest(selector), [selector, x, y]), selector + ' is covered');
 // Stamp the actual CDP touches with the intended contact times so that
 // browser scheduling under software WebGL cannot lengthen a quick tap.
 const timestamp=Date.now()/1000;
 await client.send('Input.dispatchTouchEvent', {type:'touchStart',touchPoints:[{x,y,id:1}],timestamp});
 await page.waitForTimeout(duration);
 await client.send('Input.dispatchTouchEvent', {type:'touchEnd',touchPoints:[],timestamp:timestamp+duration/1000});
}

async function open(browser, look, width, height, test) {
 const page = await browser.newPage({viewport:{width,height}, hasTouch:true, isMobile:true});
 const errors = [];
 page.on('pageerror', error => errors.push(error.message));
 page.on('console', message => {if(/THREE.*(error|shader)/i.test(message.text()))errors.push(message.text())});
 await page.addInitScript(test => {
  requestAnimationFrame = () => 0;
  if (!test && !sessionStorage.powerReviewSeeded) {
   sessionStorage.powerReviewSeeded = '1';
   localStorage.setItem('pirate-next.play.v1', JSON.stringify({
    v:1, name:'Ada', coins:80, hp:5, hull:6, flags:{over:1},
    stray:{v:1,id:'duskpool',rank:3,uses:24,site:null}
   }));
  }
 }, test);
 await page.goto(base + '/?look=' + look + (test ? '&test' : '&voyage=adventure'), {waitUntil:'commit',timeout:90000});
 await page.waitForFunction(() => typeof Play !== 'undefined' && Play.on && !!vista,undefined,{polling:25,timeout:90000});
 return {page, errors, client:await page.context().newCDPSession(page)};
}

async function setup(page) {
 await page.evaluate(() => {
  const P = Play;
  let time = 20000;
  P.panel = P.fading = P.talking = false;
  P.fade = callback => callback();
  $('tip').hidden = true;
  P.tale.leave();
  window.reviewFrames = count => {
   for (let i = 0; i < count; i++) { step(1/30, time += 33.4); P.tick(1/30, time); }
   frame(time += 33.4);
  };
  window.reviewDraw = () => {
   const objects = [];
   for (const part of P.parts) part.draw?.(objects, P.time);
   return objects;
  };
  window.reviewCourt = id => {
   const island = P.isle('Test Island'), castle = island.sites.find(q => q.kind === 'castle');
   P.testing.take(id);
   P.foes = []; P.shots = [];
   P.put(island.x + castle.x, island.y + castle.z + 25);
   vista.landAt(player);
   yaw = 0; pitch = .25; dir = -Math.PI/2; held.clear();
   reviewFrames(32);
   P.cutlassBalance = 100; P.near = null; P.safe = 0; P.save.hp = P.hearts();
  };
 });
}

async function effects(page,client,look) {
 const draw=(name,count=0)=>page.evaluate(({name,count})=>{
  reviewFrames(count);
  const group=vista.stage.group.getObjectByName(name);
  return group?.visible?{meshes:group.children.length,links:group.children[0]?.count??null}:null;
 },{name,count});
 const shot=async name=>{
  if(!process.env.SHOTS)return;
  await page.evaluate(()=>{
   yaw=1.03; pitch=.23;
   $('note').classList.remove('on');$('note').style.opacity='0';
   reviewFrames(0);
  });
  await page.screenshot({path:process.env.SHOTS+'/'+look+'-'+name+'.png',timeout:90000});
  await page.evaluate(()=>$('note').style.removeProperty('opacity'));
 };
 const prepare=(id,foe)=>page.evaluate(({id,foe})=>{
  Play.testing.take(null);
  reviewCourt(id);
  if(foe){
   const {x,z}=Play.me();
   window.visualFoe=Play.spawn('duelist',x+1,z-11,{hp:40,t:30,state:'rest',born:1});
   reviewFrames(2);
  }
  yaw=0;pitch=.24;zoom=1.45;
  reviewFrames(0);
 },{id,foe});
 await prepare('rivetheart',true);
 await touch(page,client,'#copper-action-2',65);
 assert((await draw('Rivetheart flying gauntlet',6))?.meshes);
 assert((await draw('Rivetheart articulated chain'))?.links>=5);
 await shot('rivet-fist');
 assert((await draw('Rivetheart impact dent',2))?.meshes===2);
 await shot('rivet-impact');
 assert.equal(await draw('Rivetheart flying gauntlet',18),null);
 assert.equal(await draw('Rivetheart impact dent',34),null);
 assert(await page.evaluate(()=>visualFoe.hp<40&&Play.save.stray.uses===25));

 await prepare('rivetheart',false);
 await touch(page,client,'#copper-action-2',520);
 assert((await draw('Rivetheart locking bands',5))?.meshes===4);
 const early=await page.evaluate(()=>vista.rivetArmorPieces);
 assert(early>0&&early<20,JSON.stringify({early}));
 await shot('rivet-iron-closing');
 assert.equal(await draw('Rivetheart locking bands',22),null);
 assert(await page.evaluate(()=>vista.rivetArmorPieces>=28));
 await shot('rivet-iron-full');

 for(const [gesture,name,cast] of [[65,'Knockseed palm blast','palm'],[520,'Knockseed recoil burst','recoil']]){
  await prepare('knockseed',false);
  const box=await page.locator('#copper-action-2').boundingBox();
  assert(box);
  const x=box.x+box.width/2,y=box.y+box.height/2,timestamp=Date.now()/1000;
  await client.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y,id:1}],timestamp});
  assert(await page.evaluate(()=>{
   reviewFrames(0);
   const pose=Play.strayPose();
   return pose?.stow&&pose.legs?.length===2&&pose.arms?.every(Boolean);
  }),'held pose prepares shoulders, hands and legs');
  await client.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[],timestamp:timestamp+gesture/1000});
  const peak=await page.evaluate(name=>{
   reviewFrames(0);
   const group=vista.stage.group.getObjectByName(name);
   const pose=Play.strayPose(),light=Play.strayMore().light();
   const visible=group?.children.map(m=>m.visible);
   return {visible,cast:!!pose?.stow,light:light?.intensity||0,air:Play.air.on};
  },name);
  assert(peak.visible?.length===5&&peak.visible[3]&&peak.visible[4]&&peak.cast&&peak.light>80,JSON.stringify(peak));
  assert.equal(peak.air,cast==='recoil');
  await shot('knock-'+cast+'-flash');
  await draw(name,3);
  await shot('knock-'+cast+'-flame');
  const aftermath=await page.evaluate(name=>{
   reviewFrames(9);
   const group=vista.stage.group.getObjectByName(name);
   const scorch=vista.stage.group.getObjectByName('Knockseed cooling scorch');
   return {smoke:group?.children[1]?.visible,flame:group?.children[2]?.visible,
    core:group?.children[3]?.visible,scorch:scorch?.visible,
    light:Play.strayMore().light(),air:Play.air.on};
  },name);
  assert(aftermath.smoke&&!aftermath.flame&&!aftermath.core&&aftermath.scorch&&!aftermath.light,JSON.stringify(aftermath));
  await shot('knock-'+cast+'-aftermath');
  assert.equal(await draw(name,18),null,'the burst mesh has expired');
  assert.equal(await draw('Knockseed cooling scorch',48),null,'the ground stain has expired');
 }
 await prepare('bulwarkhand',false);
 await touch(page,client,'#copper-action-2',65);
 assert((await draw('Bulwarkhand rising step',3))?.meshes>13);
 assert(await page.evaluate(()=>Play.strayPose().legs.length===2));
 await shot('bulwark-step-rising');
 assert(await page.evaluate(()=>Play.air.on&&Play.air.h>0));
 await touch(page,client,'#copper-action-2',65);
 assert((await draw('Bulwarkhand rising step',8))?.meshes>8);
 await shot('bulwark-step');

 await prepare('bulwarkhand',true);
 await touch(page,client,'#copper-action-2',520);
 assert((await draw('Bulwarkhand cage masonry',20))?.meshes>8);
 assert.equal(await page.evaluate(()=>vista.stage.group.children.filter(o=>o.name==='Bulwarkhand cage masonry'&&o.visible).length),4);
 assert(await page.evaluate(()=>visualFoe.lowstarFloat));
 await shot('bulwark-cage');
 console.log(look,'six real touch casts rendered, with chain reach, one impact, movement and cage ownership');
}

async function controls(browser, look, width, height) {
 const {page, client, errors} = await open(browser, look, width, height, true);
 try {
  await setup(page);
  await effects(page,client,look);
  await page.evaluate(() => {Play.testing.take(null);reviewCourt('rivetheart')});
  await touch(page, client, '#copper-action-2', 520);
  const iron = await page.evaluate(() => {
   reviewFrames(2);
   return {clad:vista.rivetArmorPieces, uses:Play.save.stray.uses};
  });
  assert(iron.clad>=2&&iron.uses===25,JSON.stringify(iron));
  await touch(page, client, '#jump', 45);
  assert.equal(await page.evaluate(() => { reviewFrames(8); return jumpHeight(); }), 0);
  await touch(page, client, '#roll', 54);
  assert.equal(await page.evaluate(() => { reviewFrames(3); return !!Play.dodge; }), false);
  assert.equal(await page.evaluate(() => { reviewFrames(285); return Play.canJump() && Play.rollReady(); }), true);

  const chains = {};
  for (const [id, gesture] of [['knockseed', 520], ['bulwarkhand', 65]]) {
   await page.evaluate(id => reviewCourt(id), id);
   await touch(page, client, '#copper-action-2', gesture);
   const measure = count => page.evaluate(count => {
    reviewFrames(count);
    return {air:Play.air.on,height:Play.air.h,uses:Play.save.stray.uses,seedHidden:$('copper-action').hidden};
   }, count);
   const first = await measure(8);
   assert(first.air && first.height > 0, JSON.stringify({id,first,reason:'did not launch'}));
   if (id === 'knockseed') assert(first.seedHidden, 'Ground Seed should be unavailable from Blast flight');
   await touch(page, client, '#copper-action-2', gesture);
   const second = await measure(14);
   assert(second.air && second.height > first.height && second.uses === first.uses + 1, JSON.stringify({id, first, second}));
   chains[id] = [Math.round(first.height), Math.round(second.height)];
  }

  await page.evaluate(() => {
   reviewCourt('highreach');
   assertGiant();
   function assertGiant() {
    if (!Play.highreach.hold()) throw Error('Could not start the giant form');
    reviewFrames(40); Play.cutlassBalance = 100;
    if (!Play.highreach.giant) throw Error('Giant did not grow');
   }
   const {x,z} = Play.me();
   window.reviewFoe = Play.spawn('duelist',x,z-9,{hp:30,t:30,state:'rest',born:1});
  });
  await touch(page, client, '#copper-action-2', 520);
  const dead = await page.evaluate(() => {
   const P = Play, f = reviewFoe;
   reviewFrames(8);
   const inHand = f.lowstarFloat && f.lowstarLift > 0;
   f.safe = 0; P.wound(f, 500, true);
   reviewFrames(2);
   return {inHand, dead:f.hp<=0, floated:!!f.lowstarFloat, lift:f.lowstarLift, busy:P.strayBusy()};
  });
  assert.deepEqual(dead, {inHand:true, dead:true, floated:false, lift:0, busy:false});
  assert.deepEqual(errors, []);
  console.log(look, 'touch chains, iron movement and dead giant target', chains);
 } finally { await page.close(); }
}

async function voyage(browser, look, width, height) {
 const {page, client, errors} = await open(browser, look, width, height, false);
 try {
  await setup(page);
  await page.evaluate(() => {
   const P = Play;
   P.save.crew = []; P.save.flags.spared = 0; P.foes = [];
   const m = P.me();
   yaw = 0; dir = -Math.PI/2;
   window.reviewFoe = P.spawn('duelist', m.x, m.z-8, {hp:60,t:30,state:'rest',born:1});
   reviewFrames(3); P.cutlassBalance = 100;
  });
  await touch(page, client, '#copper-action-2', 520);
  const saved = await page.evaluate(() => {
   reviewFrames(14);
   Play.keep();
   return {held:!!reviewFoe.lowstarFloat, sunk:!!reviewFoe.sunk, id:Play.save.stray.id, uses:Play.save.stray.uses};
  });
  assert(saved.held && saved.sunk && saved.id === 'duskpool' && saved.uses === 25, JSON.stringify(saved));
  await page.reload();
  await page.waitForFunction(() => typeof Play !== 'undefined' && Play.on && !!vista,undefined,{polling:25,timeout:90000});
  await setup(page);
  const restored = await page.evaluate(() => {
   reviewFrames(2);
   return {id:Play.save.stray.id,uses:Play.save.stray.uses,effect:reviewDraw().some(o=>o.id==='dp-p'),held:Play.foes.some(f=>f.lowstarFloat||f.sunk)};
  });
  assert.deepEqual(restored,{id:'duskpool',uses:25,effect:false,held:false});

  await page.evaluate(() => {
   const P = Play, m = P.me();
   P.foes = []; P.safe = 0; P.cutlassBalance = 100;
   window.reviewFoe = P.spawn('duelist', m.x, m.z-8, {hp:60,t:30,state:'rest',born:1});
   reviewFrames(3);
  });
  await touch(page, client, '#copper-action-2', 520);
  const loss = await page.evaluate(() => {
   const P = Play, f = reviewFoe;
   reviewFrames(14);
   const held=!!f.lowstarFloat && !!f.sunk, before=P.save.falls;
   P.safe=0; P.save.hp=1; P.hurt(8,'Spirit strike',{from:{...f,spirit:true}});
   reviewFrames(3);
   const after=P.save.falls;
   return {held,fall:after-before,id:P.save.stray.id,spared:P.save.flags.spared,
    heldAfter:!!f.lowstarFloat,sunkAfter:!!f.sunk,effect:reviewDraw().some(o=>o.id==='dp-p')};
  });
  assert.deepEqual(loss,{held:true,fall:1,id:'duskpool',spared:1,heldAfter:false,sunkAfter:false,effect:false});
  assert.deepEqual(errors, []);
  console.log(look, 'saved during a darkness hold, then real first defeat cleared the cast and kept ownership');
 } finally { await page.close(); }
}

(async () => {
 const browser = await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try {
  for (const [look,width,height] of layouts) {
   await controls(browser,look,width,height);
   await voyage(browser,look,width,height);
  }
 } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
