import assert from 'node:assert/strict';
import * as R from './play/spirit-rules.mjs';
import fs from 'node:fs';
import vm from 'node:vm';
let n=0;const ok=(v,m)=>{assert.ok(v,m);n++},eq=(a,b,m)=>{assert.deepEqual(a,b,m);n++};
const old=[0,6,22,60];
for(let a=0;a<4;a++)for(let b=0;b<4;b++)for(let c=0;c<4;c++){
 const s={keel:{listen:old[a],hold:old[b],press:old[c],carry:60,let:22},stray:{id:'emberwake'},hp:5};
 const got=R.migrate(s),whole=a===3&&b===3&&c===3;
 eq([got.listen,got.hold,got.press],whole?[5,5,5]:[[0,2,3,4][a],[0,2,3,4][b],[0,1,3,5][c]]);
 eq(R.migrate(JSON.parse(JSON.stringify(s))),got,'backup roundtrip idempotent');ok(s.stray.id==='emberwake');ok(!('carry'in got)&&!('let'in got));
 if(a===3&&!whole)ok(got.legacyForesee);
}
for(const a of [null,[],{},undefined,{v:2,listen:99,hold:-3,press:'x'}]){const s={keel:a};ok(R.sides.every(k=>R.migrate(s)[k]>=0&&R.migrate(s)[k]<=5))}
for(let a=0;a<=5;a++)for(let b=0;b<=5;b++){
 const c=R.contest(a,b);eq(c.wins,a>b);eq(c.cost,b>0&&a-b===1?8:0);
 for(let i=0;i<5;i++){
  const q=R.iron(a,i,b,100);eq(q.on,a>b&&(a>=3||a===2&&i===4));eq(q.pierce,q.on&&a===5);
  if(q.cost>0)ok(!R.iron(a,i,b,q.cost-1).on);
 }
}
eq(R.of({kind:'stoopback'}).hold,1);eq(R.of({boss:'Old Bracken'}).listen,3);eq(R.of({boss:'The Unlit'}).listen,4);eq(R.of({boss:'Taxis'}).press,5);
for(let d=0;d<=5;d++)for(let b=0;b<=5;b++){
 const f={hp:2,max:3,spiritTiers:{hold:b}};
 if(R.crown(d,f)==='drop')ok(d>=2&&d-b>=2);
 for(const tag of ['ally','friendly','neutral','asleep','hidden'])eq(R.crown(d,{...f,[tag]:true}),'none');
}
const save=(k={})=>({hp:5,strands:32,keel:{v:2,listen:0,hold:0,press:0,...k}});
const win=(q={})=>({...R.newFight(),won:true,...q});
eq(R.rising(save(),win({dodge:true,stand:true,strong:true,near:true})),{side:'listen',depth:1});
eq(R.rising(save({listen:1}),win({near:true,stand:true})),{side:'listen',depth:2});
eq(R.rising(save({listen:2,hold:2,press:2}),win({beaten:[{boss:'Old Bracken'}]})),{side:'listen',depth:3});
eq(R.rising(save({listen:3,hold:3,press:3}),win({protect:true})),{side:'listen',depth:4});
eq(R.rising(save({listen:4,hold:4,press:4}),win({strong:true,beaten:[{boss:'Taxis'}]})),{side:'listen',depth:5});
eq(R.rising({...save(),strands:0},win({strong:true})),null);
eq(R.rising(save({listen:4,hold:5,press:5}),win({strong:true,beaten:[{boss:'Old Bracken'}]})),null);
eq(R.rising({...save({listen:4,hold:5,press:5}),strands:15},win({strong:true,beaten:[{boss:'Taxis'}]})),null);
eq(R.rising(save(),{...win({dodge:true}),won:false}),null);
eq(R.rising({...save(),hp:0},win({dodge:true})),null);
// Conditional pace simulation — event probabilities are explicit assumptions,
// not measurements of actual players or a gameplay/browser result.
for(const [dodge,near] of [[.35,.25],[.55,.35],[.75,.45]]){
 let counts=[0,0,0,0],sum1=0,sum2=0;const rounds=10000;
 let seed=34;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32};
 for(let i=0;i<rounds;i++){const s=save();s.strands=0;let t1=61,t2=61;for(let j=1;j<=60;j++){const e=win({dodge:rand()<dodge,near:rand()<near,stand:rand()<.4}),g=R.rising(s,e);if(g)s.keel[g.side]=g.depth;if(s.keel.listen>=1)t1=Math.min(t1,j);if(s.keel.listen>=2)t2=Math.min(t2,j);if(t2<=j)break}counts[0]+=+(t1<=4);counts[1]+=+(t2<=8);sum1+=t1;sum2+=t2}
 console.log('assumed per-win dodge/near',dodge,near,'mean wins Sense 1/2',(sum1/rounds).toFixed(2),(sum2/rounds).toFixed(2),'by four/eight',counts[0]/rounds,counts[1]/rounds)
}
// Adapter: actual keel.js + actual foes.js wall traversal, damage and sword.
// Geometry is a rectangular collision wall fixture; not a rendered browser.
const land={},stage={burst(){},slash(){}},m={x:0,z:0};let wall=false,guard=false,roll=false;
const P={on:true,save:save(),time:0,foes:[],shots:[],parts:[],cutlassBalance:100,shake:0,safe:0,
 land:()=>land,me:()=>m,far:(x,z)=>Math.hypot(x-m.x,z-m.z),ground:()=>0,busy:()=>false,keep(){},sound(){},log(){},hearts:()=>5,has:()=>false,coins(){},turn:(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a)),tale:{now:{people:{friend:{x:20,z:2}}}},
 ui:{note(){},stats(){},flash(){},bar(){}},rollEvade:()=>roll,cutlassGuard:()=>guard,cutlassBlock:()=>{if(P.cutlassBalance<5){guard=false;return false}return guard},hurt(n){P.save.hp-=n;return true},fall(){P.save.falls=(P.save.falls||0)+1;P.save.hp=5},move(){},shove(){},crew:{},pick:a=>a[0],short:s=>s};
P.save.gear={blade:0};P.save.flags={};P.save.shown={};P.save.crew=[];
const ctx=vm.createContext({Play:P,pirateSpiritRules:R,vista:{stage,walled:(x,z)=>wall&&x>9&&x<11&&Math.abs(z)<7},islandAt:()=>land,walking:false,dir:0,yaw:0,jumpHeight:()=>0,clamp:(x,a,b)=>Math.max(a,Math.min(x,b))});
vm.runInContext(fs.readFileSync('play/foes.js','utf8'),ctx);
P.move=()=>true;
vm.runInContext(fs.readFileSync('play/keel.js','utf8'),ctx);
const K=P.keel,part=P.parts.at(-1),ticks=(dt=2)=>{P.time+=dt;part.tick(dt)};
const foe=(opts={})=>P.spawn('cutter',20,0,{hp:4,state:'rest',...opts});
let f=foe({state:'wind',wind:.9});wall=true;ok(P.wallBetween(m,f));
P.save.keel.listen=2;ticks(.02);let l=[];part.draw(l,1);ok(!l.some(x=>x.id==='keel-ear'||x.id.startsWith('keel-far')||x.id.startsWith('keel-kin')),'tier2 wall blocks both people and foes');eq(K.slow(),1);
P.save.keel.listen=3;ticks(.02);l=[];part.draw(l,1);ok(l.some(x=>x.id==='keel-ear'));ok(l.some(x=>x.id==='keel-kinfriend'));ok(K.slow()<1);
P.fall();P.foes=[];wall=false;P.save.keel=save().keel;P.save.strands=0;
f=foe();ticks(.1);roll=true;P.rollEvade();roll=false;guard=true;P.cutlassBlock(1,f,false);guard=false;P.wound(f,99,true);ticks(2);eq(K.depth('listen'),1);eq(K.depth('hold'),0);ticks(2);eq(K.depth('listen'),1);
f=foe();ticks(.1);P.save.hp=1.5;P.wound(f,99,true);ticks(2);eq(K.depth('listen'),2);
f=foe();ticks(.1);roll=true;P.rollEvade();roll=false;P.fall();P.foes=[];ticks(2);eq(K.depth('listen'),2);eq(K.depth('hold'),0);
f=foe();ticks(.1);guard=true;P.cutlassBlock(1,f,false);guard=false;P.foes=[];ticks(2);eq(K.depth('hold'),0,'cleared/fled never grants');
P.save.keel.hold=1;P.cutlassBalance=4;guard=true;P.time+=40;f=foe();ok(P.cutlassBlock(1,f,false),'tier1 occasional broken guard');ok(P.cutlassBalance>=6);
P.fall();P.foes=[];P.save.keel.hold=3;P.cutlassBalance=100;f=foe({hp:30,state:'rest'});let before=f.hp;ok(P.cutlassWound(f,0,false,'cutlass'));ok(f.hp<before);eq(P.cutlassBalance,96);
P.save.keel.hold=4;eq(K.reach(4),3);eq(K.reach(0),0);
P.save.keel.hold=5;f=foe({hp:30,resistance:0,elemental:true});before=f.hp;ok(P.cutlassWound(f,4,false,'cutlass'));ok(f.hp<before);
P.save.keel.hold=2;f=foe({hp:30,elemental:true});before=f.hp;ok(!P.cutlassWound(f,0,false,'cutlass'));eq(f.hp,before);ok(P.cutlassWound(f,4,false,'cutlass'));
P.save.keel.hold=3;f=foe({hp:30,elemental:true,spiritTiers:{hold:5}});before=f.hp;ok(!P.cutlassWound(f,4,false,'cutlass'));eq(f.hp,before);
// Real King's press through the actual adapter; only fight enemies, not friends.
P.fall();P.foes=[];P.save.keel.press=1;P.save.keel.hold=0;P.save.hp=5;P.cutlassBalance=100;guard=true;P.time+=100;
let weak=foe({hp:2}),friend=foe({hp:2,friendly:true}),strong=foe({hp:10,boss:'The Unlit'});weak.x=friend.x=strong.x=12;weak.t=0;strong.t=friend.t=.1;ticks(1.1);eq(weak.hp,2);eq(strong.t,.1);eq(friend.t,.1);ok(weak.t>=.9);eq(friend.hp,2);eq(strong.hp,strong.max);
guard=false;ticks(.1);guard=true;P.time+=100;P.cutlassBalance=100;P.save.keel.press=2;ticks(1.1);ok(weak.hp<=0);eq(friend.hp,2);eq(strong.hp,strong.max);ok(P.cutlassBalance<100);
guard=false;ticks(.1);guard=true;P.time+=100;P.cutlassBalance=100;P.save.keel.press=3;
let far=foe({hp:2});far.x=42;let peer=foe({hp:2,spiritTiers:{hold:2}});ticks(1.1);ok(far.hp<=0);ok(peer.hp>0);eq(friend.hp,2);
guard=false;ticks(.1);P.fall();P.foes=[];
P.save.keel.press=3;P.save.keel.listen=5;P.save.keel.hold=5;ok(!K.whole());P.save.keel.press=5;ok(K.whole());
console.log(n,'pure and real adapter assertions passed');
