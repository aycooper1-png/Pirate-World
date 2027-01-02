const A=require('assert/strict');require('./play/static-fight.js');const R=pirateStatic,S=R.S;
let n=0;const check=(x,msg)=>{A(x,msg);n++};
function ticks(s,t,m,opt){let e=[];for(let i=0;i<Math.ceil(t*60);i++)e.push(...R.advance(s,1/60,m,opt));return e}
for(let mask=0;mask<16;mask++)check(R.eligible(Object.fromEntries(['ordoFallen','defeated','abbeyMoving','likedChange'].map((k,i)=>[k,!!(mask&(1<<i))])))===(mask===15));
for(let tier=0;tier<3;tier++){
 const make=()=>{let s=R.create(0,0,tier);check(!R.unlock(s,'true'));check(R.unlock(s,true));return s};
 let s=make();check(s.hp===S.health[tier]);check(R.hit(s,4)&&s.hp===s.max-1);
 for(let i=0;i<3;i++){check(R.release(s,i,s.nodes[i]));check(!R.release(s,i,s.nodes[i]));check(s.phase==='shaken');ticks(s,2.01,{x:0,z:0});check(s.nodes[i].free===1);const hp=s.hp;check(R.hit(s,4)&&Math.abs(hp-s.hp-4*(.5+.25*i))<1e-9)}
 check(s.abbeyMoving&&s.stage==='duel');check(R.hit(s,200)&&s.stage==='show');check(R.show(s,s.home,true)&&R.eligible(s));
 for(const [m,options,caught] of [[{x:0,z:-2.1},{},true],[{x:0,z:1},{},false],[{x:0,z:-2.1},{air:true},false],[{x:0,z:-2.1},{evade:true},false],[{x:0,z:-2.1},{visible:()=>false},false],[{x:6,z:-7},{},false]]){
  s=make();s.phase='touchTell';s.face=0;check(ticks(s,.85,m,options).length===0);const e=ticks(s,.09,m,options);check(e.includes(caught?'caught':'miss'));check((s.held>0)===caught);
  if(caught){check(R.jump(s)&&s.held>0);check(R.jump(s)&&s.held>0);check(R.jump(s)&&s.held===0);check(!R.jump(s))}
 }
 s=make();s.phase='touchTell';s.face=0;ticks(s,.94,{x:0,z:-2});check(s.held>.9);ticks(s,1.24,{x:0,z:-2});check(s.held===0);
 s=make();s.phase='hushTell';ticks(s,1.05,s.home);check(!R.frozen(s,s.pos.x,s.pos.z));ticks(s,.09,s.home);check(R.frozen(s,s.pos.x+11,s.pos.z));check(!R.frozen(s,s.pos.x+11.03,s.pos.z));ticks(s,2.45,s.home);check(!R.frozen(s,s.pos.x,s.pos.z));
 s=make();s.phase='hush';check(R.frozen(s,s.pos.x,s.pos.z));R.release(s,0,s.nodes[0]);check(!R.frozen(s,s.pos.x,s.pos.z));
 s=make();const x=s.pos.x,z=s.pos.z;check(R.stepTo(s,{x:0,z:100},()=>true));check(Math.abs(s.pos.z-z-S.step)<.0001);check(Math.abs(s.pos.x-x)<.0001);const p={...s.pos};check(!R.stepTo(s,{x:0,z:100},()=>false)&&s.pos.z===p.z);
 s=make();check(R.hit(s,999)&&s.stage==='restore');for(let i=0;i<3;i++)check(R.release(s,i,s.nodes[i]));check(s.stage==='show'&&R.show(s,s.home,true));
}
console.log('PASS Static',n,'pure assertions across three skills');
