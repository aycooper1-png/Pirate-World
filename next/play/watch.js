'use strict';
// 060 · The watch of a base: guards who walk their round and really look, a whistle, an alarm, doors that open by rank, a strongbox.
// A base is one entry in P.watches: {id, name, on(), at() -> {x,z}, inside(u,v), posts, doors, gates, box, out(u,v), done()}; u,v are metres from at().
// Guards are ordinary opponents who "sleep" until they notice you, so every blade and every power works on them.
{
const P=Play,sin=Math.sin,cos=Math.cos,W=P.watch={cur:null,sound:0,view:0},list=P.watches=P.watches||[];
let w=null;
const spot=(u,v)=>({x:w.o.x+u,z:w.o.z+v}),me=()=>P.me();
const rank=()=>P.save.side==='marine'&&P.save.assize!=='break'?(P.save.rank||0):-1;
// Friends of the house may go where their rank allows. Everybody else is an intruder as soon as he is inside.
const welcome=(u,v)=>rank()>=0&&!(w.s.doors||[]).some(d=>d.room?.(u,v)&&rank()<d.rank);
const soft=()=>walking&&P.effort<.62,loud=()=>P.swing>0||!!P.cutlassActive?.()||P.strayBusy?.();
const look=(seed,r)=>({seed,marine:true,marineRank:r,coat:'#e5e9e1',hair:['#4a3b33','#292a36','#7a5b3a','#b7a68a'][seed%4],style:seed%15,body:'human'});
function guard(p,i){
 const q=spot(...p.path[0]),f=P.spawn(p.kind||'cutter',q.x,q.z,{group:'watch',stay:1,asleep:1,wake:.001,name:p.name||'The watch',look:look(300+i*7,p.rank||0),hp:p.hp||4+2*(p.rank||0)});
 if(!f)return null;f.x=q.x;f.z=q.z;Object.assign(f,{post:p,leg:0,wait:0,see:0,born:9});return f
}
function open(s){w={s,o:s.at(),t:0,guards:[],down:[],alarm:0,whistle:0,calm:0,waves:0,next:0,doors:{},took:false,out:false};W.cur=w;s.posts.forEach((p,i)=>{const f=guard(p,i);if(f)w.guards.push(f)})}
// Out of the walls with the box in your arms counts, also when they are still after you.
function paid(){if(w&&w.took&&!w.out){w.out=true;P.sound('win');w.s.done?.(w)}}
// Beaten: the box goes back before the fade, while nothing else is counted.
const fall=P.fall;P.fall=why=>{if(w){w.took=false;w.out=true;close()}return fall(why)};
function close(){if(!w)return;P.foes=P.foes.filter(f=>f.group!=='watch');P.ui.bar(null);w=W.cur=null}
W.close=close;W.restart=()=>{if(w){const s=w.s;close();open(s)}};
// ---- What a guard sees: a cone, shorter at night, stopped by walls. What he hears: running and fighting, also behind him.
const night=()=>P.hour==='night'||P.hour==='dusk'?.62:1;
W.range=f=>(f.post.range||27)*night()*(w.alarm>0?1.35:1);
// A low bar or a grating stops feet, not eyes (d.see).
// The guards open their own bar for themselves.
let eyes=false;W.own=(f,fn)=>{if(f.group!=='watch')return fn();const was=eyes;eyes=true;try{return fn()}finally{eyes=was}};const sight=(...a)=>{eyes=true;try{return seen(...a)}finally{eyes=false}};
const seen=(f,x,z,y=P.ground(x,z))=>{const dx=x-f.x,dz=z-f.z,d=Math.hypot(dx,dz),R=W.range(f);if(d>R||Math.abs(y-P.ground(f.x,f.z))>18)return 0;const a=Math.abs(P.turn(f.rot,Math.atan2(dx,dz)));if(a>(f.post.arc||.62)&&d>3.2)return 0;
 const n=Math.ceil(d/1.4);for(let i=1;i<n;i++)if(vista.solid(f.x+dx*i/n,f.z+dz*i/n,.2,2))return 0;return 1-.72*d/R};
function notice(f,dt){
 const m=me(),d=P.far(f.x,f.z),u=m.x-w.o.x,v=m.z-w.o.z;
 const height=P.air?.on?P.air.y:P.walkHeight(m.x,m.z);
 let up=0;if(w.s.inside(u,v)&&!welcome(u,v)&&!(P.air?.on&&P.air.h>16)&&P.save.hp>0){
  up=sight(f,m.x,m.z,height)*(soft()?1.25:2.1);
  const ears=loud()?19:walking&&!soft()?9.5:0;if(d<ears&&Math.abs(height-P.ground(f.x,f.z))<10)up=Math.max(up,.55*(1-d/ears)+.25);}
 // A comrade on the ground says as much as you do.
 for(const q of w.down)if(!q.found&&sight(f,q.x,q.z)>0){q.found=1;f.find=q;f.kneel=0;f.see=Math.max(f.see,.5);f.turnTo=Math.atan2(q.x-f.x,q.z-f.z);P.sound('warn');P.ui.note('“Man down! Who’s there?”',1800)}
 const was=f.see;f.see=Math.max(0,Math.min(1,f.see+(up?up*dt:-dt*.22)));
 if(up){f.turnTo=Math.atan2(m.x-f.x,m.z-f.z);if(was<.35&&f.see>=.35){P.sound('tap');if(!P.save.shown.watch){P.save.shown.watch=1;P.ui.note('He heard something. Get out of the light on the ground, or walk softly: push the stick only half way.',5200)}}}
 if(f.see>=1)alert(f)
}
function alert(f,quiet){
 if(!f.asleep)return;f.asleep=0;f.find=null;f.see=1;f.state='come';f.t=.7;if(quiet)return;
 P.sound('warn');if(!w.alarm&&!w.whistle){w.whistle=5.5;w.piper=f;P.ui.note('“Halt!” He reaches for his whistle. Be quicker!',2400)}
}
function patrol(f,dt){
 const p=f.post.path,m=f.see>.3;f.move=0;
 if(f.find&&!m||f.find&&f.see<.62){// goes to his comrade, looks at him, and then calls the watch
  const q=f.find,x=q.x-f.x,z=q.z-f.z,d=Math.hypot(x,z)||1;if(q.gone){f.find=null;return}
  f.rot+=P.turn(f.rot,Math.atan2(x,z))*Math.min(1,dt*5);if(d>2.4){P.move(f,x/d*dt*10,z/d*dt*10);f.move=.7;f.far=(f.far||0)+dt;if(f.far<6)return}
  f.kneel+=dt;if(f.kneel>1.5){f.find=null;q.t=Math.min(q.t,3);alert(f)}return
 }
 if(m&&f.turnTo!=null){f.rot+=P.turn(f.rot,f.turnTo)*Math.min(1,dt*3.2);if(f.see<.62)return;// far gone: comes to look
  const x=sin(f.turnTo),z=cos(f.turnTo);P.move(f,x*dt*9,z*dt*9);f.move=.5;return}
 f.turnTo=null;
 if(p.length<2){f.rot=(f.post.rot||0)+Math.sin(w.t*.55+f.x)*.85;return}
 if(f.wait>0){f.wait-=dt;f.rot+=Math.sin(w.t*1.7+f.z)*dt*.75;return}
 const q=spot(...p[(f.leg+1)%p.length]),dx=q.x-f.x,dz=q.z-f.z,d=Math.hypot(dx,dz);
 if(d<.7){f.leg=(f.leg+1)%p.length;f.wait=f.post.stop??1.6;return}
 const v=Math.min(d,dt*(f.post.speed||8.5));f.rot+=P.turn(f.rot,Math.atan2(dx,dz))*Math.min(1,dt*5);f.x+=dx/d*v;f.z+=dz/d*v;f.move=.6
}
// ---- Out cold, not dead. After a while he sits up again.
function fell(f){P.foes=P.foes.filter(o=>o!==f);w.guards=w.guards.filter(o=>o!==f);w.down.push({x:f.x,z:f.z,rot:f.rot,look:f.look,post:f.post,t:55,key:f.post.key});P.sound('hit');vista.stage.burst(f.x,P.ground(f.x,f.z)+2,f.z,12,'#e5e9e1',5,4,.5);
 if(f.post.key&&!w.key){w.key=1;P.sound('find');P.ui.note('A key on his belt. It’s yours now.',2600)}}
W.behind=f=>{const m=me();return f.asleep&&P.far(f.x,f.z)<5.2&&Math.abs(P.turn(f.rot,Math.atan2(m.x-f.x,m.z-f.z)))>1.15&&f.see<.6};
function raise(){w.whistle=0;w.alarm=1;w.calm=0;w.waves=0;w.next=1.2;P.sound('bell');P.sound('warn');P.shake=.6;P.ui.note('The whistle! Boots on stone, from every side.',2600);for(const f of w.guards)if(f.asleep&&P.far(f.x,f.z)<60)alert(f,true)}
function reinforce(){
 const m=me(),g=(w.s.gates||[]).map(q=>spot(...q)).filter(q=>Math.hypot(q.x-m.x,q.z-m.z)>20).filter((q,i,l)=>{const near=o=>Math.abs(P.ground(o.x,o.z)-P.ground(m.x,m.z))<9;return near(q)||!l.some(near)}).sort((a,b)=>Math.hypot(a.x-m.x,a.z-m.z)-Math.hypot(b.x-m.x,b.z-m.z));
 if(!g.length)return;w.waves++;const n=Math.min(4,1+w.waves);for(let i=0;i<n;i++){const q=g[i%Math.min(2,g.length)],f=P.spawn(w.waves>1&&i===n-1&&!w.wet?'gunner':w.waves>2&&!i?'duelist':'cutter',q.x+(i%2)*3-1.5,q.z+(i>>1)*3,{group:'watch',stay:1,name:w.waves>2&&!i?'The duty officer':'The watch',look:look(340+w.waves*5+i,w.waves>2&&!i?2:0)});if(f)f.late=1}
 P.ui.note(w.waves>2?'The duty officer himself.':'More of them!',1500)
}
// ---- Doors. Rank opens them, a key opens them, and so do three hard blows, loudly.
const shut=d=>!(rank()>=d.rank)&&!w.doors[d.id];
W.crosses=(a,b)=>{if(!w)return false;const n=Math.ceil(Math.hypot(b.x-a.x,b.z-a.z)/.7)||1;for(let i=1;i<=n;i++)if(W.blocked(a.x+(b.x-a.x)*i/n,a.z+(b.z-a.z)*i/n,.6))return true;return false};
W.blocked=(x,z,r=1)=>!!w&&w.s.doors?.some(d=>!d.enter&&!(eyes&&d.see)&&shut(d)&&Math.abs(x-w.o.x-d.u)<(d.w||3)+r&&Math.abs(z-w.o.z-d.v)<.8+r);
const names={get:r=>(P.ranks?.[r]||'Officer')+'s'};
W.knock=d=>{const k=w.doors['n'+d.id]=(w.doors['n'+d.id]||0)+1,q=spot(d.u,d.v);P.sound(k>=3?'crack':'stomp');P.shake=.5;vista.stage.burst(q.x,P.ground(q.x,q.z)+3,q.z,14,'#b98a5a',7,6,.6);for(const f of w.guards)if(f.asleep&&P.far(f.x,f.z)<34){f.see=Math.min(.95,f.see+.3);f.turnTo=Math.atan2(q.x-f.x,q.z-f.z)}if(k>=3){w.doors[d.id]=1;P.ui.note('The door gives way.',1400)}else P.ui.note(k===1?'It holds. That was loud.':'Once more!',1100)};
function doors(){for(const d of w.s.doors||[]){if(!shut(d)){if(d.enter){const q=spot(d.u,d.v),n=P.far(q.x,q.z);if(n<6.5&&(!P.near||P.near.d>n*.1))P.near={label:'Go into '+d.label,d:n*.1,fn:()=>{w.room=d;d.enter()}}}continue}const q=spot(d.u,d.v),n=P.far(q.x,q.z);if(n<7.5&&(!P.near||P.near.d>n))P.near=w.key&&d.key!==false?{label:'Unlock '+d.label,d:n*.1,fn:()=>{w.doors[d.id]=1;P.sound('tap')}}:{label:'Force '+d.label,d:n*.1,fn:()=>W.knock(d)};if(n<7.5&&rank()>=0&&!d.told){d.told=1;P.ui.note(d.label[0].toUpperCase()+d.label.slice(1)+' is for '+names.get(d.rank)+' and above.',2400)}}}
// Inside one of the houses: a few things worth doing there, once per visit.
function inRoom(){const m=P.me();for(const t of w.room.things||[]){if(w['t'+t.id]||t.not?.(w))continue;const n=Math.hypot(m.x-t.x,m.z-t.z);if(n<4.6&&(!P.near||P.near.d>n*.1))P.near={label:t.label,d:n*.1,fn:()=>{w['t'+t.id]=1;P.sound('find');t.do(w);P.ui.note(t.note,2800)}}}}
function box(dt){
 const b=w.s.box;if(!b||w.took||b.had?.())return;const q=spot(b.u,b.v),n=P.far(q.x,q.z);if(n>6.5||P.near&&P.near.d<=n*.1)return;
 P.near={label:w.key?'Unlock '+b.label:'Pick the lock of '+b.label,d:n*.1,fn:()=>{if(w.key)return take();w.pick=(w.pick||0)+1;P.sound('tap');if(w.pick>=(b.pins||4))take();else P.ui.note(['A pin moves.','Another one. Quietly.','Nearly.'][Math.min(2,w.pick-1)],900)}}
}
function take(){w.took=true;P.sound('find');P.ui.note(w.s.box.got||'Got it. Now out, the way you like.',2600);w.s.box.take?.()}
P.parts.push({combat:true,tick(dt){
 if(P.cave)W.view=0;W.view+=((w&&!P.cave&&w.s.over!==false&&w.s.inside(me().x-w.o.x,me().z-w.o.z)&&!welcome(me().x-w.o.x,me().z-w.o.z)?1:0)-W.view)*Math.min(1,dt*2.2);if(W.view<.005)W.view=0;
 if(w&&P.cave&&w.room&&!P.falling){w.away=1;inRoom();return}
 if(w?.away){w.away=0;w.room=null;for(const f of w.guards)if(!P.foes.includes(f))P.foes.push(f)}
 const s=P.on&&!P.roam&&!P.cave&&!P.ship?.aboard?list.find(s=>s.on()):null;
 if(!s||w&&w.s!==s){if(w){if(!P.falling)paid();close()}if(!s)return}
 const o=s.at();if(P.far(o.x,o.z)>(s.reach||190)){if(w){if(!P.falling)paid();close()}return}
 if(!w)open(s);if(P.busy()||P.falling)return;
 w.t+=dt;const m=me(),u=m.x-w.o.x,v=m.z-w.o.z,inn=s.inside(u,v);
 for(const f of w.guards.slice()){
  if(!P.foes.includes(f)){w.guards=w.guards.filter(o=>o!==f);if(f.hp<=0){const k=f.post.key&&!w.key;w.down.push({x:f.x,z:f.z,rot:f.rot,look:f.look,post:f.post,t:70});if(k){w.key=1;P.ui.note('A key on his belt. It’s yours now.',2600)}}continue}
  if(!f.asleep)continue;
  // Struck before he knew: he goes down without a sound.
  if(f.hp<f.max){if(f.see<.62)fell(f);else alert(f);continue}
  patrol(f,dt);notice(f,dt);
  if(W.behind(f)&&f.asleep){const n=P.far(f.x,f.z);if(!P.near||P.near.d>n*.05)P.near={label:'Knock him out',d:n*.05,fn:()=>{if(W.behind(f))fell(f)}}}
 }
 for(const q of w.down){q.t-=dt;if(q.t<=0&&P.far(q.x,q.z)>14){const f=guard(q.post,Math.round(q.x)%9);if(f){f.x=q.x;f.z=q.z;f.see=.4;w.guards.push(f)}q.gone=1}}w.down=w.down.filter(q=>!q.gone);
 const awake=P.foes.filter(f=>f.group==='watch'&&!f.asleep);
 if(w.whistle>0){if(!awake.length){w.whistle=0;P.ui.bar(null);P.ui.note('Quiet again.',1200)}else{w.whistle-=dt;P.ui.bar('His whistle',Math.max(0,1-w.whistle/5.5));if(w.whistle<=0){P.ui.bar(null);raise()}}}
 if(w.alarm){if(inn||awake.some(f=>P.far(f.x,f.z)<30)){w.next-=dt;if(w.waves<(s.waves||3)-(w.wet?1:0)&&w.next<=0){w.next=11;reinforce()}}
  if(!awake.some(f=>P.far(f.x,f.z)<46)){w.calm+=dt;if(w.calm>(inn?9:5)){w.alarm=0;w.calm=0;P.foes=P.foes.filter(f=>f.group!=='watch'||f.asleep);P.ui.note('The bell stops. They are looking somewhere else.',2600);for(const p of s.posts)if(!w.guards.some(f=>f.post===p)&&!w.down.some(q=>q.post===p))w.down.push({x:spot(...p.path[0]).x,z:spot(...p.path[0]).z,post:p,look:look(1,0),t:14,hidden:1})}}else w.calm=0}
 if(!welcome(u,v)||rank()>=0)doors();if(!welcome(25,-10))box(dt);
 if(w.took&&!w.out&&!inn&&!w.alarm)paid()
},draw(l,t){
 if(!w||P.cave)return;
 for(const f of w.guards)if(f.asleep&&P.foes.includes(f)&&P.far(f.x,f.z)<95&&!welcome(me().x-w.o.x,me().z-w.o.z)){const s=f.see;l.push({id:f.id+'eye'+(s>.6?2:s>.3?1:0),kind:'cone',x:f.x,z:f.z,rot:f.rot,size:W.range(f),arc:f.post.arc||.62,tint:s>.6?'#ff5a3a':s>.3?'#ffb03a':'#fff0b0'});
  if(s>.05)l.push({id:f.id+'see',kind:'mark',x:f.x,z:f.z,lift:7.6,size:1.1,tint:s>.6?'#ff5a3a':'#ffb03a',fill:s})}
 for(const [i,q] of w.down.entries())if(!q.hidden)l.push({id:'watch-down'+i,kind:'person',x:q.x,z:q.z,rot:q.rot,look:q.look,watchPose:'watch-down'});
 for(const d of w.s.doors||[])if(d.kind&&(shut(d)||!d.gone))l.push({id:'watch-door-'+d.id,kind:d.kind,...spot(d.u,d.v),size:d.size||1,rot:d.rot||0,lift:shut(d)?0:d.lift??7.3});
 for(const [i,q] of (w.s.lamps||[]).entries())l.push({id:'watch-lamp'+i,kind:'watch-lantern',...spot(...q)});
 const b=w.s.box;if(b&&!w.took&&!b.had?.())l.push({id:'watch-box',kind:b.kind||'watch-strongbox',...spot(b.u,b.v),size:b.size||1.3,rot:b.rot||0,lift:b.lift||0})
}})
}
