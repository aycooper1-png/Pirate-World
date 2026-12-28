'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const {join}=require('node:path'),read=p=>fs.readFileSync(join(__dirname,p),'utf8');
(async()=>{
const elements=[], Play={on:true,land:()=>true,me:()=>({x:0,z:0}),busy:()=>false,turn:(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a)),ground:()=>0,foes:[]};
const document={body:{append:e=>elements.push(e)},createElement:()=>({hidden:false,dataset:{},style:{setProperty(k,v){this[k]=v}},classList:{toggle(k,v){this[k]=v}},setAttribute(k,v){this[k]=v}})};
const ctx=vm.createContext({Play,document});vm.runInContext(read('play/threat-warnings.js'),ctx);
const {attack,place,select}=ctx.pirateThreatWarnings,m=Play.me(),unblocked=()=>false, f=(o={})=>({id:'a',hp:5,x:0,z:8,size:1,k:{r:8},attack:'rush',rot:Math.PI,state:'wind',wind:.8,w:1,...o});
let n=0;function ok(v){assert.ok(v);n++}
ok(attack(f(),m,unblocked).kind==='strike');
for(const o of [{hp:0},{fear:1},{hidden:true},{asleep:true},{dodged:true},{lowstarFloat:true},{leap:{}},{recoil:{fall:true}},{state:'rest'},{w:0},{wind:0},{wind:.05,w:2},{x:90},{rot:0}])ok(!attack(f(o),m,unblocked));
ok(!attack(f(),m,()=>true));
ok(attack(f({attack:'shoot',z:30,k:{r:40}}),m,unblocked).kind==='shot');
ok(attack(f({attack:'charge',state:'dash',dash:Math.PI,t:.5,v:88,z:30}),m,unblocked).kind==='rush');
ok(!attack(f({attack:'charge',state:'dash',dash:0,t:.5,v:88,z:30}),m,unblocked));
ok(!attack(f({attack:'charge',state:'dash',dash:Math.PI,t:.1,v:88,z:30}),m,unblocked));
ok(attack(f({attack:'drain',sip:1.6}),m,unblocked).time<.2);
ok(!attack(f({attack:'drain',sip:.5}),m,unblocked));
const T=await import('three'),cam=new T.PerspectiveCamera(55,844/390,.1,500),render={};
cam.position.set(0,4,9);cam.lookAt(0,3,-3);
Object.assign(ctx,{T,cam,render,sin:Math.sin,cos:Math.cos});
const scenery=read('scenery.js');vm.runInContext(scenery.slice(scenery.indexOf(' const threatPoint='),scenery.indexOf(' render.sharpness=')),ctx);
for(const [w,h] of [[844,390],[390,844]]){
 cam.aspect=w/h;cam.updateProjectionMatrix();
 const inside=render.threatProjection(f({z:-8}),0),right=render.threatProjection(f({x:60,z:-8}),0),left=render.threatProjection(f({x:-60,z:-8}),0),rear=render.threatProjection(f({z:18}),0);
 ok(inside.visible);ok(!place(inside,w,h));ok(!right.visible&&place(right,w,h).x>w*.5);ok(!left.visible&&place(left,w,h).x<w*.5);ok(!rear.visible&&place(rear,w,h).y>h*.5);
 const foes=[f({id:'slow',wind:.5}),f({id:'fast',wind:.9}),f({id:'opposite',wind:.85}),f({id:'other',wind:.7})];
 const project=o=>({x:o.id==='opposite'?-3:3,y:0,visible:false});
 const marks=select(foes,m,project,w,h);ok(marks.length===2);ok(marks[0].id==='fast');ok(marks[1].id==='opposite');
 Play.foes=foes;const shown=Play.threatWarnings.paint(project,w,h);ok(shown.length===2&&elements.length===2&&!elements[0].hidden);ok(elements[0].style.left===shown[0].x+'px'&&elements[0]['aria-hidden']==='true');
 Play.busy=()=>true;Play.threatWarnings.paint(project,w,h);ok(elements.every(e=>e.hidden));Play.busy=()=>false;
 Play.foes=[];Play.threatWarnings.paint(project,w,h);ok(elements.every(e=>e.hidden));
}
console.log(n+' attack, projection, viewport, prioritization and DOM lifecycle assertions passed');
})().catch(e=>{console.error(e);process.exit(1)});
