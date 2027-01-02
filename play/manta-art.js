import * as T from 'three';
import {wearHide} from './folds.mjs';

const solid=wearHide(new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),2,2,.7);
const lightEdge=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,transparent:true,depthWrite:false});
const dark=new T.MeshLambertMaterial({color:0x122532});
const iris=new T.MeshLambertMaterial({color:0x8da692});
const slit=new T.MeshLambertMaterial({color:0x53656a});
const pearl=new T.MeshLambertMaterial({color:0xb5d6c9});
const V=(x,y,z)=>new T.Vector3(x,y,z);
const {sin,cos,PI,pow}=Math;
const mix=(a,b,f)=>a+(b-a)*f;
const node=(root,g,m,x=0,y=0,z=0)=>{
 const mesh=new T.Mesh(g,m);
 mesh.position.set(x,y,z);
 root.add(mesh);
 return mesh;
};

function curve(root,points,radius,material){
 const path=new T.CatmullRomCurve3(points.map(p=>V(...p)));
 return node(root,new T.TubeGeometry(path,10,radius,6,false),material);
}

// Two sheets meet at the leading and trailing edges of the diamond. The
// shoulder is thick, while the outer fin stays narrow and light.
function membrane(root,side,lower,thin,coat,trim){
 const cross=10,steps=thin?5:11,start=thin?.82:0,end=thin?1:.82;
 const coords=[],colors=[],index=[],pattern=[];
 for(let s=0;s<=steps;s++)for(let j=0;j<=cross;j++){
  const u=mix(start,end,s/steps),q=j/cross;
  const x=side*u*4.5;
  const lead=1.95-1.10*u-1.54*u*u,trail=-2.22+1.74*sin(u*PI*.5)-.19*u*u;
  const z=mix(lead,trail,q);
  const camb=sin(q*PI)*pow(1-u,1.35);
  const y=(lower?-.34:.54)*camb+.17*pow(u,2.5)-.25*u*u*q;
  coords.push(x,y,z);
  pattern.push(u,q,y);
  const grain=.07*sin(x*8.3+q*9)+.04*cos(z*23+x*17);
  const edge=pow(u,3)*.63+(lower?.09:.06)*camb;
  const color=coat.clone().lerp(trim,Math.max(0,Math.min(1,edge+grain)));
  colors.push(color.r,color.g,color.b);
  if(thin)colors.push(mix(1,.48,pow((u-start)/(end-start),1.4)));
  if(s<steps&&j<cross){
   const a=s*(cross+1)+j,b=a+cross+1;
   if((side>0)===lower)index.push(a,a+1,b,b,a+1,b+1);
   else index.push(a,b,a+1,b,b+1,a+1);
  }
 }
 const geo=new T.BufferGeometry();
 const position=new T.Float32BufferAttribute(coords,3);
 position.setUsage(T.DynamicDrawUsage);
 geo.setAttribute('position',position);
 geo.setAttribute('color',new T.Float32BufferAttribute(colors,thin?4:3));
 geo.setAttribute('uv',new T.Float32BufferAttribute(pattern.flatMap((v,i)=>i%3===2?[]:[v]),2));
 geo.setIndex(index);
 geo.computeVertexNormals();
 const mesh=node(root,geo,thin?lightEdge:solid);
 mesh.frustumCulled=false;
 return {geo,position,pattern,side};
}

export function mantaArt({coat='#355b64',wing='#76a6a9',belly='#e0e4cf',seed=0}={}){
 const root=new T.Group(),fins=[];
 root.name='Sky manta';
 for(const side of [-1,1])for(const lower of [false,true])for(const thin of [false,true]){
  const color=new T.Color(lower?belly:coat),edge=new T.Color(lower?'#a9c9c1':wing);
  fins.push(membrane(root,side,lower,thin,color,edge));
 }
 // Cephalic fins curl forward beside the mouth. Below it are two rows
 // of five gill openings along the front half of the belly.
 curve(root,[[-.48,-.14,1.78],[-.21,-.20,1.89],[.21,-.20,1.89],[.48,-.14,1.78]],.048,dark);
 for(const side of [-1,1]){
  curve(root,[[side*.61,.04,1.66],[side*.75,-.04,1.99],[side*.91,-.11,2.23],[side*.84,.06,2.52]],.108,pearl);
  node(root,new T.SphereGeometry(.129,10,7),iris,side*.82,.105,1.60);
  node(root,new T.SphereGeometry(.087,9,6),dark,side*.87,.124,1.67);
  for(let i=0;i<5;i++){
   const x=side*(.45+i*.038),z=.98-i*.23,y=-.32-i*.012;
   curve(root,[[x,y,z],[x+side*.19,y-.012,z-.10],[x+side*.36,y+.012,z-.14]],.027,slit);
  }
 }
 const tail=[],previous=V(0,0,0),point=V(0,0,0),direction=V(0,0,0),up=V(0,1,0);
 for(let i=0;i<11;i++){
  const taper=mix(.116,.012,i/10);
  tail.push(node(root,new T.CylinderGeometry(taper*.84,taper,1,5),dark));
 }
 root.userData.mantaTick=(time,effort=0)=>{
  const phase=time*1.62+seed;
  for(const {geo,position,pattern,side} of fins){
   const coords=position.array;
   for(let i=0;i<pattern.length;i+=3){
    const u=pattern[i],q=pattern[i+1],rise=pow(u,1.63);
    const pulse=sin(phase-u*2.8-q*.7+side*.13);
    coords[i+1]=pattern[i+2]+rise*(.78+effort*.55)*pulse+.36*pow(u,5);
   }
   position.needsUpdate=true;
   geo.computeVertexNormals();
  }
  previous.set(0,.02,-2.18);
  tail.forEach((segment,i)=>{
   const u=(i+1)/tail.length;
   point.set(.59*u*u*sin(phase-u*4.2),.32*u*sin(phase-u*4.5)-.12*u,-2.18-4.15*u);
   direction.subVectors(point,previous);
   segment.position.copy(previous).addScaledVector(direction,.5);
   segment.scale.y=direction.length()+.018;
   segment.quaternion.setFromUnitVectors(up,direction.normalize());
   previous.copy(point);
  });
 };
 root.userData.mantaTick(0);
 return root;
}

const formation=[
 [1.05,0,0,0],[.74,-19,33,-5],[.52,17,41,-7],[.42,-28,69,-10],[.59,20,77,-3]
];
export function skyMantaSchool(scene){
 const school=new T.Group();
 school.name='Sky manta school';
 scene.add(school);
 const point=V(0,0,0);
 const rays=formation.map(([size,x,z,y],i)=>{
  const ray=mantaArt({seed:i*.72,coat:i%2?'#345a68':'#345b5e',wing:i%2?'#82a3b7':'#8eb4af'});
  ray.scale.setScalar(size*4.1);
  school.add(ray);
  return {ray,x,z,y};
 });
 return {
  group:school,
  update(time,clearance){
   school.updateMatrixWorld(false);
   for(const [i,{ray,x,z,y}] of rays.entries()){
    ray.position.set(x+3.4*sin(time*.48-i),y+3*sin(time*.68-i*.74),z+3*cos(time*.46+i));
    if(clearance){
     point.copy(ray.position).applyMatrix4(school.matrixWorld);
     ray.position.y+=Math.max(0,clearance(point.x,point.z)-point.y);
    }
    ray.rotation.z=.095*sin(time*.79-i);
    ray.userData.mantaTick(time);
   }
  }
 };
}
