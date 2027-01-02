// Smoothly weighted nine-body chain and hinged jaw on the existing sculpted snake.
// Rotations derived from Mesh2Motion CC0 snake, original Pirate World mesh and attack timing.
import {Bone,Skeleton,SkinnedMesh,BufferAttribute,Matrix4,Quaternion,Vector3,Sphere} from 'three';
import {joints,parent,moves} from '../snake-data.js';
const at=Object.fromEntries(joints.map((j,i)=>[j,i])),up=joints.map(k=>parent[k]?at[parent[k]]:-1);
const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)},phase=x=>((x%1)+1)%1;
const cache=new Map();
function clip(k){if(!cache.has(k)){const [time,n,s]=moves[k],bytes=Uint8Array.from(atob(s),c=>c.charCodeAt(0)),v=new DataView(bytes.buffer),values=new Float32Array(bytes.length/2);for(let i=0;i<values.length;i++)values[i]=v.getInt16(i*2,true)/32767;cache.set(k,{time,n,values})}return cache.get(k)}
export function readSnakePose(k,u,out=joints.map(()=>new Quaternion())){const {n,values}=clip(k),f=clamp(u)*(n-1),i=Math.min(n-2,Math.floor(f)),stride=joints.length*4,q=new Quaternion();for(let j=0;j<joints.length;j++)out[j].fromArray(values,i*stride+j*4).normalize().slerp(q.fromArray(values,(i+1)*stride+j*4).normalize(),f-i);return out}
export function rigSnake(group,sections){
 const rest={head:[0,.84,.46],jaw:[0,.72,.56]};for(let i=0;i<sections.length;i++)rest['spine'+i]=sections[i].position.toArray();
 const bones=joints.map(k=>{const b=new Bone();b.name=k;return b}),off=joints.map((k,i)=>rest[k].map((v,a)=>v-(up[i]<0?0:rest[joints[up[i]]][a])));
 for(let i=0;i<bones.length;i++){bones[i].position.set(...off[i]);(up[i]<0?group:bones[up[i]]).add(bones[i])}
 const root=bones[at.spine0],skeleton=new Skeleton(bones,joints.map(k=>new Matrix4().makeTranslation(...rest[k].map(v=>-v))));
 function weigh(index,g){if(g.attributes.skinIndex)return;const p=g.attributes.position,n=p.count,I=new Uint8Array(n*4),S=new Float32Array(n*4);
  for(let i=0;i<n;i++){const z=p.getZ(i)+sections[index].position.z,y=p.getY(i)+sections[index].position.y;let a,b,t;
   if(z>.28){a='spine0';b='head';t=ease((z-.28)/.35);if(z>.67&&y<.82){a='head';b='jaw';t=ease((.82-y)/.22)*ease((z-.67)/.24)}}
   else{const f=clamp(-z/(.8*(sections.length-1)))*(sections.length-1),j=Math.min(sections.length-2,Math.floor(f));a='spine'+j;b='spine'+(j+1);t=ease(f-j)}
   I[i*4]=at[a];I[i*4+1]=at[b];S[i*4]=1-t;S[i*4+1]=t}
  g.setAttribute('skinIndex',new BufferAttribute(I,4));g.setAttribute('skinWeight',new BufferAttribute(S,4))
 }
 const pieces=sections.map((m,index)=>{weigh(index,m.geometry);const mesh=new SkinnedMesh(m.geometry,m.material);mesh.position.copy(m.position);mesh.name=m.name;mesh.castShadow=m.castShadow;mesh.receiveShadow=m.receiveShadow;
 const j=group.children.indexOf(m);group.children[j]=mesh;mesh.parent=group;m.parent=null;mesh.updateMatrix();mesh.bind(skeleton,mesh.matrix.clone());mesh.boundingSphere=new Sphere(new Vector3(0,.6,-3).sub(mesh.position),8);return mesh});
 const pose=joints.map(()=>new Quaternion()),mix=joints.map(()=>new Quaternion()),world=joints.map(()=>({q:new Quaternion(),p:new Vector3()})),pitch=new Quaternion(),X=new Vector3(1,0,0),state={last:null,pace:0,phase:0,wind:0,strikeAt:null};
 // Apply the source joint turns in world order; keep the belly out of the ground.
 const order=[at.spine0,...Array.from({length:8},(_,i)=>at['spine'+(i+1)]),at.head,at.jaw];
 // Cache the actual surface's support points by geometry (including when the full sculpture arrives).
 // At most 26 points per weight band, not every vertex, are transformed per animation frame.
 const support=new WeakMap(),dirs=[];for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++)for(let z=-1;z<=1;z++)if(x||y||z)dirs.push([x,y,z]);
 const tmpA=new Vector3(),tmpB=new Vector3(),vtx=new Vector3();
 function supports(m){const g=m.geometry;if(support.has(g))return support.get(g);const p=g.attributes.position,I=g.attributes.skinIndex,W=g.attributes.skinWeight,bands=new Map();
  for(let i=0;i<p.count;i++){const x=p.getX(i)+m.position.x,y=p.getY(i)+m.position.y,z=p.getZ(i)+m.position.z,a=I.getX(i),b=I.getY(i),w=W.getY(i),id=a+':'+b+':'+Math.round(w*3);let q=bands.get(id);if(!q){q=dirs.map(()=>[-Infinity,null]);bands.set(id,q)}for(let j=0;j<dirs.length;j++){const d=dirs[j],k=x*d[0]+y*d[1]+z*d[2];if(k>q[j][0])q[j]=[k,{i,x,y,z,a,b,w}]}}
  const out=[];for(const q of bands.values()){const seen=new Set();for(const [,v] of q)if(v&&!seen.has(v.i)){seen.add(v.i);out.push(v)}}support.set(g,out);return out
 }
 function surfaceLow(){let low=Infinity;for(const m of pieces)for(const s of supports(m)){vtx.set(s.x,s.y,s.z);const a=world[s.a],b=world[s.b],r=rest[joints[s.a]],q=rest[joints[s.b]];tmpA.copy(vtx).sub(tmpB.set(...r)).applyQuaternion(a.q).add(a.p);tmpB.copy(vtx).sub(vtx.set(...q)).applyQuaternion(b.q).add(b.p);low=Math.min(low,tmpA.y*(1-s.w)+tmpB.y*s.w)}return low}

 function blend(k,u,v){if(v<=0)return;readSnakePose(k,u,mix);for(let i=0;i<pose.length;i++)pose[i].slerp(mix[i],clamp(v))}
 function update(t,o,seed=0,one=null){const dt=state.last===null?0:Math.min(.1,Math.max(0,t-state.last));state.last=t;const wind=clamp(o.wind||0),move=clamp(o.move||0);state.pace+=(move-state.pace)*(1-Math.exp(-dt*9));state.phase=phase(state.phase+dt/clip('sidewinding').time*(.45+state.pace*.85));
  readSnakePose('idle',phase((t+seed)/clip('idle').time),pose);blend('sidewinding',state.phase,state.pace);
  if(wind>0){state.strikeAt=null;blend('bite',.32*wind,ease(wind*2));}
  else if(state.wind>.45){state.strikeAt=t}
  if(state.strikeAt!==null){const u=(t-state.strikeAt)/.42;if(u>=1)state.strikeAt=null;else blend('bite',.32+.68*u,ease((1-u)*4))}
  state.wind=wind;if(o.hurt>0)pose[at.head].premultiply(pitch.setFromAxisAngle(X,-.24*clamp(o.hurt)));
  if(one)readSnakePose(one[0],one[1],pose);
  // The source clips have real turns; retain most of the wave while avoiding an over-tight self crossing on the longer original body.
  for(let i=0;i<pose.length;i++)if(joints[i].startsWith('spine'))pose[i].slerp(pitch.identity(),.18);
  let low=Infinity;for(const i of order){const w=world[i],p=up[i]<0?null:world[up[i]];w.p.set(...off[i]);if(p){w.p.applyQuaternion(p.q).add(p.p);w.q.copy(p.q).multiply(pose[i])}else w.q.copy(pose[i]);if(joints[i].startsWith('spine')){const j=+joints[i].slice(5),radius=Math.max(.12,.64-.055*j)*.95;low=Math.min(low,w.p.y-radius)}}
  for(let i=0;i<bones.length;i++)bones[i].quaternion.copy(pose[i]);root.position.set(...off[at.spine0]);low=surfaceLow();root.position.y+=Math.max(0,.025-low);state.low=low
 }
 return {pieces,bones,weigh,update,state,dispose:()=>skeleton.dispose()}
}
