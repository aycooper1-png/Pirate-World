'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const {join}=require('node:path'),read=p=>fs.readFileSync(join(__dirname,p),'utf8');
(async()=>{
const elements=[], Play={on:true,land:()=>true,me:()=>({x:0,z:0}),busy:()=>false,turn:(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a)),ground:()=>0,foes:[]};
const document={body:{append:e=>elements.push(e)},createElement:()=>({hidden:false,dataset:{},style:{setProperty(k,v){this[k]=v}},classList:{toggle(k,v){this[k]=v}},setAttribute(k,v){this[k]=v}})};
const ctx=vm.createContext({Play,document});vm.runInContext(read('play/threat-warnings.js'),ctx);
const {attack,place,select,logicalRect,hudRects}=ctx.pirateThreatWarnings,m=Play.me(),unblocked=()=>false, f=(o={})=>({id:'a',hp:5,x:0,z:8,size:1,k:{r:8},attack:'rush',rot:Math.PI,state:'wind',wind:.8,w:1,...o});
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
 // Actual button boxes in the logical viewport; lock on right, controls
 // across bottom, and a clear top/side. Rear warning stays at perimeter.
 const rects=[{left:w-85,right:w,top:h*.5-36,bottom:h*.5+36},{left:0,right:w*.31,top:h-105,bottom:h},{left:w*.69,right:w,top:h-105,bottom:h}];
 const clear=(p,boxes=rects)=>boxes.every(b=>p.x+26<=b.left||p.x-26>=b.right||p.y+26<=b.top||p.y-26>=b.bottom);
 const rightClear=place({x:4,y:0},w,h,rects),rearClear=place({x:0,y:-4},w,h,rects);
 ok(clear(rightClear)&&Math.abs(rightClear.angle)<.001&&rightClear.x===w-26);
 ok(clear(rearClear)&&rearClear.y===h-26&&Math.abs(rearClear.angle-Math.PI/2)<.001);
 const all=select(foes,m,project,w,h,unblocked,rects);
 ok(all.length===2&&all.every(p=>clear(p))&&Math.hypot(all[0].x-all[1].x,all[0].y-all[1].y)>=52);
 ok(!place({x:4,y:0},w,h,[{left:0,right:w,top:0,bottom:h}]));
 // Block the entire preferred edge; nearest valid fallback must remain
 // on the perimeter, while arrow still points toward the actual foe.
 const alt=place({x:4,y:0},w,h,[{left:w-60,right:w,top:0,bottom:h}]);
 ok(alt.x!==w-26&&(alt.x===26||alt.y===26||alt.y===h-26)&&alt.angle===0);
 const root={left:0,top:0,right:h,bottom:w};
 const box=rects[0],phys={left:h-box.bottom,right:h-box.top,top:box.left,bottom:box.right,width:box.bottom-box.top,height:box.right-box.left};
 ok(JSON.stringify(logicalRect(phys,root,true))===JSON.stringify(box));
 const control=(r,hidden=false,visibility='visible')=>({hidden,getClientRects:()=>[r],getBoundingClientRect:()=>r,visibility});
 const makeDoc=(rot,rs)=>({body:{getBoundingClientRect:()=>rot?root:{left:0,top:0,right:w,bottom:h},classList:{contains:()=>rot}},querySelectorAll:()=>rs,defaultView:{getComputedStyle:e=>({visibility:e.visibility,display:'block',opacity:1})}});
 const logical={...box,width:box.right-box.left,height:box.bottom-box.top};
 for(const rot of [false,true]){const r=rot?phys:logical;const boxes=hudRects(makeDoc(rot,[control(r),control(r,true),control(r,false,'hidden')]));ok(boxes.length===1&&JSON.stringify(boxes[0])===JSON.stringify(box))}
 Play.foes=foes;const shown=Play.threatWarnings.paint(project,w,h);ok(shown.length===2&&elements.length===2&&!elements[0].hidden);ok(elements[0].style.left===shown[0].x+'px'&&elements[0]['aria-hidden']==='true');
 Play.busy=()=>true;Play.threatWarnings.paint(project,w,h);ok(elements.every(e=>e.hidden));Play.busy=()=>false;
 Play.foes=[];Play.threatWarnings.paint(project,w,h);ok(elements.every(e=>e.hidden));
}
console.log(n+' attack, projection, viewport, prioritization and DOM lifecycle assertions passed');
})().catch(e=>{console.error(e);process.exit(1)});
