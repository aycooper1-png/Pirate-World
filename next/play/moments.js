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
// Both ships lie still at the line until the gun, whatever the thumb does.
let line=null;const pace0=P.pace;P.pace=(...a)=>line?0:pace0(...a);
// {do:'regatta',ship:'raider',gates:6,…} A race under sail round the island. The other ship knows the wind; so do you, if you use it.
S.regatta=(s,c)=>{
 const b=c.b,n=s.gates||6,r=P.seed(b.name+'regatta'),a0=b.port?Math.atan2(b.port.x,b.port.shore):r()*6,turn=s.back?-1:1,ps=[];
 // Gates all the way round, far enough out that no straight line between two of them touches land.
 for(let i=0;i<=n;i++){const a=a0+turn*i/n*6.283;let k=1.5;for(;k>.2;k-=.02)if(islandAt(b.x+Math.sin(a)*b.w*k,b.y+Math.cos(a)*b.h*k)===b)break;const l=Math.hypot(Math.sin(a)*b.w,Math.cos(a)*b.h);ps.push({x:b.x+Math.sin(a)*(b.w*k+480*b.w*Math.abs(1)/l),z:b.y+Math.cos(a)*(b.h*k+480*b.h/l)})}
 const wet=(p,q)=>{const d=Math.hypot(q.x-p.x,q.z-p.z);for(let k=0;k<=d;k+=60)if(islandAt(p.x+(q.x-p.x)*k/d,p.z+(q.z-p.z)*k/d))return false;return true};
 for(let i=0;i<ps.length-1&&ps.length<26;i++)if(!wet(ps[i],ps[i+1])){const p=ps[i],q=ps[i+1],m={x:(p.x+q.x)/2-b.x,z:(p.z+q.z)/2-b.y},l=Math.hypot(m.x,m.z)||1,far=Math.max(Math.hypot(p.x-b.x,p.z-b.y),Math.hypot(q.x-b.x,q.z-b.y))*1.12;ps.splice(i+1,0,{x:b.x+m.x/l*far,z:b.y+m.z/l*far});i--}
 const len=l=>l.reduce((q,p,i)=>i?q+Math.hypot(p.x-l[i-1].x,p.z-l[i-1].z):0,0),all=len(ps),way=(l,k)=>{let q=0;for(let i=1;i<=k;i++)q+=Math.hypot(l[i].x-l[i-1].x,l[i].z-l[i-1].z);return q};
 let i=0,on=0,count=0,h=null,hi=0,ang=0,said=0,mine=0,theirs=0,bump=0;
 return {sea:1,seaRace:true,gates:ps,rival:()=>h,stop(){this.seaRace=false;line=null},goal:{text:s.text},tick(dt){
  const p=ps[i];this.goal.x=p.x;this.goal.z=p.z;const m=P.me();
  if(!on){this.goal.count='Go to the start';if(!P.land()&&P.far(p.x,p.z)<120){on=1;count=3.2;line=1;if(P.ship)P.ship.speed=0;const q=ps[1],a=Math.atan2(q.x-p.x,q.z-p.z);h={x:p.x+Math.cos(a)*55,z:p.z-Math.sin(a)*55};ang=a;i=1;P.ui.note(s.shout||'Three. Two. …',3000);P.sound('bell')}return}
  if(count>0){count-=dt;this.goal.count='Ready…';if(P.ship)P.ship.speed=0;if(count<=0){line=null;P.sound('cannon');P.ui.note(s.go||'Go!',1400)}else return}
  // She keeps to the wind as you must, and a little slower when far ahead: it should be a race to the last gate.
  mine=way(ps,i-1)+Math.max(0,Math.hypot(ps[i].x-ps[i-1].x,ps[i].z-ps[i-1].z)-P.far(p.x,p.z));theirs=hi<ps.length-1?way(ps,hi)+Math.max(0,Math.hypot(ps[hi+1].x-ps[hi].x,ps[hi+1].z-ps[hi].z)-Math.hypot(ps[hi+1].x-h.x,ps[hi+1].z-h.z)):all;
  const lead=theirs-mine,q=ps[Math.min(hi+1,ps.length-1)],want=Math.atan2(q.x-h.x,q.z-h.z);ang+=P.turn(ang,want)*Math.min(1,dt*1.3);
  const course=Math.PI/2-ang,wind=P.helm?.windAt?.(h.x,h.z,P.time)||0,drive=P.helm?.polar(course,wind).driving??1;
  const v=(s.v||176)*(.22+.78*drive)*(lead>320?.80:lead>120?.93:lead<-260?1.10:1);h.x+=Math.sin(ang)*v*dt;h.z+=Math.cos(ang)*v*dt;
  if(Math.hypot(q.x-h.x,q.z-h.z)<70&&hi<ps.length-1)hi++;
  bump=Math.max(0,bump-dt);if(P.far(h.x,h.z)<34&&!bump){bump=2.5;P.sound('crack');P.shake=.5;P.ui.note(s.touch||'Planks scrape. Somebody laughs.',1800)}
  this.goal.count=(i-1)+' of '+(ps.length-1)+' · '+(Math.abs(lead)<40?'side by side':lead>0?Math.round(lead/10)+' behind':Math.round(-lead/10)+' ahead');
  const part=mine/all,l=s.says||[];if(said<l.length&&part>(said+.6)/(l.length+.6)){P.ui.note(l[said++],4200)}
  if(P.far(p.x,p.z)<105){P.sound('note',i);vista.stage.burst(p.x,2,p.z,16,'#fff3b0',8,10,.8);if(++i===ps.length){P.sound('win');return c.next()}}
  if(hi===ps.length-1)return c.fail(s.late||'She’s in, with her feet up. Back to the start, if you like.')
 },draw(l){for(let k=i;k<Math.min(ps.length,i+2);k++){l.push({id:'rg'+k,kind:'buoy',tint:k===i?'#ffd257':'#b7c4c9',x:ps[k].x,z:ps[k].z,y:0,size:2.4});if(k===i)l.push({id:'rgb'+k,kind:'beam',x:ps[k].x,z:ps[k].z,y:0,size:3.4})}
  if(h){l.push({id:'rivalship',kind:'ship',tint:s.ship||'raider',x:h.x,z:h.z,y:0,rot:ang,size:s.size||1.5});if(count<=0&&Math.random()<.5)vista.stage.burst(h.x-Math.sin(ang)*18,.6,h.z-Math.cos(ang)*18,2,'#e9fbff',4,4,.6)}}}
};
// {do:'board',at,ship,steps,theme,…} Come alongside a ship that runs, keep beside her until the hooks hold, and go over. No guns.
S.board=(s,c)=>{
 const p={...P.at(s.at||'sea',c.b)};// clear of lagoons and river mouths
 {const ox=p.x-c.b.x,oz=p.z-c.b.y,l=Math.hypot(ox,oz)||1;for(let i=0;i<40&&[0,1,2,3,4,5,6,7].some(k=>P.footAt?.(p.x+Math.sin(k*.785)*190,p.z+Math.cos(k*.785)*190));i++){p.x+=ox/l*60;p.z+=oz/l*60}}
 let on=0,h=null,ang=0,hold=0,inside=0,t=0,turn=0,said=0,want=0,bump=0;const need=s.hold||4.5;
 return {sea:1,prey:()=>h,goal:{text:s.text},stop(){P.ui.meter(null);P.boarded=null},tick(dt){
  if(inside)return;const m=P.me();
  if(!on){this.goal.x=p.x;this.goal.z=p.z;this.goal.count='';if(!P.land()&&P.far(p.x,p.z)<330){on=1;h={x:p.x,z:p.z};ang=want=Math.atan2(p.x-c.b.x,p.z-c.b.y);if(s.shout)P.ui.note(s.shout,3600);P.sound('bell')}return}
  t+=dt;turn-=dt;const d=P.far(h.x,h.z);
  // She runs out to sea, and jinks when you come close. Round the island rather than into it.
  if(turn<0){turn=2.6+1.8*Math.abs(Math.sin(t*3.1));want=Math.atan2(h.x-m.x,h.z-m.z)+(Math.sin(t*7.7)>0?1:-1)*(hold>.5?.18:d<160?.6:.25);const out=Math.atan2(h.x-c.b.x,h.z-c.b.y),far=Math.abs(h.x-c.b.x)>c.b.w*1.1+700||Math.abs(h.z-c.b.y)>c.b.h*1.1+700;if(far)want=out+Math.PI*.72}
  ang+=P.turn(ang,want)*Math.min(1,dt*.95);// The wind that slows you slows her too, a little more: whoever steers well catches her on any course.
  const wind=P.helm?.polar(Math.PI/2-ang,P.helm.windAt(h.x,h.z,P.time||0)).driving??.9,v=(s.v||128)*.87*(.16+1.12*wind)*(d>420?.45:d>230?.75:hold>0?.86:1),x=h.x+Math.sin(ang)*v*dt,z=h.z+Math.cos(ang)*v*dt;
  if(!islandAt(x+Math.sin(ang)*60,z+Math.cos(ang)*60)){h.x=x;h.z=z}else{want=ang+1.4;ang+=dt*2.4}
  this.goal.x=h.x;this.goal.z=h.z;
  // Alongside: water between the two hulls, neither ahead nor astern, going the same way, and really going. Ramming her doesn't count.
  const along=Math.abs(P.turn(Math.PI/2-P.ship.course,ang)),ux=Math.sin(ang),uz=Math.cos(ang),fore=(m.x-h.x)*ux+(m.z-h.z)*uz,wide=Math.abs((m.x-h.x)*uz-(m.z-h.z)*ux);
  const beside=wide>17&&wide<64&&Math.abs(fore)<38,ok=beside&&along<.7&&P.ship.speed>20;
  // The hulls are solid: whoever steers into her is pushed off, with a crunch.
  if(wide<15&&Math.abs(fore)<44){const side=((m.x-h.x)*uz-(m.z-h.z)*ux)<0?-1:1,k=side*(16-wide);P.shove(uz*k,-ux*k);P.ship.speed*=.9;if((bump-=dt)<0){bump=1.4;P.sound('crack');P.shake=.5;P.ui.note(s.ram||'Too close. *Beside* her, not through her.',1800)}}hold=Math.max(0,Math.min(need,hold+dt*(ok?1:-.35)));
  this.goal.count=ok?'Hold her there':d<115&&P.ship.speed>v*1.35&&fore<20?'Ease the stick, you are too fast':d<66?wide<=17?'Give her some room':Math.abs(fore)>=38?(fore<0?'Draw level with her':'Let her come up'):along>=.7?'Turn along with her':wide>=64?'A little closer':'Keep moving':Math.round(d/10)+' lengths';P.ui.meter(hold>0?'Hooks':null,hold/need);
  if(ok&&Math.random()<dt*7)vista.stage.burst((h.x+m.x)/2,5,(h.z+m.z)/2,3,'#e9d6a4',5,6,.5);
  const l=s.says||[];if(said<l.length&&t>6+said*9){P.ui.note(l[said++],4000)}

  if(hold>=need){inside=1;P.ui.meter(null);P.sound('crack');P.shake=.7;P.sea.clear();const q={x:player.x,y:player.y};P.boarded={x:P.shore(c.b).x,y:P.shore(c.b).y};// closed in her hold, you wake at the quay, and she runs again
   P.fade(()=>{P.enterCave(c.b,{theme:'hold',...s,plan:globalThis.pirateDeckLayout?.boardingPlan(s.ship)});yaw=Math.PI;pitch=.52;dir=Math.PI/2;c.push(s.steps,()=>P.fade(()=>{P.leaveCave();P.boarded=null;player.x=q.x;player.y=q.y;c.next()},s.out?[s.out]:null))},s.over?[s.over]:null)}
 },draw(l){if(inside)return;if(!on){l.push({id:'brd',kind:'beam',x:p.x,z:p.z,y:0,size:4,tint:'#ff8a6a'});return}
  l.push({id:'preyship',kind:'ship',tint:s.ship||'company',x:h.x,z:h.z,y:0,rot:ang,size:s.size||1.5});l.push({id:'preybeam',kind:'beam',x:h.x,z:h.z,y:0,size:2.6,tint:'#ffb070'});
  const m=P.me();if(hold>0)for(let i=0;i<3;i++){const a=ang,u=(i-1)*9;l.push({id:'hook'+i,kind:'line',x:m.x+Math.sin(a)*u,z:m.z+Math.cos(a)*u,y:8,x2:h.x+Math.sin(a)*u,z2:h.z+Math.cos(a)*u,y2:7,size:.5,tint:'#d8c08a'})}}}
};
}
