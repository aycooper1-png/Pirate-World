import * as T from 'three';
import {pelt} from '../fauna.js';
import {wearHide} from './folds.mjs';

const {sin,cos,PI,hypot}=Math;
const arms=10,sections=24,sides=10,cups=10;
const oxblood='#6e2e3e',red='#a55456',dark='#341f33',blush='#cf8675',cream='#e0aa88';

function body(Batch){
 const b=new Batch();
 pelt(b,'z',[[0,-1.8,-13.6,.16,.24],[0,-1.30,-10.4,2.52,2.08],[0,-.94,-6.1,4.31,3.26],
  [0,-.43,-1.20,4.79,3.54],[0,-.17,2.6,3.67,2.74],[0,-.18,5.4,2.61,1.83]],18,red,dark);
 for(const s of [-1,1]){
  const side=(x,y,z)=>[s*x,y,z];
  for(let i=0;i<6;i++){
   const z=-12.8+i*1.23,a=side(1.46+i*.38,-1.34,z),c=side(4.4+i*.52,-.54,z+1.63);
   const middle=side(3.1+i*.43,-.67,z+.77);
   b.tri(a,c,middle,i%2?oxblood:red);
   b.tri(a,middle,side(1.67+i*.39,-1.11,z+1.44),oxblood);
  }
  b.part('round',oxblood,s*2.07,.26,3.13,.95,1.18,1.06);
  b.part('ball','#d3a55d',s*2.78,.40,3.19,.61,.73,.73);
  b.part('ball','#151a28',s*3.18,.45,3.36,.32,.47,.45);
  b.bar(cream,[s*3.12,.76,3.31],[s*3.27,.69,3.54],.085);
  for(let i=0;i<7;i++){
   const z=-10.1+i*1.63;
   b.part('ball',i%2?blush:red,s*(2.7+1.36*sin(i/7*PI)),.11+.39*sin(i/7*PI),z,.17,.19,.25);
  }
 }
 return b.finish();
}

export function giantSquidArt(Batch){
 const group=new T.Group(),mantle=body(Batch);
 group.name='Giant squid';
 group.add(mantle);
 const shell=wearHide(new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),1,7);
 const outer=new T.Color(oxblood),inset=new T.Color(blush),tip=new T.Color(red),c=new T.Color();
 const limbs=[];
 const ring=new T.TorusGeometry(.69,.14,5,8);
 const ivory=new T.MeshLambertMaterial({color:cream});
 const suckers=new T.InstancedMesh(ring,ivory,arms*cups*2);
 suckers.instanceMatrix.setUsage(T.DynamicDrawUsage);
 suckers.frustumCulled=false;group.add(suckers);
 const center=new Float32Array((sections+1)*3),temp=new T.Object3D();
 const cupAxis=new T.Vector3(0,0,1),cupNormal=new T.Vector3();
 for(let limb=0;limb<arms;limb++){
  const vertices=(sections+1)*sides,index=[],colors=new Float32Array(vertices*3);
  for(let i=0;i<=sections;i++)for(let side=0;side<sides;side++){
   const a=i*sides+side,b=i*sides+(side+1)%sides,q=(1-cos(side*PI*2/sides))/2;
   c.copy(outer).lerp(inset,q*.88).lerp(tip,i/sections*.38).multiplyScalar(.91+.09*sin(i*1.31+limb*.7));
   c.toArray(colors,a*3);
   if(i<sections)index.push(a,b,a+sides,b,b+sides,a+sides);
  }
  const geom=new T.BufferGeometry();
  geom.setAttribute('position',new T.BufferAttribute(new Float32Array(vertices*3),3).setUsage(T.DynamicDrawUsage));
  geom.setAttribute('color',new T.BufferAttribute(colors,3));
  geom.setAttribute('uv',new T.Float32BufferAttribute(Array.from({length:vertices},(_,k)=>[1-Math.abs(k%sides/sides*2-1),(k/sides|0)/sections+limb*.13]).flat(),2));
  geom.setIndex(index);
  const skin=new T.Mesh(geom,shell);skin.frustumCulled=false;
  group.add(skin);limbs.push(skin);
 }
 function advance(o,t){
  const wind=Math.max(0,Math.min(1,o.wind||0));
  const retreat=(o.sink||0)+(o.under?1:0);
  const surge=sin(wind*PI*.89),flinch=(o.hurt||0)*sin(t*28);
  mantle.position.y=-.54+surge*1.9+sin(t*1.51)*.42-retreat*19;
  mantle.rotation.set(-.15+surge*.20,0,.04*sin(t*2)+flinch*.04);
  let cup=0;
  for(let limb=0;limb<arms;limb++){
   const hunter=limb>=8,phase=t*(1.65+limb%3*.14)+limb*.61;
   const arc=hunter?(limb===8?-.32:.32):(limb+.5)*2*PI/8;
   const reach=(hunter?29:19+2.4*(limb%3))+(hunter?11:3)*surge;
   const flare=(hunter?10:6)+(hunter?10:6)*surge;
   for(let i=0;i<=sections;i++){
    const u=i/sections,flex=u*u*(.59+.45*sin(phase-u*6)),a=arc+flex*(limb%2?1:-1)*(hunter?1-.56*surge:1);
    const r=2.2+u*reach;
    center.set([r*sin(a),-2.1+sin(u*PI*.98)*flare-3.8*u**5+1.6*u*sin(phase-u*5)-retreat*21,r*cos(a)+2.8],i*3);
   }
   const attribute=limbs[limb].geometry.attributes.position;
   for(let i=0;i<=sections;i++){
    const lo=Math.max(0,i-1)*3,hi=Math.min(sections,i+1)*3,k=i*3,u=i/sections;
    const dx=center[hi]-center[lo],dy=center[hi+1]-center[lo+1],dz=center[hi+2]-center[lo+2];
    const horizontal=hypot(dx,dz)||1,length=hypot(dx,dy,dz)||1;
    const sx=dz/horizontal,sz=-dx/horizontal,ux=dy*sz/length,uy=horizontal/length,uz=-dy*sx/length;
    const r=.095+(hunter?1.24:1.52)*(1-u)**.78+(hunter?.31*Math.exp(-((u-.86)**2)/.011):0);
    for(let side=0;side<sides;side++){
     const a=side*2*PI/sides,x=sin(a)*r,y=cos(a)*r*.86;
     attribute.setXYZ(i*sides+side,center[k]+sx*x+ux*y,center[k+1]+uy*y,center[k+2]+sz*x+uz*y);
    }
    if(i>=4&&i<=22&&i%2===0)for(const side of [-1,1]){
     temp.position.set(center[k]+side*.39*r*sx-.73*r*ux,center[k+1]-.74*r*uy,center[k+2]+side*.39*r*sz-.73*r*uz);
     cupNormal.set(side*.56*sx-.86*ux,-.86*uy,side*.56*sz-.86*uz).normalize();
     temp.quaternion.setFromUnitVectors(cupAxis,cupNormal);
     temp.scale.setScalar(.49*r);temp.updateMatrix();suckers.setMatrixAt(cup++,temp.matrix);
    }
   }
   attribute.needsUpdate=true;limbs[limb].geometry.computeVertexNormals();
  }
  suckers.instanceMatrix.needsUpdate=true;
 }
 advance({},0);
 return {group,seaMonster:advance,pad:()=>{shell.dispose();ivory.dispose()}};
}
