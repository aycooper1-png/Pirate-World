'use strict';
// 172 · The guards of the Marine headquarters. Rounds, approaches and who is let in come from marine-hq-guards.js (152, GPT);
// seeing, whistling, alarm and gates are the watch every base has (watch.js). This file only places them.
// Let in: Marines, and captains nobody knows. They meet calm guards on their rounds. A face from the posters (wanted.js, 2 or more) meets shut gates and the real watch.
{
const P=Play,L=globalThis.pirateMarineHQ,G=globalThis.marineHQGuards,H=P.hqWatch={};
if(L&&G){
const isle=()=>worlds[L.HQ.island],at=()=>{const b=isle();return {x:b.x+L.HQ.x,z:b.y+L.HQ.shore}},here=()=>P.land()===isle()&&!P.cave&&!P.ship?.aboard&&!P.roam;
const w=(u,v)=>[u,v*L.HQ.sign]; // the watch counts v like the chart, the layout counts it out to sea
H.wanted=()=>G.entryDecision({side:P.save.side,wanted:(P.wanted?.face()||0)>=2},'land-gate').action==='stop';
const sentry=(u,v,rot,rank=0,more={})=>({path:[w(u,v)],rot,rank,range:30,...more}),sea=Math.PI;
const rounds={'wall-west':{rank:0,range:34},'wall-east':{rank:0,range:34},terrace:{rank:1},hall:{rank:2,kind:'duelist',name:'The officer of the watch',key:1,range:24}};
H.posts=[
 ...G.posts.map(p=>({path:p.round.map(q=>w(q.u+(p.id==='hall'?4:0),q.v)),speed:7,stop:2.2,...rounds[p.id]})),
 sentry(-19,-276,0),sentry(19,-276,0),          // outside the land gate
 sentry(85,-10,sea),sentry(-85,-10,sea),         // behind the bar at the head of each quay
 sentry(-12,-167,sea,1),sentry(12,-167,sea,1)   // at the hall door
];
// The way to a captain on another level or out on a quay: by the head of the quay, by the grand stairs. null: straight at him.
H.way=(fu,fv,u,v)=>{
 const pier=(a,c)=>Math.abs(Math.abs(a)-81)<11&&c>-67,up=(a,c)=>L.deck(a,c)?.kind==='terrace'&&c<-127,k=Math.sign(u)||1,half=Math.sign(fu)*Math.min(14,Math.abs(fu));
 if(up(fu,fv)){if(up(u,v)||v<-130)return null;return Math.abs(fu)>18||fv<-150?[half,-137]:[fu,-88]}
 if(pier(fu,fv)&&!pier(u,v))return [Math.sign(fu)*81,-70];
 if(up(u,v)&&fv>-130)return Math.abs(fu)>18?[half,-88]:[fu,-138];
 if(pier(u,v)&&!(pier(fu,fv)&&fu*u>0))return Math.abs(fu-k*81)>7?[k*81,-70]:[k*81,-62];
 return null};
// Residents are drawn in their work/rest poses only while welcome.
// For a wanted captain, the same six join the existing watch at clear floor positions.
const residentPosts=G.residents.map(r=>sentry(...r.post,0,r.rank,{name:r.role,range:24,resident:r.id}));
const out=(u,v)=>{const a=Math.abs(u);return a<170&&((v<-44||Math.abs(a-81)<13&&v<20)&&v>-312||a>128&&v<300||v>264&&v<292)};
(P.watches=P.watches||[]).push({id:'marine-hq',waves:3,reach:420,on:()=>here()&&H.wanted(),at,
 inside:(u,v)=>out(u,v*L.HQ.sign),posts:[...H.posts,...residentPosts],
 doors:[{id:'land',u:0,v:w(0,-264)[1],w:15,rank:0,label:'the land gate',kind:'fortgate',size:.75,see:1,gone:1,key:true},
  ...[-81,81].map(u=>({id:'quay'+u,u,v:w(0,0)[1],w:11,rank:0,label:'the bar',kind:'quaybar',see:1,gone:1,key:true}))],
 gates:[[116,-90],[-116,-90],[0,-292],[60,-238],[-60,-238]].map(q=>w(...q)),done(){},
 way(f,m){const o=at(),q=H.way(f.x-o.x,(f.z-o.z)*L.HQ.sign,m.x-o.x,(m.z-o.z)*L.HQ.sign);return q&&{x:o.x+q[0],z:o.z+q[1]*L.HQ.sign}}});
// ---- Calm guards for everybody who is welcome. They are people, not opponents: no lock, no lunge, nothing to press.
let calm=null,rooms=null,spoken=0;
const look=(i,r)=>({seed:300+i*7,marine:true,marineRank:r,coat:'#e5e9e1',hair:['#4a3b33','#292a36','#7a5b3a','#b7a68a'][i%4],style:(300+i*7)%15,body:'human'});
H.calm=()=>calm;
H.residents=()=>rooms;
const localPoint=(u,v)=>{const o=at();return {x:o.x+u,z:o.z+v*L.HQ.sign}};
const roomSafe=()=>here()&&!H.wanted()&&!P.busy()&&P.idleTalkSafe()&&!P.air?.on&&!P.dodge;
H.armoryAccess=()=>here()&&!H.wanted()&&!P.talking&&!P.fading&&P.idleTalkSafe()&&!P.air?.on&&!P.dodge&&P.save.side==='marine'&&P.save.assize!=='break'&&
 (P.save.rank||0)>=G.stations[0].rank&&(()=>{const q=localPoint(G.stations[0].u,G.stations[0].v),m=P.me();return P.far(q.x,q.z)<4.8&&inSight(m,q)&&Math.abs(P.ground(m.x,m.z)-P.ground(q.x,q.z))<2})();
const inSight=(m,f)=>{const n=Math.ceil(Math.hypot(m.x-f.x,m.z-f.z)/.65);for(let i=1;i<n;i++){
 const t=i/n;if(L.stone(m.x+(f.x-m.x)*t-at().x,(m.z+(f.z-m.z)*t-at().z)*L.HQ.sign,.05,m.x-at().x,(m.z-at().z)*L.HQ.sign))return false;
 }return true};
function roomTick(dt,m){
 rooms=rooms||G.residents.map((r,i)=>({r,...localPoint(r.u,r.v),rot:r.face,seen:false,look:look(30+i,r.rank)}));
 spoken=Math.max(0,spoken-dt);
 for(const f of rooms){
  const p=localPoint(...f.r.post),d=Math.hypot(m.x-p.x,m.z-p.z);
  if(d>10)f.seen=false;
  if(d<6.5&&Math.abs(P.ground(m.x,m.z)-P.ground(p.x,p.z))<2&&inSight(m,p)){
   if(!f.r.pose)f.rot+=P.turn(f.rot,Math.atan2(m.x-f.x,m.z-f.z))*Math.min(1,dt*3.2);
   if(!f.seen&&!spoken&&roomSafe()){f.seen=true;spoken=4;P.ui.note('“'+f.r.line+'”',2600)}
  }
 }
 if(!roomSafe())return;
 for(const s of G.stations){
  const q=localPoint(s.u,s.v),d=P.far(q.x,q.z);
  if(d>=4.8||Math.abs(P.ground(m.x,m.z)-P.ground(q.x,q.z))>2||!inSight(m,q)||P.near&&P.near.d<=d)continue;
  P.near={label:s.label,d,fn:()=>{
   if(!roomSafe()||P.far(q.x,q.z)>=4.8||!inSight(P.me(),q))return;
   if(s.id==='chart'){if(!document.body.classList.contains('atlas'))$('chart').click()}
   else if(H.armoryAccess())P.ui.log('arms');
   else P.ui.note('The rack is for Marines on duty.',2200)
  }}
 }
}
P.parts.push({tick(dt){
 if(!P.on||!here()||H.wanted()||P.far(at().x,at().z)>420){calm=rooms=null;spoken=0;return}
 const o=at();calm=calm||H.posts.map((p,i)=>({p,i,x:o.x+p.path[0][0],z:o.z+p.path[0][1],rot:p.rot||0,leg:0,wait:i%3,move:0,look:look(i,p.rank||0)}));
 const m=P.me();roomTick(dt,m);
 for(const f of calm){f.move=0;const q=f.p.path,d=Math.hypot(m.x-f.x,m.z-f.z);
  // He looks at whoever comes close, and lets him pass.
  if(d<9&&Math.abs(P.ground(m.x,m.z)-P.ground(f.x,f.z))<4){f.rot+=P.turn(f.rot,Math.atan2(m.x-f.x,m.z-f.z))*Math.min(1,dt*3.2);if(d<5)continue}
  else if(q.length<2)f.rot+=P.turn(f.rot,(f.p.rot||0)+Math.sin(P.time*.35+f.i)*.5)*Math.min(1,dt*2);
  if(q.length<2)continue;if(f.wait>0){f.wait-=dt;continue}
  const g=q[(f.leg+1)%q.length],dx=o.x+g[0]-f.x,dz=o.z+g[1]-f.z,n=Math.hypot(dx,dz);if(n<.5){f.leg=(f.leg+1)%q.length;f.wait=f.p.stop||2;continue}
  const k=Math.min(n,dt*(f.p.speed||7));f.x+=dx/n*k;f.z+=dz/n*k;f.rot+=P.turn(f.rot,Math.atan2(dx,dz))*Math.min(1,dt*5);f.move=.55}
},draw(l){if(calm&&here())for(const f of calm)if(P.far(f.x,f.z)<150)l.push({id:'hq-guard'+f.i,kind:'person',x:f.x,z:f.z,rot:f.rot,look:f.look,move:f.move});if(rooms&&here())for(const f of rooms)if(P.far(f.x,f.z)<85)l.push({id:'hq-resident-'+f.r.id,kind:'person',x:f.x,z:f.z,rot:f.rot,look:f.look,watchPose:f.r.pose})}});
}}
