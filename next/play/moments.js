'use strict';
// Moments that happen once in the world. Each is one thing you do with your own legs, and no button.
{
const P=Play,S=P.steps;
// {do:'lead',to:[places],…} Somebody walks behind you, and you mustn't look round. You carry the light, he follows its shine.
S.lead=(s,c)=>{
 const b=c.b,a=P.at(s.from||'here',b),to=[].concat(s.to).map(t=>P.at(t,b)),need=s.gap||29;let on=0,i=0,look=0,k=0,steps=0,talk=5,gone=0,far=0,path=[],h=null,way=[],wayTo=null,wait=0;
 const end=()=>{P.ui.meter(null)};
 return {beam:a,goal:{text:s.text,x:a.x,z:a.z},stop:end,lead:()=>h,behind:()=>!!h&&P.far(h.x,h.z)>need*1.5,tick(dt){
  const m=P.me();if(!on){P.settle(a,b);if(P.far(a.x,a.z)<13){on=1;this.beam=null;h={x:m.x-Math.cos(dir)*need,z:m.z-Math.sin(dir)*need,rot:0,move:0,fade:1};path=[{x:m.x,z:m.z}];if(s.shout)P.ui.note(s.shout,3600)}return}
  const q=to[i];P.settle(q,b);this.goal.x=q.x;this.goal.z=q.z;const last=path.at(-1);if(Math.hypot(m.x-last.x,m.z-last.z)>3)path.push({x:m.x,z:m.z});
  // He takes exactly your way, a few steps later.
  const d=P.far(h.x,h.z);h.move=0;
  if(!gone&&d>need&&path.length>1){let left=Math.min(d-need,(d>need*1.45?66:s.v||46)*dt);h.move=1;while(left>0&&path.length>1){const w=path[0],e=Math.hypot(w.x-h.x,w.z-h.z);if(e<=left+.01){h.x=w.x;h.z=w.z;left-=e;path.shift()}else{h.rot=Math.atan2(w.x-h.x,w.z-h.z);h.x+=(w.x-h.x)/e*left;h.z+=(w.z-h.z)/e*left;left=0}}}
  // Do you see him? The eye hangs a good way behind the captain and looks along yaw; he walks behind the eye.
  const back=eyes?0:20/zoom,ex=m.x-Math.sin(yaw)*back,ez=m.z+Math.cos(yaw)*back,seen=Math.abs(P.turn(yaw,Math.atan2(h.x-ex,-(h.z-ez))))<.98;
  // Where the way itself turns back on him, looking ahead is no looking round.
  if((wait-=dt)<=0||wayTo!==q){wait=.5;wayTo=q;way=P.cave?[q]:P.way(b,m,q)}
  while(way.length>1&&P.far(way[0].x,way[0].z)<9)way.shift();
  const w0=way[0]||q,ahead=Math.abs(P.turn(yaw,Math.atan2(w0.x-m.x,-(w0.z-m.z))))<1.25;
  look=seen&&!ahead?look+dt:Math.max(0,look-dt*2);h.fade=Math.max(0,1-look*1.7);
  if(look>.75&&!gone){gone=2.4;P.sound('whisper');P.ui.note(s.turned||'You looked round. There is nobody.',4200)}
  if(gone){gone-=dt;h.fade=0;if(gone<=0){gone=0;look=0;h.x=m.x-Math.cos(dir)*need*1.6;h.z=m.z-Math.sin(dir)*need*1.6;path=[{x:m.x,z:m.z}];i=Math.max(0,i-1)}return}
  if(h.move&&(steps-=dt)<=0){steps=.42;P.sound('tap')}
  if(d>need*2.7){if(!far){far=1;P.ui.note(s.far||'Wait for him.',2600)}}else if(d<need*1.6)far=0;
  P.ui.meter(d>need*1.9?'Too far ahead':null,Math.min(1,(d-need*1.9)/(need*2.2)));if(d>need*4.1){end();return c.fail(s.lost||'He has lost your light. Back to where he waits.')}
  if((talk-=dt)<=0&&k<(s.says||[]).length&&h.move){talk=6.5;P.ui.note(s.says[k++],4600)}
  if(P.far(q.x,q.z)<11&&++i===to.length){end();if(s.near)P.ui.note(s.near,4200);c.next()}
 },draw(l,t){if(!h){l.push({id:'led',kind:s.show||'person',look:s.look,x:a.x+8,z:a.z+6,rot:Math.atan2(P.me().x-a.x,P.me().z-a.z)});return}
  const m=P.me(),f=Math.PI/2-dir;l.push({id:'lamp',kind:s.prop||'lamp',tint:s.tint,x:m.x+Math.sin(f)*2+Math.cos(f)*1.4,z:m.z+Math.cos(f)*2-Math.sin(f)*1.4,size:.34,lift:2.1});
  if(h.fade>.05)l.push({id:'led',kind:s.show||'person',look:s.look,x:h.x,z:h.z,rot:h.rot,move:h.move,size:.6+.4*h.fade,lift:-(1-h.fade)*2.5});
  const q=to[i];if(P.far(q.x,q.z)>15)l.push({id:'goal2',kind:'beam',x:q.x,z:q.z})}}
};
// {do:'balance',at,pair:[one,other],time} The ground is a pair of scales. Two people cross it towards each other, and you keep it level with your own weight.
S.balance=(s,c)=>{
 const b=c.b,mid=P.at(s.at,b),A=c.person(s.pair[0]),B=c.person(s.pair[1]),R=s.r||34;let on=0,t=0,tip=0,v=0,k=0,say=3,home=null,ax=0,az=1,wob=0;
 const end=()=>{P.tilt=0;A.busy=B.busy=0;A.move=B.move=0;P.ui.meter(null)};
 // The axis runs from one to the other: you walk along it.
 const along=()=>{const m=P.me();return (m.x-mid.x)*ax+(m.z-mid.z)*az};
 return {beam:mid,goal:{text:s.text,x:mid.x,z:mid.z},stop(){if(home){[A.x,A.z,B.x,B.z]=home}end()},bot:()=>on?{x:mid.x-ax*R*Math.max(-1,Math.min(1,tip*3)),z:mid.z-az*R*Math.max(-1,Math.min(1,tip*3))}:null,tilt:()=>tip,axis:()=>[ax,az,mid,R],tick(dt){
  if(!on){P.settle(mid,b);this.goal.x=mid.x;this.goal.z=mid.z;P.settle(A,b);P.settle(B,b);if(P.far(mid.x,mid.z)<12){on=1;this.beam=null;home=[A.x,A.z,B.x,B.z];const l=Math.hypot(B.x-A.x,B.z-A.z)||1;ax=(B.x-A.x)/l;az=(B.z-A.z)/l;A.busy=B.busy=1;P.sound('crack');P.shake=.6;if(s.shout)P.ui.note(s.shout,3200)}return}
  t+=dt*(Math.abs(tip)<.55?1:.25);const u=Math.min(1,t/(s.time||26)),half=Math.hypot(home[2]-home[0],home[3]-home[1])/2-3;
  // They don't walk alike: one hurries, one stops, and the scales feel it.
  const ga=u+.10*Math.sin(t*.9)*Math.sin(Math.PI*u),gb=u+.12*Math.sin(t*.63+2)*Math.sin(Math.PI*u),pa=-half*(1-ga),pb=half*(1-gb);
  for(const [q,p,r] of [[A,pa,1],[B,pb,-1]]){const x=mid.x+ax*p,z=mid.z+az*p;q.move=Math.hypot(x-q.x,z-q.z)>.02?1:0;q.x=x;q.z=z;q.rot=Math.atan2(ax*r,az*r)}
  wob+=dt;const load=(pa+pb)/half*1.5+.5*Math.sin(wob*.8)+.32*Math.sin(wob*1.7+1),you=Math.max(-1.15,Math.min(1.15,along()/R));
  v+=((load*Math.min(1,.25+wob/5)+you*1.45)*.62-tip*.12-v*.9)*dt;tip+=v*dt;
  // You slide a little towards the low side.
  const slide=tip*15*dt;P.shove(ax*slide,az*slide);
  const right=ax*Math.cos(yaw)+az*Math.sin(yaw);P.tilt=-Math.max(-1.15,Math.min(1.15,tip))*.17*right;
  P.ui.meter('Level',1-Math.min(1,Math.abs(tip)));this.goal.x=mid.x-ax*tip*R;this.goal.z=mid.z-az*tip*R;this.goal.count=Math.round(u*100)+' %';
  if(Math.random()<dt*Math.abs(tip)*9){const e=Math.sign(tip)*(R+6);vista.stage.burst(mid.x+ax*e,P.ground(mid.x+ax*e,mid.z+az*e)+.4,mid.z+az*e,5,'#dffaff',7,6,.6)}
  if((say-=dt)<=0&&k<(s.says||[]).length&&u>(k+.4)/(s.says.length+.6)){say=2.5;P.ui.note(s.says[k++],3600)}
  if(Math.abs(tip)>1){P.sound('splash');P.shake=1;t=Math.max(0,t-(s.time||26)*.3);tip=v=0;wob=0;P.ui.note(s.over||'Over it goes. Again!',4200);const e=mid;player.x=e.x;player.y=e.z}
  if(u>=1){c.rec.moved=c.rec.moved||{};A.x=mid.x-ax*3;A.z=mid.z-az*3;B.x=mid.x+ax*3;B.z=mid.z+az*3;home=null;end();P.sound('win');c.next()}
 },draw(l){if(on){const m=P.me();l.push({id:'pot',kind:'jar',tint:'#c96a4a',x:mid.x+ax*Math.max(-R,Math.min(R,tip*R*1.4))+az*9,z:mid.z+az*Math.max(-R,Math.min(R,tip*R*1.4))-ax*9,rot:tip*9,size:.6,lift:.2})}}}
};
}
