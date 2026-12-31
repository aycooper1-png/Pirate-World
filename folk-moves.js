// 105 · What people do while they stand: free movements (Mesh2Motion, CC0) on our own figures, over the figure's own breathing and balance.
// Standing ones move the upper body only, so that no foot slides; whoever kneels or bends does it with the whole body.
import {playMove,moveTime} from './moves.js';
const upper=['chest','head','upper-','forearm-','hand-','upper+','forearm+','hand+'],whole=new Set(['harvest','plant','mend','pick','tired']);
const by={trader:['talk','arms','agree','greet','easy'],gardener:['harvest','plant','tired','easy'],artisan:['mend','arms','pick','easy'],watch:['easy','arms','easy'],courier:['tired','easy','arms'],plain:['easy','arms','listen','shrug','easy','agree']};
const talks=['talk','agree','talk','shrug','talk','refuse'],rand=(a,b)=>{const x=Math.sin(a*12.9898+b*78.233)*43758.5453;return x-Math.floor(x)};
const soft=v=>{v=Math.max(0,Math.min(1,v));return v*v*(3-2*v)};
// now: {seed, still, talking, pair: 0 or 1 for two who chat, trade, meet: somebody just came close, marine, cold}
export function folkMove(g,t,now){
 const d=g?.userData;if(!d?.bones)return null;const s=d.folk||={n:0,name:null,at:0,time:0,w:0,rest:rand(now.seed,1)*3,last:t,met:-99},dt=Math.max(0,Math.min(.1,t-s.last));s.last=t;
 const start=name=>{if(!moveTime(name))return;s.name=name;s.at=t;s.time=moveTime(name);if(name==='shiver')s.turns=9;else if(name==='listen'||name==='clap'||name==='tired')s.turns=2;else s.turns=1};
 if(!now.still||now.busy){s.w=Math.max(0,s.w-dt*5);if(!s.w)s.name=null}
 else{
  if(now.act&&s.name!==now.act)start(now.act);// a tale can ask for one: {act:'clap'}
  if(now.talking&&!s.spoke){s.name=null;s.rest=0}s.spoke=now.talking;
  if(now.meet&&t-s.met>40&&!now.talking){s.met=t;start(now.marine?'salute':'greet')}
  const over=s.name&&t-s.at>=s.time*s.turns;if(over&&now.act)start(now.act);else if(over){s.name=null;s.rest=now.talking?.15:now.pair!=null?.3:1.2+rand(now.seed,s.n)*4.5}
  if(!s.name&&(s.rest-=dt)<=0){const r=rand(now.seed,++s.n+.5);
   // Two who chat take turns: while one speaks the other listens.
   if(now.talking)start(talks[Math.floor(r*talks.length)]);
   else if(now.pair!=null)start(((Math.floor(t/3.9)+now.pair)&1)?(r<.72?'talk':'shrug'):(r<.7?'listen':'agree'));
   else if(now.cold&&r<.45)start('shiver');
   else{const l=by[now.trade]||by.plain;start(l[Math.floor(r*l.length)])}}
  const u=s.name?t-s.at:0,all=s.time*s.turns;s.w=s.name?soft(u/.32)*soft((all-u)/.38):Math.max(0,s.w-dt*5);
 }
 if(!s.name||s.w<=.002)return null;const at=((t-s.at)%s.time)/s.time;playMove(g,s.name,at,s.w,whole.has(s.name)?undefined:upper);return s.name
}
