// With next/ served on port 8765. SHOTS=1 captures the controls, BEFORE=1 compares main.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const seed=JSON.stringify({v:1,name:'Rin',coins:411,hp:2,hull:3,gear:{blade:3},reached:{Petalwind:1}});
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--enable-unsafe-swiftshader']});
 try{
 for(const [look,width,height] of [['painted',844,390],['real',390,844]].filter(r=>!process.env.LOOK||r[0]===process.env.LOOK)){
  const p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true});
  const errors=[];p.on('pageerror',e=>errors.push(e.stack));p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  await p.addInitScript(s=>{
   const raf=window.requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>cb.name==='frame'?0:raf(cb);
   if(!localStorage.getItem('pirate-next.play.v1'))localStorage.setItem('pirate-next.play.v1',s)
  },seed);
  await p.goto('http://localhost:'+(process.env.PORT||8765)+'/?roam&look='+look,{waitUntil:'commit',timeout:90000});
  await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.roam&&Play.wild&&vista&&document.querySelector('#hit'),{},{timeout:90000,polling:100});
  const shot=async n=>{if(process.env.SHOTS)await p.screenshot({path:'board/shots/024-'+look+'-'+n+'.jpg',quality:88})};
  const same=async()=>assert.equal(await p.evaluate(()=>localStorage.getItem('pirate-next.play.v1')),seed);
  const tap=async id=>p.locator('#'+id).tap({timeout:6000});
  try{
   await p.evaluate(()=>{
    window.now=15000;const home=Play.isle('Petalwind');
    Play.ashore(home);Play.ui.close();Play.panel=Play.talking=false;document.querySelectorAll('dialog[open]').forEach(d=>d.close());for(let i=0;i<5;i++)frame(now+=34);$('tip').hidden=true;$('postcard').style.display='none';
    window.testSea=()=>{player.x=home.x;player.y=home.y+home.h*1.25+1450;yaw=0;dir=-Math.PI/2;frame(now+=200)}
   });
   if(process.env.BEFORE){await shot('before-land');await p.evaluate(()=>window.testSea());await shot('before-sea');continue}
   assert.equal(await p.evaluate(()=>Play.roam&&!Play.on&&Play.save.gear.blade===0),true);
   await p.evaluate(()=>{window.foe=Play.spawn('hound',player.x,player.y-6);window.hp=foe.hp;frame(now+=100)});
   assert(await p.evaluate(()=>!$('hit').hidden&&!Play.busy()&&!!Play.land()),JSON.stringify(await p.evaluate(()=>({hidden:$('hit').hidden,busy:Play.busy(),land:Play.land()?.name,aboard:Play.ship.aboard,helm:Play.helmTouch.active()}))));
   await tap('hit');await p.evaluate(()=>{for(let i=0;i<30&&foe.hp>=hp;i++)frame(now+=33)});/* a cut lands when the blade arrives, not with the finger */assert(await p.evaluate(()=>foe.hp<hp));await shot('strike');
   assert(await p.evaluate(()=>Play.swing>0&&foe.hp<hp));
   await p.evaluate(()=>{Play.safe=0;Play.hurt(99,'test')});
   const washed=async()=>{
    await p.waitForFunction(()=>!Play.fading,null,{polling:100,timeout:6000});
    assert(await p.evaluate(()=>!!Play.land()&&Play.save.hp===Play.hearts()&&Play.save.hull===Play.hullMax()&&Play.foes.length===0));
    await same()
   };
   await washed();
   const set=await p.evaluate(()=>{window.testSea();Play.sea.clear();const P=Play,m=P.me(),course=P.ship.course,a=course-Math.PI/2;window.raider=P.sea.add('raider',m.x+Math.cos(a)*150,m.z+Math.sin(a)*150,{v:0,t:999});frame(now+=50);frame(now+=50);return {helm:P.helmTouch.active(),ready:P.sea.sideState('port').ready,course}});assert(set.helm&&set.ready,JSON.stringify(set));
   const gun=side=>p.locator('#helm-ring button[data-side="'+side+'"]').tap({timeout:6000});
   await gun('port');
   const fire=await p.evaluate(()=>{frame(now+=50);const P=Play,l=[];for(const q of P.parts)if(q.combat)q.draw?.(l,now/1000);return {shots:P.sea.guns().filter(q=>q.own).map(q=>q.side),balls:l.filter(o=>o.kind==='ball').length}});assert.equal(fire.shots.length,3);assert(fire.shots.every(q=>q===1)&&fire.balls>0,JSON.stringify(fire));
   await p.evaluate(()=>{Play.sea.clear();frame(now+=50)});assert(await p.evaluate(()=>Play.sea.list().length===0&&Play.sea.sideState('starboard').ready));await gun('starboard');
   const empty=await p.evaluate(()=>{frame(now+=50);const P=Play,m=P.me(),a=P.ship.course+Math.PI/2,l=[];for(const q of P.parts)if(q.combat)q.draw?.(l,now/1000);return {shots:P.sea.guns().filter(q=>q.own).map(q=>q.side),balls:l.filter(o=>o.kind==='ball'&&(o.x-m.x)*Math.cos(a)+(o.z-m.z)*Math.sin(a)>0).length,reload:P.sea.sideState('starboard').reload,targets:P.sea.list().length}});assert.equal(empty.shots.length,3);assert(empty.shots.every(q=>q===-1)&&empty.balls>0&&empty.reload>0&&empty.targets===0,JSON.stringify(empty));console.log(look,'actual port abeam + empty starboard',JSON.stringify({fire,empty}));
   await shot('fire');
   await p.evaluate(()=>{Play.safe=0;Play.sea.hurt(99,'test')});await washed();
   await p.evaluate(()=>{frame(now+=200);Play.spawn('hound',player.x,player.y-6)});
   await p.evaluate(()=>{for(let i=0;i<5;i++)frame(now+=34)});
   console.log(look,'after wash chart',await p.evaluate(()=>({chart:$('chart').getBoundingClientRect().toJSON(),hidden:$('chart').hidden,tools:$('tools').hidden,body:document.body.className,busy:Play.busy(),helm:Play.helmTouch.active(),fade:Play.fading,dialog:[...document.querySelectorAll('dialog[open]')].map(d=>d.id)})));
   await tap('chart');await p.evaluate(()=>frame(now+=100));await tap('creatures');await shot('off');
   assert(await p.evaluate(()=>!Play.wild.enabled&&!Play.foes.length&&!Play.spawn('hound',player.x,player.y-5)&&!Play.sea.add('fin',0,0)));
   await p.reload();await p.evaluate(()=>frame(20000));assert.equal(await p.evaluate(()=>Play.wild.enabled),false);
   await tap('chart');await tap('creatures');assert.equal(await p.evaluate(()=>Play.wild.enabled),true);
   await p.evaluate(()=>{dispatchEvent(new CustomEvent('captain-saved',{detail:'Different'}));Play.keep()});await same();
   console.log(look,width,height,'passed')
  }finally{await p.close();assert.deepEqual(errors,[])}
 }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
