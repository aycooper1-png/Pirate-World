// Serve next/ on port 8765. Optional SHOTS=before or after saves paired street views.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--enable-unsafe-swiftshader']});
 try{
 for(const look of ['painted','real'])for(const [layout,width,height] of [['wide',844,390],['tall',390,844]]){
  const p=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',e=>{if(e.type()==='error')errors.push(e.text())});
  await p.addInitScript(()=>{
   window.requestAnimationFrame=()=>0;
   localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Rin',strands:8,keel:{v:2,listen:0,hold:0,press:0},reached:{Petalwind:1},tales:{Petalwind:{i:3,flags:{}}}}))
  });
  await p.goto('http://localhost:8765/?look='+look);
  const shot=async scene=>{
   if(process.env.SHOTS)await p.screenshot({path:'board/shots/018-'+look+'-'+layout+'-'+scene+'-'+process.env.SHOTS+'.jpg',quality:88})
  };
  await p.evaluate(()=>{
   frame(12000);Play.ui.close();Play.panel=false;Play.talking=false;
   window.origin18={...player};yaw=0;pitch=.215;eyes=true;
   window.stagePair=list=>{
    const draw=Play.parts.find(a=>a.draw===window.stagePair);if(draw)Play.parts.splice(Play.parts.indexOf(draw),1);
    list.length=0;
    for(const [kind,i] of [['puppet',-1],['scarecrow',1]])list.push({id:kind,kind,x:player.x+4*i,z:player.y-13,rot:-i*.22,size:1.14,wind:.8,move:0,attack:i<0?'rush':'shy'})
   };
   Play.parts.push({draw:stagePair});frame(12033);$('tip').hidden=true
  });
  await shot('faces');
  await p.evaluate(()=>{
   eyes=false;pitch=.25;yaw=0;
   const f=window.warningFoe18=Play.spawn('wasp',player.x,player.y-20,{group:'step'});
   Object.assign(f,{born:2,state:'wind',wind:.77,w:.7,rot:0});
   // The visual warning is an Adept Spirit Sense perk, not a default cue.
   // Seed only Sense for this picture; the original combat checks run asleep.
   Play.save.keel.listen=2;
   frame(12065);$('tip').hidden=true
  });
  await shot('dive');
  if(process.env.SHOTS!=='before'){
   // Freeze at the first actionable cue, then tap the real buttons. No
   // locator auto-wait here, because the simulation owns the frame clock.
   const tap=async id=>{
    const b=await p.locator('#'+id).boundingBox();assert.ok(b,id);
    await p.touchscreen.tap(b.x+b.width/2,b.y+b.height/2)
   };
   const start=await p.evaluate(()=>{
    const P=Play,sound=P.sound;window.events18=[];
    P.sound=(name,...args)=>{events18.push(name);sound(name,...args)};
    let now=12065;
    window.advance=n=>{for(let i=0;i<n;i++){now+=20;step(.02,now);P.tick(.02,now)}};
    window.prepare=(kind,d,props={})=>{
     jumpTime=P.wait=P.swing=P.safe=P.push.x=P.push.z=P.slow=0;P.lastHit=-20;P.shots=[];P.clearFoes();events18.length=0;
     return window.foe18=P.spawn(kind,player.x,player.y-d,{born:2,rot:0,hp:8,...props})
    };
    const f=window.warningFoe18;
    const lane=()=>vista.stage.group.children.find(g=>
     Math.hypot(g.position.x-f.x,g.position.z-f.z)<.01&&
     g.children.some(m=>m.geometry?.type==='ShapeGeometry'&&m.position.y===.5));
    if(!P.senses(2))throw Error('Fixture did not enable Adept Spirit Sense');
    const arrow=lane();
    if(!arrow)throw Error('Adept Spirit Sense did not draw the wasp lane');
    if(!arrow.children.every(m=>m.material?.depthTest===true))throw Error('Warning covers captain');
    const tip=arrow.children.find(m=>m.geometry?.type==='ShapeGeometry');
    const forward=tip.getWorldPosition(tip.position.clone()).z-f.z;
    // Prove the same actual scene has no ground lane at tiers 1 and 0.
    for(const n of [1,0]){
     P.save.keel.listen=n;P.pose(P.time,vista.stage);
     if(lane())throw Error('Ground warning visible before Adept: '+n);
    }
    P.safe=0;return {hp:P.save.hp,forward,lit:$('jump').classList.contains('evade')}
   });
   assert.ok(start.forward>0&&start.lit,JSON.stringify(start));
   await tap('jump');
   const dodge=await p.evaluate(()=>{
    advance(22);const f=Play.foes[0];
    return {hp:Play.save.hp,dodges:events18.filter(n=>n==='evade').length,open:$('hit').classList.contains('counter'),foe:f.hp}
   });
   assert.deepEqual(dodge,{hp:start.hp,dodges:1,open:true,foe:2});
   // The blade needs its moment: the cut lands when it gets there, not when you press.
   await tap('hit');await p.waitForTimeout(120);
   assert.deepEqual(await p.evaluate(()=>{advance(14);return [Play.foes[0]?.hp,events18.includes('counter')]}),[.5,true]);
   await p.evaluate(()=>{prepare('hound',5);advance(1)});
   await tap('hit');await p.waitForTimeout(120);
   assert.deepEqual(await p.evaluate(()=>{Play.cutlassCancel?.();return 1}),1);
   await p.evaluate(()=>{prepare('hound',5);advance(1)});await tap('hit');await p.waitForTimeout(120);
   assert.deepEqual(await p.evaluate(()=>{advance(14);return [foe18.hp,events18.includes('hit'),events18.includes('counter')]}),[7,true,false]);
   const evidence=await p.evaluate(()=>{
    const P=Play,hp=P.save.hp;
    prepare('wasp',20,{group:'step',state:'wind',wind:.77,w:.7});advance(22);
    const taken=hp-P.save.hp;
    prepare('boar',7,{state:'wind',wind:.99,w:.8});airFor=.72;jumpTime=.13;advance(11);
    const late=[hp-P.save.hp,events18.filter(n=>n==='evade').length];
    prepare('cap',5,{state:'wind',wind:.99,w:.7});jump();advance(1);
    const grounded=P.slow;
    prepare('cap',5,{state:'wind',wind:.99,w:.7});jump();jumpTime=.36;advance(1);
    const airborne=P.slow;
    const families=new Set();
    for(const [kind,k] of Object.entries(P.foeKinds)){
     const f=prepare(kind,5,{state:k.ai==='drain'?'come':'wind',wind:.76,w:k.w,sip:.8});
     advance(1);families.add(f.attack);P.pose(P.time,vista.stage);
     if(f.attack!==k.ai)throw Error(kind)
    }
    P.clearFoes();advance(1);
    const q=P.tale.now.step.beam;P.put(q.x,q.z);P.safe=0;advance(1);
    const count=P.foes.length;
    for(let i=0;i<160&&!$('jump').classList.contains('evade');i++)advance(1);
    return {taken,late,grounded,airborne,families:families.size,count,cue:$('jump').classList.contains('evade'),hp:P.save.hp}
   });
   console.log(look,width,height,evidence);
   assert.equal(evidence.taken,1);assert.deepEqual(evidence.late,[1,1]);
   assert.ok(evidence.grounded>0);assert.equal(evidence.airborne,0);
   assert.equal(evidence.families,12);assert.equal(evidence.count,3);assert.ok(evidence.cue);
   await tap('jump');
   assert.deepEqual(await p.evaluate(()=>{advance(29);return [Play.save.hp,events18.includes('evade')]}),[evidence.hp,true])
   const cargo=await p.evaluate(()=>{
    const P=Play,out=[];
    for(const id of [15,46,109]){
     const b=worlds[id],s=P.tales[b.name].steps.find(v=>v.care==='jump');
     const task=P.steps.carry(s,{b,next:()=>{throw Error('Unexpected delivery')}});
     P.near=null;task.tick(.02);P.put(task.beam.x,task.beam.z);task.tick(.02);P.near.fn();
     const held=()=>{const l=[];task.tick(.02);task.draw(l);return l[0].lift>0};
     P.vault={t:.2};jumpTime=airFor=.42;jumpTime/=2;
     const auto=held();P.vault=null;airFor=.72;jumpTime=.36;
     out.push([id,auto,held()]);jumpTime=0
    }
    return out
   });
   assert.deepEqual(cargo,[[15,true,false],[46,true,false],[109,true,false]])
  }
  assert.deepEqual(errors,[]);await p.close();
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
