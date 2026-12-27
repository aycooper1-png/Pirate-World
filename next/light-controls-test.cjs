// Pure tests, no browser needed. Normal play must keep the previous effects.
(async()=>{
 const assert=require('node:assert/strict');
 const {lightSelection,lightState,createLightControls,createSpeedMeter,FrameStats}=await import('./light-controls.js');
 for(const real of [false,true])for(const mode of ['lite','balanced','ultra']){
  assert.deepEqual(lightState(lightSelection(''),mode,real),{ao:!real||mode!=='lite',bloom:!real||mode!=='lite',shadows:mode!=='lite',roughness:real&&mode!=='lite',wetness:real&&mode!=='lite',softao:real&&mode!=='lite',steady:mode!=='lite',transmission:mode!=='lite'});
  assert.deepEqual(lightState(lightSelection('?light=none'),mode,real),{ao:false,bloom:false,shadows:false,roughness:false,wetness:false,softao:false,steady:false,transmission:false});
  assert.deepEqual(lightState(lightSelection('?light=AO,bloom,AO'),mode,real),{ao:true,bloom:true,shadows:false,roughness:false,wetness:false,softao:false,steady:false,transmission:false});
  assert.deepEqual(lightState(lightSelection('?light=all'),mode,real),{ao:true,bloom:true,shadows:true,roughness:real,wetness:real,softao:real,steady:true,transmission:true});
 }
 assert.deepEqual(lightSelection('?light=ao,roughness,air'),{explicit:true,base:false,enabled:['ao','roughness'],unavailable:['air']});
 for(const scenic of ['night','sunset','day','noon','dawn','morning'])assert.deepEqual(lightSelection('?island=Petalwind&light='+scenic),lightSelection(''));
 assert.deepEqual(lightSelection('?light=night&effects=ao'),lightSelection('?light=ao'));
 assert.equal(createSpeedMeter('',null,false,null,null),null,'no DOM/renderer access without opt-in');
 assert.deepEqual(lightState(lightSelection('?effects=base,roughness,wetness'),'balanced',true),{ao:true,bloom:true,shadows:true,roughness:true,wetness:true,softao:true,steady:true,transmission:true});
 assert.equal(createLightControls('',true).compiled,true);assert.equal(createLightControls('?effects=ao,bloom,shadows',true).compiled,false);assert.equal(createLightControls('?effects=roughness',false).compiled,false);assert.equal(createLightControls('?effects=roughness',true).compiled,true);
 const live=createLightControls('',true);
 assert.equal(live.ao.value,1);live.setMode('lite');assert.equal(live.ao.value,0);assert.equal(live.bloom.value,0);assert.equal(live.wetness.value,0);assert.equal(live.softao.value,0);assert.equal(live.transmission.value,0);live.setMode('ultra');assert.equal(live.wetness.value,1);assert.equal(live.bloom.value,1);
 const f=new FrameStats(4);f.record(0);for(const x of [10,30,60,100])f.record(x);assert.deepEqual(f.summary(),{count:4,median:25,worst:40});
 f.record(150);assert.deepEqual(f.summary(),{count:4,median:35,worst:50});
 f.record(5000);assert.deepEqual(f.summary(),{count:0,median:null,worst:null});f.record(5020);assert.deepEqual(f.summary(),{count:1,median:20,worst:20});
 // Exercise real overlay code without DOM/WebGL: text and preset/size reset.
 let appended=[],listeners={};
 global.document={head:{append:x=>appended.push(x)},body:{append:x=>appended.push(x)},createElement:()=>({style:{},setAttribute(){}}),getElementById:id=>id==='heart'?{getClientRects:()=>[{}],getBoundingClientRect:()=>({bottom:84})}:null,addEventListener:(k,f)=>listeners[k]=f};
 global.MutationObserver=class{observe(){}};
 const renderer={domElement:{width:844,height:390},info:{render:{triangles:123456,calls:42}}};
 let mode='balanced';
 let meter=createSpeedMeter('?speed&light=ao,air',renderer,false,createLightControls('?light=ao,air'),()=>mode);
 meter.sample(0);meter.sample(16);meter.sample(32);meter.sample(540);
 assert.equal(appended.length,2);assert.equal(appended[1].style.top,'90px');assert.match(appended[1].textContent,/123,456 tris · 42 draws/);
 assert.match(appended[1].textContent,/Not wired: air/);assert.equal(meter.stats.summary().count,3);
 mode='lite';meter.sample(560);assert.equal(meter.stats.summary().count,0);
 meter.sample(580);renderer.domElement.width=790;meter.sample(600);assert.equal(meter.stats.summary().count,0);
 listeners.visibilitychange();assert.equal(meter.stats.summary().count,0);
 console.log('24 preset/look/diagnostic combinations; ring median, worst, reset, no-opt-in and HUD checks passed');
})().catch(e=>{console.error(e);process.exitCode=1})

