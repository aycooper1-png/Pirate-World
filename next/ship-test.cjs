// Playable draft. Serve next/ on port 8765 with CHROME pointing at Chromium.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--enable-unsafe-swiftshader']});
 try{
 for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
  const p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  await p.addInitScript(()=>{
   window.requestAnimationFrame=()=>0;localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Rin',reached:{Petalwind:1}}))
  });
  await p.goto((process.env.PW_URL||'http://localhost:8765/')+'?look='+look,{timeout:90000});
  await p.waitForFunction(()=>typeof Play!=='undefined'&&vista&&Play.ship,{},{timeout:90000,polling:50});
  if(process.env.PAIR){
   await p.evaluate(()=>{
    frame(12000);Play.ui.close();Play.panel=Play.talking=false;
    const w=Play.isle('Petalwind');
    player.x=w.x;player.y=w.y+w.h*1.25+1450;dir=-Math.PI/2;yaw=0;pitch=.24;
    Object.assign(Play.save.gear,{hull:4,cannon:3,sail:4});
    Play.save.crew=['oru','bram','linden','cass'];
    frame(12040);frame(12080);$('postcard').style.display='none';$('tip').hidden=true
   });
   await p.screenshot({path:'board/shots/022-'+look+'-'+process.env.PAIR+'.jpg',quality:90});
   assert.deepEqual(errors,[]);await p.close();continue
  }
  const shot=async n=>{if(process.env.SHOTS==='closer'&&n==='helm')await p.screenshot({path:'board/shots/022-'+look+'-closer.jpg',quality:88});
   if(process.env.SHOTS==='rough')await p.screenshot({path:'board/shots/022-'+look+'-rough-'+n+'.jpg',quality:88})};
  const tap=async()=>{const r=await p.locator('#act').boundingBox();assert.ok(r);await p.touchscreen.tap(r.x+r.width/2,r.y+r.height/2)};
  console.log(look,await p.evaluate(()=>{
   let t=12000;
   window.advance=(n,angle)=>{for(let i=0;i<n;i++){
    if(angle!=null){yaw=angle;priorInput=null;dy=-1}
    step(1/30,t+=1000/30);Play.tick(1/30,t)
   }dy=0};
   window.view=()=>{frame(t+=34);$('postcard').style.display='none';$('tip').hidden=true};
   view();Play.ui.close();Play.panel=Play.talking=false;advance(2);
   const s=Play.ship,g=s.gangway;window.G0={...g};Play.put(g.x,g.y);yaw=Math.atan2(s.x-g.x,g.y-s.y);pitch=.28;advance(2);view();return Play.near?.label
  }));
  await shot('shore');
  assert.ok(await p.evaluate(()=>{advance(9,yaw);view();return !!Play.ship.trip?.walked}));
  await shot('climb');
  assert.ok(await p.evaluate(()=>{let k=0;while(!/wheel/.test(Play.near?.label||'')&&k++<200)advance(1,yaw);Play.act();advance(46,yaw);view();return Play.ship.aboard&&!Play.ship.deck&&!Play.land()}));
  await shot('helm');
  const gear=await p.evaluate(()=>{
   const scene=vista.stage.group.parent,boat=scene.children.find(o=>o.userData.helm);
   const check=()=>{
    const hero=scene.children.find(o=>o.userData.bones);
    if(!hero||!boat)throw Error('Missing captain or ship');
    const rim=boat.userData.helm;
    return ['-','+'].map((k,i)=>{
     const hand=hero.userData.bones['hand'+k],v=hand.position.clone();
     hand.getWorldPosition(v);
     const grip=v.clone().set((i?1:-1)*.866,.5,-.13);
     return v.distanceTo(rim.localToWorld(grip))
    })
   };
   const before=check(),tally=()=>boat.children.reduce((n,c)=>n+(c.visible?1+(c.type==='Group'?c.children.filter(d=>d.visible).length:0):0),0),count=tally();// the sail's own fittings hang on the yard, which turns
   const old={...Play.save.gear};
   Object.assign(Play.save.gear,{cannon:3,sail:4,hull:4});
   Play.save.crew=['oru','bram','linden','cass'];
   Play.ship.heel=.18;view();
   window.resetCrew=()=>{Play.save.gear=old;Play.save.crew=[]};
   return {before,after:check(),added:tally()-count,hullMetres:boat.scale.z*17.6*.4}
  });
  console.log(gear);
  if(process.env.SHOTS==='crew')await p.screenshot({path:'board/shots/022-'+look+'-crew.jpg',quality:90});
  assert.equal(gear.added,19/* fifteen fittings and people, and four things the people carry */);assert.ok(Math.max(...gear.before,...gear.after)<.35);
  assert.ok(Math.abs(gear.hullMetres-20)<.001,`The displayed hull measures ${gear.hullMetres} m`);
  await p.evaluate(()=>resetCrew());
  // The mobile wheel, not the former on-foot stick, steers a sailing ship.
  // Make an actual outward leg, turn under held keys on the visible wheel,
  // and approach the original gangway from water. No direct position/course writes.
  const state=()=>p.evaluate(()=>{const g=G0,S=Play.ship;return {distance:Math.hypot(g.x-player.x,g.y-player.y),course:S.course,error:Play.turn(S.course,Math.atan2(g.y-player.y,g.x-player.x)),label:Play.near?.label,speed:S.speed,helm:Play.helmTouch.active(),rudder:Play.helmTouch.rudder,land:!!Play.land()}});
  const first=await state();assert(first.helm&&!first.land);
  await p.evaluate(()=>{advance(35);view()});
  const outbound=await state();assert(outbound.distance>first.distance+40,JSON.stringify({first,outbound}));
  await p.locator('#helm-trim').focus();
  await p.keyboard.press('Home');
  for(let i=0;i<6;i++)await p.keyboard.press('ArrowUp');
  assert.ok(Math.abs(await p.evaluate(()=>Play.helm.sail)-1.2)<.001);
  await p.locator('#helm-wheel').focus();
  let current=await state(),turns=0,turned=0;
  for(let j=0;j<180&&!/Drop anchor/i.test(current.label||'');j++){
    const before=current,delta=before.error;
    if(Math.abs(delta)>.10){
      const key=delta>0?'ArrowRight':'ArrowLeft';
      await p.keyboard.down(key);
      assert.equal((await state()).rudder,Math.sign(delta));
      await p.evaluate(n=>{advance(n);view()},Math.max(1,Math.min(10,Math.round(Math.abs(delta)*12))));
      await p.keyboard.up(key);
      const after=await state();assert.equal(after.rudder,0);
      turned+=Math.abs(after.course-before.course);turns++;
    }else await p.evaluate(()=>{advance(8);view()});
    current=await state();
    if(j%10===0)console.log(look,'return',j,JSON.stringify(current));
  }
  console.log(look,'wheel voyage',JSON.stringify({first,outbound,turns,turned,arrival:current}));
  assert.ok(turns>0&&turned>1,JSON.stringify({turns,turned}));
  assert.ok(current.distance<outbound.distance-40&&!current.land,JSON.stringify(current));
  assert.match(current.label||'',/Drop anchor/i);await tap();
  assert.ok(await p.evaluate(()=>{advance(60);const g=Play.ship.gangway;let k=0;while((Play.ship.aboard||Play.ship.trip)&&k++<300)advance(1,Math.atan2(g.x-Play.ship.x,Play.ship.y-g.y));advance(3);return !Play.ship.aboard&&!!Play.land()}));
  assert.equal(await p.evaluate(()=>{
   const q=Play.tale.current;
   q.step={sea:1};Play.goal={text:'Buoy',x:player.x+200,z:player.y+800};
   Play.time+=.2;Play.ui.tick(0);
   return $('aim').querySelector('span').firstChild.textContent
  }),'Your ship');
  assert.deepEqual(errors,[]);console.log('touch up, steering and down passed');await p.close()
 }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
