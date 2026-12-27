import {knockseed,KNOCKSEED as K} from '../play/knockseed.js';

const el=id=>document.getElementById(id),canvas=document.querySelector('canvas'),g=canvas.getContext('2d');
const real=new URLSearchParams(location.search).get('look')==='real',tau=Math.PI*2;
el('look').href=real?'?look=painted':'?look=real';
const player={x:27,z:42,hp:5},aim={x:38,z:42};
const actors=[{x:45,z:45,hp:2,kind:'rubble'},{x:54,z:42,hp:2,kind:'guard'},{x:71,z:43,hp:2,kind:'guard'}];
const blasts=[],keys=new Set();
let charge=100,hold=null,drag=null,clock=performance.now(),audio;
const dry=(x,z)=>x>=4&&x<=96&&z>=5&&z<=65;
function sound(freq,end,duration,volume){
 if(!audio||audio.state!=='running')return;
 const o=audio.createOscillator(),gain=audio.createGain(),at=audio.currentTime;
 o.type='triangle';o.frequency.setValueAtTime(freq,at);o.frequency.exponentialRampToValueAtTime(end,at+duration);
 gain.gain.setValueAtTime(volume,at);gain.gain.exponentialRampToValueAtTime(.001,at+duration);
 o.connect(gain);gain.connect(audio.destination);o.start();o.stop(at+duration);
}
const status=text=>{el('note').textContent=text};
const power=knockseed({
 user:()=>player,targets:()=>actors.filter(a=>a.hp>0),reach:()=>true,surface:p=>dry(p.x,p.z),
 balance:()=>charge,spend:amount=>charge-=amount,
 armed:n=>{sound(560,305,.2,.10);status(n===5?'Fivefold Breakwater · step clear':'Seed set · step clear')},
 blast:p=>{sound(p.order===5?148:225,38,.26,.16);blasts.push({...p,born:performance.now()})},
 strike:(a,p)=>{
  if(a.kind==='rubble'){a.hp=0;status('The rubble breaks apart.');return}
  const heading=Math.atan2(a.z-p.z,a.x-p.x),step=a===player?11:8;
  const x=a.x+Math.cos(heading)*step,z=a.z+Math.sin(heading)*step;
  if(dry(x,z)){a.x=x;a.z=z}
  a.hp=Math.max(0,a.hp-1);
  status(a===player?'The blast throws you back.': 'The guard is knocked back.');
 }
});
function begin(id){
 if(hold!==null)return;
 const AC=window.AudioContext||window.webkitAudioContext;
 if(AC){audio??=new AC();audio.resume().catch(()=>{})}
 hold={id,at:performance.now()};el('seed').classList.add('held');
}
function end(id,cancel=false){
 if(hold?.id!==id)return;
 const long=performance.now()-hold.at>=420;hold=null;el('seed').classList.remove('held');
 if(cancel)return;
 const result=long?power.hold(aim):power.tap(aim);
 const messages={busy:'Wait for the last seed to burst.',reach:'Move within palm reach of the mark.',balance:'Catch your breath.',surface:'The mark needs a clear, dry route.'};
 if(messages[result])status(messages[result]);
}
function resize(){
 const d=Math.min(devicePixelRatio||1,2),r=canvas.getBoundingClientRect();
 canvas.width=Math.max(1,Math.round(r.width*d));canvas.height=Math.max(1,Math.round(r.height*d));
}
const point=e=>{const r=canvas.getBoundingClientRect();return {x:(e.clientX-r.left)*100/r.width,z:(e.clientY-r.top)*82/r.height}};
canvas.onpointerdown=e=>{
 const p=point(e);drag={id:e.pointerId,move:Math.hypot(p.x-player.x,p.z-player.z)<7};canvas.setPointerCapture(e.pointerId);
 if(!drag.move)Object.assign(aim,p);
};
canvas.onpointermove=e=>{if(drag?.id===e.pointerId)Object.assign(drag.move?drag:aim,point(e))};
canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>{if(drag?.id===e.pointerId)drag=null};
const button=el('seed');button.onpointerdown=e=>{e.preventDefault();begin(e.pointerId);button.setPointerCapture(e.pointerId)};
button.onpointerup=e=>end(e.pointerId);button.onpointercancel=button.onlostpointercapture=e=>end(e.pointerId,true);
addEventListener('keydown',e=>{keys.add(e.code);if(e.code==='KeyK'&&!e.repeat)begin(e.code)});
addEventListener('keyup',e=>{keys.delete(e.code);if(e.code==='KeyK')end(e.code)});
addEventListener('blur',()=>{keys.clear();drag=null;if(hold)end(hold.id,true)});
addEventListener('resize',resize);resize();

function ellipse(x,z,r,c,s=1){
 g.beginPath();g.ellipse(x,z,r,r*s,0,0,tau);g.fillStyle=c;g.fill()
}
function mark(p,r,alpha,teeth){
 g.save();g.globalAlpha=alpha;g.translate(p.x,p.z);g.scale(1,.77);g.beginPath();
 for(let n=0;n<=teeth*2;n++){
  const a=n*tau/(teeth*2),d=r*(n%2?.60:1);
  if(n)g.lineTo(d*Math.cos(a),d*Math.sin(a));else g.moveTo(d*Math.cos(a),d*Math.sin(a))
 }
 g.strokeStyle='#ffba54';g.lineWidth=.29;g.stroke();g.restore()
}
function body(a,isPlayer){
 const {x,z}=a;ellipse(x+.6,z+1.5,2.65,'#1c252583',.57);
 if(a.kind==='rubble'){
  for(let i=0;i<5;i++){const k=i*1.9;g.fillStyle=i%2?'#786c61':'#aca08b';g.fillRect(x+Math.cos(k)*2-1,z+Math.sin(k)*1.1-2,2.6,2.6)}
  g.strokeStyle='#43382c';g.beginPath();g.moveTo(x-1,z-2);g.lineTo(x+.2,z-.7);g.lineTo(x-.4,z+.8);g.stroke();return
 }
 ellipse(x,z-.9,1.65,isPlayer?'#9b4630':'#4d5963',1.44);ellipse(x,z-3.7,1.05,'#deb47f',1.08);
 g.fillStyle=isPlayer?'#f2ac52':'#bdc4bb';g.fillRect(x-1.4,z-4.75,2.8,.65)
}
function frame(now){
 const dt=Math.max(0,Math.min(.05,(now-clock)/1000));clock=now;
 const x=(keys.has('KeyD')?1:0)-(keys.has('KeyA')?1:0),z=(keys.has('KeyS')?1:0)-(keys.has('KeyW')?1:0);
 const toward=drag?.move&&Number.isFinite(drag.x)?{x:drag.x-player.x,z:drag.z-player.z}:{x,z};
 const len=Math.hypot(toward.x,toward.z),u=Math.min(1,dt*25/Math.max(.001,len));
 const px=player.x+toward.x*u,pz=player.z+toward.z*u;
 if(len&&dry(px,pz)){player.x=px;player.z=pz}
 power.tick(dt);charge=Math.min(100,charge+dt*10);el('balance').value=charge;
 g.setTransform(canvas.width/100,0,0,canvas.height/82,0,0);
 const gradient=g.createLinearGradient(0,0,90,74);
 gradient.addColorStop(0,real?'#3e454b':'#785543');gradient.addColorStop(.78,real?'#7d715f':'#c08b56');gradient.addColorStop(1,real?'#53636a':'#a4805e');
 g.fillStyle=gradient;g.fillRect(0,0,100,82);
 for(let row=0;row<16;row++)for(let col=0;col<20;col++){
  const k=(row*71+col*43)%67;g.fillStyle=k%3?'#4032252d':'#ffe1ac1f';
  g.fillRect(col*6+(row%2)*3,row*4.4,5.87,4.22);
 }
 g.fillStyle=real?'#253e4d':'#316d79';g.fillRect(0,66,100,16);
 for(let i=0;i<10;i++){g.fillStyle='#c1dcd512';g.fillRect((i*13+now/180)%100,68+i*1.2,12,.37)}
 g.fillStyle='#44362e';g.fillRect(0,64,100,2);
 mark(aim,3,.75,4);
 for(const a of [...actors.filter(a=>a.hp>0),player].sort((a,b)=>a.z-b.z))body(a,a===player);
 for(const p of power.pending()){
  const f=.76+.24*Math.sin(now/66);
  ellipse(p.x,p.z,.82+f*.22,'#ffe2a0',.71);mark(p,K.radius,f*.7,12);
 }
 for(let i=blasts.length-1;i>=0;i--){
  const p=blasts[i],u=(now-p.born)/580;
  if(u>=1){blasts.splice(i,1);continue}
  mark(p,2+14*u,1-u,12);ellipse(p.x,p.z,3+5*u,'rgba(255,173,75,'+(.35*(1-u))+')',.72)
 }
 requestAnimationFrame(frame)
}
requestAnimationFrame(frame);
