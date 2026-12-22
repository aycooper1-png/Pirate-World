'use strict';
const $=id=>document.getElementById(id),screenCanvas=$('view'),c=screenCanvas.getContext('2d',{alpha:false});
let width,height,pixel,zoom=1,atlas=false,marks=[],goal=null;
const key='pirate-world.v1',start={x:6466,y:1708},player={...start},held=new Set();
try{const s=JSON.parse(localStorage.getItem(key));if(s&&Number.isFinite(s.x)&&Number.isFinite(s.y)&&s.x>=0&&s.y>=0&&s.x<=W&&s.y<=H)Object.assign(player,{x:s.x,y:s.y})}catch{}
function save(){try{localStorage.setItem(key,JSON.stringify(player))}catch{}}
const ocean=document.createElement('canvas');ocean.width=ocean.height=512;
{
 const a=ocean.getContext('2d'),r=rand(3199);a.fillStyle='#107fa0';a.fillRect(0,0,512,512);
 for(let i=0;i<310;i++){
  let x=r()*512,y=r()*512,k=3+r()*18;
  a.strokeStyle=i%4?'#92f8ed32':'#09517d40';a.lineWidth=1+r()*2;a.beginPath();a.moveTo(x,y);a.quadraticCurveTo(x+k*.6,y-4,x+k,y);a.stroke()
 }
}
const water=c.createPattern(ocean,'repeat');
let dx=0,dy=0,pointer=null,dir=0,gait=0,walking=false,last=0,dirty=true,saveAt=0,touched=false;
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),pad=$('pad');
function resize(){width=innerWidth;height=innerHeight;pixel=Math.min(2,devicePixelRatio||1);screenCanvas.width=width*pixel;screenCanvas.height=height*pixel;dirty=true}
resize();addEventListener('resize',resize);
function stop(){held.clear();dx=dy=0;pointer=null;$('knob').style.transform='';save();dirty=true}
addEventListener('blur',stop);addEventListener('pagehide',stop);document.addEventListener('visibilitychange',stop);
function steer(e){
 if(e.pointerId!==pointer)return;
 const rect=pad.getBoundingClientRect(),x=e.clientX-rect.x-rect.width/2,y=e.clientY-rect.y-rect.height/2;
 const radius=rect.width*.31,len=Math.hypot(x,y),f=Math.max(radius,len);
 dx=x/f;dy=y/f;if(len<4)dx=dy=0;
 $('knob').style.transform='translate('+dx*radius+'px,'+dy*radius+'px)';
}
pad.onpointerdown=e=>{if(pointer!==null)return;pointer=e.pointerId;pad.setPointerCapture(pointer);steer(e)};
pad.onpointermove=steer;
pad.onpointerup=pad.onpointercancel=pad.onlostpointercapture=e=>{if(e.pointerId===pointer)stop()};
function changeZoom(f){zoom=clamp(zoom*f,.5,2);dirty=true}
$('plus').onclick=()=>changeZoom(1.25);$('minus').onclick=()=>changeZoom(.8);
function toggle(){stop();atlas=!atlas;document.body.classList.toggle('atlas',atlas);$('chartlabel').textContent=atlas?'Close':'Chart';dirty=true}
$('chart').onclick=toggle;$('target').onclick=()=>{goal=null;dirty=true};
addEventListener('keydown',e=>{
 const k=e.key.toLowerCase();
 if(k==='m'||(k==='escape'&&atlas)){if(!e.repeat)toggle();return}
 if(atlas)return;
 if(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright'].includes(k)){e.preventDefault();held.add(k)}
 if(k==='+'||k==='=')changeZoom(1.25);if(k==='-')changeZoom(.8);
});
addEventListener('keyup',e=>held.delete(e.key.toLowerCase()));
const down=(a,b)=>Number(held.has(a)||held.has(b));
let yaw=0,pitch=.33,eyes=false,vista=null,drag=null;
const canvas=$('vista');
setTimeout(()=>{$('tip').hidden=true},6500);
function fallback(){
 vista=null;canvas.hidden=true;$('look').hidden=true;document.body.classList.remove('vista');
 $('tip').textContent='2D mode · Drag the joystick to walk or sail';yaw=0;dirty=true
}
try{
 if(!new URLSearchParams(location.search).has('flat')){
  vista=window.makeVista(canvas);canvas.hidden=false;$('look').hidden=false;document.body.classList.add('vista');
  $('tip').textContent='Joystick to move · Drag the view to look around';
 }
}catch(err){console.warn('Using overhead view',err);fallback()}
canvas.addEventListener('webglcontextlost',fallback);
function changeView(){
 if(!vista||atlas)return;eyes=!eyes;$('look').setAttribute('aria-pressed',String(eyes));
 $('look').title=eyes?'Third person (V)':'First person (V)'
}
$('look').onclick=changeView;
addEventListener('keydown',e=>{if(!e.repeat&&e.key.toLowerCase()==='v')changeView()});
canvas.addEventListener("contextmenu",e=>e.preventDefault());
canvas.onpointerdown=e=>{if(!drag){canvas.setPointerCapture(e.pointerId);drag={id:e.pointerId,x:e.clientX,y:e.clientY}}};
canvas.onpointermove=e=>{
 if(!drag||drag.id!==e.pointerId)return;
 yaw+=(e.clientX-drag.x)*.006;pitch=clamp(pitch+(e.clientY-drag.y)*.005,-.58,1.39);
 drag.x=e.clientX;drag.y=e.clientY;$('tip').hidden=true
};
canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>{if(drag?.id===e.pointerId)drag=null};
canvas.onwheel=e=>{e.preventDefault();changeZoom(e.deltaY<0?1.12:1/1.12)};
function step(dt,time){
 if(atlas)return;
 let x=dx+down('d','arrowright')-down('a','arrowleft'),y=dy+down('s','arrowdown')-down('w','arrowup');
 if(vista){
  yaw+=dt*1.85*(down('e','e')-down('q','q'));
  [x,y]=[x*Math.cos(yaw)-y*Math.sin(yaw),x*Math.sin(yaw)+y*Math.cos(yaw)]
 }
 const length=Math.hypot(x,y);
 if(!length){if(walking){walking=false;save();dirty=true}return}
 if(!touched){touched=true;$('tip').hidden=true}
 walking=true;dir=Math.atan2(y,x);gait+=dt*14;dirty=true;
 const v=dt*(islandAt(player.x,player.y)?(vista?43:105):(vista?160:330))/Math.max(1,length);
 const X=clamp(player.x+x*v,0,W),Y=clamp(player.y+y*v,0,H);
 if(!vista||!vista.blocked(X,player.y))player.x=X;
 if(!vista||!vista.blocked(player.x,Y))player.y=Y;
 if(time>saveAt){save();saveAt=time+2000}
}
function stroke(color,w,...pts){c.beginPath();for(let i=0;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);c.strokeStyle=color;c.lineWidth=w;c.stroke()}
function fill(color,...pts){c.beginPath();for(let i=0;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);c.fillStyle=color;c.fill()}
function oval(x,y,w,h,color){c.fillStyle=color;c.beginPath();c.ellipse(x,y,w,h,0,0,TAU);c.fill()}
function avatar(land){
 c.save();c.translate(width/2,height/2);c.lineCap=c.lineJoin='round';
 if(land){
  oval(0,1,15,5,'#06283466');const f=walking?Math.cos(gait):.72;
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
 const left=x-width/2/z,top=y-height/2/z,right=x+width/2/z,bottom=y+height/2/z;
 c.save();c.scale(z,z);c.translate(-left,-top);
 c.fillStyle=water;c.fillRect(left,top,width/z+2,height/z+2);
 for(let yy of [2520,3880]){c.fillStyle='#92ebdb30';c.fillRect(0,yy-52,W,104)}
 c.strokeStyle='#ffefbc95';c.setLineDash([12,12]);c.lineWidth=3;c.strokeRect(0,0,W,H);c.setLineDash([]);
 const visible=worlds.filter(b=>b.x+1.24*b.w+90>left&&b.x-1.24*b.w-90<right&&b.y+1.24*b.h+90>top&&b.y-1.24*b.h-90<bottom);
 for(const b of visible){const t=paint(b);c.drawImage(t.img,b.x-t.w/2,b.y-t.h/2,t.w,t.h)}
 c.restore();
 for(const b of visible)if(b!==land&&b.type!=='ridge'&&Math.abs((b.x-x)*z)<width/2-58)label(b.name,(b.x-left)*z,(b.y-top-b.h*1.14)*z-9,16);
 avatar(land);
 hud(x,y,land)
}
function hud(x,y,land){
 const name=land?land.name:'Open water',region=regionAt(x,y)+' · '+(land?'On foot':'Sailing');
 if($('place').textContent!==name)$('place').textContent=name;
 if($('region').textContent!==region)$('region').textContent=region;
 if(vista)$('compass').style.transform='rotate('+(-yaw)+'rad)';
 if(land===goal)goal=null;
 $('target').hidden=!goal;
 if(goal){
  const angle=Math.atan2(goal.y-y,goal.x-x)-yaw;
  $('target').textContent='↗→↘↓↙←↖↑'.charAt(((Math.round(angle*4/PI)+9)%8+8)%8)+'  '+goal.name+' · '+Math.round(Math.hypot(goal.x-x,goal.y-y))+'   ×'
 }
}
function chart(){
 c.fillStyle='#0a2c3b';c.fillRect(0,0,width,height);
 const rotate=height>width*1.17,aw=rotate?height-124:width-24,ah=rotate?width-24:height-124;
 const z=Math.min(aw/W,ah/H),cx=width/2,cy=height/2+12;
 const pos=(x,y)=>rotate?[cx-(y-H/2)*z,cy+(x-W/2)*z]:[cx+(x-W/2)*z,cy+(y-H/2)*z];
 c.textAlign='left';c.fillStyle='#ffe2a0';c.font='bold 21px Georgia';c.fillText('Pirate World',18,40);
 c.save();c.translate(cx,cy);if(rotate)c.rotate(PI/2);c.scale(z,z);c.translate(-W/2,-H/2);
 c.fillStyle='#edd19b';c.fillRect(0,0,W,H);c.strokeStyle='#b78b4c';c.lineWidth=5/z;c.strokeRect(0,0,W,H);
 c.beginPath();c.rect(0,0,W,H);c.clip();
 c.fillStyle='#c68e5145';c.fillRect(0,2520,W,1360);
 c.strokeStyle='#7e582826';c.lineWidth=.8/z;
 for(let i=0;i<W;i+=500){c.beginPath();c.moveTo(i,0);c.lineTo(i,H);c.moveTo(0,i);c.lineTo(W,i);c.stroke()}
 for(const b of worlds){
  c.save();c.translate(b.x,b.y);c.fillStyle=b===goal?'#faaf32':({ridge:'#ba6042',snow:'#fbf5e7',desert:'#e9aa58',volcano:'#966550',town:'#93a565',canal:'#659b9a'}[b.type]||'#74935b');
  c.fill(b.path);c.strokeStyle='#714322';c.lineWidth=1.1/z;c.stroke(b.path);c.restore()
 }
 c.restore();
 // A printer's compass and small terrain symbols stay upright on a rotated chart.
 c.textAlign='center';
 const [a,d]=pos(3590,5950),radius=Math.min(40,290*z);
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
 for(const [x,y,n] of [[2510,1430,'Boreal Sea'],[7000,990,'Dawn Sea'],[2100,5340,'Dusk Sea'],[7230,5170,'Marigold Sea']]){
  const [u,v]=pos(x,y),size=clamp(z*165,12,22);textAt(n,u,v,'italic bold '+size+'px Georgia',size)
 }
 for(const b of worlds){
  const [u,v]=pos(b.x,b.y);marks.push({b,u,v});
  if(b.type==='ridge')continue;
  c.save();c.translate(u,v);
  const k=Math.min(1.55,Math.min(b.w,b.h)*z/18);c.scale(k,k);
  if(['volcano','snow','desert'].includes(b.type)){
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
  if(b.type==='ridge'||(z<.074&&b!==goal&&b.id!==0))continue;
  const size=clamp(z*87,10,14),off=(rotate?b.w:b.h)*z+size+1;
  textAt(b.name,u,v+off,'bold '+size+'px Georgia',size,true)
 }
 const [px,py]=pos(player.x,player.y);oval(px,py,8,8,'#fff9db');oval(px,py,5,5,'#cc3226');
 c.fillStyle='#ffe3a2';c.font='bold 13px Georgia';c.fillText('Tap an island to set a course',cx,height-17);
}
screenCanvas.onpointerdown=e=>{
 if(!atlas)return;
 const nearest=marks.map(m=>[Math.hypot(m.u-e.clientX,m.v-e.clientY),m.b]).sort((a,b)=>a[0]-b[0])[0];
 if(nearest&&nearest[0]<Math.max(28,Math.min(width,height)*.075)){goal=nearest[1];toggle()}
};
function frame(time){
 step(Math.min(.05,(time-last)/1000),time);last=time;
 if(vista&&!atlas){
  const land=islandAt(player.x,player.y);
  try{vista(time,land,yaw,pitch,eyes);hud(player.x,player.y,land)}
  catch(err){console.error(err);fallback()}
 }else if(dirty){dirty=false;c.setTransform(pixel,0,0,pixel,0,0);if(atlas)chart();else scene()}
 requestAnimationFrame(frame)
}
requestAnimationFrame(frame);
