const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const fs=require('node:fs');
async function run(){
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
  for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
   const p=await browser.newPage({viewport:{width,height},isMobile:true,hasTouch:true});
   const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error'&&/WebGLProgram|shader error/i.test(m.text()))errors.push(m.text())});
   await p.addInitScript(()=>{requestAnimationFrame=()=>0;
    if(!sessionStorage.driftSeed){sessionStorage.driftSeed='1';localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Rin',coins:40,hp:5,hull:6,knots:['gull'],worn:['gull']}))}
   });
   async function open(reload=false){
    if(reload)await p.reload({timeout:90000});else await p.goto('http://localhost:'+(process.env.PORT||8765)+'/?voyage=adventure&look='+look,{timeout:90000});
    await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&!!vista&&!!Play.driftgrain);
    await p.evaluate(()=>{
     const P=Play;P.fade=fn=>fn();P.tale.leave();P.tale.land=()=>{};P.foes=[];P.sea.clear();P.talking=P.panel=P.fading=false;P.safe=60;
     document.body.classList.remove('talking','panel');for(const d of document.querySelectorAll('dialog[open]'))d.close();$('tip').hidden=true;P.wild.enabled=false;
     let time=25000;
     window.F=(n=1)=>{for(let i=0;i<n;i++){step(1/30,time+=33.4);P.tick(1/30,time)}frame(time+=34)};
     window.arriveDrift=name=>{P.ashore(P.isle(name));P.ship.sync();vista.landAt(player);F()};
     window.approachDrift=q=>{P.put(q.x,q.z);vista.landAt(player);F();return P.near?.label};
     window.driftSideView=()=>vista(P.clock(time),P.land(),yaw+.82,.24,false);
     window.driftActors=()=>{const list=[];for(const part of P.parts)part.draw?.(list,time/1000);return list};
     window.alignDrift=()=>{const m=P.me();yaw=P.helm.windAt(m.x,m.z,P.time)+Math.PI/2;dir=yaw-Math.PI/2};
     window.findDrift=()=>{
      const b=P.land(),start=P.me(),D=P.driftgrain;
      for(let r=22;r<=110;r+=3)for(let k=0;k<20;k++){
       const q={x:start.x+r*Math.cos(k*2.39996),z:start.z+r*Math.sin(k*2.39996)};
       if(islandAt(q.x,q.z)!==b||!vista.strayFit(q.x,q.z,1.1))continue;
       const a=P.helm.windAt(q.x,q.z,P.time)+Math.PI/2,dx=Math.sin(a),dz=-Math.cos(a);yaw=a;
       let ok=true;
       for(let d=0;d<=22&&ok;d+=.5)for(const side of [-1,0,1]){
        const l=side*3.05*Math.min(1,d/4,(22-d)/4),v={x:q.x+dx*d-dz*l,z:q.z+dz*d+dx*l};
        if(D.surface(v)!=='dry')ok=false
       }
       if(ok){approachDrift(q);yaw=a;dir=a-Math.PI/2;return {q,a,dx,dz}}
      }
      return null
     };
    })
   }
   const center=async loc=>{const b=await loc.boundingBox();assert(b,'visible touch action');return{x:b.x+b.width/2,y:b.y+b.height/2}};
   const tap=async loc=>{const q=await center(loc);await p.touchscreen.tap(q.x,q.y);await p.evaluate(()=>F())};
   const pick=async name=>{await p.evaluate(()=>{for(let i=0;i<12&&Play.talking&&!$('choices').childElementCount;i++)Play.ui.next(true)});await p.waitForTimeout(340);await tap(p.getByRole('button',{name,exact:true}))};
   const hold=async()=>{const q=await center(p.locator('#copper-action')),cdp=await p.context().newCDPSession(p);await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[q]});await p.waitForTimeout(510);await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await cdp.detach();await p.evaluate(()=>F())};
   const photo=async tag=>{if(!process.env.SHOTS)return;fs.mkdirSync(process.env.SHOTS,{recursive:true});const cdp=await p.context().newCDPSession(p);const image=await cdp.send('Page.captureScreenshot',{format:'jpeg',quality:84,fromSurface:true});fs.writeFileSync(process.env.SHOTS+'/'+look+'-'+tag+'.jpg',Buffer.from(image.data,'base64'));await cdp.detach()};
   const prompt=async (site,label)=>{assert.equal(await p.evaluate(site=>{const D=Play.driftgrain,s=D.sites(),q=site.startsWith('flag')?s.flags[+site.slice(4)]:s[site];return approachDrift(q)},site),label);await tap(p.locator('#act'))};
   await open();await p.evaluate(()=>arriveDrift('Sunspill'));
   const before=await p.evaluate(()=>JSON.stringify(Play.save.tales));
   assert.equal(await p.evaluate(()=>Play.driftgrain.point()),null);
   for(let i=0;i<3;i++)await prompt('flag'+i,'Read quarry flag '+(i+1));
   await prompt('guide','Speak to Ista');await pick('Facing into the wind.');
   assert.equal(await p.evaluate(()=>Play.save.flags.driftgrainClues),3);
   await prompt('guide','Speak to Ista');await pick('On the sheltered side.');
   assert.equal(await p.evaluate(()=>Play.save.flags.driftgrainClues),4);
   await p.evaluate(()=>{const q=Play.driftgrain.sites();approachDrift({x:q.gauge.x+9,z:q.gauge.z+10});yaw=Math.atan2(q.gauge.x-player.x,player.y-q.gauge.z);F()});
   assert(await p.evaluate(()=>driftActors().some(o=>o.id==='driftgrain-gauge')));
   await photo('gauge');
   await prompt('slot','Take Driftgrain');
   assert.deepEqual(await p.evaluate(()=>[Play.save.stray.id,Play.save.stray.rank,Play.worn('gull'),JSON.stringify(Play.save.tales)]),['driftgrain',1,false,before]);
   const route=await p.evaluate(()=>findDrift());assert(route,'find real dry route');
   // No artificial wind; choose the direction of the game's prevailing wind.
   const place=async()=>p.evaluate(r=>{Play.foes=[];approachDrift(r.q);yaw=r.a;dir=r.a-Math.PI/2;Play.cutlassBalance=100},route);
   await place();
   // Choose the ordinary daylight hour for readable matched review captures.
   await p.evaluate(()=>{Play.hour='noon';F()});
   const spawn=await p.evaluate(r=>{const x=r.q.x+r.dx*7,z=r.q.z+r.dz*7;window.guardDrift=Play.spawn('duelist',x,z,{born:1,hp:20});guardDrift.state='rest';guardDrift.t=20;guardDrift.wind=0;return guardDrift.hp},route);
   await tap(p.locator('#copper-action'));
   assert(await p.evaluate(()=>driftActors().some(o=>o.kind==='driftgrain-breakup'&&o.progress<.31)));
   await p.evaluate(()=>driftSideView());await photo('body-break');await p.evaluate(()=>F(7));
   const slip=await p.evaluate(()=>({mode:Play.driftgrain.form?.mode,balance:Play.cutlassBalance,d:Play.driftgrain.form?.distance,hit:Play.driftgrain.form?.hit.has(guardDrift),actors:driftActors().filter(o=>o.kind==='driftgrain-ridge').length}));
   assert(slip.mode==='slip'&&slip.d>4&&slip.hit&&slip.balance<90&&slip.actors===1,JSON.stringify(slip));
   await photo('slip');await p.evaluate(()=>F(1));
   assert(await p.evaluate(()=>driftActors().some(o=>o.kind==='driftgrain-breakup'&&o.progress>.72)));
   await p.evaluate(()=>driftSideView());await photo('body-reform');await p.evaluate(()=>F(56));assert(await p.evaluate(()=>!Play.driftgrain.form&&Play.driftgrain.surface(Play.me())==='dry'));
   await place();
   await p.evaluate(r=>{
    window.splitFoes=[-1,0,1].map(side=>{const l=side*2.65,x=r.q.x+r.dx*10-r.dz*l,z=r.q.z+r.dz*10+r.dx*l;const f=Play.spawn('duelist',x,z,{born:1,hp:20});f.state='rest';f.t=20;return f});
   },route);
   await hold();await p.evaluate(()=>F(13));
   const divided=await p.evaluate(()=>{const f=Play.driftgrain.form;return {mode:f?.mode,balance:Play.cutlassBalance,d:f?.distance,hits:splitFoes.map(x=>!!f?.hit.has(x)),gap:f&&Math.hypot(f.lanes[0].x-f.lanes[1].x,f.lanes[0].z-f.lanes[1].z),actors:driftActors().filter(o=>o.kind==='driftgrain-ridge').length}});
   assert(divided.mode==='divide'&&divided.gap>5.8&&divided.actors===2&&divided.balance<75&&divided.hits[0]&&!divided.hits[1]&&divided.hits[2],JSON.stringify(divided));
   await photo('divide');await p.evaluate(()=>F(80));assert(await p.evaluate(()=>!Play.driftgrain.form&&Play.driftgrain.surface(Play.me())==='dry'));
   // Simulate a player returning at tide-high rather than needing 24 repeated casts in this fixture.
   await p.evaluate(()=>{Play.save.stray.rank=3;Play.save.stray.uses=24;Play.keep();Play.foes=[]});
   // Real input timestamp, normal damage entry, and the captain's actual shared Balance.
   await place();
   await p.evaluate(r=>{window.meetingFoe=Play.spawn('duelist',r.q.x+r.dx*3,r.q.z+r.dz*3,{born:1,hp:20});meetingFoe.state='wind';meetingFoe.w=1;meetingFoe.wind=.8;Play.safe=0},route);
   const pos=await center(p.locator('#copper-action')),cdp=await p.context().newCDPSession(p);
   await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[pos]});
   const meeting=await p.evaluate(()=>{const before=Play.save.hp;Play.hurt(1,'light blow',{from:meetingFoe});return {hp:Play.save.hp,before,grit:!!Play.driftgrain.grit,balance:Play.cutlassBalance,slow:Play.driftgrain.pace()}});
   await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await cdp.detach();
   assert(meeting.grit&&meeting.hp===meeting.before&&meeting.balance<90&&meeting.slow<.5,JSON.stringify(meeting));
   await p.evaluate(()=>F(65));
   // Counter conditions staged in the real surface adapter (rather than claiming natural rain on Sunspill).
   await place();
   await p.evaluate(()=>{window.originalDriftWeather=Play.land().weather;Play.land().weather='dust';yaw=Play.helm.windAt(player.x,player.y,Play.time);F()});
   await tap(p.locator('#copper-action'));
   assert.deepEqual(await p.evaluate(()=>[!!Play.driftgrain.form,Play.cutlassBalance]),[false,100]);
   assert.match(await p.evaluate(()=>$('note').textContent),/crosswind/i);
   await p.evaluate(()=>{Play.land().weather='rain';alignDrift();F()});
   await tap(p.locator('#copper-action'));
   assert.deepEqual(await p.evaluate(()=>[!!Play.driftgrain.form,Play.cutlassBalance]),[false,100]);
   assert.match(await p.evaluate(()=>$('note').textContent),/wet sand/i);
   await p.evaluate(()=>{Play.land().weather=originalDriftWeather;arriveDrift('Green Cathedral')});
   assert(await p.evaluate(()=>!driftActors().some(o=>o.id==='stray-crown')&&Play.save.stray.id==='driftgrain'));
   await p.evaluate(()=>arriveDrift('Sunspill'));
   await p.evaluate(()=>{approachDrift(Play.driftgrain.sites().gauge);alignDrift();Play.cutlassBalance=100});
   assert.equal(await p.evaluate(()=>Play.near?.label),'Read the buried survey');
   await tap(p.locator('#act'));
   assert(await p.evaluate(()=>!!Play.driftgrain.survey),'visible optional mark');
   await prompt('cache','Uncover survey cylinder');
   assert.equal(await p.evaluate(()=>Play.save.flags.driftgrainSurvey),1);
   await p.evaluate(()=>{Play.keep()});await open(true);
   assert.deepEqual(await p.evaluate(()=>[Play.save.stray.id,Play.driftgrain.form,Play.save.flags.driftgrainSurvey]),['driftgrain',null,1]);
   await p.evaluate(()=>{Play.safe=0;Play.save.hp=.5;Play.hurt(5,'fixture failure',{air:1})});
   const lost=await p.evaluate(()=>({s:Play.save.stray,falls:Play.save.falls}));
   assert.equal(lost.s.id,null);assert.equal(lost.s.lostId,'driftgrain');assert.equal(lost.falls,1);
   await p.evaluate(name=>{arriveDrift(name);const actor=driftActors().find(o=>o.id==='stray-driftgrain');if(!actor)throw Error('Missing recovery vessel');approachDrift(actor)},lost.s.site);
   assert.equal(await p.evaluate(()=>Play.near?.label),'Take Driftgrain');
   await tap(p.locator('#act'));assert.equal(await p.evaluate(()=>Play.save.stray.id),'driftgrain');
   assert.deepEqual(errors,[]);
   console.log('PASS',look,width,height,'real touch flags, gauge, both rank-one casts, foe lane contact and central refuge, timed Meeting, weather counters, single-slot gate, Survey and cache, reload and defeat/recovery',JSON.stringify({slip,divided}));
   await p.close();
  }
 }finally{await browser.close()}
}
run().catch(error=>{console.error(error);process.exitCode=1});
