import * as T from 'three';
import {pelt} from '../fauna.js';
import {wearHide} from './folds.mjs';

const {sin,cos,PI,hypot}=Math;
const rings=44,sides=12;
const deep='#143239',skin='#449181',belly='#929e72',horn='#b4a582',ink='#142126',amber='#e1b059';

function drawMesh(group,Batch,model){
 const batch=new Batch();
 model(batch);
 group.add(batch.finish());
}

function serpentHead(Batch){
 const head=new T.Group(),jaw=new T.Group();
 head.add(jaw);
 jaw.position.set(0,-.7,-1.1);
 drawMesh(head,Batch,b=>{
  pelt(b,'z',[[0,-.1,-2.8,.85,.79],[0,.22,-1.9,1.64,1.04],
   [0,.39,-.54,2.06,1.22],[0,.28,.8,1.66,.94],[0,.08,2.31,1.30,.68],
   [0,-.02,3.33,1.02,.59],[0,-.17,3.91,.47,.36]],14,skin,deep);
  for(const side of [-1,1]){
   b.part('round',deep,side*1.54,.73,.37,.47,.43,.52);
   b.part('ball',amber,side*1.83,.69,.53,.16,.19,.24);
   b.bar(ink,[side*1.93,.55,.55],[side*1.94,.84,.55],.038);
   b.bar(deep,[side*1.85,.98,.43],[side*1.29,.65,1.43],.15);
   b.part('round',ink,side*.71,.38,3.21,.14,.09,.22);
   for(let i=0;i<5;i++){
    const z=-1.45+i*.78,x=side*(1.66-.10*i);
    b.bar(i%2?deep:skin,[x,-.25,z],[x-side*.16,.17,z+.34],.10);
    b.bar(horn,[side*(1.47-i*.09),-.47,z+.47],[side*(1.44-i*.09),-.86,z+.55],.11-.006*i);
   }
   b.bar(skin,[side*1.62,.37,-1.38],[side*2.42,.92,-2.28],.24);
   b.bar(horn,[side*2.42,.92,-2.28],[side*2.75,1.75,-3.03],.10);
  }
  for(let i=0;i<5;i++){
   const z=-2.0+i*.54;
   b.tri([-.25,1.16,z],[.28,1.04,z+.65],[0,2.16-i*.12,z-.31],horn);
   b.tri([-.25,1.16,z],[0,2.16-i*.12,z-.31],[-.19,.98,z+.64],deep);
  }
 });
 drawMesh(jaw,Batch,b=>{
  pelt(b,'z',[[0,.05,-.45,1.31,.29],[0,.04,1.30,1.31,.30],[0,.02,3.36,.97,.23],
   [0,.04,4.42,.68,.22],[0,.06,4.74,.39,.15]],12,belly,deep);
  for(const side of [-1,1])for(let i=0;i<4;i++){
   const x=side*(1.12-.085*i),z=1.2+i*.66;
   b.bar(horn,[x,.15,z],[x*.94,.46,z+.04],.075);
  }
 });
 return {head,jaw};
}

function scales(){
 const count=(rings+1)*sides, positions=new Float32Array(count*3),colors=new Float32Array(count*3);
 const shades=[new T.Color(ink),new T.Color(skin),new T.Color(belly)];
 const color=new T.Color(),index=[];
 for(let i=0;i<=rings;i++)for(let j=0;j<sides;j++){
  const dorsal=cos(2*PI*j/sides),bright=.86+.14*sin(i*1.81+(j%3)*.72);
  color.copy(shades[1]).lerp(dorsal>0?shades[0]:shades[2],Math.abs(dorsal)*.75).multiplyScalar(bright);
  color.toArray(colors,(i*sides+j)*3);
  if(i<rings){
   const a=i*sides+j,b=i*sides+(j+1)%sides;
   index.push(a,b,a+sides,b,b+sides,a+sides);
  }
 }
 const geometry=new T.BufferGeometry();
 geometry.setAttribute('position',new T.BufferAttribute(positions,3).setUsage(T.DynamicDrawUsage));
 geometry.setAttribute('color',new T.BufferAttribute(colors,3));
 geometry.setAttribute('uv',new T.Float32BufferAttribute(Array.from({length:count},(_,k)=>[1-Math.abs(k%sides/sides*2-1),(k/sides|0)/rings]).flat(),2));
 geometry.setIndex(index);
 const mesh=new T.Mesh(geometry,wearHide(new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),1,9));
 mesh.frustumCulled=false;
 return mesh;
}

function spray(){
 const positions=new Float32Array(36*3),geometry=new T.BufferGeometry();
 geometry.setAttribute('position',new T.BufferAttribute(positions,3).setUsage(T.DynamicDrawUsage));
 const material=new T.PointsMaterial({color:'#d0edeb',size:.54,transparent:true,depthWrite:false,opacity:.83});
 const object=new T.Points(geometry,material);object.frustumCulled=false;
 return object;
}

export function coilingSerpentArt(Batch){
 const group=new T.Group(),tube=scales(),{head,jaw}=serpentHead(Batch),water=spray();
 group.name='Coiling sea serpent';
 head.scale.setScalar(1.36);
 group.add(tube,head,water);
 const spines=[];
 for(let i=0;i<21;i++){
  const fin=new T.Group();
  drawMesh(fin,Batch,b=>{
   b.tri([0,0,.74],[0,1.82,-.51],[-.16,0,-1.05],horn);
   b.tri([0,0,.74],[.11,0,-1.05],[0,1.82,-.51],deep);
  });
  spines.push(fin);group.add(fin);
 }
 const positions=tube.geometry.attributes.position.array,center=new Float32Array((rings+1)*3);
 let last=null,above=0,track=[],gone=0;// where the head has been, in the world: the body swims through the same water
 function advance(o,time){
  const hidden=(o.lift??0)<-1 || !!o.under,wind=Math.max(0,Math.min(1,o.wind||0));
  const target=o.sink?0:hidden?0:1;
  const dt=last===null?0:Math.max(0,Math.min(.2,time-last));
  above=last===null?target:above+(target-above)*(1-Math.exp(-dt*(target?6.5:3.6)));
  last=time;
  const hurt=(o.hurt||0)*sin(time*28),drive=wind*wind*above,phase=time*2.3,lower=(1-above)*19;
  const size=o.size||1,rot=o.rot||0,fx=sin(rot),fz=cos(rot),known=o.x!=null;
  if(known){const e=track[0],d=e?hypot(o.x-e.x,o.z-e.z):1e9;
   if(d>90*size)track=Array.from({length:40},(_,i)=>({x:o.x-fx*i*3*size,z:o.z-fz*i*3*size}));
   else if(d>1.6*size){track.unshift({x:o.x,z:o.z});gone+=d;let sum=0;for(let i=1;i<track.length;i++){sum+=hypot(track[i].x-track[i-1].x,track[i].z-track[i-1].z);if(sum>84*size){track.length=i+1;break}}}}
  // the point s behind the head, seen from the head
  const behind=s=>{let x=o.x,z=o.z,left=s*size;for(const p of track){const d=hypot(p.x-x,p.z-z);if(d>=left&&d>0){x+=(p.x-x)*left/d;z+=(p.z-z)*left/d;left=0;break}left-=d;x=p.x;z=p.z}const n=track.length;if(left>0&&n>1){const a=track[n-2],b=track[n-1],d=hypot(b.x-a.x,b.z-a.z)||1;x+=(b.x-a.x)/d*left;z+=(b.z-a.z)/d*left}const dx=(x-o.x)/size,dz=(z-o.z)/size;return [dx*fz-dz*fx,dx*fx+dz*fz]};
  // before the bite the neck folds back into an S, then it shoots out straight
  const fold=sin(Math.min(1,wind*1.35)*PI)*above,shoot=drive;
  for(let i=0;i<=rings;i++){
   const u=i/rings,loose=sin(u*PI*.83);
   if(known){
    const s=u*68,[bx,bz]=behind(s),travel=gone/size,grow=.10+.90*Math.min(1,u*2.2)**1.4;
    // One wave from neck to tail, bigger on the way. It stands still in the water, the beast slides through it.
    const k=(travel-s)*.21-phase*.35,swing=6.4*grow*sin(k)*(1-.5*u),neck=Math.exp(-u*7.5),a=behind(s+2),px=a[0]-bx,pz=a[1]-bz,pl=hypot(px,pz)||1;
    const S=fold*sin(Math.min(1,u*5.2)*2*PI)*7*(u<.2?1:Math.max(0,1-(u-.2)*9));
    center.set([bx-pz/pl*(swing+S),-3+(20-3*fold)*above*neck+8.6*loose*sin(k*.62+1.1)*(.55+.45*u)-11*shoot*neck-lower,bz+px/pl*(swing+S)+8+(13*shoot-8*fold)*Math.exp(-u*6)],i*3);
    continue;
   }
   const x=loose*(12.1*sin(u*10-phase*.59)+7.6*sin(u*4+phase*.30));
   const z=8+12*drive*Math.exp(-u*6)-u*60+4.2*loose*sin(u*11-phase*.41);
   const coil=sin(PI*u)*sin(11.4*u-1.5+phase*.66)*10.4;
   const y=-3+21*above*Math.exp(-u*8)+coil-12*drive*Math.exp(-u*8)-lower;
   center.set([x,y,z],i*3);
  }
  for(let i=0;i<=rings;i++){
   const lo=Math.max(0,i-1)*3,hi=Math.min(rings,i+1)*3,k=i*3,u=i/rings;
   let tx=center[hi]-center[lo],ty=center[hi+1]-center[lo+1],tz=center[hi+2]-center[lo+2];
   const mag=hypot(tx,ty,tz)||1;
   tx/=mag;ty/=mag;tz/=mag;
   const hori=hypot(tx,tz)||1,sx=tz/hori,sz=-tx/hori;
   const ux=ty*sz,uy=tz*sx-tx*sz,uz=-ty*sx;
   const radius=.19+3.1*(1-u)**.68+.60*Math.exp(-((u-.27)**2)/.013);
   for(let j=0;j<sides;j++){
    const a=j*2*PI/sides,s=sin(a)*radius,c=cos(a)*radius*.91;
    positions.set([center[k]+sx*s+ux*c,center[k+1]+uy*c,center[k+2]+sz*s+uz*c],(i*sides+j)*3);
   }
   if(i>=2&&i<=42&&i%2===0){
    const fin=spines[i/2-1];
    fin.position.set(center[k],center[k+1]+radius*.77,center[k+2]);
    fin.rotation.y=Math.atan2(-tx,-tz);
    fin.rotation.z=-tx*.19;
    fin.scale.setScalar(Math.max(.22,radius*.57));
   }
  }
  tube.geometry.attributes.position.needsUpdate=true;
  tube.geometry.computeVertexNormals();
  head.position.set(center[0]+hurt*.18,center[1]-.11,center[2]+.46);
  head.rotation.set(.28*drive+.06*sin(phase),Math.atan2(center[0]-center[3],center[2]-center[5]),hurt*.09);
  jaw.rotation.x=.05+.50*drive+.05*above*sin(phase);
  water.visible=above>.13;
  water.material.opacity=.74*above;
  const sprayArray=water.geometry.attributes.position.array;
  for(let i=0;i<36;i++){
   const k=3*(i<18?7:21),progress=(time*(1.4+(i%4)*.14)+i*.618)%1;
   const angle=i*2.4,spread=.65+2.9*progress;
   sprayArray.set([center[k]+cos(angle)*spread,.15+4.4*progress*(1-progress)*above,center[k+2]+sin(angle)*spread],i*3);
  }
  water.geometry.attributes.position.needsUpdate=true;
 }
 advance({},0);last=null;
 return {group,seaMonster:advance,pad:()=>{ water.geometry.dispose();water.material.dispose();tube.material.dispose(); }};
}
