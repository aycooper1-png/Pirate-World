'use strict';
// The near and far banks are the two halves of an inverted map. Only the near bank is walked.
{
const P=Play,delta=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const mirror=(p,q)=>({x:2*p.x-q.x,z:2*p.z-q.z});
function viewpoint(near,far,isle){
 const toward=Math.atan2(far.x-near.x,near.z-far.z);
 for(const angle of [toward+.28,toward-.28]){
  let clear=true;
  for(let d=5;d<=40;d+=5){
   const x=near.x-Math.sin(angle)*d,z=near.z+Math.cos(angle)*d;
   if(islandAt(x,z)!==isle||vista.solid(x,z,3)){clear=false;break}
  }
  if(clear)return angle;
 }
 return null;
}
function banks(p,isle,framed){
 const found=[];
 for(const radius of framed?[16,13,11]:[22,16,11])for(let i=0;i<18&&found.length<3;i++){
  const a=i*2.39996,q={x:p.x+radius*Math.sin(a),z:p.z+radius*Math.cos(a)},r=mirror(p,q);
  if(found.some(k=>delta(k.near,q)<12||delta(k.far,q)<9))continue;
  let clear=true;
  for(let j=-8;j<=8;j++){
   const x=p.x+(q.x-p.x)*j/8,z=p.z+(q.z-p.z)*j/8;
   if(islandAt(x,z)!==isle||vista.solid(x,z,2.5)){clear=false;break}
  }
  if(!clear)continue;
  const angle=framed?viewpoint(q,r,isle):null;
  if(!framed||angle!==null)found.push({near:q,far:r,angle})
 }
 return found
}
function clearing(p,isle,framed=true){
 let best={middle:p,gates:[]};
 for(const distance of framed?[0,20,36,55,80,110,140]:[0,20,36,55,80])for(let k=0;k<(distance?12:1);k++){
  const a=k*Math.PI/6,middle={x:p.x+Math.sin(a)*distance,z:p.z+Math.cos(a)*distance};
  if(islandAt(middle.x,middle.z)!==isle||vista.solid(middle.x,middle.z,2.6))continue;
  const gates=banks(middle,isle,framed);
  if(gates.length===3)return {middle,gates};
  if(gates.length>best.gates.length)best={middle,gates}
 }
 if(!framed)return best;
 const fallback=clearing(p,isle,false);
 return best.gates.length>=fallback.gates.length?best:fallback;
}
P.steps.bellreflection=(s,c)=>{
 const p=P.at(s.at,c.b),goal={text:s.text,x:p.x,z:p.z};
 let gates=null,middle=p,i=0,still=0;
 const stop=()=>P.ui.meter(null);
 const start=()=>{
  if(gates||P.far(p.x,p.z)>11)return;
  ({middle,gates}=clearing(p,c.b));
  if(!gates.length){P.ui.note('The canal carries a bell back to you.');c.next();return}
  P.ui.note('Walk to the pale ring. Your reflection takes the opposite step.',3500);
 };
 return {goal,beam:p,stop,tick(dt){
  if(!gates){
   P.settle(p,c.b);goal.x=p.x;goal.z=p.z;
   if(P.far(p.x,p.z)<11&&(!P.near||P.near.d>-2))P.near={label:'Meet your reflection',fn:start,d:-2};
   return
  }
  const {near,far,angle}=gates[i];
  this.beam=null;goal.x=near.x;goal.z=near.z;goal.text='Send your reflection to the bell';goal.count=i+' of '+gates.length;
  still=P.far(near.x,near.z)<=3.6?still+dt:0;
  if(still>0&&angle!==null&&!eyes&&!drag&&!hold&&!walking){
   const weight=1-Math.exp(-9*dt);
   yaw+=P.turn(yaw,angle)*weight;
   pitch+=(.22-pitch)*weight;
  }
  P.ui.meter(still>0?'Listening':null,still/.65);
  if(still<.65)return;
  P.sound('bell');vista.stage.burst(far.x,P.ground(far.x,far.z)+2,far.z,15,'#a2dfff',5,7,.68);
  still=0;if(++i>=gates.length)c.next();
 },draw(list){
  if(!gates)return;
  const {near,far}=gates[i],m=P.me(),v=mirror(middle,m),range=delta(v,middle);
  const floor=q=>P.ground(q.x,q.z);
  list.push({id:'bellwater-near',kind:'mark',...near,y:floor(near)+.12,size:2.7,tint:'#f6dd9b',fill:still/.65});
  list.push({id:'bellwater-far',kind:'mark',...far,y:floor(far)+.12,size:3,tint:'#79cfff',fill:still/.65});
  list.push({id:'bellwater-echo-bell',kind:'bell',...far,tint:'#9cc8eb',size:1.16,lift:.02});
  const {x,z}=middle;
  list.push({id:'bellwater-divider',kind:'line',x:x-7,z,y:floor({x:x-7,z})+.31,x2:x+7,z2:z,y2:floor({x:x+7,z})+.31,size:.32,tint:'#93d4e7'});
  if(range<54&&!vista.solid(v.x,v.z,1))list.push({id:'bellwater-reflection',kind:'person',...v,look:c.person('revo').look,rot:-dir-Math.PI/2,move:walking?1:0});
 }}
};
}
