// 070c — an original sea dragon. Its red fin arcs follow the real ring actors.
// Head, jaw, forelimbs, whiskers and dorsal membranes all articulate.
import * as T from 'three';
import {wearHide} from './folds.mjs';
const {sin,cos,PI,min,max}=Math,V=(x,y,z)=>new T.Vector3(x,y,z),clamp=x=>max(0,min(1,x));
const mat=color=>new T.MeshLambertMaterial({color,side:T.DoubleSide}),skein=mat('#742e32'),red=mat('#bf4c36'),horn=mat('#ead3a2'),dark=mat('#273637'),base=mat('#526b61'),belly=mat('#b7a978'),gum=mat('#371b2a'),pupil=mat('#111317'),amber=new T.MeshBasicMaterial({color:'#ffd36d'}),c=new T.Color(),green=new T.Color('#456861'),deep=new T.Color('#173c49'),sand=new T.Color('#b4a274');
const sphere=new T.SphereGeometry(1,22,15),cone=new T.ConeGeometry(1,1,8);sphere.userData.keep=cone.userData.keep=true;
const bodyMat=wearHide(new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),1,8);
const add=(g,geo,m,p,s)=>{const o=new T.Mesh(geo,m);if(p)o.position.fromArray(p);if(s)o.scale.fromArray(s);g.add(o);return o};
const ball=(g,p,s,m=base)=>add(g,sphere,m,p,s);
function taper(g,p,d,r,h,m=horn){const o=add(g,cone,m,p,[r,h,r]);o.quaternion.setFromUnitVectors(V(0,1,0),V(...d).normalize());return o}
function line(g,ps,r,m=horn){const curve=new T.CatmullRomCurve3(ps.map(p=>V(...p)));return add(g,new T.TubeGeometry(curve,20,r,7,false),m);}
const N=40,S=16;
function tube(g){const geo=new T.BufferGeometry(),p=new T.BufferAttribute(new Float32Array((N+1)*S*3),3).setUsage(T.DynamicDrawUsage),col=[],uv=[],idx=[];
 for(let i=0;i<=N;i++)for(let j=0;j<S;j++){const a=i*S+j,b=i*S+(j+1)%S,v=cos(j*2*PI/S);c.copy(green).lerp(v>0?deep:sand,Math.abs(v)*.8).multiplyScalar(.93+.07*sin(j*2.8+i*3.7));col.push(c.r,c.g,c.b);uv.push(j/S,i/N);if(i<N)idx.push(a,b,a+S,b,b+S,a+S)}
 geo.setAttribute('position',p);geo.setAttribute('color',new T.Float32BufferAttribute(col,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(idx);const m=add(g,geo,bodyMat);m.frustumCulled=false;
 const n=V(0,0,0),s=V(0,0,0),t=V(0,0,0),up=V(0,1,0),v=V(0,0,0);
 return {m,pose(path,rad){const a=Array.from({length:N+1},(_,i)=>path(i/N));for(let i=0;i<=N;i++){t.copy(a[min(N,i+1)]).sub(a[max(0,i-1)]).normalize();s.crossVectors(up,t).normalize();if(s.lengthSq()<.001)s.set(1,0,0);n.crossVectors(t,s).normalize();const r=rad(i/N);for(let j=0;j<S;j++){const q=j*2*PI/S;v.copy(a[i]).addScaledVector(n,r*cos(q)).addScaledVector(s,r*sin(q));p.setXYZ(i*S+j,v.x,v.y,v.z)}}p.needsUpdate=true;geo.computeVertexNormals();return a}}
}
function sail(g,scale=1){const f=new T.Group();g.add(f);const p=[0,0,2.5,0,2.0,1.8,0,5.4,.3,0,3.8,-1.8,0,.1,-3.5,.16,0,2.5,.16,2,1.8,.16,5.4,.3,.16,3.8,-1.8,.16,.1,-3.5],geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setIndex([0,1,4,1,2,3,1,3,4,5,9,6,6,8,7,6,9,8,0,5,6,0,6,1,1,6,7,1,7,2,2,7,8,2,8,3,3,8,9,3,9,4,4,9,5,4,5,0]);geo.computeVertexNormals();add(f,geo,red);
 for(const q of [[0,2,1.8],[0,5.4,.3],[0,3.8,-1.8]])line(f,[[0,0,-1.1],[0,q[1]*.55,q[2]*.55-.4],q],.10,skein);f.scale.setScalar(scale);return f
}
const fore=(g,s)=>{const root=new T.Group(),wrist=new T.Group();g.add(root);root.add(wrist);root.position.set(s*1.7,-.24,-2.6);ball(root,[s*.62,-.66,-.24],[1.16,.74,.84]);line(root,[[s*.69,-.45,0],[s*1.6,-1.35,.25],[s*2.01,-1.68,1.15]],.49,base);wrist.position.set(s*2.01,-1.68,1.15);ball(wrist,[0,-.12,.55],[.78,.34,.82],dark);
 for(let i=-1;i<=1;i++){line(wrist,[[i*.38,-.10,.72],[i*.53,-.22,1.38],[i*.56,-.50,1.73]],.15,base);taper(wrist,[i*.56,-.46,1.82],[i*.2,-.65,.7],.13,.65)}
 return {root,wrist}}
export function finnedDragonArt(){
 const group=new T.Group(),head=new T.Group(),jaw=new T.Group(),body=tube(group),fins=Array.from({length:7},(_,i)=>sail(group,1-i*.075)),hands=[fore(group,-1),fore(group,1)];group.name='Finned dragon: red-sailed storm dancer';group.add(head);head.add(jaw);jaw.position.set(0,-.72,-1.02);
 ball(head,[0,.15,-.5],[2.45,1.65,2.8],base);ball(head,[0,-.15,1.72],[1.73,1.0,2.9],base);ball(head,[0,-.72,1.7],[1.65,.26,2.65],gum);ball(jaw,[0,-.12,2.55],[1.65,.54,2.65],belly);ball(jaw,[0,.24,2.55],[1.55,.15,2.4],gum);
 const whiskers=[];
 for(const s of [-1,1]){ball(head,[s*1.88,.67,1],[.63,.55,.72],dark);ball(head,[s*2.18,.75,1.20],[.30,.31,.38],amber);ball(head,[s*2.36,.74,1.21],[.071,.22,.16],pupil);const brow=ball(head,[s*1.95,1.04,1.16],[.66,.28,.76],dark);brow.rotation.z=-s*.23;ball(head,[s*.85,.45,3.62],[.20,.12,.24],dark);
  line(head,[[s*1.56,1.1,-1.2],[s*2.1,2.6,-2.1],[s*2.58,4.35,-3.3],[s*2.13,5.0,-4.2]],.25,horn);taper(head,[s*2.13,5,-4.2],[-s*.32,.4,-.9],.19,1.0);
  for(let i=0;i<4;i++){const y=.36+i*.15,z=-1.4-i*.45;taper(head,[s*(1.65+i*.13),y,z],[s*.65,.4,-.65],.32,1.65-i*.14,red)}
  for(let i=0;i<6;i++){const x=s*(.55+.18*i),z=3.83-.55*i;taper(head,[x,-.70,z],[0,-1,0],.12,.64-i*.045);taper(jaw,[x,.28,z+1.02],[0,1,0],.11,.51)}
  const w=new T.Group();head.add(w);w.position.set(s*1.20,.15,3.35);line(w,[[0,0,0],[s*1.8,-.05,1.15],[s*3.65,.23,.65],[s*5.5,1.65,-1.1],[s*6.1,2.1,-3.4]],.14,horn);whiskers.push(w);
 }
 for(let i=0;i<5;i++)taper(head,[0,1.4-i*.06,-.7-i*.63],[0,.82,-.5],.4,1.9-i*.10,red);
 return {group,seaMonster(o,t){const w=clamp(o.wind||0),spent=o.mode==='spent'?1:0,breath=o.mode==='breath'?w:0;
  const path=u=>V(sin(u*8-t*2.1)*(1.2+u*3.7)*u,(-1+(.6+1.2*breath)*sin(u*PI*2-t*1.8))+(14.4-11.4*spent+2.1*breath)*Math.exp(-u*(spent?5.9:3.9)),4.2-u*(27-3*breath));
  const a=body.pose(path,u=>1.8-.57*u+.10*sin(PI*u));head.position.copy(a[0]);head.rotation.set(.07+.12*spent-.18*breath,.10*sin(t*2),.055*sin(t*2.8));jaw.rotation.x=.12+.68*breath;
  whiskers.forEach((q,i)=>{q.rotation.y=.13*sin(t*3+i);q.rotation.z=.09*cos(t*2.7+i)});hands.forEach(({root,wrist},i)=>{const s=i*2-1;root.position.copy(path(.18));root.position.x+=s*1.52;root.rotation.x=-.2+.35*sin(t*3+i*PI)+.44*breath;root.rotation.z=s*(.18+.25*breath);wrist.rotation.x=.24*sin(t*3+i)});
  fins.forEach((f,i)=>{const u=.17+i*.12,p=path(u),q=path(min(1,u+.03));f.position.copy(p);f.position.y+=1.05;f.rotation.y=Math.atan2(p.x-q.x,p.z-q.z);f.rotation.z=.12*sin(t*3+i*.72)});
 }};
}
export function dragonCoilArt(){
 const group=new T.Group(),body=tube(group),fins=[sail(group,.83),sail(group,.74)];group.name='Finned dragon: red coil arc';
 return {group,seaMonster(o,t){const path=u=>V(.8*sin((u-.5)*PI),-2.0+3.2*sin(u*PI)+.18*sin(t*2),5.2-u*10.4);body.pose(path,u=>1.1+.4*sin(u*PI));fins.forEach((f,i)=>{const u=.31+i*.34;f.position.copy(path(u));f.position.y+=.86;f.rotation.z=.12*sin(t*3+i*.7)})}};
}
