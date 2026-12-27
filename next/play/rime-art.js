import * as T from 'three';

// Three drawn pieces: the glassy outer shell, a blue core and pale cracks.
export function rimeBody(){
 const group=new T.Group();
 const ice=new T.IcosahedronGeometry(1,0);
 const position=ice.attributes.position;
 for(let i=0;i<position.count;i++){
  const x=position.getX(i),y=position.getY(i),z=position.getZ(i);
  position.setXYZ(i,x*(1.94-.28*z),1.62+Math.max(-.7,y)*2.05,z*2.86+y*.52);
 }
 ice.computeVertexNormals();
 const shell=new T.Mesh(ice,new T.MeshPhongMaterial({
  color:'#a5e1f4',emissive:'#183958',shininess:82,flatShading:true,transparent:true,
  opacity:.68,depthWrite:false,side:T.DoubleSide
 }));
 shell.renderOrder=3;
 const core=new T.Mesh(new T.IcosahedronGeometry(1,0),new T.MeshPhongMaterial({
  color:'#2772a5',emissive:'#113656',shininess:27,flatShading:true
 }));
 core.scale.set(1.16,1.19,1.76);
 core.position.set(0,1.25,-.26);
 const cracks=new T.LineSegments(new T.EdgesGeometry(ice,25),new T.LineBasicMaterial({
  color:'#d2f9ff',transparent:true,opacity:.77,depthWrite:false
 }));
 cracks.renderOrder=4;
 group.add(core,shell,cracks);
 return {group,rime:true}
}
