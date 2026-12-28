'use strict';
// 031 · Breakwater Station on Lark Quay. Physical gates and the service
// entrance use the renderer's precise footprint. The local optional story
// is saved in the existing voyage flags and never changes a campaign step.
{
const P=Play,F=P.fort={active:false,alarm:false},marine=()=>P.save.side==='marine',pirate=()=>P.save.side==='pirate';
const uniform=(seed,rank=0,extra={})=>({seed,marine:true,marineRank:rank,coat:'#e5e9e1',hair:'#4a3b33',style:seed%15,body:'human',...extra});
const commander={name:'Commander Mara Fenwick',role:'commands Breakwater Station',look:uniform(265,3,{hair:'#cab7a6',style:5,female:true})};
const sentry={name:'Sentry Kit Vale',role:'south gate watch',look:uniform(267,1,{hair:'#292a36',style:1})};
const prisoner={name:'Ivo Brann',role:'a fisherman waiting on a hearing',look:{seed:269,coat:'#7a5947',hair:'#52442d',style:7,body:'human'}};
const flag=()=>P.save.flags.breakwater||0;
const mark=n=>{P.save.flags.breakwater=n;P.keep()};
const escape=()=>P.save.flags.breakwaterEscape||0;
const fled=()=>escape()===2;
const canEscape=()=>pirate()&&flag()<3&&!fled();
F.cellOpen=()=>!!F.escort||fled();
const route=[[7,-23],[7,-17],[17,-13],[19,3],[-30,3],[-30,13],[-66,13],[-66,3],[-92,3]];
const brann=()=>F.escort||{u:fled()?-95:7,v:fled()?5:flag()===3?-21:-40,rot:0};
const spot=(u,v)=>({x:F.x+u,z:F.z+v});
const close=(u,v,r=8)=>{const p=spot(u,v);return P.far(p.x,p.z)<r};
const offer=(u,v,label,fn,r=9)=>{if(close(u,v,r)){let p=spot(u,v),d=P.far(p.x,p.z);if(!P.near||P.near.d>d*.01-.7)P.near={label,fn,d:d*.01-.7}}};
const say=(who,lines,choices)=>P.ui.say(who,lines,null,choices);
function gate(){
 if(pirate()){say(sentry,['There is a notice on the gate. If you are not on the roll, you are not coming through.','The west yard is none of my business. It is the stores officer’s.']);return}
 say(sentry,[marine()?'Morning, sailor. Show the gate your coat and walk in.':'Visitors may pass. Leave your weapons in their sheaths.','Commander Fenwick is by the signal bell. The cells are behind the court.'])
}
function commanderTalk(){
 if(fled()){say(commander,['I found his hat on a hook. I did not find a signed order to stop him walking home.','If anyone asks, the papers were still on my desk.']);return}
 if(flag()===3){say(commander,['Brann walked out of here with his hat on his head. The order to hold him has no signature. They have received my report.','There is a great deal of difference between a locked door and a verdict.']);return}
 if(flag()===2){say(commander,['That is his statement? There’s no signature on the detention order. It doesn’t even name an offence.','You could lose the statement, and nobody would be the wiser. Or we could put both papers on the same desk.'],[
  {say:'Put the papers together.',then:()=>{if(flag()!==2)return;P.save.flags.breakwater=3;P.coins(12);P.regard?.(1,marine()?1:0,'the hearing at Breakwater Station');P.log('Lark Quay','Ivo Brann was released after Commander Fenwick read his statement.');P.keep();P.ui.note('Brann is free · +12 coins',2500)}},
  {say:'Let me think about it.'}
 ]);return}
 if(flag()===1){say(commander,['Take him the blank paper. Ask what happened. I want his own words, not the watch’s.']);return}
 say(commander,[pirate()?'You are not on the roll. I am going to pretend, for about a minute, that you have a perfectly ordinary reason to be here.':'Welcome to Breakwater Station. The sea is rough, the ink is dry, and the gate works.','I have a fisherman in the east cell. Someone said he carried a bad letter; there is no letter in his pockets. Nobody has written down his account.','Would you take him a blank sheet? It is not an order.'],[
  {say:'I will hear him.',then:()=>{if(!flag()){mark(1);P.ui.note('Speak to Ivo at the holding cells.',2200)}}},
  {say:'Not today.'}
 ])
}
function enoughTime(){
 say(prisoner,['I can hear them setting the stove for the night. By morning they will have put me on a transport.','I am taking my own boat home. Are you going to help me with the grille?'],[
  {say:'Help Ivo out.',then:()=>{if(!canEscape())return;P.save.flags.breakwaterEscape=1;P.keep();P.ui.note('Lift the grille when you are ready.',2300)}},
  {say:'Wait for the hearing.'}
 ])
}
function planAtGrille(){
 say(prisoner,['If the watch stops us, I know the way back to this bench. I would prefer my own, at home.'],[
  {say:'Lift it together.',then:liftGrille},
  {say:'Go back to the hearing.',then:()=>{P.save.flags.breakwaterEscape=0;P.keep();P.ui.note('Speak to Fenwick about the hearing.',2400)}}
 ])
}
function liftGrille(){
 if(!canEscape()||escape()!==1||F.escort)return;
 F.escort={u:7,v:-38,rot:0,index:0,pause:0,hat:false};
 F.alarm=false;P.foes=P.foes.filter(foe=>foe.group!=='fort');
 P.sound('crack');P.ui.note('Walk with Ivo to the blue stores sign outside the west yard.',3000);
}
function escapeTick(dt){
 const e=F.escort;if(!e)return;
 if(!canEscape()){F.escort=null;return}
 const here=spot(e.u,e.v),player=P.me(),gap=P.far(here.x,here.z);
 if(gap>18){
  if(!e.called){P.ui.note('Ivo is waiting for you.',1700);e.called=true}
  return
 }
 e.called=false;
 if(e.pause>0){e.pause-=dt;return}
 for(let i=0;i<2;i++){
  const q=patrol(P.time,i),p=spot(q.u,q.v);
  if(Math.hypot(q.u-e.u,q.v-e.v)<4.7||Math.hypot(p.x-player.x,p.z-player.z)<4){
   F.escort=null;P.sound('warn');P.ui.note('The watch put Ivo back in his cell. Return to the grille to try again.',4200);return
  }
 }
 const target=route[e.index];
 if(e.u<-88&&player.x-F.x<-80&&gap<=7){
  F.escort=null;P.save.flags.breakwaterEscape=2;P.coins(12);
  P.log('Lark Quay','Ivo Brann walked out of Breakwater Station through the west yard.');
  P.keep();P.sound('win');P.ui.note('Ivo is free · +12 coins',2500);return
 }
 if(!target)return;
 const u=target[0]-e.u,v=target[1]-e.v,d=Math.hypot(u,v),pace=Math.min(d,dt*9);
 if(d<.18){
  e.index++;
  if(e.index===2&&!e.hat){
   e.hat=true;e.pause=1.35;
   P.ui.note('“My hat stays on the hook. Let him count the hat.” — Ivo',2500);
  }
  return
 }
 if(gap<2.1&&e.index<route.length-1)return;
 e.u+=u*pace/d;e.v+=v*pace/d;e.rot=Math.atan2(u,v);
}
function cellTalk(){
 if(flag()===3){say(prisoner,['The door was unlocked this morning. I’ve come back for my hat. Would you believe they’ve filed it?']);return}
 if(!flag()){
  const lines=['I was taking the boat out before dawn. Somebody said I had a letter. All I had was a sandwich.','The commander said I could put down what happened, if somebody brought a sheet.'];
  say(prisoner,lines,canEscape()?[
   {say:'Why are you in a hurry?',then:enoughTime},
   {say:'I will talk to Fenwick.'}
  ]:undefined);return
 }
 if(flag()===2){say(prisoner,['It’s all there. Show her the line at the bottom. I wrote it twice.']);return}
 say(prisoner,['I wrote down the time, the name of the boat and the colour of the net. I have signed it.','The letter never existed. Take it to the commander.'],[
  {say:'Take the statement.',then:()=>{if(flag()===1){mark(2);P.ui.note('Return Brann’s statement to Fenwick.',2400)}}},
  ...(canEscape()?[{say:'Why are you in a hurry?',then:enoughTime}]:[]),
  {say:'Wait here.'}
 ])
}
const baseBodies=P.bodies;P.bodies=()=>{const a=baseBodies();if(!F.active)return a;const q=brann();for(const [u,v] of [[-11,76],[25,-10],[q.u,q.v]]){const p=spot(u,v);a.push([p.x,p.z,1.1])}if(!guarded())for(let i=0;i<2;i++){const q=patrol(P.time,i),p=spot(q.u,q.v);a.push([p.x,p.z,1.1])}for(let i=0;i<6;i++){const p=spot(-19+(i%3)*12,11+Math.floor(i/3)*12);a.push([p.x,p.z,1.1])}return a};
const inside=()=>{const m=P.me();return Math.abs(m.x-F.x)<69&&Math.abs(m.z-F.z)<63};
const watchPath=[[-48,48],[-48,17],[-34,17],[-34,48]];
let rooms;import('./garrison-room-layout.js').then(m=>rooms=m);
const room=P.stationRoom=(id,face=Math.PI)=>{const plan=rooms?.breakwaterRoomPlan(id);if(!plan||P.busy())return;plan.station=id;plan.face=face;P.fade(()=>P.enterCave(P.land(),{name:plan.rooms[0].name,theme:'temple',plan}))};
// A house of the Marines for a Marine: by rank.
P.stationDoor=(x,z,id,label,need,face)=>{const d=P.far(x,z),ok=(P.save.rank||0)>=need;if(d<7&&(!P.near||P.near.d>d*.1))P.near={label:(ok?'Go into ':'Try ')+label,d:d*.1,fn:()=>ok?room(id,face):P.ui.note(P.ranks[need]+'s and above. Come back with more on your sleeve.',2200)}};
// Marines use the same two houses by the door: the armoury is for everybody, the command house from lieutenant up.
function housesFor(){if(!marine())return;for(const [id,u,label,need] of [['stores',-43,'the armoury',0],['command',47,'the command house',3]])offer(u,-21.2,(P.save.rank||0)>=need?'Go into '+label:'Try '+label,()=>(P.save.rank||0)>=need?room(id):P.ui.note('Lieutenants and above. Come back with more on your sleeve.',2200),7)}
// The real watch, play/watch.js, walks for pirates who are neither under Fenwick's word nor leading Ivo out.
const guarded=()=>P.watch?.cur?.s.id==='breakwater';
(P.watches=P.watches||[]).push({id:'breakwater',waves:2,reach:190,on:()=>F.active&&pirate()&&!F.escort&&flag()!==1&&flag()!==2,at:()=>({x:F.x,z:F.z}),
 inside:(u,v)=>Math.abs(u)<71&&v>-65&&v<66,
 posts:[{path:watchPath},{path:[[40,48],[40,14],[14,30],[14,48]],speed:7},{path:[[-22,-14],[16,-15]],speed:7},{path:[[-63,-26],[-63,40]],speed:7,stop:2.4},{path:[[47,-17]],rank:1,name:'The officer of the watch',key:1,range:22}],
 gates:[[62,-15],[-62,-55],[0,52]],lamps:[[-29,-23],[52,-21],[-17,-18]],
 box:{u:-33,v:-20,label:'the strongbox',pins:4,got:'The patrol orders of this whole coast. Now out, the way you like.',had:()=>!!P.save.flags.breakwaterBox},
 doors:[
  {id:'stores',u:-43,v:-21.2,rank:0,label:'the armoury',enter:()=>room('stores'),things:[{id:'powder',x:30.1,z:29.5,label:'Pour water on the powder',do(w){w.wet=1},note:'No pistols tonight, and fewer of them ready to come.'}]},
  {id:'command',u:47,v:-21.2,rank:3,label:'the command house',enter:()=>room('command'),things:[{id:'hook',x:6.5,z:25,label:'Take the spare key',not:w=>!!w.key,do(w){w.key=1},note:'The spare key. It opens everything here.'}]}],
 done(){P.save.flags.breakwaterBox=1;P.coins(40);P.log('Lark Quay','The patrol orders of Breakwater Station went missing in the night. Nobody saw a thing.');P.keep();P.ui.note('Out with the patrol orders · +40 coins',3000)}});
function patrol(t,i){
 const k=(t*.14+i*2)%4,j=Math.floor(k),w=k-j,a=watchPath[j],b=watchPath[(j+1)%4];
 return {u:a[0]+(b[0]-a[0])*w,v:a[1]+(b[1]-a[1])*w,rot:Math.atan2(b[0]-a[0],b[1]-a[1])}
}
function activate(){
 const b=P.land(),s=b?.sites.find(s=>s.kind==='fort');if(b?.name!=='Lark Quay'||!s||P.cave||P.ship?.aboard||P.ship?.trip){if(F.active){P.foes=P.foes.filter(f=>f.group!=='fort');F.active=false;F.alarm=false;F.escort=null}return false}
 F.x=b.x+s.x;F.z=b.y+s.z;
 const m=P.me(),near=Math.hypot(m.x-F.x,m.z-F.z)<205;
 if(!near){if(F.active){P.foes=P.foes.filter(f=>f.group!=='fort');F.alarm=false;F.escort=null}F.active=false;return false}
 F.active=true;return true
}
P.parts.push({combat:true,tick(dt){
 const out=P.cave?.plan?.station&&P.cave.plan.exit;
 if(out&&!P.busy()&&Math.hypot(P.me().x-out.x,P.me().z-out.z)<3.4)P.near={label:'Go out into the court',d:-2,fn:()=>P.fade(()=>{const f=P.cave?.plan.face??Math.PI;P.leaveCave();yaw=f;dir=yaw-Math.PI/2;P.keep()})};
 if(!activate()||!P.on||P.roam)return;
 offer(0,76,'Speak to gate watch',gate,12);
 offer(25,-10,'Talk to Commander Fenwick',commanderTalk,11);
 if(F.escort){escapeTick(dt);return}
 if(fled())offer(-95,5,'Speak to Brann',()=>say(prisoner,['I left my hat. I can buy a hat. I could not buy another morning at my own quay.']),10);
 else if(canEscape()&&escape()===1)offer(7,-23,'Lift the cell grille',planAtGrille,10);
 else offer(7,-23,flag()===3?'Speak to Brann':'Speak through the cell grille',cellTalk,11);
 housesFor();
 if(guarded()||!pirate()||!inside()||fled())return;
 // One alert per visit: sentries warn the intruder, not every frame.
 if(!F.alarm&&flag()<1&&!P.foes.some(f=>f.group!=='fort')){
  for(let i=0;i<2;i++){const q=patrol(P.time,i);if(close(q.u,q.v,6.1)){
   F.alarm=true;const p=spot(q.u,q.v);P.spawn('cutter',p.x,p.z,{group:'fort',hp:4,look:uniform(275+i,1),name:'Station watch',stay:1});P.sound('warn');P.ui.note('The watch spotted you! Leave the court or defend yourself.',2400);break
  }}
 }
},draw(list,t){
 if(!activate())return;
 const push=(id,kind,u,v,o={})=>list.push({id:'breakwater-'+id,kind,...spot(u,v),...o});
 // The raised gate travels up; its closed position aligns with the exact
 // physical hit rectangle. Open means no actor occupies the walking lane.
 if(pirate()&&!P.roam)push('gate','fortgate',0,66,{size:1});
 push('sentry','person',-11,76,{look:sentry.look,rot:0});
 push('commander','person',25,-10,{look:commander.look,rot:0});
 const q=brann();
 push('prisoner','person',q.u,q.v,{look:prisoner.look,rot:q.rot,move:F.escort&&P.far(F.x+q.u,F.z+q.v)<18 && q.pause<=0 ? .58 : 0});
 push('cell-grille','cellgate',7,-29,{lift:F.cellOpen()?7.3:0});
 push('signal','bell',32,9,{tint:'#d4ad6d',size:1.6});
 for(let i=0;i<6;i++){
  const u=-19+(i%3)*12,v=11+Math.floor(i/3)*12,w=Math.sin(t*2.9),stride=Math.max(0,w);
  push('drill'+i,'person',u,v+stride*3,{look:uniform(280+i),rot:w>.7?Math.PI:0,move:stride,wind:Math.max(0,-w)*.58});
 }
 if(!guarded())for(let i=0;i<2;i++){const q=patrol(t,i);push('patrol'+i,'person',q.u,q.v,{look:uniform(300+i,1),rot:q.rot,move:.6})}
 if(flag()===1||flag()===2){const s=flag()===1?[7,-23]:[25,-10];push('paper','letter',s[0]+2,s[1],{tint:'#f8e7b8',lift:.35})}
}})
}
