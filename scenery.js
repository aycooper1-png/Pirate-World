// Bundled separately so Game Trial never downloads the 3D engine.
import * as T from 'three';
const {sin,cos,sqrt,hypot,atan2,pow,abs,max,min,PI}=Math, tau=2*PI;
const vec=(...v)=>new T.Vector3(...v),color=s=>new T.Color(s);
const geometry={
 box:new T.BoxGeometry(),ball:new T.IcosahedronGeometry(1,0),round:new T.IcosahedronGeometry(1,1),
 cylinder:new T.CylinderGeometry(1,1,1,10),cone:new T.ConeGeometry(1,1,9),
 roof:new T.ConeGeometry(1,1,4,1,false,PI/4),cliff:new T.CylinderGeometry(.79,1,1,8)
};
const solid=new T.MeshLambertMaterial({vertexColors:true,flatShading:true,side:T.DoubleSide});
// Give the ground a continuous trail and sunlit flecks, independent of triangle size.
const ground=solid.clone();
// Fade scenery between the camera and the explorer, without moving the camera.
const scenery=solid.clone(),focus={value:vec()};
scenery.onBeforeCompile=shader=>{
 shader.uniforms.focus=focus;
 shader.vertexShader='varying vec3 surface;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n surface=(modelMatrix*vec4(position,1.)).xyz;');
 shader.fragmentShader='uniform vec3 focus; varying vec3 surface;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
 #include <color_fragment>
 vec3 ray=focus-cameraPosition;
 float t=dot(surface-cameraPosition,ray)/max(.001,dot(ray,ray));
 float edge=distance(surface,cameraPosition+ray*t);
 if(t<1. && edge<3.5 && fract(dot(floor(gl_FragCoord.xy),vec2(.47,.31)))>smoothstep(2.,3.5,edge))discard;
 `);
};
ground.onBeforeCompile=shader=>{
 shader.vertexShader='varying vec3 localPos;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n localPos=position;');
 shader.fragmentShader='varying vec3 localPos;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
 #include <color_fragment>
 vec2 p=localPos.xz;
 float fleck=fract(sin(dot(floor(p*2.),vec2(34.9,18.3)))*149.37);
 float cloud=sin(p.x*.064+cos(p.y*.12))*sin(p.y*.08);
 if(localPos.y>.25){
  if(vColor.g>vColor.r && vColor.g>vColor.b){
   float path=abs(p.x-8.*sin(.04*p.y))+.24*fleck+.3*sin(p.y*2.);
   diffuseColor.rgb=mix(vec3(.86,.54,.225),diffuseColor.rgb,smoothstep(4.7,5.25,path));
  }
  diffuseColor.rgb*=.95+.1*fleck+.115*cloud;
 }
 `);
};
const tmp=new T.Object3D(),up=vec(0,1,0),point=vec();
const palette=new Map();
function tint(hex){if(!palette.has(hex))palette.set(hex,color(hex));return palette.get(hex)}
// Bake static geometry together by island, including vertex tints.
class Batch{
 constructor(){this.p=[];this.c=[]}
 push(x,y,z,t){this.p.push(x,y,z);this.c.push(t.r,t.g,t.b)}
 tri(a,b,c,s){const t=tint(s);for(const v of [a,b,c])this.push(...v,t)}
 part(form,s,x,y,z,a,b,d,angle=0){
  const g=geometry[form],idx=g.index,attr=g.attributes.position,t=tint(s);
  tmp.position.set(x,y,z);tmp.scale.set(a,b,d);
  if(typeof angle==='number')tmp.rotation.set(0,angle,0);else tmp.quaternion.copy(angle);
  tmp.updateMatrix();
  const n=idx?idx.count:attr.count;
  for(let i=0;i<n;i++){
   point.fromBufferAttribute(attr,idx?idx.getX(i):i).applyMatrix4(tmp.matrix);
   this.push(point.x,point.y,point.z,t)
  }
 }
 bar(s,a,b,r){const q=vec(...b).sub(vec(...a)),l=q.length();this.part('cylinder',s,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,r,l,r,new T.Quaternion().setFromUnitVectors(up,q.normalize()))}
 finish(mat=solid){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));g.setAttribute('color',new T.Float32BufferAttribute(this.c,3));g.computeVertexNormals();const mesh=new T.Mesh(g,mat);mesh.castShadow=mesh.receiveShadow=true;return mesh}
}
function radius(b,x,z){
 const a=((atan2(z/b.h,x/b.w)/tau+1)%1)*100,i=Math.floor(a)%100;
 const [u,v]=b.points[i],[m,n]=b.points[(i+1)%100];
 return (x*(n-v)-z*(m-u))/(u*n-v*m)
}
const smooth=t=>(t=max(0,min(1,t)),t*t*(3-2*t));
function elevation(b,x,z,d=radius(b,x,z)){
 const s=1-d;if(s<0)return 0;
 const h=b.type==='ridge'?93:b.type==='snow'?32:b.type==='volcano'?36:b.type==='forest'?18:10;
 const folds=sin(x*.043+b.id)*cos(z*.039)+.42*sin(z*.089+x*.031);
 return .15+min(3,s*21)+smooth((s-.07)*1.3)*(h*(1+folds*.19)+1.1*folds)
}
function palm(B,x,y,z,k,r){
 const u=x+2*k,v=y+14*k;
 B.bar('#854728',[x,y-1,z],[x-.3*k,y+6*k,z],.78*k);B.bar('#a76735',[x-.3*k,y+6*k,z],[u,v,z],.61*k);
 for(let i=0;i<10;i++){
  const a=i*2.4,l=(7+r()*5)*k,h=(i%2?1:3.6)*k,mid=[u+cos(a)*l*.54,v+h,z+sin(a)*l*.54],tip=[u+cos(a)*l,v+h-3.8*k,z+sin(a)*l];
  for(const sign of [-1,1]){
   const edge=[mid[0]-sin(a)*sign*1.7*k,mid[1]-1.3*k,mid[2]+cos(a)*sign*1.7*k],s=sign>0?(i%2?'#419e33':'#93c936'):(i%2?'#17754a':'#51b943');
   B.tri([u,v,z],mid,edge,s);B.tri(edge,mid,tip,s)
  }
 }
 for(let i=0;i<3;i++)B.part('ball','#904027',u+cos(i*2)*k,v-k,z+sin(i*2)*k,k,k,k)
}
function house(B,x,y,z,k,r,desert){
 B.blocks.push([x,z,7*k+1]);
 const roof=desert?'#079d9f':['#cd4331','#197791','#e36232','#a93226'][Math.floor(r()*4)];
 const put=(form,s,u,v,w,a,b,c)=>B.part(form,s,x+u*k,y+v*k,z+w*k,a*k,b*k,c*k);
 put('box',r()>.5?'#ffe4ab':'#fff1d0',0,4,0,14,13,11);
 put('box','#904126',0,10,0,15.6,.9,12.6);
 if(desert)put('round',roof,0,11,0,6,5,5);
 else{put('roof',roof,0,13,0,12.6,6,10.6);put('box','#ebb179',4,14,-1,2,7,2)}
 put('box','#633333',0,2.9,5.6,3.1,6,.35);
 for(const i of [-1,1]){
  put('box','#4f3429',i*4.6,5,5.6,3.1,4,.4);put('box','#56c2d1',i*4.6,5,5.9,2.4,3,.3);
  put('box','#ffe7a3',i*4.6,5,6.13,.3,3,.15);put('box','#4d342c',i*7.1,5,0,.3,3.5,4);
  put('box','#87d5d8',i*7.3,5,0,.25,3,3.6)
 }
 for(let i=-2;i<=2;i++)put('box',i%2?'#ffefba':roof,i*1.18,7,6.8,1.18,.6,3)
}
function lighthouse(B,x,y,z,k){
 B.blocks.push([x,z,7*k+1]);
 const put=(form,s,u,v,w,a,b,d)=>B.part(form,s,x+u*k,y+v*k,z+w*k,a*k,b*k,d*k);
 for(let j=0;j<5;j++)put('cylinder',j%2?'#da3e2f':'#fff6cf',0,3+j*7,0,7-j*.6,7.1,7-j*.6);
 put('cylinder','#253847',0,35,0,7,2,7);put('cylinder','#ffe37a',0,39,0,4.2,7,4.2);
 for(let a=0;a<tau;a+=PI/4)put('cylinder','#283549',4*cos(a),39,4*sin(a),.28,7,.28);
 put('cone','#ae3026',0,46,0,6.7,7,6.7);put('cylinder','#614027',0,51,0,.23,8,.23);
 B.tri([x,y+55*k,z],[x+11*k,y+53*k,z],[x,y+50*k,z],'#f43822');
 for(let i=0;i<3;i++)put('box','#244055',0,3+i*14,6.9-i*1.18,2,4,1);
}
function monument(B,b,x,y,z,r){
 switch(b.type){
 case 'town':case 'palm':lighthouse(B,x,y,z,b.id===0?1.28:1);break;
 case 'canal':
  B.blocks.push([x,z,49]);
  for(let j=0;j<4;j++){
   const rad=48-j*10,Y=y+j*12;
   B.part('cylinder','#e6b572',x,Y+4,z,rad,13,rad);B.part('cylinder','#fff2cd',x,Y+10,z,rad+1,2,rad+1);B.part('cylinder','#33dbef',x,Y+11,z,rad,.6,rad);
   for(let a=0;a<tau;a+=PI/4)B.bar('#51cfee',[x+cos(a)*rad,Y+11,z+sin(a)*rad],[x+cos(a)*(rad+6),Y-2,z+sin(a)*(rad+6)],2.8)
  }
  for(let j=0;j<3;j++){
   const rad=48-j*10;
   for(let a=0;a<tau;a+=PI/16){
    const X=x+sin(a+.1)*rad,Z=z+cos(a+.1)*rad;
    B.part('cylinder','#d08a55',X,y+j*12+4,Z,1.15,10,1.15);
    B.part('ball','#ffeea3',X,y+j*12+10,Z,1.6,1.5,1.6)
   }
  }
  for(let a=PI/8;a<tau;a+=PI/4){
   const X=x+sin(a)*51,Z=z+cos(a)*51;
   B.part('cylinder','#ffdfad',X,y+5,Z,5,21,5);
   B.part('cylinder','#7a4b36',X,y+13,Z,5.2,2,5.2);
   B.part('cone','#208ca1',X,y+20,Z,6,10,6);
   B.part('ball','#ffcd49',X,y+25,Z,1,1,1)
  }
  lighthouse(B,x,y+47,z,.74);break;
 case 'volcano':{
  B.blocks.push([x,z,63]);
  B.part('cliff','#533344',x,y+5,z,59,71,61);
  B.part('cone','#613040',x,y+54,z,74,132,74);
  B.part('cliff','#432533',x,y+67,z,34,43,34);
  B.part('cylinder','#ff5d17',x,y+89,z,27,4,27);
  for(let i=0;i<8;i++){
   const a=i*PI/4,at=(r,h,b)=>[x+sin(a+b)*r,y+h,z+cos(a+b)*r];
   const flow=[at(25,90,0),at(34,61,.09),at(44,45,-.04),at(56,29,.13),at(75,-11,.03)];
   for(let j=0;j<4;j++)B.bar(j%2?'#ffe63d':'#ff6a1f',flow[j],flow[j+1],2.5);
   B.part('ball',i<4?'#665562':'#94858d',x+i*i*.95,y+99+10*i,z+sin(i)*8,12+i*2,14+i,12+i)
  }
  break
 }
 case 'pine':
  lighthouse(B,x,y,z,1.18);break;
 case 'snow':case 'ridge':{
  const ice=b.type==='snow';
  for(let i=0;i<6;i++){
   let X=x+(i?cos(i*2)*48:0),Z=z+(i?sin(i*2)*42:0),h=i?32+r()*61:117;
   B.blocks.push([X,Z,24]);
   B.part('cliff',ice?'#7694ae':'#954438',X,y+h*.42-12,Z,23,h+27,23,i);
   B.part('cliff',ice?'#e2ffff':'#dc7741',X,y+h*.92,Z,19,9,19,i);
   if(!i&&ice){house(B,X,y+h*.92+5,Z,1.2,r);lighthouse(B,X-11,y+h*.92+2,Z,1)}
  }break}
 case 'forest':
  B.blocks.push([x,z,11]);
  for(let i=0;i<9;i++){
   const a=i*tau/9;
   B.bar('#643425',[x,y+28,z],[x+cos(a)*30,y-7,z+sin(a)*30],4);
   B.bar('#844530',[x,y+48,z],[x+cos(a)*27,y+60,z+sin(a)*27],4);
   B.part('round',i%2?'#3a9a53':'#86bb38',x+cos(a)*30,y+65,z+sin(a)*30,29,20,27)
  }
  B.part('cliff','#78402c',x,y+26,z,10,62,10);B.part('round','#65ae37',x,y+87,z,36,21,34);break;
 default:
  for(let i=-2;i<=2;i++){
   const X=x+i*20,h=27-abs(i)*6;
   B.blocks.push([X,z,11]);
   B.part('box','#edb163',X,y+h/2,z,19,h,20);B.part('round','#109ba5',X,y+h,z,9,10,9);
   B.part('cone','#fac45a',X,y+h+10,z,1.6,9,1.6);
   B.part('box','#fff0bd',X,y+h-1,z,20,2,21);
   for(let j=-1;j<=1;j++){
    const Y=y+h*.37;
    B.part('box','#653535',X+j*5,Y,z+10.15,3,h*.55,.5);
    B.part('round','#653535',X+j*5,Y+h*.27,z+10.13,1.5,1.6,.4)
   }
   for(const side of [-1,1]){
    B.part('cylinder','#ffda86',X+side*9,y+h/2,z+10,1,h+3,1);
    B.part('cone','#119993',X+side*9,y+h+2,z+10,1.8,4,1.8)
   }
  }
 }
}
function island(b,detail){
 const r=rand(6931+b.id*37),B=new Batch(),isIce=b.type==='snow',dry=['desert','cactus'].includes(b.type),rock=['ridge','volcano'].includes(b.type);
 const beach=isIce?'#d1eff2':rock?'#bd6953':'#ffdf93';
 const slope=isIce?['#ebfcfe','#def3f9']:dry?['#f7b755','#f4ae50']:rock?['#a54e3c','#af5943']:['#89c548','#8ec947'];
 const size=detail?38:7;let prev;
 for(let i=0;i<=size;i++){
  const d=i/size,ring=b.points.map(([u,v])=>[u*d,elevation(b,u*d,v*d,d),v*d]);
  if(prev)for(let j=0;j<100;j++){
   const n=(j+1)%100,X=ring[j][0],Z=ring[j][2],road=b.type==='palm'||b.type==='town';
   const s=d>.86+.03*sin(j*.5)?beach:slope[r()>.45?1:0];
   B.tri(prev[j],ring[n],ring[j],s);B.tri(prev[n],ring[n],prev[j],s)
  }
  prev=ring
 }
 // Shallow reef, sand and white surf bands follow the actual shoreline.
 for(let j=0;j<100;j++){
  const n=(j+1)%100;
  function at(i,f,y){const [x,z]=b.points[i];return [x*f,y,z*f]}
  for(const [l,k,t] of [[1,1.018,'#ecffff'],[1.018,1.06,'#66e6d7'],[1.06,1.13,'#2dcac9']]){
   const u=at(j,l,.09),v=at(j,k,.09),a=at(n,l,.09),d=at(n,k,.09);
   B.tri(u,d,v,t);B.tri(u,a,d,t)
  }
 }
 const landMesh=B.finish(ground);landMesh.position.set(b.x,0,b.y);
 B.p=[];B.c=[];
 B.blocks=[];
 const mx=b.id===0?-26:0,mz=b.id===0?-73:0;
 if(!b.id&&detail){
  // The starting hamlet frames the footpath without blocking it.
  house(B,21,elevation(b,21,5),5,1.13,r,false);
  palm(B,-18,elevation(b,-18,28),28,1.28,r);
  palm(B,25,elevation(b,25,30),30,1.52,r);
  for(const side of [-1,1]){
   for(let j=0;j<7;j++){
    const z=22+j*5,x=sin(z*.04)*8+side*10,Y=elevation(b,x,z);
    B.part('box','#81482a',x,Y+1.1,z,.58,3.4,.58);
    if(j){
     const X=sin((z-5)*.04)*8+side*10,h=elevation(b,X,z-5);
     for(const v of [.8,2])B.bar('#ac6f3d',[x,Y+v,z],[X,h+v,z-5],.21)
    }
   }
  }
  for(let i=0;i<4;i++){
   const x=14+(i%2)*2.5,z=17+Math.floor(i/2)*2.4,Y=elevation(b,x,z);
   B.part('cylinder','#af6132',x,Y+1.25,z,1.12,2.6,1.12);
   for(const v of [.45,2.12])B.part('cylinder','#3f3c3c',x,Y+v,z,1.17,.22,1.17)
  }
  for(const x of [-11,19])B.bar('#6b4221',[x,elevation(b,x,14)-1,14],[x,26,14],.21);
  const cord=x=>[x,23+(x-4)*(x-4)/75,14];
  for(let i=0;i<15;i++){
   let x=i*2-11;B.bar('#5b3624',cord(x),cord(x+2),.06);
   B.tri(cord(x),cord(x+1.6),[x+.8,cord(x+.8)[1]-1.9,14.2],['#ed5332','#ffca39','#079fa4','#fff0bc'][i%4])
  }
 }
 monument(B,b,mx,elevation(b,mx,mz),mz,r);
 const count=min(310,Math.floor(b.w*b.h/410));
 for(let i=0;i<count;i++){
  const x=(r()-.5)*b.w*2,z=(r()-.5)*b.h*2,d=radius(b,x,z);
  if(d>.96||hypot(x-mx,z-mz)<(b.type==='canal'?56:19)||abs(x-sin(z*.04)*8)<13)continue;
  const y=elevation(b,x,z,d),k=.6+r()*.83;
  if(!b.id&&abs(x)<32&&z>-28&&z<110)continue;
  if(rock||d>.91){B.part('ball',rock?'#753a35':'#918678',x,y,z,k*4,k*(rock?12:3),5*k);continue}
  if(['town','canal','palm','desert'].includes(b.type)&&d<.74&&r()<(b.type==='town'?.46:.14)){
   if(detail)house(B,x,y,z,k,r,dry);else B.part('box','#fff2cc',x,y+6,z,13,14,12);continue
  }
  if(isIce||b.type==='pine'){
   B.part('cylinder','#743f2c',x,y+2,z,.85,8,.85);
   for(let n=0;n<3;n++)B.part('cone',isIce&&n?'#fffafa':'#197657',x,y+k*(7+n*4),z,k*(6-n),k*12,k*(6-n))
  }else if(b.type==='forest'){
   B.part('cliff','#713b20',x,y+8,z,2,20,2);B.part('ball','#268744',x,y+17,z,11,10,11);B.part('ball','#5faa3c',x,y+22,z,9,9,10)
  }else if(b.type==='cactus'){
   B.part('cylinder','#3f9950',x,y+6*k,z,2,14*k,2);B.part('ball','#78b335',x,y+14*k,z,3,3,3);B.part('ball','#ed5353',x,y+16*k,z,1.8,1.8,1.8)
  }else if(!dry||r()<.23){
   if(detail)palm(B,x,y,z,k,r);else B.part('ball','#4d9636',x,y+10,z,7,9,7)
  }
 }
 if(detail&&rock){
  for(let i=0;i<110;i++){
   const x=(r()-.5)*2*b.w,z=(r()-.5)*2*b.h,d=radius(b,x,z);
   if(d>.93)continue;
   const y=elevation(b,x,z),k=r()*2+1;
   B.part('ball','#452a37',x,y,z,k*2,k*.8,k);
   if(b.type==='volcano'&&i%3===0)B.part('cone','#ff7b21',x,y+k,z,k*.47,k*3,k*.6)
  }
 }
 if(detail&&!rock&&!dry&&!isIce){
  for(let i=0;i<2100;i++){
   const x=(r()-.5)*2*b.w,z=(r()-.5)*2*b.h,d=radius(b,x,z);
   if(d>.82||abs(x-sin(z*.04)*8)<7)continue;
   const y=elevation(b,x,z,d)-.14,h=.5+r()*1.2;
   for(let j=-1;j<2;j++)B.tri([x-.45,y,z],[x+.45,y,z+.3],[x+j*.9,y+h,z+j*.25],j===0?'#76b22c':'#549c32');
   if(i%6===0)B.part('ball',i%3||i%12?'#fff3a2':'#ff7951',x,y+h,z,.6,.38,.54)
  }
 }
 const mesh=B.finish(scenery);landMesh.add(mesh);landMesh.userData.blocks=B.blocks;return landMesh
}
function character(){
 const group=new T.Group(),legs=[],arms=[];
 const torso=new Batch();
 torso.part('round','#172235',0,5.35,0,1.12,1.13,1.07);
 torso.part('cliff','#112236',0,3.36,0,.66,2.32,.57);
 torso.part('cylinder','#df3624',0,4.34,0,.82,.49,.85);
 torso.tri([-.5,4.4,0],[-2.65,3.88,1],[-1.5,3.43,.65],'#ec3926');
 torso.part('cylinder','#ffc453',0,2.85,0,.73,.32,.66);
 torso.part('cylinder','#1c2740',0,6.03,0,1.65,.29,1.59);
 torso.part('cliff','#25223b',0,6.45,0,1.09,1,1);
 torso.part('cylinder','#ce4027',0,6.25,0,1.1,.32,1.05);
 for(const s of [-1,1]){
  torso.part('ball','#fff2c3',s*.39,5.32,.98,.16,.24,.13);
  const l=new Batch();l.bar('#101929',[0,0,0],[s*.16,-2.1,0],.245);l.part('ball','#592f1d',s*.16,-2,0.18,.45,.36,.64);
  const leg=l.finish();leg.position.set(s*.34,2.26,0);legs.push(leg);group.add(leg);
  const a=new Batch();a.bar('#151d30',[0,0,0],[s*.52,-1.75,0],.22);a.part('ball','#653620',s*.52,-1.8,0,.36,.4,.39);
  const arm=a.finish();arm.position.set(.53*s,4.05,0);arms.push(arm);group.add(arm)
 }
 group.add(torso.finish());
 return {group,legs,arms}
}
function ship(){
 const B=new Batch();
 for(let i=0;i<6;i++){
  B.part('cylinder',i===5?'#ffd56a':i%2?'#773723':'#9c532a',0,.32*i,0,2.2+i*.28,.38,6.5+i*.45)
 }
 B.part('cylinder','#63361d',0,8,0,.29,15,.29);B.bar('#7f4124',[-5,13,0],[5,13,0],.22);
 for(let i=0;i<10;i++){
  const y=4+.9*i,a=sin(i*PI/10)*2.5,k=sin((i+1)*PI/10)*2.5;
  const col=i===2||i===8?'#c53022':'#ffefd4';
  B.tri([-4.6,y,a],[4.6,y,a],[-4.6,y+.9,k],col);B.tri([-4.6,y+.9,k],[4.6,y,a],[4.6,y+.9,k],col)
 }
 for(let s of [-1,1])B.bar('#4d3525',[s*4.8,13,0],[s*3,1.65,-4],.09);
 B.tri([0,15,0],[0,17,0],[-6,16,0],'#e53726');B.part('cylinder','#5e3821',0,16,0,.16,2.4,.16);
 return B.finish()
}
const vertexShader=`
varying vec3 world;
void main(){vec4 pos=modelMatrix*vec4(position,1.);world=pos.xyz;gl_Position=projectionMatrix*viewMatrix*pos;}`;
const skyShader=`
varying vec3 world;
void main(){
 vec3 rd=normalize(world-cameraPosition);
 float sun=max(dot(rd,normalize(vec3(.6,.38,-.78))),0.);
 vec3 col=mix(vec3(.87,.96,.98),vec3(.18,.69,.96),smoothstep(-.04,.29,rd.y));
 col=mix(col,vec3(.04,.33,.75),smoothstep(.2,.83,rd.y));
 col+=vec3(1.,.7,.34)*(.28*pow(sun,12.)+.47*pow(sun,160.)+smoothstep(.997,.999,sun));
 gl_FragColor=vec4(col,1.);
}`;
const oceanShader=`
uniform float t;
varying vec3 world;
void main(){
 vec2 p=world.xz;
 float dist=length(world-cameraPosition);
 float v=sin(p.x*.27+sin(p.y*.37+t)*2.+t)+sin(p.y*1.6+.35*p.x+t*1.3)+sin(p.y*.72+p.x*.31-t);
 float rim=pow(1.-max(0.,normalize(cameraPosition-world).y),4.);
 float band=sin(.025*p.x+sin(.023*p.y)+t*.35)+sin(.052*p.y+t*.22);
 vec3 col=mix(vec3(.01,.53,.72),vec3(.05,.78,.82),.44+band*.17+v*.035);
 col=mix(col,vec3(.25,.57,.78),rim*.65);
 float glare=max(0.,dot(normalize(world-cameraPosition),normalize(vec3(.6,-.15,-.78))));
 col+=vec3(.8,.97,.98)*smoothstep(2.5-pow(glare,12.)*.88,2.88,v)*(1.-smoothstep(75.,290.,dist));
 col=mix(col,vec3(.81,.93,.97),smoothstep(280.,1370.,dist));
 gl_FragColor=vec4(col,1.);
}`;
window.makeVista=function(canvas){
 const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'});
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(61,1,.28,2600);
 scene.fog=new T.FogExp2(0xcde9f4,.00185);
 const light=new T.DirectionalLight(0xffeed0,2.05);light.castShadow=true;
 light.shadow.mapSize.set(1024,1024);
 Object.assign(light.shadow.camera,{left:-94,right:94,top:94,bottom:-94,near:1,far:520});
 light.shadow.normalBias=.14;light.shadow.bias=-.00025;
 scene.add(light,light.target,new T.HemisphereLight(0xfffdff,0x9bb9ca,1.85));
 const sky=new T.Mesh(new T.SphereGeometry(2150,42,24),new T.ShaderMaterial({side:T.BackSide,vertexShader,fragmentShader:skyShader,depthWrite:false}));
 const sea=new T.Mesh(new T.PlaneGeometry(4500,4500),new T.ShaderMaterial({vertexShader,fragmentShader:oceanShader,uniforms:{t:{value:0}}}));
 sea.rotation.x=-PI/2;scene.add(sky,sea);
 const clouds=new Batch(),r=rand(905);
 for(let i=0;i<28;i++){
  let a=i*2.4,d=1010+r()*610,x=cos(a)*d,z=sin(a)*d,y=85+r()*370;
  for(let j=0;j<7;j++)clouds.part('round','#fff9e4',x+(r()-.5)*268,y+r()*42,z+(r()-.5)*148,50+r()*83,22+r()*58,50+r()*40)
 }
 const cloud=clouds.finish(new T.MeshLambertMaterial({color:0xd6eeff,emissive:0x899ebb,fog:false,flatShading:true}));scene.add(cloud);
 // Streaming foam behind the moving hull.
 const wakeGeo=new T.BufferGeometry(),foam=[];
 for(let i=0;i<120;i++)foam.push((r()<.5?1:-1)*(1+r()*2),r(),r());
 wakeGeo.setAttribute('position',new T.Float32BufferAttribute(foam,3));
 const wake=new T.Points(wakeGeo,new T.PointsMaterial({size:.56,color:0xebffff,transparent:true,opacity:.82}));
 wake.frustumCulled=false;scene.add(wake);
 const hero=character(),boat=ship();scene.add(hero.group,boat);
 // Distant, non-landable sky gardens catch the light above the cloud bank.
 const gardens=new Batch();
 for(let i=0;i<4;i++){
  const a=i*1.53+.32,X=sin(a)*781,Z=cos(a)*781,Y=125+i*20;
  gardens.part('ball','#776355',X,Y,Z,58,32,49);
  gardens.part('cylinder','#88bd4a',X,Y+20,Z,44,7,44);
  for(let j=0;j<7;j++){
   gardens.part('round','#fffdfa',X+cos(j)*31,Y-9,Z+sin(j)*31,26,12,24);
   gardens.part('cone','#317b4c',X+cos(j)*26,Y+33,Z+sin(j)*26,8,26,8)
  }
  gardens.part('cylinder','#ffdf9d',X,Y+38,Z,10,31,10);
  gardens.part('cone','#198287',X,Y+66,Z,13,29,13)
 }
 const garden=gardens.finish();scene.add(garden);
 const flock=[];
 for(let i=0;i<9;i++){
  const gull=new T.Group();
  for(let s of [-1,1]){
   const wing=new Batch();wing.tri([0,0,0],[s*2,.5,0],[0,0,1.1],'#fffefa');wing.tri([s*2,.5,0],[s*3.4,.22,.6],[0,0,1.1],'#fffbec');gull.add(wing.finish())
  }
  flock.push(gull);scene.add(gull)
 }
 const nearby=new Map();
 let lx=-1e6,lz=0;
 function stream(x,z){
  if(hypot(lx-x,lz-z)<23)return;
  lx=x;lz=z;
  for(const b of worlds){
   const range=hypot(b.x-x,b.y-z)-max(b.w,b.h);
   const old=nearby.get(b),full=range<(old?.full?215:150);
   if(old&&(range>1220||old.full!==full)){scene.remove(old.mesh);old.mesh.traverse(m=>m.geometry.dispose());nearby.delete(b)}
   if(range<1190&&!nearby.has(b)){
    const mesh=island(b,full);mesh.traverse(m=>m.castShadow=m.receiveShadow=full);scene.add(mesh);nearby.set(b,{mesh,full})
   }
  }
 }
 let lastAngle=PI,ratio=1,prev=0,frameCount=0,interval=0;
 function resize(){
  ratio=Math.min(devicePixelRatio||1,1.55,sqrt(1850000/(innerWidth*innerHeight)));
  renderer.setPixelRatio(ratio);renderer.setSize(innerWidth,innerHeight,false);
  cam.aspect=innerWidth/innerHeight;cam.fov=cam.aspect<.8?74:60;cam.updateProjectionMatrix()
 }
 resize();addEventListener('resize',resize);
 function render(time,land,yaw,pitch,eyes){
  const x=player.x,z=player.y,t=time/1000,y=land?elevation(land,x-land.x,z-land.y):0;
  stream(x,z);sea.position.set(x,0,z);sky.position.set(x,0,z);cloud.position.set(x,0,z);cloud.rotation.y=t*.002;garden.position.set(x,sin(t*.3)*2,z);
  sea.material.uniforms.t.value=t;
  light.position.set(x-102,y+210,z+90);light.target.position.set(x,y,z);
  for(let i=0;i<flock.length;i++){
   const g=flock[i],a=t*.11+i*.74;
   g.position.set(x+sin(a)*(90+12*i),38+y+sin(i*5)*12,z+cos(a)*131);
   g.rotation.y=a;g.children[0].rotation.z=sin(t*4+i)*.4;g.children[1].rotation.z=-g.children[0].rotation.z
  }
  if(walking)lastAngle=PI/2-dir;
  hero.group.visible=!!land&&!eyes;boat.visible=!land&&!eyes;
  hero.group.position.set(x,y+(walking?.19*abs(sin(gait)):0),z);hero.group.rotation.y=lastAngle;
  for(let j=0;j<2;j++){const f=walking?sin(gait+j*PI):0;hero.legs[j].rotation.x=f*.69;hero.arms[j].rotation.x=-f*.52}
  boat.position.set(x,.16+sin(t*2)*.16,z);boat.rotation.set(.03*sin(t),lastAngle,.055*sin(1.5*t),'YXZ');
  const dist=(land?23:39)/zoom,dy=land?5.5:9;
  wake.visible=walking&&!land;
  if(wake.visible){
   wake.position.set(x,0,z);wake.rotation.y=lastAngle;
   const p=wakeGeo.attributes.position;
   for(let i=0;i<120;i++){
    const f=(foam[i*3+2]+t*1.3)%1;
    p.setXYZ(i,foam[i*3]*(1+f*1.9),.15+foam[i*3+1]*(1-f),-3-23*f)
   }
   p.needsUpdate=true
  }
  if(eyes){
   cam.position.set(x,y+dy,z);cam.lookAt(x+sin(yaw),y+dy+Math.tan(.28-pitch),z-cos(yaw))
  }else{
   const cx=x-sin(yaw)*dist*cos(pitch),cz=z+cos(yaw)*dist*cos(pitch);
   const floor=islandAt(cx,cz);
   cam.position.set(cx,max(y+dy+sin(pitch)*dist,2+(floor?elevation(floor,cx-floor.x,cz-floor.y):0)),cz);
   cam.lookAt(x,y+dy+dist*.173,z)
  }
  focus.value.set(x,y+3,z);renderer.render(scene,cam);
  const dt=time-prev;prev=time;
  if(dt>0&&dt<2000){interval+=dt;if(++frameCount===25){
   if(interval/25>32&&ratio>.77){ratio*=.83;renderer.setPixelRatio(ratio)}
   interval=frameCount=0
  }}
 }
 render.blocked=(x,z)=>{
  const b=islandAt(x,z),entry=nearby.get(b);
  if(!entry)return false;
  return entry.mesh.userData.blocks.some(([u,v,r])=>{
   const X=b.x+u,Z=b.y+v;
   // Old saves can start inside a new landmark. Always permit moving out.
   const d=(x-X)**2+(z-Z)**2;
   return d<r*r&&d<(player.x-X)**2+(player.y-Z)**2
  })
 };
 return render
}
