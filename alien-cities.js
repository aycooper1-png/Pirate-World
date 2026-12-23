// Coastal adaptations of the homes and surface structures in the Game-Trial
// alien atlas. All parts go into the existing district batch and share its LOD.
import {Color} from 'three';
const {PI,sin,cos,floor,abs}=Math,tau=PI*2;
const materials={
 velshari:'f3cd83 583561 244baf d68a37 61f7ff',
 lumen:'ffe3af a75073 fb9993 ffbe56 fff7c0',
 stone:'715661 302d43 464055 d98546 6ce4ff',
 myco:'b782bf 513855 643c99 e891c7 f2adff',
 thal:'276388 172c49 1070cf e85260 60f7fc',
 skaari:'7e849d 342e43 35476a c32637 ffc860',
 arb:'f4edd5 134859 307762 e6af4f 6dffb7',
 rem:'586377 1a2032 383a52 b03333 ff7048',
 choir:'64c9e2 373073 3353b6 f8c453 bcffff',
 arch:'89334b 351d3f 62214c e58041 edb0ff'
};
const palettes=Object.fromEntries(Object.entries(materials).map(([id,str])=>[id,str.split(' ').map(c=>'#'+c)]));
const lights=Object.fromEntries(Object.entries(palettes).map(([id,p])=>[id,new Color(p[4]).multiplyScalar(2.2)]));
export const alienColors=id=>palettes[id];
function frame(B,x,y,z,yaw,k){
 const co=cos(yaw),si=sin(yaw);
 const pt=(a,h,d)=>[x+k*(co*a+si*d),y+k*h,z+k*(co*d-si*a)];
 const part=(kind,c,a,h,d,w,H,l,turn=0)=>B.part(kind,c,...pt(a,h,d),k*w,k*H,k*l,yaw+turn);
 const box=(...args)=>part('box',...args);
 const orb=(c,a,h,d,w,H=w,l=w)=>part('ball',c,a,h,d,w,H,l);
 const post=(c,a,h,d,r,H)=>part('cylinder',c,a,h,d,r,H,r);
 const tri=(c,a,b,d)=>B.tri(pt(...a),pt(...b),pt(...d),c);
 const panel=(c,a,b,d,e)=>{tri(c,a,b,d);tri(c,a,d,e)};
 // A crossed pair of faces reads as one narrow spar from every approach.
 function spar(c,[a,h,d],[u,v,w],r){
  const side=Math.abs(h-v)>Math.abs(a-u);
  const p=(x,y,z,t)=>[x+(side?t:0),y+(side?0:t),z];
  panel(c,p(a,h,d,-r),p(a,h,d,r),p(u,v,w,r),p(u,v,w,-r));
  if(Math.abs(w-d)>Math.abs(v-h)+Math.abs(u-a))
   panel(c,[a-r,h,d],[a+r,h,d],[u+r,v,w],[u-r,v,w]);
  else panel(c,[a,h,d-r],[a,h,d+r],[u,v,w+r],[u,v,w-r])
 }
 // Sweep a luminous ribbon around a standing ellipse. Pitch tilts the
 // upper edge towards the sea. Turn lets crossing arcs share a center.
 function halo(c,a,h,d,w,H,r,turn=0,pitch=0,extent=tau,N=20){
  const at=(t,f)=>{
   const u=(w+f)*cos(t),v=(H+f)*sin(t);
   return [a+u*cos(turn)+v*sin(pitch)*sin(turn),h+v*cos(pitch),d-u*sin(turn)+v*sin(pitch)*cos(turn)]
  };
  for(let i=0;i<N;i++){
   const t=i*extent/N,u=t+extent/N;
   panel(c,at(t,r),at(t,-r),at(u,-r),at(u,r))
  }
 }
 // Colored gores over a drum. The same spring line closes each roof.
 function dome(a,h,d,r,H,c,trim,n=12){
  const edge=(i,s,y)=>[a+sin(i*tau/n)*r*s,h+H*y,d+cos(i*tau/n)*r*s];
  for(let i=0;i<n;i++){
   const dye=i%2?c:trim;
   panel(dye,edge(i,1,0),edge(i+1,1,0),edge(i+1,.76,.58),edge(i,.76,.58));
   tri(dye,edge(i,.76,.58),edge(i+1,.76,.58),[a,h+H,d])
  }
 }
 return {part,box,post,orb,tri,panel,spar,halo,dome}
}

export function alienBuilding(B,b,x,y,z,angle,k,detail,grand=false,role='house'){
 const id=b.alien,[wall,ink,tile,trim,edge]=alienColors(id),glow=lights[id];
 const {part,box,post,orb,tri,panel,spar,halo,dome}=frame(B,x,y,z,angle,k);
 const shed=role==='shed',variant=floor(abs(sin(x*.131+z*.817))*4);
 const H=shed?8:grand?16:9+(variant%3)*1.55;
 const marine=b.wet||id==='thal';
 // Match the house foundations and the 21-unit clear plot of the survey.
 if(marine){
  box(ink,0,.16,0,14.8,1.15,14.8);
  for(const i of [-1,1])for(const j of [-1,1])box(ink,6*i,-2,6*j,1.65,5,1.65)
 }else box(ink,0,-1.25,0,14.6,3.7,14.6);
 // Each entry faces its assigned lane. Outbuildings have a wide loading bay.
 function portal(z,round=true){
  if(!detail)return;
  const w=shed?3.1:1.84;
  box(ink,0,3,z,2*w,5.4,.69);
  box(trim,0,5.8,z+.24,2*w+.7,.42,.92);
  for(const s of [-1,1]){
   box(trim,s*w,3,z+.29,.32,5.2,.51);
   if(!shed)box(glow,s*.27,2.65,z+.39,.15,1.25,.17)
  }
  if(round)halo(edge,0,5.86,z+.51,w,1.47,.23,0,0,PI,8);
  box(wall,0,.27,z+.68,w*2+.85,.64,1.68)
 }
 function windows(r,h,n=10,color=glow){
  if(!detail)return;
  for(let j=0;j<n;j++){
   const t=(j+.5)*tau/n;
   box(color,r*sin(t),h,r*cos(t),1.1,1.74,.24,t)
  }
 }
 function pennant(a,h,d,s){
  box(ink,a,h,d,.24,9,.24);
  panel(trim,[a,h+4,d],[a+3*s,h+3.2,d+.81],[a+3*s,h-.65,d+.65],[a,h-1,d]);
  tri(edge,[a+.46*s,h+3,d+.15],[a+2.51*s,h+2.5,d+.78],[a+1.5*s,h+.46,d+.41])
 }
 switch(id){
 case 'velshari':{
  post(wall,0,H/2,0,7.15,H);post(trim,0,H,0,8,1.2);
  dome(0,H+.52,0,8.3,5.4,tile,trim);orb(glow,0,H+6.5,0,1.4,2.66,1.4);
  windows(6.88,H-1.96,10,tile);portal(7.02);
  if(detail||grand)for(const s of [-1,1]){
   const j=grand?6:variant;
   spar(trim,[s*6,1,4],[s*8,H+2,3],.48);
   spar(trim,[s*8,H+2,3],[s*5,H+9+j,1],.45);
   orb(glow,s*5,H+9+j,1,.55,1.19,.55)
  }
  break}
 case 'lumen':{
  // The clouds hold the reef aloft. A lift column touches the street.
  post(wall,0,H*.44,0,3.5,H*.88);
  orb(trim,0,H,0,8.6,4.1,8.6);dome(0,H,0,8,H*.61,tile,wall);
  portal(3.45);windows(3.37,6.93);
  if(detail||grand)for(let j=0;j<6;j++){
   const a=j*tau/6+.42,u=6.4*sin(a),v=6.4*cos(a),q=H*(.72+.19*sin(a*3));
   orb(j%2?edge:tile,u,H+2,v,2.4,3.42,2.4);
   spar(wall,[u,H,v],[u*.9,q,v*.9],.12);orb(glow,u*.9,q,v*.9,.47,.92,.47)
  }
  if(grand)halo(glow,0,H+4,0,9,9,.25,0,1.18);
  break}
 case 'stone':{
  // Layered basalt vault with a steel mineral hoist.
  for(let j=0;j<3;j++)box(j===1?wall:tile,0,(j+.5)*H/3,0,14.9-j*.8,H/3,14.9-j*.8);
  box(ink,0,H+.38,0,15,.78,15);
  const apex=H+3+variant+(grand?5:0);
  for(const s of [-1,1]){
   spar(trim,[s*4,H,0],[-s*1.9,apex,0],.45);
   if(detail){
    box('#ff9740',s*4.8,5.25,7.12,1.4,1.05,.5);
    box(ink,s*5.3,3.91,6.91,2,8,1.06);
    part('cone',glow,s*6.1,H+1.64,4,1,3.48,1)
   }
  }
  box(trim,0,apex,0,6,.92,2.5);box(ink,0,H+2,0,2,4,2);portal(7.42);
  break}
 case 'myco':{
  part('cliff',wall,0,H/2,0,6.7,H+1,6.7);
  dome(0,H,0,8.95,4+variant,tile,trim);
  post(glow,0,H,0,8.84,.58);windows(5.52,H-1.56);portal(6.35);
  if(detail||grand)for(let j=0;j<5;j++){
   const a=1.07+j*1.06,u=6*sin(a),v=6*cos(a),h=H*(.34+.43*(j%3)/2);
   orb(glow,u,h,v,3.29,.57,3.29);orb(j%2?tile:trim,u,h+.53,v,3.36,.82,3.36)
  }
  break}
 case 'thal':{
  // Basalt thermal vents cradle pressure domes above tide level.
  post(ink,0,3.32,0,7,6.4);dome(0,6.35,0,7.55,6.3,wall,tile);
  post(glow,0,6.27,0,7.6,.47);portal(6.97,false);
  for(const s of [-1,1]){
   const h=H+4+(s===1?4:0);
   part('cliff',ink,s*4.3,h/2,-3.9,2.96,h,2.96);
   post(trim,s*4.3,h,-3.9,2.55,.8);
   if(detail){
    orb(glow,s*5.95,8.6,2.65,2.56,2.2,2.83);
    for(let j=0;j<3;j++){
     const q=3.8+j*.99,Y=2.77+1.4*sin(q*5);
     spar(wall,[q*s,0,6.6],[q*s,Y,7.3],.26);orb(trim,q*s,Y,7.3,.43,.86,.43)
    }
   }
  }
  break}
 case 'skaari':{
  post(wall,0,H*.55,0,7,H*1.1);post(ink,0,H,0,8.1,.97);
  part('cone',tile,0,H+3,0,8.72,6.16,8.72);
  windows(6.77,H-1.68);portal(6.91);
  if(detail||grand)for(let j=0;j<6;j++){
   const a=j*PI/3;
   box(tile,sin(a)*7.3,H-3,cos(a)*7.3,3.35,.65,3.8,a)
  }
  pennant(0,H+7,0,variant%2?1:-1);
  break}
 case 'arb':{
  box(wall,0,H/2,0,13,H,13);
  box(trim,0,H,0,14,.75,14);portal(6.48,false);
  part('roof',tile,0,H+2,0,9.63,4,9.63);
  for(const s of [-1,1]){
   box(ink,s*5.53,H/2,6.51,1.17,H,1);
   if(detail)box(glow,s*5.53,H/2,7.05,.52,H-.8,.24)
  }
  halo(trim,0,H+4,0,5.8,5.8,.56,0,.35,PI,10);
  orb(glow,0,H+5,0,1.56,2.96,1.56);break}
 case 'rem':{
  box(ink,0,H/2,0,14,H,14);box(tile,0,H,0,15,.8,14.6);
  for(let j=-1;j<=1;j++){
   const h=H+2+((j+4+variant)%3)*1.55;
   box(wall,4.22*j,h-1.6,-2.7,3.27,4,6.96);
   box(glow,4.22*j,h+.41,-2.7,2.74,.24,5.47);
   if(detail)box(trim,4.22*j,H*.5,-7,1.26,H,.39)
  }
  box(glow,0,H-1,7,13.9,.38,.46);portal(7,false);
  if(detail)for(const s of [-1,1]){
   box(tile,s*5,H*.46,7,2.6,H*.92,1.1);
   for(let j=0;j<3;j++)box(glow,s*5,3+j*1.35,7.59,2,.39,.18)
  }
  break}
 case 'choir':{
  post(tile,0,3.2,0,6.4,6.41);dome(0,6.4,0,6.7,4.35,wall,ink);portal(6.3,false);
  for(const s of [-1,1]){
   post(ink,s*6.97,H/2,0,1.27,H);
   if(detail)post(glow,s*6.97,H-1,0,1.4,.7)
  }
  halo(wall,0,H,0,7,H*.84,.8,0,0,PI,12);
  if(detail)halo(glow,0,H,0,7,H*.84,.17,.06,.041,PI,12);
  orb(glow,0,H+1,0,1.45,2,1.45);break}
 case 'arch':{
  box(wall,0,H*.48,0,13.3,H,13.3);portal(6.7);
  box(ink,0,H,0,14.6,1,14.6);
  dome(0,H,0,7.38,7.35,wall,tile);
  for(const s of [-1,1]){
   box(ink,s*5.52,H*.59,6.21,2.11,H*1.18,2.7);
   for(let j=0;j<3;j++)box(glow,s*5.52,H*.55+j*1.4,6.21,2.3,.44,2.91)
  }
  if(detail)halo(glow,0,3.4,7.47,3,5,.22,0,0,PI,10);
  break}
 }
}

// Each island has one large public work. Ground-level elements stay inside
// the common exclusion circle so the approach remains a continuous path.
export function alienMonument(B,b,x,y,z){
 const id=b.alien,[wall,ink,tile,trim,edge]=alienColors(id),glow=lights[id];
 const {part,box,post,orb,tri,panel,spar,halo,dome}=frame(B,x,y,z,0,1);
 B.blocks.push([x,z,23]);
 post(ink,0,-1,0,21,6);post(trim,0,2,0,20,1.1);
 const ring=(count,fn)=>{for(let i=0;i<count;i++)fn(sin(tau*i/count),cos(tau*i/count),i)};
 switch(id){
 case 'velshari':
  post(wall,0,9,0,16,14);dome(0,16,0,18,12,tile,trim,24);
  halo(trim,0,46,0,34,34,2.4,.33,.42,tau,48);
  halo(edge,0,46,0,32,32,.41,.33,.42,tau,48);
  for(const sign of [-1,1]){
   spar(trim,[sign*11,5,0],[sign*22,31,0],1.8);
   spar(trim,[sign*22,31,0],[sign*8,50,0],1.36);
   spar(trim,[sign*8,50,0],[0,66,0],.73);
   orb(glow,sign*22,31,0,2.37,4,2.37)
  }
  ring(10,(u,v)=>{post(trim,16*u,11,16*v,1.34,17);orb(glow,16*u,20,16*v,1.63,3.1,1.63)});
  halo(trim,0,8,16.75,4,5,.91,0,0,PI);
  box(tile,0,5,16.32,8,6,1.03);
  part('round',glow,0,46,0,6,12,6);break;
 case 'lumen':
  post(wall,0,12,0,6,20);halo(glow,0,18,0,18,18,.8,0,1.32);
  part('round',trim,0,38,0,21,17,21);
  part('round',edge,0,55,0,13,17,13);
  ring(15,(u,v,i)=>{
   const h=38+11*sin(i*2.51),r=18+6*cos(i*2.51);
   spar(wall,[0,14,0],[r*u,h,r*v],1);
   orb(i%2?tile:wall,r*u,h,r*v,8,12,8);
   spar(trim,[r*u,h,r*v],[r*u*.65,12+sin(i)*6,r*v*.65],.38);
   orb(glow,r*u*.65,12+sin(i)*6,r*v*.65,1.22,2.43,1.22)
  });
  halo(edge,0,47,0,36,36,1.18,.22,1.35,tau,40);break;
 case 'stone':
  post(ink,0,4,0,18,3.8);post('#ff8225',0,6,0,15,.64);post('#fff898',0,6.4,0,8,.36);
  for(const side of [-1,1]){
   for(const t of [-1,1]){
    spar(tile,[t*14,2,side*10],[-t*6.6,51,side*6],2.71);
    spar(trim,[t*14,2,side*10+.7],[-t*6.6,51,side*6+.7],.61)
   }
   halo(trim,0,54,side*5,10,10,1.82);
   ring(8,(u,v)=>spar(wall,[0,54,side*5],[10*u,54+10*v,side*5],.65));
   box(ink,side*4,36,0,.72,36,.72);
   box(trim,side*4,14,0,.92,13,8)
  }
  box(tile,0,50,0,19,3,14);box(ink,0,11,0,11,2.28,10);
  box(ink,0,20,0,11,2,10);box(glow,0,15,0,7,5,6);
  for(let j=0;j<5;j++)box(trim,j*2-4,15,4.22,.5,8.1,.46);break;
 case 'myco':
  part('cliff',wall,0,28,0,8,55,8);
  dome(0,55,0,26,18,tile,wall,24);post(glow,0,55,0,25.7,1.8);
  ring(12,(u,v,i)=>{
   const h=14+i*3.3,r=12+4*sin(i*2.12);
   spar(wall,[0,5,0],[r*u,h,r*v],2.5);
   orb(glow,r*u,h,r*v,9.5,2.5,9.5);orb(i%2?trim:tile,r*u,h+2,r*v,10,3.36,10);
   spar(edge,[r*u,h,r*v],[12*sin((i+1)*PI/6),h+4,12*cos((i+1)*PI/6)],.52);
   spar(edge,[r*u,h,r*v],[u*20,2,v*20],.26)
  });break;
 case 'thal':
  part('cliff',ink,0,25,0,8,49,8);post(trim,0,50,0,7,3);
  for(let j=0;j<3;j++)halo(glow,0,52+j*6,0,10+j*5,10+j*5,.83,0,1.37);
  ring(9,(u,v,i)=>{
   const h=21+16*sin(i*2.46);
   part('cliff',ink,u*12,h/2+1,v*12,4.66,h,4.66);
   post(trim,u*12,h+1,v*12,3.79,1.5);
   orb(tile,u*14,h*.72,v*14,6.24,5,6.24);
   dome(u*14,h*.72,v*14,6.4,5.25,wall,glow,10);
   spar(wall,[18*u,1,18*v],[21*u,11+6*cos(i),21*v],.63);
   orb(trim,21*u,11+6*cos(i),21*v,1.21,2.4,1.21)
  });break;
 case 'skaari':
  post(ink,0,26,0,13,51);part('cone',tile,0,60,0,19,19,19);
  for(let j=0;j<4;j++)post(wall,0,12+j*12,0,14.53,2);
  ring(8,(u,v,i)=>{
   const h=i%2?37:25;
   box(wall,15*u,h,15*v,11,2.5,14,i*PI/4);
   spar(trim,[10*u,h-13,10*v],[21*u,h,21*v],1);
   post(ink,17*u,h+10,17*v,.49,21);
   orb(glow,17*u,h+20,17*v,1.26);
   const p=(s,t)=>[17*u+s*v,h+t,17*v-s*u];
   panel(trim,p(-3,18),p(3,18),p(3,7),p(-3,7));
   tri(trim,p(-3,7),p(3,7),p(0,4));tri(edge,p(-2,16),p(2,16),p(0,9))
  });
  orb('#ff4b36',0,70,0,2.17,4,2.17);break;
 case 'arb':
  post(wall,0,6,0,16,7);post(ink,0,10,0,14,2);
  part('roof',trim,0,34,0,13,48,13);
  for(let i=0;i<3;i++){
   const tilt=i*PI/3;
   halo(i===1?glow:wall,0,48,0,30,30,1.36,tilt,.38+i*.4,tau,40);
   halo(trim,0,48,0,32,32,.46,tilt,.38+i*.4,tau,40)
  }
  part('round',glow,0,48,0,10,10,10);break;
 case 'rem':
  box(ink,0,13,0,29,23,29);
  for(let j=0;j<5;j++){
   const k=14-j*1.5;
   box(tile,0,26+j*7,0,k*2,6.8,k*2);
   box(glow,0,29+j*7,0,k*2+.48,.67,k*2+.48)
  }
  for(const s of [-1,1]){
   box(wall,s*9,14,14,5,21,3);
   box(glow,s*9,14,15.6,1,17,.34)
  }
  box(ink,0,58,0,16,5,16);box(glow,0,61,0,10,2,10);
  for(let j=0;j<9;j++){
   const a=j*4.3,h=67+j*2.8;
   box(ink,a,h,0,4,3,4);box(glow,a,h,2,1.9,.86,.17);
   for(const s of [-1,1])box(wall,a,h,s*3.4,1.8,1.4,2.74)
  }break;
 case 'choir':
  part('round',wall,0,9,0,16,12,16);
  ring(10,(u,v,i)=>{
   const h=12+4*(i%4);
   post(tile,15*u,h/2,15*v,2.21,h);post(glow,15*u,h,15*v,2.53,1.58)
  });
  for(let j=-2;j<=2;j++){
   const h=61-13*abs(j),a=j*.71;
   halo(wall,0,9,0,17,h,1.58,a,0,PI,28);
   halo(glow,0,9,0,17,h,.64,a+.083,0,PI,28);
   for(let i=1;i<12;i++){
    const x=17*cos(i*PI/12);
    orb(i%3?glow:trim,x*cos(a),9+h*sin(i*PI/12),-x*sin(a),1.62)
   }
  }break;
 case 'arch':
  post(tile,0,8,0,12,13);part('round',glow,0,41,0,10,10,10);
  for(let i=0;i<3;i++){
   const r=16+i*6;
   halo(edge,0,41,0,r,r,1.05,0,0,tau,36);
   for(let j=0;j<20;j++){
    const a=j*tau/20+i*.19,d=tau/20-.03;
    const p=(t,f)=>[r*cos(t)*cos(f),41+r*sin(t),r*cos(t)*sin(f)];
    for(let m=0;m<5;m++){
     const u=m*.39-.39;
     panel(m%2?wall:tile,p(a,u),p(a+d,u),p(a+d,u+.36),p(a,u+.36))
    }
   }
  }
  for(const s of [-1,1]){
   box(ink,s*11,11,10,4.5,19,4.5);
   for(let j=0;j<3;j++)box(glow,s*11,13+2.6*j,10,5,.78,5)
  }
  halo(glow,0,4,14,8,11,.81,0,0,PI);break;
 }
}
