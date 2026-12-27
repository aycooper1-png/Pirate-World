// Real three.js shader/pass wiring + geometric shadow checks; no browser.
(async()=>{
const assert=require('node:assert/strict'),T=await import('three');
const {shadowOffset,depthWeight}=await import('./light-math.js');
const {createLightControls}=await import('./light-controls.js');
const {photoFrame}=await import('./realism.js');
let samples=0,max=0;
for(const size of [512,1024,2048])for(let i=0;i<2000;i++){
 const light=new T.Vector3(Math.sin(i*.719),.33+Math.cos(i*.28)**2,Math.cos(i*.719)).normalize(),right=new T.Vector3().crossVectors(new T.Vector3(0,1,0),light).normalize(),up=new T.Vector3().crossVectors(light,right);
 const p=new T.Vector3(Math.sin(i*.57)*250000,Math.cos(i)*1000,Math.cos(i*.81)*250000),texel=188/size;
 const d=new T.Vector3(...shadowOffset(...p.toArray(),...light.toArray(),texel));
 const v=p.clone().add(d),diff=Math.max(Math.abs(v.dot(right)/texel-Math.round(v.dot(right)/texel)),Math.abs(v.dot(up)/texel-Math.round(v.dot(up)/texel)));
 max=Math.max(max,diff);assert(diff<1e-7);assert(Math.abs(d.dot(light))<1e-10);assert(d.length()<=texel*.707107);samples++;
}
assert.deepEqual(shadowOffset(2,3,4,0,1,0,.1),[0,0,0]);
for(const depth of [2,8,50,140,300]){assert.equal(depthWeight(depth,depth),1);assert.equal(depthWeight(depth,depth*2),0);assert(depthWeight(depth,depth+.05)>.95)}
const light=createLightControls('',true),renders=[];
let target=null;
const renderer={domElement:{width:844,height:390},info:{reset(){}},setRenderTarget:t=>{target=t},render(scene,cam){renders.push({scene,target})}};
const sc=new T.Scene(),cam=new T.PerspectiveCamera(),u={value:0},draw=photoFrame(renderer,sc,cam,u,u,u,light);
draw();assert.equal(renders.length,3);assert.equal(renders[1].target.width,422);assert.equal(renders[1].target.height,195);assert.equal(renders[2].target,null);
assert(renders[1].scene.children[0].material.fragmentShader.includes('shade'));assert(renders[2].scene.children[0].material.fragmentShader.includes('softenedAO'));
renderer.domElement.width=390;renderer.domElement.height=844;renders.length=0;draw();assert.equal(renders[1].target.width,195);assert.equal(renders[1].target.height,422);
light.setMode('lite');renders.length=0;draw();assert.equal(renders.length,2);assert.equal(light.roughness.value,0);assert.equal(light.transmission.value,0);
light.setMode('ultra');renders.length=0;draw();assert.equal(renders.length,3);
console.log(samples+' snapped light-space projections, max error '+max.toExponential(3)+'; depth edge tests and real render target/pass routing (both sizes + Lite/Ultra) pass.');
})().catch(e=>{console.error(e);process.exitCode=1})
