// Ground contact comes from the actual skinned figure, not a fixed hip height.
// Sample extrema within each skin region once per outfit. Only the captain,
// only while rolling; no traversal of the world or allocation per frame.
import {Vector3} from 'three';
const samples=new WeakMap(),v=new Vector3(),pivot=new Vector3();
const dirs=[];for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++)for(let z=-1;z<=1;z++)if(x||y||z)dirs.push([x,y,z]);
function contacts(mesh){
 if(samples.has(mesh))return samples.get(mesh);
 const a=mesh.geometry.attributes,p=a.position,k=a.skinIndex,w=a.skinWeight,groups=new Map();
 for(let i=0;i<p.count;i++){
  const ww=[w.getX(i),w.getY(i),w.getZ(i),w.getW(i)],j=ww.indexOf(Math.max(...ww)),bone=k.getComponent(i,j);
  if(!groups.has(bone))groups.set(bone,dirs.map(()=>[-Infinity,0]));
  const g=groups.get(bone),x=p.getX(i),y=p.getY(i),z=p.getZ(i);
  for(let j=0;j<dirs.length;j++){const d=dirs[j],s=x*d[0]+y*d[1]+z*d[2];if(s>g[j][0])g[j]=[s,i]}
 }
 const out=[...new Set([...groups.values()].flat().map(q=>q[1]))];samples.set(mesh,out);return out
}
export function prepareRollPose(g){const m=g.children.find(o=>o.isSkinnedMesh);if(m)contacts(m)}
export function groundPose(g,y){
 const mesh=g.children.find(o=>o.isSkinnedMesh);if(!mesh)return;
 g.updateMatrixWorld(true);let lo=Infinity;
 for(const i of contacts(mesh)){mesh.getVertexPosition(i,v).applyMatrix4(mesh.matrixWorld);lo=Math.min(lo,v.y)}
 if(Number.isFinite(lo))g.position.y+=y-lo+.065
}
const mix=(x,y,a)=>x+(y-x)*a,clamp=x=>Math.max(0,Math.min(1,x));
const smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
const curve=[[0,0],[.12,.42],[.27,1.66],[.40,2.87],[.55,4.05],[.70,5.15],[.86,6.08],[1,Math.PI*2+.09]];
function rotation(p){let i=1;while(i<curve.length-1&&p>curve[i][0])i++;const a=curve[i-1],b=curve[i];return mix(a[1],b[1],smooth((p-a[0])/(b[0]-a[0])))}
export function rollPose(g,r,x,y,z){
 const b=g.userData.bones;if(!b)return;
 const mesh=g.children.find(o=>o.isSkinnedMesh);if(!mesh)return;
 const p=clamp(r.t/.44),a=rotation(p),fold=smooth(p/.20)*smooth((1-p)/.27);
 const plant=smooth((p-.68)/.22)*smooth((1-p)/.08),weight=smooth(p/.12)*smooth((1-p)/.08);
 const blend=(bone,rx,ry,rz)=>{bone.rotation.x=mix(bone.rotation.x,rx,weight);bone.rotation.y=mix(bone.rotation.y,ry,weight);bone.rotation.z=mix(bone.rotation.z,rz,weight)};
 b.hips.position.y=mix(b.hips.position.y,b.hips.userData.anchor.y-.2-.22*plant,weight);
 blend(b.hips,.34*fold,0,.10*fold);blend(b.chest,.68*fold+.35*plant,.15*fold,.28*fold);blend(b.head,.60*fold,0,-.19*fold);
 for(const k of ['-','+']){
  const s=k==='-'?-1:1;
  blend(b['thigh'+k],(-2.00+.16*s)*fold-.66*plant,0,s*.12*fold);
  blend(b['shin'+k],(2.48-.09*s)*fold+1.04*plant,0,0);
  blend(b['foot'+k],-.54*fold-.35*plant,0,0);
  blend(b['upper'+k],-1.18*fold-.38*plant,s*.14*fold,s*.24*fold);
  blend(b['forearm'+k],-1.48*fold-.55*plant,0,0);
  blend(b['hand'+k],.14*fold,0,s*.10*fold)
 }
 blend(b.scarf,.75*fold,0,.1*fold);blend(b.tip,.55*fold,0,.1*fold);
 if(b.cape){blend(b.cape,.78*fold,0,0);blend(b.hem,.42*fold,0,0)}
 // Rotate about the hip, then put the lowest point of the visible figure at the ground.
 g.rotation.set(0,Math.PI/2-r.a,0);g.rotateZ(.48*fold);g.rotateX(a);
 pivot.copy(b.hips.position).applyQuaternion(g.quaternion);g.position.set(x-pivot.x,y-pivot.y,z-pivot.z);
 groundPose(g,y);
}
