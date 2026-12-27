'use strict';
// Pure form and attack state machine. The voyage supplies terrain, shared balance,
// and a single contact event; the renderer never decides a gameplay hit.
function crownbackEngine(env){
 const B={form:0,action:null,phase:0,age:0,gait:0,last:null,cooldown:0};
 const radius=[1.15,3.2,13.4],dur={claw:.48,swipe:.63,roar:1.35};
 B.radius=()=>radius[B.form];
 B.reset=()=>{B.form=0;B.action=null;B.phase=0;B.age=0;B.cooldown=0;B.last=null;B.gait=0;B.impact=null};
 const pay=n=>{if(env.balance()<n)return false;env.spend(n);return true};
 B.transform=(form,paid=false)=>{
  if(!Number.isInteger(form)||form<0||form>2)return false;
  if(form===0){B.reset();return true}
  if(B.action||!env.ready()||!env.clear(env.me(),radius[form]))return false;
  if(!paid&&!pay(form===2?16:9))return false;
  B.form=form;B.age=0;B.last=null;env.changed(form);return true
 };
 B.tap=()=>{if(B.action||B.cooldown>0||!env.ready())return false;return B.transform((B.form+1)%3)};
 B.attack=(roar=false)=>{
  if(!env.ready()||B.action||B.cooldown>0)return false;
  const before=B.form;
  if(roar){
   if(!env.clear(env.me(),radius[2])||!pay(44))return false;
   if(before!==2&&!B.transform(2,true))return false
  }else if(!B.form||!pay(B.form===2?13:10))return false;
  B.action=roar?'roar':B.form===2?'swipe':'claw';B.phase=0;B.hit=false;B.cooldown=.22;B.age=0;
  env.windup(B.action);return true
 };
 B.tick=dt=>{
  if(!env.ready()){B.reset();return}
  if(!Number.isFinite(dt)||dt<=0)return;
  dt=Math.min(dt,.25);B.cooldown=Math.max(0,B.cooldown-dt);
  if(!B.form)return;
  const p=env.me();
  if(!env.clear(p,B.radius(),true)){B.reset();env.reverted?.();return}
  if(B.last&&!B.action)B.gait+=(Math.hypot(p.x-B.last.x,p.z-B.last.z)/12);
  B.last=p;
  if(B.action){
   B.phase=Math.min(1,B.phase+dt/dur[B.action]);
   const contact=B.action==='roar'?.76:B.action==='swipe'?.49:.43;
   if(!B.hit&&B.phase>=contact){B.hit=true;env.impact(B.action)}
   if(B.phase>=1){B.action=null;B.phase=0;B.cooldown=.18}
  }else if(B.form===2){
   if(!pay(dt*1.7)){B.reset();env.reverted?.()}
  }else env.recharge?.(dt*5)
 };
 return B
}
