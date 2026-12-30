'use strict';
// 099 · Mother Hollow (V1, the owner's Keep) by the rules of hollow-rules.mjs. First one of the crew isn't real, and you find out who; then she stops pretending.
// So far only on Test Island. Where she comes into the journey is a story, and stories wait for the owner.
{
const P=Play,R=()=>globalThis.pirateHollow,H=P.hollowFight={on:false,met:false};
const HANDS=['sanna','bram','della','sol'],POOL=6.2;
let part='',crew=[],i=null,s=null,he=null,home=null,over=0,told={},shapes=[],mine=false,cap=0,walked=0,last=null,self=null,options={},prints=[],asked={};
const say=(k,x,ms=4200)=>{if(told[k])return;told[k]=1;P.ui.note(x,ms)},hyp=Math.hypot;
const inHall=q=>({x:home.x+Math.max(-34,Math.min(34,q.x-home.x)),z:home.z+Math.max(-28,Math.min(34,q.z-home.z))});
const name=id=>P.crew[id].name.split(' ')[0];
H.start=(x,z)=>{
 const ids=[...new Set([...(P.save.crew||[]).filter(id=>P.crew[id]),...HANDS])].slice(0,4);home={x,z};told={};over=0;shapes=[];prints=[];asked={};s=he=self=null;
 i=R().startImpostor(ids,Math.random());if(!i)return false;part='crew';
 crew=i.ids.map((id,k)=>{const a=(k-1.5)*.62,at={x:x+Math.sin(a)*19,z:z-6-Math.cos(a)*13};return {id,...at,at,rot:0,step:0,t:k*.9,to:null,look:P.mateLook?.(id)||{seed:11+k*7,body:'human'},move:0}});
 H.on=true;P.sound('toll');say('go','Four of your crew came ashore. One of them isn’t who you know. Watch the wet floor, look into the water, ask.',6500);return true};
H.stop=()=>{if(!H.on)return;H.on=false;P.engineFoe?.gone(self);self=s=he=i=null;crew=[];shapes=[];prints=[];P.ui.bar(null)};
H.state=()=>s;H.crew=()=>crew;H.search=()=>i;H.he=()=>he;H.shapes=()=>shapes;
(P.giants||=[]).push(()=>H.on&&part==='fight'&&s&&self&&(s.result===null||s.result==='beaten')?self:null);
// ---- One of them isn't real
function ask(c){
 const false_=c.id===i.falseID,who={name:P.crew[c.id].name,role:P.crew[c.id].role},other=P.crew[i.ids.find(k=>k!==c.id&&P.crew[k].from!==P.crew[c.id].from)||c.id].from;
 P.ui.say(who,[false_&&asked[c.id]?'Captain.':'Captain?'],null,[
  {say:'Where did we meet?',then:()=>{if(!i)return;asked[c.id]=1;const seen=R().inspectCrew(i,c.id,'answer',{answerKnown:true});if(!seen)return;
   P.ui.say(who,[seen.suspicious?'On '+other+', Captain. You remember. On '+other+'.':'On '+P.crew[c.id].from+'. You were there.'],null,[{say:'Yes.'}])}},
  {say:'Come and look into the water.',then:()=>{if(i&&!i.result){c.to='pool';c.wait=5}}},
  {say:'You are not '+name(c.id)+'.',off:i.lock>0,note:i.lock>0?'Nobody listens to you just now.':'',then:()=>accuse(c,who)},
  {say:'Never mind.'}])}
function accuse(c,who){
 if(!i)return;const r=R().accuseCrew(i,c.id);if(!r.accepted)return;
 if(!r.correct){P.sound('no');P.ui.say(who,['Captain. It’s me.'],()=>P.ui.note(name(c.id)+' won’t look at you now. Somewhere in the hall somebody hums.',4200));return}
 P.ui.say(who,['No.','This face was the easiest.'],()=>reveal(c))}
function reveal(c){
 if(!H.on)return;const y=P.ground(c.x,c.z);for(const [h,n] of [[2,16],[6,22],[10,14]])vista.stage.burst(c.x,y+h,c.z,n,'#2a2933',5,6,1.2);
 P.sound('roar');P.shake=1.3;P.ui.flash('#0b0a12',.75);he={x:c.x,z:c.z,rot:Math.atan2(P.me().x-c.x,P.me().z-c.z)};crew=[];prints=[];i=null;part='fight';mine=!H.met;cap=0;
 const stray=P.save.stray?.id,like=last||(P.test?P.pick(['duelist','golem','jelly'].filter(k=>P.foeKinds[k])):null);options={first:mine,lastEnemy:like,captainPower:stray||null,foeIDs:like?[like]:[],powerIDs:stray?[stray]:[]};s=R().startHollowFight(options);
 self=P.engineFoe?.({id:'mother-hollow',kind:'hollow',boss:'Mother Hollow',x:he.x,z:he.z,size:3.2,wounded:()=>hit()})||null;
 say('fight',mine?'You can’t win this one yet. Stay alive until she has seen enough.':'She can only be hurt while her hand is over her face.',5200)}
function people(dt){
 R().tickImpostor(i,dt);const m=P.me();
 for(const c of crew){
  c.t+=dt;c.move=0;let to=null;
  if(c.to==='pool'){const a=Math.atan2(c.at.x-home.x,c.at.z-home.z);to={x:home.x+Math.sin(a)*(POOL+1.6),z:home.z+Math.cos(a)*(POOL+1.6)};if(hyp(to.x-c.x,to.z-c.z)<.6){to=null;c.rot+=P.turn(c.rot,a+Math.PI)*Math.min(1,dt*6);if(!c.looked){c.looked=1;R().inspectCrew(i,c.id,'reflection')}if((c.wait-=dt)<0)c.to=null}}
  // Nobody stands quite still: a few steps to one side and back. The floor is wet, and feet leave prints on it.
  else{const u=(c.t*.13)%1,side=u<.5?1:-1,a=c.at;if(u%.5<.3)to={x:a.x+side*3.4,z:a.z+side*1.2};if(!to&&P.far(c.x,c.z)<13)c.rot+=P.turn(c.rot,Math.atan2(m.x-c.x,m.z-c.z))*Math.min(1,dt*4)}
  if(to){const dx=to.x-c.x,dz=to.z-c.z,d=hyp(dx,dz);if(d>.3){const v=Math.min(d,dt*5.2);c.x+=dx/d*v;c.z+=dz/d*v;c.move=.7;c.rot+=P.turn(c.rot,Math.atan2(dx,dz))*Math.min(1,dt*7);c.step+=v;
   if(c.step>1.5){c.step=0;c.foot=!c.foot;if(c.id!==i.falseID){const q=c.foot?.42:-.42;prints.push({n:++walked,x:c.x+Math.cos(c.rot)*q,z:c.z-Math.sin(c.rot)*q,rot:c.rot,t:7});if(prints.length>44)prints.shift()}}}}
 }
 prints=prints.filter(p=>(p.t-=dt)>0);
 P.ui.bar('One of them isn’t real',1-i.time/R().HOLLOW.impostorSeconds);
 if(i.time>60)say('late','She is getting tired of standing still.');
 if(i.result==='vanished'){const c=crew.find(c=>c.id===i.falseID);crew=crew.filter(q=>q!==c);vista.stage.burst(c.x,P.ground(c.x,c.z)+3,c.z,18,'#2a2933',4,5,1);P.sound('fall');P.ui.bar(null);P.ui.note('There are three. Nobody saw the fourth one leave.',5200);over=5;return}
 const c=crew.filter(c=>P.far(c.x,c.z)<6.4).sort((a,b)=>P.far(a.x,a.z)-P.far(b.x,b.z))[0];if(c&&(!P.near||P.near.d>-1))P.near={label:'Talk to '+name(c.id),d:-1,fn:()=>{if(i)ask(c)}}
}
// ---- She stops pretending. What she copies decides the shape of her blow; the marks are exactly where it lands.
const CALLS=['“Captain? Wait for me.”','“It’s only me. Put the sword down.”','“You left me there.”','“Why won’t you look at me?”'];
const family=c=>c.type==='stray'?'echo':c.type==='body'?'reach':({shoot:'volley',slam:'slam',burst:'slam'})[P.foeKinds?.[c.id]?.ai]||'dash';
function aim(kind){
 const m=P.me(),a=he.rot,on=(d,r,q=0)=>({x:he.x+Math.sin(a+q)*d,z:he.z+Math.cos(a+q)*d,r});
 if(kind==='reach')return [on(4.5,3.4),on(9.5,3.6),on(14.5,3.8)];
 if(kind==='dash')return [5,10,15,20,25].map(d=>on(d,3.3));
 if(kind==='slam')return [{x:he.x,z:he.z,r:12.5}];
 if(kind==='volley')return [[0,0],[8.4,0],[-8.4,0],[0,8.4],[0,-8.4]].map(([x,z])=>({x:m.x+x,z:m.z+z,r:3.8}));
 return [0,1,2,3,4,5].map(n=>({x:m.x+Math.sin(n*1.047+a)*7.6*(n%2?1:.2),z:m.z+Math.cos(n*1.047+a)*7.6*(n%2?1:.2),r:4.1}))}
const tint=c=>c?.type==='stray'?P.strayKinds[c.id]?.tint||'#c9bfff':'#8f94a6';
function blow(c){
 const kind=family(c),m=P.me(),up=typeof jumpHeight==='function'?jumpHeight():0;for(const q of shapes)vista.stage.burst(q.x,P.ground(q.x,q.z)+.8,q.z,shapes.length>3?9:14,tint(c),6,kind==='reach'?4:8,.8);
 P.shake=Math.max(P.shake,kind==='slam'?1.3:.7);P.sound(kind==='slam'?'breaker':'swing');
 if(up<1.6&&shapes.some(q=>hyp(q.x-m.x,q.z-m.z)<q.r))P.hurt(1,'Long cold fingers.',mine?{spare:1}:{});
 if(kind==='dash'){const q=inHall(shapes[3]);he.x=q.x;he.z=q.z}shapes=[]}
function fight(dt){
 const q=R(),m=P.me(),was=s.state;
 for(const e of q.tickHollowFight(s,dt,options)){
  if(e.type==='copy'){cap=0;const f=family(e.copy);P.sound('warn');if(e.copy.type==='stray')say('own','That is your own power.');else if(f!=='reach')say('like','She moves like the last one you fought.');}
  else if(e.type==='attack')blow(e.copy);
  else if(e.type==='swap'){cap=0;P.sound('toll');P.ui.note(CALLS[s.face%CALLS.length],2300)}
  else if(e.type==='survived'){H.met=true;over=5.4;shapes=[];P.engineFoe?.gone(self);P.ui.bar(null);P.sound('strand');P.ui.note('She has seen enough of your face. She goes.',5200);return}
 }
 if(!s||s.result)return;const c=q.hollowCue(s),to=Math.atan2(m.x-he.x,m.z-he.z),d=hyp(m.x-he.x,m.z-he.z);
 if(s.state==='wind'){if(was!=='wind'||c.phase<(mine?.42:.6)){he.rot+=P.turn(he.rot,to)*(1-Math.exp(-dt*9));shapes=aim(family(s.copy||{type:'body'}))}}
 else{shapes=[];he.rot+=P.turn(he.rot,to)*(1-Math.exp(-dt*4));
  // She glides after you, and faster when you can't see her.
  if(s.state!=='swap'&&d>9){const away=Math.abs(P.turn(yaw,Math.atan2(he.x-m.x,-(he.z-m.z))))>.85,v=Math.min(d-9,dt*(away?21:12)),p=inHall({x:he.x+Math.sin(to)*v,z:he.z+Math.cos(to)*v});he.x=p.x;he.z=p.z}}
 if(self){Object.assign(self,{x:he.x,z:he.z,rot:he.rot,wind:s.state==='wind'?Math.max(.01,c.phase):0,state:s.state==='wind'?'wind':'rest'});P.engineFoe.keep(self)}
 P.ui.bar(mine?'Mother Hollow · stay alive':c.vulnerable?'Mother Hollow · now':'Mother Hollow',mine?1-s.time/q.HOLLOW.surviveSeconds:s.hp/q.HOLLOW.maxHP)
}
function hit(){
 if(!H.on||part!=='fight'||over>0||!s||s.result||cap>=2)return false;
 const r=R().strikeHollow(s,3);if(!r.hit){say('mask','It only cuts the face she wears. Wait until her hand covers it.');P.sound('miss');return false}
 cap++;P.sound('hit');P.shake=.6;vista.stage.burst(he.x,P.ground(he.x,he.z)+9,he.z,20,'#d9d2c6',6,5,.8);
 if(r.result==='beaten'){over=5;shapes=[];H.met=true;self.hp=0;P.sound('win');P.ui.bar(null);P.ui.note('The faces fall one by one. Under the last one there is nobody.',5200)}return true}
P.parts.push({combat:true,tick(dt){
 if(!H.on){for(const f of P.foes)if(!f.engine&&f.hp>0&&P.far(f.x,f.z)<30)last=f.kind;return}
 if(P.falling||P.cave||P.ship?.aboard||P.far(home.x,home.z)>130){H.stop();return}
 if(P.busy())return;if(over>0){over-=dt;if(over<=0)H.stop();return}
 if(part==='crew')people(dt);else fight(dt)
},struck(m,face){
 if(!H.on||part!=='fight'||!he)return;const d=hyp(he.x-m.x,he.z-m.z);if(d>12||d>4&&Math.abs(P.turn(face,Math.atan2(he.x-m.x,he.z-m.z)))>1.35)return;
 if(self)P.wound(self,1,false,false,'sword');else hit()
},draw(l,t){
 if(!H.on||P.cave)return;
 if(part==='crew'){
  l.push({id:'hollow-pool',kind:'hollowpool',x:home.x,z:home.z,size:POOL,rot:0});
  for(const c of crew){l.push({id:'hollow-crew'+c.id,kind:'person',x:c.x,z:c.z,rot:c.rot,size:1,look:c.look,move:c.move,talk:P.speaker===P.crew[c.id].name});
   // The water shows everybody who has a face of their own.
   if(i&&c.id!==i.falseID){const a=Math.atan2(c.x-home.x,c.z-home.z),d=hyp(c.x-home.x,c.z-home.z);if(d<POOL+3)l.push({id:'hollow-mirror'+c.id,kind:'hollowmirror',x:home.x+Math.sin(a)*(POOL-.7),z:home.z+Math.cos(a)*(POOL-.7),rot:a+Math.PI,size:1,look:c.look})}}
  for(const p of prints)l.push({id:'hollow-print'+p.n%44,kind:'hollowprint',x:p.x,z:p.z,rot:p.rot,size:Math.min(1,p.t/2)});return}
 if(!s||!he)return;const c=R().hollowCue(s),gone=over>0?Math.max(0,Math.min(1,(over-1.4)/2.4)):1;
 l.push({id:'mother-hollow-body',kind:'hollow',x:he.x,z:he.z,rot:he.rot,size:1,cue:over>0?{kind:'look',phase:.5}:{kind:c.kind==='look'&&s.phaseTime<.9?'walk':c.kind,phase:c.phase},whole:gone});
 if(!over&&(P.senses?.(2)??true))shapes.forEach((q,n)=>l.push({id:'hollow-aim'+n,kind:'mark',x:q.x,z:q.z,size:q.r,fill:c.phase}))
}});
}
