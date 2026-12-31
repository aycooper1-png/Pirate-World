import * as T from 'three';import {upperBody} from './hagan-skin.mjs';import {captain as paintedCaptain} from './painted-cast/players.js';import {captain as realCaptain} from './real-cast/players.js';import {SHEET,create,temperature,heatContact,tap,vent,step} from './play/hagan-study.mjs';
const scene=new T.Scene();scene.background=new T.Color('#183a49');scene.fog=new T.Fog('#183a49',35,70);const camera=new T.PerspectiveCamera(37,1,.1,50);const renderer=new T.WebGLRenderer({canvas:document.querySelector('canvas'),antialias:true,preserveDrawingBuffer:true});renderer.setPixelRatio(Math.min(2,devicePixelRatio));renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.outputColorSpace=T.SRGBColorSpace;
scene.add(new T.HemisphereLight(0xffe5bc,0x506d83,2.4));const key=new T.DirectionalLight(0xffd7a2,3.0);key.position.set(4,8,6);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.camera.left=-4;key.shadow.camera.right=4;key.shadow.camera.top=6;key.shadow.camera.bottom=-4;scene.add(key);const rim=new T.DirectionalLight(0x77bddf,2.3);rim.position.set(-4,5,-5);scene.add(rim);
const mat=(color,roughness=.86,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness});const leather=mat('#795035'),leatherDark=mat('#4a3026'),trim=mat('#b38b58'),shirt=mat('#344c56'),shirtLight=mat('#526773'),trouser=mat('#383e40'),boot=mat('#2e2725'),skin=mat('#ba7854'),skinWarm=mat('#d38f64'),nose=mat('#c47d55'),rose=mat('#a85c43'),hair=mat('#a9472c'),hairLight=mat('#bd5a35'),brow=mat('#773123'),iron=mat('#69747a',.35,.75),ironDark=mat('#414c52',.5,.7),gold=mat('#bd9158',.38,.55),eyeWhite=mat('#e9d3ac'),pupil=mat('#313338'),glow=mat('#ffb46b',.5,.3);glow.emissive.set('#e85518');glow.emissiveIntensity=0;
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
const root=new T.Group();root.scale.setScalar(1.22);scene.add(root);const meshes=[];function mesh(geo,m,p,x=0,y=0,z=0){const a=new T.Mesh(geo,m);a.position.set(x,y,z);a.castShadow=true;a.receiveShadow=true;p.add(a);meshes.push(a);return a}const ell=(p,m,x,y,z,rx,ry,rz)=>{const a=mesh(new T.SphereGeometry(1,24,16),m,p,x,y,z);a.scale.set(rx,ry,rz);return a};function tube(p,m,a,b,r1,r2=r1){const v=new T.Vector3(...b).sub(new T.Vector3(...a));const o=mesh(new T.CylinderGeometry(r2,r1,v.length(),12),m,p,...a.map((x,i)=>(x+b[i])/2));o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());return o}function group(p,x,y,z){const g=new T.Group();p.add(g);g.position.set(x,y,z);return g}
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
const floor=mesh(new T.CylinderGeometry(2.65,2.85,.32,64),mat('#496370'),scene,0,-.11,0);floor.receiveShadow=true;const ring=mesh(new T.TorusGeometry(2.27,.022,8,96),gold,scene,0,.065,0);ring.rotation.x=Math.PI/2;
let state=create(),mode='idle',turn=.25,drag=null,compare=false,look='painted',animationTime=null,autoStart=0;const status=document.querySelector('#state');
const proxy=group(scene,-4.25,0,0);
const captains=[paintedCaptain().group,realCaptain().group];for(const c of captains){proxy.add(c);c.position.set(0,0,0);c.rotation.y=0;c.visible=false}
captains[0].visible=true;proxy.visible=false;
function pose(){const h=state.heat/100;body.warmth(h);const hot=new T.Color(h>.87?'#fff1ab':h>.6?'#ff6c20':'#b63321');
 for(const mat of handMats){mat.color.set('#c48960').lerp(hot,h);mat.emissive.copy(hot);mat.emissiveIntensity=h*.60}
 skin.color.set('#ba7854').lerp(hot,h*.23);skinWarm.color.set('#d38f64').lerp(hot,h*.30);skin.emissive.copy(hot);skin.emissiveIntensity=h*.08;skinWarm.emissive.copy(hot);skinWarm.emissiveIntensity=h*.10;glow.emissiveIntensity=h*3;aPose(mode)}
function aPose(m,phase=null){const [L,R]=arms;const gentle=m==='kind';rage.visible=!gentle;kind.visible=gentle;crease.visible=!gentle;
 for(const {br,sg} of brows){br.rotation.z=sg*(gentle?-.09:.44);br.position.x=sg*(gentle?.25:.20);br.position.y=gentle?.26:.19}for(const a of arms){a.a.rotation.set(0,0,a.sg*.04);a.f.rotation.set(-.06,0,0)}torso.rotation.set(0,0,0);hips.rotation.set(0,0,0);legs.forEach(({l,k},i)=>{l.rotation.set(0,0,0);k.rotation.set(0,0,0);l.position.x=(i===0?-1:1)*.53});
 spear.visible=m==='throw';skewers[5].visible=m!=='throw';
 if(m==='throw'){
 // Feet keep the same support points from ready through release and recover.
 const t=phase===null?.45:phase,w=t<.45?Math.sin(t/.45*Math.PI/2):t<.64?1:(1-t)/.36,d=t<.45?0:t<.64?(t-.45)/.19:Math.max(0,(1-t)/.36);
 const k=Math.max(0,w);R.a.rotation.set(-1.15*k-.44*d,-.20*k+.72*d,.04+.49*k-.45*d);R.f.rotation.set(-.06-.56*k+.50*d,0,.12*k);L.a.rotation.set(-.48*k,.25*k,-.04-.38*k);L.f.rotation.x=-.06-.30*k;torso.rotation.set(.10*k+.14*d,-.37*k+.89*d,-.09*k+.15*d);hips.rotation.set(0,.10*k+.17*d,.045*k);spear.visible=t<.64;skewers[5].visible=t>=.98; }
 else if(m==='vent'){for(const a of arms){a.a.rotation.z=a.sg*.68;a.f.rotation.x=-.72}torso.rotation.x=-.11;hips.rotation.x=.03}
 status.textContent=compare?'Hagan and actual default captain · same scale':m==='throw'?'Planted skewer windup':m==='vent'?'Heat vent · white-hot':m==='kind'?'Hagan with the kitchen hands':'Hagan Spitt · '+temperature(state)}
window.haganStudy={set(m){autoStart=0;animationTime=null;compare=m==='compare';proxy.visible=compare;mode=compare?'idle':m;state=create();if(m==='throw'){heatContact(state,65);tap(state,15,0)}if(m==='vent'){heatContact(state,92);vent(state)}pose()},animate(t){mode='throw';compare=false;proxy.visible=false;state=create();heatContact(state,65);pose();animationTime=Math.max(0,Math.min(1,t));aPose(mode,animationTime)},play(){autoStart=performance.now();mode='throw';state=create();heatContact(state,65);pose()},angle(a){turn=a},look(a){look=a;captains.forEach((c,i)=>c.visible=i===(a==='real'?1:0));renderer.toneMapping=a==='real'?T.ACESFilmicToneMapping:T.NoToneMapping;renderer.toneMappingExposure=a==='real'?1.3:1.0},capture(){frame();return renderer.domElement.toDataURL('image/jpeg',.86)},probe:()=>({mode,heat:state.heat,skewers:skewers.length,meshes:meshes.length,skinVertices:body.vertices,bones:body.bones.length,skewerLength:5.61*root.scale.x,compare,look,animationTime,captainHeight:new T.Box3().setFromObject(captains[look==='real'?1:0]).getSize(new T.Vector3()).y,feet:legs.map(({k})=>k.getWorldPosition(new T.Vector3()).toArray()),headY:head.getWorldPosition(new T.Vector3()).y})};for(const button of document.querySelectorAll('[data-mode]'))button.onclick=()=>button.dataset.mode==='play'?haganStudy.play():haganStudy.set(button.dataset.mode);renderer.domElement.onpointerdown=e=>{drag=e.clientX;renderer.domElement.setPointerCapture(e.pointerId)};renderer.domElement.onpointermove=e=>{if(drag!==null){turn+=(e.clientX-drag)*.012;drag=e.clientX}};renderer.domElement.onpointerup=renderer.domElement.onpointercancel=()=>drag=null;
function resize(){const w=innerWidth,h=innerHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}window.addEventListener('resize',resize);resize();pose();function frame(){if(autoStart){const t=Math.min(1,(performance.now()-autoStart)/1150);animationTime=t;aPose('throw',t);if(t===1)autoStart=0}const portrait=camera.aspect<.8,r=portrait?(compare?34:mode==='vent'||mode==='throw'?25:21):(compare?19:16);camera.position.set(Math.sin(turn)*r,5.6,Math.cos(turn)*r);camera.lookAt(compare?-1.75:0,4.3,0);renderer.render(scene,camera);requestAnimationFrame(frame)}frame();
