// 109 · Power input matrix: every visible power button, tap and hold, while cutting, rolling, jumping and flying.
// This is a reproducible browser harness. It records skipped unavailable actions and fails only visible presses
// that produce no observable state, foe, movement, air, balance or UI-note change.
const {chromium}=require('playwright');
(async()=>{
 const exe=process.env.CHROME;
 if(!exe) throw new Error('Set CHROME to a Chromium executable');
 const b=await chromium.launch({executablePath:exe,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 let bad=0;
 const p=await b.newPage({viewport:{width:320,height:160},hasTouch:true,isMobile:true});
 p.on('pageerror',e=>{bad++;console.log('FAIL page error · '+e.message)});
 await p.addInitScript(()=>{window.requestAnimationFrame=()=>0;Element.prototype.setPointerCapture=()=>0});
 await p.goto(process.env.URL||'http://localhost:8765/?test&look=painted',{timeout:90000});
 await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista,{},{timeout:60000});
 const rows=await p.evaluate(async want=>{
  const P=Play;let ct=2e4,notes=[];
  P.fade=m=>m();$('tip').hidden=true;
  const F=n=>{for(let i=0;i<n;i++){ct+=33.4;step(1/30,ct);P.tick(1/30,ct)}};
  const site=()=>{const b=P.isle('Test Island'),s=b.sites.find(s=>s.kind==='castle');return{x:b.x+s.x,z:b.y+s.z}};
  const set=(id)=>{P.testing.take(id);P.foes=[];P.shots=[];P.safe=0;P.save.hp=P.hearts();P.air?.stop?.();P.put(site().x,site().z+24);yaw=0;pitch=.25;dir=-Math.PI/2;held.clear();F(40);P.cutlassBalance=100;P.near=null;P.safe=0};
  const foe=()=>P.spawn('duelist',P.me().x,P.me().z-9,{hp:60,t:30,state:'rest',born:1});
  const press=(which,sec)=>{const e=$(which?'copper-action-'+(which+1):'copper-action');if(!e||e.hidden)return false;const real=performance.now.bind(performance);let t=5000;performance.now=()=>t;const ev=k=>{const v=new PointerEvent(k,{bubbles:true,cancelable:true,pointerId:5});Object.defineProperty(v,'timeStamp',{value:t});e.dispatchEvent(v)};ev('pointerdown');for(let i=0;i<Math.max(1,Math.round(sec*30));i++){t+=33.4;F(1)}t=5000+sec*1000;ev('pointerup');performance.now=real;return true};
  const snap=(f)=>({x:P.me().x,z:P.me().z,hp:f?.hp??0,balance:P.cutlassBalance,safe:P.safe,air:P.air?.on?P.air.h:0,dodge:!!P.dodge,cut:!!P.cutlassActive?.(),shots:P.shots?.length??0,notes:notes.length,form:[P.crownback?.form,P.cloudkeel?.form,P.highreach?.giant,!!P.lanternstag?.form,P.strayPlug?.()?.form?.(),P.strayMore?.()?.half?.on].join('|')});
  const oldNote=P.ui.note;P.ui.note=(...a)=>{notes.push(a[0]);return oldNote(...a)};
  const ids=want?want.split(','):Object.keys(P.strayKinds||{});
  const contexts={
   ground:()=>{},
   cut:()=>{P.cutlassPress();F(1)},
   roll:()=>{P.requestMotion('roll');F(1)},
   jump:()=>{P.requestMotion('jump');F(1)},
   flight:()=>{P.air.go({a:yaw,speed:24,lift:12,time:.2,hold:18});F(3)}
  };
  const out=[];
  for(const id of ids)for(const [context,start] of Object.entries(contexts))for(const which of [0,1,2])for(const sec of [.06,.7]){
   set(id);const e=$('copper-action'+(which?'-'+(which+1):''));if(!e||e.hidden){out.push({id,context,which,sec,skip:'hidden'});continue}
   const f=foe();start();const before=snap(f),ok=press(which,sec);F(45);const after=snap(f);
   const changed=Math.abs(after.x-before.x)+Math.abs(after.z-before.z)>0.15||after.hp<before.hp||after.balance!==before.balance||after.safe>before.safe+.05||after.air!==before.air||after.dodge!==before.dodge||after.cut!==before.cut||after.shots>before.shots||after.notes>before.notes||after.form!==before.form;
   out.push({id,context,which,gesture:sec>.4?'hold':'tap',ok,changed,before,after});
  }
  return out
 },process.env.IDS||'');
 for(const r of rows){
  if(r.skip){console.log('skip '+r.id+' · '+r.context+' · button '+(r.which+1)+' hidden');continue}
  const label=r.id+' · '+r.context+' · '+(r.which+1)+' · '+r.gesture;
  if(!r.ok||!r.changed){bad++;console.log('FAIL '+label+' · '+JSON.stringify(r.after))}else console.log('ok   '+label+' · '+JSON.stringify(r.after));
 }
 const tested=rows.filter(r=>!r.skip).length, skipped=rows.filter(r=>r.skip).length;
 console.log('tested '+tested+' visible presses; skipped '+skipped+' unavailable buttons; '+(bad?'lost/failed '+bad:'no visible press lost'));
 await b.close();process.exit(bad?1:0)
})().catch(e=>{console.log('FAIL '+e.message.split('\\n').slice(0,4).join(' '));process.exit(1)});
