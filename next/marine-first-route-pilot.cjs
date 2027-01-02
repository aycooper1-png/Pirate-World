// Fresh Marine chapter-one touch-only pilot. Uses synthetic clock, read-only navigation and bell presentation data; no gameplay state writes.
const {chromium}=require('playwright'),assert=require('node:assert/strict');

const URL=(process.env.PW_URL||'http://127.0.0.1:8765/').replace(/\/?$/, '/');
const radians=x=>Math.atan2(Math.sin(x),Math.cos(x));
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME||'/tmp/chromium',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{
 const portrait=process.env.PORTRAIT==='1',p=await b.newPage({viewport:portrait?{width:390,height:844}:{width:844,height:390},hasTouch:true,isMobile:true}),cd=await p.context().newCDPSession(p);
 let errors=[];p.on('pageerror',e=>{errors.push(e.message);console.log('ERROR',e.message)});p.on('console',m=>{if(m.type()==='error'&&!/favicon|404/.test(m.text()))console.log('CONSOLE',m.text().slice(0,150))});
 // Drive only the normal frame/timer clock, no state writes or game control APIs.
 await p.addInitScript(()=>{const real=performance.now.bind(performance),st=setTimeout.bind(window),d0=Date.now();let now=real(),id=1e6,timers=new Map(),frames=[];
  performance.now=()=>now;Date.now=()=>d0+now;window.setTimeout=(f,t=0,...a)=>{timers.set(++id,{at:now+Math.max(0,+t||0),f,a});return id};window.setInterval=(f,t=0,...a)=>{timers.set(++id,{at:now+Math.max(4,+t||0),f,a,every:Math.max(4,+t||0)});return id};window.clearTimeout=window.clearInterval=i=>timers.delete(i);window.requestAnimationFrame=f=>{frames.push([++id,f]);return id};window.cancelAnimationFrame=i=>{frames=frames.filter(f=>f[0]!==i)};
  const tick=ms=>{now+=ms;for(const [i,t] of [...timers].sort((a,b)=>a[1].at-b[1].at))if(t.at<=now&&timers.has(i)){if(t.every)t.at=now+t.every;else timers.delete(i);typeof t.f==='function'&&t.f(...t.a)}const q=frames;frames=[];for(const [,f] of q)f(now)};
  window.__go=n=>{for(let i=0;i<n;i++)tick(33.4)};window.__auto=true;(function pump(){if(window.__auto)tick(33.4);st(pump,16)})();window.__draw=false;
  for(const C of [window.WebGL2RenderingContext,window.WebGLRenderingContext])if(C)for(const k of ['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced','drawRangeElements']){const o=C.prototype[k];if(o)C.prototype[k]=function(...a){if(window.__draw)return o.apply(this,a)}}
 });
 const go=n=>p.evaluate(n=>__go(n),n),tap=async sel=>{const l=p.locator(sel).first();if(!await l.isVisible())return false;const r=await l.boundingBox();if(!r)return false;await p.touchscreen.tap(r.x+r.width/2,r.y+r.height/2);return true},point=async sel=>{const r=await p.locator(sel).boundingBox();assert(r,sel);return {x:r.x+r.width/2,y:r.y+r.height/2}},touch=(type,points)=>cd.send('Input.dispatchTouchEvent',{type,touchPoints:points}),delta=(c,x,y)=>({x:c.x+(portrait?-y:x),y:c.y+(portrait?x:y),id:1});
 const drag=async(sel,x,y,n)=>{const c=await point(sel);await touch('touchStart',[{...c,id:1}]);await touch('touchMove',[delta(c,x,y)]);await go(n);await touch('touchEnd',[]);await go(1)};
 await p.goto(URL+'title.html?look='+(portrait?'real':'painted'),{timeout:90000});await p.locator('[data-voyage=marine]').tap();await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&typeof vista!=='undefined'&&vista,{},{timeout:90000,polling:100});await p.evaluate(()=>{__auto=false});await go(12);
 // Leaving the fitting room via its actual visible controls. Default appearance and name.
 const read=()=>p.evaluate(()=>({s:Math.round(Play.time*100)/100,name:Play.save.name,arc:[Play.save.arc?.ch,Play.save.arc?.i],ship:!!Play.ship.aboard,deck:Play.ship.deck?{x:Play.ship.deck.x,z:Play.ship.deck.z,level:Play.ship.deck.level}:null,gw:Play.ship.gangway,trip:!!Play.ship.trip,moor:!!Play.ship.moor,moorLand:Play.ship.gangway?Play.footAt(Play.ship.gangway.x,Play.ship.gangway.y)?.name:null,shipPos:[Play.ship.x,Play.ship.y],helm:!!Play.helmTouch?.active(),hull:Play.save.hull,sea:Play.goal?.sea,story:Play.story.pointer(),step:Play.tale.current?.def?.do,near:!$('act').hidden?$('act').textContent:'',talk:Play.talking,msg:!$('say').hidden?$('say').querySelector('p').textContent:'',choices:[...$('choices').querySelectorAll('button')].map(e=>e.innerText),tailor:$('tailor')?.open,goal:!$('aim').hidden?$('aim').innerText:'',angle:parseFloat($('aim').querySelector('svg').style.transform.replace('rotate(',''))||0,target:Play.goal?.x!=null?[Play.goal.x,Play.goal.z]:null,dist:Play.goal?.x!=null?Math.round(Play.far(Play.goal.x,Play.goal.z)):null,land:Play.land()?.name,coords:[player.x,player.y],yaw,burn:!!Play.burning?.on,t:Math.round((Play.burning?.t||0)*10)/10,finds:Play.burning?.got?.size??0,course:Play.ship.course,rate:Play.helmTouch?.rudder,hp:Play.save.hp,coins:Play.save.coins,note:$('note').classList.contains('on')?$('note').textContent:'',busy:Play.busy()}));
 let s=await read();console.log('START',JSON.stringify(s));if(s.tailor){assert(await tap('#tailor .save'));await go(20)}
 let last='',stuck=0,best=Infinity,since=0,prior='',waypoints=[],count='',target=null,lastProgress=0,lastWaypointDistance=Infinity,bellSequence=[],bellRound='',bellIndex=0,bellGlow=-1,bellReady=false,bellArmed=false,seenSteps=new Set();
 for(let turn=0;turn<(+process.env.TURNS||1900);turn++){
 s=await read();const key=[s.goal,s.msg,s.near,s.land,s.deck,s.finds].join('|');if(key!==last||turn%15===0){console.log('STEP',turn,JSON.stringify(s));last=key}
 const stage=s.arc.join(':');seenSteps.add(stage);if(s.s>2000||(Number.isInteger(s.arc[0])&&s.arc[0]>=1))break;
 if(s.talk){await go(9);if(s.choices.length)await tap('#choices button:not([disabled])');else await tap('#say p');await go(8);continue}
 if(s.tailor){await tap('#tailor .save');await go(9);continue}
 if(s.busy){await go(18);continue}
 const race=s.arc[0]===0&&s.arc[1]===2,repeat=s.arc[0]===0&&s.arc[1]===3,assisted=true,chapter2=true;
 if(repeat){
  const state=await p.evaluate(()=>{const list=[];Play.tale.current?.step?.draw?.(list);return list.filter(e=>/^song[0-9]+$/.test(e.id)).map(e=>({id:e.id,x:e.x,z:e.z,lit:e.tint==='#ffffff'}))});
  const round=(s.goal.match(/Song [0-9]+ of [0-9]+/)||[''])[0];
  if(round!==bellRound){bellRound=round;bellSequence=[];bellIndex=0;bellGlow=-1;bellReady=false;bellArmed=false;}
  if(!bellReady&&state.length){
    const glow=state.findIndex(x=>x.lit);if(glow<0)bellArmed=true;if(bellArmed&&glow>=0&&glow!==bellGlow){bellSequence.push(glow);console.log('BELL_SIGNAL',round,glow,bellSequence)}bellGlow=glow;
    if(s.note.includes('Your turn')&&bellSequence.length===+round.match(/Song ([0-9]+)/)?.[1]+1&&glow<0){bellReady=true;console.log('BELL_READY',round,bellSequence);}
  }
  if(bellReady){
    const pos=state[bellSequence[bellIndex]];if(!pos){await go(3);continue}
    s.target=[pos.x,pos.z];s.dist=Math.hypot(pos.x-s.coords[0],pos.z-s.coords[1]);s.angle=Math.atan2(pos.x-s.coords[0],-(pos.z-s.coords[1]))-s.yaw;
    const nearest=[...state].sort((a,b)=>Math.hypot(a.x-s.coords[0],a.z-s.coords[1])-Math.hypot(b.x-s.coords[0],b.z-s.coords[1]))[0];
    if(s.dist<7.6&&nearest?.id===pos.id&&s.near==='Ring'){await tap('#act');bellIndex++;await go(5);const after=await read();if(after.note.includes('Not quite')&&after.note!==s.note){bellSequence=[];bellIndex=0;bellGlow=-1;bellReady=false;bellArmed=false;}continue}
  }else if(s.dist!=null&&s.dist<23){await go(3);continue}
 }
 const objective=s.arc.join(':')+'|'+s.target?.map(Math.round).join(',');
 if(objective!==prior){prior=objective;best=Infinity;stuck=0;since=s.s}
 if(s.dist!=null&&s.dist<best-3){best=s.dist;stuck=0;since=s.s}else stuck++;
 if(!race&&!repeat&&s.step!=='fight'&&s.near&&!/Shipyard|Harbour|Main menu/.test(s.near)){await tap('#act');await go(15);continue}
 if(s.arc[0]===0&&s.arc[1]===4&&s.step==='fight'){
  const c=await p.evaluate(()=>{let P=Play,m=P.me(),all=P.foes.filter(f=>!f.hidden&&!f.asleep&&f.hp>0).map(f=>({id:f.id,x:f.x,z:f.z,d:Math.hypot(f.x-m.x,f.z-m.z),hp:f.hp,state:f.state,wind:f.wind,size:f.size,open:f.open||0})).sort((a,b)=>a.d-b.d);return {all,guard:!!P.cutlassGuard(),wait:P.wait,balance:P.cutlassBalance,roll:!!P.dodge,active:!!P.cutlassPose(),visible:!$('hit').hidden}});
  if(turn%4===0)console.log('BRANDT',turn,JSON.stringify(c),s.hp,s.coords);
  if(c.all.length){const f=c.all[0],threat=c.all.find(f=>f.d<13&&(f.state==='wind'||f.state==='dash')&&f.wind>.25);
   if(s.hp<=1&&s.busy){await go(12);continue}
   if(threat&&c.balance>22&&!c.active&&!c.roll){const z=await point('#roll');await touch('touchStart',[{...z,id:1}]);await go(12);await touch('touchEnd',[]);await go(3);continue}
   if(f.d<8.2&&c.visible&&c.wait<=.05&&!c.roll){await tap('#hit');await go(8);continue}
   if(f.d<8.2){await go(7);continue}
   const a=Math.atan2(f.x-s.coords[0],-(f.z-s.coords[1]))-s.yaw,offset=stuck>7?((stuck%7)-3)*.35:0;await drag('#pad',Math.sin(a+offset)*39,-Math.cos(a+offset)*39,Math.max(3,Math.min(11,Math.floor((f.d-5)/1.25))));continue
  }
 }
 if(!s.goal){await go(20);continue}
 if(assisted&&s.target){
  const collected=s.arc.join(':')+'|'+s.goal.split('\n')[0]+'|'+s.target.map(Math.round).join(',')+'|'+bellIndex;
  if(count!==collected){waypoints=[];target=s.target;count=collected;lastProgress=0;lastWaypointDistance=Infinity}
  while(waypoints.length&&Math.hypot(waypoints[0][0]-s.coords[0],waypoints[0][1]-s.coords[1])<2.6){waypoints.shift();lastWaypointDistance=Infinity;lastProgress=0}
  if(waypoints.length){const wd=Math.hypot(waypoints[0][0]-s.coords[0],waypoints[0][1]-s.coords[1]);if(wd<lastWaypointDistance-.2){lastWaypointDistance=wd;lastProgress=0}else lastProgress++;if(lastProgress>11){waypoints=[];lastWaypointDistance=Infinity;lastProgress=0}}
  const route=waypoints.length?{kind:'cached'}:await p.evaluate((target)=>{
   const sx=player.x,sz=player.y,gx=target[0],gz=target[1];
   const dist=Math.hypot(gx-sx,gz-sz),step=4,limit=Math.min(64,Math.ceil(dist/step)+16);
   const free=(x,z)=>vista.free(x,z)&&!Play.wade?.(x,z),memo=new Map();
   const key=(i,j)=>i+','+j,at=(i,j)=>[sx+i*step,sz+j*step];
   const valid=(i,j)=>{const k=key(i,j);if(!memo.has(k))memo.set(k,free(...at(i,j)));return memo.get(k)};
   const line=(x,z,u,v)=>{const n=Math.ceil(Math.hypot(u-x,v-z)/1.5);for(let i=1;i<=n;i++)if(!free(x+(u-x)*i/n,z+(v-z)*i/n))return false;return true};
   const tx=sx+(gx-sx)*Math.max(0,1-6/dist),tz=sz+(gz-sz)*Math.max(0,1-6/dist),angle=(x,z)=>Math.atan2(x-sx,-(z-sz))-yaw;
   if(dist<=8)return {waypoints:[[gx,gz]],kind:'near'};
   if(line(sx,sz,tx,tz))return {waypoints:[[tx,tz]],kind:'direct'};
   const h=(i,j)=>Math.max(0,Math.hypot(sx+i*step-gx,sz+j*step-gz)-8);
   const q=[{i:0,j:0,g:0,f:h(0,0),prev:null}],seen=new Map([[key(0,0),0]]);let end=q[0],n=0,done=false;
   while(q.length&&n++<7000){q.sort((a,b)=>b.f-a.f);const cur=q.pop(),ck=key(cur.i,cur.j);if(cur.g!==seen.get(ck))continue;
    if(h(cur.i,cur.j)<h(end.i,end.j))end=cur;
    if(h(cur.i,cur.j)<.01){end=cur;done=true;break}
    for(const di of [-1,0,1])for(const dj of [-1,0,1]){if(!di&&!dj)continue;const i=cur.i+di,j=cur.j+dj;if(Math.abs(i)>limit||Math.abs(j)>limit||!valid(i,j))continue;
     if(di&&dj&&(!valid(cur.i+di,cur.j)||!valid(cur.i,cur.j+dj)))continue;
     if(!line(...at(cur.i,cur.j),...at(i,j)))continue;
     const cost=cur.g+Math.hypot(di,dj)*step,k=key(i,j);if(cost>=(seen.get(k)??Infinity))continue;seen.set(k,cost);q.push({i,j,g:cost,f:cost+h(i,j),prev:cur})}
   }
   const path=[];for(let cur=end;cur?.prev;cur=cur.prev)path.unshift(at(cur.i,cur.j));
   if(!path.length)return {kind:'none',n,dist,free:free(sx,sz),targetFree:free(gx,gz)};
   let p=path[0];for(const a of path){if(Math.hypot(a[0]-sx,a[1]-sz)>22||!line(sx,sz,...a))break;p=a}
   const simple=[];let prev=[sx,sz],i=0;while(i<path.length){let j=i;for(let k=i+1;k<path.length;k++){if(!line(...prev,...path[k]))break;j=k}simple.push(path[j]);prev=path[j];i=j+1}
   return {waypoints:simple,kind:done?'route':'partial',n,path:path.length};
  },target||s.target);
  if(turn%5===0||route.kind==='none')console.log('ROUTE',turn,JSON.stringify(route),s.dist,s.coords,s.target);
  if(route.kind!=='none'){
   if(route.waypoints)waypoints=route.waypoints;
   const w=waypoints[0],dist=Math.hypot(w[0]-s.coords[0],w[1]-s.coords[1]),a=Math.atan2(w[0]-s.coords[0],-(w[1]-s.coords[1]))-s.yaw;
   const r=dist<7?20:dist<14?30:45,n=dist<7?Math.max(2,Math.min(5,Math.floor(dist/.6))):Math.max(3,Math.min(chapter2?28:10,Math.floor(dist/2)));
   await drag('#pad',Math.sin(a)*r,-Math.cos(a)*r,n);
   if(stuck>150){console.log('ROUTE_STUCK',JSON.stringify(s));break}continue}

  if(stuck>90){console.log('NO_ROUTE',JSON.stringify(s));break}
 }
 const off=stuck>4?((stuck%6)-2.5)*.42:0,a=radians(s.angle+off),r=s.dist!=null&&s.dist<12?25:50,n=s.dist!=null&&s.dist<10?5:s.dist!=null&&s.dist<40?14:45;
 await drag('#pad',Math.sin(a)*r,-Math.cos(a)*r,n);
 if(stuck>65){console.log('STUCK',JSON.stringify(s),'elapsed w/o progress',s.s-since);break}
 }
 s=await read();console.log('END',JSON.stringify(s),'errors',JSON.stringify(errors));
 if(process.env.EXPLORE!=='1'){assert(s.arc[0]>=1,'Marine first day not completed');assert.deepEqual(errors,[]);console.log('PASS',portrait?'Real 390x844':'Painted 844x390',s.arc,[...seenSteps]);}
 // Real single frame for diagnosis only, not a performance benchmark.
 if(process.env.SHOT){await p.evaluate(()=>{__draw=true;__go(1);__draw=false});await p.screenshot({path:process.env.SHOT,timeout:60000})}
 }finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
