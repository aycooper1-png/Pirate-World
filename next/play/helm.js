'use strict';
// Live helm controls. The original ship still owns position, coast sweeps,
// wrap and grounding. Only transient sail/anchor state is stored here.
{
const P=Play,S=P.ship;
const Hm=P.helm={sail:1,anchor:false,angle:0,trim:1,load:0,catchFor:0,turnFor:0,luff:false,best:1.4,catches:0,pivot:0,lastTurn:0};
Hm.rig=globalThis.pirateSailDynamics.rig(Hm.sail/2);
const settings=['Furled sail','Half sail','Full sail'];
const clamp01=n=>Math.min(1,Math.max(0,n));
const approach=(from,to,dt)=>from+(to-from)*(1-Math.exp(-dt*5));
let cool=0,sprayAt=0,wakeAt=0;
const wake=[];
Hm.label=()=>Math.round(Hm.sail*50)+'% sail';
Hm.setSail=amount=>{
 Hm.cancelMatch?.();Hm.crew=false;
 const next=Math.max(0,Math.min(2,Number(amount)));
 if(!Number.isFinite(next)||next===Hm.sail)return false;
 Hm.sail=next;
 return true
};
Hm.trimBy=amount=>Hm.setSail(Hm.sail+amount);
// Until you touch the sail yourself the crew trims it, well but not perfectly: your own hand on the gold mark is always faster.
Hm.crew=true;
Hm.release=()=>{Hm.cancelMatch?.();Hm.anchor=false;Hm.pivot=0;Hm.lastTurn=0};
Hm.atWheel=()=>{
 Hm.crew=true;
 if(!P.on||P.save.shown.helm||P.burning?.on||P.save.side==='pirate'&&!P.save.arc?.ch)return;
 P.save.shown.helm=1;
 P.ui.note(touchGame?'Wheel to steer · trim to gold · hold and release a lit gun.':'Raise sail on the right. The gold mark shows the best trim. A/D steers; W/S trims.',4800)
};
Hm.anchorable=()=>!!(S.aboard&&!S.trip&&!S.moor&&!P.busy()&&!atlas&&!book.open&&!P.land());
Hm.toggleAnchor=()=>{
 if(!Hm.anchorable())return false;
 if(Hm.anchor){Hm.release();P.sound('tap');return true}
 Hm.cancelMatch?.();Hm.anchor=true;
 Hm.pivot=S.speed>85&&Math.abs(Hm.lastTurn)>.55?.48:0;
 P.sound(Hm.pivot?'crack':'splash');
 return true
};
Hm.windAt=(x,y,t)=>{
 const lon=2*Math.PI*x/W,lat=Math.PI*y/H;
 return .56+.67*Math.sin(lon+.4)+.43*Math.cos(lat*2.0-1.4)+.17*Math.sin(t*.035+lon)
};
Hm.polar=(course,wind,wet=0)=>{
 const relative=P.turn(wind,course),side=Math.sin(relative),head=Math.cos(relative);
 return {side,driving:Math.max(.17,.32+.37*head+.60*side*side),
  best:Math.max(.70,Math.min(2,1.24+.66*Math.max(0,head)+.40*Math.abs(side)-wet*.76))}
};
Hm.update=(dt,power,turn)=>{
 const wet=clamp01(P.sea?.storm||0);
 Hm.angle=Hm.windAt(player.x,player.y,P.time||0);
 const {side,driving,best}=Hm.polar(S.course,Hm.angle,wet);
 const working=power>.15&&!Hm.anchor;
 Hm.best=best;
 if(Hm.crew&&working&&Hm.load<.5)Hm.sail+=(Math.min(1.62,best*.86)-Hm.sail)*Math.min(1,dt*.9);
 const commanded=Hm.sail/Hm.best;
 const airflowLuff=working&&Hm.sail>.08&&(driving<.28||commanded>1.20||Hm.luff&&(driving<.39||commanded>1.12));
 globalThis.pirateSailDynamics.advance(Hm.rig,dt,{target:Hm.sail/2,side,wet,luff:airflowLuff,working});
 const opening=Hm.rig.deployed*2/Hm.best;
 const caught=clamp01(opening)*Math.max(.58,1-.47*Math.max(0,opening-1));
 Hm.lastTurn=approach(Hm.lastTurn,turn,dt);
 cool=Math.max(0,cool-dt);
 Hm.catchFor=Math.max(0,Hm.catchFor-dt);
 Hm.turnFor=Math.max(0,Hm.turnFor-dt);
 Hm.pivot=Math.max(0,Hm.pivot-dt);
 if(working&&Hm.sail>1.65)Hm.load=clamp01(Hm.load+dt*(wet*(.25+.75*Math.abs(side))-.28)*.62);
 else Hm.load=Math.max(0,Hm.load-dt*.72);
 if(Hm.load>=1){
  Hm.sail=1;Hm.load=.48;
  P.sound('crack');
  P.ui?.note?.('The main sail dropped to Half.',1400)
 }
 const luff=working&&Hm.sail>.08&&(driving<.28||opening>1.20||Hm.luff&&(driving<.39||opening>1.12));
 if(Hm.luff&&!luff&&working&&Hm.sail>.08&&cool===0){
  cool=1.7;Hm.catchFor=.65;Hm.catches++;
  P.sound('sailClap');
  vista?.stage.burst(player.x+16*Math.cos(S.course),1.4,player.y+16*Math.sin(S.course),17,'#d5f5ef',8,9,.65);
  if(Hm.catches%3===0)P.ui?.note?.('Three clean catches.',900)
 }
 Hm.luff=luff;
 Hm.trim=Hm.rig.deployed<=.001?0:caught*driving;
 const hard=working&&S.speed>105&&Math.abs(turn)>.77;
 if(hard){
  Hm.turnFor=.22;
  if((P.time||0)>sprayAt){
   sprayAt=(P.time||0)+.09;
   const sign=Math.sign(turn),a=S.course-sign*Math.PI/2;
   vista?.stage.burst(player.x+Math.cos(a)*7,1.1,player.y+Math.sin(a)*7,9,'#ecffff',5,5,.45)
  }
 }
 const stern={x:player.x-19*Math.cos(S.course),z:player.y-19*Math.sin(S.course),course:S.course,at:P.time||0};
 const last=wake.at(-1);
 if(last&&Math.hypot(stern.x-last.x,stern.z-last.z)>220)wake.length=0;
 while(wake.length&&stern.at-wake[0].at>1.5)wake.shift();
 if(S.speed>23&&stern.at>=wakeAt){
  wakeAt=stern.at+.105;wake.push(stern)
 }
 const slip=Hm.pivot?-.24*Math.sign(Hm.lastTurn):hard?-.17*Math.sign(turn):0;
 return {anchor:Hm.anchor,pivot:Hm.anchor&&Hm.pivot>0,slip,
  heel:Hm.rig.heel,
  drive:Hm.trim*(1+(Hm.catchFor>0?.14:0))}
};
// Short streaks near the helm share the actual wind bearing. Each line is
// recycled by its stable stage ID. Breaking peaks retain their usual surface.
P.parts.push({combat:true,draw(list,t){
 if(!S.aboard||S.trip||P.land())return;
 const wx=Math.cos(Hm.angle),wz=Math.sin(Hm.angle),p=P.me();
 const water=(x,z)=>(P.sea.storm>.04?P.sea.waveHeight(x,z,P.time):0)+.22;
 // Leave both rails of the wake where the stern passed. They spread as they age.
 for(const side of [-1,1]){
  const points=wake.map(s=>{
   const age=P.time-s.at,r=side*(2.1+age*3.8);
   return {x:s.x-Math.sin(s.course)*r,z:s.z+Math.cos(s.course)*r,age}
  });
  for(let i=1;i<points.length;i++){
   const a=points[i-1],b=points[i];
   if(islandAt(a.x,a.z)||islandAt(b.x,b.z))continue;
   list.push({id:'helm-wake-'+side+'-'+i,kind:'line',x:a.x,z:a.z,y:water(a.x,a.z),
    x2:b.x,z2:b.z,y2:water(b.x,b.z),size:.26*(1.58-a.age),tint:'#e7fbff'})
  }
 }
 const airflow=stillWaterDrive(p.z);
 for(let i=0;i<Math.ceil(14*airflow);i++){
  const pulse=(t*.41+i*.6180339)%1;
  const lane=(i%7-3)*8.4+(i<7?-2.1:2.1),along=(pulse-.5)*74;
  const x=p.x+wx*along-wz*lane,z=p.z+wz*along+wx*lane;
  const len=(1.2+4.2*Math.sin(Math.PI*pulse)**2)*(.42+.58*airflow),x2=x+wx*len,z2=z+wz*len;
  if(islandAt(x,z)||islandAt(x2,z2))continue;
  list.push({id:'helm-wind-'+i,kind:'line',x,z,y:water(x,z),x2,z2,y2:water(x2,z2),size:.27,tint:'#84cbd0'})
 }
}});

}
