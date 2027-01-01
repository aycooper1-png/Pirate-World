// Actual voyage step, pace and motion request source executed with deterministic
// terrain/contact fixtures. No renderer or device claims.
const fs=require('fs'),path=require('path'),assert=require('assert/strict');
const root=__dirname,baseline=process.env.BASELINE;
const read=(r,f)=>fs.readFileSync(path.join(r,f),'utf8');
function make(r){
 const s=read(r,'voyage.js'),c=read(r,'play/core.js');
 const phase=s.slice(s.indexOf('const airtime='),s.indexOf('function jumpHeight()'));
 const drive=s.includes('function groundDriveStep(')?s.slice(s.indexOf('function groundDriveStep('),s.indexOf('function step(dt,time)')):'';
 const step=s.slice(s.indexOf('function step(dt,time)'),s.indexOf('function stroke('));
 const pace=c.slice(c.indexOf('P.pace='),c.indexOf('P.steer='));
 return new Function('let player={x:0,y:0},foot={},groundDrive=null,groundSpeed=0,walking=false,dirty=false,held=new Set(),atlas=false,book={open:false},visit=false,dx=0,dy=0,jumpTime=0,peekX=0,peekY=0,hold=10,drag=true,eyes=false,pointer=1,heading=0,priorInput=null,flatBearing=1,touched=true,saveAt=0,dir=0,yaw=0,gait=0;const PI=Math.PI,clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),angleDelta=x=>Math.atan2(Math.sin(x),Math.cos(x)),down=()=>0,$=()=>({}),save=()=>{},helmActive=()=>false,travelFactor=()=>1,seaPosition=(x,y)=>({x,y}),stride=(distance,dt)=>groundSpeed=distance/dt;let block=()=>false,landAt=()=>foot,form=()=>true;const islandAt=(x,y)=>landAt(x,y),vista={blocked:(x,y)=>block(x,y),stage:{burst(){}}};const Play={time:0,on:true,roam:false,calm:0,busy:()=>false,land:()=>landAt(player.x,player.y),footAt:(x,y)=>landAt(x,y),strayFootClear:(x,y)=>form(x,y),far:()=>1000,canJump:()=>!Play.busy(),jumpScale:()=>1,sound(){},steer:v=>v,moveFeet:(x,y)=>Object.assign(player,{x,y}),wade:()=>false,ship:{sync(){},edge(){},stepOn(){return false}}};const P=Play;'+pace+phase+drive+step+';return {P,player,go(x,z,dt){dx=x;dy=z;Play.time+=dt;step(dt,Play.time*1000);return {x:player.x,z:player.y,speed:groundSpeed,jump:jumpTime}},jump,air:()=>jumpTime,buffer:()=>bufferedMotion,block:f=>block=f,shore:f=>landAt=(x,y)=>f(x,y)?foot:null,form:f=>form=f,pose:(x,z)=>Object.assign(player,{x,y:z}),setAir:t=>jumpTime=t,pace:(len,dt)=>P.pace(true,len,dt)}')();
}
let n=0;const check=(v,m)=>{assert(v,m);n++};
const close=(a,b,e=1e-6)=>Math.abs(a-b)<e;
const old=baseline?make(baseline):null,fresh=make(root);
const first=[old?old.go(1,0,.05).speed:48.16,fresh.go(1,0,.05).speed];
check(first[1]<first[0]*.65,'planted first movement');check(first[1]>first[0]*.4,'responsive first movement');
for(let i=0;i<30;i++)fresh.go(1,0,.02);
const settled=fresh.go(1,0,.02);check(settled.speed>47,'full pace restored');
const rev=fresh.go(-1,0,.05);check(rev.x<settled.x&&rev.speed<settled.speed*.65,'immediate reverse without slide');
const stop=fresh.go(0,0,.05);for(let i=0;i<10;i++){const q=fresh.go(0,0,.05);check(q.x===stop.x&&q.z===stop.z,'no release drift')}
for(const dt of [.05,.025,.01,.005]){const v=make(root);let q;for(let t=0;t<.5-1e-8;t+=dt)q=v.go(1,0,dt);const ref=43*1.12*(.5-.58*.13*(1-Math.exp(-.5/.13)));check(close(q.x,ref,1e-5),'frame independent acceleration')}
for(const mode of ['wall','shore','form'])for(const sign of [-1,1]){
 const a=make(root),b=baseline?make(baseline):null;const obstacle=(x,z)=>x*sign>.75&&x*sign<1.35;
 for(const t of [a,b].filter(Boolean)){if(mode==='wall')t.block(obstacle);if(mode==='shore')t.shore((x,z)=>!obstacle(x,z));if(mode==='form')t.form((x,z)=>!obstacle(x,z))}
 const q=a.go(sign,0,.05);check(q.x*sign<=.75,'no swept '+mode+' bypass');if(b)check(b.go(sign,0,.05).x*sign>1.35,'baseline reproduces endpoint tunneling'); 
}
for(let i=0;i<=100;i++){const m=make(root);m.P.calm=10;const p=m.pace(i/100,0)*(i/100);const q=m.pace((i+1)/100,0)*Math.min(1,(i+1)/100);if(i<100)check(q>=p-1e-6,'continuous monotonic thumb at calm approach')}
for(const dt of [.05,.033,.016,.005]){
 const m=make(root);m.setAir(.17);m.jump();check(!!m.buffer(),'late jump buffered');for(let t=0;t<.28;t+=dt)m.go(0,0,dt);check(m.air()>.45,'landing request fires once');
 check(!m.buffer(),'one consumed request');for(let t=0;t<1;t+=dt)m.go(0,0,dt);check(m.air()===0,'no auto repeat');
 const early=make(root);early.setAir(.3);early.jump();check(!early.buffer(),'early press ignored');
 const busy=make(root);busy.P.on=false;busy.P.roam=true;busy.P.busy=()=>true;busy.jump();check(!busy.air(),'roam dialogue no jump');
 const guard=make(root);guard.P.cutlassGuard=()=>true;guard.jump();check(!guard.air(),'guard no jump');
}
console.log(JSON.stringify({first,settled:settled.speed,reverse:rev.speed,stopDrift:0,checks:n}));console.log(n+' actual step/pace/request checks PASS');
