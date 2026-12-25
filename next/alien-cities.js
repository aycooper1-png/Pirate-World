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
 // Diamond lights are four faces each even in dense swarms.
 function orb(c,a,h,d,w,H=w,l=w){
  if(w>.74)return part('ball',c,a,h,d,w,H,l);
  const top=[a,h+H,d],u=[a-w,h-H*.51,d+l],v=[a+w,h-H*.51,d+l],q=[a,h-H*.51,d-l];
  tri(c,top,u,v);tri(c,top,v,q);tri(c,top,q,u);tri(c,q,v,u)
 }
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
 // Lathe a succession of displaced cross sections. Each layer specifies
 // height, radius, surface colour, then optional drift and depth ratio.
 function loft(a,d,layers,n=10,wrinkle=0){
  let prev;
  for(const [y,r,c,x=0,z=0,f=1] of layers){
   const loop=[];
   for(let i=0;i<n;i++){
    const t=tau*i/n,rr=r*(1+wrinkle*(sin(3*t+y*.13)+.5*cos(5*t-y*.1)));
    loop.push([a+x+rr*sin(t),y,d+z+f*rr*cos(t)])
   }
   if(prev)for(let i=0;i<n;i++){
    const j=(i+1)%n;
    if(!r)tri(c,prev[i],prev[j],loop[i]);
    else panel(c,prev[i],prev[j],loop[j],loop[i])
   }
   prev=loop
  }
 }
 // Open meridians of a shell around a core. Leave a slice exposed so
 // that its next, hotter layer can be seen all the way from the street.
 function shell(h,r,c,edge,lo,hi,start,end,n,m,tilt=0,dots=false){
  const p=(i,j,s=1)=>{
   const t=lo+(hi-lo)*j/m,u=start+(end-start)*i/n;
   const a=r*s*cos(t)*sin(u),b=r*s*sin(t);
   return [a*cos(tilt)-b*sin(tilt),h+a*sin(tilt)+b*cos(tilt),r*s*cos(t)*cos(u)]
  };
  for(let j=0;j<m;j++)for(let i=0;i<n;i++){
   const gutter=dots ? .04 : 0;
   panel((i+3*j)%5?c:edge,p(i,j),p(i+1-gutter,j),p(i+1-gutter,j+1-gutter),p(i,j+1-gutter));
   if(dots&&(i*7+j*3)%4===0)panel(dots,p(i+.14,j+.24,1.01),p(i+.33,j+.24,1.01),p(i+.33,j+.35,1.01),p(i+.14,j+.35,1.01))
  }
 }
 function arch(a,h,d,w,H,c,trim){
  panel(c,[a-w,h,d],[a+w,h,d],[a+w,h+H,d],[a-w,h+H,d]);
  for(let i=0;i<6;i++){
   const f=t=>[a+w*cos(t),h+H+w*sin(t),d];
   tri(c,[a,h+H,d],f(i*PI/6),f((i+1)*PI/6))
  }
  if(trim)halo(trim,a,h+H,d+.03,w,w,w*.13,0,0,PI,8)
 }
 return {part,box,post,orb,tri,panel,spar,halo,loft,shell,arch}
}

// Each shore station grows out of an illustrated home. A street entrance
// serves the habitat above. The heart shows the full multi-level colony.
export function alienBuilding(B,b,x,y,z,angle,k,detail,grand=false,role='house'){
 const id=b.alien,[wall,ink,tile,trim,edge]=alienColors(id),glow=lights[id];
 const {part,box,post,orb,tri,panel,spar,halo,loft,shell,arch}=frame(B,x,y,z,angle,k);
 const heart=role==='heart',shed=role==='shed',variant=floor(abs(sin(x*.131+z*.817))*4);
 const H=heart?17:shed?7:grand?14:8+variant*1.41;
 const n=heart?24:detail?10:7;
 const sides=[-1,1],white='#fffce4',amber='#ffbd55',sun=new Color('#ffdb82').multiplyScalar(2.1);
 const circ=(n,fn,offset=0)=>{for(let i=0;i<n;i++){
  const t=i*tau/n+offset;fn(sin(t),cos(t),i,t)
 }};
 // As in the survey, the door faces local +z, with tide clearance below.
 if(b.wet||id==='thal'){
  post(ink,0,.12,0,8.3,1.07);
  for(const i of sides)for(const j of sides)box(ink,5*i,-2,5*j,1.65,5,1.65)
 }else post(ink,0,-1.25,0,8,3.7);
 function gate(d,w=shed?3:1.72){
  if(!detail)return;
  box(ink,0,2.05,d-1.78,w*2,3.6,3.51);
  for(let i=0;i<6;i++){
   const p=(j,t)=>[w*cos(j*PI/6),3.86+w*sin(j*PI/6),d-t];
   panel(tile,p(i,0),p(i+1,0),p(i+1,3.47),p(i,3.47))
  }
  arch(0,.42,d,w,3.44,ink,trim);
  for(const s of sides){
   spar(trim,[s*w,.36,d+.08],[s*w,3.94,d+.08],.22);
   spar(glow,[s*.31,1.9,d+.07],[s*.31,3,d+.07],.072)
  }
  box(wall,0,.31,d+.47,w*2+.9,.59,1.66)
 }
 function cradle(r=5.65){
  loft(0,0,[[.4,r+1.4],[1,r+.5,tile],[5.2,r*.81,ink],[6.12,r+.4,trim],[6.51,r+.4,edge],[7,0,tile]],n);
  gate(r+.5)
 }
 switch(id){
 case 'velshari':{
  cradle();
  const h=heart?15:H+1,r=heart?9:8.25;
  loft(0,0,[[6,4],[7,2,wall],[h,1.24,tile]],n);
  // Sea-glass world pierced by golden towers and suspended on blue spokes.
  part(detail?'round':'ball','#198eaa',0,h,0,4,4,4);
  circ(heart?37:detail?9:4,(u,v,i)=>{
   const e=1.03*sin(i*2.46),m=cos(e),a=u*m,d=v*m,l=4.73+1.64*abs(cos(i*1.9));
   if(detail)orb(i%2?'#64a978':'#acce86',3.65*a, h+3.65*sin(e),3.65*d,.88,.82,.89);
   spar(i%3?amber:glow,[3.54*a,h+3.54*sin(e),3.54*d],[l*a,h+l*sin(e),l*d],.18)
  });
  function wheel(u,v,l,Y){return [u*l,h+v*l*.2+Y,v*l]}
  const m=heart?64:detail?24:16;
  circ(m,(u,v,i,t)=>{
   const a=sin(t+tau/m),d=cos(t+tau/m),p=(l,Y)=>wheel(u,v,l,Y),q=(l,Y)=>wheel(a,d,l,Y);
   panel('#6984a9',p(r,-.65),p(r,.65),q(r,.65),q(r,-.65));
   panel('#c2d4ff',p(r,.65),p(r-1,.65),q(r-1,.65),q(r,.65));
   panel(ink,p(r,-.65),p(r-1,-.65),q(r-1,-.65),q(r,-.65));
   if(detail){
    const f=Y=>wheel(sin(t+tau/m*.68),cos(t+tau/m*.68),r+.07,Y);
    panel(sun,p(r+.07,-.4),p(r+.07,.27),f(.27),f(-.4))
   }
   if(!(i%(m/8)))spar('#b4ceff',p(3.7,0),p(r,0),.107)
  });
  for(const s of sides)if(heart||grand){
   loft(s*5.37,-3,[[.45,2],[h*.59,1.2,tile],[h+.4,.71,trim],[h+1,.91,glow],[h+5.4,0,trim]],6)
  }
  if(heart)for(const s of sides){
   halo('#a2d2ff',s*8,14+s*7,2,3.47,3.47,.051,.24,.35);
   box(trim,s*8,14+s*7,2,2,.8,.89);
   for(const t of sides)spar(wall,[s*8,14+s*7,2],[s*8+3.33*t,14+s*7,2-.8*t],.035)
  }
  break}
 case 'lumen':{
  const h=heart?18:H+2,r=heart?12:8.78;
  if(heart||grand){
   shell(h-1,r*.73,'#384796','#c080da',.16,1.56,0,tau,heart?28:12,heart?6:3,0,glow);
   halo(sun,0,h+.44,0,r*.75,r*.75,.131,0,1.54,tau,36)
  }
  loft(0,0,[[.46,4.5],[1.6,3,trim],[4,1.85,tile],[h-3,1.35,wall],[h,4,white]],n);
  gate(4.3);
  part(detail?'round':'ball',sun,0,h,0,3.6,2.32,3.6);
  const M=heart?36:detail?11:5;
  // Fine tension lines converge at a bright, suspended nursery.
  circ(M,(u,v,i,t)=>{
   const end=h-4.7+1.85*cos(t*3+variant),q=.7+.3*sin(t*7);
   let last=[0,h+1,0];
   for(let j=1;j<=4;j++){
    const a=t+j*.135,p=[r*j*.25*sin(a),h+1+1.9*sin(PI*j*.25)+(end-h-1)*j*j/16,r*j*.25*cos(a)];
    spar(white,last,p,.053);
    if(detail&&j<4&&(heart||j===2))orb([wall,tile,glow][(j+i)%3],...p,.67*q,.95*q,.67*q);
    if(heart||j===4){
     const v=2*PI/M;
     spar('#ffc3c9',p,[r*j*.25*sin(a+v),p[1]+1.85*(cos((t+v)*3+variant)-cos(t*3+variant))*j*j/16,r*j*.25*cos(a+v)],.031)
    }
    last=p
   }
   const base=Math.max(1,end-1.8-abs(cos(i*4))*6);
   spar(trim,last,[last[0]*.97,base,last[2]*.97],.049);
   if(detail)orb(sun,last[0]*.97,base,last[2]*.97,.22,.31,.22)
  });
  break}
 case 'skaari':
 case 'stone':{
  const rock=id==='stone',levels=heart?4:grand?3:H>10?2:1,step=5.25,roof=1+levels*step;
  const r=rock?8.23:7.9,depth=5.79;
  // Tapered escarpments, one continuous stratum per storey. In the
  // mining district the lift cage is visible between paired galleries.
  for(let j=0;j<levels;j++){
   const y=1+step*j,w=r-j*(rock?.14:.71),z=depth-j*.47;
   loft(0,0,[[y-.6,w,ink,0,-1,.68],[y+2.48,w-.24,j%2?ink:tile,0,-1,.68],[y+2.82,w-.09,wall,0,-1,.68],[y+step-.57,w-.6,j%2?tile:ink,0,-1,.68],[y+step-.55,0,wall,0,-1]],8,.042);
   box(ink,0,y+2.17,z-.97,w*1.52,4.97,2.94);
   box(wall,0,y,z+.38,w*1.74,.52,2.96);
   if(rock){
    for(const s of sides){
     const a=s*3.52;
     arch(a,y+.32,z+.58,2.26,1.44,'#ff9639','#6e3823');
     if(detail){
      arch(a,y+.32,z+.65,1.65,1,sun);
      for(let i=-1;i<=1;i++)spar(ink,[a+i*1.45,y+.3,z+.71],[a+i*1.45,y+3.1,z+.71],.107);
      spar(ink,[a-2.22,y+1.71,z+.74],[a+2.22,y+1.71,z+.74],.109)
     }
    }
   }else{
    for(let i=-2;i<=2;i++){
     const a=w*.274*i;
     arch(a,y+.32,z+.58,w*.105,2.42,i%2?sun:'#ff9039');
    }
    if(detail||grand){
     const a=w*.61;
     spar(ink,[a,y,z+1.65],[a,y+6.74,z+1.65],.105);
     tri(trim,[a,y+6.73,z+1.65],[a+2.9,y+5.64,z+1],[a,y+4.76,z+1.65])
    }
   }
  }
  if(rock){
   for(const s of sides){
    spar(ink,[s*1,1,7.45],[s*1,roof+4,5.5],.16);
    spar(trim,[s*3,roof,1],[-s*.88,roof+5,1],.24)
   }
   box(trim,0,roof+5,1,3,.67,1.23);
   const h=roof*.69+1.3;
   box(ink,0,h,6.49,1.78,3.22,1.39);box(sun,0,h,7.21,1.34,1.26,.14)
  }else{
   loft(0,0,[[roof-.69,r-levels*.73],[roof+1,4.39,tile,-1,-1],[roof+3+variant,0,wall,-2,-2]],7,.1)
  }
  gate(7.41,rock?1.22:1.39);break}
 case 'myco':{
  const h=1.32*H;
  function fan(a,d,h,r,main){
   const m=main?n:8;
   loft(a,d,[[.32,r*.72],[h*.27,r*.39,ink],[h*.61,r*.2,tile,.4],[h*.83,r*.43,wall],[h*.92,r*.84,tile],[h,r,ink],[h+.31,r,glow],[h+r*.24,r*.66,'#873ed9'],[h+r*.34,0,ink]],m,.073);
   if(main&&detail)circ(heart?24:9,(u,v,i,t)=>{
    const p=[u*1.92,h*.58,v*1.92],q=[u*4.26,h*.84,v*4.26],e=[u*8.04,h+.09,v*8.04];
    spar(i%2?trim:ink,p,q,.179);
    spar(ink,q,e,.18);
    const v2=i%2?glow:'#36e6ff';
    spar(v2,q,[sin(t+.28)*7.76,h,cos(t+.28)*7.76],.064);
    orb(v2,u*5.92,h*.9,v*5.92,.21,.45,.21);
    if(heart){
     const t2=t+1.43;
     spar(trim,[u*2,h*.32,v*2],[sin(t2)*2.58,h*.73,cos(t2)*2.58],.123);
     spar('#8dfdff',[u*6.55,1,v*6.55],[u*2.4,h*.5,v*2.4],.054)
    }
   })
  }
  fan(0,0,h,7.8,true);
  circ(heart?6:detail?3:2,(u,v,i)=>{
   const q=h*(.3+.13*(i%3)),r=heart?8:5.38;
   fan(u*r,v*r,q,heart?4:2.85,false);
   if(heart){
    const t=(i+.5)*PI/3+1;
    const mid=[sin(t)*7,q*.86,cos(t)*7];
    spar(glow,[u*r,q,v*r],mid,.068);
    spar(glow,mid,[sin(t+.524)*r,h*(.3+.13*((i+1)%3)),cos(t+.524)*r],.068)
   }
  },1);
  gate(5.83);break}
 case 'thal':{
  const h=H*1.42;
  function vent(a,d,h,r,m){
   loft(a,d,[[0,r],[1,r,'#fa6232'],[2,r*.95,ink],[h*.47,r*.66,'#173a51'],[h*.59,r*.57,ink],[h*.61,r*.61,wall],[h*.86,r*.33,ink],[h,r*.22,tile],[h+.5,0,trim]],m,.106);
   if(detail&&m>8){
    for(let j=1;j<=3;j++)circ(heart?9:3,(u,v,i)=>{
     const h1=h*.23*j,s=r*(1-.19*j),c=i%2?glow:sun;
     orb('#2181c5',u*s,h1,v*s,s*.56,s*.43,s*.56);
     orb(c,u*s*1.47,h1+.11,v*s*1.47,.34,.33,.34)
    },j*1.1)
   }
  }
  vent(0,-1,h,5.43,n);
  for(const s of sides)vent(s*5.34,-2,h*(.6+.19*s),2.93,7);
  if(detail)circ(heart?30:14,(u,v,i,t)=>{
   if(v>.93)return;
   const a=u*7.26,d=v*7.26,j=2.45+1.84*sin(i*1.74);
   spar('#f2d9bb',[a,0,d],[a+.39,j,d],.08);spar('#f2d9bb',[a+.39,j,d],[a+.18,j+.58,d+.2],.08);
   orb('#ff455d',a+.18,j+.57,d+.2,.28,.54,.28)
  });
  gate(5.12);
  if(heart)for(let j=0;j<3;j++)halo(glow,0,h+j*1.35,0,3+j*1.5,3+j*1.5,.067,0,1.43);
  break}
 case 'arb':{
  // Blade buttresses meet in a crown around the green-white court.
  const h=H+4;
  loft(0,0,[[.32,7.7],[2,6.64,trim],[6,5.71,'#33415b'],[h*.8,1.76,ink],[h,0,wall]],n);
  const m=heart?18:detail?9:5;
  circ(m,(u,v,i)=>{
   const h1=h*(i%2?.92:1.4);
   const a=[6.92*u,1,6.92*v],p=[4.81*u,h1*.63,4.81*v],e=[6.09*u,h1,6.09*v];
   const L=[p[0]-v*1.11,p[1],p[2]+u*1.11],R=[p[0]+v*1.11,p[1],p[2]-u*1.11];
   tri('#29334b',a,L,R);tri('#596889',L,R,e);spar(trim,a,p,.104);spar(trim,p,e,.095);
   if(detail){
    spar('#59cfff',[a[0],2,a[2]],L,.06);
    orb(sun,...p,.28,.57,.28)
   }
  },PI/m);
  gate(7.17);
  part(detail?'round':'ball',glow,0,h,0,3.96,3.96,3.96);
  for(const s of sides)shell(h,5.11+s*.55,'#15283a',ink,-.18,.18,.21,tau-.4,heart?30:14,2,.65*s,detail?glow:false);
  if(heart)circ(6,(u,v,i)=>{
   const r=8.19;
   loft(r*u,r*v,[[1,1.4],[11,.78,ink],[12,1.1,trim],[12.4,.93,glow],[18,0,'#354466']],6)
  },PI/6);
  break}
 case 'rem':{
  // An excavated core in a broken, asymmetric shell of slag. Trace
  // the ore lines across the exposed seams back to the furnace.
  const h=H*.78;
  loft(0,0,[[.5,6],[h*.49,7.47,'#363645',-.3,0,.86],[h*.78,7.26,wall,.55,0,.9],[h*1.19,6.38,tile,-.87],[h*1.49,4.58,'#484253',.46],[h*1.62,0,ink,2]],n,.143);
  if(detail)circ(heart?18:9,(u,v,i,t)=>{
   const p=[u*7.66,1,v*7.66],a=[u*8.2,h*.68,v*8.2],d=[u*5.3+.3,h*1.44,v*5.3];
   spar(trim,p,a,.046);spar(trim,a,d,.054);
   spar(trim,a,[sin(t+tau/(heart?18:9))*8.2,h*.68,cos(t+tau/(heart?18:9))*8.2],.057);
   orb(glow,...a,.176,.19,.176);
   orb(ink,6*u,h*(.69+.38*sin(i*5)),6*v,1.23,1.76,1.47)
  });
  const y=h*1.05+1.33;
  orb(ink,0,y,6.31,3.01,3.05,1.42);orb('#e71c1b',0,y,7.28,2.26,2.24,.93);
  orb(glow,0,y,7.94,1.4,1.33,.53);halo(trim,0,y,7.42,2.66,2.66,.19);
  gate(7.84);
  if(heart)for(let i=0;i<9;i++)for(let j=0;j<3;j++){
   const a=i*1.26,d=j*1.65,h=22+i*.72+j*1.21;
   orb(ink,a,h,d,.76,.5,.62);orb(glow,a,h,d+.52,.19);
   for(const s of sides)spar(wall,[a,h,d],[a-.48,h-.58,d+s*.91],.063)
  }
  break}
 case 'choir':{
  const h=H*.47;
  loft(0,0,[[.5,7.56],[h,7.91,tile],[h+2,7.26,wall],[h+4.34,5.25,'#639dff'],[h+5.56,0,edge]],n);
  gate(8);
  const M=heart?9:detail?5:3;
  for(let j=0;j<M;j++){
   const angle=j*PI/M,height=H*(.73+.32*cos(j*2.44+variant)),r=6.93;
   const pitch=.39*sin(j*1.65+variant);
   const p=(t,w)=>[r*cos(t)*cos(angle)+w*sin(angle),h+height*sin(t),-r*cos(t)*sin(angle)+w*cos(angle)];
   const steps=heart?32:detail?12:8;
   let last;
   for(let i=0;i<=steps;i++){
    const t=i*PI/steps,a=height*sin(t)*pitch,q=p(t,a);
    if(i)spar(j%2?glow:sun,last,q,heart?.21:.11);
    if(detail&&i%3===0)orb(glow,...q,.19);
    if(i&&detail)spar('#69beff',p(t-PI/steps,a-.45*cos(t*11)),p(t,a+.45*cos(t*11)),.06);
    last=q
   }
  }
  if(heart){
   part('round',sun,0,h+6,0,1.84,1.94,1.84);
   for(let i=0;i<7;i++){
    let last;
    for(let j=0;j<29;j++){
     const r=j*.39,t=j*.19+i*tau/7,p=[r*sin(t),h+6+r*cos(t),2*sin(j*.41)];
     if(j)spar(i%2?glow:sun,last,p,.081);
     last=p
    }
   }
  }
  break}
 case 'arch':{
  cradle(5.03);
  const h=H+2,r=7.51;
  if(heart){
   halo(sun,0,8,0,4,4,.21,0,1.54);
   circ(7,(u,v)=>spar('#83b7ff',[u*4,8,v*4],[u*1.6,h-6,v*1.6],.067))
  }
  part(detail?'round':'ball',sun,0,h,0,3.78,3.78,3.78);
  const m=heart?36:detail?12:8;
  for(let j=0;j<(detail?2:1);j++){
   const R=r-1.77*j,c=j?'#ba4327':'#631f23',w=.81-j*.39,t=j?.61:.32;
   shell(h,R,c,j?'#ea7632':'#461629',-1.52,1.52,w,tau-w,m,heart?12:detail?7:4,t,detail?sun:false);
   for(const s of sides)shell(h,R,c,trim,s*w*.85,s*1.52,-w,w,heart?9:4,heart?4:2,t)
  }
  halo(trim,0,h,0,8.92,8.92,.18,.18,1.33);
  if(detail)halo('#80deff',0,h,0,8.47,8.47,.074,.18,1.33);
  if(heart){
   halo(ink,0,h+5,0,11,11,.61,0,1.48,tau,48);halo(sun,0,h+5,0,11,11,.12,0,1.45,tau,48);
   circ(16,(u,v)=>spar(trim,[u*7,h+1,v*7],[u*11,h+5,v*11],.079))
  }
  break}
 }
}

export function alienMonument(B,b,x,y,z){
 B.blocks.push([x,z,23]);
 alienBuilding(B,b,x,y,z,0,2.6,true,true,'heart')
}
