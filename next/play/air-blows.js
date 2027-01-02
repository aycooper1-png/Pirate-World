'use strict';
// 109 · Blows from the air. Strike in flight is a dive: down on whoever is meant, and the harder the higher you came from.
// Bombs fall, light and lightning reach the ground, and gum pulls you down to a man. Loaded after focus.js.
{
const P=Play,A=P.air,{sin,cos,min,max,hypot,atan2}=Math;
const alive=f=>f&&f.hp>0&&P.foes.includes(f),drops=[];let serial=0;
P.hittable=f=>f.hp>0&&f.state!=='gone';
const meant=range=>{const c=P.focus?.casting;return alive(c?.target)?c.target:P.focus?.pick(range)||null};
// o: {f, range, damage, radius, sec, land(point, target), note, tint}
A.dive4=(o={})=>{
 if(!A.on||A.plunge||P.busy()||P.falling||A.over)return false;
 const f=o.f||meant(o.range||46),m=P.me(),a=f?atan2(f.x-m.x,m.z-f.z):P.focus?.casting?.manual?yaw:dir+Math.PI/2;
 A.plunge={...o,f,a,t:0,high:A.h,x:m.x+sin(a)*9,z:m.z-cos(a)*9};A.up=false;A.burst=0;A.glide=0;P.safe=max(P.safe,.35);dir=a-Math.PI/2;P.facing=P.time+.6;P.sound('swing');P.sound('jump');return true
};
// Called by air.js every step while a dive is on: where to, and how fast.
A.steer=dt=>{
 const p=A.plunge;p.t+=dt;const lead=alive(p.f)?P.focus?.lead(p.f,72)||p.f:p,dx=lead.x-player.x,dz=lead.z-player.y,d=hypot(dx,dz),high=max(.5,A.h),time=max(.1,hypot(d,high)/78),v=min(82,max(0,d-2.2)/time);
 if(d>.6){A.vx=dx/d*v;A.vz=dz/d*v;if(d>2.4)dir=atan2(dz,dx)}else A.vx=A.vz=0;A.v=-min(78,max(26,high/time));P.facing=P.time+.3;P.safe=max(P.safe,.12);
 if(p.t>1.6)A.plunge=null
};
A.landed=()=>{
 const p=A.plunge;A.plunge=null;if(!p)return;const m=P.me(),y=P.walkHeight(m.x,m.z),r=p.radius||7.5,d=min((p.damage||5)+max(0,p.high-5)*.16,(p.damage||5)+4);
 for(const f of [...P.foes]){if(!P.hittable(f)||P.far(f.x,f.z)>r+(f.size||1)*.7)continue;P.wound(f,f===p.f?d:d*.6,true);if(f.hp>0&&!f.boss){const k=P.far(f.x,f.z)||1;f.state='rest';f.wind=0;f.t=max(f.t||0,1);P.move(f,(f.x-m.x)/k*5,(f.z-m.z)/k*5,false)}}
 vista.stage.burst(m.x,y+.5,m.z,34,p.tint||'#e8d6b0',17,7,.7);P.sound('stomp');P.shake=max(P.shake,1.1);P.safe=max(P.safe,.4);landed=P.time;p.land?.(m,p.f)
};
// The body in it: head first with the blade ahead, and down on one knee where it hits.
let landed=-9;
A.pose=()=>{const p=A.plunge;if(p&&A.on){const k=min(1,p.t*8),e=k*k*(3-2*k);return {tilt:2.15*e,lift:3.6*e,arms:[[.5*e,0,-.35*e,-.2*e],[-3.0*e,0,.1*e,0]],legs:[.32*e,-.12*e]}}
 const t=P.time-landed;if(t>=0&&t<.42&&!A.on&&!P.dodge&&!P.cutlassActive?.()){const e=t<.24?1:1-(t-.24)/.18;return {tilt:.42*e,lift:-1.15*e,arms:[[.7*e,0,-.5*e,-.4*e],[-1.05*e,0,.1*e,-.1*e]],legs:[-1.25*e,.75*e]}}return null};
// Things let go in the air fall where they must.
A.drop=(o)=>{const m=P.me(),c=P.focus?.casting,f=c?.manual?null:meant(34),t=.18+Math.sqrt(max(1,A.h)/42),q=f?P.focus?.lead(f,1e3,t)||f:P.focus?.point?.()||{x:m.x+sin(yaw)*(o.ahead||6),z:m.z-cos(yaw)*(o.ahead||6)},s=o.side||0;
 drops.push({id:++serial,from:{x:m.x,z:m.z,y:A.y+1.5},to:{x:q.x+cos(yaw)*s,z:q.z+sin(yaw)*s},t:-(o.wait||0),time:t,radius:o.radius||9,damage:o.damage||6})};
P.parts.push({combat:true,tick(dt){
 if(!A.on)A.plunge=null;
 for(const b of drops){const k=min(1,max(0,b.t/b.time));if(b.t>=0&&P.staticFight?.frozen(b.from.x+(b.to.x-b.from.x)*k,b.from.z+(b.to.z-b.from.z)*k))continue;b.t+=dt;if(b.t<b.time||b.done)continue;b.done=1;const p=b.to,y=P.ground(p.x,p.z);P.sound('knockBurst',1);P.shake=max(P.shake,1.1);P.knockImpacts?.push({x:p.x,z:p.z,at:P.time,range:b.radius});if(P.knockImpacts?.length>5)P.knockImpacts.shift();P.scatterLoose?.(p,b.radius);
  vista.stage.burst(p.x,y+1,p.z,36,'#ffb46a',18,9,.7);vista.stage.burst(p.x,y+1,p.z,16,'#6b5a4c',9,8,1.1);
  for(const f of [...P.foes]){const d=hypot(f.x-p.x,f.z-p.z);if(!P.hittable(f)||d>b.radius+(f.size||1)*.6)continue;P.wound(f,b.damage*(f.boss?.7:1),true);if(f.hp>0&&!f.boss){f.state='rest';f.wind=0;f.t=max(f.t||0,1);P.move(f,(f.x-p.x)/(d||1)*7,(f.z-p.z)/(d||1)*7,false)}}}
 for(let i=drops.length-1;i>=0;i--)if(drops[i].done)drops.splice(i,1)
},draw(l,t){
 for(const b of drops){if(b.t<0)continue;const k=min(1,b.t/b.time),y1=P.ground(b.to.x,b.to.z);l.push({id:'air-seed-'+b.id,kind:'seed',x:b.from.x+(b.to.x-b.from.x)*k,z:b.from.z+(b.to.z-b.from.z)*k,y:b.from.y+(y1-b.from.y)*k*k,tint:'#d78c50',tint2:'#fce1a4',size:1.5,rot:t*6},{id:'air-seed-ring-'+b.id,kind:'mark',x:b.to.x,z:b.to.z,size:b.radius,tint:'#f9b27a',fill:k})}
 const p=A.plunge;if(p){const q=alive(p.f)?p.f:p;l.push({id:'air-dive-ring',kind:'mark',x:q.x,z:q.z,size:p.radius||7.5,tint:'#fff0c0',fill:min(1,p.t*2.5)})}
}});
}
