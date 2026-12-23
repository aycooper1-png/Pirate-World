import {Group,Float32BufferAttribute} from 'three';
import {colors} from './heritage.js';
import {realm} from './realms.js';
const {cos,sin,PI,hypot}=Math;
const timber='#67412e',cream='#fff0bd',brass='#efb64d',ink='#292336';
const fruit=['#f04b31','#ffba25','#92bf43','#9e5585'];
const cloth=['#b83443','#277995','#208572','#eb8b2c','#6c4c96'];
function quad(B,a,b,c,d,paint){
 B.tri(a,b,c,paint);B.tri(a,c,d,paint)
}
// Shop fronts stay outside the central avenue and the cross street.
export function market(B,b,x,z,at,camp){
 const [,wood,tile,accent]=colors(b),zone=realm(b,x,z);
 const bulb=zone.glow.clone().multiplyScalar(1.55);
 for(const side of [-1,1])for(const end of [-1,1]){
  const X=x+side*10.7,Z=z+end*13.6,Y=at(X,Z);
  if(roadDistance(b,X,Z)<6||coastDistance(b,X,Z)<18)continue;
  const pt=(u,y,v)=>[X+side*u,Y+y,Z+v];
  const part=(type,c,u,h,v,...size)=>B.part(type,c,...pt(u,h,v),...size);
  const box=(c,...p)=>part('box',c,...p);
  const seed=(b.id+3*side+end+8)%5;
  const dye=side===end?accent:cloth[seed];
  if(camp&&side!==end){
   for(const i of [-1,1]){
    part('cliff',wood,0,1,i*1.34,1,2.5,1);
    for(const h of [.35,1.73])part('cylinder',ink,0,h,i*1.34,1.02,.19,1.02)
   }
   B.blocks.push([X,Z,2.45]);continue
  }
  for(const j of [-1,1]){
   B.bar(wood,pt(-2,0,j*3.6),pt(-2,5.8,j*3.6),.15);
   B.bar(wood,pt(2,0,j*3.6),pt(2,7.3,j*3.6),.17);
   B.bar(timber,pt(-2,5.8,j*3.6),pt(2,7.3,j*3.6),.15)
  }
  for(let i=0;i<8;i++){
   const a=i-4,c=i%2?cream:dye;
   quad(B,pt(-2.4,5.7,a),pt(2.45,7.51,a),pt(2.45,7.51,a+1),pt(-2.4,5.7,a+1),c);
   B.tri(pt(-2.4,5.7,a),pt(-2.4,5.7,a+1),pt(-2.4,5,a+.5),c)
  }
  box(wood,-.9,.92,0,2.3,2,7);
  for(const h of [.32,1.91])box(brass,-2.11,h,0,.15,.12,7.1);
  for(let j=-1;j<=1;j++){
   box('#b07642',-1,2.1,j*2.23,2,.42,2.11);
   const goods=fruit[(seed+j+1)%4];
   for(let i=0;i<5;i++)part('ball',goods,-1+.49*cos(i*1.57),i===4?2.99:2.53,j*2.23+.5*sin(i*1.57),.41,.39,.4)
  }
  part('ball',bulb,-2.15,4.68,3.61,.52,.77,.52);
  part('roof',tile,-2.15,5.36,3.61,.77,.64,.77);
  B.blocks.push([X,Z,3.97])
 }
 // Street gardens and paired lanterns at the ends of the display rows.
 for(const s of [-1,1])for(const d of [-1,1]){
  const X=x+s*11.5,Z=z+d*47,Y=at(X,Z);
  if(roadDistance(b,X,Z)<7||coastDistance(b,X,Z)<15)continue;
  B.part('cliff',wood,X,Y+1,Z,1.8,2.4,1.8);
  B.part('cylinder',brass,X,Y+2,Z,1.61,.15,1.61);
  if(!camp){
   B.bar(wood,[X,Y+1,Z],[X,Y+9,Z],.21);
   B.part('round',bulb,X,Y+9,Z,.81,1.3,.81);
   B.part('roof',tile,X,Y+10.4,Z,1.41,1,1.41)
  }
  for(let i=0;i<9;i++){
   const a=i*2.4,u=X+cos(a)*1.38,v=Z+sin(a)*1.38;
   B.part('ball',b.cold?'#84a9a9':'#477333',u,Y+2.4,v,.89,.78,.89);
   B.part('ball',i%2?cream:fruit[b.id%4],u,Y+3.15,v,.47,.5,.46)
  }
  B.blocks.push([X,Z,2.06])
 }
}

// The fishing fleet is scenery. Test the whole berth against the coastline.
export function berth(B,b,s,dir){
 const X=s.x+dir*14,Z=s.shore+s.sign*(dir===1?49:25);
 for(const u of [-5,0,5])for(const v of [-11,0,11])
  if(coastDistance(b,X+u,Z+v)>-4)return false;
 const paint=cloth[(b.id+dir+1)%5],p=(x,y,z)=>[x+X,y,z+Z];
 const ribs=[[-10,.1,3.5],[-6,3.1,2.4],[2,3.65,2],[7,2.9,2.7],[9,.09,3.35]];
 for(let i=1;i<ribs.length;i++){
  const rib=(n,side,f)=>{const [z,w,y]=ribs[n];return p(w*side*(.73+.27*f),-1.3+f*(y+1.3),z)};
  for(const side of [-1,1]){
   for(let j=0;j<4;j++)quad(B,rib(i,side,j/4),rib(i-1,side,j/4),rib(i-1,side,(j+1)/4),rib(i,side,(j+1)/4),[timber,paint,cream,paint][j]);
   B.bar(brass,rib(i,side,1),rib(i-1,side,1),.14)
  }
  quad(B,rib(i,1,1),rib(i,-1,1),rib(i-1,-1,1),rib(i-1,1,1),'#bf8749')
 }
 B.bar(timber,p(0,1,0),p(0,19,0),.26);
 B.bar(timber,p(0,4,-8),p(0,4,7),.17);
 for(const side of [-1,1]){
  B.bar(ink,p(0,17,0),p(0,3.3,side*9),.069);
  for(let j=0;j<6;j++){
   const edge=(i,f)=>p(dir*sin(i*PI/6)*1.14,4+i*2.08,side*(.3+f*(6-i)));
   quad(B,edge(j,0),edge(j,1),edge(j+1,1),edge(j+1,0),j===3||side<0&&j===1?paint:cream)
  }
  B.bar(timber,p(0,2.8,side*7),p(-dir*7.2,2.5,side*8),.085)
 }
 B.tri(p(0,19,0),p(0,17,0),p(dir*3.9,18.2,1.8),paint);
 return true
}

// Population, skin palette and local architecture are independent.
const populations={
 plume:[10,39,73,112],grove:[15,46,47,92],gem:[32,78,79,114,115],moss:[76,77,93,94,96],
 centaur:[8,28,31,51,108,111],reef:[5,20,68,69,70,71,97,102,103,116,118],
 giant:[26,40,60,90],dwarf:[33,37,42,43,55,63,101],
 broad:[6,14,35,56,75,95],slender:[2,23,48,53,74,110],
 stride:[9,21,34,65,72,113],reach:[4,17,29,49,64,91,105]
};
const names={plume:'Cloudwings',grove:'Boughkin',gem:'Prismfolk',moss:'Caplings',centaur:'Centaurs',reef:'Reef folk',giant:'Giants',dwarf:'Dwarves',broad:'Broadfolk',slender:'Willowfolk',stride:'Longstriders',reach:'Longreach folk'};
export function population(b){
 return Object.keys(populations).find(k=>populations[k].includes(b.id))||'human'
}
export function peopleName(b){return names[population(b)]||''}
const palettes=[
 ['#b56f48','#78452e','#f4bc85','#d69060','#62342a','#ffdbb5'],
 ['#462325','#6c3d30','#8e513d','#552c21','#744133','#43211b'],
 ['#ffe1c4','#fad2b8','#f0bba1','#ffe1ce','#efc3a7','#efb494'],
 ['#9993ff','#bd9ae7','#8371cf','#ffadc8','#aa93d3','#c3baff'],
 ['#6dd9be','#53b3ce','#238d99','#aba4e9','#6cd3e8','#459aab']
];
function resident(Batch,i,b,kind){
 const group=new Group(),B=new Batch();
 const horse=kind==='centaur',fish=kind==='reef',small=kind==='dwarf',big=kind==='giant';
 const palette=fish?4:[32,45,73,79,96,99,114].includes(b.id)?3:
  [3,18,24,30,36,47,67,78,106].includes(b.id)?2:[1,10,15,22,38,50,54,66,94,98,117].includes(b.id)?1:0;
 const skin=palettes[palette][(i+b.id)%6],hair=['#543325','#232339','#853d30','#dfb770'][i%4];
 const coat=cloth[(i+b.id)%5],hoof=['#713321','#b36b32','#e4c5a7'][i%3];
 const girth=kind==='broad'?1.62:kind==='slender'?.68:small?1.25:1;
 const legs=kind==='stride'?4.9:small?1.29:horse?2.65:1.8;
 const shift=legs-1.8+(horse?.65:0),arm=kind==='reach'?2.98:1.4;
 const put=(form,c,x,y,z,...dims)=>B.part(form,c,x,y+shift,z,...dims);
 put('cliff',coat,0,2.71,0,.93*girth,2.37,.72*girth);
 if(kind==='broad')put('round',coat,0,2.81,0,1.59,1.23,1.34);
 put('cylinder',timber,0,2.32,0,.98*girth,.28,.81*girth);
 put('ball',brass,0,2.32,.84*girth,.24,.19,.1);
 put('round',skin,0,4.57,0,.91,.97,.88);
 put('ball',fish?'#126c79':hair,0,5.12,-.15,1.08,.72,1.03);
 put('cylinder',cream,0,3.87,0,.83,.25,.75);
 for(const s of [-1,1]){
  put('ball',ink,s*.31,4.56,.8,.092,.16,.086);
  put('ball',cream,s*.29,4.61,.872,.042,.054,.032);
  if(fish){
   for(let j=0;j<3;j++){
    const h=4.23+shift+j*.26;
    B.tri([s*.69,h,.17],[s*1.64,h+.29+j*.21,-.36],[s*.71,h+.39,0],'#ff945b');
    put('ball',cream,s*.57,4.36+j*.12,.64,.057,.042,.047)
   }
   put('ball',brass,s*.84,4.09,0,.13,.23,.13);
   B.tri([0,2+shift,-2.1],[s*1.05,2.4+shift,-3.18],[0,2.06+shift,-2.93],skin)
  }
  if(big||small||horse)put('ball',brass,s*.89,3.55,0,.42,.29,.51)
 }
 if(kind==='plume'){
  for(const s of [-1,1])for(let j=0;j<5;j++){
   const x=s*(1.4+j*.35),y=4.6-j*.44;
   B.bar(j%2?cream:'#8acce9',[s*.44,3.21,-.63],[x,y,-1.73],.26);
   B.tri([s*.44,3.21,-.63],[x,y,-1.73],[x+s*.23,y+.79,-1.98],cream)
  }
  put('cylinder',brass,0,5.16,0,1.08,.18,1.09)
 }else if(kind==='grove'){
  for(const s of [-1,1]){
   B.bar(timber,[s*.49,5,0],[s*.91,6.92,-.14],.14);
   B.bar(timber,[s*.75,6.09,0],[s*1.54,6.45,0],.11);
   for(const [x,y] of [[.91,6.92],[1.54,6.45],[.48,5.93]])put('round',b.cold?cream:'#80bf53',s*x,y,0,.43,.34,.41);
   put('ball','#fec451',s*1.43,6.11,.21,.2,.23,.21)
  }
 }else if(kind==='gem'){
  for(let j=-2;j<=2;j++)put('cone',j%2?'#55f1ed':'#c38bff',j*.38,5.86-.17*Math.abs(j),0,.34,2.1-.3*Math.abs(j),.34);
  for(const s of [-1,1])put('cliff','#6386b6',s*.91,3.61,0,.52,.66,.65)
 }else if(kind==='moss'){
  put('round',cream,0,5.38,0,1.77,.31,1.61);
  put('round',b.id%2?'#d34d60':'#5863c6',0,5.69,0,1.71,.89,1.55);
  for(let j=0;j<8;j++)put('ball',cream,1.37*sin(j*.785),6.16,1.22*cos(j*.785),.24,.17,.24)
 }else if(fish){
  put('cone','#ed6345',0,5.65,0,.43,1.37,.65);
  put('ball',skin,0,2.16,-1.38,.49,.51,1.37)
 }else if(big||small){
  put('ball',hair,0,4.08,.68,.78,.75,.41);
  put('ball',skin,0,4.38,.91,.29,.22,.22);
  put('cliff',small?'#344e6c':'#743957',0,5.39,0,1.08,.66,1.01);
  put('cylinder',brass,0,5.17,0,1.12,.15,1.08);
  if(big)for(const s of [-1,1])put('cone',cream,s*.85,5.83,0,.24,1.26,.24);
  else put('ball','#ffdd59',0,5.49,1,.28,.27,.16)
 }else if(i%2){
  put('cylinder','#d49c4e',0,5.26,0,1.53,.16,1.53);
  put('cone','#fabf63',0,5.75,0,1.18,1,1.18)
 }
 if(horse){
  B.part('round',hoof,0,2.78,-1.46,1.06,1.08,2.43);
  B.part('ball',hoof,0,2.79,-3,1.04,1.14,1.2);
  B.part('cliff',coat,0,3.25,-1.58,1.16,1,1.18);
  B.part('cylinder',brass,0,3.49,-1.58,1.17,.12,1.18);
  B.bar(hair,[0,3.06,-3.66],[0,1.23,-4.78],.38)
 }
 // One mesh, with a signed phase and a local pivot for each limb.
 const parts=Array(B.p.length).fill(0);
 function mark(sign,y,z){while(parts.length<B.p.length)parts.push(sign,y,z)}
 for(const s of [-1,1]){
  for(const z of horse?[0,-3]:[0]){
   const x=s*(horse?.64:.4*girth),c=horse?hoof:ink;
   B.bar(c,[x,legs,z],[x,.31,z],.28);
   B.part('ball',horse?ink:timber,x,.24,z+.1,.36,.28,.52);
   if(horse)B.part('ball',cream,x,.68,z,.3,.32,.32);
   mark(z?-s:s,legs,z)
  }
  const x=-s*girth,y=3.57+shift;
  B.bar(coat,[x*.74,y,0],[x*1.13,y-arm*.72,0],.34);
  B.bar(skin,[x*1.13,y-arm*.72,0],[x*1.15,y-arm,.2],.235);
  B.part('ball',skin,x*1.15,y-arm,.2,.32,.34,.32);
  mark(s,y,0)
 }
 const mesh=B.finish(),mat=mesh.material.clone(),angle={value:0};
 mesh.geometry.setAttribute('hinge',new Float32BufferAttribute(parts,3));
 mat.onBeforeCompile=shader=>{
  shader.uniforms.stride=angle;
  shader.vertexShader='attribute vec3 hinge; uniform float stride;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   float a=hinge.x*stride;
   transformed.yz=mat2(cos(a),sin(a),-sin(a),cos(a))*(position.yz-hinge.yz)+hinge.yz;
  `)
 };
 mesh.material=mat;mesh.castShadow=false;group.add(mesh);group.userData.stride=angle;
 group.scale.setScalar((.88+.048*(i%4))*(big?2.13:small?.69:horse?1.18:1));return group
}
export function crowdSize(b,s){
 const open=['ger','arctic','shelter','ranch','longhouse','hale'].includes(b.culture);
 const urban=['loft','roma','white','babel','han','salon','stone','edo','paraty','chola','sumer','swahili'].includes(b.culture);
 const base=s.kind==='ward'?s.n+1:s.kind==='farm'?4:s.kind==='capital'?18:
   5+Math.min(7,Math.round(Math.sqrt(b.w*b.h)/670))+(s.kind==='port'?2:0);
 return Math.max(3,Math.round(base*(open?.65:urban?1.19:1)*(population(b)==='giant'?.5:1)))
}
export function streetLife(scene,Batch,at){
 let people=[],home,wide;
 return (t,b,X,Z)=>{
  const s=b?.districts.find(o=>['town','port','capital','farm','ward'].includes(o.kind)&&hypot(X-b.x-o.x,Z-b.y-o.z)<(o.kind==='capital'?255:174));
  if(s&&home!==b){
   for(const g of people){
    scene.remove(g);g.children[0].geometry.dispose();g.children[0].material.dispose()
   }
   home=b;wide=population(b)==='giant';people=[]
  }
  const count=s?crowdSize(b,s):0;
  while(people.length<count){
   const g=resident(Batch,people.length,b,population(b));
   people.push(g);scene.add(g)
  }
  for(const [i,g] of people.entries()){
   g.visible=i<count;
   if(!g.visible)continue;
   const ward=s.kind==='ward',farm=s.kind==='farm',cap=s.kind==='capital';
   const L=ward?s.end/2-3:farm?44:cap?94:i<6?45:s.kind==='port'?54:62;
   const a=t*4.1/L+i*2.4+1.02,u=(wide?3:4)*cos(a),v=L*sin(a);
   const cross=cap?i%3!==0:!farm&&!ward&&i%2;
   let x=s.x+(cross?v:u),z=s.z+(cross?u:v);
   if(ward)[x,z]=s.point(L+6+v,u);
   if(cap){if(cross)z+=i%3===1?-24:104;else z+=43}
   if(farm)z+=21;
   const stride=sin(5.2*t/g.scale.x+i)*(.11+.37*Math.abs(cos(a)));
   g.position.set(b.x+x,at(b,x,z)+.14,b.y+z);
   g.rotation.y=cross?Math.atan2(L*cos(a),-4*sin(a)):Math.atan2(-4*sin(a),L*cos(a))+(ward?Math.atan2(s.dx,s.dz):0);
   g.children[0].position.y=.075*Math.abs(stride);
   g.userData.stride.value=stride;
   g.scale.y=g.scale.x*(1+.012*cos(4*t+i))
  }
 }
}
