// Visual-only staged transformation. Never selects a power, changes collision,
// spends Balance or changes save state. The eventual caller owns commit timing.
import * as T from 'three';
import {addCrownbackHybrid,makeCrownback,poseCrownback} from './crownback-mesh.js';
const clamp=x=>Math.max(0,Math.min(1,x));
const ease=(a,b,x)=>{const u=clamp((x-a)/(b-a));return u*u*(3-2*u)};
const lerp=(a,b,u)=>a+(b-a)*u;
export const changeDuration=.92;
export function changeBeat(progress,from,to){
 if(![0,1,2].includes(from)||![0,1,2].includes(to)||Math.abs(from-to)!==1)throw new Error('Adjacent form change required');
 const p=clamp(progress),growing=to>from,u=growing?p:1-p;
 const gather=ease(0,.22,p)*(1-ease(.73,.99,p));
 const core=ease(.16,.51,u),shoulders=ease(.24,.59,u),arms=ease(.33,.68,u);
 const haunch=ease(.40,.73,u),face=ease(.48,.79,u);
 return {p,u,from,to,growing,core,shoulders,arms,haunch,face,
  gather,crest:ease(.57,.79,p)*(1-ease(.87,1,p)),
  dust:ease(.44,.63,p)*(1-ease(.66,1,p))};
}
const boneGroup=name=>name==='head'?'face':name.startsWith('upper')?'shoulders':name.startsWith('forearm')||name.startsWith('hand')?'arms':name.startsWith('thigh')||name.startsWith('shin')||name.startsWith('foot')?'haunch':'core';
export function buildCrownbackChange(captain,painted){
 const hero=captain.group??captain,b=hero.userData.bones;
 const original=Object.fromEntries(Object.entries(b).map(([k,v])=>[k,{position:v.position.clone(),rotation:v.rotation.clone(),scale:v.scale.clone()}]));
 const humanScale=hero.scale.clone(),hybrid=addCrownbackHybrid(hero,painted);
 const hybridScale=hero.scale.clone();
 const hybridBone=Object.fromEntries(Object.entries(b).map(([k,v])=>[k,v.scale.clone()]));
 const fur=hybrid.fur.map(m=>({m,s:m.scale.clone(),section:boneGroup(m.parent.name)}));
 hybrid.show(false);
 const bear=makeCrownback(painted),root=new T.Group();root.add(hero,bear.group);
 const cloth=new T.MeshStandardMaterial({color:'#c35649',roughness:.94,side:T.DoubleSide});
 const drape=new T.CatmullRomCurve3([[-3.9,3.35,7.5],[-3.8,2.85,9.05],[-2.55,2.15,10.45],[0,1.90,10.96],[2.55,2.15,10.45],[3.8,2.85,9.05],[3.9,3.35,7.5]].map(v=>new T.Vector3(...v)));
 const scarfVertices=[],scarfFaces=[];
 for(let i=0;i<=28;i++){const q=drape.getPoint(i/28),w=.42+.1*Math.sin(i*.74);scarfVertices.push(q.x,q.y-w,q.z,q.x,q.y+w,q.z);if(i<28){let j=i*2;scarfFaces.push(j,j+1,j+2,j+1,j+3,j+2)}}
 const scarfGeo=new T.BufferGeometry();scarfGeo.setAttribute('position',new T.Float32BufferAttribute(scarfVertices,3));scarfGeo.setIndex(scarfFaces);scarfGeo.computeVertexNormals();
 bear.back.add(new T.Mesh(scarfGeo,cloth));
 const tail=new T.Mesh(new T.BoxGeometry(.68,2.3,.20),cloth);
 tail.position.set(3.89,1.70,9.34);tail.rotation.set(-.24,.38,.30);bear.back.add(tail);
 const haft=new T.Group();haft.position.set(2.45,5.1,-2.5);haft.rotation.set(.24,0,-.72);bear.back.add(haft);
 const steel=new T.Mesh(new T.BoxGeometry(.31,5.9,.19),new T.MeshStandardMaterial({color:'#c5c5b4',roughness:.31,metalness:.65}));
 steel.position.y=1.9;haft.add(steel);
 const grip=new T.Mesh(new T.BoxGeometry(.40,1.2,.4),new T.MeshStandardMaterial({color:'#382f2c'}));grip.position.y=-1.61;haft.add(grip);
 const cross=new T.Mesh(new T.BoxGeometry(1.2,.20,.27),new T.MeshStandardMaterial({color:'#c09d53',metalness:.4}));cross.position.y=-.95;haft.add(cross);

 // Dust follows planted feet; pooled and deterministic. Gold tones are
 // original palette, not a screen-covering flash.
 const n=42,disks=[];
 const material=new T.MeshBasicMaterial({color:'#a78360',transparent:true,opacity:.0,depthWrite:false});
 const geometry=new T.IcosahedronGeometry(1,0);
 for(let j=0;j<n;j++){const m=new T.Mesh(geometry,material.clone());root.add(m);disks.push(m)}
 const floor=new T.Box3();
 function seat(group){group.position.y=0;group.updateMatrixWorld(true);floor.setFromObject(group,true);if(!Number.isFinite(floor.min.y))throw new Error('invalid transformation floor');group.position.y=-floor.min.y}
 function heroPose(k,pose){
  hero.visible=true;bear.group.visible=false;
  hero.scale.copy(humanScale).lerp(hybridScale,k.core).multiplyScalar(1+.22*k.core);
  for(const [name,rest] of Object.entries(original)){
   const bone=b[name];bone.position.copy(rest.position);bone.rotation.copy(rest.rotation);bone.scale.copy(rest.scale).lerp(hybridBone[name],k[boneGroup(name)]);
  }
  for(const {m,s,section} of fur){
   const growth=k[section];m.visible=growth>.008;m.scale.copy(s).multiplyScalar(Math.max(.008,growth));
  }
  const crouch=pose.gather,weight=k.core;
  b.hips.position.y-=.78*crouch+.36*weight;
  b.chest.rotation.x+=.68*crouch+.47*weight;
  b.head.rotation.x-=.43*crouch+.24*weight;
  for(const sk of ['-','+']){
   const side=sk==='-'?-1:1;
   b['thigh'+sk].rotation.x-=.43*crouch+.18*weight;
   b['shin'+sk].rotation.x+=.86*crouch+.24*weight;
   b['foot'+sk].rotation.x-=.39*crouch;
   b['upper'+sk].rotation.set(-.64*crouch-.41*weight,.10*side*crouch,-side*(.10+.22*weight));
   b['forearm'+sk].rotation.x-=.52*crouch+.28*weight;
  }
  seat(hero)
 }
 function bearPose(growth,pose){
  hero.visible=false;bear.group.visible=true;
  const g=bear.group;
  // Root expansion begins after the crouched hybrid has shifted down.
  // Long axis grows before its final massive height; no cancelling the
  // planted paws by moving the actor forward on screen.
  g.scale.set(lerp(.37,1,ease(.0,.67,growth)),lerp(.42,1,ease(.14,.83,growth)),lerp(.29,1,ease(.0,.59,growth)));
  poseCrownback(bear,'change',ease(.24,.85,growth));
  // Existing posed leg sockets keep the four paws attached. A short roar
  // is the peak in the last quarter, with a grounded follow-through.
  if(growth>.76&&pose.growing){
   const tail=clamp((growth-.76)/.24);poseCrownback(bear,'roar',lerp(.14,1,tail))
  }
  seat(g)
 }
 function update(progress,from=0,to=1){
  const k=changeBeat(progress,from,to),full=Math.max(from,to)===2;
  if(!full)heroPose(k,k);
  else{
   const u=k.u;
   if(u<.38){const a=ease(0,.38,u);heroPose({core:1,shoulders:1,arms:1,haunch:1,face:1},{...k,gather:lerp(k.gather,1,a)})}
   else{bearPose(clamp((u-.38)/.62),k)}
  }
  for(let i=0;i<disks.length;i++){
   const m=disks[i],f=i/disks.length,a=(i*2.399963)%Math.PI/2+f*Math.PI*2;
   const amount=k.dust,range=full?9.4:3.2,r=range*(.25+ease(.40,1,k.p)*.90)+.35*Math.sin(i*3.2);
   m.visible=amount>.008;
   m.position.set(Math.cos(a)*r,.07+(i%4)*.18+amount*(.12+(i%3)*.14),Math.sin(a)*r);
   m.scale.set((.23+f*.42)*(full?1.9:1),(.12+amount*.30)*(full?1.8:1),(.36+f*.23)*(full?1.9:1));m.material.opacity=.55*amount*(.70+.3*Math.cos(i*1.1));
  }
  return k;
 }
 update(0,0,1);
 return {root,hero,bear,update,particles:disks};
}
