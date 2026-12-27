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
 // A soft line through the places, never off the island.
 const lay=()=>{
  const l=[{x:p.x,z:p.z},...s.to.map(a=>P.at(a,b))],at=(i,t)=>{const g=j=>l[Math.max(0,Math.min(l.length-1,j))],[a,q,e,f]=[g(i-1),g(i),g(i+1),g(i+2)],h=k=>.5*(2*q[k]+(e[k]-a[k])*t+(2*a[k]-5*q[k]+4*e[k]-f[k])*t*t+(3*q[k]-a[k]-3*e[k]+f[k])*t**3);return {x:h('x'),z:h('z')}};
  line=[];len=0;
  for(let i=0;i<l.length-1;i++){const n=Math.max(4,Math.ceil(Math.hypot(l[i+1].x-l[i].x,l[i+1].z-l[i].z)/7));for(let k=0;k<n;k++){const q=at(i,k/n);for(let e=0;e<30&&!own(q.x,q.z);e++){q.x+=(b.x-q.x)*.06;q.z+=(b.y-q.z)*.06}line.push(q)}}
  line.push({...l.at(-1)});for(let i=0;i<line.length;i++){if(i)len+=Math.hypot(line[i].x-line[i-1].x,line[i].z-line[i-1].z);line[i].s=len}
 };
 let seg=0;
 const spot=(d,off=0)=>{let i=Math.min(seg,line.length-2);while(i>0&&line[i].s>d)i--;while(i<line.length-2&&line[i+1].s<d)i++;const u=line[i],w=line[i+1],k=Math.max(0,Math.min(1,(d-u.s)/(w.s-u.s||1))),a=Math.atan2(w.x-u.x,w.z-u.z);return {x:u.x+(w.x-u.x)*k+Math.cos(a)*off,z:u.z+(w.z-u.z)*k-Math.sin(a)*off,a,i}};
 const rise=d=>high*Math.min(1,d/70,Math.max(0,len-d)/60);
 const start=()=>{
  lay();P.clearFoes?.('step');P.shots=[];
  const m=P.me();r={d:0,off:0,side:0,up:0,v:18,a:spot(0).a,base:P.ground(m.x,m.z),hang:high>0,got:0,hit:0,h:0,t:0,things:[]};
  const n=s.n||0;for(let i=0;i<n;i++)r.things.push({d:90+(len-170)*(i+.5)/n,off:wave(1,i)*wide*.75,up:s.fly?wave(3,i)*9:0,good:1,i});
  for(let i=0;i<(s.rocks||0);i++)r.things.push({d:75+(len-150)*(i+.15)/s.rocks,off:wave(2.2,i)*wide*.6,up:0,i});
  P.ride=r;P.facing=P.time+1;jumpTime=0;P.sound('jump');if(s.shout)P.ui.note(s.shout)
 };
 const over=()=>{
  P.ride=null;const q={x:player.x,y:player.y};vista.landAt(q);if(own(q.x,q.y)){player.x=q.x;player.y=q.y}
  if(s.n){if(r.got===s.n){P.coins(s.pay2||15);P.sound('win');P.ui.note(s.all||'Every single one!');c.rec.flags[s.flag2||'rode']=1}else if(s.some)P.ui.note(s.some)}
  c.next()
 };
 return {beam:p,goal:{text:s.text,x:p.x,z:p.z},ride:()=>r,stop(){P.ride=null},tick(dt){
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
  player.x=q.x;player.y=q.z;const g=P.ground(q.x,q.z);r.base+=(g-r.base)*Math.min(1,dt*(g>r.base?5:2.2));
  r.h=Math.max(high?1.5*Math.min(1,r.d/20):0,r.base-g+rise(r.d)+r.up*Math.min(1,rise(r.d)/12)+(high?1.1*Math.sin(r.t*2.1):.25*Math.sin(r.t*5)));
  r.a+=P.turn(r.a,q.a)*Math.min(1,dt*4);dir=Math.PI/2-r.a;P.facing=P.time+.3;
  if(!drag)yaw+=P.turn(yaw,Math.PI-r.a)*(1-Math.exp(-2.6*dt));
  for(const e of r.things){if(e.done||Math.abs(e.d-r.d)>5)continue;const near=Math.abs(e.off-r.off);
   if(e.good){if(near<6.5&&(!s.fly||Math.abs(e.up-r.up)<7)){e.done=1;r.got++;P.sound('note',r.got);vista.stage.burst(q.x,g+r.h+4,q.z,12,s.tint||'#ffd257',9,7,.5);if(s.each?.[r.got-1])P.ui.note(s.each[r.got-1])}}
   else if(near<4.6&&jumpTime<=0&&!high){e.done=1;r.hit=.8;r.side=(r.off>=e.off?1:-1)*26;P.shake=.8;P.sound('crack');vista.stage.burst(q.x,g+2,q.z,16,'#dffaff',10,9,.6)}
  }
  if(!high&&Math.random()<dt*22)vista.stage.burst(q.x-Math.sin(r.a)*4,g+.8,q.z-Math.cos(r.a)*4,3,s.foam||'#dffaff',5,5,.5);
  this.goal.count=s.n?r.got+' of '+s.n:Math.round(r.d/len*100)+' %'
 },draw(l,t){
  if(!r){l.push({id:'mount',kind:s.on,tint:s.mount||s.tint,tint2:s.tint2,x:p.x+4,z:p.z,size:s.size||2,rot:.4,lift:high?2:0});return}
  const m=P.me(),lean=r.side/34;
  l.push({id:'mount',kind:s.on,tint:s.mount||s.tint,tint2:s.tint2,x:m.x,z:m.z,size:s.size||2,rot:r.a,lift:r.h+(high?s.above??4.6:s.above??-1.4),move:1,roll:-lean*.35});
  for(const e of r.things){if(e.done||e.d<r.d-8||e.d>r.d+260)continue;const q=spot(e.d,e.off);l.push({id:(e.good?'get':'rock')+e.i,kind:e.good?s.prop||'lit':s.rock||'stone',tint:e.good?s.tint:s.rockTint||'#7f8f94',tint2:s.tint2,x:q.x,z:q.z,look:{seed:e.i*37+11},rot:e.good?s.prop==='person'?q.a+Math.PI:t*1.5:e.i,lift:e.good?rise(e.d)+e.up+(high?2:s.prop==='person'?0:1.2):0,size:e.good?s.big||1.7:2})}
  if(s.chase){const q=spot(Math.max(0,r.d-34-6*Math.sin(r.t)),0);l.push({id:'behind',kind:s.chase,tint:s.foam,x:q.x,z:q.z,rot:r.a,size:s.chaseSize||3,move:1,lift:0})}
 }}
};
}
