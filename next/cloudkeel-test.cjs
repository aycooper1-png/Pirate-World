const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');
const build=vm.runInNewContext(fs.readFileSync('play/cloudkeel.js','utf8')+'\ncloudkeelEngine');
let energy,me,wind,closed,ready,space,wall,strike;
function make(){
 energy=100;me={x:0,z:0};wind=1;closed=false;ready=true;space=true;wall=100;strike=null;
 return build({ready:()=>ready,flyReady:()=>!closed,space:()=>space,wind:()=>wind,wet:()=>false,
  rank:()=>2,me:()=>me,bearing:()=>0,balance:()=>energy,spend:n=>energy-=n,
  landHere:()=>1,fit:p=>p.z> -wall,pass:p=>p.z> -wall,height:()=>0,clearAbove:()=>true,
  put:p=>{me=p},land:p=>{me=p},change(){},start(){},hit:(p,k)=>{strike=k}});
}
const travel=(a,n)=>{for(let i=0;i<n;i++)a.tick(1/30)};
let a=make();
assert(a.tap()&&a.form===1);space=false;assert(!a.tap()&&a.form===1);space=true;assert(a.tap()&&a.form===2);
wind=0;assert(!a.launch());wind=1;assert(a.launch());travel(a,22);
assert(a.flight.h>10&&me.z< -15&&energy===54);assert(a.strike()&&strike==='dive');
travel(a,36);assert(!a.flight&&Math.abs(me.z+38)<.01);
a=make();assert(a.tap()&&a.launch());travel(a,12);assert(a.flight.h>3);closed=true;travel(a,1);
assert(a.flight===null&&a.form===0&&me.z===0);
a=make();assert(a.tap());wall=9;assert(a.launch());travel(a,48);assert(!a.flight&&me.z< -8&&me.z> -9);
a=make();assert(a.tap()&&a.meeting());travel(a,25);assert(!a.flight&&me.x>6&&me.z< -2);
a=make();ready=false;assert(!a.tap()&&!a.launch());
console.log('PASS forms and clearance, headwind, rising full flight, dive, solid-route stop, safe cancel and Crosswind Fold');
