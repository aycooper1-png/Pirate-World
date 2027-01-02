'use strict';
// 193 Winter King: isolated encounter rules. No art, global save mutations or recruitment.
(function(g){
 const SIDES=['listen','hold','press'],S=Object.freeze({health:32,tell:1.1,recover:1.65,rest:.7,frostRadius:7,reach:19,width:3.8,holdTime:12,limit:100,throwCost:17,drain:7,restore:12});
 const roster=Object.freeze(['Captain of the Guard','Cupbearer','Standard-bearer',...Array.from({length:12},(_,i)=>'Rider '+(i+1))]);
 const gap=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z),clamp=(n,a,b)=>Math.max(a,Math.min(b,n)),valid=q=>Number.isFinite(q?.x)&&Number.isFinite(q?.z);
 const mastery=tiers=>SIDES.every(k=>Number.isInteger(tiers?.[k])&&tiers[k]>=4&&tiers[k]<=5);
 const create=(x,z)=>({home:{x,z},pos:{x,z:z-12},phase:'frozen',age:0,hp:S.health,cycle:0,plan:null,carried:false,burden:0,hold:0,defeated:[],throwRest:0,result:null});
 function take(s){if(!s||s.phase!=='frozen')return false;s.carried=true;s.phase='rest';s.age=0;return true}
 function hit(s,damage){if(!s||!['rest','tell','recover'].includes(s.phase)||!Number.isFinite(damage)||damage<=0||s.hp<=0)return false;
  s.hp=Math.max(0,s.hp-Math.min(8,damage)*(s.phase==='recover'?1:0.5));if(!s.hp){s.phase='fallen';s.age=0;s.plan=null}return true}
 function retinue(s,name){if(!s||!roster.includes(name)||s.phase==='frozen'||s.result||s.defeated.includes(name))return false;s.defeated.push(name);return true}
 function toss(s,tiers){if(!s||!s.carried||s.result||s.hp<=0||s.throwRest>0||s.phase==='frozen')return false;s.throwRest=2.4;if(!mastery(tiers))s.burden=clamp(s.burden+S.throwCost,0,S.limit);return true}
 function drop(s){if(!s?.carried||s.result)return false;s.carried=false;if(s.phase==='hold'){s.phase='failed';s.result='broke the hold'}return true}
 function recoverSpear(s){if(!s||s.result||s.carried||s.phase==='frozen')return false;s.carried=true;return true}
 function beginHold(s,m){if(!s||s.phase!=='fallen'||!s.carried||s.defeated.length!==roster.length||!valid(m)||gap(s.home,m)>6)return false;s.phase='hold';s.age=0;s.hold=0;return true}
 function advance(s,dt,m,tiers,{hurt=false}={}){
  if(!s||s.result||!valid(m)||!Number.isFinite(dt)||dt<=0)return [];
  dt=Math.min(dt,.1);const events=[],master=mastery(tiers);s.throwRest=Math.max(0,s.throwRest-dt);
  if(s.carried&&!master)s.burden=clamp(s.burden+S.drain*dt,0,S.limit);
  else if(!s.carried||master)s.burden=clamp(s.burden-S.restore*dt,0,S.limit);
  if(s.burden>=S.limit){if(s.phase==='hold'){s.phase='failed';s.result='spirit broke';events.push({kind:'failed'})}else{s.carried=false;events.push({kind:'drop'})}}
  if(s.phase==='hold'){
   if(hurt||gap(s.home,m)>7||!s.carried){s.phase='failed';s.result='broke the hold';events.push({kind:'failed'});return events}
   s.hold+=dt;if(s.hold>=S.holdTime){s.result=master?'restored':'spirit too weak';s.phase=master?'restored':'failed';events.push({kind:s.phase})}return events
  }
  if(!['rest','tell','recover'].includes(s.phase))return events;
  s.age+=dt;
  if(s.phase==='rest'&&s.age>=S.rest){
   const frost=s.cycle%2===1,dx=m.x-s.pos.x,dz=m.z-s.pos.z,dist=Math.hypot(dx,dz)||1;
   s.plan=frost?{kind:'frost',x:s.home.x+clamp(m.x-s.home.x,-25,25),z:s.home.z+clamp(m.z-s.home.z,-25,25)}:{kind:'thrust',x:s.pos.x,z:s.pos.z,ux:dx/dist,uz:dz/dist};
   s.phase='tell';s.age=0;events.push({kind:'tell',plan:{...s.plan}})
  }else if(s.phase==='tell'&&s.age>=S.tell){
   const p=s.plan,dx=m.x-p.x,dz=m.z-p.z,along=dx*(p.ux||0)+dz*(p.uz||0),across=Math.abs(dx*(p.uz||0)-dz*(p.ux||0));
   const contact=p.kind==='frost'?gap(p,m)<=S.frostRadius:along>=0&&along<=S.reach&&across<=S.width;
   s.phase='recover';s.age=0;s.cycle++;events.push({kind:p.kind,hit:contact,damage:2,...p})
  }else if(s.phase==='recover'&&s.age>=S.recover){s.phase='rest';s.age=0;s.plan=null}
  return events
 }
 g.pirateOsric=Object.freeze({S,roster,mastery,create,take,hit,retinue,toss,drop,recoverSpear,beginHold,advance});
})(globalThis);
