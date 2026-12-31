// 109 · Power input matrix: every visible power button, tap and hold, while cutting, rolling, jumping and flying.
// Ground availability defines the test matrix; movement must not silently hide a ground-capable action.
// Mastery use increments are the primary success signal; peak Balance spend and notes are diagnostic.
// Intentional situational refusals are reported separately, not counted as a successful cast.
const {chromium}=require('playwright');
(async()=>{
 const exe=process.env.CHROME;
 if(!exe) throw new Error('Set CHROME to a Chromium executable');
 const b=await chromium.launch({executablePath:exe,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 let bad=0;
 const portrait=process.env.LAYOUT==='portrait';
 const p=await b.newPage({viewport:portrait?{width:390,height:844}:{width:844,height:390},hasTouch:true,isMobile:true});
 p.on('pageerror',e=>{bad++;console.log('FAIL page error · '+e.message)});
 await p.addInitScript(()=>{window.requestAnimationFrame=()=>0;Element.prototype.setPointerCapture=()=>0});
 await p.goto(process.env.URL||'http://localhost:8765/?test&look='+ (process.env.LOOK||'painted'),{waitUntil:"commit",timeout:90000});
 await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista,{},{timeout:120000,polling:50});
 const rows=await p.evaluate(async want=>{
  const P=Play;let ct=2e4,notes=[],observe=()=>{};
  P.fade=m=>m();$('tip').hidden=true;
  const F=n=>{for(let i=0;i<n;i++){ct+=33.4;step(1/30,ct);P.tick(1/30,ct);observe()}};
  const site=()=>{const b=P.isle('Test Island'),s=b.sites.find(s=>s.kind==='castle');return{x:b.x+s.x,z:b.y+s.z}};
  const origin=site(),isle=P.isle('Test Island');P.put(origin.x,origin.z+24);vista.landAt(player);
  let clearing=null;for(let dz=-100;dz<=100&&!clearing;dz+=10)for(let dx=-100;dx<=100&&!clearing;dx+=10){const x=origin.x+dx,z=origin.z+dz;let ok=true;for(let a=0;a<8&&ok;a++)for(let d=0;d<=44;d+=3){const X=x+Math.sin(a*Math.PI/4)*d,Z=z+Math.cos(a*Math.PI/4)*d;if(islandAt(X,Z)!==isle||vista.solid(X,Z,2)||P.wade?.(X,Z)){ok=false;break}}if(ok)clearing={x,z}}
  if(!clearing)throw Error('No broad dry clearing for the input matrix');
  const set=(id)=>{P.cutlassCancel?.();P.rollCancel?.();P.clearMotionRequest?.();jumpTime=0;P.testing.take(id);P.foes=[];P.shots=[];P.safe=0;P.save.hp=P.hearts();P.air?.stop?.();P.put(clearing.x,clearing.z);yaw=0;pitch=.25;dir=-Math.PI/2;held.clear();F(40);P.cutlassBalance=100;P.near=null;notes=[];P.safe=0};
  const foe=()=>P.spawn('duelist',P.me().x,P.me().z-9,{hp:60,t:30,state:'rest',born:1});
  const press=(which,sec)=>{const e=$(which?'copper-action-'+(which+1):'copper-action');if(!e||e.hidden)return false;const real=performance.now.bind(performance);let t=ct;const start=t;performance.now=()=>t;const ev=k=>{const v=new PointerEvent(k,{bubbles:true,cancelable:true,pointerId:5});Object.defineProperty(v,'timeStamp',{value:t});e.dispatchEvent(v)};try{ev('pointerdown');observe();for(let i=0;i<Math.max(1,Math.round(sec*30));i++){t+=33.4;F(1)}t=start+sec*1000;ev('pointerup');observe();return true}finally{performance.now=real}};
  const snap=(f)=>({x:P.me().x,z:P.me().z,hp:f?.hp??0,balance:P.cutlassBalance,safe:P.safe,air:P.air?.on?P.air.h:0,dodge:!!P.dodge,cut:!!P.cutlassActive?.(),shots:P.shots?.length??0,notes:notes.length,form:[P.crownback?.form,P.cloudkeel?.form,P.highreach?.giant,!!P.lanternstag?.form,P.strayPlug?.()?.form?.(),P.strayMore?.()?.half?.on].join('|')});
  const oldNote=P.ui.note;P.ui.note=(...a)=>{notes.push(a[0]);return oldNote(...a)};
  const ids=want?want.split(','):Object.keys(P.strayKinds||{});
  const contexts={
   ground:()=>true,
   cut:()=>{P.cutlassPress();P.cutlassRelease?.();F(1);return !!P.cutlassActive?.()},
   roll:()=>{P.requestMotion('roll');F(1);return !!P.dodge},
   jump:()=>{P.requestMotion('jump');F(1);return jumpTime>0},
   flight:()=>{P.air.go({a:yaw,speed:24,lift:12,time:.2,hold:18});F(3);return !!P.air.on}
  };
  const out=[];
  for(const id of ids)for(const [context,start] of Object.entries(contexts))for(const which of [0,1,2])for(const sec of [.06,.7]){
   set(id);const e=$('copper-action'+(which?'-'+(which+1):''));if(!e||e.hidden){out.push({id,context,which,sec,skip:'hidden'});continue}
   const f=foe(),started=start();
   if(!started){out.push({id,context,which,sec,skip:'context unavailable'});continue}
   const before=snap(f),uses=P.save.stray.uses,entryHidden=e.hidden;let minBalance=P.cutlassBalance,maxUses=uses,firstCast=null;
   observe=()=>{minBalance=Math.min(minBalance,P.cutlassBalance);maxUses=Math.max(maxUses,P.save.stray?.uses||0);if(maxUses>uses&&firstCast===null)firstCast={time:ct,roll:!!P.dodge,jump:jumpTime>0,air:!!P.air?.on}};
   const noteStart=notes.length,ok=press(which,sec);
   F(75);observe=()=>{};const after=snap(f);
   out.push({id,context,which,gesture:sec>.4?'hold':'tap',ok,entryHidden,cast:maxUses>uses,firstCast,peakSpend:before.balance-minBalance,notes:notes.slice(noteStart),before,after});
  }
  return out
 },process.env.IDS||'');
 // These are specific, documented situational rule outcomes, not casts.
 // Do not treat arbitrary text (or a hidden button) as a successful press.
 const expectedRefusal=(r)=>{
  const key=r.id+'|'+r.context+'|'+r.which+'|'+r.gesture;
  const known={
   'lowstar|roll|0|tap':'Aim along a dry street, or tap beside something light.',
   'lowstar|flight|0|hold':'Aim along a dry street, or tap beside something light.',
   'eightwake|roll|0|tap':'Take aim at a foe, a climbable wall or the second mooring.',
   'eightwake|roll|0|hold':'Take aim at a foe, a climbable wall or the second mooring.',
   'bulwarkhand|roll|0|hold':'Leave the approach to the landmark open.',
   'knockseed|roll|0|tap':'Find an open patch of ground and enough Balance.',
   'knockseed|jump|0|tap':'Find an open patch of ground and enough Balance.',
   'knockseed|jump|0|hold':'Find an open patch of ground and enough Balance.',
   'cloudkeel|flight|0|hold':'Land before taking off again.',
   'tackskin|flight|0|hold':'Hold Stick on the ground; tap in the air to reel toward an enemy.',
   'daylace|flight|1|hold':'Aim at a clear patch of ground.'
  };
  return r.ok&&!r.entryHidden&&!r.cast&&r.peakSpend<.01&&known[key]&&r.notes.includes(known[key]);
 };
 let casts=0,refusals=0;
 for(const r of rows){
  if(r.skip){console.log('skip '+r.id+' · '+r.context+' · button '+(r.which+1)+' '+r.skip);if(r.skip!=='hidden')bad++;continue}
  const label=r.id+' · '+r.context+' · '+(r.which+1)+' · '+r.gesture;
  if(r.ok&&!r.entryHidden&&r.cast){casts++;console.log('ok '+label+' · '+JSON.stringify({firstCast:r.firstCast,peakSpend:r.peakSpend}))}
  else if(expectedRefusal(r)){refusals++;console.log('REFUSED '+label+' · '+r.notes.join(' | '))}
  else{bad++;console.log('UNPROVEN '+label+' · '+JSON.stringify({hidden:r.entryHidden,peakSpend:r.peakSpend,notes:r.notes,after:r.after}))}
 }
 const tested=rows.filter(r=>!r.skip).length, skipped=rows.filter(r=>r.skip).length;
 console.log(JSON.stringify({tested,casts,refusals,skipped,unproven:bad}));
 await b.close();process.exit(bad?1:0)
})().catch(e=>{console.log('FAIL '+e.message.split('\\n').slice(0,4).join(' '));process.exit(1)});
