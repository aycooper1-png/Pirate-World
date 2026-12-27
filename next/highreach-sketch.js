import * as T from 'three';
import {captain as painted} from './painted-cast/players.js';
import {captain as realistic} from './real-cast/players.js';
import {crownbackBounds} from './play/crownback-mesh.js';
import {forms,growth} from './highreach-sketch-rules.js';
const $=id=>document.getElementById(id);const scene=new T.Scene(),cam=new T.PerspectiveCamera(38,1,.1,220),renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});renderer.setPixelRatio(1);renderer.outputColorSpace=T.SRGBColorSpace;renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;$('view').append(renderer.domElement);
const real=new URLSearchParams(location.search).get('look')==='real';scene.background=new T.Color(real?'#9fbabd':'#a0d1d9');scene.fog=new T.Fog(scene.background,83,156);
scene.add(new T.HemisphereLight('#fff5db','#768690',2));const sun=new T.DirectionalLight('#fff4d7',2.6);sun.position.set(-18,36,17);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-36,right:36,top:36,bottom:-36,near:1,far:100});scene.add(sun);
const stone=new T.MeshStandardMaterial({color:real?'#a29c86':'#b7a98b',roughness:1}),brick=new T.MeshStandardMaterial({color:real?'#7f837d':'#95a19b',roughness:.97}),wood=new T.MeshStandardMaterial({color:'#6e5340',roughness:.9}),soil=new T.MeshStandardMaterial({color:real?'#a8a087':'#d7bc8b',roughness:1}),bronze=new T.MeshStandardMaterial({color:'#c7a058',metalness:.65,roughness:.38,emissive:'#472609',emissiveIntensity:.5}),light=new T.MeshStandardMaterial({color:'#e5ae61',emissive:'#b66a17',emissiveIntensity:.75,roughness:.56});
function shape(geo,mat,x,y,z,parent=scene){const m=new T.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m}
const box=(w,h,d,mat,x,y,z,g)=>shape(new T.BoxGeometry(w,h,d),mat,x,y,z,g);
box(78,.6,62,soil,0,-.3,0);for(let i=-4;i<=4;i++)for(let j=-3;j<=3;j++)box(3.9,.1,3.9,stone,i*4,-.03,j*4);
for(let x of [-12,12]){for(let j=0;j<4;j++)box(3.1,2,4.7,j%2?stone:brick,x,j*2+1,-7);box(4.1,.8,5.1,stone,x,8.4,-7)}
box(24,1.4,4.1,brick,0,9.1,-7);box(24.5,.65,5,stone,0,10.1,-7);for(let i=0;i<7;i++)box(2.2,1.4,3.6,stone,-10+i*3.3,10.8,-7);
for(let i=0;i<4;i++){box(2.6,1.15,2.2,wood,10-i*.9,.6+i*.8,4-i*.5)}
const reference=(real?realistic:painted)().group;reference.position.set(-6.7,0,3.2);reference.rotation.y=-.1;scene.add(reference);reference.userData.tick(2,false,0,0);
const actor=(real?realistic:painted)().group;scene.add(actor);const initial=actor.scale.clone(),bs=actor.userData.bones,base={};for(const key in bs)base[key]=bs[key].scale.clone();
const bands=[];for(const key of ['upper-','upper+','forearm-','forearm+','shin-','shin+']){const limb=bs[key];for(const [i,off] of [-.17,-.32].entries()){const ring=shape(new T.TorusGeometry(key.startsWith('upper')?.39:key.startsWith('forearm')?.285:.28,.028,8,28),i?bronze:light,0,off,0,limb);ring.rotation.x=Math.PI/2;bands.push({ring,key})}}
const shadow=shape(new T.CircleGeometry(1,48),new T.MeshBasicMaterial({color:'#70502e',transparent:true,opacity:.16,depthWrite:false}),0,.045,0);shadow.rotation.x=-Math.PI/2;shadow.castShadow=false;
let form='giant',stage='open',pose='stand';
function update(){for(const key in bs)bs[key].scale.copy(base[key]);actor.scale.copy(initial);actor.position.set(0,0,4);actor.rotation.y=-.14;actor.userData.tick(pose==='stride'?3.2:2,pose==='stride',pose==='stride'?.75:0,pose==='stride'?1:0);
 const q=forms[form];if(form==='giant'){actor.scale.multiplyScalar(q.scale);actor.scale.x*=1.10;bs.head.scale.multiplyScalar(.91);bs.chest.scale.x*=1.09;bs['upper-'].rotation.z-=.13;bs['upper+'].rotation.z+=.13;}
 if(form==='shoulder'){bs.chest.scale.x*=1.09;bs['upper+'].scale.set(base['upper+'].x*1.48,base['upper+'].y*1.10,base['upper+'].z*1.42);bs['forearm+'].scale.x*=1.12;bs.chest.rotation.y=-.36;bs['upper+'].rotation.x=-.56;bs['forearm+'].rotation.x=-.68;}
 for(const {ring,key} of bands)ring.visible=form==='giant'||form==='shoulder'&&(key==='upper+'||key==='forearm+');
 if(stage==='gate')actor.position.z=-7;
 shadow.position.x=actor.position.x;shadow.position.z=actor.position.z;shadow.scale.setScalar(q.radius);
 const env={x:0,z:actor.position.z,ground:()=>0,ceiling:(x,z)=>Math.abs(z+7)<2.2&&Math.abs(x)<10.8?8.35:Infinity,solid:(x,z)=>Math.abs(z+7)<2.4&&Math.abs(Math.abs(x)-12)<1.6};const allowed=growth(form,env,80,false,false,false);
 $('status').textContent=allowed.ok?(form==='human'?'Ordinary form':'Clear space · '+allowed.cost+' Balance'):'Blocked · '+allowed.reason;
 $('status').className=allowed.ok?'clear':'blocked';$('caption').textContent=form==='giant'?'Giant form · tremendous reach, committed steps':form==='shoulder'?'Shoulder swell · one short, heavy shove':'Human form · unrestricted movement';
 const applied=allowed.ok?form:'human';
 if(!allowed.ok){actor.scale.copy(initial);for(const key in bs)bs[key].scale.copy(base[key]);actor.userData.tick(2,false,0,0);for(const {ring} of bands)ring.visible=false;shadow.scale.setScalar(forms.human.radius)}
 const h=applied==='giant'?24:12,aspect=$('view').clientWidth/$('view').clientHeight,d=Math.max(h*1.15,aspect<.85?h*1.7:h*1.1);cam.position.set(d*.70,h*.68,actor.position.z+d);cam.lookAt(-1.5,h*.40,actor.position.z-1.1);
 actor.visible=true;reference.position.z=3.2;
 const bounds=crownbackBounds(actor);window.highreachSnapshot={form,applied,stage,allowed,bounds,reference:crownbackBounds(reference),scale:q.scale};draw();
}
function draw(){const w=$('view').clientWidth,h=$('view').clientHeight;renderer.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();renderer.render(scene,cam)}
for(const b of document.querySelectorAll('[data-form]'))b.onclick=()=>{form=b.dataset.form;update()};$('gate').onclick=()=>{stage=stage==='gate'?'open':'gate';update()};$('pose').onclick=()=>{pose=pose==='stand'?'stride':'stand';update()};window.addEventListener('resize',update);update();
