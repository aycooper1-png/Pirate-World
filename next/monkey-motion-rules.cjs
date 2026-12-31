// Test-only attribution. Not an engine rule; never grants permission to move.
function installMotionAttribution(){
 const distance=(a,b)=>a&&b&&[a.x,a.z,b.x,b.z].every(Number.isFinite)?Math.hypot(a.x-b.x,a.z-b.z):Infinity;
 globalThis.monkeyDuskHop=(route,from,to)=>{
  if(!route?.moved||!Number.isFinite(route.elapsed)||route.elapsed<.21||route.elapsed>.245||!Number.isInteger(route.hops)||!Number.isInteger(route.count)||route.hops<0||route.hops>=route.count||![1,3].includes(route.count)||![15,18,21,24].includes(route.reach))return false;
  if(distance(route.from,from)>.8||distance(route.to,to)>.02)return false;
  const size=Number.isFinite(route.targetSize)&&route.targetSize>0?route.targetSize:1;
  const allowed=route.target?route.reach+4.7+size*.65+.1:route.reach*.62+.1;
  return distance(from,to)>2.5&&distance(route.from,route.to)<=allowed;
 };
 globalThis.monkeyDuskFrame=(moves,last,now)=>moves.length===1&&distance(last,moves[0].from)<=.8&&distance(now,moves[0].to)<=.8;
}
module.exports={installMotionAttribution};
