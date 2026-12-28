import * as T from 'three';

const ivory='#fff8df';
const material=(color,opacity,add=false)=>new T.MeshBasicMaterial({
 color,opacity,transparent:true,depthWrite:false,side:T.DoubleSide,
 blending:add?T.AdditiveBlending:T.NormalBlending,toneMapped:false
});

function ribbon(o){
 const group=new T.Group(),segments=o.rain?8:20,strips=o.rain?1:3;
 group.name=o.id;
 const pieces=[['#b5e7ff',.18,1.18],['#ffc292',.56,.88],[ivory,.99,.68]].map(([color,opacity,width])=>{
  const geometry=new T.BufferGeometry();
  const attribute=new T.BufferAttribute(new Float32Array(segments*strips*18),3).setUsage(T.DynamicDrawUsage);
  geometry.setAttribute('position',attribute);
  const mesh=new T.Mesh(geometry,material(color,opacity,width!==.68));
  mesh.renderOrder=7;mesh.frustumCulled=false;group.add(mesh);
  return {mesh,attribute,opacity,width};
 });
 return {group,tick(o,t,y){
  group.rotation.set(0,0,0);group.scale.set(1,1,1);
  const end=new T.Vector3(o.x2-o.x,o.y2-y,o.z2-o.z),axis=end.clone().normalize();
  const side=new T.Vector3().crossVectors(axis,Math.abs(axis.y)>.91?new T.Vector3(0,0,1):new T.Vector3(0,1,0)).normalize();
  const up=new T.Vector3().crossVectors(side,axis).normalize();
  const point=(u,lane)=>{
   const curve=Math.sin(Math.PI*u)*(o.bend||0);
   return end.clone().multiplyScalar(u)
    .addScaledVector(side,curve+Math.sin(u*9+t*8+lane*2.4)*lane*.14)
    .addScaledVector(up,Math.sin(Math.PI*u)*(lane*.47+.26*Math.sin(t*7+u*5)));
  };
  for(const [layer,{mesh,attribute,opacity,width}] of pieces.entries()){
   mesh.material.opacity=opacity*(o.fade??1);
   if(layer!==2)mesh.material.color.set(layer?(o.tint||'#ffd0a6'):'#b6e1ff');
   let cursor=0;
   for(let lane=o.rain?0:-1;lane<=(o.rain?0:1);lane++)for(let i=0;i<segments;i++){
    const u=i/segments,v=(i+1)/segments,A=point(u,lane),B=point(v,lane);
    const twist=u*2.6+t*1.35+lane*1.7;
    const across=side.clone().multiplyScalar(Math.cos(twist)).addScaledVector(up,Math.sin(twist));
    const w=s=>(o.width||1)*width*(.13+.87*Math.sin(Math.PI*s)**.66)*(lane===0?1:.25);
    const a=A.clone().addScaledVector(across,w(u)),b=A.clone().addScaledVector(across,-w(u));
    const c=B.clone().addScaledVector(across,w(v)),d=B.clone().addScaledVector(across,-w(v));
    for(const p of [a,b,c,c,b,d])attribute.setXYZ(cursor++,p.x,p.y,p.z);
   }
   attribute.needsUpdate=true;
  }
 }};
}

function flare(o){
 const group=new T.Group();
 group.name=o.id;
 const center=new T.Mesh(new T.IcosahedronGeometry(.64,1),material(ivory,.97,true));
 const skirts=new T.Group();
 group.add(center,skirts);
 for(let i=0;i<5;i++){
  const geo=new T.RingGeometry(.68+i*.07,.74+i*.07,6);
  const ring=new T.Mesh(geo,material(i%2?o.tint:ivory,.52,true));
  ring.rotation.set(i*.64,i*.91,i*.35);skirts.add(ring);
 }
 const local=new T.PointLight(o.spot?'#fff6dc':o.tint,o.spot?37:58,o.spot?13:16,2);if(!o.rain)group.add(local);
 return {group,tick(q,t){
  group.scale.setScalar(q.size||1);
  center.rotation.y=t*7;skirts.rotation.set(t*3.7,t*4.5,0);
  const fade=q.fade??1;
  local.intensity=(o.spot?37:58)*fade;
  center.material.opacity=.85*fade;
  for(const r of skirts.children)r.material.opacity=.62*fade;
 }};
}

function splash(o){
 const group=new T.Group();group.name=o.id;
 const ring=new T.Mesh(new T.RingGeometry(.78,1,28),material(o.tint||ivory,.8,true));
 const glow=new T.Mesh(new T.CircleGeometry(.81,28),material(ivory,.58,true));
 ring.rotation.x=glow.rotation.x=-Math.PI/2;ring.position.y=.045;glow.position.y=.04;
 group.add(ring,glow);
 return {group,tick(q){
  const r=.3+q.age*3.5;
  ring.scale.setScalar(r);glow.scale.setScalar(r*.74);
  ring.material.opacity=q.fade*.67;glow.material.opacity=q.fade*.35;
 }};
}
function prism(o){
 const group=new T.Group();
 group.name=o.id;
 const stone=new T.Mesh(new T.CylinderGeometry(.27,.5,.35,6),new T.MeshLambertMaterial({color:'#6c5d77'}));
 const metal=new T.Mesh(new T.TorusGeometry(.59,.07,6,6),new T.MeshLambertMaterial({color:'#cea75d'}));
 const glass=new T.Mesh(new T.OctahedronGeometry(.49,0),material(o.tint||ivory,.87));
 stone.position.y=-.46;glass.scale.set(1,1.38,.52);group.add(stone,metal,glass);
 return {group,tick(q,t){glass.rotation.y=t*1.3;metal.rotation.z=.2*Math.sin(t*2)}};
}

function image(o){
 const group=new T.Group();
 group.name=o.id;
 function bone(a,b,w){
  const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A);
  const m=new T.Mesh(new T.CylinderGeometry(w*.8,w,d.length(),6),material(o.tint,.48,true));
  m.position.copy(A).lerp(B,.5);
  m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());
  group.add(m);
 }
 const head=new T.Mesh(new T.IcosahedronGeometry(.45,1),material(ivory,.75,true));
 head.position.y=4.48;group.add(head);
 bone([0,2.45,0],[0,3.95,0],.49);
 for(const s of [-1,1]){
  bone([s*.44,3.63,0],[s*1.08,3.18,.5],.18);
  bone([s*1.08,3.18,.5],[s*1.33,3.62,.82],.14);
  bone([s*.25,2.5,0],[s*.57,1.15,s*.28],.25);
  bone([s*.57,1.15,s*.28],[s*.78,.09,s*.45],.17);
 }
 return {group,tick(q){for(const m of group.children)m.material.opacity=(q.fade??1)*(m===head?.76:.58)}};
}

export const daylaceModels={
 'daylace-ribbon':ribbon,
 'daylace-flare':flare,
 'daylace-splash':splash,
 'daylace-prism':prism,
 'daylace-image':image
};
