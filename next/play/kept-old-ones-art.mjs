// Idris Sunmark and Osric Vardane as AJ kept them, for their fights on Test Island (AI: Claude; rules by GPT).
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {T,PI,sin,cos,abs,lerp,mat,lit,body,put,ell,box,rod,line,cloth,sleeves,coat,rope,glowLine,halo,TORSO} from './kept-kit.mjs';
const clamp=t=>Math.max(0,Math.min(1,t)),smooth=t=>{t=clamp(t);return t*t*(3-2*t)};
const stand={'upper-':[.03,0,-.10],'upper+':[.03,0,.10],'forearm-':[-.22,0,0],'forearm+':[-.22,0,0]};
function idris(){
 const A=body({elder:true,seed:20,skin:'#a87552',hair:'#f1ece2',iris:'#c99b3a',kind:'slender',shirt:'#e4d6b4',arm:'#b8954d',legs:'#7d6b4b',boots:'#6d5236',face:{old:1.25,gaunt:.75,eye:'#d9a23a'},cut:(k,x,y,z)=>k===4&&y<5.45&&z>.2});
 const gold=mat('#c9a65a',.93),dark=mat('#a27f3b',.9),bright=mat('#e7c97a',.85),white=mat('#f4f0e6',.95);
 coat(A,gold,{open:.20,hem:.62,flare:.86,fold:.022});sleeves(A,gold,{top:.29,mid:.25,end:.34,cuff:dark});
 cloth(A.on.chest,dark,[[5.22,.36,.33,-.03],[5.0,.44,.36,-.01],[4.88,.60,.40,0]],.5,2*PI-.5,{seg:40});
 for(const s of [-1,1])line(A.on.chest,dark,[[s*.17,4.95,.31],[s*.14,4.6,.50],[s*.12,4.1,.49],[s*.11,3.5,.49]],.03);
 // four empty places: the cloth under the lost badges kept its old gold, the thread is still there
 for(const [x,y,z,r] of [[-.36,4.62,.52,-.46],[.36,4.62,.52,.46],[-.36,4.24,.475,-.46],[.36,4.24,.475,.46]]){const d=put(A.on.chest,new T.CylinderGeometry(.115,.115,.02,24),bright,x,y,z);d.rotation.set(PI/2,0,-r);d.rotation.order='YXZ';d.rotation.y=r;for(let i=0;i<8;i++){const a=i*PI/4;const q=box(A.on.chest,dark,x+.125*cos(a)*cos(r),y+.125*sin(a),z-.125*cos(a)*sin(r)+.012,.018,.045,.012);q.rotation.z=a+PI/2}}
 cloth(A.on.head,white,[[5.95,.40,.44,-.05,.01],[5.5,.42,.44,-.07,.02],[4.9,.46,.40,-.12,.03],[4.3,.30,.30,-.22,.03]],PI*.62,PI*1.38,{seg:40,flutes:12,rag:.05});
 // beard in one braid
 const H=A.on.head;for(let i=0;i<11;i++){const t=i/10,w=.15*(1-t*.55);for(const s of [-1,1]){const e=ell(H,white,s*w*.42,5.30-t*1.35,.43+.12*sin(t*2)-(t>.2?.0:.02),w*.72,.105,.10*(1-t*.3));e.rotation.z=s*.6}}
 ell(H,white,0,5.36,.36,.24,.17,.13);line(H,dark,[[-.07,4.01,.55],[0,3.99,.61],[.07,4.01,.55]],.035);ell(H,white,0,3.88,.52,.06,.12,.05);
 // rope burns round both hands
 for(const s of [-1,1]){const k=s<0?'-':'+';for(let i=0;i<3;i++){const y=2.96-i*.09,p=[];for(let a=0;a<9;a++)p.push([s*1.05+.112*sin(a*PI/4),y+.03*sin(a*PI/4),.15+.17*cos(a*PI/4)]);line(A.on['hand'+k],mat('#8c3b2c',.9),p,.014)}}
 return A}

function osric(){
 const A=body({seed:23,skin:'#dcebf4',hair:'#eaf6ff',iris:'#6fd0ff',kind:'broad',shirt:'#6b8296',legs:'#3f5468',boots:'#4c5b69',cuffs:'#8aa4b8',arm:'#2f5573',face:{pale:.75,tone:'#b9d3e2',old:.8,gaunt:1,stern:.8,brow:'#e9f5fb',eye:'#6fd6ff',ink:'#41637c'},cut:(k,x,y,z)=>k===4&&y<5.5&&z>.15});
 const steel=mat('#7f9bb2',.42,.45),fur=mat('#f2f8fc',.98),cloak=mat('#2f5573',.92),ice=mat('#bfe8fb',.12,.1,.25,{transparent:true,opacity:.86}),frost=mat('#f4fbff',.8,0,.16);
 cloth(A.on.chest,steel,TORSO.map(([y,w,d,z])=>[y,w+.03,d+.04,z]),-PI,PI,{seg:50});
 for(const y of [3.62,3.95,4.28])cloth(A.on.chest,mat('#597389',.5,.4),[[y+.05,.67,.50,.02],[y-.05,.70,.53,.02]],-1.5,1.5);
 cloth(A.on.hips,cloak,[[3.5,.70,.52,0,.01],[2.6,.80,.62,0,.03],[1.35,.86,.70,-.03,.045]],.30,2*PI-.30,{seg:80,rag:.05});
 sleeves(A,cloak,{top:.33,mid:.29,end:.30,cuff:fur});
 cloth(A.on.chest,cloak,[[4.95,.72,.40,-.2,.01],[4.3,1.05,.62,-.42,.05],[3.2,1.12,.6,-.62,.07],[1.8,1.18,.6,-.75,.09],[.35,1.28,.65,-.9,.1]],PI*.55,PI*1.45,{seg:80,flutes:13,rag:.09});
 for(let i=0;i<46;i++){const a=i/46*2*PI,q=ell(A.on.chest,fur,sin(a)*(.70+.07*sin(i*5)),4.95+.07*cos(i*7)-.08*abs(sin(a)),cos(a)*.46-.02,.17,.16,.16);q.rotation.z=i}
 // crown of icicles, grown out of the brow
 const H=A.on.head;for(let i=0;i<19;i++){const a=(i-9)/19*2*PI,h=(i%2?.55:.95)*(1-.28*abs(a)/PI),r=.44;const g=new T.ConeGeometry(.075+.02*(i%3),h,6);const q=put(H,g,ice,sin(a)*r*1.02,6.02+h/2-.05,cos(a)*r-.03);q.rotation.set(cos(a)*.16,i,-sin(a)*.16)}
 for(let i=0;i<24;i++){const a=i/24*2*PI;ell(H,frost,sin(a)*.44,6.0+.03*sin(i*3),cos(a)*.445-.03,.085,.075,.07)}
 // beard of frost and hanging ice
 for(let i=0;i<15;i++){const x=(i-7)*.05,h=.62-1.15*abs(x)+.1*sin(i*4);const q=put(H,new T.ConeGeometry(.052,h,5),i%3?frost:ice,x,5.44-h/2-.35*x*x,.36+.06*cos(x*5)-.10*abs(x)*3);q.rotation.x=PI+.10}
 for(const s of [-1,1]){line(H,frost,[[0,5.52,.45],[s*.14,5.50,.43],[s*.25,5.36,.36]],.042);line(H,frost,[[s*.07,5.885,.44],[s*.19,5.915,.41],[s*.29,5.86,.35]],.035);for(let i=0;i<6;i++)ell(H,frost,s*(.24+.025*i),5.62-.05*i+.03*sin(i*3),.33-.045*i,.045,.03,.03)}
 for(const s of [-1,1]){const k=s<0?'-':'+';for(let i=0;i<7;i++){const q=put(A.on['upper'+k],new T.ConeGeometry(.07,.45+.12*(i%3),5),ice,s*(.72+.05*i),4.98-.03*i,.18-.08*i);q.rotation.z=-s*(.3+.12*i)}}
 return A}
function spear(p,x=0,y=0,z=0,rx=0,rz=0){const g=new T.Group(),ice=mat('#c4f0ff',.08,.1,.5,{transparent:true,opacity:.9});rod(g,mat('#51677a',.6,.3),[0,-4.2,0],[0,3.2,0],.065);for(let i=0;i<5;i++)rod(g,mat('#dbeaf2',.8),[0,-.9+i*.42,0],[0,-.78+i*.42,0],.085);const q=put(g,new T.OctahedronGeometry(.34),ice,0,4.15,0);q.scale.set(.75,3.4,.32);for(const s of [-1,1]){const w=put(g,new T.OctahedronGeometry(.2),ice,s*.32,3.35,0);w.scale.set(.6,2.3,.4);w.rotation.z=-s*.55}halo(g,'#7fd8ff',0,4.1,0,1.5,.55);g.position.set(x,y,z);g.rotation.set(rx,0,rz);p.add(g);return g}

// One pose flows into the next. A pose: bone angles, y (sinking of the whole body), aim (where the thing in the right hand points).
function mover(A){const B=A.B,names=Object.keys(B),was=new Map(names.map(k=>[k,new T.Quaternion()])),aim=new T.Vector3(0,1,0),e=new T.Euler(),q=new T.Quaternion(),p=new T.Quaternion();let y=0,fresh=true;
 return (pose,dt,rate=11)=>{const k=fresh?1:1-Math.exp(-Math.min(.1,Math.max(0,dt))*rate);fresh=false;
  for(const n of names){const a=pose[n]||[0,0,0];was.get(n).slerp(q.setFromEuler(e.set(a[0],a[1]||0,a[2]||0)),k);B[n].quaternion.copy(was.get(n))}
  y+=((pose.y||0)-y)*k;A.root.position.y=y;if(pose.aim)aim.lerp(new T.Vector3(...pose.aim).normalize(),k).normalize();
  A.root.updateMatrixWorld(true);const R=A.root.getWorldQuaternion(new T.Quaternion()).invert();
  for(const [w] of A.grips){w.parent.getWorldQuaternion(p).premultiply(R).invert();w.quaternion.copy(p).multiply(q.setFromUnitVectors(new T.Vector3(0,1,0),aim))}}}
// Everything that moves together and shares a material becomes one piece, so a phone draws a tenth as many.
function pack(root,keep=[]){const rigid=new Map(),inv=new T.Matrix4(),stop=new Set(keep);root.updateMatrixWorld(true);
 const walk=(o,home)=>{if(o.isBone||stop.has(o)||o===root||!o.visible)home=o;if(o.isMesh&&!o.isSkinnedMesh&&!Array.isArray(o.material)&&o!==home){const k=home.uuid+o.material.uuid;if(!rigid.has(k))rigid.set(k,{home,list:[]});rigid.get(k).list.push(o)}for(const c of [...o.children])walk(c,home)};walk(root,root);
 for(const {home,list} of rigid.values()){if(list.length<2)continue;inv.copy(home.matrixWorld).invert();const parts=list.map(o=>{const g=(o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()).applyMatrix4(new T.Matrix4().multiplyMatrices(inv,o.matrixWorld));for(const n of Object.keys(g.attributes))if(!['position','normal','uv','color'].includes(n)||(n==='color'&&!list.every(q=>q.geometry.attributes.color))||(n==='uv'&&!list.every(q=>q.geometry.attributes.uv)))g.deleteAttribute(n);return g});
  const g=mergeGeometries(parts,false);parts.forEach(q=>q.dispose());if(!g)continue;const m=new T.Mesh(g,list[0].material);m.castShadow=list[0].castShadow;m.receiveShadow=list[0].receiveShadow;m.renderOrder=list[0].renderOrder;home.add(m);for(const o of list){if(o.children.length){const keepChildren=new T.Group();keepChildren.position.copy(o.position);keepChildren.quaternion.copy(o.quaternion);keepChildren.scale.copy(o.scale);for(const c of [...o.children])keepChildren.add(c);o.parent.add(keepChildren)}o.removeFromParent();o.geometry.dispose()}}
 return root}
const free=root=>()=>{const M=new Set();root.traverse(o=>{if(o.isMesh||o.isSprite){o.geometry&&!o.isSprite&&o.geometry.dispose();for(const m of [].concat(o.material))M.add(m)}o.skeleton?.dispose()});for(const m of M){m.map?.dispose();m.dispose()}};
// ---- The Winter King. cue: {kind, t}: throne · ready · thrustTell · thrust · frostTell · frost · kneel · man
export function makeOsric(){
 const A=osric(),root=new T.Group(),move=mover(A);root.add(A.root);
 // You hold the real spear now: his own hand grows a lance of bare ice.
 const ice=mat('#aee2f7',.12,.1,.30,{transparent:true,opacity:.92}),lance=new T.Group();
 for(let i=0;i<7;i++){const q=put(lance,new T.ConeGeometry(.17-.018*i,1.5+.35*i,6),ice,.07*sin(i*2.4),-1.2+.95*i,.07*cos(i*2.4));q.rotation.z=.09*sin(i*3)}
 const tip=put(lance,new T.OctahedronGeometry(.3),ice,0,5.5,0);tip.scale.set(.6,3.2,.6);A.grip(-1,lance,[0,1,0]);
 const cold=halo(root,'#7fd8ff',0,4.4,.2,4.2,.16),P={
  throne:{'thigh-':[-1.5,0,-.12],'thigh+':[-1.5,0,.12],'shin-':[1.45,0,0],'shin+':[1.45,0,0],'upper-':[-.55,0,-.30],'forearm-':[-.75,0,.05],'upper+':[-.35,0,.34],'forearm+':[-.95,0,-.1],head:[.05,0,0],y:-.72},
  ready:{chest:[.10,.22,0],head:[-.06,-.20,0],'upper-':[-.28,0,-.34],'forearm-':[-.95,0,.05],'upper+':[-.20,0,.40],'forearm+':[-.55,0,0],'thigh-':[-.24,0,-.14],'shin-':[.30,0,0],'thigh+':[.14,0,.16],'shin+':[.16,0,0],y:-.07,aim:[.10,.62,.78]},
  thrustTell:{chest:[-.06,.72,0],hips:[0,.18,0],head:[0,-.74,0],'upper-':[.62,0,-.42],'forearm-':[-1.75,0,0],'upper+':[-1.25,0,.25],'forearm+':[-.25,0,0],'thigh-':[.30,0,-.2],'shin-':[.45,0,0],'thigh+':[-.55,0,.14],'shin+':[.62,0,0],y:-.30,aim:[.02,.05,1]},
  thrust:{chest:[.34,-.42,0],hips:[.06,-.1,0],head:[-.26,.38,0],'upper-':[-1.62,0,.05],'forearm-':[-.04,0,0],'upper+':[.55,0,.45],'forearm+':[-.4,0,0],'thigh-':[-1.0,0,-.1],'shin-':[1.0,0,0],'thigh+':[.66,0,.14],'shin+':[.12,0,0],y:-.52,aim:[0,-.04,1]},
  frostTell:{chest:[-.30,0,0],head:[-.10,0,0],'upper-':[-2.72,0,-.30],'forearm-':[-.35,0,0],'upper+':[-2.72,0,.30],'forearm+':[-.35,0,0],'thigh-':[-.12,0,-.16],'shin-':[.2,0,0],'thigh+':[-.12,0,.16],'shin+':[.2,0,0],y:-.04,aim:[.15,1,.05]},
  frost:{chest:[.62,0,0],hips:[.14,0,0],head:[-.34,0,0],'upper-':[-.95,0,.10],'forearm-':[-.30,0,0],'upper+':[-.95,0,-.10],'forearm+':[-.30,0,0],'thigh-':[-.86,0,-.24],'shin-':[1.18,0,0],'thigh+':[-.66,0,.24],'shin+':[1.18,0,0],y:-.72,aim:[.1,-1,.35]},
  kneel:{chest:[.42,0,0],head:[.34,0,0],'upper-':[-.5,0,-.1],'forearm-':[-.7,0,.2],'upper+':[-.75,0,0],'forearm+':[-.9,0,-.3],'thigh+':[-1.45,0,.1],'shin+':[1.5,0,0],'thigh-':[-.06,0,-.1],'shin-':[1.6,0,0],'foot-':[.55,0,0],y:-1.34,aim:[.5,.2,.8]},
  man:{...stand,head:[.06,0,0],aim:[0,1,0]}};
 pack(root,A.grips.map(g=>g[0]).concat(lance));let last=null;
 return {group:root,play(c={},now=0){const dt=last===null?.033:now-last;last=now;const k=c.kind||'ready';lance.visible=!['throne','kneel','man'].includes(k);
  move(P[k]||P.ready,dt,k==='thrust'||k==='frost'?26:k==='throne'?40:9);const f=k==='frostTell'||k==='thrustTell'?clamp(c.t||0):0;cold.material.opacity=k==='man'?0:.14+.35*f;
  // He doesn't breathe. Only the cloak and the light around him stir.
  root.scale.setScalar(1.55*Math.max(.001,c.whole??1))},free:free(root)}
}
export function makeWinterSpear(){const g=new T.Group(),s=spear(g,0,0,0);s.scale.setScalar(.80);pack(g,[s]);return {group:g,pose(o){s.position.set(0,3.35,0);s.rotation.set(o.lean||0,0,o.tilt||0);g.scale.setScalar(Math.max(.001,o.whole??1))},free:free(g)}}
// His throne on the Untold Isle: ice grown in spikes, with him still on it.
export function makeThrone(){const S=new T.Group(),ice=mat('#9fd4ee',.18,.1,.18,{transparent:true,opacity:.93}),blue=mat('#86bcd8',.3,.1);
 box(S,blue,0,1.1,-.7,3.0,2.2,2.4);box(S,ice,0,4.6,-1.75,3.0,5.6,.5);for(const s of [-1,1])box(S,ice,s*1.55,2.7,-.5,.5,1.1,2.3);
 for(let i=0;i<17;i++){const x=(i-8)*.36,h=1.6+2.6*cos(x*.42)+.6*sin(i*4),q=put(S,new T.ConeGeometry(.24,h,6),ice,x,6.9+h/2-.7,-1.8);q.rotation.z=-x*.10}
 for(let i=0;i<26;i++){const s=i%2?1:-1,x=s*(2.2+.17*i),h=.7+1.4*abs(sin(i*2.3));put(S,new T.ConeGeometry(.3,h,6),ice,x,h/2,-1.4+1.7*sin(i*1.7)).rotation.z=-s*.15}
 pack(S);S.scale.setScalar(1.55);return {group:S,free:free(S)}}
// ---- The court that froze with him. Each kind is sculpted once and then stands there as one still figure.
const court={};
function still(root){root.updateMatrixWorld(true);const out=[],v=new T.Vector3(),c=new T.Color(),t=new T.Color();root.traverse(o=>{if(!o.isMesh||o.material.blending===T.AdditiveBlending)return;
  let g=o.geometry.clone();const P=g.attributes.position,n=P.count,col=new Float32Array(n*3),C=g.attributes.color;for(let i=0;i<n;i++){v.fromBufferAttribute(P,i);if(o.isSkinnedMesh)o.applyBoneTransform(i,v);v.applyMatrix4(o.matrixWorld);P.setXYZ(i,v.x,v.y,v.z);if(C)c.fromBufferAttribute(C,i);else c.copy(o.material.color);const L=c.r*.3+c.g*.55+c.b*.15;c.lerp(t.set('#a9d8ee').multiplyScalar(.75+1.3*L),.5);c.toArray(col,i*3)}
  const k=new T.BufferGeometry();k.setAttribute('position',P);k.setAttribute('color',new T.BufferAttribute(col,3));k.setIndex(g.index||[...Array(n).keys()]);k.computeVertexNormals();out.push(k)});return mergeGeometries(out,false)}
function courtier(kind){const A=body({quality:'lite',seed:{captain:25,cupbearer:27,standard:26}[kind]||28,female:kind==='cupbearer',skin:'#c4dcea',hair:'#e8f5fd',iris:'#9adfff',face:{pale:.9,tone:'#a9c8da',gaunt:1,eye:'#bff0ff',ink:'#41637c'},shirt:'#5d7c93',legs:'#466077',boots:'#435767',cuffs:'#7895a9'});
 const ice=mat('#bfe8fb',.15,.1,.2),fur=mat('#dcebf3',.95),steel=mat('#7f9bb2',.4,.4),cloak=mat('#35587a',.95);
 cloth(A.on.chest,fur,[[5,.5,.4,0],[4.7,.84,.5,0,.03]],-PI,PI);
 if(kind==='cupbearer'){cloth(A.on.hips,cloak,[[3.5,.70,.52,0,.01],[2,.84,.68,0,.04],[.5,.98,.82,0,.05]],-PI,PI,{seg:60,rag:.05});const g=A.on['hand+'];rod(g,mat('#c6cfd6',.3,.5),[1.03,2.9,.34],[1.03,3.14,.34],.05);ell(g,mat('#d9e2e8',.3,.5),1.03,3.3,.34,.17,.17,.17)}
 else{cloth(A.on.head,kind==='captain'?steel:ice,[[6.45,.05,.05,0],[6.25,.36,.36,-.03],[5.95,.47,.47,-.03]],-PI,PI,{seg:20});cloth(A.on.chest,steel,TORSO.map(([y,w,d,z])=>[y,w+.02,d+.03,z]),-PI,PI,{seg:30});
  if(kind==='captain')cloth(A.on.chest,cloak,[[4.95,.72,.40,-.2,.01],[4.3,1,.6,-.4,.05],[2.4,1.1,.6,-.66,.08],[.5,1.2,.65,-.85,.1]],PI*.55,PI*1.45,{seg:50,flutes:11,rag:.08})}
 const up=kind==='standard',cup=kind==='cupbearer';A.pose({...stand,'upper-':up?[-1.0,0,-.15]:[.03,0,-.12],'forearm-':up?[-.75,0,.1]:[-.22,0,0],'upper+':cup?[-.75,0,.05]:[.03,0,.12],'forearm+':cup?[-1.15,0,-.1]:[-.22,0,0],head:[.10,0,0]});
 const S=new T.Group();S.add(A.root);if(up){const h=A.B['hand-'].getWorldPosition(new T.Vector3());rod(S,mat('#51677a',.6),[h.x,0,h.z+.2],[h.x,9.2,h.z+.2],.07);cloth(S,cloak,[[9,.9,.03,h.z+.2,.02,h.x-.95],[7.6,.9,.05,h.z+.2,.03,h.x-.95],[6.1,.86,.05,h.z+.2,.05,h.x-.95]],-PI/2,PI/2,{seg:30,rag:.18})}
 if(kind==='rider')rod(S,mat('#51677a',.6),[1.35,0,.3],[1.35,7.6,.3],.05),put(S,new T.ConeGeometry(.12,.9,6),ice,1.35,8,.3);
 for(let i=0;i<9;i++){const a=i*.7,h=.5+1.1*abs(sin(i*2.3));put(S,new T.ConeGeometry(.24,h,5),ice,sin(a)*.95,h/2,cos(a)*.75).rotation.set(cos(a)*.25,0,-sin(a)*.25)}
 const geo=still(S);free(S)();return geo}
let frozen=null;
export function makeCourtier(kind){const geo=court[kind]||=courtier(kind);frozen||=new T.MeshStandardMaterial({vertexColors:true,roughness:.38,metalness:.05,emissive:'#4d86a6',emissiveIntensity:.10,side:T.DoubleSide});const m=new T.Mesh(geo,frozen),g=new T.Group();m.castShadow=m.receiveShadow=true;g.add(m);return {group:g,free(){}}}
// ---- The Knot Maker: a memory made of rope light. cue: {kind, t, tied:0..3}; the three knots stand where the rules put them.
export function makeIdris(nodes){
 const A=idris(),root=new T.Group(),move=mover(A),man=new T.Group();root.add(man);man.add(A.root);man.scale.setScalar(1.5);
 const knot=(r,c)=>{const g=new T.Group(),pts=[];for(let i=0;i<=40;i++){const a=i/40*PI*2;pts.push([(sin(a)*.42+sin(3*a)*.23)*r,(cos(a)*.38-cos(3*a)*.16)*r,.14*sin(4*a)*r])}glowLine(g,c,pts,.036*r);return g};
 const held=knot(1.1,'#ffb640');held.position.set(0,3.75,2.1);man.add(held);halo(man,'#ffb640',0,3.6,-.6,4.6,.42);
 const ropes=nodes.map(([x,z],i)=>{const g=new T.Group(),L=Math.hypot(x,z),s=x<-1?-1:x>1?1:0,u=[x/L,z/L],P=t=>[s*1.1*(1-t)+x*t,5.2*(1-t)*(1-t)+1.5*t-1.6*sin(PI*t)*(1-t*.4)+(1-t)*.3,2.5*(1-t)+z*t+.7*sin(t*7+i)*sin(PI*t)],pts=[...Array(15)].map((_,k)=>P(k/14));rope(g,'#d6b26a',pts,.13,110);
  const light=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),90,.24,7),new T.MeshBasicMaterial({color:'#ffb640',transparent:true,opacity:.2,blending:T.AdditiveBlending,depthWrite:false}));g.add(light);
  const post=new T.Group();post.position.set(x,0,z);rod(post,mat('#5a3d28',.9),[0,0,0],[0,2.5,0],.34,.28);for(const y of [.9,1.25,1.6])put(post,new T.TorusGeometry(.36,.11,8,22),mat('#d6b26a',.95),0,y,0).rotation.x=PI/2;const k=knot(1.7,'#ffcf6b');k.position.y=3.7;post.add(k);const h=halo(post,'#ffb640',0,3.7,0,1.9,.4);g.add(post);root.add(g);return {g,light,k,h}});
 const poses={weave:{'upper-':[-1.05,0,.12],'upper+':[-1.05,0,-.12],'forearm-':[-.75,0,.35],'forearm+':[-.75,0,-.35],head:[.14,0,0]},
  tell:{chest:[-.16,0,0],head:[-.06,0,0],'upper-':[-1.45,0,-.95],'upper+':[-1.45,0,.95],'forearm-':[-.45,0,0],'forearm+':[-.45,0,0]},
  pulse:{chest:[.34,0,0],head:[.05,0,0],'upper-':[-1.0,0,.30],'upper+':[-1.0,0,-.30],'forearm-':[-.15,0,0],'forearm+':[-.15,0,0]},
  rest:{...stand,head:[.05,0,0],'upper-':[-.25,0,.05],'upper+':[-.25,0,-.05],'forearm-':[-.9,0,.35],'forearm+':[-.9,0,-.35]}};
 pack(root,A.grips.map(g=>g[0]).concat(held,ropes.flatMap(r=>[r.g,r.k,r.light])));let last=null;
 return {group:root,play(c={},now=0){const dt=last===null?.033:now-last;last=now;move(poses[c.kind]||poses.weave,dt,c.kind==='pulse'?24:8);const tell=c.kind==='tell'?clamp(c.t):0;
  held.rotation.y=now*.8;held.scale.setScalar(1+.5*tell+.06*sin(now*5));
  ropes.forEach((r,i)=>{const on=i<(c.tied||0),next=i===(c.tied||0);r.light.material.opacity=on?.42:next?.16+.5*tell+.05*sin(now*4):.07+.35*tell;r.light.material.color.set(on?'#ffe9b0':'#ffb640');r.k.rotation.y=now*(on?.4:1.3);r.k.scale.setScalar(on?1.25:next?1+.12*sin(now*4):.72);r.h.material.opacity=on?.5:next?.30+.12*sin(now*4):.10;r.g.position.y=tell*.10*sin(now*46+i*2)});
  man.position.y=.12*sin(now*1.1);root.scale.setScalar(Math.max(.001,c.whole??1))},free:free(root)}
}
