// 106 · Four-legged animals get joints: a back that bends, neck, head, tail, and legs with knee and heel. The movements are free ones of a fox and a horse
// (Mesh2Motion, CC0, animal-data.js), put on our own bodies. Their pieces stay the pieces of play/beasts.js, so the bodies from Blender still fit.
import {Bone,Skeleton,SkinnedMesh,BufferAttribute,Matrix4,Quaternion,Vector3,Sphere} from 'three';
import {joints,parent,moves} from '../animal-data.js';
const {sin,PI,max,min,abs,hypot}=Math,N=joints.length,W=N*4+3,sat=v=>max(0,min(1,v)),soft=v=>{v=sat(v);return v*v*(3-2*v)},X=new Vector3(1,0,0),Y=new Vector3(0,1,0);
const at=Object.fromEntries(joints.map((k,i)=>[k,i])),up=joints.map(k=>parent[k]?at[parent[k]]:-1),front=['spine','chest','neck','head'].map(k=>at[k]);
const open=new Map(),get=name=>{if(!open.has(name)){const m=moves[name],s=atob(m[3]),u=new Uint8Array(s.length);for(let i=0;i<u.length;i++)u[i]=s.charCodeAt(i);open.set(name,{time:m[0],n:m[1],pace:m[2],v:new Int16Array(u.buffer)})}return open.get(name)};
export const moveNames=Object.keys(moves);
// Who goes on paws and who on hooves.
// Heavy heads and short legs bend down less, or the nose would go into the ground.
const stoop={boar:.5,bull:.75,rat:.55,lizard:.35};
export const gaits={hound:'paw',cat:'paw',rat:'paw',lizard:'paw',skipper:'paw',dusthound:'paw',boar:'hoof',bull:'hoof',stag:'hoof',rimehorn:'hoof'};
const qa=new Quaternion(),qb=new Quaternion(),qc=new Quaternion(),v3=new Vector3();
// pose: nineteen turns and the way of the hips. at: 0 to 1 through the move, w: how much of it.
function mix(pose,name,u,w,only){
 if(!(w>.002))return;const m=get(name),f=sat(u)*(m.n-1),i=min(m.n-2,Math.floor(f)),k=f-i,p=i*W,q=p+W,v=m.v;w=min(1,w);
 for(const j of only||joints.keys()){qa.fromArray(v,p+j*4).normalize();qb.fromArray(v,q+j*4).normalize();pose.q[j].slerp(qa.slerp(qb,k),w)}
 if(!only)for(let e=0;e<3;e++){const c=(v[p+N*4+e]+(v[q+N*4+e]-v[p+N*4+e])*k)/8000;pose.h[e]+=(c-pose.h[e])*w}
}
// Which joints carry a point of the body or of a leg. All numbers are the ones the body was drawn with.
function weigh(g,piece,B){
 if(g.attributes.skinIndex)return;const p=g.attributes.position,n=p.count,I=new Uint8Array(n*4),S=new Float32Array(n*4),{l,L,H,Y0,Z,tail,horns}=B,leg=piece<4;
 // The chain along the body from the tip of the tail to the head: where one joint hands over to the next, and over what distance.
 const line=[['tip',-l*.95-tail*.5,tail*.25+.05],['tail',-l*.98,l*.12],['hips',-l*.36,l*.34],['spine',l*.2,l*.34],['chest',l*.84,l*.2],['neck',Z-H*.62,H*.4],['head']];
 for(let i=0;i<n;i++){const y=p.getY(i),z=p.getZ(i);let a,b,k;
  if(leg){const e=(piece&1)?'b':'f',s=piece<2?'-':'+',cut=e==='b'?[-.40,-.68]:[-.44,-.76],r=.13*L;if(y>cut[0]*L+r){a=b=e+'up'+s;k=0}else if(y>(cut[0]+cut[1])/2*L){a=e+'up'+s;b=e+'low'+s;k=sat((cut[0]*L+r-y)/(2*r))}else{a=e+'low'+s;b=e+'foot'+s;k=sat((cut[1]*L+r*.8-y)/(1.6*r))}}
  else if(z>l*.3&&y>horns){a=b='head';k=0}
  else{let j=0;while(j<6&&z>line[j][1]+line[j][2])j++;a=line[j][0];b=j<6?line[j+1][0]:a;k=j<6?soft((z-line[j][1]+line[j][2])/(2*line[j][2])):0}
  I[i*4]=at[a];I[i*4+1]=at[b];S[i*4]=1-k;S[i*4+1]=k}
 g.setAttribute('skinIndex',new BufferAttribute(I,4));g.setAttribute('skinWeight',new BufferAttribute(S,4))
}
// group: the animal, legs: its four leg pieces (left front, left hind, right front, right hind), o: its measures.
export function rigFour(group,legs,body,o,kind){
 const [w,h,l]=o.body,y=o.h,H=o.head,Y0=y+h*.45,Z=l+H*.5,L=y-h*.2,tail=[0,1.35,1.9,2.6][o.tail||0],B={l,L,H,Y0,Z,tail,horns:Y0+H*(kind==='rimehorn'?1.65:.9)};
 const rest={hips:[0,y+.1*h,-l*.72],spine:[0,y+.1*h,-l*.05],chest:[0,y+.1*h,l*.5],neck:[0,y+.2*h,l*.86],head:[0,Y0,Z-H*.55],tail:[0,y+.1*h,-l*.95],tip:[0,y+(o.tail===1?.4:-.2),-l*.95-tail*.5]};
 for(const [i,m] of legs.entries()){const e=(i&1)?'b':'f',s=i<2?'-':'+',cut=e==='b'?[-.40,-.68]:[-.44,-.76],{x,z}=m.position;rest[e+'up'+s]=[x,L,z];rest[e+'low'+s]=[x,L+cut[0]*L,z+(e==='b'?.16:0)];rest[e+'foot'+s]=[x,L+cut[1]*L,z-(e==='b'?.2:0)]}
 const bones=joints.map(k=>{const b=new Bone();b.name=k;return b}),off=joints.map((k,i)=>{const p=rest[k],q=up[i]<0?[0,0,0]:rest[joints[up[i]]];return [p[0]-q[0],p[1]-q[1],p[2]-q[2]]});
 bones.forEach((b,i)=>{b.position.set(...off[i]);(up[i]<0?group:bones[up[i]]).add(b)});
 const skeleton=new Skeleton(bones,joints.map(k=>new Matrix4().makeTranslation(-rest[k][0],-rest[k][1],-rest[k][2])));
 const pieces=[...legs,body].map((m,i)=>{const s=new SkinnedMesh(m.geometry,m.material);weigh(s.geometry,i,B);s.name=m.name;s.position.copy(m.position);s.castShadow=m.castShadow;s.receiveShadow=m.receiveShadow;group.children[group.children.indexOf(m)]=s;s.parent=group;m.parent=null;
  s.updateMatrix();s.bind(skeleton,s.matrix.clone());s.boundingSphere=new Sphere(new Vector3(0,y,0).sub(s.position),(l+H+tail)*1.5+y);return s});
 const legZ=joints.map((k,i)=>i).filter(i=>/foot/.test(joints[i])),pose={q:joints.map(()=>new Quaternion()),h:[0,0,0]},world=joints.map(()=>({q:new Quaternion(),p:new Vector3()})),who=gaits[kind],long={lizard:.65,rat:.4}[kind]||0;
 const s={kind,pace:0,phase:0,go:0,fast:0,last:null,x:0,z:0,act:null,actAt:0,wind:0,windOn:'',rest:2,n:0,calm:0};
 // one: play exactly this move at this place (for pictures and tests).
 function update(t,o,seed=0,one=null){
  const dt=s.last===null?0:max(0,min(.1,t-s.last)),size=o.size||1,near=(v,to,k)=>v+(to-v)*(1-Math.exp(-dt*k));
  let v=0;if(s.last!==null&&dt>.001){v=hypot(o.x-s.x,o.z-s.z)/dt/(L*size);if(v>40)v=0}
  s.last=t;s.x=o.x;s.z=o.z;const walk=get(who+'-walk').pace,run=get(who+'-run').pace,mv=sat(o.move||0);if(mv>.05&&v<.05)v=mv*run*.8;
  s.pace=near(s.pace,v,14);s.go=near(s.go,s.pace>.12?1:0,10);s.fast=near(s.fast,soft((s.pace-walk*1.5)/(run*.62-walk*1.5)),8);
  // The feet follow the ground. Very quick little legs stop counting where nobody could see them any more.
  const turn=s.fast>.5?s.pace/run/get(who+'-run').time:s.pace/walk/get(who+'-walk').time;s.phase=(s.phase+dt*min(s.fast>.5?3.1:2.3,turn))%1;
  for(const q of pose.q)q.identity();pose.h.fill(0);
  const idle=get(who+'-idle').time;mix(pose,who+'-idle',((t+seed)%idle)/idle,1);mix(pose,who+'-walk',s.phase,s.go);mix(pose,who+'-run',s.phase,s.go*s.fast);
  // Before a blow: down on the haunches, head back, or up on the hind legs. The blow itself is the rest of the same movement.
  const wind=o.wind||0,how=!wind?s.windOn:o.attack==='slam'?'rear':who==='hoof'?'butt':'bite';
  if(wind>0){s.windOn=how;s.act=null;s.calm=0;if(how==='rear')mix(pose,'hoof-rear',.42*soft(wind),soft(wind*5));else if(how==='butt')mix(pose,'hoof-butt',.5*wind,soft(wind*4));else{mix(pose,'paw-low',.5,soft(wind*1.6)*.9*(stoop[kind]||1));mix(pose,'paw-bite',.16*wind,soft(wind*2)*.5,front)}}
  else if(s.wind>.5){s.act=how==='rear'?['hoof-rear',.42,.8,.42]:how==='butt'?['hoof-butt',.5,1,.45]:['paw-bite',.22,.95,.42];s.actAt=t}
  s.wind=wind;
  // Now and then, when all is quiet: grazing, or a good shake.
  const quiet=!wind&&!o.attack&&!(o.move>.05)&&s.pace<.1;s.calm=quiet?s.calm+dt:0;if(!quiet&&s.act?.idle)s.act=null;
  if(quiet&&!s.act&&s.calm>s.rest){s.n++;s.rest=4+7*abs(sin(seed*3.1+s.n*2.7));s.calm=0;const m=who==='hoof'?kind==='rimehorn'?null:'hoof-eat':kind==='lizard'?null:'paw-shake';if(m){s.act=[m,0,1,get(m).time*(m==='hoof-eat'?2:1)];s.act.idle=1;s.actAt=t}}
  if(s.act){const [m,a,b,time]=s.act,u=(t-s.actAt)/time;if(u>=1)s.act=null;else{const turns=m==='hoof-eat'?2:1,k=soft(u*(s.act.idle?7:12))*soft((1-u)*(s.act.idle?7:3.5))*(m==='hoof-eat'?stoop[kind]||1:1);mix(pose,m,turns>1?(u*turns)%1:a+(b-a)*u,k,!s.act.idle&&s.go>.4?front:undefined)}}
  if(one){for(const q of pose.q)q.identity();pose.h.fill(0);mix(pose,who+'-idle',0,1);mix(pose,one[0],one[1],/eat|low/.test(one[0])?stoop[kind]||1:1)}
  // On a long, low body the same turn of the back would lift whole feet off the ground.
  if(long)for(const k of ['hips','spine','chest'])pose.q[at[k]].slerp(qc.identity(),long);
  // A lizard winds its whole back at every step.
  if(kind==='lizard'){const a=sin(s.phase*2*PI)*.22*s.go+.04*sin(t*1.3+seed);for(const [k,f] of [['hips',1],['bup-',-1],['bup+',-1],['spine',-2],['fup-',1],['fup+',1],['neck',1.6],['tail',-2.2],['tip',1.6]])pose.q[at[k]].premultiply(qc.setFromAxisAngle(Y,a*f))}
  if(o.hurt>0){pose.q[at.neck].premultiply(qc.setFromAxisAngle(X,-.5*o.hurt));pose.q[at.spine].premultiply(qc.setFromAxisAngle(X,-.18*o.hurt))}
  // Out of breath after a blow that missed: the head hangs. That is the moment to strike.
  if(o.open>0&&!wind){const k=min(1,o.open*8);for(const [j,a] of [['spine',.12],['neck',.42],['head',.2]])pose.q[at[j]].premultiply(qc.setFromAxisAngle(X,a*k))}
  // Where the soles are now; the body rises or sinks until the lowest one stands on the ground (unless a run has all four in the air).
  let low=9;for(let i=0;i<N;i++){const a=world[i],b=up[i]<0?null:world[up[i]];v3.set(off[i][0]+(b?0:pose.h[0]*L),off[i][1]+(b?0:pose.h[1]*L),off[i][2]+(b?0:pose.h[2]*L));if(b){a.p.copy(v3).applyQuaternion(b.q).add(b.p);a.q.copy(b.q).multiply(pose.q[i])}else{a.p.copy(v3);a.q.copy(pose.q[i])}}
  for(const i of legZ){v3.set(0,-rest[joints[i]][1],0).applyQuaternion(world[i].q);low=min(low,world[i].p.y+v3.y)}
  const lift=low<0||one?-low:-low*(1-s.go*s.fast);
  for(let i=0;i<N;i++)bones[i].quaternion.copy(pose.q[i]);bones[0].position.set(off[0][0]+pose.h[0]*L,off[0][1]+pose.h[1]*L+lift,off[0][2]+pose.h[2]*L);s.low=low
 }
 return {pieces,update,state:s,weigh:(i,g)=>weigh(g,i,B),soles:()=>legZ.map(i=>v3.set(0,-rest[joints[i]][1],0).applyMatrix4(bones[i].matrixWorld).toArray()),dispose:()=>skeleton.dispose()}
}
