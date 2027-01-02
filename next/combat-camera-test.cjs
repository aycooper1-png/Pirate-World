'use strict';
const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),{join}=require('node:path');
const src=f=>fs.readFileSync(join(__dirname,f),'utf8');
let count=0;const ok=x=>{assert.ok(x);count++};
function scene(reduced=false){
 const media={matches:reduced},P={on:true,land:()=>true,me:()=>({x:0,z:0}),far:(x,z)=>Math.hypot(x,z),foes:[],time:0,parts:[],turn:(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a)),combatOptions:{},begin:()=>{},sound:()=>{}};
 const v=vm.createContext({Play:P,yaw:0,eyes:false,drag:false,pinch:false,matchMedia:()=>media});
 vm.runInContext(src('play/focus.js'),v);const F=P.focus;
 const foe=(x=10,z=-10)=>{const f={hp:5,x,z,state:'rest'};P.foes.push(f);return f};
 const tick=(seconds,rate=60)=>{for(let i=0;i<Math.round(seconds*rate);i++){P.time+=1/rate;P.parts[0].tick(1/rate)}};
 return {P,F,foe,tick,v,media}
}
{
 const {P,F,foe,tick,v}=scene(),f=foe();ok(F.moment(f,.8)&&F.frame.name==='combo');ok(F.moment(f,.9)&&F.frame.name==='parry');ok(!F.moment(f,'combo'));ok(!F.moment(f,'parry'));
 const q=F.frame;tick(.1);ok(v.yaw>0&&v.yaw<=F.cameraRules.parry.maxYaw*.1+1e-9);ok(F.back>0&&F.back<1);ok(F.frame.side===q.side);
 f.hp=0;P.foes=[];ok(F.moment(f,'finish')&&F.frame.name==='finish');tick(.25);ok(F.frame&&F.frame.x===f.x);tick(1);ok(!F.frame);tick(4);ok(F.back<.01);
}
{
 const {P,F,foe,tick,v,media}=scene(),f=foe();ok(F.moment(f,.9));v.drag=true;tick(.05);ok(!F.frame&&v.yaw===0);v.drag=false;ok(!F.moment(f,.9));tick(1.2);ok(F.moment(f,.9));media.matches=true;tick(.05);ok(!F.frame&&F.back===0);ok(!F.moment(f,.9));
 media.matches=false;P.combatOptions.calm=true;ok(!F.moment(f,'finish'));tick(.05);ok(F.back===0);P.combatOptions.calm=false;P.air={on:true};ok(!F.moment(f,'combo'));P.air=null;F.manual={};ok(!F.moment(f,'combo'));F.manual=null;P.on=false;ok(!F.moment(f,.9));
}
{
 const {P,F,foe,tick,v}=scene(),a=foe(-10,-10),b=foe(10,-10);
 F.lock=a;ok(F.moment(b,'finish'));tick(.2);ok(v.yaw<0);ok(F.back>0);ok(F.frame.name==='finish');
}
{
 const {F,foe,tick,v}=scene(),f=foe(0,-10);F.moment(f,'combo');v.yaw=-.24+.04;tick(.1);ok(Math.abs(v.yaw+.20)<1e-10);
}
{
 const a=scene(),b=scene();a.F.moment(a.foe(),.9);b.F.moment(b.foe(),.9);a.tick(.5,30);b.tick(.5,120);ok(Math.abs(a.F.back-b.F.back)<.035);ok(Math.abs(a.v.yaw-b.v.yaw)<.035);
}
{
 const s=scene(),f=s.foe();const P=s.P;s.v.P=P;P.weaponProfile=()=>null;P.wound=(o)=>{o.hp=0;P.foes=[]};s.v.damage=()=>1;s.v.opening=()=>false;
 f.k={};const source=src('play/foes.js');
 // Include the real shared contact state declared just above the wound hook.
 // Extracting only the hook lost the lexical swordPush/shove bindings when
 // the gameplay added planted shove distances; never mock those constants.
 const start=source.indexOf('const swordShove='),end=source.indexOf('P.wound=');
 ok(start>=0&&end>start);vm.runInContext(source.slice(start,end),s.v);
 ok(P.cutlassWound(f,0,false,'cutlass')&&s.F.frame.name==='finish');s.F.frame=null;f.hp=5;ok(P.cutlassWound(f,0,true,'cutlass')&&!s.F.frame);f.hp=5;P.wound=()=>{};ok(!P.cutlassWound(f,0,false,'cutlass')&&!s.F.frame);
 ok(vm.runInContext('swordPush===null',s.v));
 // Actual wound hook brackets its shove context even when an early wound
 // is rejected or the downstream callback throws; camera logic is unchanged.
 s.v.testF=f;P.wound=()=>{ok(vm.runInContext('swordPush.f===testF&&swordPush.d===swordShove.greatblade[2]',s.v))};
 ok(!P.cutlassWound(f,2,false,'greatblade'));ok(vm.runInContext('swordPush===null',s.v));
 P.wound=()=>{ok(vm.runInContext('swordPush.f===testF&&swordPush.d===swordShove.twins[1]',s.v));throw Error('fixture wound failure')};
 assert.throws(()=>P.cutlassWound(f,1,false,'twins'),/fixture wound failure/);count++;ok(vm.runInContext('swordPush===null',s.v));
}
console.log(count+' camera event/priority/dead-zone/cancel/finish assertions passed');
