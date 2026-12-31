// 070b: original abyssal brood maw with independent neck-head targets.
import * as T from 'three';
import {wearHide} from './folds.mjs';
const {sin,cos,PI,min,max}=Math,clamp=x=>max(0,min(1,x)),V=(x,y,z)=>new T.Vector3(x,y,z);
const mat=(color)=>new T.MeshLambertMaterial({color,side:T.DoubleSide}),sphere=new T.SphereGeometry(1,20,14),point=new T.ConeGeometry(1,1,7),c=new T.Color();
const hide=()=>wearHide(new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),1,8);
sphere.userData.keep=point.userData.keep=true; // shared across simultaneous deck heads
const dark=new T.Color('#172734'),ridge=new T.Color('#3d5b65'),base=new T.Color('#545867'),pale=new T.Color('#b2a185'),lipmat=mat('#75545a'),gum=mat('#3d1d36'),teeth=mat('#e5cba2'),voidMat=mat('#090711'),eye=new T.MeshBasicMaterial({color:'#edac40'}),black=mat('#150d17'),plate=mat('#30434a');
function mesh(parent,g,m,at,scale){const o=new T.Mesh(g,m);if(at)o.position.fromArray(at);if(scale)o.scale.fromArray(scale);parent.add(o);return o}
function ellipsoid(parent,at,scale,m,ph=0){
 const g=new T.SphereGeometry(1,28,20);const p=g.attributes.position,col=[];
 for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),w=.96+.055*sin(x*14+ph)*cos(z*10)*cos(y*16);
 p.setXYZ(i,x*w,y*w,z*w);c.copy(dark).lerp(base,clamp((1-y)*.6)).lerp(ridge,.25+.2*sin(x*15+z*11));col.push(c.r,c.g,c.b)}
 g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.computeVertexNormals();return mesh(parent,g,m||tubeMat,at,scale)
}
const tubeMat=hide(),CAP=24,AROUND=16;
function tube(parent,color,inside){const g=new T.BufferGeometry(),p=new T.BufferAttribute(new Float32Array((CAP+1)*AROUND*3),3).setUsage(T.DynamicDrawUsage),cols=[],uv=[],idx=[];
 for(let i=0;i<=CAP;i++)for(let k=0;k<AROUND;k++){const a=i*AROUND+k,b=i*AROUND+(k+1)%AROUND;c.copy(color).lerp(inside,.5-.5*cos(k*2*PI/AROUND)).multiplyScalar(.90+.1*sin(i*.8+k));cols.push(c.r,c.g,c.b);uv.push(k/AROUND,i/CAP);if(i<CAP)idx.push(a,b,a+AROUND,b,b+AROUND,a+AROUND)}
 g.setAttribute('position',p);g.setAttribute('color',new T.Float32BufferAttribute(cols,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);const m=mesh(parent,g,tubeMat);m.frustumCulled=false;
 const tangent=V(0,0,0),n=V(0,0,0),side=V(0,0,0),up=V(1,0,0),v=V(0,0,0);
 return {m,pose(path,radius){const ps=Array.from({length:CAP+1},(_,i)=>path(i/CAP));for(let i=0;i<=CAP;i++){
  tangent.copy(ps[min(CAP,i+1)]).sub(ps[max(0,i-1)]).normalize();side.crossVectors(up,tangent).normalize();if(side.lengthSq()<.001)side.set(0,0,1);n.crossVectors(tangent,side).normalize();
  const r=radius(i/CAP);for(let k=0;k<AROUND;k++){const a=k/AROUND*2*PI;v.copy(ps[i]).addScaledVector(n,r*cos(a)).addScaledVector(side,r*sin(a));p.setXYZ(i*AROUND+k,v.x,v.y,v.z)}
 }p.needsUpdate=true;g.computeVertexNormals();return ps[CAP]}}
}
function thorn(parent,position,direction,r,h,m=plate){const o=mesh(parent,point,m,position,[r,h,r]);o.quaternion.setFromUnitVectors(V(0,1,0),V(...direction).normalize());return o}
function eyes(parent,at,scale=1){
 const g=new T.Group();g.position.fromArray(at);g.scale.setScalar(scale);parent.add(g);mesh(g,sphere,black,[0,0,0],[.64,.52,.53]);mesh(g,sphere,eye,[0,0,.37],[.38,.31,.25]);mesh(g,sphere,black,[0,0,.58],[.08,.22,.08]);return g
}
export function deepOneArt(){
 const group=new T.Group(),body=new T.Group();group.name='Deep One: abyssal brood maw';group.add(body);
 ellipsoid(body,[0,1,-4.4],[8.2,5.4,12.8],null,1);ellipsoid(body,[0,2.7,2.8],[7.4,5.6,5.9],null,2);
 // Armored crown and staggered vents, all outside the jaws.
 for(let i=0;i<9;i++){const z=-15+i*1.90,w=sin((i+.8)/10*PI);for(const s of [-1,1]){const x=s*(2.05+3.8*w);thorn(body,[x,4.0+2*w,z],[s*.35,.91,-.2],.65+w*.3,1.8+1.55*w);mesh(body,sphere,plate,[s*(5.7*w+1.2),.8,z],[1.22,.38,1.04])}}
 const mouth=new T.Group();mouth.name='maw opening';mouth.position.set(0,3.6,9.0);body.add(mouth);
 // Deep bowl, fleshy annular rim and an inner ring of teeth.
 mesh(mouth,sphere,voidMat,[0,0,-.76],[5.37,5.15,1.42]);
 const rimGeo=new T.TorusGeometry(4.75,.86,14,64);const rimPos=rimGeo.attributes.position;for(let i=0;i<rimPos.count;i++){const x=rimPos.getX(i),y=rimPos.getY(i),z=rimPos.getZ(i),a=Math.atan2(y,x),w=1+.045*sin(11*a)+.018*cos(17*a);rimPos.setXYZ(i,x*w,y*w,z*(1+.22*sin(11*a)))}rimGeo.computeVertexNormals();const outer=mesh(mouth,rimGeo,lipmat,[0,0,0],[1.10,1,.81]);
 mesh(mouth,new T.TorusGeometry(4.1,.43,10,48),gum,[0,0,.36],[1.12,1,.8]);
 for(let j=0;j<28;j++){const a=j/28*2*PI,r=3.96,sz=1.1+.6*(.5+.5*sin(j*4.32));thorn(mouth,[cos(a)*r*1.09,sin(a)*r,.95],[-cos(a),-sin(a),.22],.29+sz*.13,sz*1.9,teeth)}
 for(let j=0;j<20;j++){const a=(j+.5)/20*2*PI;thorn(mouth,[cos(a)*3.30*1.09,sin(a)*3.30,.16],[-cos(a),-sin(a),.36],.21,.85+.36*sin(j*3.2),teeth)}
 for(const s of [-1,1])for(let i=0;i<4;i++){const e=eyes(body,[s*(4.5+i*.7),5.6-i*.65,6.8-i*.42],.86-i*.10);e.rotation.y=s*(.32+i*.2)}
 // Six short radial lobes (not extra targets).
 const limbs=Array.from({length:6},()=>tube(body,dark,pale));
 return {group,seaMonster(o,t){const wind=clamp(o.wind||0),active=o.mode==='maw',open=active?.64+.36*wind:.24;
  body.position.y=active?1.1+sin(t*1.7)*.36:-1;body.rotation.z=.035*sin(t*1.9);body.rotation.x=active?-.10-.06*wind:.05;
  mouth.scale.set(1+.15*wind,open,1);outer.rotation.z=.02*sin(t*2);
  limbs.forEach((limb,i)=>{const s=i<3?-1:1,j=i%3,a=.45+j*.62;limb.pose(u=>V(s*(5.9+u*(4.4+1.2*wind)*sin(a)),.1-u*1.3+sin(u*PI)*(.6+wind*1.7)+u*.8*sin(t*2.6+i+u*5),-6+j*4.9-u*(3.5*cos(a))),u=>1.27*(1-u)**.8+.08)})
 }};
}
export function deepHeadArt(){
 const group=new T.Group(),head=new T.Group(),jaw=new T.Group();group.name='Deep One: biting neck';group.add(head);head.add(jaw);
 const neck=tube(group,dark,pale);
 ellipsoid(head,[0,0,-.5],[2.35,1.72,3.25],null,3);
 ellipsoid(head,[0,-.10,1.5],[1.75,1.05,2.5],null,4);
 mesh(head,sphere,voidMat,[0,-.76,1.55],[1.62,.47,2.16]);
 jaw.position.set(0,-.72,-.38);mesh(jaw,sphere,lipmat,[0,-.27,2.1],[1.72,.65,2.4]);mesh(jaw,sphere,gum,[0,.11,2.05],[1.55,.22,2.02]);
 for(const s of [-1,1]){
  const e=eyes(head,[s*1.55,.82,1.40],.77);e.rotation.y=s*.75;const brow=mesh(head,sphere,plate,[s*1.6,1.19,1.45],[.68,.19,.52]);brow.rotation.z=-s*.32;thorn(head,[s*1.4,1.25,-1.6],[s*.25,.8,-.5],.45,2.9);
  for(let j=0;j<6;j++){const x=s*(.48+j*.19),z=3.43-j*.44;thorn(head,[x,-.76,z],[0,-1,.06],.14,.86-j*.065,teeth);thorn(jaw,[x,.08,z+.38],[0,1,.05],.12,.64-j*.05,teeth)}
  for(let j=0;j<3;j++)thorn(head,[s*(2-j*.14),.12,-1.8-j*.52],[s*.8,.4,-.35],.29,1.32-j*.19)
 }
 return {group,seaMonster(o,t){const w=clamp(o.wind||0),thrust=sin(PI*w),a=t*.8+(o.rot||0);
  const end=neck.pose(u=>V(sin(a+u*3.9)*u*2.05,-2.6+u*(15.2+thrust*2.2),u*u*(3.8+thrust*5)+sin(u*PI)*(2.1-w)),u=>2.15-(1.10*u)+.10*sin(u*PI*5));
  head.position.copy(end);head.rotation.set(.12+thrust*.42, .16*sin(a),.10*sin(a*1.6));jaw.rotation.x=.08+.76*w;
 }};
}
