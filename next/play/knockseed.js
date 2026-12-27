// A gameplay sketch. The host owns terrain, movement and the shared Balance.
export const KNOCKSEED=Object.freeze({reach:13,spacing:7,fuse:1.15,interval:.24,tapCost:19,holdCost:55,radius:8});
const gap=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
export function knockseed(env){
 const seeds=[],struck=new Set();
 let t=0,until=0;
 function prime(aim,count){
  const {reach,spacing,fuse,interval,tapCost,holdCost}=KNOCKSEED;
  if(seeds.length||t<until||!aim||![aim.x,aim.z].every(Number.isFinite))return 'busy';
  const user=env.user(),distance=gap(user,aim),cost=count===5?holdCost:tapCost;
  if(distance>reach||distance<.1||!env.reach(user,aim))return 'reach';
  if(env.balance()<cost)return 'balance';
  const ax=(aim.x-user.x)/distance,az=(aim.z-user.z)/distance,route=[];
  for(let i=0;i<count;i++){
   const p={x:aim.x+ax*spacing*i,z:aim.z+az*spacing*i};
   if(!env.surface(p)||!env.reach(route.at(-1)||user,p))return 'surface';
   route.push({...p,at:t+fuse+interval*i,order:i+1});
  }
  env.spend(cost);seeds.push(...route);struck.clear();env.armed(count);
  return 'armed'
 }
 function tick(dt){
  if(!(dt>0)||!Number.isFinite(dt))return;
  t+=dt;
  while(seeds.length&&seeds[0].at<=t){
   const p=seeds.shift();
   if(!env.surface(p))continue;
   env.blast(p);
   for(const actor of [...env.targets(),env.user()]){
    if(struck.has(actor)||gap(actor,p)>KNOCKSEED.radius||!env.reach(p,actor))continue;
    struck.add(actor);env.strike(actor,p)
   }
   until=t+.3;
  }
 }
 return {tap:aim=>prime(aim,1),hold:aim=>prime(aim,5),tick,pending:()=>seeds.map(p=>({...p,left:Math.max(0,p.at-t)}))};
}
