// Isolated art comparison, deliberately not loaded by the game.
import * as T from 'three';
import {captain as paintedCaptain} from './painted-cast/players.js';
import {captain as realCaptain} from './real-cast/players.js';
import {makeCrownback,poseCrownback,addCrownbackHybrid} from './play/crownback-mesh.js';
import {makeLanternstag,poseLanternstag} from './play/lanternstag-art.js';
import {cloudBird} from './play/cloudkeel-art.js';
import {makeEightwakeArms} from './play/eightwake-art.mjs';
import {halfStagLineup,wholeOctopusLineup} from './play/animal-lineup-shapes.mjs';

const shapes={box:new T.BoxGeometry(),ball:new T.IcosahedronGeometry(1,0),round:new T.IcosahedronGeometry(1,1),cylinder:new T.CylinderGeometry(1,1,1,10),cone:new T.ConeGeometry(1,1,9)};
class Batch{
 constructor(){this.v=[];this.c=[]}
 tri(a,b,c,color){const t=new T.Color(color);for(const p of [a,b,c]){this.v.push(...p);this.c.push(t.r,t.g,t.b)}}
 part(form,color,x,y,z,sx,sy,sz,angle=0){
  const g=shapes[form],p=g.attributes.position,q=g.index,m=new T.Object3D();
  m.position.set(x,y,z);m.scale.set(sx,sy,sz);
  if(typeof angle==='number')m.rotation.y=angle;else m.quaternion.copy(angle);
  m.updateMatrix();const n=q?q.count:p.count,t=new T.Color(color);
  for(let i=0;i<n;i++){this.v.push(...new T.Vector3().fromBufferAttribute(p,q?q.getX(i):i).applyMatrix4(m.matrix).toArray());this.c.push(t.r,t.g,t.b)}
 }
 bar(color,a,b,r){const v=new T.Vector3(...b).sub(new T.Vector3(...a)),l=v.length();this.part('cylinder',color,...a.map((x,i)=>(x+b[i])/2),r,l,r,new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),v.normalize()))}
 finish(){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(this.v,3));g.setAttribute('color',new T.Float32BufferAttribute(this.c,3));g.computeVertexNormals();return new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.78}))}
}
const coral='#bb5d52',swordMetal='#d9d8c7',brass='#b19459';
const cloth=new T.MeshStandardMaterial({color:coral,roughness:.9,side:T.DoubleSide});
function mesh(parent,geo,color,position,scale=[1,1,1]){
 const m=new T.Mesh(geo,new T.MeshStandardMaterial({color,roughness:.67}));m.position.set(...position);m.scale.set(...scale);parent.add(m);return m;
}
function sash(root,x,y,z,size,sx=1,sz=1){
 const band=new T.Mesh(new T.TorusGeometry(size,.13*size,8,38),cloth);
 band.rotation.x=Math.PI/2;band.scale.set(sx,sz,1);band.position.set(x,y,z);root.add(band);
 const v=new Float32Array([-.25*size,0,0,.25*size,0,0,.43*size,-.96*size,-.30*size,.08*size,-1.29*size,-.41*size,-.43*size,-.81*size,-.16*size]);
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(v,3));geo.setIndex([0,1,2,0,2,3,0,3,4]);geo.computeVertexNormals();
 const tail=new T.Mesh(geo,cloth);tail.position.set(x+size*.7,y,z-.35*size);tail.rotation.z=.42;root.add(tail);
}
function sword(parent,x,y,z,s=1,rotation=-.56){const g=new T.Group();g.position.set(x,y,z);g.scale.setScalar(s);g.rotation.z=rotation;parent.add(g);
 mesh(g,new T.BoxGeometry(.18,2.86,.10),swordMetal,[0,1.29,0]);
 const tip=mesh(g,new T.ConeGeometry(.12,.36,4),swordMetal,[0,2.90,0]);tip.rotation.y=Math.PI/4;
 mesh(g,new T.BoxGeometry(.62,.12,.20),brass,[0,-.17,0]);mesh(g,new T.CylinderGeometry(.11,.13,.55,9),'#3a302e',[0,-.48,0]);mesh(g,new T.SphereGeometry(.13,12,8),brass,[0,-.78,0]);return g;
}
function rest(real){const g=(real?realCaptain():paintedCaptain()).group,b=g.userData.bones;
 // Same captain and coral shape-mark in every row; weapon at the hip.
 sash(b.chest,0,1.56,.01,.43,.98,.83);
 return g;
}
function weapon(g){sword(g.userData.bones.hips,.69,-.23,-.36,.72,2.65)}
function crouch(g,f=.28){const b=g.userData.bones;
 b.chest.rotation.x=f;b.head.rotation.x=-.50*f;b.hips.position.y-=.24;
 for(const k of ['-','+']){b['thigh'+k].rotation.x=-.32;b['shin'+k].rotation.x=.55;b['foot'+k].rotation.x=-.23;
 b['upper'+k].rotation.set(-.49,0,k==='-'?-.26:.26);b['forearm'+k].rotation.x=-.48}
}
function talons(g){const b=g.userData.bones;
 for(const k of ['-','+']){
  mesh(b['shin'+k],new T.SphereGeometry(1,18,12),'#b58b60',[0,-.7,.04],[.19,.68,.17]);
  mesh(b['foot'+k],new T.SphereGeometry(1,14,10),'#a97747',[0,-.08,.21],[.26,.17,.51]);
  for(let i=-1;i<=1;i++){const claw=mesh(b['foot'+k],new T.ConeGeometry(.074,.32,9),'#302c35',[i*.14,-.10,.67]);claw.rotation.x=Math.PI/2;}
 }
 // Existing bird overlay has human sleeves; for silhouette, fold the
 // arms across the back, wings carry the visible gesture.
 b['upper-'].rotation.set(.58,-.14,-.61);b['upper+'].rotation.set(.58,.14,.61);
 b['forearm-'].rotation.x=-1.45;b['forearm+'].rotation.x=-1.45;
}
function halfArms(g){
 const rig=makeEightwakeArms(),b=g.userData.bones;
 const curves=Array.from({length:8},(_,i)=>{
  const a=(i+.35)*Math.PI/4,lower=i%2===0,r=lower?3.8:4.8;
  return Array.from({length:9},(_,j)=>{const u=j/8,angle=a+(i%2?.40:-.55)*u*u;
   return {x:.38*Math.sin(a)+Math.sin(angle)*r*u,z:-.05+Math.cos(angle)*r*u,
    y:3.65+(lower?-3.47:1.55)*u+(lower?.47:1.11)*Math.sin(Math.PI*u)}
  })
 });
 rig.pose(curves,null,0);g.add(rig.root);crouch(g,.36);
 b['upper+'].rotation.x=-.86;b['forearm+'].rotation.x=-.6;
}
const normalise=(g,measure,target)=>{
 g.updateMatrixWorld(true);const b=new T.Box3().setFromObject(g,true),size=b.getSize(new T.Vector3());
 const d=measure==='height'?size.y:Math.max(size.x,size.z);
 if(!Number.isFinite(d)||d<=0)throw new Error('invalid mesh bounds');
 g.scale.multiplyScalar(target/d);g.updateMatrixWorld(true);
 return g
};
export const names=['Crownback','Cloudkeel','Lanternstag','Eightwake'];
export function buildForm(row,form,real){
 let g;
 if(form===0){g=rest(real);weapon(g)}
 else if(form===1){
  g=rest(real);
  if(row===0){addCrownbackHybrid(g,!real);crouch(g,.65);sword(g.userData.bones['hand+'],0,-.15,.1,1,-1.6)}
  if(row===1){const wings=cloudBird(Batch,true);g.add(wings.group);wings.cloudBird(.35,{airborne:true},{kind:'idle',phase:0},0);crouch(g,.38);talons(g);weapon(g)}
  if(row===2){halfStagLineup(g,coral);g.userData.bones.chest.scale.set(1.21,1.1,1.16);g.userData.bones.head.scale.multiplyScalar(1.13);crouch(g,.44);sword(g.userData.bones['hand+'],0,.02,.09,1.18,-.75)}
  if(row===3){halfArms(g);sword(g.userData.bones['hand+'],.1,0,.1,1,-1.5)}
 }else if(row===0){const bear=makeCrownback(!real);poseCrownback(bear,'idle',.2);g=bear.group;sash(bear.head,0,-.75,-1.93,2.55,1.12,.83);mesh(bear.head,new T.SphereGeometry(1,16,12),coral,[2.48,-1.08,-1.63],[.28,1.47,.53]);sword(bear.back,2.1,5.2,-1.7,2.3,-.45)}
 else if(row===1){const bird=cloudBird(Batch,false);g=bird.group;bird.cloudBird(.60,{airborne:true},{kind:'idle',phase:0},0);sash(g,0,2.17,1.10,.66,.93,.94);sword(g,.5,2.45,-.25,.81,-.75)}
 else if(row===2){const stag=makeLanternstag();g=stag.root;poseLanternstag(stag,.2,false,null,{kind:'idle',phase:0});sash(stag.body,0,3.84,.95,.81,1,.96);sword(stag.body,.81,3.59,-.57,1,-.75)}
 else {g=wholeOctopusLineup(coral);sword(g,1.4,5.12,-.28,1.48,-.8)}
 // Only comparison sizing, not actual play scales: head/shoulder height
 // for upright forms, longest axis for swimming and flight.
 if(form===0)normalise(g,'height',6.6);
 if(form===1)normalise(g,row===1||row===3?'span':'height',row===1?17.8:row===3?12.5:9.3);
 if(form===2)normalise(g,row===0||row===2?'height':'span',row===0?19.1:row===2?15.4:row===1?27.0:24.0);
 g.rotation.y=row===1?.18:row===3?.26:-.64;
 g.updateMatrixWorld(true);
 const bbox=new T.Box3().setFromObject(g,true),centre=bbox.getCenter(new T.Vector3());
 g.position.set(-centre.x,-bbox.min.y,-centre.z);
 return g;
}
const renderer=new T.WebGLRenderer({antialias:true,alpha:false,preserveDrawingBuffer:true});
renderer.setSize(576,432,false);renderer.setPixelRatio(1);renderer.outputColorSpace=T.SRGBColorSpace;
renderer.toneMapping=T.ACESFilmicToneMapping;
const scene=new T.Scene();const key=new T.DirectionalLight(0xffe3b7,3.2),rim=new T.DirectionalLight(0x95c6ff,2.8);
key.position.set(8,17,12);rim.position.set(-10,7,-15);scene.add(key,rim,new T.HemisphereLight(0xfff2de,0x596477,2.2));
const camera=new T.OrthographicCamera(-16,16,12,-12,.1,100);
camera.position.set(0,33,43);camera.lookAt(0,7.5,0);
const floor=new T.Mesh(new T.PlaneGeometry(120,120),new T.MeshBasicMaterial({color:'#dcd8c6'}));floor.rotation.x=-Math.PI/2;floor.position.y=-.08;scene.add(floor);
const shadowInk=new T.MeshBasicMaterial({color:'#172b39',side:T.DoubleSide});
const models=[],stats=[];
for(let row=0;row<4;row++){
 for(let form=0;form<3;form++){
  const g=buildForm(row,form,document.documentElement.dataset.look==='real');
  const b=new T.Box3().setFromObject(g,true),size=b.getSize(new T.Vector3());
  const vertices=[];g.traverse(m=>{if(m.isMesh){vertices.push(m.geometry.attributes.position.count)}});
  stats.push({row,form,size:size.toArray(),min:b.min.y,vertices:vertices.reduce((a,b)=>a+b,0)});
  models.push(g);
 }
}
function draw(silhouette=false){
 scene.background=new T.Color(silhouette?'#e6e1d2':document.documentElement.dataset.look==='real'?'#c5d2d1':'#b8d3cf');
 floor.material.color.set('#d8d8cc');floor.visible=!silhouette;
 for(let i=0;i<models.length;i++){
  const model=models[i];scene.add(model);
  scene.overrideMaterial=silhouette?shadowInk:null;
  renderer.render(scene,camera);
  if(silhouette){
   const gl=renderer.getContext(),w=576,h=432,pixels=new Uint8Array(w*h*4);
   gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,pixels);
   let minX=w,minY=h,maxX=-1,maxY=-1,count=0;
   for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const at=(y*w+x)*4;
    if(pixels[at]+pixels[at+1]+pixels[at+2]>210)continue;
    minX=Math.min(minX,x);minY=Math.min(minY,y);maxX=Math.max(maxX,x);maxY=Math.max(maxY,y);count++;
   }
   stats[i].ink={minX,minY,maxX,maxY,count};
  }
  document.querySelectorAll('.art')[i].src=renderer.domElement.toDataURL('image/png');
  scene.remove(model);
 }
 scene.overrideMaterial=null;
 document.body.dataset.mode=silhouette?'outline':'colour';
}
window.lineupStats=stats;
draw();
document.querySelector('#outline').addEventListener('click',e=>{
 const outline=document.body.dataset.mode==='colour';e.currentTarget.setAttribute('aria-pressed',String(outline));draw(outline)
});
document.body.dataset.ready='yes';
