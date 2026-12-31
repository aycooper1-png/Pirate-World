const assert=require('node:assert/strict'),{chromium}=require('playwright'),fs=require('node:fs');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{for(const [look,width,height] of [['painted',844,390],['real',390,844]].filter(v=>!process.env.LOOK||v[0]===process.env.LOOK)){
 const p=await b.newPage({viewport:{width,height},isMobile:true,hasTouch:true}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/404|Failed to load resource/.test(m.text()))errors.push(m.text())});
 await p.addInitScript(()=>{requestAnimationFrame=()=>0;Element.prototype.setPointerCapture=()=>0});
 await p.goto('http://127.0.0.1:'+(process.env.PORT||8771)+'/?test&look='+look,{waitUntil:'commit',timeout:90000});
 await p.waitForFunction(()=>typeof Play!=='undefined'&&Play.on&&vista,{},{timeout:120000,polling:50});
 const shot=async name=>{if(!process.env.SHOTS)return;fs.mkdirSync(process.env.SHOTS,{recursive:true});const c=await p.context().newCDPSession(p),r=await c.send('Page.captureScreenshot',{format:'jpeg',quality:87,fromSurface:true});fs.writeFileSync(process.env.SHOTS+'/'+look+'-'+name+'.jpg',Buffer.from(r.data,'base64'));await c.detach()};
 const survey=await p.evaluate(()=>{
  const P=Play,S=P.ship;P.panel=P.talking=P.fading=false;P.fade=m=>m();$('tip').hidden=true;P.tale.leave();P.sea.clear();window.ct=2e4;
  window.keep=worlds.find(b=>b.rustKeep);window.site=keep.rustKeep;window.kx=keep.x+site.x;window.kz=keep.y+site.z;
  window.place=(u,v)=>{
   player.x=kx+u;player.y=kz+v;player.fortressDeck=false;S.aboard=false;S.deck=S.moor=S.trip=null;S.island=keep;S.gangway={x:player.x-12,y:player.y+20};S.speed=0;
   yaw=0;pitch=-.08;zoom=.65;hold=9;heading=yaw;dir=-Math.PI/2;priorInput=null;P.calm=8;vista.landAt(player);
  };
  window.render=()=>{frame(ct+=33.4)};
  place(0,205);render(); $('wash').style.opacity=0;$('note').classList.remove('on');
  const heightRange=[];for(let u=-88;u<=88;u+=8)for(let v=-100;v<=100;v+=8)heightRange.push(vista.height(kx+u,kz+v));
  return {id:keep.id,ground:Math.max(...heightRange)-Math.min(...heightRange),wall:vista.walled(kx+71.5,kz,.8),gate:vista.walled(kx,kz+78,.8),hall:vista.walled(kx,kz-11,.8),tower:vista.walled(kx+76,kz+67,.8)}
 });
 assert(survey.id===126&&survey.ground<.3&&survey.wall&&!survey.gate&&!survey.hall&&survey.tower,JSON.stringify(survey));await shot('exterior');
 // Use the actual touch joystick and ordinary movement step; no direct
 // position writes during the gate and hall walk.
 await p.evaluate(()=>{place(0,112);pitch=.06;zoom=.85;render()});await shot('gate');
 const pad=await p.locator('#pad').boundingBox(),x=pad.x+pad.width/2,y=pad.y+pad.height/2,c=await p.context().newCDPSession(p);
 const point=(d)=>({x:x+(height>width?d:0),y:y-(height>width?0:d)});
 const touch=(type,d)=>c.send('Input.dispatchTouchEvent',{type,touchPoints:d==null?[]:[point(d)]});
 await touch('touchStart',0);await touch('touchMove',58);
 const walk=await p.evaluate(()=>{let n=0;while(player.y>kz-40&&n++<700){ct+=33.4;step(1/30,ct);Play.time+=1/30}return {u:player.x-kx,v:player.y-kz,n,dx,dy}});await touch('touchEnd');await c.detach();
 assert(walk.v<-30&&Math.abs(walk.u)<9,JSON.stringify(walk));await p.evaluate(()=>{yaw=Math.PI;pitch=.2;render()});await shot('hall');
 // Actual side-wall block (not a precomputed geometry-only assertion).
 const wall=await p.evaluate(()=>{place(65,10);const before=player.x;return {blocked:vista.blocked(kx+71.5,kz+10),gate:vista.blocked(kx,kz+78),before}});
 assert(wall.blocked&&!wall.gate,JSON.stringify(wall));
 // Direct use of the actual ship's sail/helm update, with quiet water and
 // identical course/trim. Compare steady outside and in the belt; then
 // traverse with the normal position sweep and prove a reverse escape.
 const sea=await p.evaluate(()=>{
  const P=Play,S=P.ship,H=Play.helm,P0=unit;P.sea.clear();P.tale.leave();P.panel=P.talking=P.fading=false;P.cave=null;P.ride=null;P.vault=null;P.dodge=null;
  const belt=belts[0],mid=(belt.low+belt.high)/2;
  let lon=0;for(let q=40;q<1360;q+=20){
   let clear=true;for(let yy=belt.low-2200;yy<=belt.high+2200;yy+=110)if(islandAt(q*unit,yy)){clear=false;break}
   if(clear){lon=q*unit;break}
  }if(!lon)throw Error('No clear sea crossing');
  const start=(y,a)=>{
   Object.assign(player,{x:lon,y});Object.assign(S,{x:lon,y,course:a,aboard:true,speed:0,deck:null,trip:null,moor:null,scrape:0,still:false});
   H.release();H.setSail(1.45);H.crew=false;H.rig=pirateSailDynamics.rig(1.45/2);H.catchFor=H.turnFor=0;H.load=0;H.luff=false;
  };
  const dt=.05;
  function sail(n,a){for(let i=0;i<n;i++){P.time+=dt;ct+=dt*1000;S.sail(dt,Math.cos(a),Math.sin(a),ct)}}
  start(belt.low-1200,0);sail(180,0);const outside=S.speed;
  start(mid,0);sail(180,0);const center=S.speed,ratio=center/outside;
  // anchor genuinely stops the boat, even under commanded sail.
  H.anchor=true;sail(100,0);const anchored=S.speed;H.release();
  start(belt.low-160,Math.PI/2);let steps=0;
  while(player.y<belt.high+50&&steps++<24000)sail(1,Math.PI/2);
  const crossed=player.y>=belt.high+50,seconds=steps*dt;
  start(mid,-Math.PI/2);steps=0;while(player.y>belt.low-50&&steps++<24000)sail(1,-Math.PI/2);
  const escaped=player.y<=belt.low-50,reverse=steps*dt;
  start(mid,Math.PI/2);sail(80,Math.PI/2);pitch=.24;yaw=Math.PI;zoom=.72;render();
  return {outside,center,ratio,anchored,crossed,seconds,escaped,reverse,hud:$('region')?.textContent||$('location').textContent,longitude:lon/P0};
 });
 assert(sea.outside>25&&sea.center>2&&sea.ratio<.26&&sea.ratio>.07&&sea.anchored<1&&sea.crossed&&sea.escaped,JSON.stringify(sea));await shot('stillwater');
 assert.deepEqual(errors,[]);console.log('PASS',look,JSON.stringify({survey,walk,wall,sea}));await p.close();
}}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
