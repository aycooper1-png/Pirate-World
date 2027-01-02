import * as T from 'three';

const ivory='#fff8ed',copper='#f18c55';
const glow=(color,opacity,add=false)=>new T.MeshBasicMaterial({
 color,opacity,transparent:true,depthWrite:false,side:T.DoubleSide,
 blending:add?T.AdditiveBlending:T.NormalBlending,toneMapped:false
});
const mesh=(parent,geometry,material)=>{
 const object=new T.Mesh(geometry,material);
 parent.add(object);
 return object;
};
function lantern(o){
 const group=new T.Group();group.name=o.id;
 const core=mesh(group,new T.IcosahedronGeometry(.66,1),glow(ivory,.92,true));
 const outer=mesh(group,new T.OctahedronGeometry(.93,0),glow(copper,.48,true));
 const light=new T.PointLight('#adc9ff',40,18,2);group.add(light);
 return {group,tick(q,t){
  core.rotation.set(t*11,t*14,t*3);
  outer.rotation.set(-t*5,t*9,.56);
  core.material.opacity=.9*q.fade;outer.material.opacity=.51*q.fade;
  light.intensity=40*q.fade;
 }};
}
function body(o){
 const group=new T.Group(),rig=new T.Group();group.name=o.id;group.add(rig);
 const bones=[];
 function limb(a,b,w){
  const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A);
  const piece=new T.Group();rig.add(piece);piece.position.copy(A).lerp(B,.5);
  const length=d.length();
  piece.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());
  const shell=mesh(piece,new T.CylinderGeometry(w*.8,w,length*1.1,5),glow(copper,.77,true));
  const core=mesh(piece,new T.CylinderGeometry(w*.57,w*.72,length*1.03,5),glow(ivory,1,true));
  bones.push([shell,core]);
 }
 limb([0,2.32,0],[0,3.89,0],.61);
 for(const s of [-1,1]){
  limb([s*.53,3.61,0],[s*.88,2.77,-.45],.22);
  limb([s*.88,2.77,-.45],[s*1.15,2.48,-1.2],.19);
  limb([s*.27,2.34,0],[s*.44,1.26,s*.55],.24);
  limb([s*.44,1.26,s*.55],[s*.62,.27,s*.64],.22);
 }
 const head=mesh(rig,new T.IcosahedronGeometry(.54,1),glow(ivory,1,true));head.position.y=4.32;
 const halo=mesh(rig,new T.TorusGeometry(.77,.053,6,11),glow(copper,.6,true));halo.position.y=4.29;
 return {group,tick(q,t){
  rig.rotation.x=.19+(q.fold||0)*.73;
  rig.scale.y=q.lower===undefined?1-(q.fold||0)*.62:Math.max(.03,q.lower*.52);
  rig.scale.x=q.lower===undefined?1:.73;
  const fade=q.fade??1;
  head.material.opacity=fade;halo.rotation.set(t*7,.2,t*4);halo.material.opacity=fade*.63;
  bones.forEach(([rim,core],i)=>{
   core.material.opacity=fade*(.86+.14*Math.sin(t*23+i));
   rim.material.opacity=fade*(.49+.17*Math.sin(t*18+i*2.6));
  });
 }};
}
function dome(o){
 const group=new T.Group();group.name=o.id;
 const sphere=mesh(group,new T.SphereGeometry(1,32,15,0,Math.PI*2,0,Math.PI/2),glow('#dce6ff',.10,true));
 const rim=mesh(group,new T.TorusGeometry(1,.013,5,41),glow(copper,.23,true));
 rim.rotation.x=Math.PI/2;
 return {group,tick(q){
  const expand=3.1+19*Math.min(1,q.age*3.1);
  sphere.scale.set(expand,expand*.52,expand);
  rim.scale.setScalar(expand);
  sphere.material.opacity=q.fade*.09;
  rim.material.opacity=q.fade*.32;
 }};
}
function wake(o){
 const group=new T.Group();group.name=o.id;
 const sparks=new T.Group();group.add(sparks);
 const mark=mesh(group,new T.CircleGeometry(o.heavy?5.6:2.6,17),glow('#332334',.61));
 mark.rotation.x=-Math.PI/2;
 const n=o.heavy?18:10;
 const cracks=[];
 for(let i=0;i<n;i++){
  const a=i*2.39996,d=.64+(i%5)*.43+(o.heavy?1.1:0);
  const k=mesh(group,new T.PlaneGeometry(.065+.055*(i%3),d*1.57),glow(i%4?copper:ivory,.81));
  k.rotation.set(-Math.PI/2,0,a);k.position.set(Math.sin(a)*d*.66,.04+i*.002,Math.cos(a)*d*.66);
  const spark=mesh(sparks,new T.OctahedronGeometry(.105+.07*(i%3)),glow(i%3?copper:ivory,.94,true));
  cracks.push({k,spark,a,d});
 }
 return {group,tick(q,t){
  const age=q.age||0;
  mark.material.opacity=.49*q.fade*Math.min(1,age*18+.24);
  for(const {k,spark,a,d} of cracks){
   k.material.opacity=.81*q.fade**2;
   const r=d*(.38+age*2.6);
   spark.visible=age<.73;
   spark.position.set(Math.sin(a)*r,.23+Math.max(0,age*(7+d)-age*age*15),Math.cos(a)*r);
   spark.rotation.set(t*15+a,t*9,0);
   spark.material.opacity=Math.max(0,1-age/.72);
  }
 }};
}
export const copperPerformanceModels={
 'copper-lantern':lantern,
 'copper-body':body,
 'copper-wake':wake,
 'copper-echo-dome':dome
};

// Clip below a travelling waist line without changing the captain's outfit or
// collision. The normal player surface is restored by setting split to zero.
export function copperReformArt(){
 const rigs=new WeakMap();
 return (body,fraction)=>{
  if(!body)return;
  let clock=rigs.get(body);
  if(!clock&&fraction>0){
   clock={value:0};
   const copies=new Map();
   body.traverse(part=>{
    if(!part.isSkinnedMesh)return;
    const decorate=material=>{
     if(copies.has(material))return copies.get(material);
     const clone=material.clone(),base=material.customProgramCacheKey?.()||'';
     clone.customProgramCacheKey=()=>base+':copper-waist';
     clone.onBeforeCompile=(shader,renderer)=>{
      material.onBeforeCompile?.call(clone,shader,renderer);
      shader.uniforms.copperCut=clock;
      shader.vertexShader='varying float copperHeight;\n'+shader.vertexShader.replace('#include <project_vertex>',
       'copperHeight=transformed.y;\n#include <project_vertex>');
      shader.fragmentShader='varying float copperHeight;uniform float copperCut;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
       if(copperCut>.01){
        if(copperHeight<copperCut)discard;
        float silver=1.-smoothstep(copperCut,copperCut+.16,copperHeight);
        outgoingLight=mix(outgoingLight,vec3(1.0,.63,.28),silver);
       }
       #include <opaque_fragment>`);
     };
     copies.set(material,clone);return clone;
    };
    part.material=Array.isArray(part.material)?part.material.map(decorate):decorate(part.material);
   });
   rigs.set(body,clock);
  }
  if(clock)clock.value=Math.max(0,fraction||0)*2.9;
 };
}
