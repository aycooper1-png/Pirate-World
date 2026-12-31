import * as T from 'three';
import {REAL} from '../realism.js';
import {makeRimeFront} from './rimeward-front.mjs';

export const rimewardPerformanceModels={
 'ri-branch'(o){
  const group=new T.Group();
  group.name=o.id;
  let field;
  return {group,tick(cue,t,y,sample){
   if(!field){
    field=makeRimeFront({sweep:cue.sweep,water:cue.water,heading:cue.heading,seed:cue.seed,real:REAL},
     (x,z)=>{
      const wx=cue.x+x,wz=cue.z+z;
      if(!cue.water||islandAt(wx,wz))return sample(wx,wz)-y;
      return Math.max(.04,Play.sea?.wave?.(wx,wz,cue.at)?.h||0);
     });
    group.add(field.group);
   }
   field.update(cue.age);
  }};
 }
};

const layers=new WeakMap();
export function rimewardCaptain(){
 return (actor,active,time)=>{
  const head=actor?.userData.bones?.head;
  if(!head)return;
  let layer=layers.get(head);
  if(!layer&&active){
   const group=new T.Group(),g=new T.TetrahedronGeometry(.105);
   const frost=new T.MeshBasicMaterial({color:'#d6f8ff'});
   for(let i=0;i<17;i++){
    const a=i*1.96,mesh=new T.Mesh(g,frost);
    mesh.position.set(-.24-.17*Math.abs(Math.sin(a)),.15+.22*Math.cos(a),.24+.12*Math.sin(a));
    mesh.rotation.set(i*.71,a,i*.83);
    mesh.scale.set(.65,.65+i%3*.37,.67);
    group.add(mesh);
   }
   const air=new T.MeshBasicMaterial({color:'#d6faff',transparent:true,depthWrite:false,opacity:0});
   const planes=Array.from({length:4},(_,i)=>{
    const mesh=new T.Mesh(new T.IcosahedronGeometry(.23,1),air);
    mesh.renderOrder=11;
    group.add(mesh);return mesh;
   });
   head.add(group);layer={group,air,planes};layers.set(head,layer);
  }
  if(!layer)return;
  layer.group.visible=!!active;
  if(!active)return;
  const breath=(time%4.65)/1.55,show=Math.max(0,Math.min(1,breath*4,(1-breath)*2));
  layer.air.opacity=show*.18;
  for(let i=0;i<layer.planes.length;i++){
   const p=layer.planes[i],u=Math.max(0,breath-i*.105);
   p.visible=show>0;
   p.position.set(-.07-u*.16,.04+u*.12,.54+u*(1.27+i*.11));
   p.scale.set(.13+i*.20+u,.36+u*.64,.9+i*.23+u*.67);
  }
 };
}
