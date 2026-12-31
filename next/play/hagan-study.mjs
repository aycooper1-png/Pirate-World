// Original approved Hagan Spitt pure encounter contract. The arena owns in-world actions.
export const SHEET=Object.freeze({name:'Hagan Spitt',role:'grill cook',spirit:'Warrior 4',skewers:6,health:42,weakness:['water','cold'],voice:['Come eat before your plate gets cold.','Kitchen hands, back behind me!','I will not have you waste good food or good lives.'],draftable:'paper only; loyalty, Crave defeated, every kitchen hand kept safe'});
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export function create(){return {serial:0,hp:SHEET.health,heat:0,phase:'idle',clock:0,stored:6,hotspots:[],attack:null,disarmedUntil:0,tired:0,hitIDs:new Set()}}
export function temperature(s){return s.heat>=90?'white':s.heat>=65?'orange':s.heat>=25?'red':'cold'}
export function normalHit(s,damage,spirit=false){if(s.hp<=0)return 0;const n=clamp(Number.isFinite(damage)?damage:0,0,s.hp);s.hp-=n;return n} // normal attacks hit; no flame-body immunity
export function heatContact(s,amount=14){if(s.hp<=0||s.tired>0||s.phase==='vent')return false;s.heat=clamp(s.heat+amount,0,100);if(s.heat===100)vent(s,true);return true}
export function cool(s,kind){if(!SHEET.weakness.includes(kind))return false;s.heat=Math.max(0,s.heat-(kind==='water'?42:30));if(s.phase==='vent'&&s.heat<65){s.attack=null;s.tired=Math.max(s.tired,1.4);s.phase='tired'}return true}
export function tap(s,x,z){if(s.hp<=0||s.phase!=='idle'||s.tired>0||s.stored===0||!Number.isFinite(x)||!Number.isFinite(z))return false;s.phase='throw';s.attack={age:0,windup:.48,x,z,heat:Math.min(100,s.heat+22)};return true}
export function vent(s,forced=false){if(s.hp<=0||s.phase==='vent'||s.tired>0||(!forced&&s.heat<65))return false;s.phase='vent';s.attack={age:0,windup:.72,heat:s.heat,once:false};return true}
export function step(s,dt,target={distance:99,metal:false}){const events=[];dt=clamp(Number.isFinite(dt)?dt:0,0,.1);s.clock+=dt;if(s.hp<=0){s.attack=null;s.phase='fallen';return events}for(const p of s.hotspots)p.life-=dt;s.hotspots=s.hotspots.filter(p=>p.life>0);s.tired=Math.max(0,s.tired-dt);if(s.phase==='tired'&&s.tired===0){s.phase='idle';s.stored=SHEET.skewers}if(s.phase==='idle')s.heat=Math.max(0,s.heat-dt*2.6);
 const a=s.attack;if(!a)return events;a.age+=dt;if(a.age<a.windup)return events;
 if(s.phase==='throw'){s.stored--;s.heat=a.heat;events.push({kind:'skewer',id:++s.serial,x:a.x,z:a.z,damage:3,heat:a.heat});s.attack=null;s.phase='idle';if(s.heat>=100)vent(s,true)}
 else if(s.phase==='vent'&&!a.once){a.once=true;const radius=10+a.heat*.05;if(target.distance<=radius){events.push({kind:'heat-pulse',damage:4,radius});if(target.metal){s.disarmedUntil=s.clock+3.2;events.push({kind:'metal-too-hot',seconds:3.2})}}s.heat=0;s.attack=null;s.tired=3.1;s.phase='tired'}return events}
export const hotAt=(s,x,z)=>s.hotspots.some(p=>Math.hypot(x-p.x,z-p.z)<p.r);

// A throw commits to its marked endpoint. Travel is finite; no damage or hot
// floor is created at the point of release. Ground entry is a separate event.
export function launch(e,x,z,y=4){return {...e,fromX:x,fromZ:z,fromY:y,age:0,duration:clamp(Math.hypot(e.x-x,e.z-z)/38,.23,.94),landed:false}}
export function flying(p){const u=clamp(p.age/p.duration,0,1);return {x:p.fromX+(p.x-p.fromX)*u,z:p.fromZ+(p.z-p.fromZ)*u,lift:p.fromY*(1-u)+Math.sin(Math.PI*u)*3.8,angle:Math.PI/2+(u-.55)*.85}}
export function advance(p,dt){if(p.landed)return false;p.age=Math.min(p.duration,p.age+clamp(Number.isFinite(dt)?dt:0,0,.1));if(p.age>=p.duration){p.landed=true;return true}return false}
export function impact(s,p){if(!p.landed||s.hotspots.some(q=>q.id===p.id))return false;s.hotspots.push({id:p.id,x:p.x,z:p.z,r:4.5,life:5.5});return true}
