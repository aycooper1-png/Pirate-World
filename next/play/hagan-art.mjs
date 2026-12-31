// Original Hagan art: reused from the independently reviewed studio body.
// Only the stage owns this model; no global lights or stand.
import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {upperBody} from '../hagan-skin.mjs';
export function makeHagan(real=false){
const mat=(color,roughness=.86,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness,emissive:color,emissiveIntensity:metalness>.3?.32:.68});const leather=mat('#9b6b43'),leatherDark=mat('#4a3026'),trim=mat('#b38b58'),shirt=mat('#344c56'),shirtLight=mat('#526773'),trouser=mat('#383e40'),boot=mat('#2e2725'),skin=mat('#ba7854'),skinWarm=mat('#d38f64'),nose=mat('#c47d55'),rose=mat('#a85c43'),hair=mat('#a9472c'),hairLight=mat('#bd5a35'),brow=mat('#773123'),iron=mat('#69747a',.35,.75),ironDark=mat('#414c52',.5,.7),gold=mat('#bd9158',.38,.55),eyeWhite=mat('#e9d3ac'),pupil=mat('#313338'),glow=mat('#ffb46b',.5,.3);glow.emissive.set('#e85518');glow.emissiveIntensity=0;
// Hand-built grain, not photographic material. Distinct material contrast is retained in both looks.
const grain=(kind,seed)=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d'),p=x.createImageData(256,256);let a=seed;const r=()=>{a=(a*1664525+1013904223)>>>0;return a/4294967296};
 for(let j=0;j<256;j++)for(let i=0;i<256;i++){const k=4*(j*256+i),fine=r()-.5,mottle=.5*Math.sin(i*.05+j*.034)+.30*Math.cos(j*.09-i*.032),weave=kind==='cloth'?(Math.cos(i*2.1)+Math.sin(j*2.1))*.14:0;
  const n=Math.max(50,Math.min(255,218+fine*(kind==='iron'?68:44)+mottle*37+weave*52));p.data[k]=p.data[k+1]=p.data[k+2]=n;p.data[k+3]=255}
 x.putImageData(p,0,0);for(let i=0;i<150;i++){const u=r()*256,v=r()*256;x.strokeStyle=kind==='iron'?'rgba(38,26,20,.23)':'rgba(50,30,20,.12)';x.lineWidth=.4+r()*1.3;x.beginPath();x.moveTo(u,v);x.lineTo(u+(kind==='iron'?18:5)*r(),v+3*r());x.stroke()}
 const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;t.repeat.set(kind==='cloth'?3:2,kind==='cloth'?3:2);return t};
const leatherGrain=grain('leather',17),clothGrain=grain('cloth',26),metalGrain=grain('iron',38),skinGrain=grain('skin',87);
for(const m of [leather,leatherDark,trim,boot]){m.map=leatherGrain;m.bumpMap=leatherGrain;m.bumpScale=.045}
for(const m of [shirt,shirtLight,trouser]){m.map=clothGrain;m.bumpMap=clothGrain;m.bumpScale=.028}
for(const m of [iron,ironDark]){m.map=metalGrain;m.bumpMap=metalGrain;m.bumpScale=.018;m.roughness=.63}
for(const m of [skin,skinWarm,nose,rose]){m.map=skinGrain;m.bumpMap=skinGrain;m.bumpScale=.015}
const scorched=mat('#3c211a',.93),rust=mat('#81503b',.88,.32),stitch=mat('#bb9d72',.91),rag=mat('#a29c80',.94);scorched.map=leatherGrain;rag.map=clothGrain;
const root=new T.Group();root.scale.setScalar(1.22);const meshes=[];function mesh(geo,m,p,x=0,y=0,z=0){const a=new T.Mesh(geo,m);a.position.set(x,y,z);a.castShadow=true;a.receiveShadow=true;p.add(a);meshes.push(a);return a}const ell=(p,m,x,y,z,rx,ry,rz)=>{const a=mesh(new T.SphereGeometry(1,24,16),m,p,x,y,z);a.scale.set(rx,ry,rz);return a};function tube(p,m,a,b,r1,r2=r1){const v=new T.Vector3(...b).sub(new T.Vector3(...a));const o=mesh(new T.CylinderGeometry(r2,r1,v.length(),12),m,p,...a.map((x,i)=>(x+b[i])/2));o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());return o}function group(p,x,y,z){const g=new T.Group();p.add(g);g.position.set(x,y,z);return g}
function panel(p,m,points,depth=.055){const s=new T.Shape();points.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));s.closePath();const g=new T.ExtrudeGeometry(s,{depth,bevelEnabled:true,bevelSize:.035,bevelThickness:.03,bevelSegments:2,steps:1});return mesh(g,m,p)}
// Thick legs, broad torso taper, rolled sleeves and a real apron layered over them.
const hips=group(root,0,2.25,0);ell(hips,trouser,0,.04,0,.84,.47,.51);const torso=group(hips,0,.38,0);const body=upperBody(torso);
function loft(p,m,rows){const pos=[],idx=[],n=24;for(const [y,xr,zr,zc] of rows)for(let i=0;i<n;i++){const a=i/n*Math.PI*2;pos.push(Math.cos(a)*xr,y,Math.sin(a)*zr+zc)}for(let j=0;j<rows.length-1;j++)for(let i=0;i<n;i++){const a=j*n+i,b=j*n+(i+1)%n,c=a+n,d=b+n;idx.push(a,c,b,b,c,d)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();return mesh(g,m,p)}
const legs=[];for(const sg of [-1,1]){
 const l=group(root,sg*.53,2.05,0),k=group(l,0,-.91,.03);
 loft(l,trouser,[[.12,.35,.34,0],[0,.43,.39,0],[-.25,.44,.43,0],[-.60,.39,.36,.02],[-.91,.33,.31,.03],[-1.15,.31,.29,.04],[-1.34,.29,.28,.05],[-1.48,.28,.27,.05]].reverse());
 loft(k,boot,[[-.99,.00,.00,.20],[-.98,.40,.53,.16],[-.88,.42,.55,.19],[-.76,.40,.52,.17],[-.64,.33,.34,.03],[-.37,.34,.32,0],[-.29,.35,.33,0],[-.28,.00,.00,0]]);
 loft(k,leatherDark,[[-1.02,.00,.00,.20],[-1.02,.42,.56,.20],[-.93,.43,.57,.20],[-.93,.00,.00,.20]]);
 for(let n=0;n<3;n++)tube(k,trim,[-.18,-.56-n*.10,.32],[.18,-.56-n*.10,.32],.025);
 legs.push({l,k})
}
// Single tough leather bib apron, not a chest plate. Sewn edge, neck loop and belt rag.
const apron=group(torso,0,0,.702);
const outline=[[-.52,1.47],[.52,1.47],[.65,.56],[.84,-1.08],[.12,-1.20],[-.79,-1.12],[-.69,.53]];
panel(apron,leather,outline,.055);
for(let k=0;k<outline.length;k++){const a=outline[k],b=outline[(k+1)%outline.length],n=Math.max(2,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/.10));
 for(let j=0;j<n;j++){const t=(j+.20)/n,u=(j+.68)/n;const q=v=>[a[0]+(b[0]-a[0])*v,a[1]+(b[1]-a[1])*v,.095];tube(apron,stitch,q(t),q(u),.014)}}
for(const sg of [-1,1]){tube(torso,leatherDark,[sg*.43,1.45,.65],[sg*.34,1.88,.26],.067);tube(torso,leatherDark,[sg*.34,1.88,.26],[sg*.25,1.94,-.16],.066)}
tube(torso,leatherDark,[-.25,1.94,-.16],[.25,1.94,-.16],.067);
tube(torso,leatherDark,[-.82,.25,.59],[.82,.25,.59],.075);
const cloth=group(apron,.59,.25,.13);panel(cloth,rag,[[-.10,.08],[.20,.12],[.34,-.63],[.08,-.81],[-.12,-.50]],.035);
for(let i=0;i<3;i++)tube(cloth,leatherDark,[-.04+i*.09,.04,.05],[.05+i*.09,-.65,.05],.014);
function burn(cx,cy,rx,ry,seed){const pts=[];for(let j=0;j<11;j++){const a=j/11*Math.PI*2,w=.72+.22*Math.sin(j*2.4+seed)+.11*Math.cos(j*1.67);pts.push([cx+rx*w*Math.cos(a),cy+ry*w*Math.sin(a)])}const q=group(apron,0,0,.065);panel(q,scorched,pts,.003)}
burn(-.29,.77,.17,.28,1);burn(.33,-.45,.22,.32,3);burn(-.42,-.76,.15,.17,6);
const arms=[];const handMats=[];
for(const [i,sg] of [[1,-1],[3,1]]){
 const a=body.bones[i],f=body.bones[i+1];const palmMat=mat('#c48960');handMats.push(palmMat);
 const hand=group(f,sg*.10,-.99,.075);
 ell(hand,palmMat,0,.035,0,.235,.27,.21);
 // Four curled fingers with separate knuckles and an opposing thumb around the grip.
 for(let j=0;j<4;j++){const x=(j-1.5)*.105;ell(hand,palmMat,x,-.14,.09,.067,.15,.10);ell(hand,palmMat,x,-.22,.18,.062,.105,.09);ell(hand,skinWarm,x,-.18,.255,.048,.055,.033)}
 const thumb=ell(hand,palmMat,-sg*.22,.01,.12,.11,.18,.10);thumb.rotation.z=-sg*.55;
 tube(f,leatherDark,[-.25,-.68,.10],[.25,-.68,.10],.035);
 arms.push({a,f,sg,hand})
}
// Sturdy neck, sculpted cheeks and square jaw; not an interchangeable uniform face.
const head=group(torso,0,2.00,.04);ell(head,skin,0,.06,0,.61,.73,.52);ell(head,skinWarm,0,-.28,.25,.58,.44,.36);ell(head,skinWarm,0,-.45,.30,.44,.28,.34);
const brows=[];for(const sg of [-1,1]){ell(head,skin,sg*.59,-.02,-.02,.16,.27,.16);ell(head,rose,sg*.49,-.13,.34,.23,.16,.12);const eye=ell(head,eyeWhite,sg*.245,.09,.45,.17,.085,.09);ell(head,pupil,sg*.24,.09,.519,.061,.069,.036);const br=ell(head,brow,sg*.25,.23,.47,.24,.09,.105);br.rotation.z=sg*.15;brows.push({br,sg});}
ell(head,skin,0,-.08,.50,.13,.22,.18);ell(head,nose,0,-.22,.63,.19,.13,.16);const mouth=group(head,0,-.39,.577),rage=group(mouth,0,0,0),kind=group(mouth,0,0,0);
ell(rage,leatherDark,0,0,0,.24,.091,.055);panel(group(rage,0,.018,.052),eyeWhite,[[-.20,.045],[.20,.045],[.16,-.015],[-.16,-.015]],.008);
for(let i=0;i<5;i++)tube(rage,rose,[(i-2)*.068,.055,.058],[(i-2)*.068,-.012,.058],.006);
tube(kind,rose,[-.22,.025,0],[-.12,-.046,.018],.022);tube(kind,rose,[-.12,-.046,.018],[.12,-.046,.018],.022);tube(kind,rose,[.12,-.046,.018],[.22,.025,0],.022);
const crease=group(head,0,.19,.48);tube(crease,rose,[-.032,.04,.035],[-.015,-.08,.045],.016);tube(crease,rose,[.032,.04,.035],[.015,-.08,.045],.016);
for(const sg of [-1,1]){const m=ell(head,hair,sg*.135,-.29,.55,.20,.078,.065);m.rotation.z=sg*-.13;}
const scalp=ell(head,hair,0,.38,-.06,.62,.50,.55);for(let i=0;i<11;i++){const a=i*Math.PI*2/11,lock=ell(head,i%3===0?hairLight:hair,.47*Math.sin(a),.55+.12*Math.cos(a*2),.37*Math.cos(a),.18,.32,.19);lock.rotation.z=.46*Math.sin(a);lock.rotation.x=-.3*Math.cos(a)}for(let i=0;i<5;i++){const m=ell(head,hairLight,(i-2)*.18,.55,.40,.13,.28,.16);m.rotation.z=(i-2)*-.30}
for(let i=0;i<13;i++){const a=i/13*Math.PI*2,x=.44*Math.sin(a),z=.34*Math.cos(a);tube(head,i%3?hairLight:hair,[x*.7,.68,z*.65],[x,.51,z],.058,.035);}
// Six individual iron cooking skewers, points, dark shafts, copper collars and loops.
const rack=group(torso,0,.42,-.79);
tube(rack,leatherDark,[-1.08,.04,0],[1.08,.04,0],.18);tube(rack,leatherDark,[-.95,1.15,0],[.95,1.15,0],.16);
function skewer(p,m=iron){tube(p,ironDark,[0,-2.25,0],[0,2.75,0],.085);tube(p,leatherDark,[0,-.19,0],[0,.29,0],.15);
 for(const y of [-.22,.31])tube(p,gold,[0,y-.04,0],[0,y+.04,0],.16);
 for(const y of [-1.55,1.12,2.04])tube(p,rust,[.02,y-.075,.06],[.03,y+.10,.06],.035,.025);
 const blade=panel(p,m,[[0,3.36],[-.20,2.94],[-.11,2.70],[0,2.62],[.11,2.70],[.20,2.94]],.035);blade.position.z=-.015;
 for(const sg of [-1,1])tube(p,iron,[0,3.36,.025],[sg*.19,2.94,.025],.018,.009);return p}
const skewers=[];for(let i=0;i<6;i++){const side=i<3?-1:1,j=i%3;const a=group(rack,side*(.76+j*.28),0,-.10-j*.07);a.rotation.z=-side*(.19+j*.08);skewer(a);skewers.push(a)}
const spear=skewer(group(arms[1].hand,0,-.11,.27),glow);spear.rotation.x=Math.PI*.43;spear.visible=false;
function aPose(m,phase=null){const [L,R]=arms;const gentle=m==='kind';rage.visible=!gentle;kind.visible=gentle;crease.visible=!gentle;
 for(const {br,sg} of brows){br.rotation.z=sg*(gentle?-.09:.44);br.position.x=sg*(gentle?.25:.20);br.position.y=gentle?.26:.19}for(const a of arms){a.a.rotation.set(0,0,a.sg*.04);a.f.rotation.set(-.06,0,0)}torso.rotation.set(0,0,0);hips.rotation.set(0,0,0);legs.forEach(({l,k},i)=>{l.rotation.set(0,0,0);k.rotation.set(0,0,0);l.position.x=(i===0?-1:1)*.53});
 spear.visible=m==='throw';
 if(m==='throw'){
 // Feet keep the same support points from ready through release and recover.
 const t=phase===null?.45:phase,w=t<.45?Math.sin(t/.45*Math.PI/2):t<.64?1:(1-t)/.36,d=t<.45?0:t<.64?(t-.45)/.19:Math.max(0,(1-t)/.36);
 const k=Math.max(0,w);R.a.rotation.set(-1.15*k-.44*d,-.20*k+.72*d,.04+.49*k-.45*d);R.f.rotation.set(-.06-.56*k+.50*d,0,.12*k);L.a.rotation.set(-.48*k,.25*k,-.04-.38*k);L.f.rotation.x=-.06-.30*k;torso.rotation.set(.10*k+.14*d,-.37*k+.89*d,-.09*k+.15*d);hips.rotation.set(0,.10*k+.17*d,.045*k);spear.visible=t<.64; }
 else if(m==='punch'){const k=Math.sin(Math.PI*(phase??.45));R.a.rotation.set(-1.55*k,.10*k,.12);R.f.rotation.x=-.12-.23*(1-k);L.a.rotation.set(-.55,0,-.24);L.f.rotation.x=-.98;torso.rotation.y=.30*k;torso.rotation.x=.11*k}
 else if(m==='tired'){torso.rotation.x=.24;hips.rotation.x=.06;for(const a of arms){a.a.rotation.z=a.sg*.16;a.f.rotation.x=-.24}}
 else if(m==='vent'){for(const a of arms){a.a.rotation.z=a.sg*.68;a.f.rotation.x=-.72}torso.rotation.x=-.11;hips.rotation.x=.03}
}

// Merge meshes fixed to the same joint/local group, not across articulations.
// Do not bake away the skin or separately visible mouth/skewer groups.
function batch(p){
 const groups=new Map();
 for(const a of [...p.children]){
  if(a.isGroup||a.isBone){batch(a);continue}
  if(!a.isMesh||a.isSkinnedMesh||Array.isArray(a.material))continue;
  const key=a.material.uuid+':'+Object.keys(a.geometry.attributes).sort().join(',')+':'+(!!a.geometry.index);
  if(!groups.has(key))groups.set(key,[]);groups.get(key).push(a);
 }
 for(const list of groups.values())if(list.length>1){
  const geos=list.map(m=>{m.updateMatrix();return m.geometry.clone().applyMatrix4(m.matrix)});
  const geo=mergeGeometries(geos,false);geos.forEach(g=>g.dispose());if(!geo)continue;
  const a=new T.Mesh(geo,list[0].material);a.castShadow=a.receiveShadow=true;p.add(a);
  for(const m of list){p.remove(m);m.geometry.dispose()}
 }
}
batch(root);
let last=-1;
function pose(c={}){
 const h=Math.max(0,Math.min(1,(c.heat||0)/100)),m=c.kind||'idle';
 if(Math.abs(h-last)>.009||h===0&&last!==0){last=h;body.warmth(h);
 const hot=new T.Color(h>.87?'#fff1ab':h>.6?'#ff6c20':'#b63321');
 for(const mat of handMats){mat.color.set('#c48960').lerp(hot,h);mat.emissive.copy(hot);mat.emissiveIntensity=.68+h*1.35}
 skin.color.set('#ba7854').lerp(hot,h*.23);skinWarm.color.set('#d38f64').lerp(hot,h*.30);skin.emissive.copy(hot);skin.emissive.copy(skin.color).lerp(hot,h*.35);skin.emissiveIntensity=.72+h*.38;skinWarm.emissive.copy(skinWarm.color).lerp(hot,h*.45);skinWarm.emissiveIntensity=.74+h*.48;glow.emissiveIntensity=h*3;
 }
 aPose(m,c.phase??null);glow.emissiveIntensity=Math.max(h*3,m==='throw'?.55:0);
 if(c.walk&&m==='idle'){const a=c.walk;legs.forEach(({l,k},i)=>{const u=Math.sin(a+i*Math.PI);l.rotation.x=u*.25;k.rotation.x=Math.max(0,-u)*.38});for(const a of arms)a.a.rotation.x=Math.sin(c.walk+(a.sg<0?0:Math.PI))*.14}
 const available=Math.max(0,Math.min(6,c.stored??6))-(spear.visible?1:0);
 skewers.forEach((a,i)=>a.visible=i<available);
}
const materials=new Set(),textures=new Set();root.traverse(o=>{if(o.isMesh){for(const m of [].concat(o.material)){materials.add(m);if(m.map)textures.add(m.map);if(m.bumpMap)textures.add(m.bumpMap)}}});
const free=()=>{for(const m of materials)m.dispose();for(const t of textures)t.dispose();body.mesh?.skeleton?.dispose()};
let count=0;root.traverse(o=>{if(o.isMesh)count++});root.userData.haganMeshes=count;
pose();const outer=new T.Group();outer.add(root);outer.userData.haganMeshes=count;return {group:outer,root,pose,free};
}

export function haganSkewer(hot=true){
 const group=new T.Group(),pivot=new T.Group();group.add(pivot);
 const metal=new T.MeshStandardMaterial({color:hot?'#9b6552':'#414952',metalness:.68,roughness:.56,emissive:hot?'#ed3e0d':'#000000',emissiveIntensity:hot?.85:0});
 const iron=new T.MeshStandardMaterial({color:'#49515a',metalness:.65,roughness:.64,emissive:'#49515a',emissiveIntensity:.28});const shaft=new T.Mesh(new T.CylinderGeometry(.11,.13,6.1,12),iron);shaft.position.y=-.35;
 const s=new T.Shape();s.moveTo(0,3.7);s.lineTo(-.24,3.0);s.lineTo(-.13,2.7);s.lineTo(.13,2.7);s.lineTo(.24,3.0);s.closePath();
 const tip=new T.Mesh(new T.ExtrudeGeometry(s,{depth:.085,bevelEnabled:true,bevelSize:.035,bevelThickness:.025,bevelSegments:1,steps:1}),metal);
 const grip=new T.Mesh(new T.CylinderGeometry(.19,.19,.62,12),iron);pivot.add(shaft,tip,grip);
 return {group,pose:o=>{pivot.rotation.x=o.angle??Math.PI/2;pivot.position.y=o.stuck?2.1:0},free:()=>{metal.dispose();iron.dispose()}};
}
