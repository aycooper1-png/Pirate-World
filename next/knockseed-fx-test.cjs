// One actual Three.js pool. Fragments clear terrain, have thickness, and expire;
 // no new allocations after a blast has been created.
const assert=require('node:assert/strict');
(async()=>{
 const T=await import('three'),{knockseedImpact}=await import('./play/knockseed-fx.js');
 const scene=new T.Scene(),fx=knockseedImpact(T,scene),hit={x:100,z:100,at:5,range:20},flat=()=>4,clear=(x,z)=>x<115;
 const m=new T.Matrix4(),p=new T.Vector3(),q=new T.Quaternion(),s=new T.Vector3(),inspect=o=>{const rows=[];for(let i=0;i<o.count;i++){o.getMatrixAt(i,m);m.decompose(p,q,s);rows.push({x:p.x,y:p.y,z:p.z,s:s.clone()})}return rows};
 fx.update(hit,5.35,flat,clear);assert(fx.debris.visible&&fx.dust.visible&&fx.dust.material.opacity>0);
 let d=inspect(fx.debris).filter(r=>r.s.length()>0),c=inspect(fx.dust).filter(r=>r.s.length()>0);assert(d.length>=12&&c.length>=12);assert(d.every(r=>r.x<115&&r.y>4));assert(c.every(r=>r.x<115&&r.y>4));
 assert(d.some(r=>r.s.z>r.s.x*4)&&d.some(r=>r.s.x>r.s.y*4),'both slivers and clay tiles');
 fx.update(hit,5.8,flat,(x,z)=>x<100.4);assert(inspect(fx.debris).some(r=>r.y<0),'fragments culled when obstructed');fx.update(hit,6.4,flat,clear);assert(!fx.debris.visible&&!fx.dust.visible);
 fx.update({...hit,at:7},7.4,flat,clear);assert(fx.debris.visible);assert.equal(scene.children.length,2,'same two drawables reused');fx.update(null,8,flat,clear);assert(!fx.debris.visible&&!fx.dust.visible);
 console.log('PASS timed pooled dust and wood/clay fragments, ground/structure clearance and reuse');
})().catch(e=>{console.error(e);process.exitCode=1});
