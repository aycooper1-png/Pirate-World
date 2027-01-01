// Actual shared aim/limited homing handler, constant-velocity planar fixtures;
// does not assert power contact damage, vertical terrain or animation.
const fs=require('fs'),path=require('path'),assert=require('assert/strict');
function make(r){const src=fs.readFileSync(path.join(r,'play/focus.js'),'utf8'),a=src.indexOf('F.lead='),b=src.indexOf('const paths=',a);return new Function('const P={foes:[],me:()=>({x:0,z:0}),turn:(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a))},F={},clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),seen=f=>f&&f.hp>0&&!f.hidden&&f.state!==\'under\'&&P.foes.includes(f);'+src.slice(a,b)+';return {F,P}')()}
const {F,P}=make(__dirname),old=process.env.BASELINE?make(process.env.BASELINE):null;
let n=0;const ck=(ok,msg)=>{assert(ok,msg);n++};
const throwers=[['ember-tap',62,0,1.1,1.8],['ember-hold',46,0,1.6,1.1],['rime-shard',70,.03,.85,0],['rime-front',68,0,.48,0],['sand-blade',58,.22,.99,1.3],['sand-storm',17,0,2.4,1.5],['clay-lump',34,0,.9,1.6],['smoke-throw',30,0,1.5,1.6]];
const rows=[];
for(const [id,s,wait,life,turn] of throwers)for(const d of [5,12,25])for(const speed of [-20,-12,0,12,20]){
 const f={x:0,z:-d,pathX:speed,pathZ:0,hp:10},q=F.lead(f,s,wait,{x:0,z:0},life),len=Math.hypot(q.x,q.z);
 ck(Number.isFinite(q.x)&&Number.isFinite(q.z),'finite prediction');
 ck(Math.abs(q.x)<=Math.abs(speed)*life+1e-8,'bounded prediction');
 if(speed===0)ck(q.x===0&&q.z===-d,'stationary target unchanged');
 const t=wait+len/s,reachable=t<=life+1e-8;
 if(reachable)ck(Math.abs(q.x-speed*t)<1e-7,'exact reachable intercept');
 function shoot(env,dt){
  const f={x:0,z:-d,pathX:speed,pathZ:0,hp:10},b={x:0,z:0,a:env.F.leadAngle(f,s,wait,{x:0,z:0},life),f};env.P.foes.push(f);
  let miss=d;
  for(let t=0;t<life-1e-8;t+=dt){
   const h=Math.min(dt,life-t);f.x=speed*(t+h*.5);
   if(t>=wait){const dur=Math.min(h,t+h-wait);if(turn)env.F.chase(b,dur,turn,s,life-t);b.x+=Math.sin(b.a)*s*dur;b.z-=Math.cos(b.a)*s*dur}
   miss=Math.min(miss,Math.hypot(b.x-speed*(t+h),b.z+d));
  }env.P.foes.pop();return miss;
 }
 const after=shoot({F,P},.005),before=old?shoot(old,.005):null;rows.push({id,d,speed,reachable,after,before});
 if(reachable)ck(after<.65,'reachable planar shot misses: '+JSON.stringify(rows.at(-1)));
 for(const dt of [.016,.05]){const m=shoot({F,P},dt);ck(Number.isFinite(m),'finite frame step');if(reachable)ck(m<2.6,'reachable planar shot at large dt '+JSON.stringify({id,d,speed,dt,m}))}
}
for(const f of [{x:1,z:2,pathX:NaN,pathZ:Infinity},{x:1,z:2,pathX:6,pathZ:8,frozen:1},{x:1,z:2,pathX:800,pathZ:20},{x:1,z:2,pathX:6,pathZ:8,lowstarFloat:true}])ck(JSON.stringify(F.lead(f,20))===JSON.stringify({x:1,z:2}),'invalid/frozen path no lead');
const f={x:1,z:-8,hp:2,pathX:12,pathZ:0};P.foes=[f];let b={x:0,z:0,a:0,f};F.chase(b,.05,1,30);ck(Math.abs(b.a)<=.05,'turn cap');f.hidden=true;const a=b.a;F.chase(b,.05,1,30);ck(b.a===a,'hidden target no tracking');f.hidden=false;f.hp=0;F.chase(b,.05,1,30);ck(b.a===a,'dead target no tracking');
for(const id of throwers.map(x=>x[0])){const r=rows.filter(x=>x.id===id),out={id,reachable:r.filter(x=>x.reachable).length,afterMean:+(r.reduce((s,x)=>s+x.after,0)/r.length).toFixed(3),afterHits:r.filter(x=>x.after<2).length};if(old)Object.assign(out,{beforeMean:+(r.reduce((s,x)=>s+x.before,0)/r.length).toFixed(3),beforeHits:r.filter(x=>x.before<2).length});console.log(out)}
console.log(n+' bounded intercept / planar cross-run assertions');
