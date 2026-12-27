// Original pressure seeds. All contacts, surfaces and movement are resolved by the voyage host.
export const KNOCKSEED=Object.freeze({reach:13,spacing:7,fuse:1.15,interval:.26,tapCost:19,holdCost:55,radius:12});
const gap=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
export function knockseed(env){
 const seeds=[],struck=new Set();let t=0,until=0;
 function prime(aim,count){
  const {reach,spacing,fuse,interval,tapCost,holdCost}=KNOCKSEED;if(seeds.length||t<until||!aim||![aim.x,aim.z].every(Number.isFinite))return 'busy';
  const user=env.user(),distance=gap(user,aim),cost=count===5?holdCost:tapCost;
  if(distance>reach||distance<.1&&!aim.self||!env.reach(user,aim))return 'reach';
  if(env.balance()<cost)return 'balance';
  const ax=distance>.1?(aim.x-user.x)/distance:aim.ax||0,az=distance>.1?(aim.z-user.z)/distance:aim.az||1,route=[];
  for(let i=0;i<count;i++){
   const p={x:aim.x+ax*spacing*i,z:aim.z+az*spacing*i,id:aim.id||null,self:!!aim.self&&i===0,ax,az,at:t+fuse+interval*i,order:i+1};
   if(!env.surface(p)||!env.reach(route.at(-1)||user,p))return 'surface';route.push(p)
  }
  env.spend(cost);seeds.push(...route);struck.clear();env.armed(count);return 'armed'
 }
 function tick(dt){
  if(!(dt>0)||!Number.isFinite(dt))return;t+=Math.min(dt,.15);
  while(seeds.length&&seeds[0].at<=t){
   const raw=seeds.shift(),p=env.resolve?.(raw)||raw;if(!env.surface(p))continue;
   env.blast(p);const user=env.user(),radius=env.radius?.()??KNOCKSEED.radius;
   for(const actor of env.targets()){
    const key=actor.id??actor;if(struck.has(key)||gap(actor,p)>radius||!env.reach(p,actor))continue;struck.add(key);env.strike(actor,p)
   }
   if(!struck.has('captain')&&gap(user,p)<=radius&&env.reach(p,user)){struck.add('captain');env.recoil?.(user,p)}
   until=t+.3
  }
 }
 return {tap:aim=>prime(aim,1),hold:aim=>prime(aim,5),tick,cancel(){seeds.length=0;struck.clear();until=t+.2},pending:()=>seeds.map(p=>({...env.resolve?.(p)||p,left:Math.max(0,p.at-t)}))};
}
