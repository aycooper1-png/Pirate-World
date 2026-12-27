// Real S.sail, helm controls and seam logic, with a synthetic coastline.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const W=246400,H=176000,b={x:0,y:0};
function create(newHelm=true){
 const player={x:250,y:2000};
 const sounds=[],notes=[];
 const P={on:true,parts:[],time:0,save:{shown:{}},pace:()=>1,busy:()=>false,turn:(a,v)=>Math.atan2(Math.sin(v-a),Math.cos(v-a)),
  sea:{danger:()=>false,storm:0,waveHeight:()=>0},sound:s=>sounds.push(s),ui:{note:n=>notes.push(n)},me:()=>({x:player.x,z:player.y})};
 const c=vm.createContext({Play:P,player,W,H,PI:Math.PI,TAU:2*Math.PI,unit:176,clamp:(x,a,b)=>Math.max(a,Math.min(b,x)),
  islandAt:(x,y)=>y<600?b:null,worlds:[],atlas:false,book:{open:false},dir:0,heading:0,yaw:0,
  walking:false,saveAt:0,sailFast:false,save(){},climateAt:()=>({offshore:1000}),vista:{stage:{burst(){}}}});
 const globe=fs.readFileSync('globe.js','utf8').split('let globe=')[0];
 vm.runInContext(globe,c);
 vm.runInContext(fs.readFileSync('play/ship.js','utf8'),c);
 P.land=()=>P.footAt(player.x,player.y);P.ship.aboard=true;
 if(newHelm)vm.runInContext(fs.readFileSync('play/helm.js','utf8'),c);
 return {P,S:P.ship,c,player,sounds,notes};
}
function tick(g,seconds,a,power=1){
 const n=Math.round(seconds*60);
 for(let j=0;j<n;j++){g.P.time+=1/60;g.S.sail(1/60,power*Math.cos(a),power*Math.sin(a),g.P.time*1000)}
}
let compared=0;
for(let i=0;i<60;i++){
 const old=create(false),next=create();
 const a=i*Math.PI/30;
 for(const g of [old,next]){g.player.x=i%3===0?W-40:12000+i*81;g.player.y=22000+i*1700;g.S.course=a}
 tick(old,7,a);tick(next,7,a);
 assert(Math.hypot(old.player.x-next.player.x,old.player.y-next.player.y)<1e-7);
 assert(Math.abs(old.S.speed-next.S.speed)<1e-7);
 compared++
}
const g=create();const f=g.P.helm;
assert(Math.abs(f.windAt(-20,27000,30)-f.windAt(W-20,27000,30))<1e-10);
tick(g,3,0);assert(g.S.speed>201);
assert(f.trimBy(-1));tick(g,4,0);assert(g.S.speed<108&&g.S.speed>105);
assert(f.trimBy(1));tick(g,3,0);g.c.sailFast=true;tick(g,3,0);assert(g.S.speed>1009);
g.c.sailFast=false;tick(g,3,0);g.P.helm.lastTurn=1;
assert(f.toggleAnchor()&&f.pivot>0);tick(g,2,1.4);assert(g.S.course>1&&g.S.speed===0&&f.anchor);
assert(f.toggleAnchor()&&!f.anchor);tick(g,2,1.4);assert(g.S.speed>195);
f.trimBy(1);g.P.sea.storm=1;g.S.course=f.windAt(g.player.x,g.player.y,g.P.time)+Math.PI/2;
tick(g,8,g.S.course);assert.equal(f.sail,1);
const h=create(),Hh=h.P.helm;
Hh.atWheel();Hh.atWheel();assert.equal(h.notes.length,1);assert.match(h.notes[0],/Fast Sail in the Chart/);
h.S.course=Hh.windAt(h.player.x,h.player.y,h.P.time);Hh.luff=true;
Hh.update(1/60,1,.4);assert.equal(Hh.catches,1);assert.deepEqual(h.sounds,['sailClap']);
tick(h,3,0);tick(h,.9,1);
const readWake=()=>{
 const list=[];h.P.parts[0].draw(list,h.P.time);
 return list.filter(x=>x.id.startsWith('helm-wake-'))
};
const trace=readWake(),behind=trace[0],near=trace[6];
assert(trace.length>=14&&trace.every(s=>Math.hypot(s.x2-s.x,s.z2-s.z)<160));
assert(Math.abs((behind.x2-behind.x)*(near.z2-near.z)-(behind.z2-behind.z)*(near.x2-near.x))>12,'the wake keeps the prior course and bends');
h.player.x+=1600;tick(h,.025,1);assert.equal(readWake().length,0,'old wake disappears at a teleport or world seam');
console.log(compared+' straight half-sail crossings match at the wrap; furled speed, Fast Sail, anchor pivot, storm reef, hint once, clap and curved wake pass.');
