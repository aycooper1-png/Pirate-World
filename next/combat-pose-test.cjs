(async()=>{
 const assert=require('node:assert/strict'),{Vector3}=await import('three'),{ATTACKS,combatPose,combatBlade,attackPhase}=await import('./combat-pose.js');
 const gradient={addColorStop(){}};const ctx=new Proxy({}, {get:(o,k)=>k in o?o[k]:k==='createRadialGradient'||k==='createLinearGradient'?()=>gradient:()=>{},set:(o,k,v)=>(o[k]=v,true)});global.document={createElement:()=>({getContext:()=>ctx}),getElementById:()=>null};global.Path2D=class{};
 let n=0,worst=0,boundary=0,bladeLow=Infinity;const rows=[];
 for(const look of ['painted','real']){
  const {captain}=await import('./'+look+'-cast/players.js');
  for(const face of [0,1,2]){
   global.localStorage={getItem:()=>JSON.stringify({face})};const {group:g}=captain(),mesh=g.children.find(o=>o.isSkinnedMesh),v=new Vector3();
   const lowest=()=>{g.updateMatrixWorld(true);let min=Infinity;for(let j=0;j<mesh.geometry.attributes.position.count;j++){mesh.getVertexPosition(j,v).applyMatrix4(mesh.matrixWorld);min=Math.min(min,v.y)}return min};
   const reset=(run=false)=>{g.position.set(0,0,0);g.rotation.set(0,0,0);g.userData.tick(2,run,1.2,run?35:0)};
   for(let a=0;a<ATTACKS.length;a++){
    const p=ATTACKS[a];assert(attackPhase(a,p.seconds).done);assert(p.impact>0&&p.impact<1);
    let forward=0,minTip=Infinity;
    for(let i=0;i<=20;i++){
     reset();const base=lowest();assert(combatPose(g,a,p.seconds*i/20,{air:a===3,chainIn:a>0&&a<3,chainOut:a<2}));
     const lo=lowest(),b=combatBlade(g);assert(b&&b.tip.toArray().every(Number.isFinite));minTip=Math.min(minTip,b.tip.y);bladeLow=Math.min(bladeLow,b.tip.y);
     if(a!==3){worst=Math.max(worst,Math.abs(base-lo));assert(Math.abs(base-lo)<.14,'feet contact '+look+' '+a+' '+i)}
     n++;
    }
    reset();combatPose(g,a,p.seconds*p.impact,{chainIn:a>0&&a<3,chainOut:a<2,air:a===3});forward=combatBlade(g).tip.z;assert(forward>4,'blade reaches ahead at contact '+look+' '+a);assert(minTip>.3,'weapon ground clearance');rows.push({look,face,a,impactZ:+forward.toFixed(2),minTip:+minTip.toFixed(2)});
    reset(true);const leg=g.userData.bones['thigh+'].quaternion.clone(),hip=g.userData.bones.hips.position.clone();
    combatPose(g,a,p.seconds*.5,{running:true});assert(leg.angleTo(g.userData.bones['thigh+'].quaternion)<1e-7);assert(hip.distanceTo(g.userData.bones.hips.position)<1e-7);
   }
   reset();combatPose(g,4,0,{charge:1});const ready=combatBlade(g).tip;
   reset();combatPose(g,4,0,{chainIn:true});assert(ready.distanceTo(combatBlade(g).tip)<.002,'heavy pose jumps at release');
   for(let a=0;a<2;a++){reset();combatPose(g,a,ATTACKS[a].seconds,{chainIn:true,chainOut:true});const end=combatBlade(g).tip;reset();combatPose(g,a+1,0,{chainIn:true,chainOut:true});const start=combatBlade(g).tip;boundary=Math.max(boundary,end.distanceTo(start));assert(end.distanceTo(start)<.002)}
  }
 }
 console.table(rows);console.log(n+' valid poses, max foot clearance error '+worst.toFixed(3)+', max combo seam '+boundary.toFixed(6)+', blade low '+bladeLow.toFixed(2));
})().catch(e=>{console.error(e);process.exitCode=1})
