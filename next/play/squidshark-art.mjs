// Original abyssal shark with three continuous, independently posed sucker
// tails. The sea brain supplies the leap, aim and exposed-belly state.
import * as T from 'three';
import {wearHide} from './folds.mjs';
const {sin,cos,PI,max,min}=Math,clamp=x=>max(0,min(1,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)};
const c=new T.Color(),D=new T.Color('#142d3f'),M=new T.Color('#396878'),B=new T.Color('#c3c2a4'),E=new T.Color('#73b6ae');
const vec=(x,y,z)=>new T.Vector3(x,y,z);
const skin=()=>wearHide(new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),1,10);
function bodyGeo(){
 // Cross-sections run from the broad neck to the flattened nose (+z).
 const sections=[[-6.6,.1,.22,.25],[-5.4,.05,1.3,1.1],[-3.8,0,2.55,1.94],[-1.1,.18,3.24,2.28],[1.4,.23,3.30,2.14],[3.5,.33,2.75,1.64],[5.4,.38,1.84,.94],[6.65,.32,.56,.40],[6.9,.32,.08,.06]],N=32,R=24;
 const curve=new T.CatmullRomCurve3(sections.map(([z,y,x,h])=>vec(z,y,x))),heights=new T.CatmullRomCurve3(sections.map(([z,y,x,h])=>vec(z,h,0)));
 const pos=[],cols=[],uv=[],ix=[];
 for(let i=0;i<=N;i++){const u=i/N,q=curve.getPoint(u),h=heights.getPoint(u).y;for(let j=0;j<=R;j++){const a=j/R*2*PI,v=cos(a);pos.push(sin(a)*q.z,q.y+h*v,q.x);c.copy(v>0?D:M).lerp(v>0?M:B,v>0?1-v:clamp((-v-.18)*1.5));if(v<.1&&v>-.36)c.lerp(E,.28+.2*sin(q.x*1.3));c.multiplyScalar(.92+.08*sin(i*1.91+j*.76));cols.push(c.r,c.g,c.b);uv.push(j/R,u);if(i<N&&j<R){const a=i*(R+1)+j,b=a+1;ix.push(a,b,a+R+1,b,b+R+1,a+R+1)}}}
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('color',new T.Float32BufferAttribute(cols,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(ix);geo.computeVertexNormals();return geo;
}
const mesh=(g,geo,mat,p,s)=>{const m=new T.Mesh(geo,mat);if(p)m.position.fromArray(p);if(s)m.scale.fromArray(s);g.add(m);return m};
// Repeated rigid details share geometry/material while keeping the exact old
// local transforms. Jaw teeth are a separate batch under the animated jaw.
function details(parent,name,geo,mat,poses){
 const batch=new T.InstancedMesh(geo,mat,poses.length),o=new T.Object3D();batch.name=name;
 poses.forEach(({p,s=[1,1,1],r=[0,0,0]},i)=>{o.position.fromArray(p);o.scale.fromArray(s);o.rotation.set(...r);o.updateMatrix();batch.setMatrixAt(i,o.matrix)});
 batch.instanceMatrix.needsUpdate=true;batch.computeBoundingBox();batch.computeBoundingSphere();parent.add(batch);return batch;
}
const mat=(color)=>new T.MeshLambertMaterial({color,side:T.DoubleSide});
function fin(g,points,ink){
 const geometry=new T.BufferGeometry();const [a,b,c,d,e]=points,thick=points.every(p=>Math.abs(p.x)<.001)?vec(.16,0,0):vec(0,.12,0),p=points.flatMap(p=>p.toArray()),back=points.flatMap(p=>p.clone().sub(thick).toArray());
 geometry.setAttribute('position',new T.Float32BufferAttribute([...p,...back],3));geometry.setIndex([0,1,3,1,2,3,0,3,4,5,8,6,6,8,7,5,9,8,0,5,1,1,5,6,1,6,2,2,6,7,2,7,3,3,7,8,3,8,4,4,8,9,4,9,0,0,9,5]);geometry.computeVertexNormals();return mesh(g,geometry,ink)
}
const count=29,sides=12;function tail(group,color,inner,ivory){
 const g=new T.BufferGeometry(),p=new T.BufferAttribute(new Float32Array(count*sides*3),3),col=[],uv=[],ix=[];
 p.setUsage(T.DynamicDrawUsage);
 for(let i=0;i<count;i++)for(let j=0;j<sides;j++){const a=i*sides+j,b=i*sides+(j+1)%sides;c.copy(color).lerp(inner,clamp(-cos(j/sides*2*PI)*.93)).multiplyScalar(.87+.13*sin(i*2+j));col.push(c.r,c.g,c.b);uv.push(j/sides,i/(count-1));if(i<count-1)ix.push(a,b,a+sides,b,b+sides,a+sides)}
 g.setAttribute('position',p);g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);
 const m=mesh(group,g,skin());m.frustumCulled=false;
 const cups=new T.InstancedMesh(new T.TorusGeometry(1,.21,5,10),ivory,18);cups.instanceMatrix.setUsage(T.DynamicDrawUsage);cups.frustumCulled=false;group.add(cups);
 const dummy=new T.Object3D(),axis=vec(0,0,1),tangent=vec(0,0,0),side=vec(0,0,0),normal=vec(0,0,0),v=vec(0,0,0),up=vec(0,1,0),ps=[];
 return {m,cups,pose(i,t,attack,belly){
  ps.length=0;let s=i-1;for(let j=0;j<count;j++){const u=j/(count-1),wave=sin(t*3-u*7+i*.8),spread=(1.4+5*ease(u))*s,coiling=attack*sin(u*PI)*.7;
   ps.push(vec(spread+wave*(.25+u*1.75)+sin(u*PI)*s*coiling,-.4+(u*3.5*sin(t*2.4-u*5+i*.7))*(1-belly*.35)+attack*4*sin(u*PI),-5.0-u*(15-2*attack)+attack*2.8*u*u))}
  for(let j=0;j<count;j++){const u=j/(count-1),r=(1.28*(1-u)**.82+.03);tangent.copy(ps[min(count-1,j+1)]).sub(ps[max(0,j-1)]).normalize();side.crossVectors(up,tangent).normalize();if(side.lengthSq()<.001)side.set(1,0,0);normal.crossVectors(tangent,side).normalize();
   for(let k=0;k<sides;k++){const a=k/sides*2*PI;v.copy(ps[j]).addScaledVector(normal,cos(a)*r).addScaledVector(side,sin(a)*r);p.setXYZ(j*sides+k,v.x,v.y,v.z)}
   if(j>1&&j<20&&j%2===0){for(let k=0;k<2;k++){const direction=normal.clone().multiplyScalar(-.88).addScaledVector(side,k?.45:-.45).normalize();dummy.position.copy(ps[j]).addScaledVector(direction,r*.95);dummy.quaternion.setFromUnitVectors(axis,direction);dummy.scale.setScalar(r*.29);dummy.updateMatrix();cups.setMatrixAt((j/2-1)*2+k,dummy.matrix)}}
  }p.needsUpdate=true;g.computeVertexNormals();cups.instanceMatrix.needsUpdate=true;
 }};
}
export function squidSharkArt(){
 const group=new T.Group(),root=new T.Group(),jaw=new T.Group(),body=mesh(root,bodyGeo(),skin());group.name='Squid shark: three-tailed abyssal hunter';group.add(root);root.add(jaw);
 const dark=mat('#152936'),pale=mat('#a6aa91'),blue=mat('#406e80'),finmat=mat('#244a5c'),mouth=mat('#100c1a'),tooth=mat('#fff0ca'),eyeM=new T.MeshBasicMaterial({color:'#c4f6b1'}),pupilM=mat('#051015'),glowM=new T.MeshBasicMaterial({color:'#a3f7e5'}),sphere=new T.SphereGeometry(1,18,12),ivory=mat('#d49b85');
 jaw.position.set(0,-.93,1.8);mesh(jaw,sphere,pale,[0,-.14,2.05],[2.04,.66,2.38]);mesh(jaw,sphere,mouth,[0,.25,2],[1.92,.16,2.02]);mesh(root,sphere,mouth,[0,-.87,3.83],[1.96,.34,2.0]);
 const teeth=new T.ConeGeometry(.12,.68,6),upper=[],lower=[],gills=[],lights=[];
 for(const s of [-1,1]){
  const shoulder=new T.Group();shoulder.position.set(s*2.65,-.05,-.65);root.add(shoulder);const z=s;
  fin(shoulder,[[0,0,2.5],[s*2.45,.03,.6],[s*6.3,-.2,-3.7],[s*2.3,0,-2.9],[0,0,-1.8]].map(q=>vec(...q)),finmat);shoulder.name='pectoral '+s;
  mesh(root,sphere,dark,[s*2.48,1.04,3.4],[.56,.50,.64]);mesh(root,sphere,eyeM,[s*2.78,1.04,3.52],[.22,.29,.32]);mesh(root,sphere,pupilM,[s*2.93,1.04,3.57],[.07,.17,.15]);
  for(let i=0;i<5;i++){gills.push({p:[s*(2.99-i*.09),.18,-1.55+i*.49],r:[-.24,0,s*.25]})}
  for(let i=0;i<7;i++){let x=s*(.53+i*.22),z=5.25-i*.24;upper.push({p:[x,-.89,z],s:[1,.67+.04*i,1],r:[PI,0,0]});lower.push({p:[x,-.02,z-1.8],s:[.88,.59,.88]});}
 }
 // Tall swept dorsal sail, two smaller stabilisers, lateral light freckles.
 fin(root,[[0,2,-.7],[0,5.4,-2.5],[0,3.4,-5.4],[0,1.2,-4.8],[0,1.9,-2.6]].map(q=>vec(...q)),blue);
 for(let i=0;i<10;i++)for(const s of [-1,1]){const u=i/9,z=-4.6+u*7.2,x=s*(1.7+sin(u*PI)*1.52);lights.push({p:[x,.82,z],s:[.07,.10+.035*sin(i),.16]})}
 details(root,'upper teeth',teeth,tooth,upper);details(jaw,'lower teeth',teeth,tooth,lower);
 details(root,'gill ribs',new T.CapsuleGeometry(.073,1.23,3,6),dark,gills);details(root,'lateral freckles',sphere,glowM,lights);
 const lure=new T.Group();lure.position.set(0,1.4,5.65);root.add(lure);
 const stem=new T.TubeGeometry(new T.CatmullRomCurve3([vec(0,0,0),vec(.1,1.4,.4),vec(.15,2.7,1.2),vec(.05,1.4,2.0)]),18,.14,7,false);mesh(lure,stem,blue);const bulb=mesh(lure,sphere,glowM,[.05,1.4,2],[.38,.31,.38]),halo=mesh(lure,sphere,new T.MeshBasicMaterial({color:'#7debdc',transparent:true,opacity:.19,depthWrite:false}),[.05,1.4,2],[.69,.63,.69]);
 const tails=Array.from({length:3},()=>tail(root,new T.Color('#203b56'),new T.Color('#a46e74'),ivory));
 return {group,seaMonster(o,t){const wind=clamp(o.wind||0),belly=o.mode==='belly'?1:0,attack=o.mode==='aim'?wind:0;
  root.position.y=belly?1.3:0;root.rotation.z=belly?PI+.1*sin(t*2):.08*sin(t*2.7)*(1-attack);root.rotation.x=o.mode==='aim'?-.23*(wind*2-1):.07*sin(t*2);
  jaw.rotation.x=(.08+.54*wind)*(belly?.45:1);lure.rotation.x=.15*sin(t*4);bulb.scale.setScalar(.29+.1*sin(t*9)**2);halo.scale.setScalar(.62+.12*sin(t*9)**2);
  for(const s of [-1,1])root.getObjectByName('pectoral '+s).rotation.z=s*(.08*sin(t*4)+.27*attack);
  tails.forEach((tail,i)=>tail.pose(i,t,attack,belly));
 }};
}
