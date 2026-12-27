// The exact two rendering rigs: make sure the charged greatblade clears the captain's head.
const assert=require('node:assert/strict');
(async()=>{
 const ctx=new Proxy({}, {get:(o,k)=>k in o?o[k]:k.endsWith('Gradient')?()=>({addColorStop(){}}):()=>{},set:(o,k,v)=>(o[k]=v,true)});
 global.document={createElement:()=>({getContext:()=>ctx}),getElementById:()=>null};global.Path2D=class{};
 const {combatPose,combatBlade,weaponAttacks}=await import('./combat-pose.js');
 const {Vector3}=await import('three');
 for(const look of ['painted','real']){
  const {captain}=await import('./'+look+'-cast/players.js'),rig=captain().group;
  for(const index of [2,4])for(const angle of [0,Math.PI/2,Math.PI,Math.PI*1.5]){
   const p=weaponAttacks('greatblade')[index];
   for(const [phase,charge] of [[.2,null],[.3,null],[0,1]]){
    rig.position.set(0,0,0);rig.rotation.set(0,angle,0);rig.userData.tick(0,false,0,0);
    assert(combatPose(rig,index,p.seconds*phase,{weapon:'greatblade',charge}));
    const {tip,base}=combatBlade(rig,'greatblade'),head=rig.userData.bones.head.getWorldPosition(new Vector3());
    assert(tip.y>head.y+1.2,look+' '+index+' blade must show above head: '+tip.y+' / '+head.y);
    assert(tip.y-base.y>3.3,look+' '+index+' blade must point overhead');
   }
  }
  console.log('PASS',look,'24 overhead/charged greatblade poses, all four facing angles');
 }
})().catch(e=>{console.error(e);process.exitCode=1});
