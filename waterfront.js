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
 const X=dir*14,Z=s.shore+s.sign*(dir===1?49:25);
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

function resident(Batch,i){
 const group=new Group(),B=new Batch();
 const coat=cloth[i%5],skin=['#b56f48','#87492c','#f4bc85','#d69060'][i%4],hair=['#543325','#232339','#853d30'][i%3];
 B.part('cliff',coat,0,2.71,0,.9,2.37,.65);
 B.part('cylinder',timber,0,2.45,0,.86,.28,.71);
 B.part('ball',brass,0,2.46,.72,.24,.19,.1);
 B.part('round',skin,0,4.57,0,.91,.97,.88);
 B.part('ball',hair,0,5.12,-.15,1.08,.72,1.03);
 B.part('cylinder',cream,0,3.87,0,.83,.25,.75);
 if(i%2){
  B.part('cylinder','#d49c4e',0,5.26,0,1.53,.16,1.53);
  B.part('cone','#fabf63',0,5.75,0,1.18,1,1.18)
 }
 for(const s of [-1,1])B.part('ball',ink,s*.31,4.56,.8,.092,.16,.086);
 // Each resident uses one mesh. The four limbs rotate at fixed joints
 // in the shader so that a crowd does not need separate arm and leg draws.
 const parts=Array(B.p.length/3).fill(0);
 for(const s of [-1,1]){
  B.bar(ink,[s*.36,1.8,0],[s*.36,.29,0],.29);
  B.part('ball',timber,s*.36,.24,.11,.36,.3,.52);
  while(parts.length<B.p.length/3)parts.push(s);
  B.bar(coat,[-s*.72,3.57,0],[-s*1.07,2.3,0],.34);
  B.part('ball',skin,-s*1.07,2.1,0,.3,.35,.32);
  while(parts.length<B.p.length/3)parts.push(2*s)
 }
 const mesh=B.finish(),mat=mesh.material.clone(),angle={value:0};
 mesh.geometry.setAttribute('hinge',new Float32BufferAttribute(parts,1));
 mat.onBeforeCompile=shader=>{
  shader.uniforms.stride=angle;
  shader.vertexShader='attribute float hinge; uniform float stride;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   float a=sign(hinge)*stride;
   float joint=abs(hinge)>1.5?3.57:1.8;
   transformed.yz=mat2(cos(a),sin(a),-sin(a),cos(a))*vec2(position.y-joint,position.z)+vec2(joint,0.);
  `)
 };
 mesh.material=mat;mesh.castShadow=false;group.add(mesh);group.userData.stride=angle;
 group.scale.setScalar(.85+.055*(i%4));return group
}
export function streetLife(scene,Batch,at){
 const people=Array.from({length:6},(_,i)=>resident(Batch,i));
 for(const g of people)scene.add(g);
 return (t,b,X,Z)=>{
  const s=b?.sites.find(o=>['town','port','capital'].includes(o.kind)&&hypot(X-b.x-o.x,Z-b.y-o.z)<174);
  const quiet=s&&['ger','arctic','shelter','ranch','longhouse'].includes(b.culture);
  for(const [i,g] of people.entries()){
   g.visible=!!s&&i<(quiet?3:6);
   if(!g.visible)continue;
   const L=s.kind==='capital'?62:45,a=t*4.1/L+i*2.4;
   const u=3.9*cos(a),v=L*sin(a);
   const cross=i%2&&s.kind!=='capital';
   const x=s.x+(cross?v:u),z=s.z+(cross?u:v);
   const stride=sin(5.2*t+i)*(.11+.37*Math.abs(cos(a)));
   g.position.set(b.x+x,at(b,x,z)+.14,b.y+z);
   g.rotation.y=cross?Math.atan2(L*cos(a),-3.9*sin(a)):Math.atan2(-3.9*sin(a),L*cos(a));
   g.children[0].position.y=.075*Math.abs(stride);
   g.userData.stride.value=stride;
   g.scale.y=g.scale.x*(1+.012*cos(4*t+i));
  }
 }
}
