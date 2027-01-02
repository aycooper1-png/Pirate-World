// Source-level diagnostic: run from next/ as node path/to/pw-boarding-lamp-geometry.cjs.
// No game state mutation or browser/FPS claim. Uses the actual plan and collision.
const assert=require('node:assert/strict'),{pathToFileURL}=require('node:url'),{resolve}=require('node:path');
(async()=>{
 const {boardingPlan}=await import(pathToFileURL(resolve('play/ship-deck-layout.js')));
 const {deckBlocked}=await import(pathToFileURL(resolve('play/fleet-layout.js')));
 for(const flag of ['company','crown']){
  const p=boardingPlan(flag),h=.25,grid=(x,z)=>[Math.round(x/h),Math.round(z/h)],k=q=>q.join(','),start=grid(p.exit.x,p.exit.z),q=[start],seen=new Set([k(start)]);
  for(let i=0;i<q.length;i++){const [x,z]=q[i];for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){const n=[x+a,z+b];if(!seen.has(k(n))&&!deckBlocked(p,n[0]*h,n[1]*h)&&!deckBlocked(p,(x+a*.5)*h,(z+b*.5)*h)){seen.add(k(n));q.push(n)}}}
  assert(q.length>27000,'reachable deck area');
  for(const s of p.rooms){assert(!deckBlocked(p,s.x,s.z),s.name);assert(seen.has(k(grid(s.x,s.z))),s.name)}
  const lamp=p.rooms[4];let samples=0,initialBlocked=0,afterSpawn=0,correctionMax=0;
  // Grid of plausible captain positions within the actual lamp activation radius.
  // Reproduce the six spawn and later nearest-room correction steps from foes.js.
  for(let x=lamp.x-16;x<=lamp.x+16;x++)for(let z=lamp.z-16;z<=lamp.z+16;z++){
   if(Math.hypot(x-lamp.x,z-lamp.z)>=16||deckBlocked(p,x,z))continue;
   for(let i=0;i<180;i++){
    const a=i/180*2*Math.PI;let u=lamp.x+Math.sin(a)*16,v=lamp.z+Math.cos(a)*16;samples++;
    if(deckBlocked(p,u,v))initialBlocked++;
    for(let j=0;j<6&&deckBlocked(p,u,v);j++){u+=(x-u)*.35;v+=(z-v)*.35}
    if(!deckBlocked(p,u,v))continue;
    afterSpawn++;let n=0;
    while(n<120&&deckBlocked(p,u,v)){const room=p.rooms.slice().sort((a,b)=>Math.hypot(a.x-u,a.z-v)-Math.hypot(b.x-u,b.z-v))[0],l=Math.hypot(room.x-u,room.z-v)||1;u+=(room.x-u)/l;v+=(room.z-v)/l;n++}
    correctionMax=Math.max(correctionMax,n);assert(!deckBlocked(p,u,v),'spawn correction never reached clear floor '+[flag,x,z,i]);
   }
  }
  console.log(flag,JSON.stringify({reachable:q.length,stations:p.rooms.length,samples,initialBlocked,afterSpawn,correctionMax}));
 }
 console.log('PASS authored boarding layout and sampled isolated lamp spawn correction');
})().catch(e=>{console.error(e);process.exitCode=1});
