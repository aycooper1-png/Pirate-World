'use strict';
// Free roam shares combat with the voyage. The story, rewards and save stay asleep.
{
 const P=Play,option='pirate-world.roam.creatures';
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
  bellreef:['Bellreef','A low bell travels ahead of the combs. The cold light in its wake lasts longer than the sound.'],
  threadwing:['Threadwing','A bright thread of wings leads through wet woodland. Follow slowly to the fruit.'],
  dunesail:['Dune sailback','It buries its sail when approached head-on. Circle around it to find water.'],
  tidebeetles:['Tide beetles','Two beetles wrestle over a piece of driftwood. Wait for the winner to haul it away.'],
  glassmoths:['Glass moths','Four glass-winged moths settle around a luminous bloom when the clearing is still.'],
  hollowbride:['Hollow bride','In the ruins a pale watcher follows hurried feet. When you stand still, it returns to its own threshold.'],
  archcrab:['Arch crab','Ruined tiles ride over a crab’s stone-grey shell. Its raised claws warn of a lunge; strike in the opening.'],
  dusthound:['Dust hound','A sand-coloured hunter raises its tail before the rush. Listen for its warning bark.'],
  stormrays:['Storm rays','Their pale fins rise in a staggered line after the squall. Turn alongside them, not across them.'],
  sporecap:['Spore cap','The golden gills swell before a low cloud. Back away or jump its edge.'],
  cliffcrow:['Cliff crow','A pale-necked crow drops glittering stones as it takes flight. Step away from the dive.']
 };
 const predators=new Set(['rimehorn','archcrab','dusthound','cliffcrow']),seaMeetings=new Set(['bellreef','stormrays']);
 const key='pirate-world.roam.sightings';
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
  P.ui.note(name,1800,true)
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
 let last='',lastAt=-Infinity,wait=0,meeting=null,call=0,callKind='bellreef',sign=null;
 const dist=(x,z)=>P.far(x,z);
 W.dismiss=()=>{
  if(meeting&&predators.has(meeting.kind))P.clearFoes('wild');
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
  for(const offset of (b?(kind==='skipper'?[.38,-.38,.55,-.55,.8,-.8]:(kind==='archcrab'||kind==='dusthound'||kind==='cliffcrow'||kind==='sporecap')?[.48,-.48,.62,-.62,.8,-.8]:[.36,-.36,.55,-.55,.8,-.8]):[-.42,.42,-.6,.6])){
   const heading=kind==='stormrays'&&P.ship?.aboard&&Number.isFinite(P.ship.course)?P.ship.course+Math.PI/2:yaw;
   const a=heading+offset,x=m.x+r*Math.sin(a),z=m.z-r*Math.cos(a);
   // P.land may return null offshore, whereas islandAt returns undefined.
   if((islandAt(x,z)||null)!==(b||null))continue;
   if(kind==='skipper'&&coastDistance(b,x-b.x,z-b.y)>40)continue;
   if(kind==='tidebeetles'&&coastDistance(b,x-b.x,z-b.y)>115)continue;
   if(b&&(vista.blocked(x,z)||b.sites.some(o=>Math.hypot(b.x+o.x-x,b.y+o.z-z)<12)))continue;
   if(b){
    const h=P.ground(m.x,m.z),rise=P.ground(x,z)-h;
    if(Math.abs(rise)>r*.25)continue;
    if(kind==='sporecap'&&[-6,6].some(u=>{const v=u>0?2:-2,px=x+Math.cos(a)*u+Math.sin(a)*v,pz=z+Math.sin(a)*u-Math.cos(a)*v;return islandAt(px,pz)!==b||vista.blocked(px,pz)||Math.abs(P.ground(px,pz)-P.ground(x,z))>2}))continue;
    if(kind==='glassmoths'&&[0,1,2,3,4,5].some(i=>{const u=x+7*Math.cos(i*Math.PI/3),v=z+7*Math.sin(i*Math.PI/3);return islandAt(u,v)!==b||vista.blocked(u,v)||Math.abs(P.ground(u,v)-P.ground(x,z))>3}))continue;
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
 // Rays leap across the water ahead of the bow in a staggered arc.
 // Same position function for rendered animal and landing splash.
 const rayPose=(o,t,i)=>{
  const phase=((t+i*.58)%3.8+3.8)%3.8,u=(i-1.5)*19+t*7+(phase-1)*5,v=7+5*Math.cos((i-1.5)*.8);
  const x=o.x+Math.cos(o.a)*u+Math.sin(o.a)*v,z=o.z+Math.sin(o.a)*u-Math.cos(o.a)*v;
  return {x,z,phase,leap:phase<2.3?Math.sin(phase*Math.PI/2.3)*24:-4};
 };
 const recent=k=>k===last&&P.time-lastAt<100;
 function reveal(kind,b,q){
  sign=null;
  const o=meeting={kind,b,...q,t:0,d:0,drip:0,seen:false};
  last=kind;lastAt=P.time;wait=0;
  if(kind==='stormrays'){o.lastX=player.x;o.lastZ=player.y}
  if(predators.has(kind)){
   P.sound(kind==='rimehorn'||kind==='dusthound'?'roar':'warn');o.foe=P.spawn(kind,q.x,q.z,{group:'wild',t:2.7,asleep:kind!=='rimehorn',wake:23});
  }else P.sound(b?'find':'toll');
  return true
 }
 W.meet=kind=>{
  const b=P.land();
  if(meeting||unsafe(b)||!notes[kind]||recent(kind)||!!b===seaMeetings.has(kind))return false;
  let q;for(const r of (kind==='skipper'?[32,54,76,102]:b?(kind==='tidebeetles'?[23,16,32,12]:kind==='glassmoths'?[23,30,16]:[predators.has(kind)?36:26,32,42]):kind==='stormrays'?[48,65,80]:[245])){q=place(b,r,kind);if(q)break}
  if(!q)return false;
  return reveal(kind,b,q)
 };
 // A real local cue leads to the meeting rather than the animal popping in.
 function leaveSign(kind,b){
  if(kind==='skipper'){
   const q=place(b,32,kind)||place(b,54,kind)||place(b,76,kind);
   if(!q)return false;sign={kind,b,...q,t:0};return true
  }
  const q=kind==='tidebeetles'||kind==='glassmoths'?[27,18,13,36].map(r=>place(b,r,kind)).find(Boolean):place(b,kind==='rimehorn'?35:27,kind);
  if(!q)return false;sign={kind,b,...q,t:0};
  P.sound(predators.has(kind)?'warn':'find');return true
 }
 W.light=()=>{
  const o=meeting;if(!o||P.busy()||o.t>29)return null;
  if(o.kind==='bellreef')return {x:o.x,z:o.z,y:40,strength:Math.max(0,Math.min(1,(400-dist(o.x,o.z))/230)),kind:o.kind,t:o.t};
  if(o.kind==='glassmoths')return {x:o.x,z:o.z,y:P.ground(o.x,o.z)+2.6,strength:o.settled?.9:.6,kind:o.kind,t:o.t};
  if(o.kind==='reedlamp')return {x:o.x,z:o.z,y:P.ground(o.x,o.z)+4,strength:o.dark?.06:.8,kind:o.kind,t:o.t};
  return null
 };
 function habitat(b){
  const phase=((P.clock(P.time*1000,b)/360000)%1+1)%1;
  if(!b){const front=climateAt(player.x,player.y);
   if(front.offshore>350&&['rain','squall','mist'].includes(front.weather)&&!recent('stormrays'))return 'stormrays';
   return phase>.12&&phase<.32&&front.offshore>900?'bellreef':null
  }
  if(b.cold||b.weather==='snow')return phase>.68||phase<.1?'rimehorn':null;
  const coast=coastDistance(b,player.x-b.x,player.y-b.y);
  if(!b.dry&&b.biome!=='marsh'&&coast<105&&!b.cold&&phase>=.18&&phase<.38&&!recent('tidebeetles'))return 'tidebeetles';
  if(b.dry&&phase<.18)return 'dunesail';
  if(b.dry&&phase>=.18&&phase<.38&&!recent('dusthound'))return 'dusthound';
  const ruins=b.sites.some(s=>s.kind==='ruins'&&Math.hypot(b.x+s.x-player.x,b.y+s.z-player.y)<125);
  if(ruins&&phase<.38&&!recent('archcrab'))return 'archcrab';
  if((b.wet||b.weather==='rain')&&['forest','cloudwood','bamboo','spore','cypress','palm'].includes(b.biome)&&phase>.4&&phase<.73&&!recent('sporecap'))return 'sporecap';
  if((b.type==='ridge'||coast<80&&['rain','squall','dust'].includes(b.weather))&&phase<.38&&!recent('cliffcrow'))return 'cliffcrow';
  if(b.sites.some(s=>s.kind==='ruins'&&Math.hypot(b.x+s.x-player.x,b.y+s.z-player.y)<125)&&phase>.38&&phase<.68)return 'hollowbride';
  if(['cloudwood','forest','bamboo','palm','sakura','cypress','spore'].includes(b.biome)){
   if(phase>.38&&phase<.68&&['clear','bloom'].includes(b.weather))return 'glassmoths';
   if(b.wet&&phase<.32)return 'threadwing'
  }
  if(b.biome==='marsh'&&(b.weather==='mist'||phase>.18&&phase<.4))return 'reedlamp';
  if(coastDistance(b,player.x-b.x,player.y-b.y)<115&&(phase>.75||phase<.18))return 'skipper'
 }
 P.parts.push({combat:true,tick(dt){
  const b=P.land();
  if(unsafe(b)||meeting&&meeting.b!==b||sign&&sign.b!==b){if(meeting||call||sign)W.dismiss();return}
  if(sign){
   sign.t+=dt;const d=dist(sign.x,sign.z);
   if(d<24&&sign.t>1){
    const q=(predators.has(sign.kind)&&sign.kind!=='rimehorn'?[32,36,28,42]:[16,21,28,36]).map(r=>place(b,r,sign.kind)).find(Boolean);
    if(q)return reveal(sign.kind,b,q)
   }
   if(sign.t>42||d>130)W.dismiss();
   return
  }
  if(!meeting){
   if(call>0){call-=dt;if(call<=0)W.meet(callKind);return}
   if(!walking)return;
   wait+=dt;
   if(wait<(b?90:120))return;
   const k=habitat(b);if(!k||recent(k))return;
   if(!b){
    wait=0;if(Math.random()>(k==='stormrays'?.55:.23))return;
    callKind=k;call=k==='stormrays'?5:60;P.sound(k==='stormrays'?'splash':'toll');P.ui.note(k==='stormrays'?'Silver fins rise beyond the bow.':'One low note, far beneath the keel.',3500)
   }else if(leaveSign(k,b))wait=0;
   return
  }
  const o=meeting;
  o.t+=dt;
  // A sailing ship is hundreds of world units per second. The school
  // initially travels alongside it, then peels away rather than flashing
  // past the camera in a fraction of a frame. Never follow a teleport.
  if(o.kind==='stormrays'){
   const dx=player.x-o.lastX,dz=player.y-o.lastZ,k=Math.max(0,Math.min(1,(9-o.t)/3));
   if(Math.hypot(dx,dz)>1200)return W.dismiss();
   o.x+=dx*k;o.z+=dz*k;o.lastX=player.x;o.lastZ=player.y;
  }
  const target=o.foe||o,range=dist(target.x,target.z);
  const angle=Math.atan2(target.x-player.x,player.y-target.z);
  if(!o.seen&&o.t>1.2&&range<(seaMeetings.has(o.kind)?370:43)&&Math.abs(P.turn(yaw,angle))<.92){o.seen=true;recordMeeting(o.kind)}
  if(predators.has(o.kind)){
   if(o.kind==='rimehorn'&&o.foe&&o.foe.wind&&o.t>(o.breath||0)){o.breath=o.t+.32;const v=o.foe;vista.stage.burst(v.x+Math.sin(v.rot)*3,P.ground(v.x,v.z)+4,v.z+Math.cos(v.rot)*3,5,'#e9ffff',3,3,.8)}
   if(o.kind==='dusthound'&&o.foe?.wind&&o.t>(o.dust||0)){o.dust=o.t+.22;vista.stage.burst(o.foe.x,P.ground(o.foe.x,o.foe.z)+.5,o.foe.z,5,'#d2ad7b',3,2,.5)}
   if(!P.foes.includes(o.foe)||o.t>48||range>115)W.dismiss();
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
  if(o.kind==='stormrays'){
   if(o.t>28||range>420)return W.dismiss();
   for(let i=0;i<4;i++){const p=rayPose(o,o.t,i),old=rayPose(o,o.t-dt,i);
    if(old.phase<2.3&&p.phase>=2.3&&!islandAt(p.x,p.z))vista.stage.burst(p.x,.3,p.z,18,'#e2f7ff',17,14,1)}
   return
  }
  if(o.kind==='sporecap'){
   if(o.t>30||range>95)return W.dismiss();
   if(!o.puffed&&range<13){o.charge=(o.charge||0)+dt;if(!o.warned){P.sound('warn');o.warned=true}
    if(o.charge>=1.25){o.puffed=true;o.cloud=1.2;P.sound('splash');vista.stage.burst(o.x,P.ground(o.x,o.z)+1.1,o.z,42,'#d6e8a2',9,3,1.15);
     if(range<10&&(typeof jumpHeight!=='function'||jumpHeight()<1.5))P.hurt(1,'Spore cloud.',{air:1})}}
   else if(!o.puffed){o.charge=Math.max(0,(o.charge||0)-dt*1.8);if(!o.charge)o.warned=false}
   if(o.cloud>0)o.cloud=Math.max(0,o.cloud-dt);
   return
  }
  if(['threadwing','dunesail','tidebeetles','glassmoths','hollowbride'].includes(o.kind)){
   if(o.t>48||range>125)return W.dismiss();
   const pace=typeof groundSpeed==='number'?groundSpeed:walking?40:0,running=walking&&pace>17;
   const angleToPlayer=Math.atan2(player.x-o.x,player.y-o.z);
   const advance=(v,a)=>{
    const x=o.x+dt*v*Math.sin(a),z=o.z+dt*v*Math.cos(a);
    if(islandAt(x,z)===b&&!vista.blocked(x,z)&&Math.abs(P.ground(x,z)-P.ground(o.x,o.z))<2.5){o.x=x;o.z=z;o.rot=a;o.move=v>0;return true}
    return false
   };
   const reward=(coins,heal=0)=>{
    if(P.on){if(coins)P.coins(coins);if(heal)P.heal(heal)}
    P.sound('find');vista.stage.burst(o.x,P.ground(o.x,o.z)+1,o.z,12,'#ffdd90',4,6,.8);W.dismiss()
   };
   o.move=false;
   if(o.kind==='threadwing'){
    if(running&&range<13)return W.dismiss();
    if(o.t>2&&range<25&&range>6&&o.d<35){
     if(advance(5.2,Math.PI-o.a))o.d+=5.2*dt;else o.a+=dt*2
    }
    if(o.d>34&&range<8)reward(0,1)
   }else if(o.kind==='dunesail'){
    o.heading??=angleToPlayer;
    const front=Math.abs(P.turn(o.heading,angleToPlayer))<1.05;
    o.shell=Math.max(0,Math.min(1,(o.shell||0)+dt*((o.t>2.2&&(front&&range<13||running&&range<18))?3.2:-.7)));
    if(!front&&range<12&&o.shell<.1&&o.t>3)o.d+=dt;
    if(o.d>2)reward(0,1)
   }else if(o.kind==='tidebeetles'){
    if(running&&range<12)return W.dismiss();
    if(o.t>12&&o.d<16){
     if(advance(4,Math.PI-o.a))o.d+=4*dt;else o.a+=dt*2
    }
    if(o.d>=15&&range<8)reward(1);
    if(o.t<12&&Math.floor(o.t*2)!==o.clash){o.clash=Math.floor(o.t*2);if(o.clash%4===0)vista.stage.burst(o.x,P.ground(o.x,o.z)+1,o.z,6,'#cfccb2',3,5,.55)}
   }else if(o.kind==='glassmoths'){
    o.d=walking?0:Math.min(6,o.d+dt);
    if(o.d>5&&range<30&&!o.settled){o.settled=true;P.sound('find');vista.stage.burst(o.x,P.ground(o.x,o.z)+2,o.z,8,'#bcf8ff',5,3,.8)}
   }else{
    o.home??={x:o.x,z:o.z};
    if(running&&range<36&&range>8)advance(8.4,angleToPlayer);
    else if(!walking&&Math.hypot(o.x-o.home.x,o.z-o.home.z)>2)advance(6,Math.atan2(o.home.x-o.x,o.home.z-o.z));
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
  if(meeting&&['skipper','reedlamp','threadwing','dunesail','tidebeetles','glassmoths','hollowbride','sporecap'].includes(meeting.kind)&&dist(meeting.x,meeting.z)<12)W.dismiss()
 },draw(l){
  const o=meeting;if(P.cave||P.busy())return;
  if(sign){const {kind,x,z,a,t}=sign;
   const localSign=()=>l.push({id:'wild-sign',kind:'pawprint',x,z,rot:-a,size:1.5,tint:'#9b7956'});
   if(kind==='skipper')for(let i=0;i<5;i++){const u=2.1*i,v=(i%2?1:-1)*.6;l.push({id:'track'+i,kind:'pawprint',tint:'#77533a',x:x-Math.sin(a)*u+Math.cos(a)*v,z:z+Math.cos(a)*u+Math.sin(a)*v,size:1,rot:-a})}
   else if(['reedlamp','threadwing','glassmoths','hollowbride'].includes(kind))l.push({id:'distant-light',kind:'wakeglow',x,z,y:P.ground(x,z)+3.2,size:2.4+.5*Math.sin(t*3),tint:kind==='reedlamp'?'#b5ff88':'#bdeaff'});
   else if(['tidebeetles','dunesail','archcrab','dusthound','cliffcrow','sporecap'].includes(kind))localSign();
   else if(Math.floor(t*2)%2===0)l.push({id:'cold-breath',kind:'wakeglow',x,z,y:P.ground(x,z)+3,size:2,tint:'#edf7ff'});
  }
  if(!o)return;
  const {kind,x,z,a,t}=o;
  if(predators.has(kind)){
   // Non-attacking companions split away at the first sign of danger.
   if((kind==='dusthound'||kind==='cliffcrow')&&o.foe&&t<7){
    const f=o.foe,air=kind==='cliffcrow',n=air?2:1;
    for(let i=0;i<n;i++){
     const side=i?1:-1,u=side*(9+t*2.6),v=5+t*3.5,px=f.x+Math.cos(a)*u+Math.sin(a)*v,pz=f.z+Math.sin(a)*u-Math.cos(a)*v;
     if(islandAt(px,pz)===o.b&&!vista.blocked(px,pz))l.push({id:'wild-companion'+i,kind,x:px,z:pz,rot:Math.PI-a+side*.65,size:air?2.05:1.85,move:t>1?.8:0,lift:air?1+Math.sin(t*2+i)*1.4:0})
    }
   }return
  }
  const facing=o.rot??Math.atan2(player.x-x,player.y-z);
  const local=(actor,u,v)=>{const px=x+Math.cos(a)*u+Math.sin(a)*v,pz=z+Math.sin(a)*u-Math.cos(a)*v;if(islandAt(px,pz)===o.b&&!vista.blocked(px,pz))l.push({...actor,x:px,z:pz})};
  if(kind==='stormrays'){
   for(let i=0;i<4;i++){
    const {phase,x:px,z:pz,leap}=rayPose(o,t,i),size=4.25;
    if(islandAt(px,pz))continue;
    if(leap>0)l.push({id:i?'ray'+i:'wild',kind:'stormray',x:px,z:pz,y:0,lift:leap-3*size,size,rot:Math.PI/2-a,move:.7,tilt:.42*Math.cos(phase*Math.PI/2.3)});
    l.push({id:'raywake'+i,kind:'wakeglow',x:px-6*Math.cos(a),z:pz-6*Math.sin(a),y:.2,size:6.2,tint:'#d5faff'})
   }return
  }
  if(kind==='sporecap'){
   const charge=Math.min(1,(o.charge||0)/1.25);
   l.push({id:'wild',kind:'sporecap',x,z,size:o.puffed?1.15:1.9+charge*.65,wind:o.puffed?0:charge,attack:'burst',rot:facing});
   for(const side of [-1,1])local({id:'spore-sibling'+side,kind:'sporecap',size:o.puffed?1.15:1.35+charge*.25,wind:o.puffed?0:charge*.65,attack:'burst',rot:facing+side*.45},side*6,side*2);
   if(o.cloud>0)l.push({id:'sporecloud',kind:'mark',x,z,size:10,tint:'#bacc62',fill:o.cloud*.6});return
  }
  if(kind==='threadwing'){
   l.push({id:'wild',kind,x,z,rot:facing,move:+o.move,size:1.5});
   for(let i=1;i<6;i++)local({id:'thread'+i,kind:'wakeglow',size:.8-i*.08,tint:'#b4faff',y:P.ground(x,z)+4+i*.24},Math.sin(t*2-i*.7)*2,-i*1.4);
   if(o.d>=34)local({id:'fruit',kind:'wakeglow',size:1.1,tint:'#ffcf66'},0,2);return
  }
  if(kind==='dunesail'){
   l.push({id:'wild',kind,x,z,rot:o.heading??Math.PI-a,move:0,shell:o.shell||0,size:1.55,lift:-.45*(o.shell||0)});return
  }
  if(kind==='tidebeetles'){
   l.push({id:'wild',kind:'tidebeetle',x,z,rot:o.t>12?facing:a-Math.PI/2,move:o.t>12?1:.45,size:1.45});
   if(o.t<12)local({id:'rival',kind:'tidebeetle',rot:a+Math.PI/2,move:.45,size:1.3,tint:'#b56f29'},3.6+Math.sin(t*3),0);
   local({id:'driftwood',kind:'driftwood',rot:a+.5,size:1.2},1.45,o.t>12?1.5:.4);return
  }
  if(kind==='glassmoths'){
   const r=4.4+4.3*(1-Math.min(1,o.d/5));
   for(let i=0;i<4;i++){const u=i*Math.PI/2+t*Math.max(0,1-o.d/5)*.4;local({id:i?'moth'+i:'wild',kind:'glassmoth',rot:u,move:o.settled?0:.45,settled:o.settled,size:2.45,lift:(o.settled?-5.5:-3.5)+Math.sin(t+i)*.8},Math.sin(u)*r,Math.cos(u)*r)}
   l.push({id:'bloom',kind:'glassbloom',x,z,size:1.65});
   l.push({id:'bloom-halo',kind:'wakeglow',x,z,size:5.1,y:P.ground(x,z)+.2,tint:'#d2f1ff'});return
  }
  if(kind==='hollowbride'){l.push({id:'wild',kind:'bride',x,z,rot:facing,move:+o.move,size:1.45,lift:.7});return}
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
