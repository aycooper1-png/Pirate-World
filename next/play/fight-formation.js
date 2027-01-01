'use strict';
// 182: group spacing is a walking goal, never a teleport or a permission to pass walls.
{
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a)),clamp=(x,lo,hi)=>Math.max(lo,Math.min(hi,x));
const melee=new Set(['rush','guard','slam','split','burst','charge','pounce']);
const active=f=>f.state==='wind'||f.state==='dash'||f.attack==='drain'&&f.sip>.65;
const awake=(f,m)=>f.hp>0&&!f.engine&&!f.hidden&&!f.asleep&&!(f.fear>0)&&!f.lowstarFloat&&!f.leap&&!f.recoil?.fall&&Math.hypot(f.x-m.x,f.z-m.z)<58;
const eligible=(f,m)=>awake(f,m)&&!f.boss&&!f.ways&&melee.has(f.ai);
const bearing=(f,m)=>Math.atan2(f.x-m.x,m.z-f.z);
const reach=f=>f.ai==='charge'?34:f.ai==='pounce'?f.k.r:f.ai==='slam'?Math.min(21,f.k.r*f.size*.85+2)*.8:f.k.r+f.size*1.2;
const attackCap=green=>green?1:2;
function plan(foes,m,front,green,previous=[]){
 const members=foes.filter(f=>eligible(f,m)),near=foes.filter(f=>awake(f,m));
 if(members.length<2)return {slots:new Map(),leaders:[],group:new Set(near.length>=2?near:[])};
 const sorted=members.slice().sort((a,b)=>wrap(bearing(a,m)-front)-wrap(bearing(b,m)-front)||String(a.id).localeCompare(String(b.id)));
 const count=sorted.length,span=Math.min(.98,(count-1)*.41);
 const busy=near.filter(active),available=Math.max(0,attackCap(green)-busy.length);
 const ready=members.filter(f=>f.state==='come'&&f.t<=0);
 // Keep a nominated challenger until its wind/rest takes over. Use least time
 // remaining then proximity/front for a new challenger; no random per-frame flips.
 ready.sort((a,b)=>Number(previous.includes(b))-Number(previous.includes(a))||(a.groupStart??-1)-(b.groupStart??-1)||a.t-b.t||Math.hypot(a.x-m.x,a.z-m.z)-Math.hypot(b.x-m.x,b.z-m.z)||String(a.id).localeCompare(String(b.id)));
 const leaders=ready.slice(0,available);
 const slots=new Map(sorted.map((f,i)=>{
  const a=front-span+2*span*i/(count-1),lead=leaders.includes(f)||active(f);
  const r=lead?clamp(reach(f)*.76,5.5,21):Math.max(reach(f)+4,13,Math.min(34,(count-1)*3.1));
  return [f,{a,r,lead}];
 }));
 return {slots,leaders,group:new Set(near)};
}
// The short arc chord never goes through the captain. If behind him, walk
// around the nearer flank at a safe radius, then close on the assigned slot.
function goal(f,m,slot){
 const d=Math.hypot(f.x-m.x,f.z-m.z),a=bearing(f,m),delta=wrap(slot.a-a);
 const angle=a+clamp(delta,-.32,.32);
 const r=Math.abs(delta)>.38?Math.max(slot.r,Math.min(d,Math.max(slot.r,9))):slot.r;
 return {x:m.x+Math.sin(angle)*r,z:m.z-Math.cos(angle)*r,delta};
}
function mayRelease(f,now,visible){
 if(!f.fairWarning||visible===true)return true;
 return Number.isFinite(f.edgeSince)&&Number.isFinite(f.edgeLast)&&now-f.edgeSince>=.24&&now-f.edgeLast<=.13;
}
globalThis.pirateFightFormation={plan,goal,mayRelease,attackCap,active,awake,wrap};
}
