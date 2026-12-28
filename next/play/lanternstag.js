'use strict';

// Lanternstag keeps the captain dressed as usual until the whole stag appears.
function lanternstagEngine(env) {
 const radius=6.15,step=.5;
 const S={form:false,armed:false,spark:0,life:0,wait:0,action:null,feet:0};
 const forward=a=>({x:Math.sin(a),z:-Math.cos(a)});
 const along=(q,d,n)=>({x:q.x+d.x*n,z:q.z+d.z*n});
 const travel=(start,d,distance,r)=>{
  let at=start,covered=0;
  while(covered<distance){
   const next=Math.min(distance,covered+step),q=along(start,d,next);
   if(!env.pass(at,q,r))break;
   at=q;covered=next;
  }
  return {at,covered};
 };
 S.reset=()=>{S.form=S.armed=false;S.spark=S.life=S.wait=S.feet=0;S.action=null};
 const shrink=()=>{S.form=false;S.life=0;S.action=null;env.signal('human')};
 S.clear=(x,z)=>!S.form||env.pass(env.me(),{x,z},radius);
 S.pace=()=>S.action?0:S.form?1.06:1;
 S.cost=()=>S.form?0:9;
 S.tap=()=>{
  if(!env.ready()||S.form||S.wait||!env.spend(9))return false;
  S.armed=true;S.spark=.48;S.wait=.75;env.signal('tines');return true;
 };
 S.hold=()=>{
  if(S.form){shrink();return 'shrink'}
  if(!env.ready()||S.wait>.26)return false;
  const at=env.me(),bearing=env.bearing(),d=forward(bearing);
  const route=env.fit(at,radius)&&travel(at,d,env.rank()>1?27:21,radius);
  if(!route||route.covered<6){env.signal('room');return false}
  if(!env.spend(28)){env.signal('balance');return false}
  S.form=true;S.armed=false;S.life=env.rank()>1?14:10;S.spark=0;S.feet=0;
  S.action={kind:'run',bearing,d,time:0,reach:route.covered,moved:0,at};
  env.signal('run');return 'grow';
 };
 S.strike=()=>{
  if(!S.form||!env.ready()||S.action||S.wait||!env.spend(10))return false;
  S.action={kind:'strike',time:0,bearing:env.bearing()};
  env.signal('strike');return true;
 };
 S.catch=(foe,timed)=>{
  if(!env.ready()||S.form||!foe||S.action||(timed?S.wait>.75:!S.armed))return false;
  const p=env.me(),a=env.bearing(),dx=foe.x-p.x,dz=foe.z-p.z;
  if(Math.hypot(dx,dz)>10||Math.sin(a)*dx-Math.cos(a)*dz<Math.hypot(dx,dz)*.5||!env.visible(p,foe))return false;
  const right={x:Math.cos(a),z:Math.sin(a)},wanted=timed?3.8:2.1;
  for(const side of [-1,1]){
   const lane=travel(p,{x:right.x*side,z:right.z*side},wanted,1.45);
   if(lane.covered<wanted||timed&&!env.spend(15))continue;
   S.armed=false;S.spark=.32;S.wait=1.05;env.put(lane.at);
   env.counter(foe,timed);env.signal(timed?'meeting':'catch');return true;
  }
  return false;
 };
 S.tick=dt=>{
  S.spark=Math.max(0,S.spark-dt);S.wait=Math.max(0,S.wait-dt);if(!S.spark)S.armed=false;
  if(!S.form)return;
  S.life-=dt;
  if(S.life<=0||!env.dry()){shrink();return}
  const a=S.action;if(!a)return;
  a.time+=dt;
  if(a.kind==='run'){
   if(a.time<.36)return;
   const start=env.me(),route=travel(start,a.d,Math.min(a.reach-a.moved,31*dt),radius);
   if(route.covered){a.moved+=route.covered;env.put(route.at);S.feet+=route.covered}
   if(!route.covered||a.moved>=a.reach-.02){S.action=null;S.wait=.55}
   return;
  }
  if(!a.hit&&a.time>=.22){
   a.hit=true;
   const p=env.me(),d=forward(a.bearing);
   for(const foe of env.targets()){
    const x=foe.x-p.x,z=foe.z-p.z,r=Math.hypot(x,z);
    if(r<8&&x*d.x+z*d.z>=r*.61&&env.visible(p,foe))env.hit(foe);
   }
  }
  if(a.time>=.58){S.action=null;S.wait=.36}
 };
 return S;
}

if(typeof module!=='undefined')module.exports={lanternstagEngine};
