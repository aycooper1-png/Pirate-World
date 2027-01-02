// Fresh public-title Pirate pilot. Synthetic 33.4ms clock, actual CDP touches, no save/gameplay state writes. Draw calls are disabled except optional diagnostic screenshot. Default verifies rescue and first town/poster story, not real wall-clock performance.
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
 await p.goto(URL+'title.html?look='+(portrait?'real':'painted'),{timeout:90000});await p.locator('[data-voyage=pirate]').tap();await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&typeof vista!=='undefined'&&vista,{},{timeout:90000,polling:100});await p.evaluate(()=>{__auto=false});await go(12);
 // Leaving the fitting room via its actual visible controls. Default appearance and name.
 const read=()=>p.evaluate(()=>({s:Math.round(Play.time*100)/100,name:Play.save.name,arc:[Play.save.arc?.ch,Play.save.arc?.i],ship:!!Play.ship.aboard,deck:Play.ship.deck?.level,near:!$('act').hidden?$('act').textContent:'',talk:Play.talking,msg:!$('say').hidden?$('say').querySelector('p').textContent:'',choices:[...$('choices').querySelectorAll('button')].map(e=>e.innerText),tailor:$('tailor')?.open,goal:!$('aim').hidden?$('aim').innerText:'',angle:parseFloat($('aim').querySelector('svg').style.transform.replace('rotate(',''))||0,dist:Play.goal?.x!=null?Math.round(Play.far(Play.goal.x,Play.goal.z)):null,land:Play.land()?.name,coords:[player.x|0,player.y|0],burn:!!Play.burning?.on,t:Math.round((Play.burning?.t||0)*10)/10,finds:Play.burning?.got?.size??0,course:Play.ship.course,rate:Play.helmTouch?.rudder,hp:Play.save.hp,coins:Play.save.coins,note:$('note').classList.contains('on')?$('note').textContent:'',busy:Play.busy()}));
 let s=await read();console.log('START',JSON.stringify(s));if(s.tailor){assert(await tap('#tailor .save'));await go(20)}
 let last='',stuck=0,best=Infinity,since=0,prior='',rescued=null;
 for(let turn=0;turn<(+process.env.TURNS||650);turn++){
 s=await read();const key=[s.goal,s.msg,s.near,s.land,s.deck,s.finds].join('|');if(key!==last||turn%15===0){console.log('STEP',turn,JSON.stringify(s));last=key}
 if(s.s>3600)break;
 if(s.talk){await go(9);if(s.choices.length)await tap('#choices button:not([disabled])');else await tap('#say p');await go(8);continue}
 if(s.tailor){await tap('#tailor .save');await go(9);continue}
 if(s.busy){await go(18);continue}
 if(s.burn&&s.t>0){const a=radians(s.angle),r=Math.max(-1,Math.min(1,a*1.35));if(Math.abs(r)<.035)await go(12);else await drag('#helm-wheel',48*r,0,12);continue}
 if(!rescued&&!s.burn&&s.arc[0]===1&&s.arc[1]>=2&&s.land){rescued=s;console.log('RESCUE_COMPLETE',JSON.stringify(s));if(process.env.OPENING_ONLY==='1')break}
 if(process.env.EXPLORE!=='1'&&s.arc[0]===1&&s.arc[1]>=6)break;
 // Guide robot from visible goal arrow, using only same touch controls as a player.
 const objective=s.goal.split('\n')[0]+'|'+s.arc.join(':');if(objective!==prior){prior=objective;best=Infinity;stuck=0;since=s.s}
 if(s.dist!=null&&s.dist<best-3){best=s.dist;stuck=0;since=s.s}else stuck++;
 if(s.near&&!/Shipyard|Harbour|Main menu/.test(s.near)&&stuck<5&&(!s.ship||/Drop anchor|wheel|ashore|Board/.test(s.near))){await tap('#act');await go(20);continue}
 if(s.ship&&!s.deck){const a=radians(s.angle),r=Math.max(-1,Math.min(1,1.3*a));if(Math.abs(r)<.035)await go(30);else await drag('#helm-wheel',r*48,0,30);continue}
 if(!s.goal){await go(20);continue}
 const off=stuck>4?((stuck%6)-2.5)*.42:0,a=radians(s.angle+off),r=s.dist!=null&&s.dist<12?25:50,n=s.dist!=null&&s.dist<10?5:s.dist!=null&&s.dist<40?14:45;
 await drag('#pad',Math.sin(a)*r,-Math.cos(a)*r,n);
 if(stuck>65){console.log('STUCK',JSON.stringify(s),'elapsed w/o progress',s.s-since);break}
 }
 s=await read();console.log('END',JSON.stringify(s),'errors',JSON.stringify(errors));
 if(process.env.EXPLORE!=='1'){assert(rescued,'normal rescue completion not reached');assert.equal(rescued.land,'Lark Quay');assert.equal(rescued.ship,false);assert(rescued.finds>=2,'fewer than two rescues');assert(rescued.coins>=80,'rescue reward absent');assert(rescued.hp>0);if(process.env.OPENING_ONLY!=='1')assert(s.arc[0]===1&&s.arc[1]>=6,'poster storyline not reached');assert.deepEqual(errors,[]);console.log('PASS',portrait?'Real 390x844':'Painted 844x390',rescued.finds,'rescues',s.arc);}
 // Real single frame for diagnosis only, not a performance benchmark.
 if(process.env.SHOT){await p.evaluate(()=>{__draw=true;__go(1);__draw=false});await p.screenshot({path:process.env.SHOT,timeout:60000})}
 }finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
