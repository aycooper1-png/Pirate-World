'use strict';
// The trial (next/) keeps a voyage of its own. The first time it starts where the real game's voyage is, and never writes to it.
try{if(!localStorage.getItem('pirate-next.v3'))for(const k of ['v3','field.v1','quality.v1','look']){
 const v=localStorage.getItem('pirate-world.'+k);if(v!=null)localStorage.setItem('pirate-next.'+k,v)}}catch{}
const $=id=>document.getElementById(id),screenCanvas=$('view'),c=screenCanvas.getContext('2d',{alpha:false});
let width,height,pixel,zoom=1,atlas=false,marks=[];
const key='pirate-next.v3',start={x:worlds[0].x+6,y:worlds[0].y+64},player={...start},held=new Set();
try{let s=JSON.parse(localStorage.getItem(key));
 // Preserve the same relative sea or island position on the expanded chart.
 if(!s){
  const old=JSON.parse(localStorage.getItem('pirate-next.v2'));
  if(old&&Number.isFinite(old.x)&&Number.isFinite(old.y)){
   const x=old.x*11,y=old.y*11;
   const b=worlds.find(b=>coastDistance(b,(x-b.x)*b.w/islands[b.id][3],(y-b.y)*b.h/islands[b.id][4])>=0);
   s=b?{x:b.x+(x-b.x)*b.w/islands[b.id][3],y:b.y+(y-b.y)*b.h/islands[b.id][4]}:{x,y}
  }
 }
 if(s&&Number.isFinite(s.x)&&Number.isFinite(s.y)&&s.x>=0&&s.y>=0&&s.x<=W&&s.y<=H)Object.assign(player,{x:s.x,y:s.y,fortressDeck:s.fortressDeck===true})}catch{}
// Shared scenic links run separately from the browser's saved voyage.
const viewLink=new URLSearchParams(location.search);
const visit=worlds.find(b=>b.name===viewLink.get('island'));
const shift=visit?(viewLink.get('light')==='sunset'?83500:viewLink.get('light')==='night'?180000:0):0;
function save(){if(visit||Play.on)return;try{localStorage.setItem(key,JSON.stringify(player))}catch{}}
const ocean=document.createElement('canvas');ocean.width=ocean.height=512;
{
 const a=ocean.getContext('2d'),r=rand(3199);a.fillStyle='#107fa0';a.fillRect(0,0,512,512);
 for(let i=0;i<310;i++){
  let x=r()*512,y=r()*512,k=3+r()*18;
  a.strokeStyle=i%4?'#92f8ed32':'#09517d40';a.lineWidth=1+r()*2;a.beginPath();a.moveTo(x,y);a.quadraticCurveTo(x+k*.6,y-4,x+k,y);a.stroke()
 }
}
const water=c.createPattern(ocean,'repeat');
let pinch=null,groundSpeed=0,groundDrive=null;
let dx=0,dy=0,pointer=null,dir=-Math.PI/2,gait=0,walking=false,last=0,dirty=true,saveAt=0,touched=false;
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),pad=$('pad');
const touchGame=typeof navigator!=='undefined'&&navigator.maxTouchPoints>0;
let sideways=false,jumpTime=0,peekX=0,peekY=0;
const airtime=.72;let airFor=airtime,airLift=3.4,bufferedMotion=null;
Play.airMotion=()=>jumpTime>0?{remaining:jumpTime,phase:1-jumpTime/airFor}:null;
Play.motionMark=kind=>{Play.motion={kind,at:Play.time}};
const motionSpace=()=>!atlas&&!book.open&&!Play.busy()&&!Play.vault&&!Play.ride&&
 !Play.knockFlight&&!Play.knockPerch&&!Play.cloudkeel?.flight&&
 !Play.ship?.trip&&(!Play.ship?.aboard||!!Play.cave?.plan?.boarding)&&
 !!(Play.cave?.plan?.boarding||islandAt(player.x,player.y));
Play.rollCanTap=()=>motionSpace()&&
 Play.rollReady?.(jumpTime>0,!!Play.cutlassActive?.(),jumpTime);
Play.clearMotionRequest=()=>{bufferedMotion=null};
function beginJump(spring=false){
 const scale=Play.on?Play.jumpScale():1;
 airFor=spring?.56:airtime*Math.sqrt(scale)*(scale>1?1.35:1);
 airLift=(spring?2.05:3.4)*scale+(Play.bulwark?.top(player.x,player.y)||0)*.8;
 if(Play.on||Play.roam)Play.sound('jump');
 Play.motionMark(spring?'spring':walking?'run-jump':'jump');
 jumpTime=airFor;dirty=true;$('tip').hidden=true;
 return true
}
function swingMayEnd(){return !Play.cutlassActive?.()||Play.cutlassPastContact?.()}
function takeMotion(kind,aim){
 if(!motionSpace()||!swingMayEnd())return false;
 if(kind==='cut'){
  if(!Play.dodge||Play.dodge.t<.34||Play.cutlassBalance<Play.weaponProfile().cost[0])return false;
  Play.rollCancel();Play.wait=0;
  return !!Play.cutlassStrike?.(true)
 }
 if(kind==='roll'){
  const tumble=jumpTime>0;
  const afterBlade=!!Play.cutlassPastContact?.();
  if(tumble&&(jumpTime>Math.min(.14,airFor/3)))return false;
  if(!Play.rollReady?.(tumble,afterBlade)||!Play.cutlassSpend?.(Play.rollCost()))return false;
  return Play.rollStart(tumble?jumpTime:0,afterBlade,aim)
 }
 if(jumpTime||Play.cutlassGuard?.()||Play.rule?.heavy)return false;
 if(Play.dodge){
  if(Play.dodge.t<.30||Play.dodge.blocked||!Play.cutlassSpend?.(8))return false;
  const source=Play.dodge;
  Play.rollCancel();
  Play.springPath?.(source);
  return beginJump(true)
 }
 if(Play.on&&!Play.canJump())return false;
 if(Play.cutlassActive?.())Play.cutlassCancel();
 return beginJump()
}
Play.requestMotion=kind=>{
 if(Play.staticFight?.held()){bufferedMotion=null;return kind==='jump'?Play.staticFight.jump():false}
 if(kind==='roll'&&Play.strayRoll?.())return true;
 if(!motionSpace())return false;
 if(kind==='jump'&&Play.highreach?.giant){
  bufferedMotion=null;
  return Play.highreach.leap(walking?dir+PI/2:yaw);
 }
 // One pending action. A later press supersedes an earlier one.
 bufferedMotion=null;
 const aim=kind==='roll'?Play.rollInput(jumpTime>0):null;
 if(takeMotion(kind,aim))return true;
 // A roll asked for anywhere in a jump waits for the ground: nobody hits a window of half a second on a phone.
 // Whatever is asked for during a cut waits until the blade lets go, and a cut or a jump asked for during a roll until its end.
 // Use the final .18s of ordinary airtime as landing input grace. A long
 // hold or early tap cannot auto-repeat a jump; the request is consumed once.
 if(kind==='jump'&&jumpTime>.18&&!Play.cutlassActive?.())return true;
 const grace=kind==='jump'&&jumpTime>0&&jumpTime<=.18?jumpTime+.06:kind==='roll'&&jumpTime>0?jumpTime:Play.cutlassActive?.()?.95:Play.dodge&&kind!=='roll'?.5:.15;
 bufferedMotion={kind,aim,expires:Play.time+grace,land:Play.land(),cave:Play.cave};
 return true
};
function advanceMotion(){
 if(!bufferedMotion)return;
 if(!motionSpace()||Play.time>bufferedMotion.expires||Play.land()!==bufferedMotion.land||Play.cave!==bufferedMotion.cave){bufferedMotion=null;return}
 if(takeMotion(bufferedMotion.kind,bufferedMotion.aim))bufferedMotion=null
}
function jump(){
 if(Play.knockLeaveRoof?.())return;
 if(Play.on||Play.roam){
  Play.requestMotion('jump');
  return
 }
 if(!atlas&&!book.open&&!jumpTime&&islandAt(player.x,player.y))beginJump()
}
function jumpHeight(){
 if(Play.air?.on)return Play.air.h;
 if(Play.highreach?.action?.mode==='leap')return Play.highreach.leapHeight();
 if(Play.cloudkeel?.flight)return Play.cloudkeel.flight.h;
 if(Play.knockFlight)return Play.knockFlight.h||0;
 if(Play.knockPerch)return Play.knockPerch.y-Play.ground(player.x,player.y);
 if(Play.vault?.wall)return Play.vault.h;
 const t=jumpTime/airFor;
 return (Play.ride?Play.ride.h:0)+4*airLift*t*(1-t)
}
function resize(){
 sideways=touchGame&&innerHeight>innerWidth;
 document.body.classList.toggle('touchGame',touchGame);
 document.body.classList.toggle('sideways',sideways);
 width=sideways?innerHeight:innerWidth;height=sideways?innerWidth:innerHeight;
 globalThis.pirateViewport={width,height};
 pixel=Math.min(2,devicePixelRatio||1);screenCanvas.width=width*pixel;screenCanvas.height=height*pixel;dirty=true}
resize();addEventListener('resize',()=>{stop();resize();project=null});
function gamePoint(e){
 if(!sideways)return e;
 return {clientX:e.clientY,clientY:innerWidth-e.clientX,pointerId:e.pointerId,pointerType:e.pointerType,button:e.button,shiftKey:e.shiftKey,type:e.type}
}
let flatBearing=1,baseX=0,baseY=0,stickRadius=0,heading=0,priorInput=null,hold=0;
const angleDelta=a=>Math.atan2(Math.sin(a),Math.cos(a));
function releaseStick(){pointer=null;groundDrive=null;Play.stride=Play.effort=0;dx=dy=0;pad.hidden=!touchGame;priorInput=null;$('knob').style.transform=''}
function stop(){groundDrive=null;Play.helmTouch?.cancel();Play.knockCancelFlight?.();Play.cutlassCancel?.();Play.rollCancel?.();Play.finishVault?.();bufferedMotion=Play.motion=null;Play.springCancel?.();flatBearing=1;jumpTime=peekX=peekY=0;held.clear();releaseStick();drag=pinch=null;walking=false;chartDrag=null;save();dirty=true}
addEventListener('blur',stop);addEventListener('pagehide',stop);document.addEventListener('visibilitychange',stop);
function steer(e){
 const x=e.clientX-baseX,y=e.clientY-baseY,r=stickRadius,l=Math.hypot(x,y);
 const dead=e.pointerType==='mouse'?3:7;
 // Follow an overextended thumb. Reversing never needs a trip back
 // to the original touch point, even after a long swipe.
 if(!touchGame&&l>r){
  baseX=e.clientX-x*r/l;baseY=e.clientY-y*r/l;
  pad.style.left=baseX+'px';pad.style.top=baseY+'px'
 }
 if(l<=dead){dx=dy=0;priorInput=null}
 else{
  const effort=Math.min(1,(l-dead)/(r-dead));
  const speed=effort*(.62+.38*effort);
  dx=x/l*speed;dy=y/l*speed
 }
 const scale=l>dead?Math.min(1,r/l):0;
 $('knob').style.transform='translate('+x*scale+'px,'+y*scale+'px)'
}

function changeZoom(f){zoom=clamp(zoom*f,.5,2);dirty=true}
$('plus').onclick=()=>changeZoom(1.25);$('minus').onclick=()=>changeZoom(.8);
// A shared Ring itinerary records the ten separate landfalls. Scenic
// links and private sessions keep their own temporary field notes.
const ledger='pirate-next.field.v1',seen=new Set(),book=$('book');
if(!visit)try{for(const id of JSON.parse(localStorage.getItem(ledger)||'[]'))seen.add(id)}catch{}
const entryKey=(b,s)=>b.name+'/'+s.kind;
const recorded=([b,s])=>seen.has(entryKey(b,s));
const playable=worlds.filter(b=>b.culture&&b.name!=='Test Island');
for(const b of playable){
 $('pages').add(new Option(b.name,b.id));
 if(b.alien)$('contact').add(new Option(b.tradition+' · '+b.name,b.id))
}
$('contact').onchange=()=>{
 if($('contact').value)chapter(worlds[+$('contact').value])
};
function visitColony(b,view,travel){
 const people=view==='people',heart=view==='heart';
 const s=people?townView(b):b.sites.find(s=>s.kind===(heart?'center':'farm'));
 const broad=['stone','velshari','skaari','choir','arch','rem','thal'].includes(b.alien);
 const distance=(broad?10:8)*Math.max(1,.98*height/width);
 const x=b.x+s.x,z=b.y+s.z+(people?45+distance:heart?96:54);
 if(travel)arrive(x,z);else{player.x=x;player.y=z}
 yaw=0;pitch=people?.28+Math.atan((5.5-({stone:2,rem:2.6,thal:2.8}[b.alien]||3.4))/distance):heart?-.045:.045;dir=-Math.PI/2;eyes=!!vista;
 $('look').setAttribute('aria-pressed',String(eyes));$('look').title=eyes?'Third person (V)':'First person (V)'
}
function colonyPage(b){
 const area=$('colony');
 area.replaceChildren();$('contact').value=b.alien?b.id:'';
 if(!b.alien)return;
 const note=document.createElement('p');note.textContent=b.account;area.append(note);
 const farm=b.sites.find(s=>s.kind==='farm');
 for(const [key,title] of [['people','Meet the '+b.tradition],['heart',b.sites[0].name],['tech',farm.name]]){
  const button=document.createElement('button');button.textContent=title;
  button.onclick=()=>{book.close();if(Play.on)return Play.ui.note('On the voyage you go there on your own two feet.');visitColony(b,key,true)};
  area.append(button)
 }
 const exhibit=document.createElement('p');exhibit.textContent=b.tech;area.append(exhibit)
}
function record(b){
 const d=discovery(b);
 if(!d)return;
 for(const [o,s] of d.route){
  if(o!==b||Math.hypot(player.x-b.x-s.x,player.y-b.y-s.z)>152)continue;
  const id=entryKey(b,s);
  if(seen.has(id))return;
  seen.add(id);
  if(Play.on)Play.save.spirits=[...seen];
  else if(!visit)try{localStorage.setItem(ledger,JSON.stringify([...seen]))}catch{}
  $('guide').textContent='Field guide ✓'
 }
}
function lookout(b,s){
 for(const dist of [137,125,111,98,85,72]){
  const x=b.x+s.x,y=b.y+s.z+(b.name==='Heron Ring'?-dist:dist);
  if(islandAt(x,y)===b)return [x,y]
 }
 return [b.x+s.x,b.y+s.z]
}
function faceWonder(b){
 yaw=b.name==='Heron Ring'?Math.PI:0;pitch=-.088;dir=yaw-Math.PI/2
}
function chapter(b){
 const d=discovery(b),n=d.route.filter(recorded).length;
 $('pages').value=b.id;colonyPage(b);
 const spot=$('spot');
 spot.hidden=!vista;
 if(vista){
  spot.textContent='Look for the '+vista.skySpecies(b);
  spot.onclick=()=>{book.close();findFlyer(b,true)}
 }
 $('tally').textContent=playable.filter(o=>recorded([o,discovery(o).site])).length+' / '+playable.length+' spirits'+(visit?' · Preview':'');
 $('chapter').textContent=(b.alien?b.name:d.ring?'Ring passage':'Island trail')+' · '+n+'/'+d.route.length;
 $('story').textContent=d.note;
 $('entries').replaceChildren();
 Play.wild?.entries()
 for(const [o,s] of d.route){
  const btn=document.createElement('button'),tag=document.createElement('span');
  btn.textContent=(d.ring?o.name:s.name)+(s===discovery(o).site?' ★':'');
  tag.textContent=recorded([o,s])?'✓ Visited':'Travel';
  if(recorded([o,s]))btn.className='seen';
  btn.append(tag);$('entries').append(btn);
  btn.onclick=()=>{
   book.close();
   if(Play.on){Play.ui.note('On the voyage you go there on your own two feet.');return}
   arrive(...lookout(o,s));faceWonder(o);
   if(!Play.on)record(o)
  }
 }
}
$('pages').onchange=()=>chapter(worlds[+$('pages').value]);
$('shut').onclick=()=>book.close();
$('guide').onclick=()=>{
 const b=islandAt(player.x,player.y);
 chapter(b?.culture?b:worlds[+$('pages').value]);
 if(vista?.visitors)refreshVisitors();
 $('guide').textContent='Field guide';book.showModal();book.scrollTop=0
};
function toggle(){stop();atlas=!atlas;setProjection(true);document.body.classList.toggle('atlas',atlas);$('chartlabel').textContent=atlas?'Close':'Chart';dirty=true}
$('chart').onclick=toggle;
addEventListener('keydown',e=>{
 if(book.open)return;
 const k=e.key.toLowerCase();
 if(atlas&&(e.target===$('voyages')||e.target===$('quality')||e.target===$('style'))&&k!=='escape')return;
 if(k==='m'||(k==='escape'&&atlas)){if(!e.repeat)toggle();return}
 if(atlas)return;
 if(e.code==='Space'&&!book.open){e.preventDefault();if(!e.repeat)jump();return}
 if(['w','a','s','d','q','e','shift','arrowup','arrowdown','arrowleft','arrowright'].includes(k)){e.preventDefault();held.add(k)}
 if(k==='+'||k==='=')changeZoom(1.25);if(k==='-')changeZoom(.8);
});
addEventListener('keyup',e=>held.delete(e.key.toLowerCase()));
const down=(a,b)=>Number(held.has(a)||held.has(b));
Play.rollInput=(forward=false)=>{
 const x=dx+down('d','arrowright')-down('a','arrowleft'),z=dy+down('s','arrowdown')-down('w','arrowup');
 if(Math.hypot(x,z)<.1){const sign=forward?1:-1;return[sign*Math.cos(dir),sign*Math.sin(dir)]}
 const i=Math.atan2(z,x),h=priorInput===null||Math.abs(angleDelta(i-priorInput))>(pointer!==null?.24:0)?yaw:heading;
 return Play.steer([x*Math.cos(h)-z*Math.sin(h),x*Math.sin(h)+z*Math.cos(h)])
};
let yaw=0,pitch=.185,eyes=false,vista=null,drag=null;
const canvas=$('vista');
setTimeout(()=>{$('tip').hidden=true},6500);
function fallback(){
 // A phone that can't draw the realistic look goes back to the painted one before giving up on 3D.
 try{
  const link=new URLSearchParams(location.search),key='pirate-next.look';
  if(!link.has('flat')&&(link.get('look')||localStorage.getItem(key))==='real'){
   localStorage.setItem(key,'painted');save();link.set('look','painted');location.replace(location.pathname+'?'+link);return
  }
 }catch{}
 $('operate').hidden=true;$('guests').hidden=true;$('voice').hidden=true;vista=null;canvas.hidden=true;$('look').hidden=true;document.body.classList.remove('vista');
 $('tip').textContent='2D mode · Drag below to move';yaw=0;dirty=true
}
try{
 if(!new URLSearchParams(location.search).has('flat')){
  vista=window.makeVista(canvas);canvas.hidden=false;$('look').hidden=false;document.body.classList.add('vista');
  $('tip').textContent='Drag below to move · Drag above to look · Right drag with a mouse';
 }
}catch(err){console.warn('Using overhead view',err);fallback()}
const qualityKey='pirate-next.quality.v1';
const quality=$('quality');
if(vista){
 try{
  const saved=localStorage.getItem(qualityKey);
  if(['lite','balanced','ultra'].includes(saved)){quality.value=saved;vista.quality(saved)}
 }catch{}
 quality.onchange=()=>{
  if(!vista)return;
  vista.quality(quality.value);
  try{localStorage.setItem(qualityKey,quality.value)}catch{}
  quality.blur()
 }
}
// The look is chosen before the scenery is built, so a change reloads the page where you stand.
const lookKey='pirate-next.look';
const style=$('style');
if(vista){
 const link=new URLSearchParams(location.search);
 try{style.value=(link.get('look')||localStorage.getItem(lookKey))==='real'?'real':'painted'}catch{}
 style.onchange=()=>{
  try{localStorage.setItem(lookKey,style.value)}catch{}
  save();link.set('look',style.value);
  // The link only needs to carry the look when the browser won't remember it.
  try{if(localStorage.getItem(lookKey)===style.value)link.delete('look')}catch{}
  const query=link.toString(),next=query?'?'+query:'';
  if(next===location.search)location.reload();else location.replace(location.pathname+next)
 }
}
function refreshVisitors(){
 const now=(performance.now()+shift)/1000;
 for(const [i,o] of vista.visitors.list.entries()){
  $('guests').options[i+1].text=o.name+' · '+vista.visitors.where(o,now)
 }
}
if(vista?.visitors){
 const menu=$('guests');
 menu.hidden=false;
 for(const o of vista.visitors.list)menu.add(new Option(o.name+' · '+worlds[o.id].name,o.id));
 menu.onchange=()=>{
  if(!vista||!menu.value)return;
  const o=vista.visitors.list.find(e=>e.id===+menu.value);
  menu.value='';book.close();meetVisitor(o,true)
 }
}
function findFlyer(b,travel){
 const s=townView(b),ring=b.name.endsWith(' Ring'),sign=b.name==='Heron Ring'?-1:1;
 const x=b.x+(ring?4:s.x),y=b.y+(ring?sign*130:s.z+48);
 if(travel)arrive(x,y);
 else{player.x=x;player.y=y}
 yaw=sign===1?0:Math.PI;pitch=.12;eyes=true;dir=yaw-Math.PI/2;
 $('look').setAttribute('aria-pressed','true');$('look').title='Third person (V)'
}
function meetVisitor(o,travel){
 const pose=vista.visitors.meet(o,(performance.now()+shift)/1000,true);
 if(travel)arrive(pose.x,pose.y);
 else{player.x=pose.x;player.y=pose.y}
 yaw=pose.yaw;pitch=pose.pitch;eyes=true;dir=yaw-Math.PI/2;
 $('look').setAttribute('aria-pressed','true');$('look').title='Third person (V)'
}
canvas.addEventListener('webglcontextlost',fallback);
function changeView(){
 if(!vista||atlas)return;eyes=!eyes;$('look').setAttribute('aria-pressed',String(eyes));
 $('look').title=eyes?'Third person (V)':'First person (V)'
}
$('look').onclick=changeView;
addEventListener('keydown',e=>{if(!e.repeat&&e.key.toLowerCase()==='v')changeView()});
pad.hidden=!touchGame;
if(touchGame){
 $('tip').textContent='Move with stick · Swipe to look · Pinch to zoom';
 pad.onpointerdown=event=>{
  if(atlas||pointer!==null)return;
  const e=gamePoint(event),box=pad.getBoundingClientRect();
  const center=gamePoint({clientX:box.left+box.width/2,clientY:box.top+box.height/2});
  baseX=center.clientX;baseY=center.clientY;stickRadius=pad.offsetWidth*.31;
  pointer=e.pointerId;priorInput=null;pad.setPointerCapture(pointer);steer(e);
  $('tip').hidden=true
 };
 pad.onpointermove=e=>{if(pointer===e.pointerId)steer(gamePoint(e))};
 pad.onpointerup=pad.onpointercancel=pad.onlostpointercapture=e=>{if(pointer===e.pointerId)releaseStick()};
 // Pointer activation is immediate. Its compatibility click must never
 // request another jump; preserve device-independent keyboard activation.
 $('jump').onpointerdown=e=>{e.preventDefault();jump()};
 $('jump').onclick=e=>{if(!e.detail&&!e.pointerType&&!e.sourceCapabilities?.firesTouchEvents)jump()}
}
canvas.addEventListener("contextmenu",e=>e.preventDefault());
for(const surface of [canvas,screenCanvas]){
 surface.onpointerdown=event=>{
  const e=gamePoint(event);
  if(atlas){startMap(e);return}
  // Assign each contact once. Crossing the midpoint never changes its role.
  const look=touchGame||e.pointerType==='touch'||e.button===2||e.button===1||pointer!==null||
    (e.pointerType==='mouse'&&(e.shiftKey||held.size>0));
  // Only contacts on the view count. A thumb steering on the pad stays independent.
  if(drag&&e.pointerType==='touch'&&vista&&!eyes&&!pinch){
   surface.setPointerCapture(e.pointerId);
   pinch={id:e.pointerId,x:e.clientX,y:e.clientY,d:Math.hypot(drag.x-e.clientX,drag.y-e.clientY)};
   return
  }
  if(look&&(drag||(!vista&&!touchGame)))return;
  surface.setPointerCapture(e.pointerId);$('tip').hidden=true;
  if(look){drag={id:e.pointerId,x:e.clientX,y:e.clientY};return}
  pointer=e.pointerId;baseX=e.clientX;baseY=e.clientY;
  pad.style.left=baseX+'px';pad.style.top=baseY+'px';pad.hidden=false;stickRadius=pad.offsetWidth*.31;priorInput=null;steer(e)
 };
 surface.onpointermove=event=>{
  const e=gamePoint(event);
  if(atlas){moveMap(e);return}
  if(e.pointerId===pointer)steer(e);
  if(pinch){
   const point=e.pointerId===drag.id?drag:e.pointerId===pinch.id?pinch:null;
   if(point){
    point.x=e.clientX;point.y=e.clientY;
    const d=Math.hypot(drag.x-pinch.x,drag.y-pinch.y);
    if(d>12&&pinch.d>12)changeZoom(d/pinch.d);
    pinch.d=d
   }
   return
  }
  if(drag?.id!==e.pointerId)return;
  if(!vista){
   peekX=clamp(peekX+e.clientX-drag.x,-width*.36,width*.36);
   peekY=clamp(peekY+e.clientY-drag.y,-height*.32,height*.32);
   dirty=true
  }else{
   yaw+=(e.clientX-drag.x)*.006;pitch=clamp(pitch+(e.clientY-drag.y)*.005,-.58,1.39);
  }
  drag.x=e.clientX;drag.y=e.clientY;
 };
 surface.onpointerup=surface.onpointercancel=surface.onlostpointercapture=event=>{
  const e=gamePoint(event);
  if(atlas){endMap(e);return}
  if(e.pointerId===pointer){releaseStick();dirty=true}
  if(e.pointerId===pinch?.id){pinch=null;hold=.45}
  else if(e.pointerId===drag?.id){drag=pinch;pinch=null;hold=.45}
 };
}
canvas.onwheel=e=>{e.preventDefault();changeZoom(e.deltaY<0?1.12:1/1.12)};
const sailControl=$('sail'),sailRange=$('sail-range'),helmTrim=$('helm-trim');
function paintSail(){
 const helm=Play.helm,label=helm.label();
 sailRange.value=String(Math.round(helm.sail*50));
 sailRange.setAttribute('aria-valuetext',label);
 sailControl.style.setProperty('--best',Math.round(helm.best*50)+'%');sailControl.style.setProperty('--best-value',String(helm.best/2));
 helmTrim.style.setProperty('--trim',String(1-helm.sail/2));helmTrim.style.setProperty('--sail-fill',String(helm.sail/2));helmTrim.setAttribute('aria-valuenow',String(Math.round(helm.sail*50)));
}
sailRange.oninput=()=>{Play.helm.setSail(Number(sailRange.value)/50);paintSail()};
sailRange.onpointerdown=e=>e.stopPropagation();
sailRange.onchange=()=>Play.sound('tap');
// Wheel touch owns its own pointer; the camera and both gun buttons retain independent contacts.
// All coordinates use the same rotated phone coordinate transform as the walking stick.
const helmRoot=$('helm-touch'),helmWheel=$('helm-wheel'),helmAnchor=$('helm-anchor'),helmRing=$('helm-ring');
let wheelPointer=null,wheelStart=0,wheelHubX=null,wheelValue=0,helmLeft=null,trimPointer=null,trimStop=null,heldGuns=0;const cancelGuns=[];
const helmActive=()=>!!(touchGame&&Play.ship?.aboard&&!Play.ship.deck&&!Play.ship.trip&&!Play.ship.moor&&!Play.cave&&!Play.land()&&!atlas&&!book.open&&!Play.busy());
function wheelPaint(value){wheelValue=clamp(value,-1,1);helmWheel.style.setProperty('--wheel',(wheelValue*75)+'deg');helmWheel.setAttribute('aria-valuenow',String(Math.round(wheelValue*100)))}
function wheelCancel(){const id=wheelPointer;wheelPointer=null;wheelHubX=null;helmWheel.classList.add('returning');wheelPaint(0);if(id!==null&&helmWheel.hasPointerCapture(id))helmWheel.releasePointerCapture(id)}
function cancelTrim(){const id=trimPointer;trimPointer=null;trimStop=null;if(id!==null&&helmTrim.hasPointerCapture(id))helmTrim.releasePointerCapture(id)}
Play.helmTouch={active:helmActive,cancel:()=>{wheelCancel();cancelTrim();for(const cancel of cancelGuns)cancel();Play.sea?.aim(null)},get rudder(){return wheelValue}};
function localHelmPoint(e,el){const r=el.getBoundingClientRect(),p=gamePoint(e),c=gamePoint({clientX:r.left+r.width/2,clientY:r.top+r.height/2});return {x:p.clientX-c.clientX,y:p.clientY-c.clientY}}
helmWheel.onpointerdown=e=>{if(!helmActive()||wheelPointer!==null)return;const p=localHelmPoint(e,helmWheel);e.preventDefault();e.stopPropagation();wheelPointer=e.pointerId;wheelHubX=Math.hypot(p.x,p.y)<23?p.x:null;wheelStart=Math.atan2(p.x,-p.y);helmWheel.classList.remove('returning');helmWheel.setPointerCapture(e.pointerId)};
helmWheel.onpointermove=e=>{if(e.pointerId!==wheelPointer)return;const p=localHelmPoint(e,helmWheel);if(wheelHubX!==null){wheelPaint((p.x-wheelHubX)/48);return}const a=Math.atan2(p.x,-p.y);wheelPaint(wheelValue+Math.atan2(Math.sin(a-wheelStart),Math.cos(a-wheelStart))/1.65);wheelStart=a};
helmWheel.onpointerup=helmWheel.onpointercancel=helmWheel.onlostpointercapture=e=>{if(e.pointerId===wheelPointer)wheelCancel()};
function touchTrim(e){const p=localHelmPoint(e,helmTrim),r=helmTrim.getBoundingClientRect(),height=sideways?r.width:r.height,t=clamp(.5-p.y/Math.max(1,height-54),0,1),stop=[0,.5,1].find(v=>Math.abs(v-t)<.045),value=stop??t;if(stop!==undefined&&stop!==trimStop){Play.sound('tap');if(Play.combatOptions?.vibration)try{navigator.vibrate(15)}catch{}}trimStop=stop;Play.helm.setSail(value*2);paintSail()}
helmTrim.onpointerdown=e=>{if(!helmActive()||trimPointer!==null)return;e.preventDefault();e.stopPropagation();trimPointer=e.pointerId;helmTrim.setPointerCapture(e.pointerId);touchTrim(e)};
helmTrim.onpointermove=e=>{if(e.pointerId===trimPointer)touchTrim(e)};
helmTrim.onpointerup=helmTrim.onpointercancel=helmTrim.onlostpointercapture=e=>{if(e.pointerId===trimPointer)cancelTrim()};
// The last native touch ending/cancelling must release a captured rudder,
// even if a rotated viewport retargets a pointer-cancel away from the wheel.
for(const type of ['touchend','touchcancel'])document.addEventListener(type,e=>{if(e.touches.length===0){if(wheelPointer!==null)wheelCancel();if(trimPointer!==null)cancelTrim()}},{capture:false,passive:true});
helmTrim.onkeydown=e=>{if(!['ArrowUp','ArrowDown','Home','End'].includes(e.key))return;e.preventDefault();Play.helm.setSail(e.key==='Home'?0:e.key==='End'?2:Play.helm.sail+(e.key==='ArrowUp'?.2:-.2));paintSail()};
helmWheel.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();wheelPaint(e.key==='ArrowLeft'?-1:1)}};
helmWheel.onkeyup=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key))wheelCancel()};
helmAnchor.onclick=()=>Play.helm.toggleAnchor();
$('helm-swap').onclick=()=>{Play.helmTouch.cancel();helmLeft=!(helmLeft??Play.combatOptions?.left??false);document.body.classList.toggle('helm-left',helmLeft)};
// Each gun button owns its own pointer so it can fire while the other thumb steers.
for(const b of helmRing.querySelectorAll('button')){
 let gunPointer=null;cancelGuns.push(()=>{const id=gunPointer;if(id!==null)heldGuns=Math.max(0,heldGuns-1);gunPointer=null;b.classList.remove('aiming');if(id!==null&&b.hasPointerCapture(id))b.releasePointerCapture(id)});
 b.onpointerdown=e=>{if(!helmActive()||gunPointer!==null||e.button!==0)return;e.preventDefault();e.stopPropagation();gunPointer=e.pointerId;heldGuns++;b.setPointerCapture(e.pointerId);b.classList.add('aiming');Play.sea.aim(b.dataset.side)};
 b.onpointermove=e=>{if(e.pointerId!==gunPointer)return;const on=b.contains(document.elementFromPoint(e.clientX,e.clientY));b.classList.toggle('aiming',on);Play.sea.aim(on?b.dataset.side:null)};
 b.onpointerup=e=>{if(e.pointerId!==gunPointer)return;e.preventDefault();e.stopPropagation();heldGuns=Math.max(0,heldGuns-1);gunPointer=null;b.classList.remove('aiming');Play.sea.aim(null);if(helmActive()&&b.contains(document.elementFromPoint(e.clientX,e.clientY)))Play.sea.fire(b.dataset.side)};
 b.onpointercancel=b.onlostpointercapture=e=>{if(e.pointerId===gunPointer){heldGuns=Math.max(0,heldGuns-1);gunPointer=null;b.classList.remove('aiming');Play.sea.aim(null)}};
 b.onclick=e=>{if(e.detail===0&&helmActive())Play.sea.fire(b.dataset.side)}; // keyboard/accessibility activation
}
function paintHelmTouch(){const active=helmActive();helmRoot.hidden=!active;document.body.classList.toggle('helm-touch',active);if(!active){if(wheelPointer!==null||wheelValue)wheelCancel();if(trimPointer!==null)cancelTrim();for(const cancel of cancelGuns)cancel();if(Play.sea.aimSector)Play.sea.aim(null);return}
 document.body.classList.toggle('helm-left',helmLeft??Play.combatOptions?.left??false);
 // The circular base stays fixed inside the safe area; only the four sectors orbit.
 // A captured gun keeps its position under the thumb until released, even while steering.
 if(!heldGuns){const angle=angleDelta(Play.ship.course+Math.PI/2-yaw),cs=Math.cos(angle),sn=Math.sin(angle);
  helmRing.style.setProperty('--heading',angle+'rad');
  for(const [i,e] of Array.from(helmRing.children).slice(0,4).entries()){
   const [x,y]=[[-40,0],[0,-42],[40,0],[0,42]][i];e.style.setProperty('--pos-x',(x*cs-y*sn)+'px');e.style.setProperty('--pos-y',(x*sn+y*cs)+'px')
  }
 }
 helmAnchor.setAttribute('aria-label',Play.helm.anchor?'Lift anchor':'Drop anchor');helmAnchor.classList.toggle('raised',Play.helm.anchor);
 for(const b of helmRing.querySelectorAll('button')){const q=Play.sea.sideState(b.dataset.side);b.classList.toggle('ready',q.ready);b.classList.toggle('reloading',q.reload>0);b.setAttribute('aria-disabled',String(!q.ready));b.style.setProperty('--progress',Math.round((1-q.reload/Math.max(.01,1.35-.14*Play.save.gear.cannon))*100)+'%');b.textContent=String(q.count)}
}

function travelFactor(b,x,y,dx,dy){
 if(Play.wade?.(x,y))return .51;
 planRoads(b);
 const u=x-b.x,v=y-b.y;
 const path=quay(b,u,v)||roadDistance(b,u,v)<=6||b.sites.some(s=>Math.hypot(u-s.x,v-s.z)<45&&s.kind!=='center');
 const slope=vista?Math.min(1,vista.grade(b,x,y,dx,dy)):0;
 if(path)return 1.04+.02*b.paving-.09*slope;
 const drag=b.biome==='marsh'?.23:b.cold?.17:b.dry?.14:b.wet?.12:b.biome==='bamboo'?.09:0;
 return Math.max(.55,1-drag-.35*slope)
}
// Phase follows distance actually covered, including wall slides and soft steps.
function stride(distance,dt){
 groundSpeed=dt?distance/dt:0;
 const run=clamp((groundSpeed-7)/25,0,1);
 gait+=TAU*Math.min(distance/(4.96+14.34*run),dt*2.72)
}
// Take the shortest turn astern of the actual course. A finger dragging the view
// (and the brief release grace) owns yaw; otherwise it returns smoothly behind.
function followHelmCourse(ship,dt){
 hold=Math.max(0,hold-dt);if(drag||hold||eyes)return;
 const d=angleDelta(ship.course+Math.PI/2-yaw),a=clamp(d*(1-Math.exp(-6*dt)),-3.5*dt,3.5*dt);
 if(Math.abs(a)>.00001){yaw+=a;dirty=true}
}
// Start and reverse with a short planted acceleration, never leftover
// momentum. Average the exponential ramp over dt to stay frame-rate neutral.
function groundDriveStep(previous,x,z,dt){
 const length=Math.hypot(x,z);
 if(length<.0001||dt<=0)return {gain:0,level:.42,x:0,z:0};
 x/=length;z/=length;
 let level=previous?.level??.42;
 if(previous){
  const dot=clamp(previous.x*x+previous.z*z,-1,1);
  if(dot<.35)level=Math.min(level,.42+.58*(dot+1)/1.35);
 }
 const t=dt/.13,e=Math.exp(-t);
 return {x,z,level:1-(1-level)*e,gain:1-(1-level)*(-Math.expm1(-t))/t};
}
function step(dt,time){
 const previousDrive=groundDrive;groundDrive=null;groundSpeed=0;
 Play.wallStop=false;
 if(atlas)return;
 if(Play.staticFight?.held()){walking=false;dirty=true;return}
 if(Play.air?.on){
  // In the air the stick means what it means on the ground, and the eye comes round the same way.
  let x=dx+down('d','arrowright')-down('a','arrowleft'),y=dy+down('s','arrowdown')-down('w','arrowup');const turn=Number(held.has('e'))-Number(held.has('q'));hold=Math.max(0,hold-dt);if(turn)yaw+=dt*1.85*turn;
  [x,y]=[x*Math.cos(yaw)-y*Math.sin(yaw),x*Math.sin(yaw)+y*Math.cos(yaw)];const l=Play.effort=Math.min(1,Math.hypot(x,y));
  if(l>.2&&!drag&&!hold)yaw+=clamp(angleDelta(Math.atan2(x,-y)-yaw),-1.2,1.2)*dt*1.1*l;
  if(Play.air.advance(dt,[x,y]))return
 }
 if(Play.knockAdvance?.(dt)||Play.cloudAdvance?.(dt))return;
 if(Play.strayBusy?.()||Play.lowstar?.action?.mode==='tilt'||Play.duskpool?.action||Play.eightwake?.action||Play.driftgrain?.form||Play.highreach?.action?.mode==='leap'){walking=false;dirty=true;return}
 if((Play.on||Play.roam)&&Play.busy()){bufferedMotion=Play.motion=null;Play.rollCancel?.();Play.springCancel?.();walking=false;return}
 if(!vista&&!drag&&(peekX||peekY)){
  peekX*=Math.exp(-dt*8);peekY*=Math.exp(-dt*8);
  if(Math.hypot(peekX,peekY)<.4)peekX=peekY=0;
  dirty=true
 }
 const ship=vista&&!visit&&!Play.cave?Play.ship:null;
 if(ship){
  if(ship.trip&&!ship.trip.walked){if(!Play.on){Play.near=null;$('act').hidden=true}ship.cross(dt);return}
  ship.sync();
  if(!Play.on){Play.near=null;ship.prompt();const act=$('act');act.hidden=!Play.near;if(Play.near)act.textContent=Play.near.label}
 }
 advanceMotion();
 if(jumpTime){
  jumpTime=(Play.cave?.plan?.boarding||islandAt(player.x,player.y))?Math.max(0,jumpTime-dt):0;dirty=true;
  if(!jumpTime){if(!Play.dodge&&!Play.cutlassActive?.())Play.motionMark('land');advanceMotion()}
 }
 if((Play.on||Play.roam)&&Play.rollAdvance?.(dt))return;
 if(Play.springAdvance?.(dt))return;
 if(Play.on&&(Play.vault||Play.ride)){walking=false;dirty=true;return}
 if(helmActive()){const rudder=wheelValue;const course=ship.course+rudder*1.12;ship.sail(dt,Math.cos(course),Math.sin(course),time,rudder);followHelmCourse(ship,dt);return}
 if(ship?.aboard&&!ship.deck&&!ship.trip&&pointer===null&&!dx&&!dy){
  const trim=down('w','arrowup')-down('s','arrowdown'),rudder=down('d','arrowright')-down('a','arrowleft');
  if(trim)Play.helm.trimBy(trim*dt*.96);
  const course=ship.course+rudder*1.12;
  ship.sail(dt,Math.cos(course),Math.sin(course),time);
  followHelmCourse(ship,dt);
  return
 }
 let x=dx+down('d','arrowright')-down('a','arrowleft'),y=dy+down('s','arrowdown')-down('w','arrowup');
 const length=Math.hypot(x,y),turn=Number(held.has('e'))-Number(held.has('q'));
 hold=Math.max(0,hold-dt);
 if(vista&&turn){yaw+=dt*1.85*turn;hold=.45}
 if(!length&&ship?.trip){priorInput=null;ship.plankWalk(dt,0,0);return}
 if(!length&&ship?.aboard&&ship.deck){priorInput=null;ship.deckWalk?.(dt,0,0,time);return}
 if(!length){Play.stride=Play.effort=0;flatBearing=1;priorInput=null;if(walking){walking=false;save();dirty=true}return}
 if(vista){
  // Reorient on intentional direction changes. A steady thumb keeps
  // its world bearing while the camera catches up, even with touch noise.
  const input=Math.atan2(y,x);
  const joystick=pointer!==null;
  const change=priorInput===null?0:Math.abs(angleDelta(input-priorInput));
  // Locked on: the stick is always meant from where the eye looks now, so sideways walks a circle round the enemy.
  const locked=!!Play.focus?.lock;
  if(locked){heading=Play.focus.facing();priorInput=input}
  else if(priorInput===null||change>(joystick?.24:0)||(!joystick&&(turn||drag))){
   heading=yaw;priorInput=input;
   if(joystick&&change>.24)hold=Math.max(hold,.16)
  }
  [x,y]=[x*Math.cos(heading)-y*Math.sin(heading),x*Math.sin(heading)+y*Math.cos(heading)];
  // A deck or gangway is a small, fixed space: do not swing the view around
  // just because the player steps sideways or backs down the plank.
  if(!drag&&!hold&&!turn&&!locked&&!ship?.trip&&(!ship?.deck||['stairs','hold'].includes(ship.deck.level))){
   const delta=angleDelta(Math.atan2(x,-y)-yaw);
   const cap=dt*2.25*Math.min(1,length*2);
   yaw+=clamp(delta*(1-Math.exp(-1.85*dt)),-cap,cap)
  }
 }
 if(!vista){x*=flatBearing;y*=flatBearing}
 if(!touched){touched=true;$('tip').hidden=true}
 // On the plank the way you came aboard keeps its sense, also where the water turns left and right round.
 if(ship?.trip){if(ship.trip.flip){x=-x;y=-y}}else if(Play.on)[x,y]=Play.steer([x,y]);
 if(ship?.trip){ship.plankWalk(dt,x,y);return}
 if(ship?.aboard){if(!ship.deckWalk?.(dt,x,y,time))ship.sail(dt,x,y,time);return}
 if(ship?.stepOn?.(x,y))return;
 walking=true;dir=Math.atan2(y,x);dirty=true;
 const foot=ship?Play.land():islandAt(player.x,player.y),pace=Play.on?Play.pace(foot,Math.min(1,Math.hypot(x,y)),dt):1;
 const ox=player.x,oy=player.y;
 if(Play.knockRoofStep?.(x,y,dt/Math.max(1,length))){stride(Math.hypot(player.x-ox,player.y-oy),dt);return}
 if(Play.on&&Play.cave){
  const u=(Play.cave.plan?.flag==='needlefin'?(Play.cave.plan.visitorHold?11:16):Play.cave.ownShip?15:43)*pace/Math.max(1,length),m=Play.me();
  Play.walkBelow(x*u,y*u,dt);stride(Play.far(m.x,m.z),dt);return
 }
 if(!vista||!foot)gait+=dt*14*Math.min(1,length);
 // Deck/plank/helm/cave/ride and special flight already returned above.
 const ordinary=!!(vista&&foot&&!jumpTime&&!Play.knockPerch);
 const prev=ordinary&&previousDrive?.foot===foot&&Math.hypot(ox-previousDrive.px,oy-previousDrive.pz)<2?previousDrive:null;
 const drive=ordinary?groundDriveStep(prev,x,y,dt):null;
 const v=dt*(foot?(vista?43:105)*travelFactor(foot,player.x,player.y,x/length,y/length):(vista?202:330))*pace/Math.max(1,length)*(drive?.gain??1);
 const next=seaPosition(player.x+x*v,player.y+y*v);
 if(ship&&foot&&Play.footAt(next.x,next.y)!==foot){
  ship.edge();walking=false;return
 }
 if(next.crossed){
  if(!vista||!vista.blocked(next.x,next.y)&&(!Play.strayFootClear||Play.strayFootClear(next.x,next.y))){
   Play.moveFeet(next.x,next.y);dir+=PI;
   if(vista){heading+=PI;yaw+=PI}else flatBearing*=-1
  }
  save();return
 }
 const X=next.x,Y=next.y;
 if(vista&&foot){
  // Each checked position is also the origin of the next probe so that
  // level-aware walls, ramps and castle stairs use the current foot level.
  // Prefer the intended diagonal; slide along a clear axis when obstructed.
  const n=Math.max(1,Math.ceil(Math.hypot(X-ox,Y-oy)/.35)),sx=(X-ox)/n,sz=(Y-oy)/n;
  const clear=(u,w)=>(!ship||Play.footAt(u,w)===foot)&&!vista.blocked(u,w)&&(!Play.strayFootClear||Play.strayFootClear(u,w))&&(!Play.plumbFight||Play.plumbFight.canMove(Play.me(),{x:u,z:w}));
  for(let i=0;i<n;i++){
   const px=player.x,pz=player.y;
   if(clear(px+sx,pz+sz))Play.moveFeet(px+sx,pz+sz);
   else if(Math.abs(sx)>.00001&&clear(px+sx,pz))Play.moveFeet(px+sx,pz);
   else if(Math.abs(sz)>.00001&&clear(px,pz+sz))Play.moveFeet(px,pz+sz);
   else break;
  }
 }else{
  if(!vista||(!ship||Play.footAt(X,player.y)===foot)&&!vista.blocked(X,player.y)&&(!Play.strayFootClear||Play.strayFootClear(X,player.y)))Play.moveFeet(X,player.y);
  if(!vista||(!ship||Play.footAt(player.x,Y)===foot)&&!vista.blocked(player.x,Y)&&(!Play.strayFootClear||Play.strayFootClear(player.x,Y)))Play.moveFeet(player.x,Y);
 }
 Play.wallStop=!!(vista&&foot&&v>0&&player.x===ox&&player.y===oy);
 if(drive&&!Play.wallStop)groundDrive={...drive,foot,px:player.x,pz:player.y};
 if(vista&&foot){
  const before=gait;
  stride(Math.hypot(player.x-ox,player.y-oy),dt);
  if(ship&&Math.floor(before/PI)!==Math.floor(gait/PI)&&Play.wade(player.x,player.y)){
   vista.stage.burst(player.x,.2,player.y,6,'#d3f9ff',3,5,.43)
  }
 }
 if(time>saveAt){save();saveAt=time+2000}
}
function stroke(color,w,...pts){c.beginPath();for(let i=0;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);c.strokeStyle=color;c.lineWidth=w;c.stroke()}
function fill(color,...pts){c.beginPath();for(let i=0;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);c.fillStyle=color;c.fill()}
function oval(x,y,w,h,color){c.fillStyle=color;c.beginPath();c.ellipse(x,y,w,h,0,0,TAU);c.fill()}
function avatar(land){
 c.save();c.translate(width/2+peekX,height/2+peekY);c.lineCap=c.lineJoin='round';
 if(land){
  oval(0,1,15,5,'#06283466');c.translate(0,-jumpHeight()*10);const f=walking?Math.cos(gait):.72;
  for(const [color,w] of [['#fffada',7],['#172436',3.6]]){
   stroke(color,w,-9*f,0,0,-13,9*f,0);stroke(color,w,0,-13,0,-26);stroke(color,w,-10*f,-15,0,-23,10*f,-15)
  }
  oval(0,-32,9,9,'#fffada');oval(0,-32,7.3,7.3,'#142437');
  oval(2,-32,1,1.5,'white');oval(5,-32,1,1.5,'white');
  stroke('#b72c22',4,-6,-25,5,-25);fill('#ee4622',-3,-26,-17,-23,-13,-19);
  fill('#5c321a',-9,-52,9,-52,0,-43);fill('#ffdf5c',-7,-52,7,-52,0,-45)
 }else{
  c.rotate(dir);
  if(walking)for(let i of [-1,1]){stroke('#b0ffffbb',2,11,i*8,-15,i*14,-38,i*19);stroke('#ecffffa6',2,-20,i*4,-42,i*6)}
  oval(0,2,25,12,'#082e5099');
  fill('#542e20',27,0,8,-12,-19,-11,-24,0,-19,11,8,12);fill('#d99143',23,0,6,-9,-17,-8,-20,0,-17,8,6,9);
  stroke('#5c331a',3,-20,0,24,0);stroke('#673514',3,-9,-16,-9,16);
  fill('#fff4c3',-10,-16,7,-11,13,0,7,12,-10,16,-5,0);fill('#e14729',-5,-14,0,-13,5,0,0,13,-5,14,0,0);
  fill('#fffde4',11,-8,24,0,11,8,15,0);fill('#ed3d28',-10,-15,-25,-14,-11,-7)
 }
 c.restore()
}
function label(s,x,y,size){
 c.font='bold '+size+'px Georgia';c.textAlign='center';c.lineJoin='round';c.strokeStyle='#073447';c.lineWidth=4;c.strokeText(s,x,y);c.fillStyle='#fff3c8';c.fillText(s,x,y)
}
function scene(){
 const {x,y}=player,land=islandAt(x,y),z=zoom*clamp(Math.min(width,height)/610,.71,1.23);
 const left=x-(width/2+peekX)/z,top=y-(height/2+peekY)/z,right=x+width/2/z,bottom=y+height/2/z;
 c.save();c.scale(z,z);c.translate(-left,-top);
 c.fillStyle=water;c.fillRect(left,top,width/z+2,height/z+2);
 for(const {low,high} of belts){
  c.fillStyle='#52ffcd55';c.fillRect(left,low,right-left,high-low);
  for(const yy of [low,high])stroke('#fff1ab',4/z,left,yy,right,yy)
 }
 const visible=worlds.filter(b=>b.x+1.24*b.w+90>left&&b.x-1.24*b.w-90<right&&b.y+1.24*b.h+90>top&&b.y-1.24*b.h-90<bottom);
 for(const b of visible){const t=paint(b);c.drawImage(t.img,b.x-t.w/2,b.y-t.h/2,t.w,t.h)}
 c.restore();
 for(const b of visible)if(b!==land&&b.type!=='ridge'&&Math.abs((b.x-x)*z)<width/2-58)label(b.name,(b.x-left)*z,(b.y-top-b.h*1.14)*z-9,16);
 avatar(land);
 hud(x,y,land)
}
$('operate').onclick=()=>{if(vista?.action)vista.operate()};
function hud(x,y,land){
 paintHelmTouch();
 sailControl.hidden=!!land||!Play.ship.aboard||!!Play.ship.trip||!!Play.ship.moor||!!Play.ship.deck||!!Play.cave;
 if(!sailControl.hidden)paintSail();
 $('jump').hidden=!touchGame||!land||!!Play.cave?.ownShip||!!Play.cave?.interior&&Play.cave.level!=='deck';
 if(!land)jumpTime=0;
 const sight=land?.sites.find(s=>Math.hypot(x-land.x-s.x,y-land.y-s.z)<(s.kind==='capital'?290:s.kind==='port'?225:158));
 const belt=!land&&beltAt(y);
 $('location').classList.toggle('still',!!belt);
 const name=Play.cave?.plan?.visitor?Play.cave.name:Play.cave?.plan?.boarding?Play.cave.name:Play.cave?.ownShip?Play.cave.name:Play.ship?.deck||Play.ship?.trip?.walked?'Your ship':land?land.name:belt?belt.name:'Open water',region=Play.cave?.interior&&Play.cave.level!=='deck'?({quay:'Your ship',bridge:'Between the ships',command:'Visiting ship · Quarterdeck',commandStairs:'Visiting ship · Quarterdeck'}[Play.cave.level]||(Play.cave.interior.open?'Fishing boat':'Visiting ship · Below deck')):Play.cave?.plan?.visitorHold?'Visiting ship · Below deck':Play.cave?.plan?.visitor?'Visiting ship · On deck':Play.cave?.plan?.boarding?'Enemy ship · On deck':Play.cave?.ownShip?'Your ship · Below deck':Play.ship?.trip?.walked?'On the plank':Play.ship?.deck?.climb?'Climbing the mast':Play.ship?.deck?.level==='lookout'?'At the masthead':Play.ship?.deck?'On deck':belt?'Still waters · '+Math.round(stillWaterDrive(y)*100)+'% wind drive':(!atlas&&vista?.visitor)||(sight?sight.name:regionAt(x,y))+' · '+(land?'On foot':'Sailing');
 if(vista&&!atlas){
  const button=$('operate');
  if(button.hidden===!!vista.action)button.hidden=!vista.action;
  if(vista.action){
   if(button.textContent!==vista.action)button.textContent=vista.action;
   $('tip').hidden=true
  }
  const voice=$('voice');let line=vista.visitor&&!Play.fighting?.()&&vista.visitors.current?.line;
  // On a voyage nobody repeats himself all day: a line stands for as long as it takes to read, and comes again after a minute.
  if(Play.on&&line){const now=performance.now(),h=Play.heard||={};let q=h[line];if(!q||now-q>60000)q=h[line]=now;if(now-q>3200+line.length*45||Play.foes?.some(f=>!f.asleep&&Play.far(f.x,f.z)<40))line=''}
  if(line&&voice.textContent!==line)voice.textContent=line;
  if(voice.hidden===!!line)voice.hidden=!line;
  if(line)$('tip').hidden=true
 }
 if($('place').textContent!==name)$('place').textContent=name;
 if($('region').textContent!==region)$('region').textContent=region;
 if(vista)$('compass').style.transform='rotate('+(-yaw)+'rad)';
}
let mapZoom=1,panX=0,panY=0,project,chartDrag=null;
function setProjection(round){
 globe=round;project=null;resetMap();
 $('projection').textContent=globe?'Flat map':'Globe'
}
$('projection').onclick=()=>setProjection(!globe);
function showLocal(){
 setProjection(false);
 const b=islandAt(player.x,player.y),rotate=height>width*1.17;
 const aw=rotate?height-124:width-24,ah=rotate?width-24:height-124;
 const z=b?Math.min(aw/b.w,ah/b.h)/2.55:Math.min(aw,ah)/7500;
 mapZoom=z/Math.min(aw/W,ah/H);
 const dx=((b?.x??player.x)-W/2)*z,dy=((b?.y??player.y)-H/2)*z;
 panX=rotate?dy:-dx;panY=rotate?-dx:-dy;dirty=true
}
$('local').onclick=showLocal;
function resetMap(){
 longitude=player.x/W*TAU;tilt=clamp(latitude(player.y)*.48,-.44,.44);
 mapZoom=1;panX=panY=0;chartDrag=null;dirty=true}
function zoomMap(m){
 const old=mapZoom;mapZoom=clamp(mapZoom*m,1,globe?12:700);
 panX*=mapZoom/old;panY*=mapZoom/old;dirty=true
}
$('fit').onclick=resetMap;$('more').onclick=()=>zoomMap(1.6);$('less').onclick=()=>zoomMap(1/1.6);
screenCanvas.onwheel=e=>{e.preventDefault();if(atlas)zoomMap(e.deltaY<0?1.23:1/1.23);else changeZoom(e.deltaY<0?1.1:.91)};
function arrive(x,y){
 if(!Play.mayTravel(x,y))return;
 if(Play.on){const b=islandAt(x,y);Play.fade(()=>{Play.ashore(b)});if(atlas)toggle();return}
 player.x=x;player.y=y;player.fortressDeck=false;
 if(vista)vista.landAt(player);
 const b=islandAt(player.x,player.y);
 yaw=b?.port?.sign===-1&&Math.abs(y-b.y-b.port.z)<150?Math.PI:0;pitch=.185;hold=0;dir=-Math.PI/2;
 toggle();
 const post=$('postcard');post.replaceChildren();
 const line=document.createElement('small');line.textContent=b?.culture?b.tradition+" · "+b.ecology:beltAt(y)?.name||regionAt(x,y);
 post.append(line,b?b.name:'Open water');post.classList.remove('arrive');void post.offsetWidth;post.classList.add('arrive');
 $('tip').hidden=true
}
function approach(s){return s.kind==='town'?59:s.kind==='capital'?266:s.kind==='port'?s.sign*108:132}
function townView(b){return b.sites.find(s=>s.kind==='town')||b.port||b.sites.find(s=>s.kind==='capital'||s.kind==='manor')}
function landing(b){
 return b.y+Math.min(.36*b.h,b.type==='sakura'?68:155)

}
for(const b of worlds.filter(b=>b.type!=='ridge').sort((a,b)=>a.name.localeCompare(b.name))){
 $('voyages').add(new Option(b.name+' · '+b.tradition,b.id))
}
$('voyages').onchange=e=>{
 if(!e.target.value)return;const b=worlds[+e.target.value];e.target.value='';
 const s=townView(b);
 if(s&&islandAt(b.x+s.x,b.y+s.z+approach(s))===b)arrive(b.x+s.x,b.y+s.z+approach(s));
 else arrive(b.x,landing(b))
};
function startMap(e){
 if(chartDrag||!project||e.clientY<59||e.clientY>height-49)return;
 screenCanvas.setPointerCapture(e.pointerId);
 chartDrag={id:e.pointerId,x:e.clientX,y:e.clientY,px:panX,py:panY,longitude,tilt,moved:false}
}
function moveMap(e){
 const g=chartDrag;if(g?.id!==e.pointerId)return;
 let x=e.clientX-g.x,y=e.clientY-g.y;
 if(Math.hypot(x,y)>7)g.moved=true;
 if(g.moved&&globe){
  longitude=g.longitude-x/project.r;tilt=clamp(g.tilt+y/project.r,-PI/2,PI/2);dirty=true;return
 }
 if(g.moved){panX=g.px+x;panY=g.py+y;dirty=true}
}
function endMap(e){
 if(chartDrag?.id!==e.pointerId)return;
 const g=chartDrag;chartDrag=null;
 if(g.moved||e.type!=='pointerup'||!project)return;
 if(globe){
  const point=globePick((g.x-project.cx)/project.r,(g.y-project.cy)/project.r);
  if(point)arrive(...point);
  return
 }
 const {cx,cy,z,rotate}=project,u=(g.x-cx)/z,v=(g.y-cy)/z;
 const x=W/2+(rotate?v:u),y=H/2+(rotate?-u:v);
 // A labeled local icon is a scenic viewpoint. Bare chart stays exact.
 for(const {b} of marks){
  if(Math.min(b.w,b.h)*z<58)continue;
  for(const s of b.sites)if(Math.hypot(x-b.x-s.x,y-b.y-s.z)*z<7&&s.kind!=='center'){
   const gap=approach(s);
   if(islandAt(b.x+s.x,b.y+s.z+gap)===b)return arrive(b.x+s.x,b.y+s.z+gap)
  }
 }
 if(x>=0&&y>=0&&x<=W&&y<=H)arrive(x,y)
}
function chart(){
 marks=[];
 if(globe)return drawGlobe();
 c.fillStyle='#0a2c3b';c.fillRect(0,0,width,height);
 const rotate=height>width*1.17,aw=rotate?height-124:width-24,ah=rotate?width-24:height-124;
 const z=Math.min(aw/W,ah/H)*mapZoom;
 const limitX=Math.max(0,((rotate?H:W)*z-width+24)/2),limitY=Math.max(0,((rotate?W:H)*z-height+124)/2);
 panX=clamp(panX,-limitX,limitX);panY=clamp(panY,-limitY,limitY);
 const cx=width/2+panX,cy=height/2+6+panY;project={cx,cy,z,rotate};
 c.save();c.beginPath();c.rect(0,59,width,height-108);c.clip();
 const pos=(x,y)=>rotate?[cx-(y-H/2)*z,cy+(x-W/2)*z]:[cx+(x-W/2)*z,cy+(y-H/2)*z];

 c.save();c.translate(cx,cy);if(rotate)c.rotate(PI/2);c.scale(z,z);c.translate(-W/2,-H/2);
 c.fillStyle='#edd19b';c.fillRect(0,0,W,H);c.strokeStyle='#b78b4c';c.lineWidth=5/z;c.strokeRect(0,0,W,H);
 c.beginPath();c.rect(0,0,W,H);c.clip();
 c.fillStyle='#c68e5145';c.fillRect(0,belts[0].high,W,belts[1].low-belts[0].high);
 for(const {low,high} of belts){
  c.fillStyle='#65d6bf';c.fillRect(0,low,W,high-low);
  for(const yy of [low,high])stroke('#176568',1.4/z,0,yy,W,yy)
 }
 c.strokeStyle='#7e582826';c.lineWidth=.8/z;
 for(let i=0;i<W;i+=unit*70){c.beginPath();c.moveTo(i,0);c.lineTo(i,H);c.moveTo(0,i);c.lineTo(W,i);c.stroke()}
 for(const b of worlds){
  c.save();c.translate(b.x,b.y);c.fillStyle=({sakura:'#e48d9a',sky:'#f1f9ff',coral:'#5cc7c6',spore:'#be809b',crystal:'#999be3',ridge:'#ba6042',snow:'#fbf5e7',desert:'#e9aa58',volcano:'#966550',town:'#93a565',canal:'#659b9a'}[b.type]||'#74935b');
  const big=Math.min(b.w,b.h)*z>=58;
  if(big){
   c.strokeStyle='#9a6b3933';c.lineWidth=16/z;c.stroke(b.path);
   c.strokeStyle='#f9e2b7';c.lineWidth=10/z;c.stroke(b.path)
  }
  c.fill(b.path);
  if(big){
   c.save();c.clip(b.path);
   c.strokeStyle='#fff4cb88';c.lineWidth=7/z;c.stroke(b.path);
   for(let i=0;i<5;i++){
    c.scale(.917,.917);c.strokeStyle='#623c242c';c.lineWidth=1/z;c.stroke(b.path)
   }
   c.restore()
  }
  c.strokeStyle='#714322';c.lineWidth=1.1/z;c.stroke(b.path);paintChannels(c,b,'#edd19b');c.restore()
 }
 c.restore();
 // A printer's compass and small terrain symbols stay upright on a rotated chart.
 c.textAlign='center';
 const [a,d]=mapZoom>4?[width-44,100]:pos(379*unit,932*unit),radius=mapZoom>4?22:Math.min(38,7590*z);
 c.save();c.translate(a,d);if(rotate)c.rotate(PI/2);
 for(let i=0;i<8;i++){
  const l=radius*(i%2?.63:1);
  fill('#6d472b',0,-l,-l*.15,0,0,0);fill('#b47b3c',0,-l,l*.15,0,0,0);
  c.rotate(PI/4)
 }
 c.beginPath();c.arc(0,0,radius*.73,0,TAU);c.strokeStyle='#926432';c.lineWidth=1;c.stroke();c.restore();
 c.fillStyle='#52331b';c.font='bold 11px Georgia';c.fillText('N',a+(rotate?radius+6:0),d+(rotate?4:-radius-2));
 const used=[];
 function textAt(n,u,v,font,sizing,optional=false){
  c.font=font;const len=c.measureText(n).width/2+3;
  const rect=[u-len,v-sizing-1,u+len,v+3];
  if(optional&&(used.some(q=>q[0]<rect[2]&&q[2]>rect[0]&&q[1]<rect[3]&&q[3]>rect[1])||rect[0]<10||rect[2]>width-10||rect[1]<55||rect[3]>height-32))return;
  used.push(rect);c.lineJoin='round';c.lineWidth=3;c.strokeStyle='#f4ddad';c.strokeText(n,u,v);c.fillStyle='#56341f';c.fillText(n,u,v);
 }
 for(const {low,high,name} of belts){
  const [u,v]=pos(W*.5,(low+high)/2);
  c.save();c.translate(u,v);if(rotate)c.rotate(PI/2);
  c.font='bold 12px Georgia';c.textBaseline='middle';c.fillStyle='#073e47';
  c.lineWidth=3;c.strokeStyle='#adffed';c.strokeText(name,0,0);c.fillText(name,0,0);c.restore()
 }
 for(const [x,y,n] of [[295,382,'Boreal Sea'],[1070,382,'Dawn Sea'],[306,668,'Dusk Sea'],[1056,668,'Marigold Sea']]){
  const [u,v]=pos(x*unit,y*unit),size=clamp(z*3800,12,22);textAt(n,u,v,'italic bold '+size+'px Georgia',size)
 }
 for(const b of worlds){
  const [u,v]=pos(b.x,b.y);marks.push({b,u,v});
  if(b.type==='ridge'||Math.min(b.w,b.h)*z>60||u<0||u>width||v<54||v>height-42)continue;
  c.save();c.translate(u,v);
  const k=Math.min(1.55,Math.min(b.w,b.h)*z/18);c.scale(k,k);
  if(b.alien){
   oval(0,0,10,10,'#204658');fill('#ffdc70',0,-10,2,-2,10,0,2,2,0,10,-2,2,-10,0,-2,-2)
  }else if(['volcano','snow','desert'].includes(b.type)){
   fill('#714627',-11,5,-2,-8,6,5);fill('#b5783f',-4,5,4,-5,12,5);
   if(b.type!=='desert')fill(b.type==='snow'?'white':'#fa7843',-6,-2,-2,-8,2,-2,-2,-4)
  }else if(['town','canal'].includes(b.type)){
   c.fillStyle='#fff5d0';c.fillRect(-6,-3,12,9);fill('#883d25',-8,-2,0,-10,8,-2);c.fillStyle='#673c27';c.fillRect(-2,1,4,5);
  }else{
   stroke('#553e22',2,-3,7,0,0,0,-5);
   fill('#264c32',-10,0,-6,-6,-1,-5,3,-10,2,-5,8,-6,11,0,2,-3,5,3,-1,-3,-6,2,-4,-3)
  }
  c.restore()
 }
 for(const {b,u,v} of marks){
  if(b.type==='ridge'||(z<.0032&&b.id!==0))continue;
  const size=clamp(z*2100,10,14),off=(rotate?b.w:b.h)*z+size+1;
  textAt(b.name,u,v+off,'bold '+size+'px Georgia',size,true)
 }
 // Close chart: show the circuit, its trailheads and each district.
 for(const {b,u,v} of marks){
  const ew=(rotate?b.h:b.w)*z*1.3,eh=(rotate?b.w:b.h)*z*1.3;
  if(Math.min(b.w,b.h)*z<58||b.type==='ridge'||u<-ew||v<-eh||u>width+ew||v>height+eh)continue;
  c.save();c.translate(u,v);if(rotate)c.rotate(PI/2);c.scale(z,z);c.clip(b.path);
  if(b.sites.length>1){
  c.lineWidth=2/z;c.strokeStyle='#ffedb9';drawRoutes(c,b)}paintChannels(c,b,'#edd19b');c.restore();
  for(const w of b.wards){
   const [X,Y]=pos(b.x+w.x,b.y+w.z);
   oval(X,Y,2.8,2.8,'#fff4d5');oval(X,Y,1.9,1.9,'#805032')
  }
  for(const site of b.sites){
   const [X,Y]=pos(b.x+site.x,b.y+site.z);
   if(X<0||X>width||Y<59||Y>height-48)continue;
   oval(X,Y,6,6,'#fff4d5');oval(X,Y,4.7,4.7,site.kind==='port'?'#005fa6':site.kind==='capital'?'#702875':site.kind==='town'?'#008480':'#942f32');
   textAt(site.name,X,Y-9,'bold 12px Georgia',12,true);
   if(vista&&Math.min(b.w,b.h)*z>90)textAt(vista.realm(b,site.x,site.z).name,X,Y+17,'italic 11px Georgia',11,true)
  }
 }
 const [px,py]=pos(player.x,player.y);oval(px,py,8,8,'#fff9db');oval(px,py,5,5,'#cc3226');
 c.restore();
 const local=mapZoom>4&&islandAt(W/2+(rotate?-panY:-panX)/z,H/2+(rotate?panX:-panY)/z);
 if(local?.culture&&vista){
  const b=islandAt(player.x,player.y);
  const here=b===local?vista.realm(b,player.x-b.x,player.y-b.y).name:'';
  const others=vista.routeNames(local).split(' · ').filter(name=>name!==here);
  const label=(here?'Here · '+here+'     /     Elsewhere · ':'')+others.join(' · ');
  c.font='bold 13px Georgia';c.textAlign='center';c.fillStyle='#09293ad9';
  const w=Math.min(width-16,c.measureText(label).width+24);
  c.fillRect((width-w)/2,height-80,w,25);c.fillStyle='#ffedbb';
  c.fillText(label,width/2,height-63,w-14)
 }
 c.textAlign='left';c.fillStyle='#ffe2a0';c.font='bold 20px Georgia';const folk=local&&vista?vista.population(local):'';
 c.fillText(local?local.name+(folk?' · '+folk:''):'The Four Seas',14,27,width-134);
 c.font='12px Arial';c.fillStyle='#ffebcb';c.fillText(local?local.tradition+' · '+local.ecology+' · '+local.road:(Play.on?'Ring: settled · Dot: reached, tap to travel · ?: heard of':'Tap to travel · Zoom and drag to explore'),14,47,width-126);
}
if(visit){
 const stop=viewLink.get('site');
 const site=['town','people','legend'].includes(stop)?townView(visit):visit.sites.find(s=>s.name===viewLink.get('site'));
 if(site?.kind==='port'&&site.sign===-1)yaw=Math.PI;
 player.x=visit.x+(site?.x||0);
 player.y=site&&site.kind!=='center'?visit.y+site.z+approach(site):landing(visit);
 if(islandAt(player.x,player.y)!==visit){player.x=visit.x;player.y=landing(visit)}
 if(vista&&site?.kind==='town'&&(stop==='people'||stop==='legend')){
  const flying=stop==='legend'&&vista.legend(visit)!=='unicorn';
  const approachZ=visit.y+site.z+(flying?76:stop==='people'?54:45);
  if(islandAt(visit.x+site.x,approachZ)===visit){
   player.x=visit.x+site.x;player.y=approachZ;
   pitch=flying?-.21:vista.population(visit).includes('Giants')?.24:.43;
   if(stop==='people'&&vista.population(visit).includes('Centaurs')){player.x+=6;yaw=-.53}
   if(stop==='people'&&vista.population(visit).includes('Longstriders')){player.y+=3;pitch=.154}
   if(stop==='legend'&&!flying){player.x-=6;yaw=.37;pitch=.27}
   if(!flying)changeView()
  }
 }
 if(stop==='spirit'&&visit.culture){
  [player.x,player.y]=lookout(visit,discovery(visit).site);
  faceWonder(visit)
 }
 if(stop==='lane'&&vista){
  planRoads(visit);
  const w=visit.wards[0];
  if(w){
   const [x,z]=w.point(8);
   player.x=visit.x+x;player.y=visit.y+z;
   yaw=Math.atan2(w.dx,-w.dz);dir=yaw-Math.PI/2;pitch=.14
  }
 }
 if(visit.alien&&['people','heart','tech'].includes(stop))visitColony(visit,stop,false);
 if(stop==='wildlife'&&vista&&visit.culture)findFlyer(visit,false);
 if(stop==='visitor'&&vista){
  const o=vista.visitors.list.find(o=>o.id===visit.id);
  if(o)meetVisitor(o,false)
 }
 if(viewLink.get('site')==='waters'&&vista){
  const habitat=vista.sightings.find(o=>o.id===visit.id);
  if(habitat){
   const maiden=habitat.kind==='mermaid',near=habitat.kind==='shark';
   player.x=habitat.x+(maiden?16:near?42:51);
   player.y=habitat.z+(maiden?18:near?46:93);
   yaw=maiden?-.13:near?-.26:-.16;dir=yaw-Math.PI/2;pitch=maiden?.31:.17
  }
 }
 if(viewLink.get('site')==='anchorage'&&visit.port){
  const {shore,sign}=visit.port;
  const x=visit.x+visit.port.x+51,y=visit.y+shore+sign*167;
  if(!islandAt(x,y)){
   player.x=x;player.y=y;
   yaw=(sign===1?0:Math.PI)-.31*sign;
   dir=yaw-Math.PI/2;pitch=.115
  }
 }
 $('tip').hidden=true;
}
if(vista)vista.landAt(player);
Play.begin();
function frame(time){
 if(Play.bot)return requestAnimationFrame(frame);
 const dt=Math.min(.05,Math.max(0,(time-last)/1000));
 step(dt,time);last=time;if(Play.on||Play.roam)Play.tick(dt,time);
 if(!atlas&&!Play.cave)record(islandAt(player.x,player.y));
 if(vista&&!atlas){
  const land=Play.land();
  try{vista(Play.clock(time+shift,land),land,yaw,pitch,eyes,time+shift);hud(player.x,player.y,land);if(vista.threatProjection)Play.threatWarnings?.paint(f=>vista.threatProjection(f,yaw),width,height);else Play.threatWarnings?.hide()}
  catch(err){Play.threatWarnings?.hide();console.error(err);fallback()}
 }else{Play.threatWarnings?.hide();if(dirty){dirty=false;c.setTransform(pixel,0,0,pixel,0,0);if(atlas){chart();if(Play.on)Play.chartMarks()}else scene()}}
 requestAnimationFrame(frame)
}
requestAnimationFrame(frame);
