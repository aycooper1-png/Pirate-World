// Skin contact numeric check on both actual captain rigs (no WebGL).
(async()=>{
 const {Vector3}=await import('three'),{rollPose}=await import('./roll-pose.js');
 const assert=require('node:assert/strict'),{performance}=require('node:perf_hooks');
 // Albedo drawing is irrelevant to vertex geometry. Supply no-op canvas methods.
 const gradient={addColorStop(){}};const ctx=new Proxy({}, {get:(o,k)=>k in o?o[k]:k==='createRadialGradient'||k==='createLinearGradient'?()=>gradient:()=>{},set:(o,k,v)=>(o[k]=v,true)});
 global.document={createElement:()=>({getContext:()=>ctx}),getElementById:()=>null};global.Path2D=class{};
 const results=[];
 for(const look of ['painted','real']){
  const {captain}=await import('./'+look+'-cast/players.js');
  for(const face of [0,1,2]){
   global.localStorage={getItem:()=>JSON.stringify({face})};
   const {group:g}=captain(),m=g.children.find(o=>o.isSkinnedMesh),v=new Vector3();
   let min=Infinity,max=-Infinity,ms=0,first=0;
   for(let i=0;i<=24;i++){
    g.userData.tick(2,false,0,0);
    const t=performance.now();rollPose(g,{t:.44*i/24,a:Math.PI/3},22,12,-4);const dur=performance.now()-t;if(i===0)first=dur;else ms+=dur;
    g.updateMatrixWorld(true);let lo=Infinity;
    for(let j=0;j<m.geometry.attributes.position.count;j++){m.getVertexPosition(j,v);v.applyMatrix4(m.matrixWorld);lo=Math.min(lo,v.y-12)}
    min=Math.min(min,lo);max=Math.max(max,lo);assert(Number.isFinite(lo))
   }
   results.push({look,face,verts:m.geometry.attributes.position.count,min:+min.toFixed(3),max:+max.toFixed(3),prepareMs:+first.toFixed(2),meanPoseMs:+(ms/24).toFixed(2)});
   assert(min>-.12&&max<.12,'ground contact');
  }
 }
 console.table(results)
})().catch(e=>{console.error(e);process.exitCode=1})
