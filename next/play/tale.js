'use strict';
// Runs one island's story. A tale is data (see tales/README.md); each kind of step is a small machine here.
{
const P=Play,S=P.steps;
const hash=s=>P.seed(s)();
// ‘Oru’, but ‘Master Tao’.
P.short=n=>/^(The|A|Master|Old|Mother|Granny|Grandmother|Grandfather|Aunt|Sister|Brother|Dame|Lady|Sir|Mrs\.?|Miss|Mistress|Monsieur|Doctor|Dr\.|Captain|General|Baron|Bosun|Sheriff|Private|Prefect|Vizier|Alderman|Abbot|Mama|His|Your|You,|Senior|Speaker|Packmother|Signaller|Under-Secretary|Head|Postmistress|Harbourmaster|Unit|Somebody|Mayor|Black-Hat|Tuan)\b/.test(n)?n.split(',')[0]:n.split(' ')[0];
// ---- Where is it?
const cache=new Map();
P.at=(spec,b)=>{
 if(spec==null)spec='town';
 if(typeof spec==='object')return spec.x!=null?spec:null;
 if(P.cave)return P.caveSpot(spec);
 const key=b.id+spec;if(cache.has(key))return cache.get(key);
 const [,kind,num,ox,oz]=/^([a-z]+)(\d*)(?:([+-]\d+)([+-]\d+))?$/i.exec(spec)||[,'town'];
 let x,z,r=P.seed(b.name+spec);const n=+num||1;
 if(kind==='shore'||kind==='sea'){
  const a=r()*7+n*2.4;let lo=0,hi=1.5;for(let i=0;i<14;i++){const k=(lo+hi)/2;coastDistance(b,Math.sin(a)*b.w*k,Math.cos(a)*b.h*k)>=0?lo=k:hi=k}
  const l=Math.hypot(Math.sin(a)*b.w,Math.cos(a)*b.h),k=lo+(kind==='sea'?(250+60*n)/l:-Math.min(.12,34/l));x=Math.sin(a)*b.w*k;z=Math.cos(a)*b.h*k
 }else if(kind==='wild'||kind==='high'){
  let best=-1e9;x=z=0;const near=b.sites[0];
  for(let i=0;i<(kind==='high'?70:26);i++){const a=r()*6.283,k=.18+.5*Math.sqrt(r()),u=Math.sin(a)*b.w*k,v=Math.cos(a)*b.h*k;if(coastDistance(b,u,v)<.04)continue;
   const s=kind==='high'?P.ground(b.x+u,b.y+v):Math.min(260,...b.sites.map(s=>Math.hypot(u-s.x,v-s.z)))-Math.hypot(u-near.x,v-near.z)*.05;if(s>best){best=s;x=u;z=v}}
 }else if(kind==='palace'&&['Petalwind','Copperlight','Glass Harbor','Marigold Court','Gale Abbey'].includes(b.name)&&b.sites.some(s=>s.kind==='capital')){
  // Explicit indoor anchor; the historic capital anchor remains in the outside court.
  const s=b.sites.filter(s=>s.kind==='capital')[(n-1)%b.sites.filter(s=>s.kind==='capital').length];x=s.x;z=s.z-104;
 }else{
  const all=b.sites.filter(s=>s.kind===kind),s=all[(n-1)%Math.max(1,all.length)]||b.sites[Math.floor(hash(b.name+kind)*b.sites.length)];
  // In front of the building, a little to the side, never on top of it.
  const gap=s.kind==='center'?46:s.kind==='town'?26:s.kind==='port'?-30*(s.sign||1):s.kind==='capital'?120:44;x=s.x+(r()-.5)*24;z=s.z+gap+(r()-.5)*8
 }
 x+=+ox||0;z+=+oz||0;
 const p={x:b.x+x,z:b.y+z,raw:1};if(!['sea'].includes(kind)&&islandAt(p.x,p.z)!==b){for(let k=.95;k>0;k-=.05)if(islandAt(b.x+x*k,b.y+z*k)===b){p.x=b.x+x*k;p.z=b.y+z*k;break}}
 cache.set(key,p);return p
};
// Clear of walls: settled once, when you come near enough for the walls to exist.
P.settle=(p,b)=>{if(p.raw&&vista&&!P.cave&&P.far(p.x,p.z)<300){p.raw=0;if(islandAt(p.x,p.z)===b){const q={x:p.x,y:p.z};vista.landAt(q);for(let i=0;i<14&&p.kin?.some(o=>o!==p&&!o.raw&&Math.hypot(o.x-q.x,o.z-q.y)<11);i++){const e={x:p.x+Math.sin(i*2.4)*(12+i*2),y:p.z+Math.cos(i*2.4)*(12+i*2)};if(islandAt(e.x,e.y)===b){vista.landAt(e);q.x=e.x;q.y=e.y}}p.x=q.x;p.z=q.y}}return p};
// A way over dry land, on a coarse grid, for those who walk ahead of you.
P.way=(b,p,q)=>{
 const s=Math.max(26,Math.max(b.w,b.h)/70),K=(i,j)=>i+','+j,ok=(i,j)=>islandAt(b.x+i*s,b.y+j*s)===b,cell=o=>{let i=Math.round((o.x-b.x)/s),j=Math.round((o.z-b.y)/s);for(let r=0;r<4;r++)for(let a=-r;a<=r;a++)for(let c=-r;c<=r;c++)if(ok(i+a,j+c))return [i+a,j+c];return [i,j]};
 const A=cell(p),Z=cell(q),from=new Map([[K(...A),null]]),line=[A];let hit;
 for(let n=0;n<line.length&&n<9000;n++){const [i,j]=line[n];if(i===Z[0]&&j===Z[1]){hit=line[n];break}for(const [a,c] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const k=K(i+a,j+c);if(!from.has(k)&&ok(i+a,j+c)&&ok(i+a,j)&&ok(i,j+c)){from.set(k,[i,j]);line.push([i+a,j+c])}}}
 if(!hit)return [q];const out=[q];for(let c=hit;c;c=from.get(K(...c)))out.unshift({x:b.x+c[0]*s,z:b.y+c[1]*s});out.shift();
 // Cut the corners that need no detour
 const clear=(u,v)=>{const d=Math.hypot(v.x-u.x,v.z-u.z);for(let k=0;k<d;k+=s*.5)if(islandAt(u.x+(v.x-u.x)*k/d,u.z+(v.z-u.z)*k/d)!==b)return false;return true};
 const short=[];let u=p,i=0;while(i<out.length){let j=Math.min(out.length-1,i+14);while(j>i&&!clear(u,out[j]))j--;short.push(u=out[j]);i=j+1}return short
};
const near=(p,d=9)=>P.far(p.x,p.z)<d;
// Only optional, repeatable chats yield to live local enemies. Required tale steps offer first.
P.idleTalkSafe=()=>!P.foes.some(f=>f.hp>0&&!f.asleep&&!f.k?.peaceful&&!(f.fear>0)&&P.far(f.x,f.z)<62);
const offer=(label,fn,d=0)=>{if(!P.near||P.near.d>d)P.near={label,fn,d}};
const ring=(p,i,n,r)=>({x:p.x+Math.sin(i/n*6.283+.6)*r,z:p.z+Math.cos(i/n*6.283+.6)*r,raw:P.cave?0:1});
const spots=(s,c,n)=>{// 'near' may be one place (scattered round it) or a list
 const l=[].concat(s.near||s.at||'wild');const taken=[],all=Array.from({length:n},(_,i)=>{if(l.length>=n)return {...P.at(l[i],c.b)};const p=P.at(l[i%l.length],c.b);if(P.cave){// In a room: open floor, and as far from the others as it goes
  let best=p,bd=-1;for(const r of [11,8,14,5])for(let k=0;k<16;k++){const x=p.x+Math.sin(k*.3927)*r,z=p.z+Math.cos(k*.3927)*r;if(P.cave.solid(x,z))continue;const d=Math.min(30,...taken.map(o=>Math.hypot(o.x-x,o.z-z)));if(d>bd+.5){bd=d;best={x,z}}}
  const q={x:best.x,z:best.z,raw:0};taken.push(q);return q}
 const q=ring(p,i,n,s.spread||26+16*(i%3));return q});for(const q of all)q.kin=all;return all
};
// Nobody carries a jar across a whole island: it's found on the way.
const nearer=(a,z,max,b)=>{const d=Math.hypot(a.x-z.x,a.z-z.z);if(P.cave||d<=max)return a;for(let k=max/d;k<1;k+=.06){const x=z.x+(a.x-z.x)*k,y=z.z+(a.z-z.z)*k;if(islandAt(x,y)===b)return {x,z:y,raw:1}}return a};
// ---- The kinds of step. Each returns {tick, draw, goal}; it calls c.next() when it is over.
S.tell=(s,c)=>({tick(){c.say(s.lines||[s.text],c.next,s.who)}});
S.talk=(s,c)=>{const p=c.person(s.who);let on=0;return {goal:{text:s.text||'Talk to '+p.name,x:p.x,z:p.z},tick(){if(on)return;p.raw&&P.settle(p,c.b);this.goal.x=p.x;this.goal.z=p.z;
 if(near(p,11))offer('Talk to '+P.short(p.name),()=>{on=1;c.say(s.lines,()=>{on=0;c.next()},s.who,s.ask&&s.ask.filter(o=>!o.need||c.rec.flags[o.need]).map(o=>({say:o.say,note:o.note,then:()=>{if(o.flag)c.rec.flags[o.flag]=1;if(o.pay)P.coins(o.pay);o.run?.();o.reply?c.say([].concat(o.reply),c.next,s.who):c.next()}})))},-1)}}};
S.go=(s,c)=>{const p=P.at(s.at,c.b);let left=s.within;return {goal:{text:s.text,x:p.x,z:p.z},beam:p,tick(dt){P.settle(p,c.b);this.goal.x=p.x;this.goal.z=p.z;if(left){if(this.off||walking)this.off=1;if(this.off)left-=dt;this.goal.count=Math.ceil(left)+' s';if(left<=0)return c.fail(s.late||'Too late.')}if(near(p,s.r||13))c.next()},draw(l){if(s.prop)l.push({id:'go',kind:s.prop,tint:s.tint,tint2:s.tint2,x:p.x,z:p.z,size:s.size||1,rot:s.rot||0})}}};
S.use=(s,c)=>{const p=P.at(s.at,c.b);return {goal:{text:s.text,x:p.x,z:p.z},beam:p,tick(){P.settle(p,c.b);this.goal.x=p.x;this.goal.z=p.z;if(near(p,11))offer(s.label||'Use it',()=>{P.sound(s.sound||'find');c.next()},-1)},draw(l){l.push({id:'use',kind:s.prop||'chest',tint:s.tint,tint2:s.tint2,x:p.x,z:p.z,size:s.size||1})}}};
S.find=(s,c)=>{
 const n=s.n||3,ps=spots(s,c,n),mine=!c.stack?.length&&!P.cave,kept=mine&&c.rec.found?.i===c.rec.i?c.rec.found.l.filter(k=>k<n):[],got=new Set(kept.length<n?kept:[]);// what you have done stays done, also after a lost fight
 const keep=()=>{if(mine){c.rec.found={i:c.rec.i,l:[...got]};P.keep()}};
 return {bot:()=>ps.find((p,i)=>!got.has(i)),goal:{text:s.text},tick(){let best,bd=1e9;ps.forEach((p,i)=>{if(got.has(i))return;P.settle(p,c.b);const d=P.far(p.x,p.z);if(d<bd){bd=d;best=p}
   if(d<(s.grab?10:6)){const take=()=>{got.add(i);keep();P.sound('find');vista.stage.burst(p.x,P.ground(p.x,p.z)+2,p.z,14,s.tint||'#ffe08a',7,9);if(s.each?.[got.size-1])P.ui.note(s.each[got.size-1]);if(s.trap&&got.size===(s.trap.on||2))for(let k=0;k<(s.trap.n||2);k++)P.spawn(s.trap.foe,p.x+18*Math.sin(k*2+1),p.z+18*Math.cos(k*2+1),{group:'step'});if(got.size===n){delete c.rec.found;c.next()}};s.grab?offer(s.grab,take,-1):take()}});
   if(best){const vague=s.hidden;this.goal.x=vague&&bd<70?null:best.x;this.goal.z=best.z;this.goal.count=got.size+' of '+n+(vague&&bd<70?bd<22?' · very close':bd<42?' · close':' · somewhere here':'')}},
  draw(l){ps.forEach((p,i)=>{if(got.has(i))return;const d=P.far(p.x,p.z);if(s.hidden&&d>26)return;l.push({id:'find'+i,kind:s.prop||'chest',tint:s.tint,tint2:s.tint2,x:p.x,z:p.z,lift:s.float?2+Math.sin(P.time*2+i):0,rot:P.time*.7+i,size:s.size||1});if(!s.hidden&&!P.cave&&d<260)l.push({id:'fb'+i,kind:'beam',x:p.x,z:p.z,tint:s.tint})})}}
};
S.fight=(s,c)=>{
 const p=P.at(s.at,c.b);let on=0,all=[],wave=0;const waves=s.waves||1;
 const call=()=>{const n=s.n||1;for(let i=0;i<n;i++){const q=n===1&&!s.with?{x:p.x,z:p.z-(P.cave?0:14)}:ring(p,i+wave*.4,n,P.cave?6:15+3*(n>4));all.push(P.spawn(s.foe,q.x,q.z,{group:'step',stay:1,boss:s.boss,name:s.boss,hp:s.hp,size:s.size,ways:s.ways,call:s.call,tint:s.tint,tint2:s.tint2,eye:s.eye,look:s.look,spark:s.spark,quick:s.quick}))}
  if(s.with)for(let i=0;i<(s.with[1]||2);i++){const q=ring(p,i+.5,s.with[1]||2,P.cave?7:18);all.push(P.spawn(s.with[0],q.x,q.z,{group:'step',stay:1}))}wave++};
 return {goal:{text:s.text||'Fight',x:p.x,z:p.z},beam:p,tick(){if(!on){P.settle(p,c.b);this.goal.x=p.x;this.goal.z=p.z;if(near(p,P.cave?17:30)){on=1;this.beam=null;if(s.shout)P.ui.note(s.shout);if(s.boss){P.ui.title(s.boss,s.epithet||'');P.sound('roar')}call()}return}
  const left=P.foes.filter(f=>f.group==='step');this.goal.count=(waves>1?'Wave '+wave+' of '+waves+' · ':'')+left.length+' left';const f=left[0];if(f){this.goal.x=f.x;this.goal.z=f.z;if(near(f,190)===false)return c.fail(s.fled||'You left the fight.')}else if(wave<waves)call();else c.next()}}
};
S.defend=(s,c)=>{
 const p=P.at(s.at,c.b);let on=0,t=0,hp=s.hp||14,callAt=0;const time=s.time||35;
 return {goal:{text:s.text,x:p.x,z:p.z},beam:p,tick(dt){P.settle(p,c.b);if(!on){this.goal.x=p.x;this.goal.z=p.z;if(near(p,16)){on=1;P.ui.note(s.shout||'Here they come!');P.sound('bell')}return}
  t+=dt;callAt-=dt;this.goal.count=Math.ceil(time-t)+' s · holds '+'▮'.repeat(Math.max(0,Math.ceil(hp/2)));
  if(callAt<=0&&t<time-5){callAt=s.every||9;for(let i=0;i<(s.n||2);i++){const q=ring(p,Math.random()*6,6,P.cave?16:48);P.spawn(s.foe,q.x,q.z,{group:'step',stay:1,look:s.look,tint:s.tint})}}
  for(const f of P.foes)if(f.group==='step'){const d=Math.hypot(f.x-p.x,f.z-p.z);if(P.far(f.x,f.z)>17&&d>5&&f.state!=='wind'&&f.state!=='dash'){f.x+=(p.x-f.x)/d*20*dt;f.z+=(p.z-f.z)/d*20*dt}if(d<8){f.gnaw=(f.gnaw||0)+dt;if(f.gnaw>1.5){f.gnaw=0;hp-=1;P.sound('crack')}}}
  if(hp<=0)return c.fail(s.lost||'It is broken.');if(t>=time){if(near(p,25))P.keel?.protect?.();P.clearFoes('step');c.next()}},
  draw(l){l.push({id:'keepsafe',kind:s.prop||'beacon',x:p.x,z:p.z,tint:s.tint,tint2:s.tint2,size:s.size||1.3})}}
};
S.race=(s,c)=>{
 const ps=(s.to||[]).map(a=>({...P.at(a,c.b)}));if(s.gates){// a course laid out from here
  const a=P.at(s.at||'here',c.b),r=P.seed(c.b.name+'race');let x=a.x,z=a.z,d=r()*6;for(let i=0;i<s.gates;i++){for(let k=0;k<12;k++){const e=d+(r()-.5)*1.6,u=x+Math.sin(e)*(s.gap||70),v=z+Math.cos(e)*(s.gap||70);if(islandAt(u,v)===c.b){x=u;z=v;d=e;break}d+=1}ps.push({x,z,raw:1})}}
 const long=(l,v)=>l.reduce((q,p,i)=>i?q+Math.hypot(p.x-l[i-1].x,p.z-l[i-1].z)/v:0,0);
 // The course clock must allow detours to cover and time spent waiting
 // for each hazard to clear. Keep the original minimum for short races.
 const pulse=P.rule?.pulse,route=long(ps,pulse||P.rule?.meter?45:60)+8;
 const cover=pulse?.safe==='haven'?Math.ceil(route/(pulse.every||14))*((pulse.len||1.4)+2):0;
 let i=0,on=0,t=Math.max(s.time||30,route+cover),rival=s.rival&&{...ps[0]},ri=0;const tot=t,all=t;
 return {goal:{text:s.text},tick(dt){const p=ps[i];P.settle(p,c.b);this.goal.x=p.x;this.goal.z=p.z;this.goal.count=(i?i+' of '+(ps.length-1)+' · ':'')+(on?Math.ceil(t)+' s':'Go to the start');
  if(on){t-=dt;if(rival&&ri<ps.length-1){const q=ps[ri+1],d=Math.hypot(q.x-rival.x,q.z-rival.z),v=(s.gap||70)*(ps.length-1)/tot*1.12;if(d<4)ri++;else{rival.x+=(q.x-rival.x)/d*v*dt;rival.z+=(q.z-rival.z)/d*v*dt;rival.rot=Math.atan2(q.x-rival.x,q.z-rival.z)}}if(t<=0)return c.fail(s.late||'Too slow. Again from the start.')}
  if(near(p,on?11:10)){if(!on){on=1;P.sound('bell');P.ui.note(s.shout||'Go!')}else P.sound('note',i);i++;if(i===ps.length)c.next()}},
  draw(l){for(let k=i;k<Math.min(ps.length,i+2);k++){l.push({id:'gate'+k,kind:s.prop||'flag',tint:k===i?s.tint||'#ffd257':'#b7c4c9',x:ps[k].x,z:ps[k].z,size:1.4});if(k===i)l.push({id:'gateb'+k,kind:'beam',x:ps[k].x,z:ps[k].z})}if(rival&&on)l.push({id:'rival',kind:typeof s.rival==='string'?s.rival:'person',x:rival.x,z:rival.z,rot:rival.rot||0,move:1,look:s.rival===true?{seed:11}:s.rival})}}
};
S.order=(s,c)=>{// Touch them in the right order. The clue is in the words.
 const n=s.names.length,ps=spots({near:s.near||s.at,spread:s.spread||(P.cave?8:20)},c,n),right=s.answer||s.names.map((_,i)=>i);let k=0,lit=new Set(),wrong=0;
 return {bot:()=>ps[right[k]],goal:{text:s.text,count:s.clue},beam:null,tick(dt){let cx=0,cz=0;ps.forEach((p,i)=>{P.settle(p,c.b);cx+=p.x/n;cz+=p.z/n;if(!lit.has(i)&&near(p,8))offer((s.verb||'Touch')+' '+s.names[i],()=>{
   if(right[k]===i){lit.add(i);k++;P.sound('note',k);vista.stage.burst(p.x,P.ground(p.x,p.z)+4,p.z,12,'#fff0a8',5,8);if(k===right.length)c.next()}
   else{k=0;lit.clear();wrong++;P.sound('no');P.ui.flash('#5a2030');if(s.foe)for(let j=0;j<(s.foes||1);j++)P.spawn(s.foe,p.x+16+j*4,p.z+8,{group:'step'});else P.hurt(s.sting??.5,'The wrong one.',{air:1});P.ui.note(wrong>1&&s.hint?s.hint:'Not that one. '+(s.clue||''))}},P.far(p.x,p.z)-9)});this.goal.x=cx;this.goal.z=cz},
  draw(l){ps.forEach((p,i)=>l.push({id:'ord'+i,kind:s.lit&&lit.has(i)?s.lit:s.prop||'stone',tint:lit.has(i)?'#fff6b0':s.tints?.[i]||s.tint||'#7fb4c9',tint2:s.tint2,x:p.x,z:p.z,size:s.size||1.2,rot:Math.atan2(P.me().x-p.x,P.me().z-p.z)}))}}
};
S.repeat=(s,c)=>{// Listen, then play it back.
 const n=s.n||4,ps=spots({near:s.at,spread:s.spread||(P.cave?7:15)},c,n),r=P.seed(c.b.name+'song'),song=Array.from({length:s.length||5},()=>Math.floor(r()*n)),tints=s.tints||['#e8584a','#f0b83f','#4fae7c','#5b8fe0','#b073d6'];let mode='wait',len=2,i=0,t=0,glow=-1;
 return {bot:()=>mode==='turn'?ps[song[i]]:P.at(s.at,c.b),goal:{text:s.text},tick(dt){const mid=P.at(s.at,c.b);P.settle(mid,c.b);this.goal.x=mid.x;this.goal.z=mid.z;ps.forEach(p=>P.settle(p,c.b));this.goal.count='Song '+(len-1)+' of '+(song.length-1);t-=dt;if(t<0)glow=-1;
  if(mode==='wait'){if(near(mid,24)){mode='play';i=0;t=.7}return}
  if(mode==='play'){if(t<=-.12){if(i===len){mode='turn';i=0;P.ui.note('Your turn.',900);return}glow=song[i++];P.sound('note',glow*2);t=.5}return}
  ps.forEach((p,k)=>{if(near(p,8))offer(s.verb||'Play',()=>{glow=k;t=.35;P.sound('note',k*2);if(song[i]===k){if(++i===len){if(len===song.length)return c.next();len++;mode='play';i=0;t=.9}}else{P.sound('no');P.ui.note('Not quite. Listen again.');mode='play';i=0;t=1}},P.far(p.x,p.z)-9)})},
  draw(l){ps.forEach((p,k)=>l.push({id:'song'+k,kind:s.prop||'bell',tint:glow===k?'#ffffff':tints[k%5],tint2:tints[k%5],x:p.x,z:p.z,size:(s.size||1)*(glow===k?1.25:1)}))}}
};
S.sneak=(s,c)=>{
 const goal=P.at(s.at,c.b);let seenBy=0,ws=null;const n=s.posts?.length||s.n||4;
 const clear=(a,b)=>{if(!s.posts||P.cave||!vista)return true;const d=Math.hypot(a.x-b.x,a.z-b.z),n=Math.ceil(d/.7);for(let i=1;i<n;i++){const t=i/n;if(vista.solid(a.x+(b.x-a.x)*t,a.z+(b.z-a.z)*t,.12))return false}return true};
 return {goal:{text:s.text,x:goal.x,z:goal.z},beam:goal,tick(dt){P.settle(goal,c.b);this.goal.x=goal.x;this.goal.z=goal.z;
  if(!ws&&P.far(goal.x,goal.z)<(P.cave?999:150))ws=Array.from({length:n},(_,i)=>P.cave?{...P.caveSpot(String.fromCharCode(97+i))}:s.posts?{...P.at(s.posts[i],c.b)}:ring(goal,i,n,26+22*(i%2))).map((p,i)=>({...p,a:i*1.7,k:i%2?1:-1}));
  if(ws){let seen=false;for(const w of ws){if(s.posts)P.settle(w,c.b);w.a+=dt*.62*w.k;const d=P.far(w.x,w.z),m=P.me();if(d<(P.cave?20:27)&&Math.abs(P.turn(w.a,Math.atan2(m.x-w.x,m.z-w.z)))<.5&&clear(w,m))seen=true}
   seenBy=Math.max(0,Math.min(1,seenBy+dt*(seen?1.5:-.8)));P.ui.meter(seenBy>.02?'Seen':null,seenBy);
   if(seenBy>=1){P.ui.meter(null);const m=P.me();P.sound('bell');if(s.foe){P.ui.note(s.caught||'You were seen!');for(let i=0;i<2;i++)P.spawn(s.foe,m.x+18*Math.sin(i*3+1),m.z+18*Math.cos(i*3+1),{group:'step'});seenBy=.2}else return c.fail(s.caught||'You were seen.')}}
  if(near(goal,11)&&clear(goal,P.me())){P.ui.meter(null);c.next()}},
  draw(l){ws?.forEach((w,i)=>{l.push({id:'w'+i,kind:s.eyes||'person',x:w.x,z:w.z,rot:w.a,tint:s.tint,look:s.look||{seed:i+3,coat:'#dfe6e4',hair:'#33262c',armed:1}});l.push({id:'wc'+i,kind:'cone',arc:.5,x:w.x,z:w.z,rot:w.a,size:P.cave?20:27})});if(s.prop)l.push({id:'sg',kind:s.prop,tint:s.tint2,x:goal.x,z:goal.z})}}
};
S.carry=(s,c)=>{
 const z=P.at(s.to,c.b),a=nearer(P.at(s.from,c.b),z,s.care==='run'?800:1300,c.b),full=s.time&&Math.max(s.time,Math.hypot(a.x-z.x,a.z-z.z)/62+10);let have=0,t=full||0,hp0;
 return {goal:{text:s.text},tick(dt){P.settle(a,c.b);P.settle(z,c.b);const p=have?z:a;this.beam=p;this.goal.x=p.x;this.goal.z=p.z;
  if(!have){this.goal.count='';if(near(p,11))offer(s.grab||'Pick it up',()=>{have=1;hp0=P.save.hp;P.sound('find');if(s.warn)P.ui.note(s.warn)},-1);return}
  if(s.time){t-=dt;this.goal.count=Math.ceil(t)+' s'}else this.goal.count=s.care==='jump'?"Don't jump":s.care==='run'?'Walk softly':s.care==='hit'?"Don't get hit":'';
  if(s.time&&t<=0||s.care==='jump'&&!P.vault&&jumpHeight()>.4||P.save.hp<hp0&&s.care==='hit'){have=0;t=full||0;P.sound('crack');P.ui.note(s.drop||'It slipped away. Back to where it was.')}
  if(s.care==='run'&&have){P.ruleSpeed=.72;P.softly=1}
  if(s.foe&&!P.foes.length&&Math.random()<dt*.12){const m=P.me(),u=Math.random()*6;P.spawn(s.foe,m.x+34*Math.sin(u),m.z+34*Math.cos(u),{group:'step'})}
  if(near(z,11)){P.softly=0;P.ruleSpeed=P.rule?.speed??1;c.next()}},stop(){P.softly=0;P.ruleSpeed=P.rule?.speed??1},
  draw(l){const m=P.me(),f=Math.PI/2-dir;l.push(have?{id:'load',kind:s.prop||'jar',tint:s.tint,tint2:s.tint2,x:m.x+Math.sin(f)*1.6,z:m.z+Math.cos(f)*1.6,rot:f,lift:2.6+jumpHeight(),size:s.size||.8}:{id:'load',kind:s.prop||'jar',tint:s.tint,tint2:s.tint2,x:a.x,z:a.z,size:(s.size||.8)*1.3})}}
};
S.chase=(s,c)=>{
 const at=P.at(s.at,c.b);let n=0,q=null,a=0,t=0,run=0;const need=s.n||1,v=Math.min(s.v||62,P.cave?36:99);
 return {goal:{text:s.text},tick(dt){P.settle(at,c.b);if(!q)q={x:at.x,z:at.z};this.goal.x=q.x;this.goal.z=q.z;this.goal.count=need>1?n+' of '+need:'';
  const d=P.far(q.x,q.z),m=P.me();t+=dt;if(d<44){const away=Math.atan2(q.x-m.x,q.z-m.z);a+=P.turn(a,away+.9*Math.sin(t*1.7))*dt*3;run+=dt;const k=v*(d<14?1:.72)*(.72+.28*Math.sin(t*.8))*Math.max(.5,1-Math.max(0,run-14)*.02);/* who is chased long gets tired */const x=q.x+Math.sin(a)*k*dt,z=q.z+Math.cos(a)*k*dt;if(P.cave?!P.cave.solid(x,z):islandAt(x,z)===c.b&&Math.hypot(x-at.x,z-at.z)<(s.range||190)){q.x=x;q.z=z}else a+=2.2;q.move=1}else q.move=0;
  if(d<5.5){n++;run=0;P.sound('find');vista.stage.burst(q.x,P.ground(q.x,q.z)+2,q.z,16,s.tint||'#ffe08a');if(s.each?.[n-1])P.ui.note(s.each[n-1]);if(n===need)return c.next();const e=P.cave?P.cave.rooms[(P.cave.rooms.indexOf(at)+n)%P.cave.rooms.length]:ring(at,n,need+2,50);q={x:e.x,z:e.z}}},
  draw(l){if(q){l.push({id:'prey',kind:s.what||'rat',tint:s.tint,tint2:s.tint2,look:s.look,x:q.x,z:q.z,rot:a,move:q.move,size:s.size||1,lift:s.lift||0});l.push({id:'preyb',kind:'beam',x:q.x,z:q.z,tint:s.tint})}}}
};
S.follow=(s,c)=>{
 const p=c.person(s.who),to=[].concat(s.to).map(a=>P.at(a,c.b));let i=0,lost=0;const v=s.v||40;p.busy=1;
 return {goal:{text:s.text||'Follow '+p.name},tick(dt){const q=to[i];P.settle(q,c.b);const d=P.far(p.x,p.z);this.goal.x=p.x;this.goal.z=p.z;
  const l=Math.hypot(q.x-p.x,q.z-p.z);if(d<36||s.wont){if(!this.way||this.to!==q){this.to=q;this.way=P.cave?[q]:P.way(c.b,p,q)}const h=this.way[0]||q;if(this.way.length>1&&Math.hypot(h.x-p.x,h.z-p.z)<7)this.way.shift();const a=Math.atan2(h.x-p.x,h.z-p.z);p.rot=a;p.move=1;p.x+=Math.sin(a)*v*dt*(d<12?1.35:1);p.z+=Math.cos(a)*v*dt*(d<12?1.35:1)}else p.move=0;
  if(s.secret){this.goal.count='Not too close';if(d<12){lost+=dt*2}else lost=Math.max(0,lost-dt);P.ui.meter(lost>0?'Noticed':null,lost/1.6);if(lost>1.6){P.ui.meter(null);return c.fail(s.caught||'They noticed you.')}if(d>90)return c.fail(s.gone||'You lost them.')}
  if(s.foe&&!P.foes.length&&Math.random()<dt*.1)P.spawn(s.foe,p.x+30*Math.sin(P.time),p.z+30*Math.cos(P.time),{group:'step'});
  if(s.talk&&d<20&&Math.random()<dt*.16){this.k=(this.k||0);if(this.k<s.talk.length)P.ui.note(P.short(p.name)+': '+s.talk[this.k++],4200)}
  if(l<5&&++i===to.length){p.move=0;c.rec.moved=c.rec.moved||{};c.rec.moved[s.who]=[].concat(s.to).pop();p.busy=0;P.ui.meter(null);c.next()}},stop(){p.busy=0;p.move=0}}
};
S.still=(s,c)=>{
 const p=P.at(s.at,c.b);let t=0,on=0;const time=s.time||8;
 return {goal:{text:s.text,x:p.x,z:p.z},beam:p,tick(dt){P.settle(p,c.b);this.goal.x=p.x;this.goal.z=p.z;if(!near(p,12)){t=Math.max(0,t-dt);this.goal.count='';return}
  if(!on){on=1;if(s.shout)P.ui.note(s.shout)}if(walking||P.swing>0||jumpHeight()>.2){if(t>1){if(s.foe){P.spawn(s.foe,p.x+22,p.z-12,{group:'step'});P.ui.note(s.moved||'It heard you.')}t=0}}else t+=dt;this.goal.count='Stand still · '+Math.ceil(time-t);if(s.show&&t>1)this.vis=t/time;if(t>=time)c.next()},
  draw(l){if(s.prop)l.push({id:'st',kind:s.prop,tint:s.tint,tint2:s.tint2,x:p.x,z:p.z-(s.back||6),size:s.size||1});if(this.vis)for(let i=0;i<(s.count||3);i++){const a=P.time*.3+i*2.1,r=(s.dist||34)*(1.2-this.vis);l.push({id:'vis'+i,kind:s.show,tint:s.tint,x:p.x+Math.sin(a)*r,z:p.z+Math.cos(a)*r,rot:a+Math.PI,move:.6,size:s.showSize||1})}}}
};
S.lure=(s,c)=>{// Bring a creature to a place: it comes after you, or shies away from you.
 const z=P.at(s.to,c.b),a=nearer(P.at(s.from,c.b),z,700,c.b);let q;const n=s.n||1;
 return {goal:{text:s.text},beam:z,tick(dt){P.settle(a,c.b);P.settle(z,c.b);if(!q)q=Array.from({length:n},(_,i)=>({...ring(a,i,n,n>1?12:0),a:i,in:0}));const m=P.me();let left=0,f;
  for(const o of q){if(o.in)continue;left++;f=o;const d=P.far(o.x,o.z);let v=0;if(s.herd){if(d<20){o.a=Math.atan2(o.x-m.x,o.z-m.z);v=44}else if(d<34)v=8}else if(d<48&&d>7){o.a=Math.atan2(m.x-o.x,m.z-o.z);v=s.v||44}o.move=v>4?1:0;const x=o.x+Math.sin(o.a)*v*dt,y=o.z+Math.cos(o.a)*v*dt;if(P.cave?!P.cave.solid(x,y):islandAt(x,y)===c.b){o.x=x;o.z=y}
   if(!s.herd&&s.bite&&d<8){o.w=(o.w||0)+dt;if(o.w>.7){o.w=0;P.hurt(1,'It caught you.',{from:o})}}else o.w=0;if(Math.hypot(o.x-z.x,o.z-z.z)<(s.r||13)){o.in=1;P.sound('find')}}
  if(!left)return c.next();const far=P.far(f.x,f.z)>40;this.goal.x=far?f.x:z.x;this.goal.z=far?f.z:z.z;this.goal.count=n>1?(n-left)+' of '+n:s.herd?'Drive it from behind':'Keep it after you'},
  draw(l){q?.forEach((o,i)=>l.push({id:'lure'+i,kind:s.what||'stag',look:s.look,tint:s.tint,tint2:s.tint2,x:o.in?z.x+Math.sin(i*2)*7:o.x,z:o.in?z.z+Math.cos(i*2)*7:o.z,rot:o.a,move:o.in?0:o.move,wind:o.w||0,size:s.size||1}));if(s.prop)l.push({id:'lp',kind:s.prop,tint:s.tint2,x:z.x,z:z.z,size:s.propSize||1})}}
};
S.turn=(s,c)=>{// Turn each piece until it settles; a settled piece cannot be turned again.
 const n=s.n||3,p=P.at(s.at,c.b),ps=spots({near:s.at,spread:s.spread||(P.cave?7:18)},c,n),r=P.seed(c.b.name+'turn'),now=ps.map(()=>1+Math.floor(r()*7)),want=ps.map((q,i)=>s.answer?.[i]??Math.floor(r()*8));now.forEach((v,i)=>{if(v===want[i])now[i]=(v+3)%8});
 // The record is already saved for island tales, the main story and faction chapters.
 // Include the nested frame indices and target data so another puzzle never inherits these turns.
 const path=JSON.stringify([c.rec.i,...(c.stack||[]).map(f=>f.i),s.at,s.text,n,want]),saved=c.rec.turn;
 if(saved?.path===path&&Array.isArray(saved.values)&&saved.values.length===n&&saved.values.every(v=>Number.isInteger(v)&&v>=0&&v<8)&&!saved.values.every((v,i)=>v===want[i]))now.splice(0,n,...saved.values);
 let closed=false;
 const unfinished=()=>ps.reduce((best,q,i)=>now[i]!==want[i]&&(!best||P.far(q.x,q.z)<P.far(best.x,best.z))?q:best,null);
 return {bot:unfinished,goal:{text:s.text},stop(){closed=true},tick(){if(closed)return;P.settle(p,c.b);let ok=0;ps.forEach((q,i)=>{P.settle(q,c.b);if(now[i]===want[i]){ok++;return}if(near(q,8))offer(s.verb||'Turn it',()=>{
   // An old callback can survive one input/frame; it must not undo a settled piece.
   if(closed||now[i]===want[i])return;
   now[i]=(now[i]+1)%8;P.sound(now[i]===want[i]?'find':'tap');
   if(now.every((v,k)=>v===want[k])){closed=true;delete c.rec.turn;c.next()}
   else{c.rec.turn={path,values:now.slice()};P.keep()}
  },P.far(q.x,q.z)-9)});const target=unfinished()||p;this.goal.x=target.x;this.goal.z=target.z;this.goal.count=ok+' of '+n+(s.clue?' · '+s.clue:'')},
  draw(l){ps.forEach((q,i)=>{const a=now[i]*Math.PI/4;l.push({id:'turn'+i,kind:s.prop||'mirror',tint:now[i]===want[i]?'#fff3a0':s.tint||'#7fb4c9',tint2:s.tint2,x:q.x,z:q.z,rot:a,size:s.size||1.1});const w=want[i]*Math.PI/4,k=now[i]===want[i];l.push({id:'ray'+i,kind:'line',tint:k?'#fff3a0':'#6b7f8a',x:q.x,z:q.z,x2:q.x+Math.sin(a)*(k?5:9),z2:q.z+Math.cos(a)*(k?5:9),lift:3.2,size:k?1.4:.7});if(!s.blind)l.push({id:'want'+i,kind:'post',tint:k?'#fff3a0':'#c96a4a',x:q.x+Math.sin(w)*11,z:q.z+Math.cos(w)*11,size:.8})})}}
};
S.listen=(s,c)=>{// Hot and cold: the closer, the quicker it beats.
 const at=P.at(s.at,c.b),r=P.seed(c.b.name+'hid'+(s.seed||''));let u=r()*6.28;for(let i=0;i<12&&!P.cave&&islandAt(at.x+Math.sin(u)*(s.range||52)*1.1,at.z+Math.cos(u)*(s.range||52)*1.1)!==c.b;i++)u+=.55;const p=P.cave?{...P.caveSpot(s.hid||'end')}:{x:at.x+Math.sin(u)*(s.range||52),z:at.z+Math.cos(u)*(s.range||52),raw:1};let beat=0,met=0;
 return {bot:()=>met?p:at,goal:{text:s.text,x:at.x,z:at.z},tick(dt){P.settle(p,c.b);const d=P.far(p.x,p.z);if(!met){this.goal.x=at.x;if(P.far(at.x,at.z)<40||P.cave)met=1;else return}this.goal.x=null;this.goal.z=p.z;beat-=dt;if(beat<=0){beat=Math.max(.16,Math.min(1.8,d/38));P.sound(s.sound||'tap');const m=P.me();if(d<70)vista.stage.burst(m.x+(p.x-m.x)/d*5,P.ground(m.x,m.z)+3,m.z+(p.z-m.z)/d*5,2,s.tint||'#fff0a8',2,3,.4)}
  this.goal.count=d<12?'Here!':d<28?'Hot':d<48?'Warm':d<75?'Cool':'Cold';if(d<10)offer(s.label||'Dig here',()=>{P.sound('find');c.next()},-1)},draw(l){if(P.far(p.x,p.z)<13&&s.prop)l.push({id:'hid',kind:s.prop,tint:s.tint,tint2:s.tint2,x:p.x,z:p.z,size:.8,sink:.8})}}
};
S.watch=(s,c)=>{// Look at something through your own eyes, for as long as it takes.
 const p=P.at(s.at,c.b),o=P.at(s.of,c.b);let t=0;
 return {goal:{text:s.text},beam:p,tick(dt){P.settle(p,c.b);this.goal.x=p.x;this.goal.z=p.z;if(!near(p,16))return;this.goal.x=o.x;this.goal.z=o.z;const m=P.me(),ok=Math.abs(P.turn(yaw,Math.atan2(o.x-m.x,-(o.z-m.z))))<.2&&!walking;t=ok?t+dt:Math.max(0,t-dt*2);this.goal.count=ok?'Watching '+'•'.repeat(Math.ceil(t*2)):'Turn to look, and stand still';if(t>(s.time||3))c.next()},
  draw(l){if(s.show&&P.far(p.x,p.z)<90){const a=P.me(),d=Math.min(70,P.far(o.x,o.z)),k=Math.atan2(o.x-a.x,o.z-a.z);l.push({id:'wat',kind:s.show,tint:s.tint,tint2:s.tint2,x:p.x+Math.sin(k)*d,z:p.z+Math.cos(k)*d,rot:k+Math.PI,lift:s.lift||0,size:s.size||1,move:.5})}}}
};
S.answer=(s,c)=>{// A question with a right answer.
 const p=s.who?c.person(s.who):P.at(s.at,c.b),name=s.who?p.name:s.name||'The stone';let on=0;const right=s.right??0;
 return {goal:{text:s.text,x:p.x,z:p.z},beam:s.who?null:p,tick(){if(on)return;P.settle(p,c.b);this.goal.x=p.x;this.goal.z=p.z;if(near(p,11))offer(s.label||'Answer '+(s.who?P.short(name):''),()=>{on=1;const o=s.options.map((t,i)=>({say:t,i}));for(let i=o.length;i--;){const k=Math.floor(Math.random()*(i+1));[o[i],o[k]]=[o[k],o[i]]}P.ui.say(name,[].concat(s.lines||[],s.q),null,o.map(a=>({say:a.say,then:()=>{on=0;if(s.free)return c.say([].concat(s.no),c.next,s.who||name);if(a.i===right)return s.yes?c.say([].concat(s.yes),c.next,s.who||name):c.next();P.sound('no');c.say([].concat(s.no||'No.'),()=>{if(s.foe)for(let i=0;i<(s.n||2);i++)P.spawn(s.foe,p.x+14*Math.sin(i*2),p.z+14*Math.cos(i*2),{group:'step'});else P.hurt(s.sting??.5,'A wrong answer.',{air:1})},s.who||name)}})))},-1)},
  draw(l){if(s.prop)l.push({id:'ans',kind:s.prop,tint:s.tint,tint2:s.tint2,x:p.x,z:p.z,size:s.size||1.3})}}
};
S.below=(s,c)=>{// Go under: its own steps happen in the dark, then you come up again.
 const p=P.at(s.at,c.b);let inside=0;
 const enter=(resume=null)=>{
  inside=1;P.enterCave(c.b,s);
  const i=resume?.step??0;
  if(resume&&i<s.steps.length){const q=P.caveRestartSpot(s.steps[i]);if(q)P.put(q.x,q.z)}
  c.push(s.steps,()=>{P.fade(()=>{delete P.save.caveStep;P.leaveCave();c.next()},s.out?[s.out]:null)},i)
 };
 return {goal:{text:s.text||'Go below',x:p.x,z:p.z},beam:p,resume:enter,
  tick(){if(inside)return;P.settle(p,c.b);this.goal.x=p.x;this.goal.z=p.z;if(near(p,10))offer(s.label||'Go in',()=>P.fade(()=>enter()),-1)},
  draw(l){if(!inside&&!P.cave)l.push({id:'mouth',kind:s.door||'door',tint:s.tint||'#ffcf6e',x:p.x,z:p.z,size:s.size||1.2})}}
};
S.wait=(s,c)=>{let t=s.time||2;return {goal:{text:s.text||''},tick(dt){t-=dt;if(t<=0)c.next()}}};
S.hour=(s,c)=>({tick(){P.fade(()=>{P.hour=s.to==='free'?null:s.to;c.next()},s.lines||(s.text?[s.text]:null))}});
S.give=(s,c)=>{const p=c.person(s.who);return {goal:{text:s.text||'Bring '+s.coins+' coins to '+p.name,x:p.x,z:p.z},tick(){P.settle(p,c.b);this.goal.x=p.x;this.goal.z=p.z;if(near(p,11))offer('Give '+s.coins+' coins',()=>{if(P.save.coins<s.coins){P.ui.note('You have '+P.save.coins+'. '+(s.poor||'Wild things, wrecks and errands pay.'));if(s.kind)c.say([].concat(s.kind),c.next,s.who);return}P.coins(-s.coins);c.next()},-1)}}};
S.sail=(s,c)=>{// Out on the water: buoys, a wreck, a drifting thing.
 // A marked harbour course uses offsets from the pier, so the timed
 // legs stay on the water and the finish brings the crew back to town.
 const ps=s.course?s.course.map(([x,d])=>({x:c.b.x+c.b.port.x+x,z:c.b.y+c.b.port.shore+c.b.port.sign*d})):
  [].concat(s.to).map(a=>({...P.at(a,c.b)}));
 const full=s.time&&Math.max(s.time,ps.reduce((q,p,i)=>i?q+Math.hypot(p.x-ps[i-1].x,p.z-ps[i-1].z)/150:0,12));let i=0,t=full;
 return {sea:1,goal:{text:s.text},tick(dt){const p=ps[i];this.goal.x=p.x;this.goal.z=p.z;this.goal.count=(ps.length>1?i+' of '+ps.length:'')+(t&&i?' · '+Math.ceil(t)+' s':'');if(t&&i){t-=dt;if(t<=0){i=0;t=full;P.ui.note(s.late||'Too slow. From the first buoy again.')}}if(near(p,34)&&!P.land()){P.sound('note',i);if(s.each?.[i])P.ui.note(s.each[i]);if(++i===ps.length)c.next()}},
  draw(l){if(i<ps.length){const p=ps[i];l.push({id:'buoy'+i,kind:s.prop||'buoy',tint:s.tint||'#e8584a',tint2:s.tint2,x:p.x,z:p.z,y:0,size:s.size||1.5,rot:P.time*.2});l.push({id:'buoyb'+i,kind:'beam',x:p.x,z:p.z,y:0,size:3})}}}
};
S.sink=(s,c)=>{// A fight at sea. foe: cutter, raider, ghost, crown, serpent, arms, leviathan
 const p=P.at(s.at||'sea',c.b);let on=0,mine=[];
 return {sea:1,goal:{text:s.text,x:p.x,z:p.z},stop(){for(const f of mine)P.sea.dismiss?.(f)},tick(){if(!on){if(P.far(p.x,p.z)<340&&!P.land()){on=1;if(s.shout)P.ui.note(s.shout);for(let i=0;i<(s.n||1);i++)mine.push(P.sea.add(s.foe,p.x+i*90,p.z+i*40,{boss:s.boss,hp:s.hp,stay:1,quest:1}))}return}
  const f=mine.find(f=>f.hp>0);if(!f)return c.next();this.goal.x=f.x;this.goal.z=f.z;this.goal.count=mine.filter(f=>f.hp>0).length+' left'},draw(l){if(!on)l.push({id:'seab',kind:'beam',x:p.x,z:p.z,y:0,size:4,tint:'#ff8a6a'})}}
};
// ---- The runner
let cur=null;
const T=P.tale={};
P.look=(b,p,i)=>p.look?{home:b,...p.look}:{home:b,seed:Math.floor(hash(b.name+p.name)*900)+i,body:p.body||(b.alien?undefined:vista.folk(b))};
// Only authored, top-level below steps. Ship holds, boarding and visitor saves have their own contracts.
const caveFrame=c=>c&&c.stack.length===1&&c.stack[0].def?.do==='below'&&c.spec.steps?.[c.rec.i]===c.stack[0].def&&P.cave&&!P.cave.ownShip&&!P.cave.plan?.visitor&&!P.cave.plan?.boarding?c.stack[0]:null;
const caveRecord=c=>{
 const f=caveFrame(c);if(!f)return null;
 const r={v:1,island:c.b.name,owner:c.own?'island':'story',outer:c.rec.i,name:f.def.name??'',step:f.i};
 P.save.caveStep=r;P.save.pos={...P.cave.from};return r
};
const caveMatch=(c,s,r)=>r?.v===1&&!c.stack.length&&s.do==='below'&&c.spec.steps?.[c.rec.i]===s&&
 r.island===c.b.name&&r.owner===(c.own?'island':'story')&&r.outer===c.rec.i&&r.name===(s.name??'')&&
 Number.isInteger(r.step)&&r.step>=0&&r.step<=s.steps.length;
T.prepareCaveFall=()=>{
 const c=[cur,T.side].find(q=>caveFrame(q));if(!c)return null;
 const f=caveFrame(c);if(f.i>=f.steps.length)return null;
 const q=P.caveRestartSpot(f.steps[f.i]);if(!q||P.cave.solid(q.x,q.z))return null;
 caveRecord(c);return {where:{...P.cave.from},retry:()=>{
  c.step?.stop?.();c.step=null;P.foes=[];P.shots=[];P.goal=P.near=null;
  P.put(q.x,q.z);P.push.x=P.push.z=P.slide.x=P.slide.z=0;P.safe=3;P.calm=0;
  begin(c);P.keep()
 }}
};
function open(b,spec,rec,own){
 const c={b,spec,rec,own,stack:[],step:null,people:{}};
 rec.flags=rec.flags||{};rec.i=rec.i||0;
 for(const [k,p] of Object.entries(spec.people||{})){const at=rec.moved?.[k]||(rec.done&&p.home)||p.at||'town';c.people[k]={...p,key:k,...P.at(at,b),look:P.look(b,p,Object.keys(c.people).length),kind:p.kind||'person'}}
 c.person=k=>c.people[k]||cur?.people[k]||Object.values(c.people)[0]||{name:k,...P.at('town',b)};
 c.say=(lines,then,who,opts)=>P.ui.say(typeof who==='string'&&(c.people[who]||cur?.people[who])?c.person(who):who||{name:b.name},lines.map(l=>Array.isArray(l)?[c.people[l[0]]?.name||l[0],l[1]]:l),then,opts);
 c.next=()=>{const f=c.stack[c.stack.length-1];end(c);if(f){f.i++;if(caveRecord(c))P.keep();begin(c);return}rec.i++;P.keep();begin(c)};
 c.push=(steps,then,i=0)=>{c.stack.push({steps,i,then,out:c.step,def:c.def});c.step=null;if(caveRecord(c))P.keep();begin(c)};
 c.fail=why=>{P.sound('no');P.ui.note(why);end(c,1);P.foes=P.foes.filter(f=>f.group!=='step');begin(c)};
 return c
}
function end(c,failed){c.step?.stop?.();const s=c.def;if(c.step&&s&&!failed){if(s.flag)c.rec.flags[s.flag]=1;if(s.pay)P.coins(s.pay)}c.step=null;P.goal=null;if(P.ui.meter)P.ui.meter(null)}
function begin(c){
 const f=c.stack[c.stack.length-1],list=f?f.steps:c.spec.steps||[],i=f?f.i:c.rec.i;
 // Keep the original step indices for captains partway through a tale.
 if(!f&&c.own&&i===0&&c.spec.opening&&!c.rec.flags.arrived){
  return c.push([c.spec.opening],()=>{c.rec.flags.arrived=1;P.keep();begin(c)})
 }
 if(i>=list.length){if(f){c.stack.pop();c.step=f.out;c.def=f.def;f.then();return}if(!c.rec.done)finish(c);return}
 const s=list[i];if(s.if&&!c.rec.flags[s.if]||s.unless&&c.rec.flags[s.unless]||s.met&&!P.done(s.met)||s.unmet&&P.done(s.unmet)){if(f){f.i++;if(caveRecord(c))P.keep()}else c.rec.i++;return begin(c)}
 const make=S[s.do];if(!make){console.warn('No such step',s.do);if(f){f.i++;if(caveRecord(c))P.keep()}else c.rec.i++;return begin(c)}
 const go=()=>{c.def=s;c.step=make(s,c);if(s.rule!==undefined)P.setRule(s.rule,c.b.name);if(caveMatch(c,s,P.save.caveStep))c.step.resume(P.save.caveStep)};
 if(s.lines&&!['talk','tell','answer','hour'].includes(s.do)){c.def=s;c.step={tick(){}};c.say(s.lines,go,s.who)}else go()
}
// The end of a tale: the island's strand lies there, and it's yours to decide.
function finish(c){
 const {b,spec,rec}=c;
 if(!c.own){rec.done=1;c.over=1;spec.end?.();P.keep();return}
 const k=spec.strand||{},p=P.strands.place(b,spec);
 c.def=null;c.step={goal:{text:k.text||'The strand of '+b.name,x:p.x,z:p.z},beam:p,tick(){P.settle(p,b);this.goal.x=p.x;this.goal.z=p.z;if(near(p,11))offer('Take the rope end',()=>{
  c.say([].concat(k.lines||['A loose end of the Long Rope, humming under your hand. It could be tied fast again. It could also be let go.']),null,{name:'The strand of '+b.name});
  P.strands.ask(b,spec,settle)},-1)},draw(l){l.push({id:'strand',kind:'strand',tint:k.tint||'#ffe08a',tint2:k.tint2||'#7fe0e8',x:p.x,z:p.z,rot:P.time*.6,size:1.3})}};
 function settle(how){
  rec.done=1;rec.choice=how;rec.at=P.save.secs;P.save.strands++;P.save[P.strands.lists[how]].push(b.name);
  P.sound(how==='destroy'?'breaker':'strand');P.ui.flash(how==='destroy'?'#5a0f22':'#ffe9a0',.6);vista.stage.burst(p.x,P.ground(p.x,p.z)+4,p.z,50,'#ffe9a0',14,16,1.6);
  c.step=null;P.goal=null;P.setRule(P.strands.rule(b,spec,rec),b.name);
  const pay=(spec.pay??40+10*Math.min(8,Math.floor(P.save.strands/8)))*(how==='destroy'?3:1)+(spec.gift||0);P.coins(pay);
  // Everything the island gives is yours, and saved, before a word of it is shown. What you haven't read yet waits in `unread`.
  const gains=[(how==='destroy'?'Strand '+P.save.strands+', and all that’s left of it is ash. ':'A strand for your rope ('+P.save.strands+'), and ')+pay+' coins.'];
  gains.push(...grant(b,spec));
  P.deed?.('tale',b);P.log(b.name,P.strands.word[how]+'. '+P.strands.trace(b.name,spec,how));delete P.save.leads[b.name];
  const more=T.after?.(b)||[];P.save.unread={gains,more};P.keep();
  c.say(P.strands.said(b.name,spec,how),T.resume,{name:b.name})
 }
}
// What an island owes you besides its strand and coins. Giving it twice gives nothing twice.
function grant(b,spec){
 const s=P.save,out=[];
 if(spec.join&&!P.has(spec.join)){s.crew.push(spec.join);out.push(P.crew[spec.join].name+' joins your crew. '+P.crew[spec.join].does)}
 for(const [n,why] of [].concat(spec.lead?(Array.isArray(spec.lead[0])?spec.lead:[spec.lead]):[]))if(!P.done(n)&&!s.leads[n]){s.leads[n]=why;out.push('Heard of: '+n+'. '+why)}
 return out
}
// Show what hasn't been read yet, now or after the game was closed in the middle of it.
T.resume=()=>{
 const u=P.save.unread;if(!u)return P.story?.resume?.();
 P.ui.say({name:'Your log'},u.gains,()=>{const last=()=>{P.save.unread=null;P.keep();P.story?.resume?.()};u.more?.length?P.ui.say({name:'The Ten Rings'},u.more,last):last()})
};
// Older saves could lose crew, news or the end of the story when the game was closed at the wrong moment. Put that right, without paying twice.
T.mend=()=>{
 const s=P.save,gains=[];
 if(!(s.hp>0))s.hp=P.hearts();if(!(s.hull>0))s.hull=P.hullMax();
 for(const [n,rec] of Object.entries(s.tales)){
  const spec=P.tales[n],b=P.isle(n);if(!rec?.done||!rec.choice||!spec||!b)continue;
  gains.push(...grant(b,spec));
  if(s.log.length<150&&!s.log.some(l=>l.where===n&&/^(Tied fast|Let go|Untied|Destroyed)/.test(l.text)))P.log(n,P.strands.word[rec.choice]+'. '+P.strands.trace(n,spec,rec.choice))
 }
 const more=P.story?.mend?.()||[];
 if(gains.length||more.length){const u=s.unread||{gains:[],more:[]};s.unread={gains:u.gains.concat(gains.length||u.gains.length?gains:['Something was still owed to you.']),more:u.more.concat(more)}}
};
P.log=(where,text)=>{P.save.log.unshift({where,text,day:1+Math.floor(P.save.secs/360)});P.save.log.length=Math.min(P.save.log.length,160);$('logb')?.classList.add('new')};
T.restart=()=>{for(const c of [cur,T.side])if(c){c.step?.stop?.();c.step=null;c.stack=[];P.foes=[]}P.goal=null;if(cur)setTimeout(()=>{if(cur&&!cur.step&&!cur.rec.done&&!T.side?.first)begin(cur);if(T.side&&!T.side.step&&!T.side.over)begin(T.side)},900)};
T.land=b=>{
 if(!b?.culture)return;
 const spec=P.tales[b.name],s=P.save,first=!s.reached[b.name];if(s.caveStep&&s.caveStep.island!==b.name)delete s.caveStep;s.reached[b.name]=1;s.last=b.name;s.hull=P.hullMax();P.ui.stats();P.hour=null;
 const rec=spec&&(s.tales[b.name]=s.tales[b.name]||{i:0,flags:{}});
 cur=spec?open(b,spec,rec,true):null;T.now=cur;
 P.setRule(spec?P.strands.rule(b,spec,rec):null,b.name);
 if(first){P.ui.title(b.tradition+' · '+b.ecology,b.name);if(spec?.come)setTimeout(()=>{if(P.land()===b&&!(P.air?.on&&P.air.wing?.sea))P.ui.say({name:'You come ashore'},[].concat(spec.come))},2300)}
 else if(rec?.done&&P.strands.trace(b.name,spec,rec.choice))setTimeout(()=>{if(P.land()===b&&!P.talking)P.ui.note(P.strands.trace(b.name,spec,rec.choice),5200)},2600);
 if(!first)P.ui.title(rec?.done?P.strands.word[rec.choice]||'Again':'Again',b.name);
 // On a pirate's or a marine's voyage their own story comes first, and the island's trouble after it.
 const ours=P.story?.goesFirst?.(b);
 if(cur&&!rec.done&&!ours)begin(cur);
 T.side=null;{const o=P.story?.past?.(b);T.past=o?open(b,{people:o},{i:1e4,done:1,flags:{}},false):null}
 P.story?.land(b,(sp,rc)=>{T.side=open(b,sp,rc,false);T.side.first=ours;if(ours||!cur||cur.rec.done)begin(T.side)});P.keep()
};
// The story's own people stand there while it's their turn, and stay when it's over. Nobody stands there twice.
// Whoever you met here in an earlier chapter is still about, after a reload too, unless the story needs them now.
const onStage=()=>T.side&&(T.side.first||T.side.step||T.side.over)?T.side:null,has=(o,p)=>!!o&&Object.values(o.people).some(q=>q.name===p.name&&!q.gone),twin=(p,o)=>has(onStage(),p)||o===cur&&has(T.past,p);
T.leave=()=>{if(P.cave&&[cur,T.side].some(c=>caveFrame(c)))delete P.save.caveStep;for(const c of [cur,T.side])c?.step?.stop?.();cur=T.side=T.past=T.now=null;P.goal=null;P.foes=[];P.shots=[];P.setRule(null);P.hour=null;P.leaveCave()};
let was=null,wet=0;
P.parts.push({tick(dt){
 if(P.cave?.ownShip||P.cave?.plan?.visitor)return;
 // A passing albatross has not made landfall. Keep the arrival until its feet touch.
 if(P.air?.on&&P.air.wing?.sea)return;
 const b=P.land(),here=b?.culture?b:null;
 if(here!==was&&(here||!was)){if(was)T.leave();was=here;if(here)T.land(here)}
 else if(!here&&was){// Close inshore the tale goes on: some of it happens on the water.
  if(P.foes.length){P.foes=[];wet=1}if(Math.abs(player.x-was.x)>was.w*1.25+1500||Math.abs(player.y-was.y)>was.h*1.25+1500){T.leave();was=null;return}
  const c=cur?.step?cur:T.side?.step?T.side:null;if(!c)return;P.tale.current=c;
  // A land errand must not masquerade as a sea target when the captain has set sail for another island.
  // Keep authored sea steps and local island objectives (including a moored deck) unchanged.
  const destination=P.story?.pointer?.(),departing=P.ship?.aboard&&!P.ship.moor&&!P.ship.trip&&!P.ship.deck;
  if(!c.step.sea&&departing&&destination&&Number.isFinite(destination.x)&&Number.isFinite(destination.z)&&
     (Math.abs(destination.x-was.x)>was.w*1.25||Math.abs(destination.z-was.y)>was.h*1.25)){P.goal=destination;return}
  if(c.step.sea)c.step.tick(dt);const g=c.step?.goal,e=c.step?.beam;if(g?.text)P.goal={...g,sea:1,x:g.x??e?.x??was.x,z:g.x!=null?g.z:e?.z??landing(was)};return
 }
 if(!here)return;
 if(wet){wet=0;const c=cur?.step?cur:T.side;if(c?.def?.do==='fight'||c?.def?.do==='defend'){c.step?.stop?.();begin(c)}}
 if(T.side?.first&&T.side.over){T.side.first=false;if(cur&&!cur.step&&!cur.rec.done)begin(cur)}
 const active=cur?.step?cur:T.side?.step?T.side:null;P.tale.current=active;
 if(!active&&T.side&&!T.side.over&&(!cur||cur.rec.done))begin(T.side);
 if(active){active.step.tick(dt);P.goal=active.step?.goal?.text?active.step.goal:P.goal}
 else P.goal=P.story?.pointer?.()||null;
 // People you know keep their places, and have something to say for as long as you ask.
 for(const o of [cur,T.past,T.side?.over?T.side:null])if(o&&!P.cave)for(const p of Object.values(o.people)){
  if(p.busy||p.gone||p.from&&o.rec.i<p.from||p.till&&o.rec.i>=p.till||(o===cur||o===T.past)&&twin(p,o))continue;if(P.far(p.x,p.z)<300)P.settle(p,b);
  if(P.idleTalkSafe()&&near(p,10)&&!(active?.def?.do==='talk'&&active.def.who===p.key)){const r=o.rec,l=o!==cur?p.after||p.idle:r.done?P.strands.lines(p,b,r):p.idle;if(l)offer('Talk to '+P.short(p.name),()=>{const a=[].concat(l);p.n=(p.n||0);P.ui.say(p,[a[p.n++%a.length]])},2)}
 }
},draw(list,t){
 if(P.cave?.ownShip||P.cave?.plan?.visitor)return;
 const c=P.tale.current;
 for(const o of [cur,T.past,onStage()])if(o&&!P.cave)for(const p of Object.values(o.people)){
  if((o===cur||o===T.past)&&twin(p,o))continue;
  if(p.gone||p.from&&o.rec.i<p.from||p.till&&o.rec.i>=p.till)continue;if(P.far(p.x,p.z)>240)continue;const m=P.me(),d=P.far(p.x,p.z);
  if(o!==cur)P.settle(p,o.b);
  if(!p.busy&&!p.look?.restPose)p.rot=d<30?(p.rot||0)+P.turn(p.rot||0,Math.atan2(m.x-p.x,m.z-p.z))*.08:p.rot||0;
  list.push({id:(o===cur?'p':o===T.past?'r':'q')+p.key,kind:p.kind,look:p.look,tint:p.tint,tint2:p.tint2,x:p.x,z:p.z,rot:p.rot,move:p.move||0,size:p.size||1,talk:P.speaker===p.name});
  if(c?.def?.do==='talk'&&c.def.who===p.key||c?.def?.do==='give'&&c.def.who===p.key||c?.def?.do==='answer'&&c.def.who===p.key)if(d>13)list.push({id:'pb',kind:'beam',x:p.x,z:p.z})
 }
 if(c?.step){c.step.draw?.(list,t);const g=P.land()?c.step.beam:null;if(g&&P.far(g.x,g.z)>(P.cave?5:15))list.push({id:'goal',kind:P.cave?'mark':'beam',x:g.x,z:g.z,size:P.cave?3.5:1,fill:.6,tint:P.cave?'#ffd257':null})}
}});
T.struck=()=>{};
}
