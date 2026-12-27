// 030e: disposable fleet design study. Not imported by the game.
import * as T from 'three';
// Dimensions in the cutter's model units. All profiles have one stable fore/aft axis.
export const fleet=[
 {id:'sprig',name:'Sprig · dispatch sloop',tag:'Quick scout / courier',L:15,W:4.6,H:1.45,stern:0.17,bow:0.5,rig:'lateen',masts:[{z:-.1,h:12,w:6.5}],hull:'#285b71',band:'#e0a95c',sail:'#e8e9d5',deck:'#c68b55',speed:1.22,turn:1.24,guns:1,hold:'Mail locker · bunk',route:'Single low deck; bow lookout; small aft hatch.'},
 {id:'hearthbell',name:'Hearthbell · broad trader',tag:'Cargo / merchant',L:21,W:9.2,H:2.65,stern:.20,bow:.18,rig:'square',masts:[{z:-.22,h:15,w:10},{z:.22,h:12,w:8}],hull:'#7b482d',band:'#c7a543',sail:'#e7ba6b',deck:'#a87848',speed:.76,turn:.65,guns:2,hold:'Cargo bays · galley · bunks',route:'Two cargo aisles around raised loading hatch; aft wheel.'},
 {id:'bluecant',name:'Blue Cant · Marine cutter',tag:'Inspection / pursuit',L:22,W:6.4,H:2.4,stern:.38,bow:.39,rig:'schooner',masts:[{z:-.23,h:14,w:7.5},{z:.18,h:17,w:8.5}],hull:'#cedde1',band:'#245d84',sail:'#f5f3e9',deck:'#ba956a',speed:1.10,turn:1.05,guns:3,hold:'Armoury · custody berth',route:'Low waist; broadside guns; aft command dais; one fore hatch.'},
 {id:'oarline',name:'Oarline · long war galley',tag:'Calm-water interceptor',L:29,W:6.5,H:1.5,stern:.12,bow:.75,rig:'galley',masts:[{z:-.05,h:10,w:10}],hull:'#622d38',band:'#edb66b',sail:'#ae5a45',deck:'#b88c60',speed:1.02,turn:.8,guns:2,hold:'Oar stores · crew benches',route:'Open waist with oar benches; raised weapon platforms at each end.'},
 {id:'patchwake',name:'Patchwake · wrecker hulk',tag:'Salvage / ambush',L:24,W:8.6,H:2.9,stern:.40,bow:.20,rig:'patch',masts:[{z:-.28,h:13,w:9},{z:.28,h:11,w:7}],hull:'#5a3737',band:'#cf793e',sail:'#9a644f',deck:'#ac7549',speed:.87,turn:.78,guns:3,hold:'Salvage den · smuggler locker',route:'Uneven cargo platform; two clear side lanes; patched aft bridge.'},
 {id:'sablelantern',name:'Sable Lantern · quiet ship',tag:'Unsettling / discovery',L:23,W:6.8,H:2.3,stern:.65,bow:.65,rig:'ghost',masts:[{z:-.22,h:17,w:8},{z:.24,h:14,w:7}],hull:'#274b50',band:'#86b9a7',sail:'#8bb9b5',deck:'#527473',speed:.96,turn:.9,guns:0,hold:'Dark cabins · empty mess',route:'Tall curved stern and prow; open center; lantern route to hold.'},
 {id:'crownhold',name:'Crownhold · great Marine ship',tag:'Heavy convoy / flagship',L:32,W:10.5,H:3.75,stern:.45,bow:.45,rig:'flagship',masts:[{z:-.27,h:18,w:12},{z:0,h:23,w:13},{z:.28,h:17,w:10}],hull:'#bacbd1',band:'#274c72',sail:'#f4e0b1',deck:'#b78f63',speed:.74,turn:.58,guns:5,hold:'Gun deck · armoury · crew quarters',route:'Tiered command stern, wide main deck and forward platform; two stair sets.'}
];
const scene=new T.Scene();scene.background=new T.Color('#a6d8e1');scene.fog=new T.Fog('#a6d8e1',260,480);
const cam=new T.OrthographicCamera(-1,1,1,-1,.1,600);const render=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});render.setPixelRatio(1);document.querySelector('#view').appendChild(render.domElement);
scene.add(new T.HemisphereLight('#fff4d3','#4c7e8a',2.1));const sun=new T.DirectionalLight('#fff0ce',3.0);sun.position.set(-35,55,20);scene.add(sun);
const sea=new T.Mesh(new T.PlaneGeometry(450,450,1,1),new T.MeshStandardMaterial({color:'#4aadb8',roughness:.83,metalness:.08}));sea.rotation.x=-Math.PI/2;sea.position.y=-.7;scene.add(sea);
const palette=new Map();function mat(c){if(!palette.has(c))palette.set(c,new T.MeshStandardMaterial({color:c,roughness:.84,side:T.DoubleSide,flatShading:true}));return palette.get(c)}
const mix=(a,b,t)=>new T.Color(a).lerp(new T.Color(b),t).getHex();
function mesh(g,geom,c,x=0,y=0,z=0){const m=new T.Mesh(geom,mat(c));m.position.set(x,y,z);g.add(m);return m}
function box(g,c,x,y,z,w,h,d){return mesh(g,new T.BoxGeometry(w,h,d),c,x,y,z)}
function beam(g,c,a,b,r=.065){const av=new T.Vector3(...a),bv=new T.Vector3(...b),dv=bv.clone().sub(av),m=mesh(g,new T.CylinderGeometry(r,r,dv.length(),5),c);m.position.copy(av.clone().add(bv).multiplyScalar(.5));m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),dv.normalize());return m}
function face(g,c,verts,indices){const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(verts.flat(),3));q.setIndex(indices);q.computeVertexNormals();return mesh(g,q,c)}
function hullWidth(p,t){const u=(t+1)/2;const round=Math.pow(Math.sin(Math.PI*Math.max(.012,Math.min(.999,u))),p.rig==='square'? .28:p.rig==='galley'?.48:p.rig==='ghost'?.8:.61),transom=t<-.55?(p.rig==='square'?.75:p.rig==='flagship'?.60:p.rig==='patch'?.49:p.rig==='schooner'?.28:.04)*Math.pow((-t-.55)/.45,1.2):0;return p.W*.5*Math.max(round,transom)*(1+.09*Math.sin(t*Math.PI));}
function top(p,t){return p.H+(t<0?p.stern:p.bow)*Math.pow(Math.abs(t),3)*p.H}
function rig(g,p,m){const z=m.z*p.L,y=p.H+.25,h=m.h,c=p.sail,wood='#745136';beam(g,wood,[0,y,z],[0,y+h+.6,z],.17);beam(g,'#e2bd71',[0,y+h+.4,z],[0,y+h+.58,z],.20);
 const sq=p.rig==='square'||p.rig==='flagship'||p.rig==='patch'||p.rig==='ghost';
 if(sq){const rows=p.rig==='flagship'?2:1;for(let j=0;j<rows;j++){const hi=y+h*(.94-j*.45),lo=y+h*(.30-j*.09),width=m.w*(1-j*.20);const bottom=j?y+1.1:lo;const vv=[],ii=[];for(let a=0;a<=8;a++)for(let b=0;b<=5;b++){const u=a/8,v=b/5,k=(u-.5)*width*(.76+.24*v),yy=bottom+(hi-bottom)*v;const zz=z+.8*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)+.16*Math.sin(u*6.28);vv.push([k,yy,zz]);}for(let a=0;a<8;a++)for(let b=0;b<5;b++){if(p.rig==='ghost'&&((b===0&&a%2===1)||(b<=2&&a===5)||(b===1&&a===2))||p.rig==='patch'&&b===0&&((a+j)%4===2))continue;let k=a*6+b;ii.push(k,k+6,k+1,k+1,k+6,k+7)}face(g,c,vv,ii);beam(g,wood,[-width*.55,hi,z],[width*.55,hi,z],.10);for(let a=0;a<=8;a+=2){const x=(a/8-.5)*width;beam(g,mix(c,'#795c46',.22),[x*.76,bottom,z],[x,hi,z],.027)}if(p.rig==='patch'){box(g,'#cfb187',-width*.19,bottom+(hi-bottom)*.48,z+.63,1.23,1.45,.038)} }
 }else{const late=p.rig==='lateen'||p.rig==='galley';const a=[0,y+h,z-.5],b=[0,y+1.8,z-m.w*.8],d=[0,y+h*(late?.77:.28),z+m.w*.75];const vv=[],ii=[];for(let i=0;i<=12;i++)for(let j=0;j<=12-i;j++){const u=i/12,v=j/12,w=1-u-v;vv.push([.7*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)*4,a[1]*w+b[1]*u+d[1]*v,a[2]*w+b[2]*u+d[2]*v])}let off=0;for(let i=0;i<12;i++){const n=13-i;for(let j=0;j<n-1;j++){ii.push(off+j,off+n+j,off+j+1);if(j<n-2)ii.push(off+j+1,off+n+j,off+n+j+1)}off+=n}face(g,c,vv,ii);beam(g,wood,a,late?d:b,.09);beam(g,'#c7ac85',b,d,.05);}
 // Staying ropes carry rig load physically down to the sides, away from the central walkway.
 for(const s of [-1,1])beam(g,'#6b5c49',[0,y+h*.9,z],[s*p.W*.42,p.H+.38,z-p.L*.14],.035);
 face(g,p.band,[[0,y+h+.4,z],[0,y+h+.35,z-2.2],[0,y+h-.12,z-1.6],[0,y+h-.6,z-2.2],[0,y+h-.57,z]],[0,1,2,0,2,4,2,3,4]);
}
function boat(p){const g=new T.Group(),N=18;const rings=Array.from({length:N+1},(_,i)=>{const t=-1+2*i/N;return {t,z:t*p.L/2,w:hullWidth(p,t),y:top(p,t)}});const bottom=-1.2;
 for(let i=1;i<rings.length;i++){const a=rings[i-1],b=rings[i];for(const s of [-1,1]){for(let j=0;j<5;j++){const h=j/5,k=(j+1)/5;const pos=(r,v)=>[s*r.w*(.54+.46*Math.sqrt(v)),bottom+(r.y-bottom)*v,r.z];face(g,j===3?p.band:mix(p.hull,'#181d28',.12*(4-j)),[pos(a,h),pos(b,h),pos(b,k),pos(a,k)],[0,1,2,0,2,3]);}beam(g,'#4d392e',[s*a.w,a.y+.1,a.z],[s*b.w,b.y+.1,b.z],.105);if(i%2===0)beam(g,p.band,[s*b.w,b.y,b.z],[s*b.w,b.y+.65,b.z],.065);beam(g,p.band,[s*a.w,a.y+.64,a.z],[s*b.w,b.y+.64,b.z],.065);}
 // Deck planks follow the curved hull; no floor beyond the rails.
 for(let j=0;j<6;j++){const u=-1+j/3,v=u+1/3;face(g,mix(p.deck,'#493629',(i+j)%3*.085),[[a.w*u,a.y,a.z],[a.w*v,a.y,a.z],[b.w*v,b.y,b.z],[b.w*u,b.y,b.z]],[0,1,2,0,2,3]);}
 }
 // aft command block, real stair/stand heights proposed; low scout and galley stay open
 const stern=rings[0];face(g,p.hull,[[-stern.w*.54,bottom,stern.z],[stern.w*.54,bottom,stern.z],[stern.w,stern.y,stern.z],[-stern.w,stern.y,stern.z]],[0,1,2,0,2,3]);
 const rear=p.rig==='flagship'?(p.refined?3.6:2.4):['square','schooner','patch','ghost'].includes(p.rig)?1.2:.25;
 const dy=top(p,-.57), z=-p.L*.30,w=p.W*.62,depth=p.L*.22;
 box(g,p.hull,0,dy+rear*.5,z,w,rear,depth);box(g,p.deck,0,dy+rear+.08,z,w+.2,.16,depth+.2);
 for(let j=0;j<Math.round(rear/.3);j++){const k=j+1;box(g,p.deck,w*.23,dy+.15*k,z+depth*.5+(rear/.3-k)*.45,w*.28,.30*k,.48)}
 const wy=dy+rear+.14;beam(g,'#795239',[0,wy,z],[0,wy+1.8,z],.13);const wheel=mesh(g,new T.TorusGeometry(.67,.10,6,20),'#d6ac64',0,wy+1.5,z);for(let j=0;j<8;j++){const a=Math.PI*j/4;beam(g,'#795239',[0,wy+1.5,z],[Math.sin(a)*.84,wy+1.5+Math.cos(a)*.84,z],.047)}
 // hatches and load layouts
 box(g,'#754b31',-p.W*.18,p.H+.13,p.L*.17,p.W*.23,.24,p.L*.14);box(g,'#dfba7b',-p.W*.18,p.H+.31,p.L*.20,.6,.12,.08);
 const rigging=new T.Group();g.add(rigging);p.masts.forEach((m,i)=>{const r=new T.Group();rigging.add(r);if(m.broken){
 // Splintered mast stump, diagonal fallen yard and its last scrap of sail; neither resembles a second square rig.
 const zz=m.z*p.L,yy=p.H+.25;
 beam(r,'#604332',[0,yy,zz],[0,yy+3.2,zz],.22);
 for(const a of [-1,1])beam(r,'#b78357',[0,yy+2.8,zz],[a*.18,yy+3.15+(.35*a),zz+.09],.09);
 const aa=[0,yy+2.6,zz],bb=[-p.W*.38,yy+.5,zz+p.L*.19];beam(r,'#79543d',aa,bb,.15);
 face(r,p.sail,[[0,yy+2.6,zz],[-p.W*.15,yy+1.3,zz+p.L*.1],[-p.W*.38,yy+.5,zz+p.L*.19],[-p.W*.11,yy+.3,zz+.4]],[0,1,3,1,2,3]);
 beam(r,'#c7ac85',aa,[p.W*.35,yy+.1,zz-.7],.055);
 }else rig(r,p,m);if(p.rig==='patch'&&i===1&&!m.broken){r.rotation.z=-.13;r.position.x=.25}});g.userData.rigging=rigging;
 for(const s of [-1,1])for(let i=0;i<p.guns;i++){const t=-.17+(i+.5)*.75/Math.max(1,p.guns),z0=t*p.L,zz=z0-p.L*.20,w0=hullWidth(p,zz/(p.L*.5)),y0=top(p,zz/(p.L*.5));box(g,'#74513a',s*w0*.70,y0+.20,zz,.8,.4,.65);beam(g,'#344350',[s*w0*.55,y0+.64,zz],[s*(w0+.6),y0+.66,zz],.15);}
 if(p.rig==='galley')for(const s of [-1,1])for(let i=0;i<9;i++){const z=-p.L*.29+i*p.L*.066;beam(g,'#c48c51',[s*p.W*.32,p.H+.52,z],[s*(p.W*.62+1.28),.05,z-.85],.075);box(g,'#d6b071',s*(p.W*.62+1.19),.08,z-.85,.45,.07,1.2);box(g,'#735239',s*p.W*.22,p.H+.35,z,.90,.5,.52)}
 if(p.rig==='square'||p.rig==='patch')for(const s of [-1,1])for(let i=0;i<3;i++){const x=s*p.W*.24,z=p.L*(-.04+i*.12);box(g,i%2?'#8e6c42':'#9c784c',x,p.H+.58,z,1.25,1.1,1.20);box(g,'#5d4836',x,p.H+1.16,z,1.30,.10,1.2)}
 if(p.rig==='patch'){for(const side of [-1,1])for(let i=0;i<4;i++){const z=p.L*(-.32+.19*i),t=z/(p.L*.5),w=hullWidth(p,t),y=top(p,t);const repair=box(g,i%2?'#9c6d45':'#b18b61',side*w*.95,y-.57,z,.16,.68,3.1);repair.rotation.x=(i%2?1:-1)*.14;}box(g,'#78604d',p.W*.23,p.H+.47,p.L*.11,p.W*.21,.91,p.L*.21);}
 if(p.rig==='ghost'){const a=[0,top(p,.88),p.L*.44],b=[0,top(p,1)+2.1,p.L*.52],c=[0,top(p,1)+3.7,p.L*.43];beam(g,'#46757c',a,b,.21);beam(g,'#578c89',b,c,.15);for(const side of [-1,1])beam(g,'#729a92',[side*p.W*.25,p.H+.3,-p.L*.36],[0,top(p,-1)+3.0,-p.L*.53],.08);}
 if(p.rig==='ghost')for(const s of [-1,1])for(const k of [-.42,.18,.39]){const y=top(p,k*2),x=s*hullWidth(p,k*2)*.85,z=p.L*k;beam(g,'#37555e',[x,y,z],[x,y+1.7,z],.08);box(g,'#b5f1c9',x,y+1.7,z,.31,.67,.31);box(g,'#587a77',x,y+2.06,z,.5,.12,.5)}
 if(p.rig==='flagship'){const zz=p.L*.34;box(g,p.hull,0,p.H+.47,zz,p.W*.57,.94,p.L*.16);box(g,p.deck,0,p.H+1.02,zz,p.W*.59,.16,p.L*.17);for(let i=0;i<3;i++)box(g,p.deck,-p.W*.16,p.H+.15*(i+1),zz-p.L*.085-(2-i)*.46,1.3,.3*(i+1),.48);}
 if(p.rig==='flagship')for(const s of [-1,1])for(let i=0;i<4;i++){box(g,'#2a4d6a',s*w*.51,dy+rear*.6,z-depth*.4+i*depth*.26,.12,.62,.62);if(p.refined){box(g,'#2a4d6a',s*w*.51,dy+rear*.23,z-depth*.4+i*depth*.26,.12,.62,.62);const zz=-p.L*.34+i*p.L*.19,hw=hullWidth(p,zz/(p.L*.5));box(g,'#1b3446',s*hw*.88,p.H*.48,zz,.18,.85,.82);box(g,'#dbad6c',s*hw*.89,p.H*.48+.51,zz,.2,.09,.93)}}
 // Constant-height human scale marker (the game's captain is about 3 model units before model/world scaling).
 const x=p.W*.21, zc=p.L*.20, yy=top(p,zc/(p.L*.5));box(g,'#b43a32',x,yy+.85,zc,.47,1.1,.40);mesh(g,new T.SphereGeometry(.27,8,6),'#dcb487',x,yy+1.55,zc);for(const s of [-1,1]){beam(g,'#26374b',[x+s*.12,yy+.32,zc],[x+s*.12,yy+.01,zc],.085);beam(g,'#b43a32',[x+s*.24,yy+1.15,zc],[x+s*.29,yy+.60,zc],.075)}
 if(p.list)g.rotation.z=p.list;g.userData.id=p.id;return g
}
const oldPatch=fleet.find(p=>p.id==='patchwake'),oldCrown=fleet.find(p=>p.id==='crownhold'),trader=fleet.find(p=>p.id==='hearthbell');
const newPatch={...oldPatch,id:'patchwake-revised',name:'Patchwake · revised',list:-.14,masts:[{...oldPatch.masts[0]},{...oldPatch.masts[1],h:3.2,broken:true}],route:'Single intact square rig, splintered second mast, fallen yard and retained deck lane.'};
const newCrown={...oldCrown,id:'crownhold-revised',name:'Crownhold · revised',refined:true,H:oldCrown.H*1.5,masts:oldCrown.masts.map(m=>({...m,h:m.h*1.545})),route:'Tall two-tier command stern and visible second gunport tier; same length and human-size fittings.'};
const pairs=[{name:'Wrecker vs merchant',left:trader,right:newPatch},{name:'Patchwake before / after',left:oldPatch,right:newPatch},{name:'Crownhold before / after',left:oldCrown,right:newCrown}];let current=0,group=null,overhead=false;
const title=document.querySelector('#title'),facts=document.querySelector('#facts');
function show(index){current=(index+pairs.length)%pairs.length;const p=pairs[current];if(group){scene.remove(group);group.traverse(o=>o.geometry?.dispose())}group=new T.Group();const a=boat(p.left),b=boat(p.right),gap=(p.left.L+p.right.L)*.25+5;a.position.z=-gap;b.position.z=gap;group.add(a,b);scene.add(group);title.textContent=p.name;facts.textContent=p.left.name+'   |   '+p.right.name;document.querySelector('#route').textContent=p.right.route;document.querySelector('#counter').textContent=`${current+1} / ${pairs.length}`;const ba=new T.Box3().setFromObject(a),bb=new T.Box3().setFromObject(b);window.FleetRefine.metrics={pair:current,leftHeight:ba.max.y-ba.min.y,rightHeight:bb.max.y-bb.min.y,leftLength:ba.max.z-ba.min.z,rightLength:bb.max.z-bb.min.z,list:b.rotation.z,broken:!!p.right.masts[1]?.broken};frame()}
function frame(){
 const el=document.querySelector('#view'),w=el.clientWidth,h=el.clientHeight,portrait=w<h;render.setSize(w,h);render.setScissorTest(true);
 const vw=portrait?w:Math.floor(w/2),vh=portrait?Math.floor(h/2):h,aspect=vw/vh,boats=group.children;
 for(const boat of boats){boat.visible=true;boat.userData.rigging.visible=!overhead}
 const boxes=boats.map(boat=>new T.Box3().setFromObject(boat)),ds=boxes.map(b=>b.getSize(new T.Vector3()));
 const widest=Math.max(...ds.map(b=>b.z+b.x*.36)),vertical=overhead?Math.max(...ds.map(b=>b.x)):Math.max(...ds.map(b=>b.y+b.x*.12));
 const span=Math.max(vertical,widest/aspect)*1.13;
 cam.left=-span*aspect/2;cam.right=span*aspect/2;cam.top=span/2;cam.bottom=-span/2;cam.updateProjectionMatrix();
 const y=overhead?0:(Math.min(...boxes.map(b=>b.min.y))+Math.max(...boxes.map(b=>b.max.y)))/2;
 for(let i=0;i<2;i++){const boat=boats[i];boats.forEach((b,j)=>b.visible=i===j);const z=boat.position.z;cam.up.set(overhead?1:0,overhead?0:1,0);cam.position.set(overhead?0:-100,y+(overhead?120:15),z+(overhead?.001:35));cam.lookAt(0,y,z);cam.updateMatrixWorld();const x=portrait?0:i*vw,yy=portrait?(1-i)*vh:0;render.setViewport(x,yy,vw,vh);render.setScissor(x,yy,vw,vh);render.render(scene,cam)}
 boats.forEach(b=>b.visible=true);render.setScissorTest(false)
}
window.addEventListener('resize',frame);document.querySelector('#prev').onclick=()=>show(current-1);document.querySelector('#next').onclick=()=>show(current+1);document.querySelector('#top').onclick=()=>{overhead=!overhead;frame()};window.FleetRefine={show,frame,pairs};show(0);
