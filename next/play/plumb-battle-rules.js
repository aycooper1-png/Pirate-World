'use strict';
// Plumb's arena geometry: no game globals, shared by presentation and runtime.
(function(g){
const C=Object.freeze({health:[22,32,44],swingTell:1,throwTell:1,cageTell:1.4,wallLife:6,open:3,wallLength:26,cageHalf:7,throwSpeed:33,throwLength:14,throwLife:1.35,throwHeight:1.25});
const cap=x=>Math.max(0,Math.min(1,x)),dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z),valid=p=>Number.isFinite(p?.x)&&Number.isFinite(p?.z);
function line(x,z,rot,len,life=C.wallLife,flat=false){return {x,z,rot,len,age:0,life,flat,hit:false}}
// Three.js art rotates its local x axis: vector (cos(rot), -sin(rot)).
function local(l,p){const dx=p.x-l.x,dz=p.z-l.z;return {u:dx*Math.cos(l.rot)-dz*Math.sin(l.rot),v:dx*Math.sin(l.rot)+dz*Math.cos(l.rot)}}
function blocked(l,p,r=.65){if(!l||l.flat||l.age>=l.life||!valid(p)||!Number.isFinite(r)||r<0)return false;const q=local(l,p),half=l.len*.5;return Math.hypot(Math.max(0,Math.abs(q.u)-half),q.v)<=r+.12}
function crosses(l,a,b,r=.65){if(!valid(a)||!valid(b))return false;const d=dist(a,b),n=Math.max(1,Math.ceil(d/.25));for(let k=0;k<=n;k++){const u=k/n;if(blocked(l,{x:a.x+(b.x-a.x)*u,z:a.z+(b.z-a.z)*u},r))return true}return false}
function canMove(l,a,b,r=.65){if(!crosses(l,a,b,r))return true;if(!blocked(l,a,r))return false;const q=local(l,a),v=local(l,b);if(q.v*v.v<0)return false;
 const away=t=>Math.hypot(Math.max(0,Math.abs(t.u)-l.len/2),t.v);
 return away(v)>away(q)+1e-7}
function weight(s){const a=s.face,t=cap(s.age/C.swingTell),x=s.phase==='swingTell'?1.5*Math.sin(t*Math.PI*4):-.4,z=s.phase==='swingTell'?3.3+.5*Math.cos(t*Math.PI*4):3.3,y=2.6;
 return {x:s.pos.x+Math.cos(a)*x+Math.sin(a)*z,z:s.pos.z-Math.sin(a)*x+Math.cos(a)*z,y,local:{x:x/1.2,y:y/1.2,z:z/1.2}}}
function planCage(p,face){const h=C.cageHalf,u={x:Math.sin(face),z:Math.cos(face)},v={x:Math.cos(face),z:-Math.sin(face)};return [line(p.x+u.x*h,p.z+u.z*h,face,2*h),line(p.x+v.x*h,p.z+v.z*h,face+Math.PI/2,2*h),line(p.x-v.x*h,p.z-v.z*h,face+Math.PI/2,2*h),line(p.x-u.x*h,p.z-u.z*h,face,2*h)]}
function create(x,z,tier=1){tier=Math.max(0,Math.min(2,tier|0));return {pos:{x,z:z-8},home:{x,z},tier,hp:C.health[tier],max:C.health[tier],phase:'stand',age:0,rest:1.15,face:0,attack:0,lines:[],plan:null,serial:0}}
const angle=(a,b)=>Math.atan2(b.x-a.x,b.z-a.z);
const add=(s,l)=>{l.id=++s.serial;s.lines.push(l);return l};
function catchWeight(s){if(!s||s.hp<=0||!['swingTell','line'].includes(s.phase))return false;s.lines=[];s.plan=null;s.phase='open';s.age=0;return true}
function hit(s,d){if(!s||s.hp<=0||!Number.isFinite(d)||d<=0)return false;s.hp=Math.max(0,s.hp-d);if(!s.hp){s.lines=[];s.plan=null;s.phase='kneel';s.age=0}return true}
function advance(s,dt,m,{height=0}={}){if(!s||s.hp<=0||!valid(m)||!Number.isFinite(dt)||dt<0)return [];dt=Math.min(.1,dt);const out=[];
 for(const l of s.lines){l.age+=dt;if(l.flat){const old={x:l.x,z:l.z};l.x+=l.vx*dt;l.z+=l.vz*dt;const q=local(l,m),a=local({...l,...old},m);if(!l.hit&&Math.abs(q.u)<=l.len/2+1.05&&Math.min(q.v,a.v)<=1.0&&Math.max(q.v,a.v)>=-1.0){l.hit=true;out.push(height>C.throwHeight+.35?'jumped':'flatHit')}}}s.lines=s.lines.filter(l=>l.age<l.life);
 s.age+=dt;if(s.phase==='stand'&&s.age>=s.rest){s.face=angle(s.pos,m);const type=['swing','throw','cage'][s.attack++%3];s.phase=type+'Tell';s.age=0;s.plan={...m,face:s.face,type};if(type==='cage')s.plan.lines=planCage(m,s.face);out.push(s.phase)}
 else if(s.phase==='swingTell'&&s.age>=C.swingTell){const a=s.face,u={x:Math.sin(a),z:Math.cos(a)};add(s,line(s.pos.x+u.x*5,s.pos.z+u.z*5,a,C.wallLength));s.phase='line';s.age=0;out.push('line')}
 else if(s.phase==='throwTell'&&s.age>=C.throwTell){const a=s.face,u={x:Math.sin(a),z:Math.cos(a)},l=line(s.pos.x+u.x*3,s.pos.z+u.z*3,a,C.throwLength,C.throwLife,true);l.vx=u.x*C.throwSpeed;l.vz=u.z*C.throwSpeed;add(s,l);s.phase='throw';s.age=0;out.push('throw')}
 else if(s.phase==='cageTell') { // three walls form over the tell; the back remains a real exit until the final beat.
  const completed=Math.min(3,Math.floor(s.age/(C.cageTell/4)));while((s.plan.placed??0)<completed){const k=s.plan.placed??0;add(s,{...s.plan.lines[k]});s.plan.placed=k+1}
  if(s.age>=C.cageTell){add(s,{...s.plan.lines[3]});s.phase='cage';s.age=0;out.push('cage')}
 }else if(['line','throw','cage'].includes(s.phase)&&s.age>=.9||s.phase==='open'&&s.age>=C.open){s.phase='stand';s.age=0;s.rest=[1.4,1.05,.8][s.tier];s.plan=null;out.push('stand')}
 return out}
g.piratePlumbBattle=Object.freeze({C,line,local,blocked,crosses,canMove,weight,planCage,create,catchWeight,hit,advance});
})(globalThis);
