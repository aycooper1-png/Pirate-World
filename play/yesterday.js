'use strict';
// Greenhook's ferry replays three shadows cast at the same ruins.
{
const P=Play,clamp=(n,min,max)=>Math.min(max,Math.max(min,n));
const hours=['noon',.115,'dusk'];
const captions=['Noon · almost no shadow','Afternoon · the shadow turns','Evening · the long shadow'];
const memories=[
 'Stand on the ferry. When its shadow touches the brass ring, sound the bell.',
 'A man on the bank has just dropped the same cup for the second time.',
 'The evening shadow reaches the door.'
];
const landings=[.34,1,0],cycle=4.2;
function chart(b,origin){
 for(const length of [70,50,32])for(let i=0;i<16;i++){
  const a=i*Math.PI/8,dx=Math.sin(a),dz=Math.cos(a);
  let low=Infinity,high=-Infinity,clear=true;
  for(let j=0;j<=14;j++){
   const x=origin.x+dx*length*j/14,z=origin.z+dz*length*j/14;
   if(islandAt(x,z)!==b||vista.solid(x,z,3)){clear=false;break}
   const y=P.ground(x,z);low=Math.min(low,y);high=Math.max(high,y);
  }
  if(clear&&high-low<12)return {dx,dz,length,deck:high+2.5}
 }
 // A blocked site still offers the puzzle without crossing the obstruction.
 return {dx:0,dz:1,length:0,deck:P.ground(origin.x,origin.z)+2.5}
}
P.steps.yesterday=(s,c)=>{
 const b=c.b,p=P.at(s.at||'ruins',b);
 let r=null,previous=null,route=null,oldHour=null,river=null;
 const wash=()=>P.ui.note(memories[r.index],2800);
 function stop(){
  if(!r)return;
  const {from}=r;
  if(P.ride===r)P.ride=null;
  r=null;river=null;P.hour=oldHour;
  vista.flow?.(null);
  player.x=from.x;player.y=from.y;
  yaw=previous.yaw;pitch=previous.pitch;dir=previous.dir;
  P.ui.meter(null);
 }
 function start(){
  if(r||P.ride||P.busy()||P.far(p.x,p.z)>11)return;
  previous={yaw,pitch,dir};oldHour=P.hour;
  const from={x:p.x,y:p.z};
  route=chart(b,p);
  const a=Math.atan2(route.dx,route.dz);
  vista.flow?.(null);
  if(route.length){
   const rows=Math.ceil(route.length/4);
   river=Array.from({length:rows+1},(_,i)=>{
    const u=i/rows,d=u*route.length,edge=clamp(Math.min(u,1-u)*8,.035,1);
    return [i,from.x+route.dx*d,from.y+route.dz*d,a,(7+1.4*Math.sin(i*.53))*Math.sqrt(edge),edge]
   });
  }
  r={from,h:0,a,index:0,travel:0,fromPart:0,part:0,clock:0,open:false};
  P.clearFoes?.('step');P.shots=[];P.ride=r;
  P.hour=hours[0];jumpTime=0;yaw=Math.PI-a+.58;dir=Math.PI/2-a;
  pitch=.31;P.keep();wash();
 }
 function catchShadow(){
  if(!r||!r.open)return;
  P.near=null;
  P.sound('bell');
  if(r.index===2){P.ui.note('The Colonnade remembers the way in.',2400);c.next();return}
  r.fromPart=r.part;r.index++;r.clock=0;r.travel=0;r.open=false;
  P.hour=hours[r.index];wash();
 }
 return {beam:p,goal:{text:s.text,x:p.x,z:p.z},stop,
  tick(dt){
   if(!r){
    P.settle(p,b);this.goal.x=p.x;this.goal.z=p.z;this.goal.count='';this.beam=p;
    if(P.far(p.x,p.z)<11&&(!P.near||P.near.d>-2))P.near={label:'Board the ferry',fn:start,d:-2};
    return
   }
   this.beam=null;this.goal.x=this.goal.z=null;P.safe=Math.max(P.safe,.35);
   const going=r.travel<1;
   if(going)r.travel=Math.min(1,r.travel+dt*.49);
   const k=r.travel*r.travel*(3-2*r.travel);
   r.part=r.fromPart+(landings[r.index]-r.fromPart)*k;
   player.x=p.x+route.dx*route.length*r.part;player.y=p.z+route.dz*route.length*r.part;
   r.h=route.deck-P.ground(player.x,player.y)+.16*Math.sin(P.time*2.5);
   if(!going)r.clock+=dt;
   const phase=(r.clock/cycle)%1;
   r.open=!going&&phase>=.36&&phase<=.67;
   this.goal.text=captions[r.index];
   this.goal.count=going?'Crossing':r.open?'Ring now':'Watch the shadow';
   P.ui.meter(going?null:'Shadow',phase);
   if(r.open&&(!P.near||P.near.d>-2))P.near={label:'Ring the ferry bell',fn:catchShadow,d:-2};
  },
  draw(list,t){
   const x=r?player.x:p.x,z=r?player.y:p.z,y=r?P.ground(x,z)+r.h-1.8:P.ground(x,z)-.1;
   const a=r?.a||0,dx=Math.sin(a),dz=Math.cos(a),tint='#b0dbb0';
   list.push({id:'yesterday-ferry',kind:'boat',x,z,y,rot:a,tint,size:1.6,lift:.01});
   const lx=x+dx*3.6+dz*1.55,lz=z+dz*3.6-dx*1.55;
   list.push({id:'yesterday-bell',kind:'bell',x:lx,z:lz,y:y+1.5,rot:a,tint:r?.open?'#f9eab3':'#ad9861',size:.56,lift:.01});
   if(!r)return;
   if(river)vista.flow?.(river,t,'#5dbdc4',{opacity:.58,level:route.deck-1.36});
   const f=(r.clock/cycle)%1,sweep=(f-.5)*(6+r.index*6);
   const mx=x+dx*5+dz*5.5,mz=z+dz*5-dx*5.5,my=P.ground(mx,mz)+.22;
   list.push({id:'yesterday-catch',kind:'mark',x:mx,z:mz,y:my,tint:r.open?'#fbf2b7':'#91c7b0',size:2.5,fill:r.open?.9:.07});
   list.push({id:'yesterday-shadow',kind:'line',x:lx,z:lz,y:y+1.61,x2:mx+dz*sweep,z2:mz-dx*sweep,y2:my+.07,size:.44,tint:'#172b34'});
   if(r.index===1){
    const gx=mx+dx*7,gz=mz+dz*7,gy=P.ground(gx,gz);
    const drop=Math.min(1,Math.max(0,(f-.21)/.27));
    list.push({id:'yesterday-witness',kind:'person',x:gx,z:gz,y:gy,rot:a+Math.PI,look:c.person('rafi').look});
    list.push({id:'yesterday-cup',kind:'jar',x:gx-dx*2-dz*1.4,z:gz-dz*2+dx*1.4,
     y:gy+.15+3*(1-drop*drop),rot:drop*2.4,tint:'#deca87',size:.41,lift:.01});
   }
  }
 }
};
}
