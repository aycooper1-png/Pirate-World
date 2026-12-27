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
const spot=(u,v)=>({x:F.x+u,z:F.z+v});
const close=(u,v,r=8)=>{const p=spot(u,v);return P.far(p.x,p.z)<r};
const offer=(u,v,label,fn,r=9)=>{if(close(u,v,r)){let p=spot(u,v),d=P.far(p.x,p.z);if(!P.near||P.near.d>d*.01-.7)P.near={label,fn,d:d*.01-.7}}};
const say=(who,lines,choices)=>P.ui.say(who,lines,null,choices);
function gate(){
 if(pirate()){say(sentry,['There is a notice on the gate. If you are not on the roll, you are not coming through.','The west yard is none of my business. It is the stores officer’s.']);return}
 say(sentry,[marine()?'Morning, sailor. Show the gate your coat and walk in.':'Visitors may pass. Leave your weapons in their sheaths.','Commander Fenwick is by the signal bell. The cells are behind the court.'])
}
function commanderTalk(){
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
function cellTalk(){
 if(flag()===3){say(prisoner,['The door was unlocked this morning. I’ve come back for my hat. Would you believe they’ve filed it?']);return}
 if(!flag()){say(prisoner,['I was taking the boat out before dawn. Somebody said I had a letter. All I had was a sandwich.','The commander said I could put down what happened, if somebody brought a sheet.']);return}
 if(flag()===2){say(prisoner,['It’s all there. Show her the line at the bottom. I wrote it twice.']);return}
 say(prisoner,['I wrote down the time, the name of the boat and the colour of the net. I have signed it.','The letter never existed. Take it to the commander.'],[
  {say:'Take the statement.',then:()=>{if(flag()===1){mark(2);P.ui.note('Return Brann’s statement to Fenwick.',2400)}}},
  {say:'Wait here.'}
 ])
}
const baseBodies=P.bodies;P.bodies=()=>{const a=baseBodies();if(!F.active)return a;for(const [u,v] of [[-11,76],[25,-10],[7,flag()===3?-21:-40]]){const p=spot(u,v);a.push([p.x,p.z,1.1])}for(let i=0;i<2;i++){const q=patrol(P.time,i),p=spot(q.u,q.v);a.push([p.x,p.z,1.1])}for(let i=0;i<6;i++){const p=spot(-19+(i%3)*12,11+Math.floor(i/3)*12);a.push([p.x,p.z,1.1])}return a};
const inside=()=>{const m=P.me();return Math.abs(m.x-F.x)<69&&Math.abs(m.z-F.z)<63};
const watchPath=[[-48,48],[-48,17],[-34,17],[-34,48]];
function patrol(t,i){
 const k=(t*.14+i*2)%4,j=Math.floor(k),w=k-j,a=watchPath[j],b=watchPath[(j+1)%4];
 return {u:a[0]+(b[0]-a[0])*w,v:a[1]+(b[1]-a[1])*w,rot:Math.atan2(b[0]-a[0],b[1]-a[1])}
}
function activate(){
 const b=P.land(),s=b?.sites.find(s=>s.kind==='fort');if(b?.name!=='Lark Quay'||!s||P.cave||P.ship?.aboard||P.ship?.trip){if(F.active){P.foes=P.foes.filter(f=>f.group!=='fort');F.active=false;F.alarm=false}return false}
 F.x=b.x+s.x;F.z=b.y+s.z;
 const m=P.me(),near=Math.hypot(m.x-F.x,m.z-F.z)<205;
 if(!near){if(F.active){P.foes=P.foes.filter(f=>f.group!=='fort');F.alarm=false}F.active=false;return false}
 F.active=true;return true
}
P.parts.push({combat:true,tick(){
 if(!activate()||!P.on||P.roam)return;
 offer(0,76,'Speak to gate watch',gate,12);
 offer(25,-10,'Talk to Commander Fenwick',commanderTalk,11);
 offer(7, -23,flag()===3?'Speak to Brann':'Speak through the cell grille',cellTalk,11);
 if(!pirate()||!inside())return;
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
 push('prisoner','person',7,flag()===3?-21:-40,{look:prisoner.look,rot:0});
 push('signal','bell',32,9,{tint:'#d4ad6d',size:1.6});
 for(let i=0;i<6;i++){
  const u=-19+(i%3)*12,v=11+Math.floor(i/3)*12,w=Math.sin(t*2.9),stride=Math.max(0,w);
  push('drill'+i,'person',u,v+stride*3,{look:uniform(280+i),rot:w>.7?Math.PI:0,move:stride,wind:Math.max(0,-w)*.58});
 }
 for(let i=0;i<2;i++){const q=patrol(t,i);push('patrol'+i,'person',q.u,q.v,{look:uniform(300+i,1),rot:q.rot,move:.6})}
 if(flag()===1||flag()===2){const s=flag()===1?[7,-23]:[25,-10];push('paper','letter',s[0]+2,s[1],{tint:'#f8e7b8',lift:.35})}
}})
}
