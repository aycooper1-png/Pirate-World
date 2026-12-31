const assert=require('node:assert/strict'),{readFileSync}=require('fs');(async()=>{
const url=source=>'data:text/javascript;base64,'+Buffer.from(source).toString('base64');
const source=readFileSync('play/fleet-layout.js','utf8').replace('./visitor-deck.js',url(readFileSync('play/visitor-deck.js')));
const {vesselIds,vesselProfile,hullWidth,hullTop,visitPlan,visitorHold,visitorCommand,deckBlocked,alongside}=await import(url(source));
for(const id of vesselIds){const p=vesselProfile(id);for(const plan of [visitPlan(id),visitorHold(id),visitorCommand(id)].filter(Boolean)){assert.ok(p.W>0&&p.L>0&&Number.isInteger(p.guns)&&(id==="needlefin"?p.guns===0:p.guns>0));const len=plan.map[0].length;assert.ok(plan.map.every(r=>r.length===len&&r[0]==='#'&&r.at(-1)==='#'));assert.ok(plan.map[0].split('').every(c=>c==='#')&&plan.map.at(-1).split('').every(c=>c==='#'));
for(let i=0;i<=100;i++){const t=-1+i*.02;assert.ok(Number.isFinite(hullWidth(p,t))&&hullWidth(p,t)>0&&Number.isFinite(hullTop(p,t)))}
const step=.5,ix=x=>Math.round(x/step),queue=[[ix(plan.exit.x),ix(plan.exit.z)]],seen=new Set([queue[0].join(',')]);assert.equal(deckBlocked(plan,plan.exit.x,plan.exit.z),false);
for(let i=0;i<queue.length;i++){const [x,z]=queue[i];for(const [u,v] of [[1,0],[-1,0],[0,1],[0,-1]]){const a=x+u,b=z+v,k=a+','+b;if(!seen.has(k)&&!deckBlocked(plan,a*step,b*step)){seen.add(k);queue.push([a,b])}}}
for(const s of [...plan.rooms,...plan.people,...(plan.hatchStand?[{...plan.hatchStand,name:"hatch stand"}]:[]),...(plan.commandStand?[{...plan.commandStand,name:"command stair stand"}]:[])]){assert.equal(deckBlocked(plan,s.x,s.z),false,s.name+' clear');assert.ok(seen.has([ix(s.x),ix(s.z)].join(',')),s.name+' reachable')}
if(plan.outline){const {center,stern,bow,width}=plan.outline;for(let z=stern+2;z<bow-2;z+=.5){
const side=width(z);assert.ok(side>0);for(const sign of [-1,1]){
 assert.ok(deckBlocked(plan,center+sign*(side+.05),z),'rails stop direct crossing');
 if(side>2.5)assert.equal(plan.outline.contains(center+sign*(side-2),z,.6),true,'inboard strip is walkable');
}
}}
if(plan.outline){
 let differs=0;
 const {center,stern,bow,width}=plan.outline;
 const tiles={...plan,outline:null};
 for(let z=stern;z<=bow;z+=.2)for(const side of [-1,1])for(let n=-3;n<=2;n+=.25){
  const x=center+side*(width(z)+n);
  if(!plan.outline.contains(x,z,plan.radius)&&!deckBlocked(tiles,x,z)){
   assert.ok(deckBlocked(plan,x,z),'a tile that extends past the curved rail must block');
   differs++;
  }
 }
 assert.ok(differs>10,'test a real difference from the legacy tiles for '+id);
}
for(const f of plan.fixtures)assert.equal(deckBlocked(plan,f.x,f.z),!f.walkable,f.kind+(f.walkable?" walkable":" solid"));const level=plan.visitorHold?"hold":plan.visitorCommand?"command":"deck",minima={needlefin:{deck:160,hold:140},bluecant:{deck:1400,hold:600},hearthbell:{deck:2400,hold:700},patchwake:{deck:1950,hold:600},crownhold:{deck:3700,hold:2500,command:650}};assert.ok(queue.length>=minima[id][level],id+" "+level+" unexpectedly lost navigable floor");assert.ok(deckBlocked(plan,-100,0));console.log(id,plan.visitorHold?"hold":plan.visitorCommand?"command":"deck",queue.length,'reachable half-unit points',plan.rooms.length,'stations',plan.people.length,'people');}}
const t={x:0,z:0,angle:0,speed:47},s={x:30,z:0,course:Math.PI/2,speed:48};assert.ok(alongside(s,t).ready);assert.ok(alongside({...s,x:-31},t).ready);assert.ok(alongside({...s,x:0},t).overlap);for(const a of [{x:0},{x:17},{x:70},{z:45},{speed:0},{speed:150},{course:-Math.PI/2},{course:0}])assert.equal(alongside({...s,...a},t).ready,false,JSON.stringify(a));assert.equal(alongside({...s,x:NaN},t).ready,false);console.log('11 valid/invalid alongside cases');})().catch(e=>{console.error(e);process.exitCode=1});
