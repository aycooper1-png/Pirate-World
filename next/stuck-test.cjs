// 109 · Can he always walk away? Beside walls, stalls and stairs in real towns: eight ways to push the stick, a third of a second each. Whoever gets nowhere in any of them pushes on for a second and must then be free (gaps inside walls count too: a dash can end there). Also counts pushes that get nowhere though the way ahead is clear.
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});let bad=0;
const tall=process.env.LAYOUT==='portrait',look=process.env.LOOK||'painted';const p=await b.newPage({viewport:tall?{width:390,height:844}:{width:844,height:390},hasTouch:true,isMobile:true});p.on('pageerror',e=>{bad++;console.log('FAIL page error',e.message)});await p.addInitScript(()=>{window.requestAnimationFrame=()=>0});await p.goto('http://localhost:8765/?test&look='+look,{waitUntil:'commit',timeout:90000});await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista,{},{timeout:120000,polling:50});
await p.evaluate(()=>{const P=Play;window.ct=2e4;P.fade=m=>m();$('tip').hidden=true;window.F=(n,see)=>{for(let i=0;i<n;i++){ct+=16.7;step(1/60,ct);P.tick(1/60,ct)}if(see)vista(ct,islandAt(player.x,player.y),yaw,pitch,false)}});
const names=(process.env.ISLES||await p.evaluate(()=>worlds.filter(w=>w.sites?.some(s=>['center','town','port','market'].includes(s.kind))).slice(0,9).map(w=>w.name).concat('Ravenport').join())).split(','),power=process.env.POWER||null;let spots=0,push=0,dead=0;
for(const name of new Set(names)){const r=await p.evaluate(async([name,power])=>{const P=Play,w=P.isle(name);if(!w)return null;const o={spots:0,push:0,dead:0,boxed:0,stuck:[],at:[]};P.giveStray(power);P.ashore(w);F(3,1);const rnd=P.seed('stuck'+name),clear=(x,z)=>islandAt(x,z)===w&&!vista.blocked(x,z)&&!P.bulwark?.walkBlock(x,z,.9)&&(P.strayFootClear?.(x,z)??true),resetMove=()=>{held.clear();priorInput=null;P.cutlassCancel?.();P.rollCancel?.();P.clearMotionRequest?.();P.push.x=P.push.z=0;jumpTime=0;P.air?.stop();P.foes=[];P.shots=[];};
 const diag=(x,z,k)=>({x:+(x-w.x).toFixed(2),z:+(z-w.y).toFixed(2),heading:k,pace:P.pace?.(true,1),wall:!!vista.blocked(x,z),slab:!!P.bulwark?.walkBlock(x,z,.9),pieces:[...(P.bulwark?.live.keys()||[])],guard:!!P.cutlassGuard?.(),vault:!!P.vault,action:!!P.strayBusy?.(),jump:jumpTime,wait:P.wait});
 for(const s of (w.sites||[]).slice(0,6)){P.foes=[];P.put(w.x+s.x,w.y+s.z);F(2,1);await new Promise(r=>setTimeout(r,60));F(1,1);let n=0;
  for(let i=0;i<1500&&n<22;i++){const x=w.x+s.x+(rnd()-.5)*150,z=w.y+s.z+(rnd()-.5)*150;if(islandAt(x,z)!==w||vista.blocked(x,z))continue;let near=0;for(let a=0;a<8;a++)if(vista.blocked(x+Math.cos(a*.785)*1.2,z+Math.sin(a*.785)*1.2))near++;if(near<3)continue;n++;o.spots++;let out=0;
   for(let k=0;k<8;k++){resetMove();P.put(x,z);yaw=k*.785;const q=P.me();if(Math.hypot(q.x-x,q.z-z)>2)break;held.clear();priorInput=null;held.add('w');F(20);held.clear();const m=P.me(),d=Math.hypot(m.x-q.x,m.z-q.z);o.push++;if(d>.6)out++;else{let wayClear=true;for(let j=1;j<=30;j++)if(!clear(q.x+Math.sin(yaw)*j*.1,q.z-Math.cos(yaw)*j*.1)){wayClear=false;break}if(wayClear){o.dead++;if(o.at.length<3)o.at.push({site:s.kind,...diag(q.x,q.z,k)})}}}
   if(!out){resetMove();P.put(x,z);yaw=0;priorInput=null;held.add('w');F(80);held.clear();P.foes=[];const free=!P.boxedIn?.()&&P.far(x,z)>.2;o.boxed++;if(!free&&o.stuck.length<5)o.stuck.push({site:s.kind,...diag(x,z,0)})}}}
 // The reported Ravenport Bulwarkhand case may involve live Slipwall rather
 // than only the static city. Find legal positions, cast using the actual hold button,
 // then try to walk away while the wall exists and again after its actual expiry.
 if(power==='bulwarkhand'&&name==='Ravenport'){
  o.dynamic={accepted:0,refused:0,stuck:[],expired:0};
  const e=$('copper-action');if(!e)throw Error('No Bulwarkhand button');
  // Synthetic dispatch has no browser-active pointer; stub capture only on this button during the fixture. Native capture is tested separately.
  const cast=()=>{const capture=e.setPointerCapture,release=e.releasePointerCapture;e.setPointerCapture=()=>{};e.releasePointerCapture=()=>{};const real=performance.now.bind(performance),start=ct;let t=start;performance.now=()=>t;const ev=k=>{const v=new PointerEvent(k,{bubbles:true,cancelable:true,pointerId:13});Object.defineProperty(v,'timeStamp',{value:t});e.dispatchEvent(v)};
   try{if(e.hidden)return;ev('pointerdown');for(let i=0;i<42;i++){t+=16.7;F(1)}t=start+700;ev('pointerup')}finally{performance.now=real;e.setPointerCapture=capture;e.releasePointerCapture=release}};
  const found=[];for(const s of (w.sites||[]).slice(0,8)){
   P.put(w.x+s.x,w.y+s.z);F(2,1);
   for(let i=0;i<250&&found.length<28;i++){
    const x=w.x+s.x+(rnd()-.5)*110,z=w.y+s.z+(rnd()-.5)*110;
    if(!clear(x,z)||!found.every(q=>Math.hypot(q.x-x,q.z-z)>5))continue;
    let near=0;for(let a=0;a<8;a++)if(!clear(x+Math.cos(a*.785)*5,z+Math.sin(a*.785)*5))near++;
    if(near)found.push({x,z,site:s.kind});
   }
  }
  for(const q of found){
   resetMove();P.bulwark.reset();P.put(q.x,q.z);F(2,1);if(!clear(q.x,q.z))continue;
   yaw=rnd()*Math.PI*2;P.cutlassBalance=100;cast();F(75);
   const wall=P.bulwark.live.get('wall');if(!wall){o.dynamic.refused++;continue}o.dynamic.accepted++;
   const start=P.me();let moved=0;
   for(let k=0;k<8;k++){
    resetMove();P.put(start.x,start.z);yaw=k*Math.PI/4;held.add('w');F(20);held.clear();moved=Math.max(moved,P.far(start.x,start.z))
   }
   if(moved<.6)o.dynamic.stuck.push({when:'live',site:q.site,...diag(start.x,start.z,0),serial:wall.serial});
   resetMove();P.put(start.x,start.z);F(900);if(P.bulwark.live.has('wall'))o.dynamic.stuck.push({when:'expired but remains',...diag(start.x,start.z,0)});
   else o.dynamic.expired++;
   moved=0;for(let k=0;k<8;k++){resetMove();P.put(start.x,start.z);yaw=k*Math.PI/4;held.add('w');F(20);held.clear();moved=Math.max(moved,P.far(start.x,start.z))}
   if(moved<.6)o.dynamic.stuck.push({when:'after-expiry',site:q.site,...diag(start.x,start.z,0)});
  }
 }
 return o},[name,power]);if(!r)continue;spots+=r.spots;push+=r.push;dead+=r.dead;console.log((r.stuck.length||r.dead?'FAIL ':'ok   ')+name+' · '+r.spots+' tight places, '+r.push+' pushes, '+r.dead+' that got nowhere with a clear way ahead '+JSON.stringify(r.at)+', '+r.boxed+' gaps, still stuck: '+JSON.stringify(r.stuck));if(r.dynamic){console.log('Ravenport actual Slipwall '+JSON.stringify(r.dynamic));if(!r.dynamic.accepted||r.dynamic.stuck.length)bad++}if(r.stuck.length||r.dead)bad++}
console.log(spots+' places');await b.close();console.log(bad?bad+' to do':'He can always walk away');process.exit(bad?1:0)})().catch(e=>{console.log('FAIL',e.message.split('\n').slice(0,4).join(' '));process.exit(1)});
