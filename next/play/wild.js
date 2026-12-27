'use strict';
// Free roam shares combat with the voyage. The story, rewards and save stay asleep.
{
 const P=Play,option='pirate-next.roam.creatures';
 const W=P.wild={enabled:true};
 function clear(){
  W.dismiss();P.foes=[];P.shots=[];P.sea.clear();
  P.push.x=P.push.z=P.swing=P.shake=P.wait=P.slow=0;
  P.calm=9;P.safe=3;
  $('hit').classList.remove('counter')
 }
 W.start=()=>{
  try{W.enabled=localStorage.getItem(option)!=='off'}catch{}
  const b=document.createElement('button');b.id='creatures';
  function label(){
   b.textContent='Creatures: '+(W.enabled?'on':'off');
   b.setAttribute('aria-pressed',String(W.enabled))
  }
  b.onclick=()=>{
   W.enabled=!W.enabled;
   try{localStorage.setItem(option,W.enabled?'on':'off')}catch{}
   if(!W.enabled)clear();
   label()
  };
  label();document.body.append(b)
 };
 W.washUp=()=>{
  if(P.fading)return;
  const home=P.land()||worlds.reduce((a,b)=>P.far(a.x,a.y)<P.far(b.x,b.y)?a:b);
  P.sound('fall');
  P.fade(()=>{
   clear();P.save.hp=P.hearts();P.save.hull=P.hullMax();
   P.ashore(home);save();P.ui.stats()
  },['You wash ashore at '+home.name+'. Nothing lost.'])
 };
 const notes={
  skipper:['Fan-eared Skipper','Walk when it looks back. It digs where the tide left copper.'],
  rimehorn:['Rimehorn','The ice along its back rattles before a charge. Step out of its path.'],
  reedlamp:['Reed lantern','When the light folds, stand still. It will open again above dry ground.'],
  bellreef:['Bellreef','A low bell travels ahead of the combs. The cold light in its wake lasts longer than the sound.']
 };
 const key='pirate-next.roam.sightings';
 let found=[];
 try{if(new URLSearchParams(location.search).has('roam')||localStorage.getItem(modeKey)==='roam'){
  const a=JSON.parse(localStorage.getItem(key));if(Array.isArray(a))found=a.filter(k=>notes[k])
 }}catch{}
 function recordMeeting(k){
  const [name,text]=notes[k];
  if(P.on){
   if(!P.save.log.some(l=>l.where===name))P.log(name,text)
  }else if(!found.includes(k)){
   found.push(k);try{localStorage.setItem(key,JSON.stringify(found))}catch{}
  }
  P.ui.note(name,1800)
 }
 W.entries=()=>{
  if(!P.roam||!found.length)return;
  const section=document.createElement('section');
  section.innerHTML='<h3>Meetings on the way</h3>';
  for(const k of found){
   const p=document.createElement('p');p.textContent=notes[k].join(' · ');section.append(p)
  }
  $('entries').prepend(section)
 };
 let last='',lastAt=-Infinity,wait=0,meeting=null,call=0,sign=null;
 const dist=(x,z)=>P.far(x,z);
 W.dismiss=()=>{
  if(meeting?.kind==='rimehorn')P.clearFoes('wild');
  meeting=null;wait=0;call=0;sign=null
 };
 function unsafe(b){
  if(!W.enabled||P.cave||P.ship?.trip||P.busy()||atlas||book.open||P.sea.danger())return true;
  if(P.on&&(P.goal?.x!=null&&dist(P.goal.x,P.goal.z)<132||P.near||P.foes.some(f=>f.group!=='wild')))return true;
  return !!b?.sites?.some(s=>dist(b.x+s.x,b.y+s.z)<24)
 }
 // Pick a meeting in view. A blocked path or a different island cancels it.
 function place(b,r,kind){
  const m=P.me();
  for(const offset of (b?(kind==='skipper'?[0,.38,-.38,.8,-.8,1.4,-1.4,2.1,-2.1,Math.PI]:[.28,-.28,.55,-.55,0]):[-.42,.42,0])){
   const a=yaw+offset,x=m.x+r*Math.sin(a),z=m.z-r*Math.cos(a);
   if(islandAt(x,z)!==b)continue;
   if(kind==='skipper'&&coastDistance(b,x-b.x,z-b.y)>40)continue;
   if(b&&(vista.blocked(x,z)||b.sites.some(o=>Math.hypot(b.x+o.x-x,b.y+o.z-z)<12)))continue;
   if(b){
    const h=P.ground(m.x,m.z),rise=P.ground(x,z)-h;
    if(Math.abs(rise)>r*.25)continue;
    let clear=true;
    for(let i=1;i<6;i++){
     const t=i/6,u=m.x+(x-m.x)*t,v=m.z+(z-m.z)*t;
     if(vista.blocked(u,v)||P.ground(u,v)>h+rise*t+2){clear=false;break}
    }
    if(!clear)continue
   }
   return {x,z,a}
  }
 }
 const recent=k=>k===last&&P.time-lastAt<100;
 function reveal(kind,b,q){
  sign=null;
  const o=meeting={kind,b,...q,t:0,d:0,drip:0,seen:false};
  last=kind;lastAt=P.time;wait=0;
  if(kind==='rimehorn'){
   P.sound('roar');o.foe=P.spawn(kind,q.x,q.z,{group:'wild',t:2.7});
  }else P.sound(b?'find':'toll');
  return true
 }
 W.meet=kind=>{
  const b=P.land();
  if(meeting||unsafe(b)||!notes[kind]||recent(kind)||!!b===(kind==='bellreef'))return false;
  let q;for(const r of (kind==='skipper'?[32,54,76,102]:b?[kind==='rimehorn'?33:23]:[245])){q=place(b,r,kind);if(q)break}
  if(!q)return false;
  return reveal(kind,b,q)
 };
 // A real local cue leads to the meeting rather than the animal popping in.
 function leaveSign(kind,b){
  if(kind==='skipper'){
   const q=place(b,32,kind)||place(b,54,kind)||place(b,76,kind);
   if(!q)return false;sign={kind,b,...q,t:0};return true
  }
  const q=place(b,kind==='rimehorn'?35:27,kind);
  if(!q)return false;sign={kind,b,...q,t:0};
  P.sound(kind==='rimehorn'?'warn':'find');return true
 }
 W.light=()=>{
  const o=meeting;if(!o||P.busy()||o.t>29)return null;
  if(o.kind==='bellreef')return {x:o.x,z:o.z,y:40,strength:Math.max(0,Math.min(1,(400-dist(o.x,o.z))/230)),kind:o.kind,t:o.t};
  if(o.kind==='reedlamp')return {x:o.x,z:o.z,y:P.ground(o.x,o.z)+4,strength:o.dark?.06:.8,kind:o.kind,t:o.t};
  return null
 };
 function habitat(b){
  const phase=((P.clock(P.time*1000,b)/360000)%1+1)%1;
  if(!b)return phase>.12&&phase<.32&&climateAt(player.x,player.y).offshore>900?'bellreef':null;
  if(b.cold||b.weather==='snow')return phase>.61||phase<.1?'rimehorn':null;
  if(b.biome==='marsh'&&(b.weather==='mist'||phase>.18&&phase<.4))return 'reedlamp';
  if(coastDistance(b,player.x-b.x,player.y-b.y)<115&&(phase>.75||phase<.18))return 'skipper'
 }
 P.parts.push({combat:true,tick(dt){
  const b=P.land();
  if(unsafe(b)||meeting&&meeting.b!==b||sign&&sign.b!==b){if(meeting||call||sign)W.dismiss();return}
  if(sign){
   sign.t+=dt;const d=dist(sign.x,sign.z);
   if(d<24&&sign.t>1)return reveal(sign.kind,b,sign);
   if(sign.t>42||d>130)W.dismiss();
   return
  }
  if(!meeting){
   if(call>0){call-=dt;if(call<=0)W.meet('bellreef');return}
   if(!walking)return;
   wait+=dt;
   if(wait<(b?90:120))return;
   const k=habitat(b);if(!k||recent(k))return;
   if(!b){
    wait=0;if(Math.random()>.23)return;
    call=60;P.sound('toll');P.ui.note('One low note, far beneath the keel.',3500)
   }else if(leaveSign(k,b))wait=0;
   return
  }
  const o=meeting;
  o.t+=dt;
  const target=o.foe||o,range=dist(target.x,target.z);
  const angle=Math.atan2(target.x-player.x,player.y-target.z);
  if(!o.seen&&o.t>1.2&&range<(o.kind==='bellreef'?370:43)&&Math.abs(P.turn(yaw,angle))<.92){o.seen=true;recordMeeting(o.kind)}
  if(o.kind==='rimehorn'){
   if(o.foe&&o.foe.wind&&o.t>(o.breath||0)){o.breath=o.t+.32;const v=o.foe;vista.stage.burst(v.x+Math.sin(v.rot)*3,P.ground(v.x,v.z)+4,v.z+Math.cos(v.rot)*3,5,'#e9ffff',3,3,.8)}
   if(!P.foes.includes(o.foe)||o.t>48)W.dismiss();
   return
  }
  if(o.kind==='bellreef'){
   o.x+=Math.cos(o.a)*dt*12;o.z+=Math.sin(o.a)*dt*12;
   if(o.t>45||dist(o.x,o.z)>1150||islandAt(o.x,o.z))return W.dismiss();
   if(o.t>30)return;
   if(o.t>(o.exhale||0)){o.exhale=o.t+5.4;P.sound('toll');o.plume=o.t;}
   if(o.t-o.plume<1.25&&o.t>(o.spray||0)){o.spray=o.t+.11;vista.stage.burst(o.x,53,o.z,14,'#affff1',17,56,2.3)}
   o.drip-=dt;
   if(o.drip<0){
    o.drip=.12;
    for(const side of [-1,1]){
     const u=56*Math.sin(o.t*2.7),v=side*35;
     vista.stage.burst(o.x+Math.cos(o.a)*u+Math.sin(o.a)*v,.6,o.z+Math.sin(o.a)*u-Math.cos(o.a)*v,12,'#e3fffb',12,17,1.35)
    }
   }
   return
  }
  if(o.t>35||dist(o.x,o.z)>95)return W.dismiss();
  const lamp=o.kind==='reedlamp';
  o.dark=lamp&&o.t%5>3;
  if(o.dark&&walking)o.missed=true;
  if(o.t%5>1&&o.t%5<2)o.missed=false;
  o.move=o.t>1.8&&!o.dark&&dist(o.x,o.z)<21&&!o.missed;
  if(o.move&&o.d<36){
   const d=dt*(lamp?4:7),x=o.x+d*Math.sin(o.a),z=o.z-d*Math.cos(o.a);
   if(islandAt(x,z)===b&&!vista.blocked(x,z)&&(o.kind!=='skipper'||coastDistance(b,x-b.x,z-b.y)<42)){o.x=x;o.z=z;o.d+=d}
   else o.a+=dt*2
  }
  if(o.d>=36&&dist(o.x,o.z)<8){
   if(P.on)P.coins(lamp?2:1);
   P.sound('find');vista.stage.burst(o.x,P.ground(o.x,o.z)+1,o.z,22,'#ffc55f',4,7,.85);
   P.ui.note(lamp?'A glint between the reeds.':'A copper disk in the sand.');W.dismiss()
  }
 },struck(){
  if(meeting&&['skipper','reedlamp'].includes(meeting.kind)&&dist(meeting.x,meeting.z)<12)W.dismiss()
 },draw(l){
  const o=meeting;if(P.cave||P.busy())return;
  if(sign){const {kind,x,z,a,t}=sign;
   if(kind==='skipper')for(let i=0;i<5;i++){const u=2.1*i,v=(i%2?1:-1)*.6;l.push({id:'track'+i,kind:'pawprint',tint:'#77533a',x:x-Math.sin(a)*u+Math.cos(a)*v,z:z+Math.cos(a)*u+Math.sin(a)*v,size:1,rot:-a})}
   else if(kind==='reedlamp')l.push({id:'distant-light',kind:'wakeglow',x,z,y:P.ground(x,z)+3.2,size:2.4+.5*Math.sin(t*3),tint:'#b5ff88'});
   else if(Math.floor(t*2)%2===0)l.push({id:'cold-breath',kind:'wakeglow',x,z,y:P.ground(x,z)+3,size:2,tint:'#edf7ff'});
  }
  if(!o)return;
  const {kind,x,z,a,t}=o;
  if(kind==='rimehorn')return;
  const rot=o.move?Math.PI-a:Math.atan2(player.x-x,player.y-z);
  if(kind==='bellreef'){
   const dx=Math.cos(a),dz=Math.sin(a),lift=5+Math.sin(t*.88)*4-45*Math.max(0,t-26);
   if(t<30)l.push({id:'wild',kind,x,z,rot:Math.PI/2-a,y:0,lift,size:15.4,roll:.06*Math.sin(t*.51)});
   for(let i=0;i<32;i++){
    const f=i/32,j=3*i+.7*t;
    const u=175-470*f-12*Math.max(0,t-30),v=(i%2?1:-1)*(61+8*Math.sin(j)+f*32);
    l.push({id:'foam'+i,kind:'wakeglow',tint:f<.5?'#e4ffff':'#3afddf',x:x+dx*u+dz*v,z:z+dz*u-dx*v,y:.64,rot:-a+.14*Math.sin(j),size:Math.min(1,(45-t)/12)*(1-f*.73)*(40+5*Math.sin(j))})
   }
  }else{
   l.push({id:'wild',kind,x,z,rot,move:+o.move,size:kind==='reedlamp'?(o.dark?.55:2.35):1.65});
   if(kind==='reedlamp')l.push({id:'pool',kind:'wakeglow',x,z,y:P.ground(x,z)+.18,size:o.dark?1.3:7,tint:'#dfff79'});
   if(kind==='skipper')l.push({id:'young',kind,x:x-3.6*Math.cos(a),z:z-3.6*Math.sin(a),rot:rot+.28,move:+o.move,size:1.2})
  }
 }})
}
