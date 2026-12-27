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
  P.ui.note(name+' · '+({skipper:'Follow the pair',rimehorn:'Dodge the charge',reedlamp:'Stop when it dims',bellreef:'Watch the wake'})[k],2000)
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
 let last='',wait=0,meeting=null,call=0;
 const dist=(x,z)=>P.far(x,z);
 W.dismiss=()=>{
  if(meeting?.kind==='rimehorn')P.clearFoes('wild');
  meeting=null;wait=0;call=0
 };
 function unsafe(b){
  if(!W.enabled||P.cave||P.ship?.trip||P.busy()||atlas||book.open||P.sea.danger())return true;
  if(P.on&&(P.goal?.x!=null&&dist(P.goal.x,P.goal.z)<132||P.near||P.foes.some(f=>f.group!=='wild')))return true;
  return !!b?.sites?.some(s=>dist(b.x+s.x,b.y+s.z)<24)
 }
 // Pick a meeting in view. A blocked path or a different island cancels it.
 function place(b,r){
  const m=P.me();
  for(const offset of (b?[.38,-.38,.55,-.55,0]:[-.42,.42,0])){
   const a=yaw+offset,x=m.x+r*Math.sin(a),z=m.z-r*Math.cos(a);
   if(islandAt(x,z)!==b)continue;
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
 W.meet=kind=>{
  const b=P.land();
  if(meeting||unsafe(b)||!notes[kind]||kind===last||!!b===(kind==='bellreef'))return false;
  const q=place(b,b?(kind==='rimehorn'?45:16):235);if(!q)return false;
  const o=meeting={kind,b,...q,t:0,d:0,drip:0};
  last=kind;wait=0;recordMeeting(kind);
  if(kind==='rimehorn'){
   P.sound('roar');o.foe=P.spawn(kind,q.x,q.z,{group:'wild',t:1.8});
  }else P.sound(b?'find':'toll');
  return true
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
  if(unsafe(b)||meeting&&meeting.b!==b){if(meeting||call)W.dismiss();return}
  if(!meeting){
   if(call>0){call-=dt;if(call<=0)W.meet('bellreef');return}
   if(!walking)return;
   wait+=dt;
   if(wait<(b?90:120))return;
   const k=habitat(b);if(!k||k===last)return;
   if(!b){
    wait=0;if(Math.random()>.23)return;
    call=60;P.sound('toll');P.ui.note('One low note, far beneath the keel.',3500)
   }else W.meet(k);
   return
  }
  const o=meeting;
  o.t+=dt;
  if(o.kind==='rimehorn'){
   if(!P.foes.includes(o.foe)||o.t>48)W.dismiss();
   return
  }
  if(o.kind==='bellreef'){
   o.x+=Math.cos(o.a)*dt*12;o.z+=Math.sin(o.a)*dt*12;
   if(o.t>45||dist(o.x,o.z)>1150||islandAt(o.x,o.z))return W.dismiss();
   if(o.t>30)return;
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
   if(islandAt(x,z)===b&&!vista.blocked(x,z)){o.x=x;o.z=z;o.d+=d}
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
  const o=meeting;if(!o||P.cave||P.busy())return;
  const {kind,x,z,a,t}=o;
  if(kind==='rimehorn')return;
  const rot=o.move?Math.PI-a:Math.atan2(player.x-x,player.y-z);
  if(kind==='bellreef'){
   const dx=Math.cos(a),dz=Math.sin(a),lift=2+Math.sin(t*.88)*2-22*Math.max(0,t-26);
   if(t<30)l.push({id:'wild',kind,x,z,rot:Math.PI/2-a,y:0,lift,size:8.3,roll:.045*Math.sin(t*.51)});
   for(let i=0;i<32;i++){
    const f=i/32,j=3*i+.7*t;
    const u=97-360*f-12*Math.max(0,t-30),v=(i%2?1:-1)*(34+5*Math.sin(j)+f*20);
    l.push({id:'foam'+i,kind:'wakeglow',tint:f<.5?'#e4ffff':'#3afddf',x:x+dx*u+dz*v,z:z+dz*u-dx*v,y:.64,rot:-a+.14*Math.sin(j),size:Math.min(1,(45-t)/12)*(1-f*.73)*(23+3*Math.sin(j))})
   }
  }else{
   l.push({id:'wild',kind,x,z,rot,move:+o.move,size:o.dark?.3:1.17});
   if(kind==='skipper')l.push({id:'young',kind,x:x-3.6*Math.cos(a),z:z-3.6*Math.sin(a),rot:rot+.28,move:+o.move,size:.76})
  }
 }})
}
