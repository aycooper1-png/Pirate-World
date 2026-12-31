// Plays a story from its opening like a person, with the game's own picture loop on a sped-up clock.
// STORY=pirate|marine|adventure TURNS=900 OUT=/tmp/rs CHROME=... node player-bot.cjs (next/ served at localhost:8765)
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const D=process.env.STORY||'pirate',OUT=process.env.OUT,TURNS=+process.env.TURNS||900,MAX=+process.env.MAX||480;const t00=Date.now();
const p=await b.newPage({viewport:{width:844,height:390},hasTouch:true,isMobile:true});p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>m.type()==='error'&&!/favicon|404/.test(m.text())&&console.log('CONSOLE',m.text().slice(0,200)));
await p.addInitScript(()=>{const st=setTimeout.bind(window),real=performance.now.bind(performance),d0=Date.now();let now=real(),id=1e6,timers=new Map(),frames=[];window.__draw=true;
 performance.now=()=>now;Date.now=()=>d0+now;
 window.setTimeout=(f,t=0,...a)=>{timers.set(++id,{at:now+Math.max(0,+t||0),f,a});return id};window.setInterval=(f,t=0,...a)=>{timers.set(++id,{at:now+Math.max(4,+t||0),f,a,every:Math.max(4,+t||0)});return id};
 window.clearTimeout=window.clearInterval=i=>timers.delete(i);window.requestAnimationFrame=f=>{frames.push([++id,f]);return id};window.cancelAnimationFrame=i=>{frames=frames.filter(f=>f[0]!==i)};
 const tick=ms=>{now+=ms;for(const [i,t] of [...timers].sort((a,b)=>a[1].at-b[1].at))if(t.at<=now&&timers.has(i)){if(t.every)t.at=now+t.every;else timers.delete(i);typeof t.f==='function'&&t.f(...t.a)}const q=frames;frames=[];for(const [,f] of q)f(now)};
 window.__go=n=>{for(let i=0;i<n;i++)tick(33.4)};window.__auto=true;(function pump(){if(window.__auto)tick(33.4);st(pump,16)})();
 for(const C of [window.WebGL2RenderingContext,window.WebGLRenderingContext])if(C)for(const k of ['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced']){const o=C.prototype[k];if(o)C.prototype[k]=function(...a){if(window.__draw)return o.apply(this,a)}}});
await p.goto((process.env.PW_URL||'http://localhost:8765/')+'title.html',{timeout:90000});await p.evaluate(()=>localStorage.setItem('pirate-next.look','painted'));await p.waitForTimeout(800);await p.evaluate(D=>document.querySelector(`[data-voyage=${D}]`).click(),D);await p.waitForTimeout(2500);await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista,{},{timeout:90000,polling:200});
await p.evaluate(()=>{window.__auto=false;window.__draw=false;window.vis=e=>e&&e.getClientRects().length>0&&getComputedStyle(e).visibility!=='hidden'&&e.getBoundingClientRect().width>8;
 // the way round walls: a flood from the captain over open ground, back from the cell closest to the goal
 window.way=(gx,gz)=>{const a=way1(gx,gz,Play.cave?2:3,Play.cave?120:70);if(Play.cave||a.left<6||a.line.length>12)return a;const b=way1(gx,gz,8,150);return b.line.length?b:a};
 window.way1=(gx,gz,S,R)=>{const cave=Play.cave,b=cave?null:islandAt(player.x,player.y),X=Play.me().x,Z=Play.me().z,no=(x,z)=>cave?cave.solid(x,z):islandAt(x,z)!==b||vista.blocked(x,z),from=new Map([['0,0',null]]),q=[[0,0]];let best=null,bd=1e9;
  for(let h=0;h<q.length&&h<90000;h++){const [i,j]=q[h],d=Math.hypot(X+i*S-gx,Z+j*S-gz);if(d<bd){bd=d;best=i+','+j;if(d<S+1)break}
   for(const [u,w] of [[1,0],[-1,0],[0,1],[0,-1]]){const I=i+u,J=j+w,k=I+','+J;if(from.has(k)||Math.abs(I)>R||Math.abs(J)>R)continue;const x=X+I*S,z=Z+J*S;if(no(x,z)||[.33,.67].some(f=>no(x-u*S*f,z-w*S*f)))continue;from.set(k,i+','+j);q.push([I,J])}}
  const line=[];for(let k=best;k&&k!=='0,0';k=from.get(k))line.push(k.split(',').map(Number));line.reverse();return {left:bd,line:line.map(([i,j])=>[X+i*S,Z+j*S])}};
 window.walkTo=(gx,gz,brave)=>{const P=Play,w=way(gx,gz);if(!w.line.length)return false;
  for(let i=Math.min(1,w.line.length-1);i<w.line.length&&i<26;i++){const [x,z]=w.line[i];for(let n=0;n<14;n++){const q=P.me();if(Math.hypot(x-q.x,z-q.z)<(P.cave?1.4:2.5)||P.busy()||!brave&&P.foes.some(f=>f.hp>0&&Math.hypot(f.x-q.x,f.z-q.z)<30))break;yaw=Math.atan2(x-q.x,-(z-q.z));priorInput=null;held.add('w');__go(P.cave?1:2)}if(P.busy())break}
  held.clear();return true};
 window.boxes=()=>[...document.querySelectorAll('dialog[open],#talk,#say,.say,.talk,[role=dialog]')].filter(vis);
 window.state=()=>{const B=boxes(),s=Play.save;return {box:B.map(e=>e.id+'|'+e.innerText.replace(/\s+/g,' ').slice(0,150)),buttons:B.flatMap(e=>[...e.querySelectorAll('button')].filter(vis).map(q=>q.innerText.trim().slice(0,60))).slice(0,6),goal:Play.goal&&Play.goal.text,count:Play.goal&&Play.goal.count,near:Play.near&&Play.near.label,note:(document.querySelector('#note.on,#note.show,#note')||{}).innerText?.slice(0,120),aboard:!!Play.ship?.aboard,isle:islandAt(player.x,player.y)?.name,foes:Play.foes.filter(f=>f.hp>0).length,hp:Play.ship?.aboard?'hull '+s.hull:s.hp,ch:s.chapter,arc:s.arc&&[s.arc.ch,s.arc.i],coins:s.coins,dist:Play.goal&&Number.isFinite(Play.goal.x)?Math.round(Play.far(Play.goal.x,Play.goal.y??Play.goal.z)):null}}});
let t=0,shots=0,key='',same=0,last='';const shot=async()=>{if(!OUT||shots>=60)return;await p.evaluate(()=>{window.__draw=true;__go(1);window.__draw=false});await p.screenshot({path:`${OUT}/pb-${D}-${String(shots++).padStart(2,'0')}.png`,scale:'css'})};
for(let turn=0;turn<TURNS&&Date.now()-t00<MAX*1000;turn++){const s=await p.evaluate(()=>state());const k=JSON.stringify([s.box,s.goal,s.count,s.isle,s.aboard]);
 if(k!==key){key=k;same=0;const g=JSON.stringify([s.goal,/ s ·/.test(s.count||'')?String(s.count).split('·')[1]:s.count,s.isle,s.aboard,s.foes]);if(g!==last){console.log(Math.round(t)+'s',JSON.stringify({...s,box:undefined,buttons:undefined}));last=g;await shot()}if(s.box.length)console.log('   ',Math.round(t)+'s',s.box[s.box.length-1],s.buttons.length?JSON.stringify(s.buttons):'')}else same++;
 if(s.dist!=null){if(s.dist<(global.bestD??1e9)*.93||s.goal!==global.dg){global.bestD=s.dist;global.dg=s.goal;same=Math.min(same,4)}}
 if(s.box.length){t+=await p.evaluate(n=>{const box=boxes().pop();const i=box.querySelector('input:not([type=range])');if(i&&!i.value){i.value='Rook';i.dispatchEvent(new Event('input',{bubbles:true}))}__go(14);const q=[...box.querySelectorAll('button')].filter(e=>vis(e)&&!e.disabled);const go=n>6?q[n%q.length]||box:q.find(e=>/set out|begin|go|yes|next|continue|sail|join/i.test(e.innerText))||q[0]||box;for(const v of ['pointerdown','pointerup'])go.dispatchEvent(new PointerEvent(v,{bubbles:true,cancelable:true,pointerId:3}));go.click();__go(6);return .7},same);continue}
 // look at the arrow, walk or steer there, hit what attacks, press the one button that is offered
 t+=await p.evaluate(same=>{const P=Play,g=P.goal,m=P.me();const f=P.foes.filter(f=>f.hp>0&&!f.ally).map(f=>[Math.hypot(f.x-m.x,f.z-m.z),f]).sort((a,b)=>a[0]-b[0])[0];held.clear();priorInput=null;
  if(P.busy()){held.clear();__go(10);return .33}
  const S=P.ship,dest=g&&Number.isFinite(g.x)?islandAt(g.x,g.y??g.z):null,here=()=>Array.from({length:12},(_,i)=>islandAt(player.x+Math.cos(i*.524)*160,player.y+Math.sin(i*.524)*160)),away=!(dest&&(islandAt(player.x,player.y)===dest||here().includes(dest)))&&!!g&&/^(Next:|An island nobody|Steer for)/.test(g.text);
  if(S?.trip){held.add('w');__go(20);held.clear();return .7}
  if(S?.aboard&&S.deck){// on deck: go and take the wheel, or leave when this is the island
   const here=islandAt(S.gangway?.x??0,S.gangway?.y??0);if(P.near&&/Take the wheel/.test(P.near.label)&&away){P.act();__go(20);return .7}
   if(P.near&&/Go ashore/.test(P.near.label)&&!away){P.act();__go(30);return 1}
   const L=globalThis.pirateDeckLayout,D=S.deck,to=away?L.WHEEL:L.PLANK||L.GANGWAY,near=to?Math.hypot((D.x??D.u)-(to.x??to.u),(D.z??D.v)-(to.z??to.v)):9;if(!(near<(window.wasNear??1e9)-.02))window.deckYaw=Math.random()*6.28;window.wasNear=near;yaw=window.deckYaw??=1;priorInput=null;held.add('w');__go(5);held.clear();return .2}
  if(S?.aboard&&g&&Number.isFinite(g.x)&&P.helm){
   if(P.near&&/Drop anchor|Go ashore|Climb aboard/.test(P.near.label)&&dest&&here().includes(dest)){P.act();__go(40);return 1.3}
   if(same%4===0)yaw+=P.turn(yaw,S.course+Math.PI/2)*.5;
   let want=Math.atan2((g.y??g.z)-player.y,g.x-player.x);const free=a=>[120,260,420].every(r=>{const i=islandAt(player.x+Math.cos(a)*r,player.y+Math.sin(a)*r);return !i||i===dest});
   if(!g.sea&&P.far(g.x,g.y??g.z)>450)for(let k=0;k<14;k++){const a=want+(k%2?1:-1)*Math.ceil(k/2)*.3;if(free(a)){want=a;break}}
   let d=want-S.course;d=Math.atan2(Math.sin(d),Math.cos(d));P.helm.setSail?.(P.far(g.x,g.y??g.z)<300&&!g.sea?1:2);if(Math.abs(d)>.12)held.add(d>0?'d':'a');__go(Math.abs(d)>.6?14:7);held.clear();return .35}
  if(!S?.aboard&&away&&S?.gangway){if(P.near?.label==='Board ship'){P.act();__go(40);return 1.3}yaw=Math.atan2(S.gangway.x-player.x,-(S.gangway.y-player.y))+(same%9>5?(same%2?1:-1)*1.1:0);const d=P.far(S.gangway.x,S.gangway.y);held.add('w');__go(d<12?6:d<40?20:60);held.clear();return 1}
  const B=P.tale.current?.step?.beam;if((/Turn to look/.test(g?.count||'')||/^Watching/.test(g?.count||''))&&(!B||P.far(B.x,B.z)<15)){yaw=Math.atan2(g.x-m.x,-((g.y??g.z)-m.z));priorInput=null;__go(12);return .4}
  // a tune: go to the bell that is next and ring it once
  const tune=P.tale.current?.step;if(tune&&(/Song/.test(g?.count||'')||P.tale.current?.def?.do==='order')&&tune.bot){const q=tune.bot();if(P.near&&P.far(q.x,q.z)<5){P.act();__go(14);return .5}if(P.far(q.x,q.z)>(P.cave?3:4)){if(!walkTo(q.x,q.z)){priorInput=null;yaw=Math.atan2(q.x-m.x,-(q.z-m.z));held.add('w');__go(4)}}else __go(6);held.clear();return .4}
  window.did||={};const lab=P.near&&P.near.label+'|'+(g?.text||'')+(g?.count||'');if(P.near&&!/Shipyard|Main menu/.test(P.near.label)&&(did[lab]||0)<3&&!(f&&f[0]<14)){did[lab]=(did[lab]||0)+1;(window.acts||=[]).push(Math.round(P.time)+' '+P.near.label);P.act();__go(15);return .5}
  if(f&&f[0]<40&&same>8&&same%8<4&&g&&Number.isFinite(g.x)&&walkTo(g.x,g.y??g.z,1))return 2;
  if(f&&f[0]<40){yaw=Math.atan2(f[1].x-m.x,-(f[1].z-m.z));if(f[0]>5)held.add('w');__go(8);held.clear();P.cutlassPress?.();__go(2);P.cutlassRelease?.();__go(12);return .7}
  if(g&&Number.isFinite(g.x)&&same>3&&P.far(g.x,g.y??g.z)>4&&(!S?.aboard||P.cave)&&walkTo(g.x,g.y??g.z))return 3;
  if(g&&Number.isFinite(g.x)){yaw=Math.atan2(g.x-m.x,-((g.y??g.z)-m.z))+(same%9>5?(same%2?1:-1)*1.1:0);held.add('w')}else{yaw+=.5;held.add('w')}const far=g&&Number.isFinite(g.x)?P.far(g.x,g.y??g.z):99;const n=far<8?8:far<30?20:60;__go(n);held.clear();return n/30},same);
 if(same===40||same===100){console.log('   … nothing new for a while',t|0,JSON.stringify(await p.evaluate(()=>{const g=Play.goal||{};return {acts:(window.acts||[]).slice(-8),at:[player.x|0,player.y|0],goal:[g.text,g.x|0,(g.y??g.z)|0],course:Play.ship?.course,sail:Play.helm?.sail,helm:Play.helm?.on,deck:!!Play.ship?.deck,cave:!!Play.cave,busy:Play.busy?.()&&[Play.talking,!!Play.fading,String(Play.panel).slice(0,60),[...document.querySelectorAll('body *')].filter(e=>vis(e)&&getComputedStyle(e).position==='fixed').map(e=>e.id||e.className).slice(0,12)]}})));await shot()}
 if(same>200)break}
console.log('END',Math.round(t)+'s game, '+Math.round((Date.now()-t00)/1000)+'s real');await b.close()})().catch(e=>{console.log('FAIL',e.message.slice(0,500));process.exit(1)});
