'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const read=(dir,f)=>fs.readFileSync(path.join(dir,f),'utf8');
const base=process.env.BASELINE,here=__dirname;
let checks=0;
function ok(q,label){assert.ok(q,label);checks++}
function sim(dir,{green=false,paint=true,hide=false,block=false,kind='wrecker',count=5,initial='rear',duration=12,allOff=false}={}){
 const me={x:0,z:0},elements=[],sounds=[],hits=[],releases=[],island={name:'Test Island'};
 const P={on:true,foes:[],parts:[],shots:[],save:{strands:green?0:9,arc:{ch:green?0:5},shown:{},flags:{},hp:99},time:0,calm:1,
  me:()=>me,land:()=>island,far:(x,z)=>Math.hypot(x-me.x,z-me.z),turn:(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a)),has:()=>false,
  sound:s=>sounds.push([s,P.time]),ui:{note(){},bar(){}},ground:()=>0,canJump:()=>true,hurt:(d,msg,o)=>{hits.push([P.time,o.from?.id]);return true},senses:()=>false,busy:()=>false};
 const project=f=>{const a=Math.atan2(f.x-me.x,me.z-f.z);return {x:Math.sin(a)*2,y:Math.cos(a)>0?0:-2,visible:!allOff&&Math.abs(a)<.97}};
 const vista={solid:(x,z)=>block&&z<-6&&z>-9&&x>1&&x<5,walled:(x,z)=>block&&z<-6&&z>-9&&x>1&&x<5,threatProjection:project,stage:{burst(){}}};
 const document={body:{append:e=>elements.push(e)},createElement:()=>({hidden:false,dataset:{},style:{setProperty(){}},classList:{toggle(){}},setAttribute(){}})};
 const ctx=vm.createContext({Play:P,document,vista,Math:Object.create(Math),yaw:0,jumpTime:0,jumpHeight:()=>0,islandAt:()=>island,$:()=>({classList:{toggle(){}}})});
 ctx.Math.random=()=>.5;
 if(fs.existsSync(path.join(dir,'play/fight-formation.js')))vm.runInContext(read(dir,'play/fight-formation.js'),ctx);
 vm.runInContext(read(dir,'play/foes.js'),ctx);vm.runInContext(read(dir,'play/threat-warnings.js'),ctx);
 for(let i=0;i<count;i++){
  const a=initial==='rear'?Math.PI+(i-(count-1)/2)*.06:initial==='spread'?(i-(count-1)/2)*.38:0;
  const d=initial==='zero'?0:15+i*.4;
  P.spawn(kind,Math.sin(a)*d,-Math.cos(a)*d,{t:0,born:2,rot:Math.PI});
 }
 let busyMax=0,nearZero=Infinity,forbidden=0,last=0,frontTotal=0,spanTotal=0,samples=0,activeBy=new Set();
 for(let i=1;i<=duration*50;i++){
  P.time=i*.02;const old=new Map(P.foes.map(f=>[f.id,f.bladeAt]));
  P.parts[0].tick(.02);
  for(const f of P.foes){
   if(!Number.isFinite(f.x)||!Number.isFinite(f.z))throw Error('nonfinite '+f.id);
   if(f.bladeAt!==undefined&&f.bladeAt!==old.get(f.id)){releases.push({at:P.time,id:f.id,visible:project(f).visible,edge:Number.isFinite(f.edgeSince)?P.time-f.edgeSince:null});activeBy.add(f.id)}
   if(block&&vista.solid(f.x,f.z))forbidden++;
  }
  if(paint)P.threatWarnings.paint(project,844,390);else P.threatWarnings.hide();
  busyMax=Math.max(busyMax,P.foes.filter(f=>f.state==='wind'||f.state==='dash'||f.attack==='drain'&&f.sip>.65).length);
  if(i>250&&i%10===0){
   const a=P.foes.map(f=>Math.atan2(f.x,-f.z));
   frontTotal+=a.filter(x=>Math.abs(x)<1.10).length;spanTotal+=Math.max(...a)-Math.min(...a);samples++;
   for(const f of P.foes)for(const o of P.foes)if(o!==f)nearZero=Math.min(nearZero,Math.hypot(f.x-o.x,f.z-o.z));
  }
 }
 return {busyMax,front:frontTotal/(samples||1)/count,span:spanTotal/(samples||1),nearest:nearZero,forbidden,releases,sounds:sounds.filter(q=>q[0]==='warn').length,activeBy:activeBy.size};
}
for(const green of [true,false]){
 const a=sim(here,{green});
 console.log('rear pack',green?'early':'late',JSON.stringify(a));
 ok(a.busyMax<=(green?1:2),'admission cap');ok(a.front>=.7,'front pack fraction');ok(a.span>=.7,'not a single line');ok(a.releases.length>=2,'attack turns occur');ok(a.activeBy===5,'multiple attackers take turns');
 ok(a.releases.every(q=>q.visible||q.edge>=.24),'offscreen cue before release');
 if(base){const b=sim(base,{green});console.log('baseline rear pack',green?'early':'late',JSON.stringify(b));ok(a.front>b.front,'front improved')}
}
const no=sim(here,{allOff:true,paint:false,initial:'spread',count:2});
ok(!no.releases.length,'no unseen releases without a rendered mark');
const yes=sim(here,{allOff:true,paint:true,initial:'spread',count:2});
console.log('all-offscreen rendered',JSON.stringify(yes));
ok(yes.releases.length>0&&yes.sounds>=yes.releases.length,'real marked release + sound');
ok(yes.releases.every(q=>q.edge>=.24),'every unseen release waited for mark');
for(const kind of ['wrecker','gunner','slack']){
 const a=sim(here,{kind,count:1,initial:'spread',allOff:true,paint:false}),b=sim(here,{kind,count:1,initial:'spread',allOff:true,paint:true});
 ok(!a.releases.length,'single unseen '+kind+' waits');ok(b.releases.length>0&&b.releases.every(q=>q.edge>=.24),'single '+kind+' marked release');
}
const drains=sim(here,{kind:'slack',count:4,green:true,allOff:true,initial:'spread'});
ok(drains.busyMax<=1,'drain shares admission cap');ok(drains.releases.length>0,'drain can still attack');
const zero=sim(here,{initial:'zero',duration:10});ok(zero.nearest>1,'coincident spawn separates');
const w=sim(here,{block:true,initial:'rear'});ok(w.forbidden===0,'formation does not cross wall');
console.log(checks+' formation/real foe loop and rendered-warning assertions passed');
