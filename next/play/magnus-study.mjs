// Original Keep 120 design only. Studio motion/landing contract, no game hook.
export const SHEET=Object.freeze({name:'Sir Magnus Kasparov',age:30,role:'Vanguard tournament champion; never fought a war',sense:2,warrior:3,power:null,style:'Long rapier, spring-steel boots, fair duel',voice:'Sir Magnus Kasparov. May I have your name?',recruitment:'paper only; fair duel, say your name first and spare him; Stane only afterward'});
export const STEP=2.2,LAND_SIDE=1;
export function springPlan(from,opponent,side,clear){
 const dx=opponent.x-from.x,dz=opponent.z-from.z,length=Math.hypot(dx,dz);
 if(!Number.isFinite(length)||length<.8||length>14+1e-8||![1,-1].includes(side))return null;
 const x=dx/length,z=dz/length,land={x:opponent.x+2*STEP*x+side*LAND_SIDE*STEP*z,z:opponent.z+2*STEP*z-side*LAND_SIDE*STEP*x};
 if(!clear(land.x,land.z,1.15))return null;
 return {from:{...from},land,side,time:.86,height:Math.max(7.4,length*.48),direction:{x,z}};
}
export function springAt(p,t){
 const u=Math.max(0,Math.min(1,t/p.time));
 return {x:p.from.x+(p.land.x-p.from.x)*u,z:p.from.z+(p.land.z-p.from.z)*u,lift:4*p.height*u*(1-u),u}
}
export const counterWindow=p=>({opens:p.time-.13,closes:p.time+.40});
