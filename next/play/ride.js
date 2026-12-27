'use strict';
// A ride: something carries you, you steer. {do:'ride',at,to:[places],on:'kite',label, high, v, wide, n, prop, each:[], good, …}
//  high: how far above the ground · fly:true the stick also goes up and down · gust: side wind · rocks:n things to steer round or jump
//  chase: a creature or wave behind you · prop/n what you can catch on the way (n of them; missing some never fails you) · all: said when you caught every one
{
const P=Play,S=P.steps;
const wave=(k,i)=>Math.sin(i*2.399+k);
S.ride=(s,c)=>{
 const b=c.b,p=P.at(s.at,b),own=(x,z)=>islandAt(x,z)===b;
 const wide=s.wide||15,high=s.high||0,v0=s.v||62;let r=null,line=null,len=0;
 // A soft line over dry land towards the places, cut where the ride is long enough.
 const lay=()=>{
  let l=[{x:p.x,z:p.z}],far=0;const max=s.long||1700;
  for(const a of s.to){const u=l.at(-1),q=P.at(a,b);for(const w of P.way(b,u,q)){const e=l.at(-1),d=Math.hypot(w.x-e.x,w.z-e.z);if(d<1)continue;if(far+d>=max){const k=(max-far)/d;l.push({x:e.x+(w.x-e.x)*k,z:e.z+(w.z-e.z)*k});far=max;break}l.push({x:w.x,z:w.z});far+=d}if(far>=max)break}
  // Even steps with a lazy swing to both sides, then the corners rounded off.
  const even=[];for(let i=0;i<l.length-1;i++){const u=l[i],w=l[i+1],d=Math.hypot(w.x-u.x,w.z-u.z),n=Math.max(1,Math.round(d/30));for(let k=0;k<n;k++){const t=k/n;even.push({x:u.x+(w.x-u.x)*t,z:u.z+(w.z-u.z)*t,a:Math.atan2(w.x-u.x,w.z-u.z)})}}even.push({...l.at(-1),a:0});
  even.forEach((q,i)=>{if(!i||i>even.length-4)return;const o=Math.sin(i*.42)*(s.swing??24)*Math.min(1,i/4),x=q.x+Math.cos(q.a)*o,z=q.z-Math.sin(q.a)*o;if(own(x,z)){q.x=x;q.z=z}
   // Round the great buildings, not through them.
   for(const g of b.sites){const R=g.kind==='capital'?330:g.kind==='town'||g.kind==='port'?high?0:110:150,X=b.x+g.x,Z=b.y+g.z,d=Math.hypot(q.x-X,q.z-Z)||1;if(d<R){const x=X+(q.x-X)/d*R,z=Z+(q.z-Z)/d*R;if(own(x,z)){q.x=x;q.z=z}}}});
  // Smooth it, and lead it past trunks (below) and great rocks (always): both in turn, so that the way stays soft and free.
  const rocks=vista.rocks?.(b)||[],room=(q,X,Z,R)=>{const dx=q.x-b.x-X,dz=q.z-b.y-Z,e=Math.hypot(dx,dz)||1;if(e>=R)return;const x=b.x+X+dx/e*R,z=b.y+Z+dz/e*R;if(own(x,z)){q.x+=(x-q.x)*.7;q.z+=(z-q.z)*.7}};
  const past=q=>{for(const [X,Z,R] of rocks)room(q,X,Z,R*1.45+(high?45:18));if(!high&&vista.trunks)for(const u of [-40,40])for(const v of [-40,40])for(const [X,Z,R] of vista.trunks(b,q.x+u,q.z+v))room(q,X,Z,R+17)};
  for(let t=0;t<22;t++){for(let i=1;i<even.length-1;i++){const x=(even[i-1].x+even[i].x+even[i+1].x)/3,z=(even[i-1].z+even[i].z+even[i+1].z)/3;if(own(x,z)){even[i].x=x;even[i].z=z}}if(t>5)even.forEach((q,i)=>{if(i>1&&i<even.length-1)past(q)})}
  let e=even;for(let t=0;t<2;t++){const o=[e[0]];for(let i=0;i<e.length-1;i++){const u=e[i],w=e[i+1];o.push({x:u.x*.75+w.x*.25,z:u.z*.75+w.z*.25},{x:u.x*.25+w.x*.75,z:u.z*.25+w.z*.75})}o.push(e.at(-1));e=o}
  line=e.filter((q,i)=>!i||Math.hypot(q.x-e[i-1].x,q.z-e[i-1].z)>.01).map(q=>({x:q.x,z:q.z}));len=0;for(let i=0;i<line.length;i++){if(i)len+=Math.hypot(line[i].x-line[i-1].x,line[i].z-line[i-1].z);line[i].s=len}
 };
 let seg=0;
 const spot=(d,off=0)=>{let i=Math.min(seg,line.length-2);while(i>0&&line[i].s>d)i--;while(i<line.length-2&&line[i+1].s<d)i++;const u=line[i],w=line[i+1],k=Math.max(0,Math.min(1,(d-u.s)/(w.s-u.s||1))),a=Math.atan2(w.x-u.x,w.z-u.z);return {x:u.x+(w.x-u.x)*k+Math.cos(a)*off,z:u.z+(w.z-u.z)*k-Math.sin(a)*off,a,i}};
 const rise=d=>high*Math.sin(Math.PI/2*Math.min(1,d/160,Math.max(0,len-d)/150));
 const start=()=>{
  lay();P.clearFoes?.('step');P.shots=[];
  const m=P.me();r={d:0,off:0,side:0,up:0,v:18,a:spot(0).a,base:P.ground(m.x,m.z),hang:high>0,got:0,hit:0,h:0,t:0,things:[]};
  const n=s.n||0;for(let i=0;i<n;i++)r.things.push({d:150+(len-290)*(i+.5)/n,off:wave(1,i)*wide*.75,up:s.fly?wave(3,i)*9:0,good:1,i});
  for(let i=0;i<(s.rocks||0);i++)r.things.push({d:110+(len-230)*(i+.15)/s.rocks,off:wave(2.2,i)*wide*.6,up:0,i});
  // Whoever closes the game in the middle wakes up where it began, and may begin again.
  r.from={x:player.x,y:player.y};P.ride=r;P.ridePitch=pitch;P.facing=P.time+1;jumpTime=0;vista.flow?.(null);P.sound('jump');if(s.shout)P.ui.note(s.shout)
 };
 const over=()=>{
  P.ride=null;pitch=P.ridePitch??pitch;vista.flow?.(null);const q={x:player.x,y:player.y};vista.landAt(q);if(own(q.x,q.y)){player.x=q.x;player.y=q.y}
  if(s.n){if(r.got===s.n){P.coins(s.pay2||15);P.sound('win');P.ui.note(s.all||'Every single one!');c.rec.flags[s.flag2||'rode']=1}else if(s.some)P.ui.note(s.some)}
  c.next()
 };
 return {beam:p,goal:{text:s.text,x:p.x,z:p.z},ride:()=>r,stop(){if(r)pitch=P.ridePitch??pitch;r=null;P.ride=null;vista.flow?.(null)},tick(dt){
  if(!r){P.settle(p,b);this.goal.x=p.x;this.goal.z=p.z;if(P.far(p.x,p.z)<11&&(!P.near||P.near.d>0))P.near={label:s.label||'Hold on',fn:start,d:0};return}
  if(P.ride!==r)P.ride=r;this.beam=null;this.goal.x=this.goal.z=null;
  P.safe=Math.max(P.safe,.6);P.wait=.3;r.t+=dt;r.hit=Math.max(0,r.hit-dt);
  const x=Math.max(-1,Math.min(1,dx+(held.has('d')||held.has('arrowright'))-(held.has('a')||held.has('arrowleft')))),y=Math.max(-1,Math.min(1,dy+(held.has('s')||held.has('arrowdown'))-(held.has('w')||held.has('arrowup'))));
  r.v+=((r.hit>0?v0*.4:v0)*(1+.12*Math.sin(r.t*1.3))-r.v)*Math.min(1,dt*1.8);r.d+=r.v*dt;
  // The stick leans you; you slide on a little. A gust leans back.
  const push=(P.rule?.flip?-x:x)*34+(s.gust?s.gust*Math.sin(r.t*.9)*Math.max(0,Math.sin(r.t*.37)):0);
  r.side+=(push-r.side)*Math.min(1,dt*3.2);r.off+=r.side*dt;if(Math.abs(r.off)>wide){r.off=Math.sign(r.off)*wide;r.side*=.4}
  if(s.fly)r.up=Math.max(-9,Math.min(12,r.up+(-y*22-r.up*.5)*dt));
  if(r.d>=len-2){r.d=len-2;const q=spot(r.d,r.off*.3);player.x=q.x;player.y=q.z;r.h=0;return over()}
  const q=spot(r.d,r.off*Math.min(1,r.d/40,(len-r.d)/40));seg=q.i;if(!own(q.x,q.z)){r.off*=.8;return}
  player.x=q.x;player.y=q.z;const g=P.ground(q.x,q.z);r.base+=(g-r.base)*Math.min(1,dt*(g>r.base?6:3));
  r.h=Math.max(high?1.5*Math.min(1,r.d/20):0,r.base-g+rise(r.d)+r.up*Math.min(1,rise(r.d)/12)+(high?1.1*Math.sin(r.t*2.1):.25*Math.sin(r.t*5)));
  if(s.water){const w=vista.flowTop?.(r.d/9);if(w!=null)r.h=Math.max(r.h,w-g+.35+(s.float||0))}
  r.a+=P.turn(r.a,q.a)*Math.min(1,dt*4);dir=Math.PI/2-r.a;P.facing=P.time+.3;
  if(!drag){yaw+=P.turn(yaw,Math.PI-r.a)*(1-Math.exp(-2.6*dt));pitch+=((high?.2:.06)-pitch)*(1-Math.exp(-1.5*dt))}
  for(const e of r.things){if(e.done||Math.abs(e.d-r.d)>6)continue;const near=Math.abs(e.off-r.off);
   if(e.good){if(near<7.5&&(!s.fly||Math.abs(e.up-r.up)<9)){e.done=1;r.got++;P.sound('note',r.got);vista.stage.burst(q.x,g+r.h+4,q.z,12,s.tint||'#ffd257',9,7,.5);if(s.each?.[r.got-1])P.ui.note(s.each[r.got-1])}}
   else if(near<4.6&&jumpTime<=0&&!high){e.done=1;r.hit=.8;r.side=(r.off>=e.off?1:-1)*26;P.shake=.8;P.sound('crack');vista.stage.burst(q.x,g+2,q.z,16,'#dffaff',10,9,.6)}
  }
  if(!high&&Math.random()<dt*22)vista.stage.burst(q.x-Math.sin(r.a)*4,g+.8,q.z-Math.cos(r.a)*4,3,s.foam||'#dffaff',5,5,.5);
  this.goal.count=s.n?r.got+' of '+s.n:Math.round(r.d/len*100)+' %'
 },draw(l,t){
  if(!r){l.push({id:'mount',kind:s.on,tint:s.mount||s.tint,tint2:s.tint2,x:p.x+4,z:p.z,size:s.size||2,rot:.4,lift:high?2:0});return}
  const m=P.me(),lean=r.side/34;
  l.push({id:'mount',kind:s.on,tint:s.mount||s.tint,tint2:s.tint2,x:m.x,z:m.z,size:s.size||2,rot:r.a,lift:r.h+(high?s.above??4.6:s.above??-1.4),move:1,roll:-lean*.35});
  const next=r.things.find(e=>e.good&&!e.done&&e.d>r.d-4);
  for(const e of r.things){if(e.done||e.d<r.d-8||e.d>r.d+330)continue;const q=spot(e.d,e.off);l.push({id:(e.good?'get':'rock')+e.i,kind:e.good?s.prop||'lit':s.rock||'stone',tint:e.good?s.tint:s.rockTint||'#7f8f94',tint2:s.tint2,x:q.x,z:q.z,look:{seed:e.i*37+11},rot:e.good?s.prop==='person'?q.a+Math.PI:t*1.5:e.i,lift:e.good?rise(e.d)+e.up+(high?2:s.prop==='person'?0:1.2):0,size:e.good?(s.big||1.7)*(e===next?1.35+.12*Math.sin(t*6):1):2});if(e===next)l.push({id:'next',kind:'beam',x:q.x,z:q.z,size:1.4})}
  // Water that wasn't there a moment ago: before you, under you, or only behind.
  if(s.water){const [from,to]=s.water,step=9,rows=[];for(let i=Math.ceil((r.d+from)/step);i*step<=r.d+to;i++){const d=i*step;if(d<0||d>len)continue;const q=spot(d),edge=Math.max(0,Math.min(1,(r.d+to-d)/45,(d-r.d-from)/45));rows.push([i,q.x,q.z,q.a,(wide+9+3*Math.sin(i*1.3))*Math.sqrt(edge),edge])}vista.flow?.(rows,t,s.waterTint)}
  if(s.chase){const q=spot(Math.max(0,r.d-34-6*Math.sin(r.t)),0);l.push({id:'behind',kind:s.chase,tint:s.foam,x:q.x,z:q.z,rot:r.a,size:s.chaseSize||3,move:1,lift:0})}
 }}
};
}
