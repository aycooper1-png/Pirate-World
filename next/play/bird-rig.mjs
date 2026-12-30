// 110 · Ordinary birds: articulated feathered wings and a bending neck/tail.
// CC0 Mesh2Motion rotations only; original Pirate World shapes and game timing stay intact.
import {Bone,Skeleton,SkinnedMesh,BufferAttribute,Matrix4,Quaternion,Vector3,Sphere} from 'three';
import {joints,parent,moves} from '../bird-data.js';
const at=Object.fromEntries(joints.map((j,i)=>[j,i])),up=joints.map(k=>parent[k]?at[parent[k]]:-1);
const clamp=x=>Math.max(0,Math.min(1,x)),smooth=x=>{x=clamp(x);return x*x*(3-2*x)},phase=x=>((x%1)+1)%1;
const decoded=new Map();
function clip(k){if(!decoded.has(k)){
 const [time,n,s]=moves[k],buf=atob(s),bytes=Uint8Array.from(buf,c=>c.charCodeAt(0)),view=new DataView(bytes.buffer),values=new Float32Array(bytes.length/2);
 for(let i=0;i<values.length;i++)values[i]=view.getInt16(i*2,true)/32767;decoded.set(k,{time,n,values})
}return decoded.get(k)}
export const birdMoves=Object.keys(moves);
export function readBirdPose(name,u,out=joints.map(()=>new Quaternion())){
 const {n,values}=clip(name),f=clamp(u)*(n-1),i=Math.min(n-2,Math.floor(f)),stride=joints.length*4,a=i*stride,b=a+stride,q=new Quaternion();
 for(let j=0;j<joints.length;j++)out[j].fromArray(values,a+4*j).normalize().slerp(q.fromArray(values,b+4*j).normalize(),f-i);
 return out
}
export function rigBird(group,wings,body,o){
 const [w,h,l]=o.body,W=o.wings,H=o.head,rest={hips:[0,0,-.2*l],body:[0,.04,l*.18],head:[0,.18,l+.13],tail:[0,0,-l*.8]};
 for(const wing of wings){const side=wing.position.x<0?-1:1,k=side<0?'right':'left',p=wing.position;rest[k]=[p.x,p.y,p.z];rest[k+'Mid']=[p.x+side*W*.40,p.y+.12,p.z+.23];rest[k+'Tip']=[p.x+side*W*.74,p.y+.12,p.z-.08]}
 const bones=joints.map(k=>{const b=new Bone();b.name=k;return b});
 const offsets=joints.map((k,i)=>{const p=rest[k],r=up[i]<0?[0,0,0]:rest[joints[up[i]]];return p.map((v,a)=>v-r[a])});
 for(let i=0;i<bones.length;i++){bones[i].position.set(...offsets[i]);(up[i]<0?group:bones[up[i]]).add(bones[i])}
 const skeleton=new Skeleton(bones,joints.map(k=>new Matrix4().makeTranslation(...rest[k].map(v=>-v))));
 const originals=[...wings,body];
 function weigh(index,g){
  if(g.attributes.skinIndex)return;const m=originals[index],p=g.attributes.position,n=p.count,I=new Uint8Array(n*4),S=new Float32Array(n*4);
  for(let i=0;i<n;i++){
   let a,b,t;
   if(index<wings.length){const k=m.position.x<0?'right':'left',f=Math.abs(p.getX(i))/W;
    if(f<.56){a=k;b=k+'Mid';t=smooth((f-.22)/.34)}else{a=k+'Mid';b=k+'Tip';t=smooth((f-.56)/.35)}
   }else{const z=p.getZ(i);if(z<-.55*l){a='hips';b='tail';t=smooth((-z-.55*l)/(.52*l))}else if(z>l*.56){a='body';b='head';t=smooth((z-l*.56)/(H*.85+l*.18))}else{a='hips';b='body';t=smooth((z+l*.55)/(l*1.1))}}
   I[i*4]=at[a];I[i*4+1]=at[b];S[i*4]=1-t;S[i*4+1]=t;
  }
  g.setAttribute('skinIndex',new BufferAttribute(I,4));g.setAttribute('skinWeight',new BufferAttribute(S,4));
 }
 const pieces=originals.map((m,index)=>{
  const g=m.geometry;weigh(index,g);
  const mesh=new SkinnedMesh(g,m.material);mesh.name=m.name;mesh.position.copy(m.position);mesh.castShadow=m.castShadow;mesh.receiveShadow=m.receiveShadow;
  const idx=group.children.indexOf(m);group.children[idx]=mesh;mesh.parent=group;m.parent=null;
  mesh.updateMatrix();mesh.bind(skeleton,mesh.matrix.clone());
  mesh.boundingSphere=new Sphere(new Vector3(0,0,0).sub(mesh.position),Math.max(W*1.7,l*2+H*2)+w);
  return mesh
 });
 const pose=joints.map(()=>new Quaternion()),mix=joints.map(()=>new Quaternion()),depart=joints.map(()=>new Quaternion()),pitch=new Quaternion(),X=new Vector3(1,0,0);
 const state={last:null,flap:0,glide:0,settled:null,transition:null,changed:0,wind:0};
 function blend(name,u,k){if(k<=0)return;readBirdPose(name,u,mix);for(let i=0;i<pose.length;i++)pose[i].slerp(mix[i],clamp(k))}
 function update(t,o,seed=0,one=null){
  const dt=state.last===null?0:Math.max(0,Math.min(.1,t-state.last)),settled=!!o.settled,wind=clamp(o.wind||0);
  state.last=t;if(state.settled!==null&&settled!==state.settled){state.transition=settled?'land':'take-off';state.changed=t;for(let i=0;i<bones.length;i++)depart[i].copy(bones[i].quaternion)}
  state.settled=settled;
  state.flap=phase(state.flap+dt/(clip('flap').time)*(1+clamp(o.move||0)*.22));
  const target=o.swing>.15||wind>.1?1:(o.move||0)>.45?.5:.12;state.glide+=(target-state.glide)*(1-Math.exp(-dt*7));
  if(settled)readBirdPose('idle',phase((t+seed)/clip('idle').time),pose);
  else{readBirdPose('flap',phase(state.flap+seed*.071),pose);blend('glide',phase((t+seed)/clip('glide').time),state.glide)}
  if(state.transition){const q=(t-state.changed)/(state.transition==='land'?.62:.48);if(q>=1)state.transition=null;else{blend(state.transition,q,smooth((1-q)*5));const k=smooth(q*6);for(let i=0;i<pose.length;i++)pose[i].slerp(depart[i],1-k)}}
  // The enemy's real wind-up and swoop, not a separate attack timer, drive the pose.
  if(wind&&!settled){blend('take-off',.23+.19*wind,smooth(wind*2.4)*.66);pose[at.body].premultiply(pitch.setFromAxisAngle(X,-.23*wind));pose[at.head].premultiply(pitch.setFromAxisAngle(X,.19*wind))}
  else if(!settled&&o.swing>0){blend('glide',.2,.94);pose[at.body].premultiply(pitch.setFromAxisAngle(X,.34*clamp(o.swing)))}
  if(o.hurt>0)pose[at.head].premultiply(pitch.setFromAxisAngle(X,-.18*clamp(o.hurt)));
  if(one)readBirdPose(one[0],one[1],pose);
  for(let i=0;i<bones.length;i++)bones[i].quaternion.copy(pose[i]);
  state.wind=wind;
 }
 return {pieces,bones,update,state,weigh,dispose:()=>skeleton.dispose()}
}
