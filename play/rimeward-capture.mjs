import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

const TAU = Math.PI * 2;
const anchors = [
 ['forearm+',.25,.51],['hand+',.23,.24],['upper+',.32,.61],
 ['chest',.65,.84],['head',.43,.54],['upper-',.32,.59],['forearm-',.25,.48],
 ['thigh+',.38,.74],['thigh-',.38,.74],['shin+',.29,.63],['shin-',.29,.63]
];
const clothOffsets = {chest:.1,head:.17};
const shards = new T.IcosahedronGeometry(1,0);
shards.userData.keep = true;

function crystal(material, radius, length, angle){
 const mesh = new T.Mesh(shards,material);
 mesh.renderOrder = 11;
 mesh.rotation.y = angle;
 mesh.scale.set(radius,length,radius*.78);
 return mesh;
}

export function makeRimeCapture(body){
 const bones = body.userData.bones;
 const statue = new T.MeshBasicMaterial({color:'#a8cfda'});
 const skin = [];
 body.traverse(part=>{if(part.isSkinnedMesh)skin.push({part,original:part.material})});
 const hoarfrost = new T.MeshBasicMaterial({color:'#edfbff',transparent:true,depthWrite:false,opacity:.94});
 const clearIce = new T.MeshPhongMaterial({
  color:'#61c9da',emissive:'#194b72',shininess:58,flatShading:true,
  transparent:true,opacity:.61,depthWrite:false
 });
 const edges = new T.MeshBasicMaterial({color:'#d8fbff',transparent:true,opacity:.82,depthWrite:false});
 const fracture = new T.MeshBasicMaterial({color:'#ed7e72',transparent:true,opacity:.93,depthWrite:false});
 const frost = [], shell = [], red = [];
 for(let i=0;i<anchors.length;i++){
  const [name,radius,length] = anchors[i],bone=bones[name];
  if(!bone)continue;
  const lift = clothOffsets[name]??-length*.57;
  const cap = crystal(clearIce,radius*(i===0?3.65:1.48),length*(i===0?2.05:1.7),.7+i);
  cap.position.set(i===0?.23:0,lift,i===0?.26:0);
  cap.visible = false;
  bone.add(cap);shell.push({i,mesh:cap});
  const flecks=[];
  for(let k=0;k<6;k++){
   const angle = (k+.3*i)*TAU/6;
   const spear = crystal(i%2 ? edges : hoarfrost,.061+(k%3)*.033,.17+(i+k)%4*.04,angle);
   spear.position.set(Math.cos(angle)*radius,lift+.13*Math.sin(i+k*2.1),Math.sin(angle)*radius);
   spear.rotation.z = Math.sin(angle)*.68;
   spear.updateMatrix();
   flecks.push(shards.clone().applyMatrix4(spear.matrix));
  }
  const crust=new T.Mesh(mergeGeometries(flecks),i%2?edges:hoarfrost);
  crust.renderOrder=11;crust.visible=false;
  bone.add(crust);frost.push({i,mesh:crust});
  for(const geometry of flecks)geometry.dispose();
  if(i>2)continue;
  for(let k=0;k<3;k++){
   const chip = new T.Mesh(shards,fracture);
   chip.position.set(.25+(k-1)*radius*1.05,lift+length*(.55-.69*k),radius*2.98);
   chip.scale.set(.051,length*.43,.026);
   chip.rotation.z = .42*(k%2 ? -1 : 1);
   chip.renderOrder = 12;
   chip.visible = false;
   bone.add(chip);red.push(chip);
  }
 }
 return {
  show(stage,burst=0){
   for(const {i,mesh} of frost)mesh.visible = stage>0&&(stage===1||i<3||stage>=3);
   for(const {i,mesh} of shell)mesh.visible = stage===3||stage===2&&i===0;
   for(const {part,original} of skin)part.material = stage===3 ? statue : original;
   fracture.opacity = .88*burst;
   for(const mesh of red)mesh.visible = stage===2&&burst>0;
  },
  counts(){
   return {frost:frost.filter(entry=>entry.mesh.visible).length,
    shell:shell.filter(entry=>entry.mesh.visible).length,
    cracks:red.filter(mesh=>mesh.visible).length};
  },
  dispose(){
   for(const {mesh} of frost){mesh.removeFromParent();mesh.geometry.dispose()}
   for(const {mesh} of shell)mesh.removeFromParent();
   for(const mesh of red)mesh.removeFromParent();
   for(const {part,original} of skin)part.material = original;
   for(const material of [hoarfrost,clearIce,edges,fracture,statue])material.dispose();
  }
 };
}
