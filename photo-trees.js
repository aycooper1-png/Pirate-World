// Trees for the realistic look, grown by EZ-Tree (MIT, vendor/ez-tree) and
// dressed with photographed branches. textures/foliage.webp holds six pictures:
// ash, aspen, oak / pine, blossom, grass.
import {painter,add} from './wild-plants.js';
import * as T from 'three';
import {Tree} from './vendor/ez-tree/tree.js';
import {REAL,SURF} from './realism.js';
const {sin,cos,PI}=Math;
export const foliage=(()=>{
 if(!REAL)return null;
 const t=new T.Texture();t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;
 { // the old 2-pixel stand-in has to be dropped before the real picture can replace it: REAL&& only
  const p=new Image();p.onload=()=>{t.dispose();t.image=p;t.needsUpdate=true};p.src='textures/foliage.webp'}
 // a clear stand-in until the picture arrives
 const c=document.createElement('canvas');c.width=c.height=2;t.image=c;t.needsUpdate=true;return t
})();
const CELL={ash:[0,1],aspen:[1,1],oak:[2,1],pine:[0,0],blossom:[1,0],grass:[2,0]};
const PAD=.004;
const spot=(cell,u,v)=>{const [x,y]=CELL[cell];return [(x+PAD+u*(1-2*PAD))/3,(y+PAD+v*(1-2*PAD))/2]};
// height, spread and habit. Lengths are in game units before the final scale.
const kinds={
 oak:{cell:'oak',h:20,r:1.5,kids:[7,5],ang:[58,52],len:[15,9],start:[.34,.12],gnarl:[.03,.12,.16],leaf:7.4,n:6,up:.012},
 ash:{cell:'ash',h:25,r:1.2,kids:[8,5],ang:[46,48],len:[13,8],start:[.3,.15],gnarl:[.02,.09,.12],leaf:7.6,n:6,up:.018},
 aspen:{cell:'aspen',h:24,r:1.05,kids:[8,5],ang:[50,48],len:[11,7.4],start:[.26,.12],gnarl:[.02,.08,.1],leaf:6.6,n:6,up:.016},
 blossom:{cell:'blossom',h:13.5,r:1.35,kids:[7,6],ang:[62,50],len:[14.5,8.6],start:[.3,.14],gnarl:[.07,.17,.2],leaf:7,n:6,up:.008},
 spread:{cell:'ash',h:19,r:1.4,kids:[9,6],ang:[70,46],len:[14,7.5],start:[.62,.4],gnarl:[.05,.12,.12],leaf:5.6,n:8,up:.004},
 column:{cell:'ash',h:30,r:.95,kids:[24,3],ang:[24,30],len:[7,3.6],start:[.1,.1],gnarl:[.01,.05,.08],leaf:5,n:4,up:.05},
 pine:{cell:'pine',h:34,r:1.05,kids:[46],ang:[104],len:[13.5],start:[.16],gnarl:[.015,.04],leaf:5.2,n:7,up:-.006,evergreen:true},
 bare:{cell:null,h:19,r:1.7,kids:[8,5],ang:[58,54],len:[14,9],start:[.3,.1],gnarl:[.12,.28,.3],leaf:0,n:0,up:.004}
};
function grow(kind,seed){
 const k=kinds[kind],tree=new Tree(),o=tree.options,lv=k.kids.length;
 const row=(a,rest)=>Object.fromEntries([0,1,2,3].map(i=>[i,a[i]??rest]));
 o.seed=seed;o.type=k.evergreen?'evergreen':'deciduous';
 Object.assign(o.branch,{levels:lv,angle:row([0,...k.ang],30),children:row(k.kids,0),gnarliness:row(k.gnarl,.1),
  length:row([k.h*(k.evergreen?1:lv>1?lv-1:1),...k.len],2),radius:row(k.evergreen?[k.r,.34]:[k.r,.62,.6],.6),
  sections:row(k.evergreen?[9,4]:[7,5,3],2),segments:row(k.evergreen?[7,3]:[8,5,3],3),start:row([0,...k.start],.1),
  taper:row([.62,.6,.7],.7),twist:row([],0)});
 o.branch.force.direction={x:0,y:1,z:0};o.branch.force.strength=k.up;
 Object.assign(o.leaves,{count:k.n,start:k.evergreen?.12:.2,size:k.leaf||1,sizeVariance:.35,angle:k.evergreen?34:46,billboard:'double'});
 tree.createGeometry({leafStride:1e6});                   // grows the skeleton
 return [tree,k]
}
// One buffer in the shape the instanced forest expects.
export function photoTree(kind,seed,near,{tint='#ffffff',size=1,snow=false,dye=false,flat=0,marsh=false}={}){
 const [tree,k]=grow(kind,seed),bones=tree.skeleton.branches,all=bones.slice();
 // from far away a leafy tree needs only its trunk, a dead one all its main limbs
 if(!near)tree.skeleton.branches=bones.filter((b,i)=>i===0||!k.cell&&b.baseRadius>.42);
 else tree.skeleton.branches=bones.filter(b=>b.baseRadius>.09);
 const {branches,leaves}=tree.createGeometry(near?{leafStride:1}:{sectionStride:4,segmentFactor:.4,leafStride:6,leafScale:1.91,billboard:'single'});
 tree.skeleton.branches=all;
 const p=[],c=[],uv=[],m=[],n=[],ink=Array.isArray(tint)?new T.Color().setRGB(...tint):new T.Color(tint),brim=k.h*.5,press=y=>flat&&y>brim?brim+(y-brim)*flat:y,wide=y=>flat&&y>brim?.86:1,bark=new T.Color(kind==='bare'?'#4b4038':kind==='aspen'?'#a59c8d':'#6d5a4b');
 const put=(g,leafy)=>{
  const P=g.attributes.position,N=g.attributes.normal,U=g.attributes.uv,I=g.index;
  for(let i=0;i<I.count;i++){
   const j=I.getX(i),y=P.getY(j);
   p.push(P.getX(j)*size*wide(y),press(y)*size-1.2,P.getZ(j)*size*wide(y));n.push(N.getX(j),N.getY(j),N.getZ(j));
   if(leafy){
    // each spray gets its own shade
    const q=(Math.imul(j>>2,2654435761)>>>0)/2**32;
    const f=(.81+.36*q)*(.78+.27*Math.min(1,y/k.h))*(.9+.2*U.getY(j));
    c.push(ink.r*f,ink.g*f*(snow?1:.96+.08*q),ink.b*f);uv.push(...spot(k.cell,U.getX(j),U.getY(j)));m.push((snow?11:10)+(dye?.3:0))
   }else{c.push(bark.r,bark.g,bark.b);uv.push(0,0);m.push(SURF.bark)}
  }
 };
 put(branches,false);if(k.cell)put(leaves,true);
 if(near){
  const {stem}=painter(p,n,c,uv,m);
  for(let j=0;j<7;j++){
   const a=seed+j*2.4,w=k.r*size;
   const row=marsh?[[4.6,-1,.18],[3.4,2.5,.38],[1.4,4.3,.52],[0,6,.6]]:
    [[3.1*w,-1,.07],[1.67*w,.22,.34*w],[.62*w,1.06*w,.51*w],[.12*w,2.7*w,.33*w]];
   stem(row.map(([r,h,R])=>[...add([0,h,0],a,r),R]),5,bark)
  }
 }
 return geometry(p,n,c,uv,m)
}
function geometry(p,n,c,uv,m){
 const g=new T.BufferGeometry();
 for(const [k,a,s] of [['position',p,3],['normal',n,3],['color',c,3],['uv',uv,2],['mat',m,1]])g.setAttribute(k,new T.Float32BufferAttribute(a,s));
 g.userData.photo=true;return g
}
// Crossed cards of grass, with the odd wild flower.
export function photoGrass(r,{tint='#ffffff',tall=1,flower=null,dye=false,habitat=""}={}){
 const p=[],n=[],c=[],uv=[],m=[],ink=Array.isArray(tint)?new T.Color().setRGB(...tint):new T.Color(tint);
 const card=(x,z,a,w,h,cell,col,lean=0,y=0)=>{
  const u=cos(a)*w/2,v=sin(a)*w/2,L=[x-u,y,z-v],R=[x+u,y,z+v],A=[x-u+lean,y+h,z-v],D=[x+u+lean,y+h,z+v];
  for(const [q,s,t] of [[L,0,0],[R,1,0],[A,0,1],[A,0,1],[R,1,0],[D,1,1]]){
   p.push(...q);n.push(0,1,0);c.push(col.r,col.g,col.b);uv.push(...spot(cell,s,t));m.push(dye?12.3:12)
  }
 };
 for(let i=0;i<6;i++){
  const x=(r()-.5)*7,z=(r()-.5)*7,h=(1.16+r()*1.14)*tall,a=r()*PI,f=.8+r()*.4,k=ink.clone().multiplyScalar(f);
  card(x,z,a,2.5*tall+r(),h,'grass',k,(r()-.5)*.4,-.39);card(x,z,a+1.3,2.3*tall+r(),h*.92,'grass',k,(r()-.5)*.4,-.39)
 }
 // Seeded patches, so a meadow has flowering drifts and quiet areas.
 const {tri,blade,rosette}=painter(p,n,c,uv,m);
 const leaf=new T.Color('#658442'),straw=new T.Color('#c29e5b');
 if(habitat==='bog'||habitat==='meadow'||habitat==='frost'){
  const frost=habitat==='frost',wet=habitat==='bog';
  for(let i=0;i<5;i++){
   const a=i*2.4,root=add([0,-.25,0],a,r()*1.8),h=(1.8+r()*1.68)*(frost?.38:1);
   const top=add(root,a,.36,h),s=wet?.095:.055;
   const col=wet?leaf:straw;
   blade(root,top,a+1.57,.055,.12,col);
   blade(root,add(root,a,1.04,h*.55),a+1.57,.13,.4,col);
   const base=add(top,a,-.09,-h*.24);
   blade(base,top,a+1.57,s,.01,wet?new T.Color('#814726'):new T.Color('#edd397'))
  }
 }else if(habitat==='scrub'||habitat==='palm'){
  const dry=habitat==='scrub';
  for(let i=0;i<9;i++){
   const a=i*2.4,root=[0,-.17,0],h=.54+1.2*(i/9);
   rosette(root,a,1.76-.11*i,h,dry?.17:.32,new T.Color(dry?'#9da772':'#69964c').multiplyScalar(.72+.5*r()))
  }
 }else if(habitat==='fern'){
  for(let i=0;i<4;i++){
   const a=i*2.4,len=1.13+r()*1.15;
   const at=t=>add([0,-.18+len*t*(2.76-2.03*t),0],a,t*len);
   for(let j=0;j<7;j++){
    const t=j/7,P=at(t),Q=at(t+1/7);
    tri(P,Q,add(P,a+1.57,.035),leaf);
    for(const sign of [-1,1]){
     const tip=add(at(t+.115),a+sign*1.13,.39-.046*j,-.09);
     tri(P,at(t+.081),tip,new T.Color(sign<0?'#57823b':'#87a74c'),13.25,[[-1,0],[1,0],[0,1]])
    }
   }
  }
 }else if(habitat==='bush'){
  for(let j=0;j<9;j++){
   const a=j*2.4;
   card(1.12*cos(a),1.12*sin(a),a+1.57,2.8,1.84+r()*1.12,j%2?'oak':'ash',new T.Color('#b7cb97'),.4*cos(a),-.32)
  }
 }
 if(flower)for(let i=0;i<2;i++){
  const x=(r()-.5)*4,z=(r()-.5)*4,y=1.42+r()*.76,s=.16+r()*.107;
  const col=new T.Color(flower),eye=new T.Color('#e2ae32'),o=[x,y,z];
  blade([x-.21,-.14,z],o,i,.044,0,leaf);
  blade([x-.13,y*.48,z],add(o,i,.54,-.4),i+1.57,.15,.18,leaf);
  for(let j=0;j<6;j++){
   const a=j*PI/3+i;
   const center=add(o,a,s*.24,.05);
   tri(o,center,add(o,a+PI/3,s*.24,.05),eye);
   const petal=(t,w)=>add(add(o,a,s*t,s*t*(.4+.52*cos(a+i))),a+1.57,s*w);
   const A=petal(.72,-.31),B=petal(.72,.31),D=petal(1,.15),E=petal(1,-.15);
   tri(center,A,B,col.clone().multiplyScalar(.8));
   tri(A,E,D,col);tri(A,D,B,col)
  }
 }
 return geometry(p,n,c,uv,m)
}
// A loose dome of photographed branches, 25 units across the radius, for trees too big to grow.
export function photoCrown(cell,near,tint){
 const p=[],n=[],c=[],uv=[],m=[],ink=new T.Color(tint),N=near?210:70,q=new T.Quaternion(),e=new T.Euler();
 for(let i=0;i<N;i++){
  const t=(i+.5)/N,h=1-1.72*t,s=Math.sqrt(Math.max(0,1-h*h)),a=i*2.39996,k=.62+.38*((i*7)%10)/10;
  const o=[cos(a)*s*21*k,h*19*k,sin(a)*s*21*k],size=(near?9.5:16)*(.8+.4*((i*13)%7)/7);
  const dir=new T.Vector3(cos(a)*(s+.35),h*.8+.35,sin(a)*(s+.35)).normalize();
  q.setFromUnitVectors(new T.Vector3(0,1,0),dir);
  const f=.7+.5*((i*11)%9)/9;
  for(let j=0;j<2;j++){
   e.set(0,a+j*PI/2,0);const w=new T.Vector3(1,0,0).applyEuler(e).applyQuaternion(q).multiplyScalar(size/2),up=dir.clone().multiplyScalar(size);
   const at=(u,v)=>[o[0]+w.x*u+up.x*v,o[1]+w.y*u+up.y*v,o[2]+w.z*u+up.z*v];
   for(const [u,v] of [[-1,0],[1,0],[-1,1],[-1,1],[1,0],[1,1]]){p.push(...at(u,v));n.push(dir.x,dir.y,dir.z);c.push(ink.r*f,ink.g*f,ink.b*f);uv.push(...spot(cell,u*.5+.5,v));m.push(10)}
  }
 }
 return geometry(p,n,c,uv,m)
}
