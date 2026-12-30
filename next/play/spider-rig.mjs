// 110 · Eight independently articulated legs on the original Pirate World spider.
// Retargeted CC0 Mesh2Motion joint rotations; the original creature, damage and AI remain.
import {Bone,Skeleton,SkinnedMesh,BufferAttribute,Matrix4,Quaternion,Vector3,Sphere} from 'three';
import {joints,parent,moves} from '../spider-data.js';
const at=Object.fromEntries(joints.map((j,i)=>[j,i])),up=joints.map(k=>parent[k]?at[parent[k]]:-1);
const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)},phase=x=>((x%1)+1)%1,decoded=new Map();
function clip(k){if(!decoded.has(k)){const [time,n,s]=moves[k],bytes=Uint8Array.from(atob(s),c=>c.charCodeAt(0)),view=new DataView(bytes.buffer),v=new Float32Array(bytes.length/2);for(let i=0;i<v.length;i++)v[i]=view.getInt16(i*2,true)/32767;decoded.set(k,{time,n,v})}return decoded.get(k)}
export function readSpiderPose(k,u,out=joints.map(()=>new Quaternion())){const {n,v}=clip(k),f=clamp(u)*(n-1),i=Math.min(n-2,Math.floor(f)),stride=joints.length*4,q=new Quaternion();for(let j=0;j<joints.length;j++)out[j].fromArray(v,i*stride+j*4).normalize().slerp(q.fromArray(v,(i+1)*stride+j*4).normalize(),f-i);return out}
export function rigSpider(group,legs,body,o){
 const [w,h,l]=o.body,y=o.h,rest={hips:[0,y,-.28*l],body:[0,y,.25*l],head:[0,y+.2,l+.15],abdomen:[0,y+.5,-.35*l]},names=[],paths=[];
 for(let i=0;i<legs.length;i++){const m=legs[i],s=i<4?-1:1,j=i%4,k=(s<0?'r':'l')+'abcd'[j],f=(j-1.5)*-.42,K=[s*w*.85,1.25,f],F=[s*w*1.9,-y,f*1.9],M=[(K[0]+F[0])/2+s*.12,(K[1]+F[1])/2+.2,(K[2]+F[2])/2];names.push(k);
  const path=[[0,0,0],K,M,F].map(v=>new Vector3(...v));paths.push(path);for(let j=0;j<3;j++)rest[k+(j+1)]=path[j].clone().add(m.position).toArray()}
 const bones=joints.map(k=>{const b=new Bone();b.name=k;return b}),offsets=joints.map((k,i)=>rest[k].map((v,a)=>v-(up[i]<0?0:rest[joints[up[i]]][a])));
 for(let i=0;i<bones.length;i++){bones[i].position.set(...offsets[i]);(up[i]<0?group:bones[up[i]]).add(bones[i])}
 const root=bones[at.hips],skeleton=new Skeleton(bones,joints.map(k=>new Matrix4().makeTranslation(...rest[k].map(v=>-v)))),originals=[...legs,body],vtx=new Vector3(),ab=new Vector3(),d=new Vector3(),near=new Vector3();
 function weigh(index,g){if(g.attributes.skinIndex)return;const p=g.attributes.position,I=new Uint8Array(p.count*4),W=new Float32Array(p.count*4);
  for(let i=0;i<p.count;i++){let a,b,t;
   if(index<8){const k=names[index],path=paths[index];vtx.fromBufferAttribute(p,i);let best=Infinity,loc=0;for(let j=0;j<3;j++){ab.subVectors(path[j+1],path[j]);const h=clamp(d.subVectors(vtx,path[j]).dot(ab)/ab.lengthSq()),dis=near.copy(path[j]).addScaledVector(ab,h).distanceToSquared(vtx);if(dis<best){best=dis;loc=j+h}}
    if(loc<.24){a='body';b=k+'1';t=ease(loc/.24)}else if(loc<1.25){a=k+'1';b=k+'2';t=ease((loc-.75)/.5)}else{a=k+'2';b=k+'3';t=ease((loc-1.75)/.5)}
   }else{const z=p.getZ(i)+body.position.z;if(z<-.2*l){a='body';b='abdomen';t=ease((-z-.2*l)/(.65*l))}else{a='body';b='head';t=ease((z-.62*l)/(.65*l))}}
   I[i*4]=at[a];I[i*4+1]=at[b];W[i*4]=1-t;W[i*4+1]=t}
  g.setAttribute('skinIndex',new BufferAttribute(I,4));g.setAttribute('skinWeight',new BufferAttribute(W,4))
 }
 const pieces=originals.map((m,i)=>{weigh(i,m.geometry);const s=new SkinnedMesh(m.geometry,m.material);s.position.copy(m.position);s.name=m.name;s.castShadow=m.castShadow;s.receiveShadow=m.receiveShadow;let k=group.children.indexOf(m);group.children[k]=s;s.parent=group;m.parent=null;s.updateMatrix();s.bind(skeleton,s.matrix.clone());s.boundingSphere=new Sphere(new Vector3(0,y,0).sub(s.position),7);return s});
 const pose=joints.map(()=>new Quaternion()),mix=joints.map(()=>new Quaternion()),world=joints.map(()=>({p:new Vector3(),q:new Quaternion()})),identity=new Quaternion(),turn=new Quaternion(),X=new Vector3(1,0,0),state={last:null,pace:0,phase:0,wind:0,strike:null};
 // Cache extreme surface points in weight bands on first use (including the dressed mesh).
 const support=new WeakMap(),dirs=[],A=new Vector3(),B=new Vector3(),R=new Vector3();for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++)for(let z=-1;z<=1;z++)if(x||y||z)dirs.push([x,y,z]);
 function samples(m){const g=m.geometry;if(support.has(g))return support.get(g);const p=g.attributes.position,I=g.attributes.skinIndex,W=g.attributes.skinWeight,bands=new Map();for(let i=0;i<p.count;i++){const x=p.getX(i)+m.position.x,y=p.getY(i)+m.position.y,z=p.getZ(i)+m.position.z,a=I.getX(i),b=I.getY(i),w=W.getY(i),key=a+':'+b+':'+Math.round(w*5);let q=bands.get(key);if(!q){q=dirs.map(()=>[-Infinity,null]);bands.set(key,q)}for(let j=0;j<dirs.length;j++){const d=dirs[j],t=x*d[0]+y*d[1]+z*d[2];if(t>q[j][0])q[j]=[t,{i,x,y,z,a,b,w}]}}
  const out=[];for(const q of bands.values()){const seen=new Set();for(const [,v] of q)if(v&&!seen.has(v.i)){seen.add(v.i);out.push(v)}}support.set(g,out);return out}
 function lowSurface(){let low=Infinity;for(const m of pieces)for(const s of samples(m)){vtx.set(s.x,s.y,s.z);const a=world[s.a],b=world[s.b];A.copy(vtx).sub(R.set(...rest[joints[s.a]])).applyQuaternion(a.q).add(a.p);B.copy(vtx).sub(R.set(...rest[joints[s.b]])).applyQuaternion(b.q).add(b.p);low=Math.min(low,A.y*(1-s.w)+B.y*s.w)}return low}
 function blend(k,u,v){if(v<=0)return;readSpiderPose(k,u,mix);for(let i=0;i<pose.length;i++)pose[i].slerp(mix[i],clamp(v))}
 function update(t,o,seed=0,one=null){const dt=state.last===null?0:Math.min(.1,Math.max(0,t-state.last));state.last=t;const walk=clamp(o.move||0),wind=clamp(o.wind||0);state.pace+=(walk-state.pace)*(1-Math.exp(-dt*10));state.phase=phase(state.phase+dt*(.5+state.pace*.8)/clip('walk').time);
  readSpiderPose('idle',phase((t+seed)/clip('idle').time),pose);blend('walk',phase(state.phase+seed*.08),state.pace);
  if(wind>0){state.strike=null;blend('threat-display',.16+.43*wind,ease(wind*2.5))}else if(state.wind>.15)state.strike=t;
  if(state.strike!==null){const u=(t-state.strike)/.65;if(u>=1)state.strike=null;else blend('attack',.28+.72*u,ease((1-u)*4))}
  if(o.swing>.05&&wind===0)blend('attack',.35+.42*(1-clamp(o.swing)),clamp(o.swing)*.8);
  state.wind=wind;if(o.hurt>0)pose[at.head].premultiply(turn.setFromAxisAngle(X,-.16*clamp(o.hurt)));if(one)readSpiderPose(one[0],one[1],pose);
  // The spider's original legs are taller and more splayed than the source rig, so damp the turns.
  for(let i=0;i<pose.length;i++){pose[i].slerp(identity,i<4?.19:.40);const p=up[i]<0?null:world[up[i]],w=world[i];w.p.set(...offsets[i]);if(p){w.p.applyQuaternion(p.q).add(p.p);w.q.copy(p.q).multiply(pose[i])}else w.q.copy(pose[i]);bones[i].quaternion.copy(pose[i])}
  const low=lowSurface();root.position.set(...offsets[at.hips]);if(Number.isFinite(low))root.position.y+=.025-low;state.low=low
 }
 return {pieces,bones,weigh,update,state,dispose:()=>skeleton.dispose()}
}
