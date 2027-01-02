'use strict';
// 093 · Old Bracken (V9) by the rules of bracken-rules.mjs: cut a root and two grow, water quiets the fire in his chest, and then you choose: strike him down, or plant something.
// So far only on Test Island. The harbours he shuts are a story, and stories wait for the owner.
{
const P=Play,R=()=>globalThis.pirateBracken,B=P.brackenFight={on:false};
const SEEN=9,WIDE=4.6,SLAM=15;// at most nine roots are drawn and strike, however many he has
let s=null,he=null,home=null,roots=new Map(),butts=[],water=0,aim=[],over=0,end='',told={},was='',fill=null,self=null;
const say=(k,x,ms=4200)=>{if(told[k])return;told[k]=1;P.ui.note(x,ms)};
const d=(a,b=P.me())=>Math.hypot(a.x-b.x,a.z-b.z),clampHall=q=>{const x=q.x-home.x,z=q.z-home.z;return {x:home.x+Math.max(-34,Math.min(34,x)),z:home.z+Math.max(-28,Math.min(34,z))}};
B.start=(x,z)=>{self=null;s=R().startBracken('test-hall',1+Math.floor(Math.random()*4294967294));if(!s)return false;home={x,z};he={x,z:z-22,rot:0};water=0;fill=null;aim=[];over=0;end='';told={};was='';roots=new Map();
 s.roots.forEach((id,i)=>roots.set(id,{x:x+[-13,13,0][i],z:z+[-8,-8,2][i]}));butts=[{x:x-30,z:z+24},{x:x+30,z:z+24},{x,z:z+33}];B.on=true;P.sound('roar');say('go','He burns inside, and every cut root grows two. There is water by the walls.',5200);return true};
// For Spirit and its map (098): he has an engine of his own and isn't among P.foes.
(P.giants||=[]).push(()=>{if(!B.on||!s||!he){return self=null}self||=P.engineFoe({id:'old-bracken',kind:'bracken',boss:'Old Bracken',x:he.x,z:he.z,size:4,wounded:(_d,_heavy,source)=>blow(source)});self.x=he.x;self.z=he.z;self.hp=over?0:1;return self});
// A blow on his body, from the sword or from a power. Ice quiets the fire in him a little; fire only feeds it.
function blow(source){
 if(!B.on||over>0||!s)return false;const q=R(),power=source==='power'?P.save.stray?.id:null;
 if(power==='rimeward'&&s.fire>0){q.waterBracken(s,.12);say('ice','The cold reaches the fire in him.')}else if(power==='emberwake'&&s.fire>0){q.fireBracken(s,.06);say('feeds','Your fire only feeds his.');return false}
 const r=q.strikeBracken(s,s.fire>0?1:2);if(r.hit){P.sound('hit');P.shake=.35;vista.stage.burst(he.x,P.ground(he.x,he.z)+6,he.z,10,'#8a6a4c',5,5,.6);if(r.history)finish(r.history)}return !!r.hit}
B.stop=()=>{if(!B.on)return;P.engineFoe.gone(self);B.on=false;s=he=null;roots.clear();aim=[];P.ui.bar(null)};
B.state=()=>s;B.he=()=>he;B.roots=()=>roots;B.butts=()=>butts;B.carries=()=>water;B.history=()=>B.last;
function finish(h){B.last=h;end=h.ending;over=end==='restored'?9:3.2;roots.clear();aim=[];water=0;P.ui.bar(null);P.sound('win');
 P.ui.note(end==='restored'?'He puts down his roots where he stands. A leaf opens.':'The fire goes out with him. Only wood is left.',5200)}
P.parts.push({combat:true,tick(dt){
 if(!B.on)return;if(P.falling||P.cave||P.ship?.aboard||P.far(home.x,home.z)>130){B.stop();return}
 if(P.busy())return;if(over>0){over-=dt;if(over<=0)B.stop();return}
 const q=R(),m=P.me();
 // The fire never quite went out in him: it creeps back while you take your time. A butt you emptied needs a while.
 if(s.fire>0)q.fireBracken(s,dt*.05);for(const b of butts)b.dry=Math.max(0,(b.dry||0)-dt);
 if(fill){if(d(fill.b)>6.6)fill=null;else if((fill.t+=dt/.8)>=1){fill.b.dry=7;fill=null;water=1;P.sound('splash')}}
 // He comes slowly. Under a wind-up he stands, and the marks show where the roots will rise.
 const to=Math.atan2(m.x-he.x,m.z-he.z);if(s.fire>0&&s.state!=='slam')he.rot+=P.turn(he.rot,to)*(1-Math.exp(-dt*2.6));
 if(s.fire>0&&s.state==='walk'){const distance=d(he),back=s.intent==='retreat'&&distance<15,follow=s.intent==='follow'&&distance>9; if(back||follow){const speed=back?-6:9.5,p=clampHall({x:he.x+Math.sin(to)*dt*speed,z:he.z+Math.cos(to)*dt*speed});he.x=p.x;he.z=p.z}}
 if(s.state==='root'&&was!=='root'&&s.fire>0){const n=Math.min(SEEN,s.roots.length);aim=Array.from({length:n},(_,i)=>{const a=i*2.4+P.time,r=i?6+2.6*i:0;return clampHall({x:m.x+Math.sin(a)*r,z:m.z+Math.cos(a)*r})});P.sound('warn')}
 if(s.state==='slam'&&was!=='slam'&&s.fire>0)P.sound('warn');was=s.state;
 for(const e of q.tickBracken(s,dt,{distance:d(he)})){
  if(e.type==='root'){const ids=s.roots.slice(-SEEN);roots.clear();aim.forEach((p,i)=>{if(ids[i]!=null)roots.set(ids[i],p);vista.stage.burst(p.x,P.ground(p.x,p.z)+.6,p.z,9,'#7a5c44',5,6,.7);if(Math.hypot(p.x-m.x,p.z-m.z)<WIDE&&(typeof jumpHeight!=='function'||jumpHeight()<1.6))B.struckBy=1});if(B.struckBy){B.struckBy=0;P.hurt(1,'A root.',{spare:1})}P.shake=.5;P.sound('fall');aim=[]}
  else{P.shake=1.3;P.sound('breaker');vista.stage.burst(he.x+Math.sin(he.rot)*7,P.ground(he.x,he.z)+.6,he.z+Math.cos(he.rot)*7,26,'#ff9a4a',9,8,.9);if(d({x:he.x+Math.sin(he.rot)*7,z:he.z+Math.cos(he.rot)*7})<SLAM*.72&&(typeof jumpHeight!=='function'||jumpHeight()<1.6))P.hurt(1.5,'Both fists.',{spare:1})}}
 P.giants.forEach(g=>g());if(self){self.wind=s.fire>0&&(s.state==='root'||s.state==='slam')?Math.max(.01,q.brackenCue(s).phase):0;self.state=self.wind?'wind':'rest';P.engineFoe.keep(self)}
 if(s.fire===0){aim=[];say('quiet','The fire is out. Strike him down, or go to him and plant a seed.',5200)}
 P.ui.bar(s.fire>0?'Old Bracken · the fire burns'+(water?' · you carry water':''):'Old Bracken · quiet',s.hp/q.BRACKEN.maxHP);
 if(!P.near||P.near.d>-1){
  const b=butts.find(b=>d(b)<6&&!b.dry);
  if(s.fire===0&&d(he)<11)P.near={label:'Plant a seed',d:-1,fn:()=>{const r=s&&q.plantBracken(s,{validPlot:true,seedAvailable:true});if(r?.planted)finish(r.history)}};
  else if(water&&d(he)<17)P.near={label:'Throw the water',d:-1,fn:()=>{if(!s||!water)return;water=0;q.waterBracken(s,.6);P.sound('splash');vista.stage.burst(he.x+Math.sin(he.rot)*2,P.ground(he.x,he.z)+8,he.z+Math.cos(he.rot)*2,34,'#dff4ff',6,7,1.1)}};
  else if(b&&!water&&!fill)P.near={label:'Fill the bucket',d:-1,fn:()=>{fill={b,t:0};P.sound('tap')}}}
},struck(m,face){
 if(!B.on||over>0||!s)return;const q=R(),front=p=>d(p,m)<4||Math.abs(P.turn(face,Math.atan2(p.x-m.x,p.z-m.z)))<1.35;
 if(d(he,m)<13&&front(he)){P.giants.forEach(g=>g());if(self)P.wound(self,1,false,false,'sword');return}
 for(const [id,p] of roots)if(d(p,m)<9.5&&front(p)){const r=q.cutBrackenRoot(s,id);if(!r.cut)return;roots.delete(id);P.sound('hit');say('two','Cut one, and two grow.');r.grow.forEach((n,i)=>{if(roots.size<SEEN)roots.set(n,clampHall({x:p.x+(i?4.5:-4.5),z:p.z+(i?-2:2)}))});vista.stage.burst(p.x,P.ground(p.x,p.z)+2,p.z,10,'#7a5c44',5,5,.6);return}
},draw(l){
 if(!B.on||!s||P.cave)return;const c=R().brackenCue(s);
 l.push({id:'old-bracken',kind:'bracken',x:he.x,z:he.z,rot:he.rot,size:1,cue:{kind:c.kind,phase:c.phase,fire:end==='beaten'?0:c.fire},whole:end==='beaten'?Math.max(0,Math.min(1,(over-.8)/1.6)):over>0?Math.min(1,over):1});
 for(const [id,p] of roots)l.push({id:'bracken-root'+id,kind:'brackenroot',x:p.x,z:p.z,rot:id*2.1,size:1});
 if(!over){for(const [i,b] of butts.entries()){l.push({id:'bracken-butt'+i,kind:'barrel',x:b.x,z:b.z,rot:i,size:1.5});l.push({id:'bracken-wet'+i,kind:'mark',x:b.x,z:b.z,size:4,tint:'#7fd0ff',fill:fill?.b===b?fill.t:b.dry?.02:water?.3:1})}}
 const sees=P.senses?.(2)??true;if(sees&&s.state==='root'&&aim.length)aim.forEach((p,i)=>l.push({id:'bracken-aim'+i,kind:'mark',x:p.x,z:p.z,size:WIDE,fill:c.phase}));
 if(sees&&s.state==='slam'&&s.fire>0&&!over)l.push({id:'bracken-slam',kind:'mark',x:he.x+Math.sin(he.rot)*7,z:he.z+Math.cos(he.rot)*7,size:SLAM*.72,fill:c.phase});
}});
}
