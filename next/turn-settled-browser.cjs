// Scoped live engine regression. Stage each authored definition, then exercise
// a real Cinder Lock cave save/reload. No natural voyage or native Safari claim.
const {chromium}=require('playwright'),A=require('node:assert/strict');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{
for(const [look,width,height] of [['painted',844,390],['real',390,844]]){
 const p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));await require('./nodraw.cjs')(p);await p.addInitScript(()=>{requestAnimationFrame=()=>0;if(!sessionStorage.turnQC){sessionStorage.turnQC='1';localStorage.setItem('pirate-next.play.v1',JSON.stringify({v:1,name:'Turn QC',side:'adventure',chapter:99,coins:100,flags:{over:1},shown:{stray:1,guard:1,wakes:1}}))}});
 const ready=async()=>{await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista,{},{timeout:120000,polling:100});await p.evaluate(()=>{Play.ui.close();Play.panel=Play.talking=false;document.querySelectorAll('dialog[open]').forEach(d=>d.close());let t=30000;window.F=(n=1)=>{for(let i=0;i<n;i++){t+=33.4;frame(t)}}})};
 await p.goto((process.env.PW_URL||'http://127.0.0.1:8992/')+'?voyage=adventure&look='+look,{timeout:120000,waitUntil:'commit'});await ready();
 const suite=await p.evaluate(()=>{
  const P=Play,rows=[];function walk(o,b,indices=[],inside=false){if(!o||typeof o!=='object')return;if(Array.isArray(o)){o.forEach((s,i)=>walk(s,b,[...indices,i],inside));return}if(o.do==='turn')rows.push({s:o,b,indices,inside});if(o.steps)walk(o.steps,b,indices,inside||['below','board'].includes(o.do));if(o.opening)walk(o.opening,b,[...indices,-1],inside)}
  for(const [name,spec] of Object.entries(P.tales))walk(spec,name);
  for(const c of P.story.chapters)walk(c,c.at);
  for(const arc of Object.values(P.arcs))for(const c of arc)walk(c,c.at);
  const authored=rows.length;rows.push({s:{do:'turn',at:'c',n:2,answer:[0,7],blind:true,clue:'Synthetic test clue',verb:'Heave',text:'Overlap'},b:'Moondrop',indices:[5,3],inside:true,overlap:true});
  const saved={at:P.at,settle:P.settle,far:P.far,keep:P.keep,sound:P.sound,cave:P.cave};
  let pos={x:0,z:0},serial=null,count=0,actions=0;const check=(v,msg)=>{if(!v)throw Error(msg);count++};let overlap=false;
  try{P.settle=q=>q;P.at=()=>({x:0,z:0});P.far=(x,z)=>Math.hypot(x-pos.x,z-pos.z);P.keep=()=>{};P.sound=()=>{};
   for(const {s,b,indices,inside,overlap:close} of rows){const n=s.n||3;P.cave=inside?{solid:(x,z)=>close?!(Math.hypot(x,z-5)<.2||Math.hypot(x,z-11)<.2):false}:null;const c={b:{name:b},rec:{i:indices[0]??0,flags:{}},stack:indices.slice(1).map(i=>({i})),next:()=>advances++};let advances=0,step=P.steps.turn(s,c);const draw=()=>{const l=[];step.draw(l);return l};const tick=()=>{P.near=null;step.tick();return draw()};let l=tick();const get=i=>l.find(o=>o.id==='turn'+i);check(l.filter(o=>o.id.startsWith('want')).length===(s.blind?0:n),'blind marks');check(step.goal.count.includes(s.clue||' of '),'clue/count');
    for(let i=0;i<n;i++){const q=get(i);pos={x:q.x,z:q.z};l=tick();let stale;for(let k=0;k<8&&get(i).tint!=='#fff3a0';k++){check(!!P.near,'missing offer '+b);stale=P.near.fn;stale();actions++;if(!advances)l=tick();else l=draw()}
     check(get(i).tint==='#fff3a0','piece settled '+b);const ray=l.find(o=>o.id==='ray'+i);check(Math.abs(Math.hypot(ray.x2-ray.x,ray.z2-ray.z)-5)<1e-6,'short gold ray');const rot=get(i).rot;stale?.();l=draw();check(get(i).rot===rot,'stale callback reopened '+b);
     if(i===0&&i<n-1){l=tick();const first=get(0),rest=get(1),distance=Math.hypot(first.x-rest.x,first.z-rest.z);if(distance<8&&P.near){overlap=true;check(P.near.label===(s.verb||'Turn it'),'overlap offer')}
      // Serialize partial record, discard all closures and create a fresh step.
      serial=JSON.stringify(c.rec);step.stop();c.rec=JSON.parse(serial);step=P.steps.turn(s,c);l=tick();check(get(0).rot===rot&&get(0).tint==='#fff3a0','partial restore '+b);check(step.goal.count.startsWith('1 of '),'partial count '+b);const target=step.bot();check(target&&target.x===step.goal.x&&target.z===step.goal.z,'remaining piece guide '+b);check(Math.hypot(target.x-first.x,target.z-first.z)>0,'guide avoids settled '+b);
     }
    }
    check(advances===1&&!c.rec.turn,'one advance and clean progress '+b);
   }
  }finally{Object.assign(P,saved);P.near=null}
  if(!overlap)throw Error('No overlap tested');return {authored,assertions:count,actions,overlap};
 });console.log(look,'all authored turns + synthetic explicit answer/blind/clue',suite);
 // Real Cinder Lock cave: stage at the authored entrance, solve first valve
 // using normal touch action; reload without reseeding, complete remaining.
 const init=await p.evaluate(()=>{const P=Play,w=P.isle('Cinder Lock'),spec=P.tales[w.name],i=spec.steps.findIndex(s=>s.do==='below'&&s.steps.some(s=>s.do==='turn'));P.tale.leave();P.save.tales[w.name]={i,flags:{arrived:1}};P.save.last=w.name;P.save.reached[w.name]=1;P.ashore(w);P.tale.land(w);const c=P.tale.now,q=P.at(c.def.at,w);P.put(q.x,q.z);vista.landAt(player);P.fade=m=>m();P.near=null;c.step.tick(.02);if(P.near?.label!==c.def.label)throw Error('no cave entry');P.near.fn();if(c.def.do==='sneak')c.next();while(c.def.do!=='turn'&&P.talking)P.ui.next(true);if(c.def.do!=='turn')throw Error('wrong inner '+c.def.do);P.ui.close();P.talking=P.panel=P.fading=false;return {i,cave:P.cave.name,step:P.save.caveStep.step,n:c.def.n}});
 console.log(look,'real cave start',init);
 const prep=await p.evaluate(()=>{const P=Play,c=P.tale.now,q=c.step.bot();P.put(q.x,q.z);P.near=null;c.step.tick(.02);P.ui.tick(.02);const l=[];c.step.draw(l);const selected=l.find(o=>o.id.startsWith('turn')&&o.x===q.x&&o.z===q.z);return {label:P.near?.label,rot:selected.rot,id:selected.id}});
 const tap=async()=>{const r=await p.locator('#act').boundingBox();A(r,'visible action');await p.touchscreen.tap(r.x+r.width/2,r.y+r.height/2)};
 A(prep.label);let partial;
 for(let k=0;k<8;k++){await tap();partial=await p.evaluate(id=>{const P=Play,c=P.tale.now;P.near=null;c.step.tick(.02);P.ui.tick(.02);const l=[];c.step.draw(l);const q=l.find(o=>o.id===id);return {count:c.step.goal.count,rot:q.rot,kept:c.rec.turn,settled:q.tint==='#fff3a0'}},prep.id);if(partial.settled)break}
 A(partial.settled&&partial.count.startsWith('1 of ')&&partial.kept);console.log(look,'partial real touch',partial);
 await p.reload({waitUntil:'commit',timeout:120000});await ready();const restored=await p.evaluate(id=>{F(2);const P=Play,c=P.tale.now,l=[];c.step.draw(l);const q=l.find(o=>o.id===id);return {cave:P.cave?.name,do:c.def.do,step:P.save.caveStep?.step,rot:q.rot,settled:q.tint==='#fff3a0',kept:c.rec.turn}},prep.id);A.equal(restored.do,'turn');A.equal(restored.cave,init.cave);A.equal(restored.step,init.step);A.equal(restored.rot,partial.rot);A(restored.settled);A.deepEqual(restored.kept,partial.kept);
 const finish=await p.evaluate(()=>{const P=Play,c=P.tale.now;let k=0;while(c.def.do==='turn'&&k<40){const q=c.step.bot();P.put(q.x,q.z);P.near=null;c.step.tick(.02);if(!P.near)throw Error('no next unfinished');P.near.fn();k++}return {do:c.def.do,k,kept:c.rec.turn,step:P.save.caveStep?.step}});A.notEqual(finish.do,'turn');A(!finish.kept);A.equal(finish.step,init.step+1);A.deepEqual(errors,[]);console.log('PASS',look,'real cave touch, reload, progress, finish',finish);await p.close();
}
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
