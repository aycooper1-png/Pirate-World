const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const fs=require('node:fs');

async function run(){
 const browser=await chromium.launch({executablePath:process.env.CHROME,
  args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
  for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
   const p=await browser.newPage({viewport:{width,height},isMobile:true,hasTouch:true});
   const errors=[];p.on('pageerror',e=>errors.push(e.message));
   await p.addInitScript(()=>{
    window.requestAnimationFrame=()=>0;
    if(!sessionStorage.highReachSeed){sessionStorage.highReachSeed='1';localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Rin',coins:20,hp:5,hull:6,knots:['gull'],worn:['gull']}))}
   });
   async function open(reload=false){
    if(reload)await p.reload({timeout:90000});
    else await p.goto('http://localhost:'+(process.env.PORT||8765)+'/?voyage=adventure&look='+look,{timeout:90000});
    await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&!!vista&&!!Play.highreach);
    await p.evaluate(()=>{
     const P=Play;P.fade=move=>move();P.tale.leave();P.tale.land=()=>{};
     P.foes=[];P.sea.clear();P.talking=P.panel=P.fading=false;
     document.body.classList.remove('talking','panel');
     for(const d of document.querySelectorAll('dialog[open]'))d.close();
     $('tip').hidden=true;if(P.wild)P.wild.enabled=false;
     let time=25000;
     window.F=(n=1)=>{for(let i=0;i<n;i++){step(1/30,time+=33.4);P.tick(1/30,time)}frame(time+=34)};
     window.arriveHigh=name=>{P.ashore(P.isle(name));P.ship.sync();vista.landAt(player);F()};
     window.approachHigh=q=>{P.put(q.x,q.z);vista.landAt(player);F();return P.near?.label};
     window.highActors=()=>{const list=[];for(const part of P.parts)part.draw?.(list,time/1000);return list};
    });
   }
   const center=async loc=>{const b=await loc.boundingBox();assert(b,'expected visible touch control');return {x:b.x+b.width/2,y:b.y+b.height/2}};
   const tap=async loc=>{const q=await center(loc);await p.touchscreen.tap(q.x,q.y);await p.evaluate(()=>F())};
   const pick=async text=>{await p.evaluate(()=>{for(let i=0;i<12&&Play.talking&&!$('choices').childElementCount;i++)Play.ui.next(true)});await p.waitForTimeout(340);await tap(p.getByRole('button',{name:text,exact:true}))};
   const hold=async()=>{
    const q=await center(p.locator('#copper-action')),cdp=await p.context().newCDPSession(p);
    await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[q]});
    await p.waitForTimeout(510);await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await cdp.detach();
   };
   const prompt=async (id,label)=>{
    assert.equal(await p.evaluate(id=>{
     const key={'highreach-ilen':'guide','highreach-brake':'first','highreach-lever':'second'}[id];
     const pos=key?Play.highreach.sites()?.[key]:highActors().find(o=>o.id===id);
     if(!pos)throw Error('Missing fixture '+id);
     return approachHigh(pos);
    },id),label);
    await tap(p.locator('#act'));
   };
   await open();await p.evaluate(()=>arriveHigh('Giantfoot'));
   await prompt('highreach-ilen','Speak to Ilen');await pick('I will look at the hoist.');
   await prompt('highreach-brake','Release the hoist brake');
   await prompt('highreach-lever','Wind the salvage hoist');
   await prompt('stray-highreach','Take Highreach');
   assert.deepEqual(await p.evaluate(()=>[Play.save.stray.id,Play.save.stray.rank,Play.worn('gull')]),['highreach',1,false]);
   const site=await p.evaluate(()=>{
    const P=Play,b=P.land(),base=P.me();
    const dry=q=>islandAt(q.x,q.z)===b&&!P.wade(q.x,q.z)&&!vista.blocked(q.x,q.z);
    let clear,bad;
    for(let r=3;r<=130&&(!clear||!bad);r+=3)for(let k=0;k<24;k++){
     const t=k*2.39996,q={x:base.x+Math.cos(t)*r,z:base.z+Math.sin(t)*r};
     if(!dry(q))continue;
     if(!P.highreach.growthClear(q)){bad??=q;continue}
     if(!clear&&[[0,-5.2],[5.2,0],[0,5.2],[-5.2,0]].every(([dx,dz])=>dry({x:q.x+dx,z:q.z+dz})&&Math.abs(P.ground(q.x+dx,q.z+dz)-P.ground(q.x,q.z))<2.6))clear=q;
    }
    if(!clear||!bad)return null;
    approachHigh(clear);yaw=0;dir=-Math.PI/2;F();
    const m=P.me();return {clear,bad,h:vista.motionSample().hips[1]-P.ground(m.x,m.z)};
   });
   assert(site,'ordinary ground with both open and cramped points');
   await hold();
   const grown=await p.evaluate(()=>{F();const m=Play.me();return {giant:Play.highreach.giant,h:vista.motionSample().hips[1]-Play.ground(m.x,m.z),balance:Play.cutlassBalance,canJump:Play.canJump(),note:$('note').textContent,clear:Play.highreach.growthClear(m)}});
   assert(grown.giant&&grown.h/site.h>2.7&&grown.balance<80&&!grown.canJump,JSON.stringify(grown));
   if(process.env.SHOTS){
    fs.mkdirSync(process.env.SHOTS,{recursive:true});
    const cdp=await p.context().newCDPSession(p);
    const photo=await cdp.send('Page.captureScreenshot',{format:'jpeg',quality:83,fromSurface:true});
    fs.writeFileSync(process.env.SHOTS+'/highreach-'+look+'.jpg',Buffer.from(photo.data,'base64'));await cdp.detach();
   }
   const leapSites=await p.evaluate(()=>{
    const P=Play,H=P.highreach,b=P.land(),home=P.me();
    const reach=(q,a)=>{
     let prev=q,dist=0;
     for(let d=.45;d<=18;d+=.45){
      const r={x:q.x+Math.sin(a)*d,z:q.z-Math.cos(a)*d};
      if(islandAt(r.x,r.z)!==b||!H.growthClear(r)||Math.abs(P.ground(r.x,r.z)-P.ground(prev.x,prev.z))>=.55)break;
      dist=d;prev=r;
     }
     return dist;
    };
    let open,denied;
    for(let r=0;r<=72&&(!open||!denied);r+=4)for(let i=0;i<16;i++){
     const a=i*Math.PI/8,q={x:home.x+Math.sin(a)*r,z:home.z-Math.cos(a)*r};
     if(islandAt(q.x,q.z)!==b||!H.growthClear(q))continue;
     for(let j=0;j<16;j++){
      const bearing=j*Math.PI/8,d=reach(q,bearing);
      if(d>=17.4)open??={q,bearing};
      if(d<5.7)denied??={q,bearing};
     }
    }
    return {open,denied};
   });
   assert(leapSites.open&&leapSites.denied,'Giantfoot has a clear leap and a narrow refusal');
   const stageLeap=site=>p.evaluate(({q,bearing})=>{
    approachHigh(q);yaw=bearing;dir=bearing-Math.PI/2;Play.cutlassBalance=100;priorInput=null;
   },site);
   await stageLeap(leapSites.denied);
   await tap(p.locator('#jump'));
   assert.deepEqual(await p.evaluate(()=>[Play.highreach.action,jumpHeight()]),[null,0]);
   assert(await p.evaluate(()=>Play.cutlassBalance>=99));
   await stageLeap(leapSites.open);await tap(p.locator('#jump'));
   const sky=await p.evaluate(({q})=>{F(16);return {
    fell:Play.falling,mode:Play.highreach.action?.mode,h:jumpHeight(),
    moved:Play.far(q.x,q.z),balance:Play.cutlassBalance,
    rendered:vista.motionSample().hips[1]-Play.ground(player.x,player.y)
   }},leapSites.open);
   assert(sky.mode==='leap'&&sky.h>8&&sky.moved>7&&sky.balance===74&&!sky.fell,JSON.stringify(sky));
   assert(sky.rendered>grown.h+6,JSON.stringify({sky,grown}));
   if(process.env.SHOTS){
    await p.evaluate(()=>{$('note').hidden=true;yaw+=.65;F()});
    await p.screenshot({path:process.env.SHOTS+'/leap-'+look+'.jpg',quality:84});
   }
   const landed=await p.evaluate(({q})=>{F(38);return {
    giant:Play.highreach.giant,action:Play.highreach.action,h:jumpHeight(),
    moved:Play.far(q.x,q.z),balance:Play.cutlassBalance
   }},leapSites.open);
   assert(landed.giant&&landed.action===null&&landed.h===0&&landed.moved>15&&landed.moved<18,JSON.stringify(landed));
   await p.evaluate(q=>{approachHigh(q);Play.cutlassBalance=100},site.clear);
   const walkStart=await p.evaluate(()=>{
    const m=Play.me();
    for(let i=0;i<16;i++){
     const a=i*Math.PI/8;
     if(!Play.highreach.clear(m.x+Math.sin(a)*10,m.z-Math.cos(a)*10))continue;
     yaw=a;dir=a-Math.PI/2;return m;
    }
    return null;
   });
   assert(walkStart,'a real open giant stride');
   await p.keyboard.down('w');await p.evaluate(()=>F(12));await p.keyboard.up('w');
   assert(await p.evaluate(m=>Play.far(m.x,m.z)>5,walkStart),'giant moved with ordinary input');
   const spawned=await p.evaluate(()=>{
    const m=Play.me();
    for(let i=0;i<16;i++){
     const a=i*Math.PI/8,dx=Math.sin(a),dz=-Math.cos(a),x=m.x+dx*9,z=m.z+dz*9;
     if(islandAt(x,z)!==Play.land()||[1,3,5,7,9].some(r=>vista.solid(m.x+dx*r,m.z+dz*r,.6)))continue;
     yaw=a;dir=a-Math.PI/2;window.highTarget=Play.spawn('duelist',x,z,{born:1,hp:20,state:'rest',t:20,rot:a});
     highTarget.state='rest';highTarget.t=20;F();return highTarget.hp;
    }
    return null;
   });
   assert(spawned,'a visible target within giant reach');
   await tap(p.locator('#hit'));await p.evaluate(()=>F(18));
   const hitHp=await p.evaluate(()=>highTarget.hp);
   assert(hitHp<spawned,'real giant strike applied damage');
   await p.evaluate(()=>{F(23);Play.foes=[]});
   await hold();await p.evaluate(()=>F(18));
   assert.equal(await p.evaluate(()=>Play.highreach.giant),false);
   await tap(p.locator('#jump'));await p.evaluate(()=>F(9));
   assert(await p.evaluate(()=>jumpHeight()>1&&jumpHeight()<4),'the ordinary captain still jumps');
   await p.evaluate(()=>F(23));
   await p.evaluate(q=>{approachHigh(q);Play.cutlassBalance=100},site.bad);await hold();
   assert.deepEqual(await p.evaluate(()=>[Play.highreach.giant,Play.cutlassBalance]),[false,100]);
   await p.evaluate(q=>{approachHigh(q);Play.cutlassBalance=100},site.clear);await hold();
   await p.evaluate(()=>{F();Play.keep()});await open(true);
   assert.deepEqual(await p.evaluate(()=>[Play.save.stray.id,Play.highreach.giant]),['highreach',false]);
   await p.evaluate(()=>{Play.safe=0;Play.save.hp=.5;Play.hurt(5,'fixture defeat',{air:1})});
   const lost=await p.evaluate(()=>({state:Play.save.stray,falls:Play.save.falls}));
   assert.equal(lost.state.id,null);assert.equal(lost.state.lostId,'highreach');assert.equal(lost.falls,1);
   await p.evaluate(place=>arriveHigh(place),lost.state.site);
   await prompt('stray-highreach','Take Highreach');
   assert.equal(await p.evaluate(()=>Play.save.stray.id),'highreach');assert.deepEqual(errors,[]);
   console.log('PASS',look,width,height,'hoist, touch growth and shrink, ordinary stride and jump, touch strike, bounded giant leap, cramped refusal, reload, real defeat and reclamation; height ratio',grown.h/site.h);
   await p.close();
  }
 }finally{await browser.close()}
}
run().catch(error=>{console.error(error);process.exitCode=1});
