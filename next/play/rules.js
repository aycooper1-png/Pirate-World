'use strict';
// One strange thing that is true on this island and nowhere else.
// rule:{say, light, heavy, flip, speed, hour, tone, dark, fog, hush, dread, ice, grow, bounce, wind:{x,z|spin,every,force},
//  meter:{name, up:'run|still|away|open|near|high|low|dark|loud', rate, fall, hurt, foe, say}, haven:{prop,tint,gap},
//  pulse:{name, every, warn, len, safe:'still|move|jump|haven|high|near', hurt, push, foe, sound, say, cue}, echo:{after}, roam:{foe,n,every}}
{
const P=Play;let r=null,isle='',m=0,pulse,gust=null,trail=[],havens=[],hx=1e9,hz=0,roamT=8,vx=0,vz=0,told={},say1=0;
P.setRule=(rule,name)=>{
 r=P.rule=rule||null;isle=name;m=0;pulse=r?.pulse?{t:-(r.pulse.every||14)*.7}:null;gust=null;trail=[];havens=[];hx=1e9;roamT=9;vx=vz=0;
 P.ruleSpeed=r?.speed??1;P.hush=r?.hush?1:0;P.ui.meter(null);
 const c=P.cave;P.ui.tone(r?.tone||'',r?.dark?(P.worn('lantern')?r.dark*.35:r.dark):0)
};
const nearHaven=(d=13)=>havens.some(h=>P.far(h.x,h.z)<d);
P.haven=nearHaven;P.ruleState=()=>({m,pulse,havens});
function spread(b){
 // The same shelters stand in the same places every time.
 const a=P.me(),gap=r.haven.gap||62;if(Math.hypot(a.x-hx,a.z-hz)<gap*.5)return;hx=a.x;hz=a.z;havens=[];
 const i0=Math.floor((a.x-b.x)/gap),j0=Math.floor((a.z-b.y)/gap);
 for(let i=i0-3;i<=i0+3;i++)for(let j=j0-3;j<=j0+3;j++){
  const s=P.seed(b.id+':'+i+','+j),x=b.x+(i+.2+.6*s())*gap,z=b.y+(j+.2+.6*s())*gap;
  if(islandAt(x,z)===b&&(vista.free?.(x,z)??true))havens.push({x,z,id:'h'+i+','+j})
 }
}
const test=(k,b)=>{
 const a=P.me(),h=jumpHeight();
 switch(k){
  case 'run':return walking&&P.effort>.72&&!P.softly;case 'move':return walking;case 'still':return !walking;case 'jump':return h>1;
  case 'away':return !nearHaven();case 'haven':return nearHaven();
  case 'open':return !b.sites.some(s=>Math.hypot(a.x-b.x-s.x,a.z-b.y-s.z)<70);case 'near':return b.sites.some(s=>Math.hypot(a.x-b.x-s.x,a.z-b.y-s.z)<70);
  case 'high':return P.ground(a.x,a.z)>(r.level||38);case 'low':return P.ground(a.x,a.z)<(r.level||18);
  case 'loud':return walking&&P.effort>.72&&!P.softly||P.swing>0;case 'dark':return !nearHaven(16);case 'always':return true
 }return false
};
P.parts.push({tick(dt){
 const b=P.land();P.lastPace=P.pace(!!b,1);
 if(!r||!b||P.cave)return;
 if(r.haven)spread(b);
 // The wind holds its breath while a scene asks you to stand still.
 const quiet=P.tale.current?.step?.takesWind?.()||(['still','watch','listen','repeat','turn'].includes(P.tale.current?.def?.do)&&P.goal?.x!=null&&P.far(P.goal.x,P.goal.z)<14);
 if(r.wind&&quiet)gust=null;
 else if(r.wind){
  const w=r.wind;
  if(!gust){gust={t:-(w.every||7)*(.5+Math.random()*.6),a:w.dir??Math.random()*7}}
  gust.t+=dt;if(gust.t>-1&&!gust.told){gust.told=1;P.sound('wind')}
  if(gust.t>0){const k=(w.force||30)*Math.sin(Math.min(1,gust.t/1.8)*Math.PI)*(P.worn('anchor')?0:P.worn('gull')?1.7:1)*(jumpHeight()>0?1.8:1);P.shove(Math.sin(gust.a)*k*dt,Math.cos(gust.a)*k*dt);
   const a=P.me();if(Math.random()<dt*26){const u=Math.random()*40-20;vista.stage.burst(a.x+u,P.ground(a.x,a.z)+2+Math.random()*7,a.z+Math.random()*40-20,1,w.color||'#ffffff',1,1,.5)}
   if(gust.t>1.8)gust=null}
 }
 if(r.ice){const s=43*(P.lastPace||1);const tx=walking?Math.cos(dir)*s:0,tz=walking?Math.sin(dir)*s:0,k=1-Math.exp(-dt*1.3);vx+=(tx-vx)*k;vz+=(tz-vz)*k;P.shove(vx*dt*.75,vz*dt*.75)}
 if(r.meter){
  const q=r.meter,rest=['still','watch','listen','repeat','turn'].includes(P.tale.current?.def?.do)&&P.goal?.x!=null&&P.far(P.goal.x,P.goal.z)<30,on=!rest&&test(q.up,b)&&!(q.up==='away'&&P.worn('tide')&&P.ground(P.me().x,P.me().z)<14);
  m=Math.max(0,Math.min(1.02,m+dt*(on?(P.has('veya')?.75:1)/(q.rate||12):-1/(q.fall||4))));P.ui.meter(m>.04?q.name:null,m);
  if(m>.55&&!told[isle]){told[isle]=1;if(q.warn)P.ui.note(q.warn+(['run','loud'].includes(q.up)&&!P.save.shown.soft?' (Push the stick only a little.)':''));if(['run','loud'].includes(q.up))P.save.shown.soft=1}
  if(m>=1){m=q.foe?.0:.55;if(q.hurt)P.hurt(q.hurt,q.say||'It wore you down.',{air:1});if(q.foe){const a=P.me(),u=Math.random()*7;P.spawn(q.foe,a.x+30*Math.sin(u),a.z+30*Math.cos(u),{group:'rule'});if(q.warn)P.ui.note(q.warn)}}
 }
 if(pulse){
  const q=r.pulse,w=q.warn||2.6,l=q.len||1.4;pulse.t+=dt;
  if(pulse.t>-w&&!pulse.w){pulse.w=1;P.sound(q.sound||'bell');if(q.cue)P.ui.note(q.cue,1500)}
  if(pulse.t>0){
   // A jump dodges the impact. Landing during the lingering effect is safe.
   if(q.safe==='jump'&&!pulse.go&&test('jump',b))pulse.dodged=true;
   if(!pulse.dodged&&!pulse.hit&&!test(q.safe,b)){pulse.hit=1;
    if(q.push){const a=Math.random()*7;P.push.x+=Math.sin(a)*q.push;P.push.z+=Math.cos(a)*q.push}
    if(q.hurt)P.hurt(q.hurt,q.say||'You were caught in the open.',{air:q.safe!=='jump'});
    if(q.foe){const a=P.me(),u=Math.random()*7;P.spawn(q.foe,a.x+26*Math.sin(u),a.z+26*Math.cos(u),{group:'rule'})}}
   if(!pulse.go){pulse.go=1;P.ui.flash(q.flash||'#ffffff',.35);P.shake=Math.max(P.shake,q.shake??.7);if(q.boom)P.sound(q.boom)}
   if(pulse.t>l)pulse={t:-(q.every||14)*(.8+Math.random()*.4)}}
 }
 if(r.echo){
  const a=P.me();trail.push([P.time,a.x,a.z,Math.PI/2-dir,walking]);const old=P.time-(r.echo.after||5);while(trail.length>1&&trail[0][0]<old)trail.shift();
  if(walking&&P.time-trail[0][0]>(r.echo.after||5)-.3&&P.far(trail[0][1],trail[0][2])<3.4)P.hurt(r.echo.hurt||1,'Your own steps caught up with you.')
 }
 if(r.roam){roamT-=dt;if(roamT<0&&P.foes.length<(r.roam.n||2)&&!P.tale?.calm&&!quiet){roamT=r.roam.every||22;const a=P.me(),u=yaw+(Math.random()-.5)*2;const x=a.x+Math.sin(u)*52,z=a.z-Math.cos(u)*52;if(islandAt(x,z)===b)P.spawn(r.roam.foe,x,z,{group:'rule'})}}
},draw(list,t){
 if(!r||P.cave)return;
 if(r.haven)for(const h of havens)if(P.far(h.x,h.z)<190)list.push({id:h.id,kind:r.haven.prop||'fire',x:h.x,z:h.z,tint:r.haven.tint,tint2:r.haven.tint2,size:r.haven.size||1});
 if(r.echo&&trail.length>10)list.push({id:'echo',kind:'person',x:trail[0][1],z:trail[0][2],rot:trail[0][3],move:trail[0][4]?1:0,look:{seed:7,coat:'#12101f',hair:'#000000',style:1}});
 if(pulse&&pulse.t>-(r.pulse.warn||2.6)&&pulse.t<0){const a=P.me();list.push({id:'pulse',kind:'mark',x:a.x,z:a.z,size:5,fill:1+pulse.t/(r.pulse.warn||2.6),tint:r.pulse.tint||'#fff2a0'})}
}});
// Light and mist of the island's own rule, laid over its weather.
P.weatherLook=(w,t)=>{
 if(!P.land()){if(P.sea?.look)P.sea.look(w,t);return}
 // However black the night, you can see where you put your feet.
 if(w.light.intensity<1.1){w.ambient.intensity=Math.max(w.ambient.intensity,.72);w.lantern.intensity=Math.max(w.lantern.intensity,44)}
 if(!r)return;
 if(r.fog)w.fog.density+=r.fog*(P.worn('lantern')?.4:1);
 if(r.fogColor)w.fog.color.set(r.fogColor);
 if(r.dread&&!r.dark||r.hour==='night'||r.hour==='dusk'){w.lantern.intensity=Math.max(w.lantern.intensity,58);w.ambient.intensity=Math.max(w.ambient.intensity,.95)}
 if(r.dark){w.light.intensity*=1-.7*r.dark;w.ambient.intensity*=1-.5*r.dark;w.lantern.intensity=Math.max(w.lantern.intensity,60*r.dark*(P.worn('lantern')?2:1))}
};
}
