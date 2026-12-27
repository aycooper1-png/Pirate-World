(async()=>{
 const assert=require('node:assert/strict'),T=await import('three'),{copperArcs,copperLight,MAX_SEGMENTS}=await import('./copper-light.js');
 const h=(x,z)=>Math.sin(x*.1)*.2,blocked=(x,z)=>x>3,origin={x:0,y:0,z:0};
 assert(copperArcs({active:true,trail:[]},origin,0,h).some(o=>o.width>.50));
 const trail=[{a:{x:0,z:0},b:{x:12,z:8},life:1},{a:{x:12,z:8},b:{x:28,z:9},life:.8},{a:{x:28,z:9},b:{x:37,z:-1},life:.5}];
 let peak=0;
 for(let i=0;i<240;i++){
  const c={active:true,large:true,trail};const a=copperArcs(c,origin,i/24,h,blocked);
  assert(a.length>80&&a.length<=MAX_SEGMENTS);peak=Math.max(peak,a.length);
  assert(a.every(o=>[o.a.x,o.a.y,o.a.z,o.b.x,o.b.y,o.b.z,o.width,o.alpha].every(Number.isFinite)&&o.width>0&&o.width<=.72&&o.alpha>0&&o.alpha<=1));
  for(const p of trail){assert(a.some(o=>Math.abs(o.b.x-p.b.x)<1e-6&&Math.abs(o.b.z-p.b.z)<1e-6))}
 }
 assert.notDeepEqual(copperArcs({active:true,trail:[]},origin,0,h),copperArcs({active:true,trail:[]},origin,1/24,h));
 assert.equal(copperArcs(null,origin,0,h).length,0);
 const scene=new T.Scene(),hero=new T.Group(),mat=new T.MeshLambertMaterial({emissive:0x261534,emissiveIntensity:.3});
 hero.add(new T.SkinnedMesh(new T.BoxGeometry(),mat));const cam=new T.PerspectiveCamera();cam.position.set(3,9,-20);
 const fx=copperLight(scene),saved=mat.emissive.clone(),r=fx.update({active:true,large:true,trail,flash:.12},hero,cam,0,h,blocked);
 assert(r.heroCharged&&r.segments>80&&fx.mesh.visible);assert(fx.mesh.geometry.drawRange.count===r.segments*6);assert(fx.mesh.geometry.attributes.position.array.slice(0,r.segments*18).every(Number.isFinite));
 assert(!mat.emissive.equals(saved));const tail=fx.update({active:false,large:true,trail,flash:0},hero,cam,.8,h,blocked);assert(!tail.heroCharged&&tail.segments>0&&mat.emissive.equals(saved)&&mat.emissiveIntensity===.3);
 const idle=fx.update(null,hero,cam,1.5,h,blocked);assert(!idle.segments&&!fx.mesh.visible);
 console.log('240 lightning frames, all route endpoints retained, max '+peak+' segments in one pooled mesh; finite vertices, captain glow restoration and idle pass.');
})().catch(e=>{console.error(e);process.exitCode=1})
