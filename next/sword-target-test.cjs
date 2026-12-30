// Source-level regression for 108, no WebGL claim. Run: node sword-target-test.cjs
// Uses the actual cutlass controller and wallBetween sampler, with a simple
// synthetic wall and fixed targets. Also accepts a cutlass source path to reproduce the old behavior.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const root=__dirname,src=fs.readFileSync(process.argv[2]||path.join(root,'play/cutlass.js'),'utf8');
const foes=fs.readFileSync(path.join(root,'play/foes.js'),'utf8');
const start=foes.indexOf('P.wallBetween='),end=foes.indexOf('const parted=',start);
assert(start>=0&&end>start,'actual wall sampler missing');
const test=(a,air=false)=>{
 let wall=true,after=false,shoves=0;const ca=Math.cos(a),sa=Math.sin(a);
 const target=(name,d,side)=>({name,x:ca*d-sa*side,z:sa*d+ca*side,hp:10,size:1,state:'rest'});
 const near=target('wall',6,0),open=target('open',6,5);
 const clock={active:false,index:0,phase:0,elapsed:0,hit:false,queued:false,attacks:[{seconds:.5,impact:.5}],
  start(i){this.active=true;this.index=i;return true},cancel(){this.active=false},advance(){return []}};
 const P={on:true,time:0,save:{weapon:'cutlass'},parts:[],foes:[near,open],focus:{lock:null},pace:()=>1,
  me:()=>({x:0,z:0}),far:Math.hypot,turn:(u,v)=>Math.atan2(Math.sin(u-v),Math.cos(u-v)),land:()=>1,busy:()=>false,
  shove:()=>shoves++,sound:()=>{},ui:{note:()=>{}},keep(){},clearMotionRequest(){},wait:0,swing:0};
 const vista={walled:(x,z)=>wall&&Math.abs(x*ca+z*sa-3)<.35&&Math.abs(-x*sa+z*ca)<1};
 const context={Play:P,P,vista,window:{pirateCutlassClock:()=>clock},jumpHeight:()=>air?3:0,jumpTime:0,
  dir:a,yaw:a+Math.PI/2,walking:false,eyes:false,atlas:false,book:{open:false}};
 vm.createContext(context);vm.runInContext(foes.slice(start,end),context);vm.runInContext(src,context);
 assert(P.wallBetween(P.me(),near));assert(!P.wallBetween(P.me(),open));
 if(air){assert.equal(P.cutlassAim(),near,'air behavior preserved');return}
 assert.equal(P.cutlassAim(),open,'accessible foe beats nearer blocked foe');
 P.focus.lock=near;assert.equal(P.cutlassAim(),open,'blocked lock must not pull captain through wall');
 P.focus.lock=open;assert.equal(P.cutlassAim(),open,'accessible lock respected');
 P.focus.lock=null;P.foes=[near];assert.equal(P.cutlassAim(),null,'no automatic ground pull into wall');
 wall=false;assert.equal(P.cutlassAim(),near,'normal target once wall absent');
 assert(P.cutlassStrike(false));wall=true;
 P.cutlassAdvance(.02);assert.equal(shoves,0,'no lunge into wall when cover appears mid-cut');
 wall=false;P.cutlassAdvance(.02);assert.equal(shoves,1,'lunge resumes when wall is clear');
};
for(const a of [0,Math.PI/2,Math.PI,-Math.PI/2]){test(a);test(a,true)}
console.log('108 sword target: 4 headings; accessible/blocked lock, only blocked, reopened, mid-cut wall, airborne unchanged — PASS');
