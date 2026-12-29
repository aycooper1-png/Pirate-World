// 094b · Headless fight diagnostics, real rule engines + actual fight adapters + actual P.hurt.
// No browser, no player acceleration/collision/joystick or rendered timing. Deliberately no "fake deaths".
import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
import * as B from './play/bracken-rules.mjs';import * as U from './play/unlit-rules.mjs';
const code=n=>fs.readFileSync(new URL('./play/'+n+'.js',import.meta.url),'utf8'),core=code('core');
const hurt=core.slice(core.indexOf('P.hurt='),core.indexOf('P.heal='));
const hz=30,dt=1/hz,max=150*hz,dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const empty=()=>({attempts:0,hits:0,damage:0,contacts:0});
const tally=(a,k)=>a[k]??=empty();
function simulate(boss,skill,seed,lesson=0){
 let rng=seed>>>0||1;const random=()=>{rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng/4294967296};const math=Object.assign(Object.create(Math),{random});
 let f=0,death=null,nearDefeat=null,windows={},lastCue='',cold=false,phaseAt=0,windMarks=[],keep=null,swing=0,lights=0;
 const m={x:0,z:26};const P={parts:[],on:true,time:0,save:{hp:5},safe:0,me:()=>m,ground:()=>0,far:(x,z)=>Math.hypot(x-m.x,z-m.z),
 turn:(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a)),sound(){},ui:{bar(){},note(){},flash(){},stats(){}},busy:()=>false,has:()=>false,greenhorn:()=>false,
 fall(why){death={why,time:P.time};P.falling=true},push:{x:0,z:0}};
 const ctx=vm.createContext({Play:P,P,pirateBracken:B,pirateUnlit:U,vista:{stage:{burst(){}}},dir:0,Math:math});vm.runInContext(hurt,ctx);vm.runInContext(code(boss+'-fight'),ctx);
 const fight=boss==='bracken'?P.brackenFight:P.unlitFight;assert(fight.start(0,0));const part=P.parts[0],realHurt=P.hurt;
 P.hurt=(n,why,o)=>{const k=why.includes('root')?'root':why.includes('fists')?'slam':'cold',w=tally(windows,k);w.contacts++;const before=P.save.hp,r=realHurt(n,why,o);if(r){w.hits++;w.damage+=before-P.save.hp;if(P.save.hp<=.5&&!nearDefeat)nearDefeat={why,time:P.time}}return r};
 if(skill==='still'){if(boss==='bracken')Object.assign(m,{x:0,z:-12});else Object.assign(m,{x:fight.he().x,z:fight.he().z+3})}
 const speed=skill==='good'?25.5:Math.min(25.5,19+lesson*1.4),react=skill==='good'?.08:Math.max(.22,1.30-lesson*.18),intent=skill==='still'?null:skill;
 const walk=(x,z)=>{const d=Math.hypot(x,z);if(d>1e-8){const n=Math.min(d,speed*dt)/d;m.x=Math.max(-36,Math.min(36,m.x+x*n));m.z=Math.max(-34,Math.min(36,m.z+z*n))}};
 const toward=(p,r)=>{const e=dist(p,m);if(e>r)walk((p.x-m.x)*(e-r)/e,(p.z-m.z)*(e-r)/e)};
 const strike=()=>{if(swing>0)return;const h=fight.he();part.struck(m,Math.atan2(h.x-m.x,h.z-m.z));swing=.5*hz};
 for(;f<max&&!death&&fight.on&&!fight.state()?.result;f++){
  const q=fight.state(),he=fight.he();let dr=dist(he,m);let drawn=[];part.draw(drawn);
  // Use visible warning marks rather than hidden next attacks or future positions.
  const wind=drawn.filter(o=>o.id.startsWith('bracken-aim')||o.id==='bracken-slam'||o.id==='unlit-cold');
  const cue=boss==='bracken'?(wind.some(o=>o.id.startsWith('bracken-aim'))?'root':wind.some(o=>o.id==='bracken-slam')?'slam':''):(wind.length?'cold':'');
  if(cue!==lastCue){if(cue){phaseAt=f;tally(windows,cue).attempts++}lastCue=cue;windMarks=wind}
  else if(cue)windMarks=wind;
  if(intent){
   let target=null,reach=3.5;
   if(boss==='bracken'){
    if(q.fire>0){target=fight.carries()?he:fight.butts().filter(b=>!b.dry||dist(b,m)<6).sort((a,b)=>dist(a,m)-dist(b,m))[0]||he;reach=fight.carries()?15:3.5}
    else{target=he;reach=8}
   }else{
    const c=U.unlitCue(q);
    if(c.vulnerable){target=he;keep=null;reach=7}
    else{const opts=fight.lamps().map((p,i)=>({p,i,id:'L'+i})).filter(a=>!q.lit.includes(a.id)&&q.edges[a.id].some(e=>q.lit.includes(e))).sort((a,b)=>dist(a.p,m)-dist(b.p,m));const choice=opts.find(a=>a.i===keep)||opts[0];if(choice){target=choice.p;keep=choice.i}}
   }
   const avoiding=cue&&f-phaseAt>=react*hz;
   if(avoiding){
    // Score actual visible circles in 16 legal directions. This is a steering bot,
    // not a teleport or privileged invulnerability. Goal distance only breaks ties.
    let best=null;for(let i=0;i<16;i++){const a=i*Math.PI/8,x=Math.sin(a)*speed*dt,z=Math.cos(a)*speed*dt,p={x:Math.max(-36,Math.min(36,m.x+x)),z:Math.max(-34,Math.min(36,m.z+z))};
      const clear=Math.min(...windMarks.map(w=>dist(p,w)-(w.size||4.6)));const score=clear*2-(target?dist(p,target)*.1:0);if(!best||score>best.score)best={x,z,score}}
    if(best)walk(best.x,best.z);
   }else if(target)toward(target,reach);
   if(boss==='bracken'&&q.fire===0){if(dr<12)strike()}
   else if(boss==='unlit'&&U.unlitCue(q).vulnerable){if(dr<10)strike()}
   else if(P.near&&['Fill the bucket','Throw the water','Light the lamp'].includes(P.near.label)&&(!avoiding||skill==='good')){P.near.fn();lights++}
  }
  if(swing>0)swing--;P.near=null;P.time+=dt;P.safe=Math.max(0,P.safe-dt);part.tick(dt);
 }
 const result=fight.state()?.result??(death?'death':f>=max?'timeout':'left');
 return {boss,skill,seed,lesson,result,time:Math.round(f/hz*10)/10,hp:P.save.hp,death,nearDefeat,windows,interactions:lights};
}
function summarize(rows){
 const outcomes={},attacks={},deathCauses={},dangerCauses={};
 const cause=(map,event)=>{if(!event)return;const q=map[event.why]??={count:0,seconds:0};q.count++;q.seconds+=event.time};
 const times=rows.map(r=>r.time).sort((a,b)=>a-b);
 for(const r of rows){outcomes[r.result]=(outcomes[r.result]||0)+1;if(r.nearDefeat)outcomes.nearDefeat=(outcomes.nearDefeat||0)+1;
  cause(deathCauses,r.death);cause(dangerCauses,r.nearDefeat);
  for(const [k,v] of Object.entries(r.windows)){const a=tally(attacks,k);for(const field of Object.keys(v))a[field]+=v[field]}}
 for(const q of [...Object.values(deathCauses),...Object.values(dangerCauses)]){q.meanSeconds=+(q.seconds/q.count).toFixed(1);delete q.seconds}
 return {outcomes,meanSeconds:+(times.reduce((s,t)=>s+t,0)/times.length).toFixed(1),medianSeconds:+((times[Math.floor((times.length-1)/2)]+times[Math.floor(times.length/2)])/2).toFixed(1),maxSeconds:times.at(-1),meanHP:+(rows.reduce((s,r)=>s+r.hp,0)/rows.length).toFixed(2),deathCauses,dangerCauses,attacks,flags:Object.entries(attacks).flatMap(([attack,v])=>v.attempts>=5?(v.contacts===0?[attack+': never contacted']:v.contacts>=v.attempts?[attack+': every observed window contacted']:[]):[])};
}
const allowed=(name,choices)=>{const v=process.env[name];if(!v)return choices;assert(choices.includes(v),name+' must be one of '+choices.join(', '));return [v]};
const runs=Number(process.env.RUNS??10),seedStart=Number(process.env.SEED??100),learn=process.env.LEARN!=='0',rows=[];
assert(Number.isSafeInteger(runs)&&runs>=1&&runs<=10000,'RUNS must be an integer 1–10000');
assert(Number.isSafeInteger(seedStart)&&seedStart>=0&&seedStart<=4294967295-runs*173,'SEED out of range');
const bosses=allowed('BOSS',['bracken','unlit']),skills=allowed('SKILL',['still','late','good']);
console.log('RUNS',runs,'SEED',seedStart,'LEARN',learn?'on':'off');
for(const boss of bosses)for(const skill of skills){
 let lesson=0;const cohort=[];for(let i=0;i<runs;i++){const r=simulate(boss,skill,seedStart+i*173,lesson);cohort.push(r);if(learn&&skill==='late'&&(r.death||r.nearDefeat||r.result==='timeout'))lesson++}
 rows.push(...cohort);console.log(boss,skill,JSON.stringify(summarize(cohort)));
}
if(process.env.JSON)fs.writeFileSync(process.env.JSON,JSON.stringify(rows,null,2));
assert(rows.filter(r=>r.boss==='bracken').every(r=>!r.death),'Bracken’s design is nonlethal');
if(bosses.includes('unlit')&&skills.includes('still')&&seedStart===100)assert(rows.some(r=>r.boss==='unlit'&&r.death),'lethal calibration must actually defeat somebody');
console.log(rows.length,'actual-adapter trials; deaths and half-heart danger counted separately. This is diagnostic evidence, not phone play or a fairness certification.');
