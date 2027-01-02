// Natural chapter-five touch pilot, using an unchanged earned chapter 5:0 or earned 5:1 save. Actual CDP touches; read-only navigation; synthetic time and suppressed draws, not a device benchmark.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
assert(process.env.RESUME_SAVE,'Chapter 5 pilot requires an earned chapter-entry save');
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
 const trim=async v=>{const r=await p.locator('#helm-trim').boundingBox();if(!r)return;const c={x:r.x+r.width/2,y:r.y+r.height/2},h=portrait?r.width:r.height;const k=delta(c,0,(.5-v/2)*Math.max(1,h-54));await p.touchscreen.tap(k.x,k.y);await go(1)};

 if(process.env.RESUME_SAVE){const save=JSON.parse(require('fs').readFileSync(process.env.RESUME_SAVE,'utf8'));await p.addInitScript(save=>{if(!sessionStorage.pwContinuation){sessionStorage.pwContinuation='1';for(const [k,v] of Object.entries(save))localStorage.setItem(k,v)}},save)}
 await p.goto(URL+'title.html?look='+(portrait?'real':'painted'),{timeout:90000});await p.locator('[data-voyage=pirate]').tap();await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&typeof vista!=='undefined'&&vista,{},{timeout:90000,polling:100});await p.evaluate(()=>{__auto=false});await go(12);
 // Leaving the fitting room via its actual visible controls. Default appearance and name.
 const read=()=>p.evaluate(()=>({s:Math.round(Play.time*100)/100,name:Play.save.name,arc:[Play.save.arc?.ch,Play.save.arc?.i],ship:!!Play.ship.aboard,deck:Play.ship.deck?{x:Play.ship.deck.x,z:Play.ship.deck.z,level:Play.ship.deck.level}:null,gw:Play.ship.gangway,trip:!!Play.ship.trip,moor:!!Play.ship.moor,moorLand:Play.ship.gangway?Play.footAt(Play.ship.gangway.x,Play.ship.gangway.y)?.name:null,shipPos:[Play.ship.x,Play.ship.y],helm:!!Play.helmTouch?.active(),hull:Play.save.hull,sea:Play.goal?.sea,story:Play.story.pointer(),step:Play.tale.current?.def?.do,near:!$('act').hidden?$('act').textContent:'',talk:Play.talking,msg:!$('say').hidden?$('say').querySelector('p').textContent:'',choices:[...$('choices').querySelectorAll('button')].map(e=>e.innerText),tailor:$('tailor')?.open,goal:!$('aim').hidden?$('aim').innerText:'',angle:parseFloat($('aim').querySelector('svg').style.transform.replace('rotate(',''))||0,target:Play.goal?.x!=null?[Play.goal.x,Play.goal.z]:null,dist:Play.goal?.x!=null?Math.round(Play.far(Play.goal.x,Play.goal.z)):null,land:Play.land()?.name,coords:[Play.me().x,Play.me().z],cave:!!Play.cave,prey:Play.tale.current?.step?.prey?.()||null,speed:Play.ship.speed,yaw,burn:!!Play.burning?.on,t:Math.round((Play.burning?.t||0)*10)/10,finds:Play.burning?.got?.size??0,course:Play.ship.course,rate:Play.helmTouch?.rudder,hp:Play.save.hp,coins:Play.save.coins,falls:Play.save.falls,storm:Play.sea.storm,note:$('note').classList.contains('on')?$('note').textContent:'',busy:Play.busy()}));
 let s=await read();console.log('START',JSON.stringify(s));assert.equal(s.arc[0],5,'Expected earned Chapter 5 save');assert([0,1].includes(s.arc[1]),'Only earned chapter entry or post-Mim save is valid');if(s.tailor){assert(await tap('#tailor .save'));await go(20)}
 let preyOld=null,laneSide=null;let oldHull=s.hull,oldFalls=s.falls,oldNote='',stormCourse=null;let reached2=false,recorded=new Set(),last='',stuck=0,best=Infinity,since=0,prior='',rescued=null,waypoints=[],count='',target=null,lastProgress=0,lastWaypointDistance=Infinity,bossWatch=null;
 for(let turn=0;turn<(+process.env.TURNS||1900);turn++){
 s=await read();if(s.hull!==oldHull||s.falls!==oldFalls){console.log('HULL_CHANGE',turn,s.s,oldHull,s.hull,oldFalls,s.falls,s.note,s.coords);oldHull=s.hull;oldFalls=s.falls;waypoints=[];count=''}if(s.note&&s.note!==oldNote){console.log('NOTE',turn,s.s,s.note);oldNote=s.note}const key=[s.goal,s.msg,s.near,s.land,s.deck,s.finds].join('|');if(key!==last||turn%15===0){console.log('STEP',turn,JSON.stringify(s));last=key}
 if(process.env.SAVE_PREFIX&&s.arc[0]>=5&&[0,1,2,3,4,5].includes(s.arc[1])&&!recorded.has(s.arc.join(':'))){recorded.add(s.arc.join(':'));const saves=await p.evaluate(()=>Object.fromEntries(Object.entries(localStorage).filter(([k])=>k.startsWith('pirate-next.play'))));require('fs').writeFileSync(process.env.SAVE_PREFIX+'-'+s.arc.join('-')+'.json',JSON.stringify(saves));}if(s.s>3600||s.arc[0]>=6||s.falls>0&&!s.cave&&!s.busy&&s.land==='Sweetwater')break;
 if(s.arc[0]===2&&s.ship&&s.moor&&!s.deck&&!s.trip)console.log('MOORED',s.coords);
 if(s.talk){await go(9);if(s.choices.length)await tap('#choices button:not([disabled])');else await tap('#say p');await go(8);continue}
 if(s.tailor){await tap('#tailor .save');await go(9);continue}
 if(s.busy){await go(18);continue}
 if(s.burn&&s.t>0){const a=radians(s.angle),r=Math.max(-1,Math.min(1,a*1.35));if(Math.abs(r)<.035)await go(12);else await drag('#helm-wheel',48*r,0,12);continue}
 if(!rescued&&!s.burn&&s.arc[0]===1&&s.arc[1]>=2&&s.land){rescued=s;console.log('RESCUE_COMPLETE',JSON.stringify(s));if(process.env.OPENING_ONLY==='1')break}
 if(process.env.POSTERS_ONLY==='1'&&s.arc[0]===1&&s.arc[1]>=7)break;
 // Guide robot from visible goal arrow, using only same touch controls as a player.
 const chapter2=s.arc[0]===5,sink=s.arc[0]===5&&s.arc[1]===1&&!s.cave;if(chapter2&&!reached2){reached2=true;console.log('CHAPTER5_REACHED',JSON.stringify(s));if(process.env.SAVE_DIAGNOSTIC){const saves=await p.evaluate(()=>Object.fromEntries(Object.entries(localStorage).filter(([k])=>k.startsWith('pirate-next.play'))));require('fs').writeFileSync(process.env.SAVE_DIAGNOSTIC,JSON.stringify(saves))}}
 if(chapter2){
   if(!s.cave&&s.trip){const a=s.moor?s.course+Math.PI:s.course,offset=a+Math.PI/2-s.yaw;await drag('#pad',Math.sin(offset)*45,-Math.cos(offset)*45,35);continue}
   if(!s.cave&&s.ship&&s.deck){const depart=!s.moor||s.moorLand!=='Sweetwater'||sink;
    if(depart&&s.near==='Take the wheel'){await tap('#act');await go(10);continue}
    const z=depart?-6.15:-8.4,dx=-s.deck.x,dz=z-s.deck.z,c=Math.cos(Math.PI/2-s.course),sn=Math.sin(Math.PI/2-s.course),vx=dx*c+dz*sn,vz=-dx*sn+dz*c,a=Math.atan2(vx,-vz)-s.yaw;
    await drag('#pad',Math.sin(a)*44,-Math.cos(a)*44,Math.min(28,Math.max(6,Math.ceil(Math.hypot(dx,dz)*9))));continue}
   if(!s.cave&&s.ship&&s.helm){
    const dest=sink&&s.target&&s.step==='board'?s.target:[s.story?.x,s.story?.z];if(!dest.every(Number.isFinite)){console.log('NO SEA DEST',s);break}
    const d=Math.hypot(dest[0]-s.coords[0],dest[1]-s.coords[1]);if(!sink&&s.near==='Drop anchor'&&await p.evaluate(()=>Array.from({length:12},(_,k)=>[14,28,43].some(r=>islandAt(player.x+Math.cos(Play.ship.course+k*Math.PI/6)*r,player.y+Math.sin(Play.ship.course+k*Math.PI/6)*r)?.name==='Sweetwater')).some(Boolean))){await tap('#act');await go(60);continue}
    const ready=await p.evaluate(()=>['port','starboard'].filter(k=>Play.sea.sideState(k).ready));if(!sink&&ready.length){if(await tap('#helm-ring button[data-side='+ready[0]+']')){console.log('FIRE',turn,s.s,ready[0],s.hull);await go(6);continue}}
    let want=Math.atan2(dest[1]-s.coords[1],dest[0]-s.coords[0]);
    if(!sink||!s.prey){
      const nav=await p.evaluate(({dest,desired,boarding})=>{
       const angle=x=>Math.atan2(Math.sin(x),Math.cos(x)),S=Play.ship,H=Play.helm,A=Play.sea,wind=H.windAt(player.x,player.y,Play.time),d=Math.hypot(dest[0]-player.x,dest[1]-player.y);
       const threat=A.list().filter(e=>!e.under&&!e.k?.peaceful&&e.hp>0).map(e=>({a:Math.atan2(e.z-player.y,e.x-player.x),d:Play.far(e.x,e.z),hp:e.hp,kind:e.kind,id:e.id})).sort((a,b)=>a.d-b.d)[0];
       const port=A.sideState('port'),starboard=A.sideState('starboard');
       // Read-only lookahead along candidate course and choose useful velocity toward destination;
       // do not simply aim into a headwind. Prefer a clear broadside when coming into range.
       const clear=w=>[90,170,280,450,650,1000].every(r=>{const i=islandAt(player.x+Math.cos(w)*r,player.y+Math.sin(w)*r);return !i||!boarding&&i.name==='Sweetwater'&&d<4500});
       let chosen=desired,best=-Infinity;
       for(const w of [S.course,desired,...Array.from({length:49},(_,j)=>desired+(j-24)*.13)]){
        if(!clear(w))continue;
        const off=angle(w-desired),turn=Math.abs(angle(w-S.course)),drive=H.polar(w,wind,Play.sea.storm||0).driving;
        let score=drive*Math.cos(off)-.08*turn;
        if(threat&&threat.d<390){
         const rel=angle(threat.a-w),broadside=Math.abs(rel)>Math.PI/4&&Math.abs(rel)<3*Math.PI/4,cd=rel<0?port.reload:starboard.reload;
         // Continue toward goal when reloading or when the enemy is retreating far astern.
         if(broadside&&cd<.7)score+=(1-threat.d/430)*1.25+.15;
         if(threat.d<115&&Math.abs(rel)<.65)score-=.6;
        }
        if(score>best){best=score;chosen=w}
       }
       return {course:chosen,score:best,threat,sail:H.sail,best:H.best,load:H.load,danger:A.danger(),wind,port,starboard};
      },{dest,desired:want,boarding:sink});
      if(s.storm>.001){if(stormCourse===null)stormCourse=s.course;want=stormCourse;if(nav.sail>1.25){await trim(1);continue}}
      else {stormCourse=null;if(d>800||sink)want=nav.course;
       if(turn%15===0)console.log('NAV',turn,Math.round(d),s.hull,JSON.stringify(nav));
       if(Math.abs(nav.sail-nav.best)>.18&&nav.load<.8&&Math.abs(radians(want-s.course))<.35){await trim(nav.best);continue}}
    }
    if(sink&&s.prey){
      const w=await p.evaluate(()=>({sail:Play.helm.sail,best:Play.helm.best,load:Play.helm.load,driving:Play.helm.polar(Play.ship.course,Play.helm.windAt(player.x,player.y,Play.time),Play.sea.storm||0).driving}));
      // Observe actual target positions, estimate velocity; never set course, speed, target or dwell directly.
      if(s.prey&&preyOld&&s.s>preyOld.t){
       const dt=s.s-preyOld.t, vx=(s.prey.x-preyOld.x)/dt,vz=(s.prey.z-preyOld.z)/dt, speed=Math.hypot(vx,vz);
       if(speed>3){
        const ux=vx/speed,uz=vz/speed,dx=s.coords[0]-s.prey.x,dz=s.coords[1]-s.prey.z;
        const fore=dx*ux+dz*uz,wide=dx*uz-dz*ux;
        if(laneSide===null)laneSide=wide<0?-1:1;
        if(s.dist>240)laneSide=wide<0?-1:1;
        const lane=laneSide*38;
        const correction=Math.max(-45,Math.min(45,(lane-wide)*1.1));
        const forward=Math.max(25,Math.min(220,speed-fore*.85));
        want=Math.atan2(uz*forward-ux*correction,ux*forward+uz*correction);
        let desired=Math.hypot(forward,correction);
        if(s.dist>210){const lead=Math.min(2.2,s.dist/150),tx=s.prey.x+vx*lead+uz*lane,tz=s.prey.z+vz*lead-ux*lane;want=Math.atan2(tz-s.coords[1],tx-s.coords[0]);desired=Math.min(235,Math.max(90,speed+s.dist*.45));}
        const optimum=Math.max(.15,Math.min(w.best,desired*w.best/(258*Math.max(.17,w.driving))));
        if(turn%10===0)console.log('BOARD_NAV',turn,JSON.stringify({fore,wide,speed,ours:s.speed,desired,optimum,w,angle:radians(want-s.course),goal:s.goal}));
        if(Math.abs(w.sail-optimum)>.12&&Math.abs(radians(want-s.course))<.65){preyOld={...s.prey,t:s.s};await trim(optimum);continue}
       }
      }else if(Math.abs(w.sail-w.best)>.15){await trim(w.best);continue}
      if(s.prey)preyOld={...s.prey,t:s.s};
    }
    let error=radians(want-s.course),r=Math.max(-1,Math.min(1,error*1.3));if(Math.abs(r)<.035)await go(sink&&s.prey?4:d<350?10:d<1600||s.storm>0?20:60);else await drag('#helm-wheel',r*48,0,sink&&s.prey?4:Math.abs(error)>.6?12:8);continue
   }
   if(!s.cave&&!s.ship&&(s.land!=='Sweetwater'||sink)&&s.gw){const dx=s.gw.x-s.coords[0],dz=s.gw.y-s.coords[1],d=Math.hypot(dx,dz);
     if(d<8){const ux=s.shipPos[0]-s.gw.x,uz=s.shipPos[1]-s.gw.y,len=Math.hypot(ux,uz),lateral=Math.abs(dx*uz-dz*ux)/len;const tx=lateral<1.6?s.shipPos[0]:s.gw.x-ux/len*2,tz=lateral<1.6?s.shipPos[1]:s.gw.y-uz/len*2;const a=Math.atan2(tx-s.coords[0],-(tz-s.coords[1]))-s.yaw;await drag('#pad',Math.sin(a)*(lateral<1.6?40:22),-Math.cos(a)*(lateral<1.6?40:22),lateral<1.6?18:4);continue}
     s.target=[s.gw.x,s.gw.y];s.dist=Math.round(d);s.angle=Math.atan2(dx,-dz)-s.yaw;s.goal='Walk to the gangway';
   }else if(s.land==='Sweetwater'&&!sink&&s.near&&!/Shipyard|Harbour|Main menu/.test(s.near)&&(/Vane|Pell|Talk|Collect|Speak/.test(s.near)||s.dist<10)){await tap('#act');await go(15);continue}
 }
 const poster=s.arc[0]===1&&s.arc[1]===6,assisted=s.arc[0]===1&&s.arc[1]>=5||chapter2;const objective=(s.cave?s.step+'|':'')+s.goal.split('\n')[0]+'|'+s.arc.join(':')+(poster?'|'+s.target?.map(Math.round).join(',')+'|'+(s.goal.match(/\d+ of \d+/)||[''])[0]:'');if(objective!==prior){prior=objective;best=Infinity;stuck=0;since=s.s}
 if(s.step==='defend'&&/\d+ s · holds/.test(s.goal)){stuck=0;since=s.s}else if(s.dist!=null&&s.dist<best-3){best=s.dist;stuck=0;since=s.s}else stuck++;
 if(s.arc[0]===1&&assisted&&/Paste it up|Talk to Tess/.test(s.near)){await tap('#act');await go(20);continue}
 if(!assisted&&s.near&&!/Shipyard|Harbour|Main menu/.test(s.near)&&stuck<5&&(!s.ship||/Drop anchor|wheel|ashore|Board/.test(s.near))){await tap('#act');await go(20);continue}
 if(!s.cave&&s.ship&&!s.deck){const a=radians(s.angle),r=Math.max(-1,Math.min(1,1.3*a));if(Math.abs(r)<.035)await go(30);else await drag('#helm-wheel',r*48,0,30);continue}
 
 if(s.cave&&['fight','defend'].includes(s.step)){
  const c=await p.evaluate(()=>{let P=Play,m=P.me(),all=P.foes.filter(f=>f.group==='step'&&!f.hidden&&!f.asleep&&f.hp>0).map(f=>({id:f.id,x:f.x,z:f.z,d:Math.hypot(f.x-m.x,f.z-m.z),hp:f.hp,state:f.state,wind:f.wind,size:f.size,open:f.open||0,t:f.t,attack:f.attack,boss:!!f.boss,rot:f.rot,dash:f.dash,w:f.w,dodged:!!f.dodged,wall:P.wallBetween(m,f)})).sort((a,b)=>a.d-b.d);return {all,guard:!!P.cutlassGuard(),wait:P.wait,balance:P.cutlassBalance,roll:!!P.dodge,active:!!P.cutlassPose(),jump:jumpHeight(),canRoll:P.rollReady?.(),visible:!$('hit').hidden}});
  if(turn%6===0)console.log('HOLD_COMBAT',turn,JSON.stringify(c),s.hp,s.coords);
  if(c.all.length){
   const f=c.all.find(f=>!f.wall)||c.all[0],threat=c.all.find(f=>!f.wall&&f.d<(f.boss?29:15)&&(f.state==='wind'||f.state==='dash'));
   // Do not wait forever for a foe on the other side of a solid wall.
   // Progress is damage, not merely time spent within nominal range.
   if(f.boss){
    if(!bossWatch||bossWatch.id!==f.id||f.hp<bossWatch.hp)bossWatch={id:f.id,hp:f.hp,at:s.s};
    if(s.s-bossWatch.at>60){console.log('BOSS_NO_PROGRESS',JSON.stringify({s,foe:f,watch:bossWatch}));break}
   }
   // Warden-only input pilot: an ordinary player can walk out of his
   // tells or jump over a ground blow instead of consuming Balance on
   // every contact. Read-only geometry selects a clear direction.
   if(f.boss&&!f.wall){
    if(c.active||c.roll){await go(3);continue}
    if(f.state==='wind'||f.state==='dash'){
     if(f.state==='dash'&&f.dodged){await go(3);continue}
     const a=await p.evaluate(id=>{
      const P=Play,m=P.me(),f=P.foes.find(x=>x.id===id);if(!f)return null;
      const d=Math.hypot(m.x-f.x,m.z-f.z),axis=f.state==='dash'?f.dash:f.rot;
      const slam=f.attack==='slam',r=slam?Math.min(21,f.k.r*f.size*.85+2)+1:4+f.size*1.6+1;
      const dist=(x,z)=>Math.hypot(x-f.x,z-f.z),line=(x,z)=>Math.abs((x-f.x)*Math.cos(axis)-(z-f.z)*Math.sin(axis));
      const side=(m.x-f.x)*Math.cos(axis)-(m.z-f.z)*Math.sin(axis);
      let best=null;
      for(let i=0;i<24;i++){const ang=i*Math.PI/12,u=Math.sin(ang),v=-Math.cos(ang);let len=0;
       for(let k=.5;k<=9;k+=.5){const x=m.x+u*k,z=m.z+v*k;if(P.cave.solid(x,z)||dist(x,z)<2.35)break;len=k}
       if(len<2)continue;
       const x=m.x+u*len,z=m.z+v*len,rad=dist(x,z),lat=line(x,z);
       const score=slam||d<5.5?rad-d:lat-Math.abs(side)+.16*(rad-d);
       if(!best||score>best.score)best={ang,score,len,r,rad,lat,d,side,slam};
      }
      return best;
     },f.id);
     if(turn%6===0)console.log('WARDEN_EVADE',turn,JSON.stringify(a),c.balance,c.jump);
     // A well-timed jump is a normal control; don't attempt it twice midair.
     const soon=f.state==='dash'||f.wind>.72;
     // The charge turns until 72% windup, then travels along its fixed axis.
     // Estimate time to contact, not just proximity at an arbitrary frame.
     // A fresh visible guard auto-faces; its parry window is short.
     const dash=f.state==='dash',rad=f.attack==='slam'?21:4+f.size*1.6;
     const impact=(dash?0:Math.max(0,(1-f.wind)*(f.w||1)))+
       (f.attack==='charge'?Math.max(0,f.d-rad)/88:0);
     // Charges may cross a captain already inside one frame of travel.
     // Make a little room while the tell is still tracking.
     if(f.state==='wind'&&f.wind<.72&&f.d<5.5&&a&&a.rad>f.d+2){
      const y=a.ang-s.yaw;await drag('#pad',Math.sin(y)*37,-Math.cos(y)*37,2);continue
     }
     // Guard's readyAge starts when the finger goes down; its parry ends
     // at .24s, so use a tighter .18s impact estimate, not .37s.
     if(c.jump<.6&&c.balance>=38&&impact<=.18&&f.d<40&&f.d>3.2){
      const z=await point('#roll');await touch('touchStart',[{...z,id:1}]);
      let after;
      for(let i=0;i<38;i++){
       await go(1);
       after=await p.evaluate(id=>{const f=Play.foes.find(f=>f.id===id);return {state:f?.state,dodged:f?.dodged,guard:!!Play.cutlassGuard(),balance:Play.cutlassBalance,hp:Play.save.hp,busy:Play.busy()}},f.id);
       if(after.busy||after.hp<=0||!after.state||after.balance<12||after.dodged||after.state==='rest'&&i>=5)break;
      }
      await touch('touchEnd',[]);await go(1);console.log('WARDEN_TIMED_GUARD',turn,impact,JSON.stringify(after));continue
     }
     // Don't run in the tracking portion of the tell. It makes the
     // Warden aim at the escape route rather than opening a safe lane.
     if(!soon||impact>.18&&impact<.4&&c.balance>=38&&f.d>3.2){await go(1);continue}
     if(c.jump<.15&&impact<=.32&&f.d<32&&(c.balance<38||f.d<=3.2)){
      if(await tap('#jump')){await go(2);continue}
     }
     if(soon&&c.jump<.15&&impact<=.42&&f.d<(f.attack==='slam'?24:24)&&(!a||a.score<4||f.attack==='slam')){
      if(await tap('#jump')){await go(4);continue}
     }
     if(a&&a.score>1.4){const y=a.ang-s.yaw;await drag('#pad',Math.sin(y)*50,-Math.cos(y)*50,soon?2:2);continue}
     // A late guard can parry without draining the whole bar. Never
     // start a guard in an active swing, or at a depleted Balance.
     if(soon&&c.balance>=38&&c.jump<.6){
      const z=await point('#roll');await touch('touchStart',[{...z,id:1}]);
      for(let i=0;i<10;i++){await go(3);const t=await p.evaluate(id=>{const f=Play.foes.find(f=>f.id===id);return {state:f?.state,balance:Play.cutlassBalance,hp:Play.save.hp,busy:Play.busy()}},f.id);if(t.busy||t.hp<=0||!t.state||t.state==='rest'||t.balance<12)break}
      await touch('touchEnd',[]);await go(2);continue
     }
     await go(2);continue
    }
    // One deliberate contact in a safe opening. No cut when Balance
    // is depleted, and no chase back into a new windup.
    if(f.state==='rest'&&f.t>.65&&c.balance>35&&c.jump<.6&&c.visible&&c.wait<=.05&&f.d<14){
      await tap('#hit');await go(5);continue
    }
    if(c.balance<45||f.state==='come'&&f.d<13){await go(5);continue}
    if(f.state==='rest'&&f.d>8.5){const a=Math.atan2(f.x-s.coords[0],-(f.z-s.coords[1]))-s.yaw;await drag('#pad',Math.sin(a)*36,-Math.cos(a)*36,Math.min(7,Math.max(2,Math.floor((f.d-7)/1.1))));continue}
    if(f.state==='come'&&f.d>13){await go(5);continue}
    await go(4);continue
   }
   // Hold the visible guard through contact. V2 only held for .4 s and
   // often started too late; it reached the boss in both looks but died.
   if(threat&&!c.roll&&!c.active&&c.balance>30){
    const z=await point('#roll');await touch('touchStart',[{...z,id:1}]);
    for(let i=0;i<18;i++){await go(3);const t=await p.evaluate(id=>{const f=Play.foes.find(f=>f.id===id);return {state:f?.state,balance:Play.cutlassBalance,hp:Play.save.hp,busy:Play.busy()}},threat.id);
     if(t.busy||t.hp<=0||!t.state||t.state==='rest'||t.balance<8)break}
    await touch('touchEnd',[]);await go(2);continue;
   }
   if(threat&&!c.roll&&!c.active&&c.balance>=18&&c.balance<=30&&threat.wind>.67){await tap('#roll');await go(5);continue}
   const canCut=c.visible&&c.wait<=.05&&!c.roll&&!c.active&&!f.wall;
   // The Warden has long charge/slam recovery. Do not trade with a live
   // windup: close only on rest, hit once, then guard the next tell.
   if(f.d<8.2&&canCut&&(!f.boss||f.state==='rest'&&f.t>.32)&&!threat){await tap('#hit');await go(5);continue}
   if(f.d<8.2&&!f.wall){await go(3);continue}
   if(f.boss&&!f.wall&&f.state!=='rest'&&f.d<27){await go(4);continue}
   if(s.step==='defend'&&s.dist<=8&&f.d>11){await go(5);continue}
   if(s.step==='defend'&&s.dist>8&&f.d>9){/* move back to the lamp via the normal route below */}
   else if(f.d<16&&!f.wall){const a=Math.atan2(f.x-s.coords[0],-(f.z-s.coords[1]))-s.yaw;await drag('#pad',Math.sin(a)*31,-Math.cos(a)*31,Math.max(2,Math.min(6,Math.floor((f.d-6)/1.25))));continue}
   else {s.target=[f.x,f.z];s.dist=Math.round(f.d);s.combatApproach=!!f.wall}
  }else if(s.step==='defend'&&s.dist<25&&/\d+ s · holds/.test(s.goal)){await go(8);continue}
 }
 if(!s.goal){await go(20);continue}
 if(assisted&&s.target){
  const collected=(s.cave?s.step+'|'+s.target.map(v=>Math.round(v/(s.combatApproach?3:1))).join(',')+'|'+!!s.combatApproach:'')+s.arc.join(':')+'|'+s.goal.split('\n')[0]+'|'+(s.goal.match(/\d+ of \d+/)||[''])[0]+'|'+(s.goal==='Walk to the gangway'?s.target.join(','):'');
  if(count!==collected){waypoints=[];target=s.target;count=collected;lastProgress=0;lastWaypointDistance=Infinity}
  while(waypoints.length&&Math.hypot(waypoints[0][0]-s.coords[0],waypoints[0][1]-s.coords[1])<2.6){waypoints.shift();lastWaypointDistance=Infinity;lastProgress=0}
  if(waypoints.length){const wd=Math.hypot(waypoints[0][0]-s.coords[0],waypoints[0][1]-s.coords[1]);if(wd<lastWaypointDistance-.2){lastWaypointDistance=wd;lastProgress=0}else lastProgress++;if(lastProgress>11){waypoints=[];lastWaypointDistance=Infinity;lastProgress=0}}
  const route=waypoints.length?{kind:'cached'}:await p.evaluate(({target,combat})=>{
   const m=Play.me(),sx=m.x,sz=m.z,gx=target[0],gz=target[1];
   const dist=Math.hypot(gx-sx,gz-sz),step=Play.cave?1.5:4,limit=Math.min(96,Math.ceil(dist/step)+16);
   const free=(x,z)=>Play.cave?!Play.cave.solid(x,z):vista.free(x,z)&&!Play.wade?.(x,z),memo=new Map();
   const key=(i,j)=>i+','+j,at=(i,j)=>[sx+i*step,sz+j*step];
   const valid=(i,j)=>{const k=key(i,j);if(!memo.has(k))memo.set(k,free(...at(i,j)));return memo.get(k)};
   const line=(x,z,u,v)=>{const n=Math.ceil(Math.hypot(u-x,v-z)/1.5);for(let i=1;i<=n;i++)if(!free(x+(u-x)*i/n,z+(v-z)*i/n))return false;return true};
   const tx=sx+(gx-sx)*Math.max(0,1-6/dist),tz=sz+(gz-sz)*Math.max(0,1-6/dist),angle=(x,z)=>Math.atan2(x-sx,-(z-sz))-yaw;
   const sight=(x,z)=>!combat||!Play.wallBetween({x,z},{x:gx,z:gz});
   if(dist<=8&&sight(sx,sz))return {waypoints:[[gx,gz]],kind:'near'};
   if(line(sx,sz,tx,tz)&&sight(tx,tz))return {waypoints:[[tx,tz]],kind:'direct'};
   const h=(i,j)=>Math.max(0,Math.hypot(sx+i*step-gx,sz+j*step-gz)-8)+(sight(...at(i,j))?0:3);
   const q=[{i:0,j:0,g:0,f:h(0,0),prev:null}],seen=new Map([[key(0,0),0]]);let end=q[0],n=0,done=false;
   while(q.length&&n++<7000){q.sort((a,b)=>b.f-a.f);const cur=q.pop(),ck=key(cur.i,cur.j);if(cur.g!==seen.get(ck))continue;
    if(h(cur.i,cur.j)<h(end.i,end.j))end=cur;
    if(h(cur.i,cur.j)<.01&&sight(...at(cur.i,cur.j))){end=cur;done=true;break}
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
  },{target:target||s.target,combat:!!s.combatApproach});
  if(turn%5===0||route.kind==='none')console.log('ROUTE',turn,JSON.stringify(route),s.dist,s.coords,s.target);
  if(route.kind!=='none'){
   if(route.waypoints)waypoints=route.waypoints;
   const w=waypoints[0],dist=Math.hypot(w[0]-s.coords[0],w[1]-s.coords[1]),a=Math.atan2(w[0]-s.coords[0],-(w[1]-s.coords[1]))-s.yaw;
   const r=dist<7?20:dist<14?30:45,n=dist<7?Math.max(2,Math.min(5,Math.floor(dist/.6))):Math.max(3,Math.min(chapter2?28:10,Math.floor(dist/2)));
   await drag('#pad',Math.sin(a)*r,-Math.cos(a)*r,n);
   if(stuck>150&&!s.combatApproach&&s.step!=='fight'){console.log('ROUTE_STUCK',JSON.stringify(s));break}continue}

  if(stuck>90&&!s.combatApproach&&s.step!=='fight'){console.log('NO_ROUTE',JSON.stringify(s));break}
 }
 const off=stuck>4?((stuck%6)-2.5)*.42:0,a=radians(s.angle+off),r=s.dist!=null&&s.dist<12?25:50,n=s.dist!=null&&s.dist<10?5:s.dist!=null&&s.dist<40?14:45;
 await drag('#pad',Math.sin(a)*r,-Math.cos(a)*r,n);
 if(stuck>65&&!s.combatApproach&&s.step!=='fight'){console.log('STUCK',JSON.stringify(s),'elapsed w/o progress',s.s-since);break}
 }
 s=await read();console.log('END',JSON.stringify(s),'errors',JSON.stringify(errors));
 if(process.env.EXPLORE!=='1'){if(!process.env.RESUME_SAVE){assert(rescued,'normal rescue completion not reached');assert.equal(rescued.land,'Lark Quay');assert.equal(rescued.ship,false);assert(rescued.finds>=2,'fewer than two rescues');assert(rescued.coins>=80,'rescue reward absent');assert(rescued.hp>0);}if(process.env.OPENING_ONLY!=='1')assert(s.arc[0]>=6,'Sweetwater chapter not completed');assert.equal(s.falls,0,'defeat during chapter');assert.deepEqual(errors,[]);console.log('PASS',portrait?'Real 390x844':'Painted 844x390',rescued?.finds??'resumed exact previously earned save','rescues',s.arc);}
 // Real single frame for diagnosis only, not a performance benchmark.
 if(process.env.SHOT){await p.evaluate(()=>{__draw=true;__go(1);__draw=false});await p.screenshot({path:process.env.SHOT,timeout:60000})}
 }finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
