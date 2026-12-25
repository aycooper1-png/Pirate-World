// Landmarks share a local coordinate system with the ground mesh. Each has a
// persistent silhouette, with relief, foliage and smaller props added up close.
export function wonderSite(B,b,x,z,ground,r,detail,kind){
 const {sin,cos,PI,max,min}=Math, tau=2*PI, y=ground(x,z);
 const gold='#f4b23c',sun='#ffe985',bronze='#a05b33',bone='#ffeecc',dark='#233856',teal='#1e8a97';
 const [ink,accent,petal]=[
  ['#17365c','#11bebb','#ff655b'],['#5b2f58','#fd9952','#ffc86c'],
  ['#304b74','#7ce0fe','#e699fd'],['#284d37','#c3df50','#f7668b'],
  ['#593667','#ff7882','#81efe0']
 ][b.style%5]||[dark,teal,'#f97889'];
 const v=(u,h,w)=>[x+u,y+h,z+w];
 const part=(f,c,u,h,w,s,t,d,a=0)=>B.part(f,c,...v(u,h,w),s,t,d,a);
 const block=(u,w,radius)=>B.blocks.push([x+u,z+w,radius]);
 const base=(u,w)=>ground(x+u,z+w)-y;
 const ball=(c,u,h,w,s,t=s,d=s)=>part(detail?'round':'ball',c,u,h,w,s,t,d);
 const disk=(c,h,s,t=3)=>part('cylinder',c,0,h,0,s,t,s);
 const box=(c,u,h,w,s,t,d,a=0)=>part('box',c,u,h,w,s,t,d,a);
 const bar=(c,a,b,k)=>B.bar(c,v(...a),v(...b),k);
 const tri=(c,a,b,d)=>B.tri(v(...a),v(...b),v(...d),c);
 function pillar(c,u,w,h,k){
  const bottom=min(base(u,w)-6,h-3);
  part('cliff',c,u,(h+bottom)/2,w,k,h-bottom,k);
  block(u,w,k+.9)
 }
 function ring(c,h,R,k,angle=0,tilt=0,start=0,end=tau){
  const n=detail?32:12,m=detail?6:3;
  function at(i,j){
   const a=start+(end-start)*i/n,q=tau*j/m,s=R+k*cos(q);
   const u=cos(a)*s,t=sin(a)*s,w=sin(q)*k,H=t*cos(tilt)-w*sin(tilt),Z=t*sin(tilt)+w*cos(tilt);
   return [u*cos(angle)-Z*sin(angle),h+H,u*sin(angle)+Z*cos(angle)]
  }
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){
   const A=at(i,j),C=at(i+1,j+1);
   tri(c,A,at(i,j+1),C);tri(c,A,C,at(i+1,j))
  }
 }
 // A peaked, folded fan with a contrasting lower facet.
 function leaf(a,p,q,tip,w,c,tint){
  tri(c,a,p,w);tri(c,p,tip,w);tri(tint,a,w,q);tri(tint,w,tip,q)
 }
 switch(kind){
 case 'orrery': {
  pillar(ink,0,0,25,19);disk(gold,24,20);disk(teal,29,14,7);
  ball(sun,0,82,0,18);
  for(let i=0;i<3;i++){
   const R=30+11*i,a=.5*i+.07*b.style,t=i===1?-.8:.39+i*.42;
   ring(i===1?accent:gold,82,R,1.8,a,t);
   ball(i===2?petal:accent,R*cos(a),82,R*sin(a),5+i);
   if(detail){
    ball(bone,-R*cos(a),82,-R*sin(a),3);
    for(let j=0;j<12;j++){
     const q=j*tau/12;
     part('ball',i===0?sun:gold,cos(q)*R*cos(a)-sin(q)*R*sin(t)*sin(a),82+sin(q)*R*cos(t),
      cos(q)*R*sin(a)+sin(q)*R*sin(t)*cos(a),2,2,2)
    }
   }
  }
  if(detail)for(let i=0;i<8;i++){
   const u=cos(i*PI/4)*46,w=sin(i*PI/4)*46;
   pillar(ink,u,w,18,4);part('cone',gold,u,24,w,5,14,5);ball(sun,u,32,w,1.8)
  }
  break
 }
 case 'fossil': {
  // A sequence of rib arches forms a walkable hall along the giant's spine.
  for(let i=0;i<8;i++){
   const w=-49+13*i,u=sin(i*.65)*7,k=.68+.44*sin(i*.45),h=base(u,w);
   ball(bone,u,h+36*k,w,5*k,5*k,10);
   for(const s of [-1,1]){
    const U=u+22*s*k,H=base(U,w);
    block(U,w,3.1);
    const A=[U,H-3,w],M=[u+s*28*k,h+21*k,w],T=[u,h+36*k,w];
    if(detail){
     bar('#e9cd9d',A,M,2.65*k);bar(bone,M,T,3.3*k);
     part('ball',bone,...M,4*k,4*k,4*k);
     part('cone',bone,u+4*s,h+42*k,w,3,15*k,3)
    }else{
     tri(bone,A,M,[U-5*s,h+19*k,w+3]);tri(bone,M,T,[U-5*s,h+19*k,w+3])
    }
   }
  }
  ball(bone,-5,25,52,20,19,17);ball('#dbb980',-5,16,64,11,9,13);block(-5,55,17);
  for(const s of [-1,1]){
   ball(dark,-5+s*10,26,64,6,7,6);
   bar(bone,[-5+11*s,35,49],[-5+19*s,62,29],4.5);
   if(detail)for(let i=0;i<5;i++)part('cone',bone,-5+9*s,10,52+i*4,2,9,2)
  }
  break
 }
 case 'falls': {
  const cliffs=['#445c74','#617f83','#526573'];
  for(let i=-3;i<=3;i++){
   const u=i*17,w=-30+i*i*3,h=108-i*i*8+sin(i*4)*10;
   pillar(cliffs[(i+3)%3],u,w,h,19);
   part('cliff','#69af47',u,h,w,16,5,15);
   if(detail)for(let j=0;j<7;j++){
    const a=j*tau/7,U=u+12*cos(a),W=w+12*sin(a);
    part('ball',j%2?'#408146':'#91c940',U,h+3,W,6,6,6);
    if(i)bar('#377c4a',[U,h,W],[U+2,h-23*r(),W+5],1)
   }
  }
  for(const [h,w,k] of [[109,-14,8],[69,-1,15],[34,10,20]]){
   const end=h>90?68:h>40?33:2;
   if(end>2){box('#416273',0,end/2,w-4,k*2+11,end,28);block(0,w,15)}
   box('#4bbad8',0,(h+end)/2,w,k*2,h-end,6);
   if(detail)for(let i=-5;i<=5;i++){
    const u=i*k*.2;
    box(i%2?'#85ecfa':'#b9fbff',u,(h+end)/2,w+3.2,.5+r(),h-end,.8);
    part('ball','#e4ffff',u,end+1,w+5,4,r()*6+1,5)
   }
  }
  part('cylinder','#60d9e6',0,1,19,28,2,28);
  break
 }
 case 'harp': {
  for(const s of [-1,1]){
   pillar(ink,18*s,0,28,11);
   bar(gold,[s*18,21,0],[s*48,81,0],6);
   bar(sun,[s*48,81,0],[s*30,108,0],5);
   ball(accent,s*30,108,0,8);
   if(detail)for(let i=1;i<7;i++){
    const H=35+i*7,U=s*(25+i*3.5);
    leaf([U,H,0],[U+10*s,H+14,1],[U+7*s,H,0],[U+18*s,H+20,0],[U+9*s,H+6,3],bone,petal)
   }
  }
  box(bronze,0,86,0,88,5,6);box(gold,0,22,0,47,10,11);
  if(detail)for(let i=-8;i<=8;i++){
   const u=i*4;
   bar(sun,[u,22+max(0,Math.abs(u)-17)*2,0],[u,89,0],.44);
   part('ball',accent,u,89,0,1.3,2,1.3)
  }
  break
 }
 case 'ruins': case 'icegate': {
  const cold=kind==='icegate',wall=cold?'#70bfdc':'#cea279',cap=cold?'#d5ffff':'#f9dca1';
  ring(wall,40,39,7,0,0,0,PI);ring(cap,40,45,2,0,0,0,PI);
  for(const s of [-1,1]){
   pillar(wall,39*s,0,43,10);
   box(cap,39*s,40,0,22,5,23);
   pillar(wall,58*s,-14,60,8);
   part('cone',cap,58*s,77,-14,9,35,9);
   if(detail)for(let i=0;i<7;i++){
    const u=s*(24+i*5),w=15+i*3,h=base(u,w)+8+r()*37;
    pillar(wall,u,w,h,4);
    part(cold?'cone':'box',cap,u,h+2,w,7,cold?25:5,7);
    if(!cold)part('ball','#699755',u,h+6,w,5,2,5)
   }
  }
  if(cold){
   ring('#affaff',49,16,1.6);
   for(let i=0;i<6;i++)bar(bone,[0,49,0],[cos(i*PI/3)*19,49+sin(i*PI/3)*19,0],1.4)
  }else{
   ball(sun,0,80,0,10);ring(gold,80,15,2);
   if(detail)for(let i=0;i<11;i++){
    const a=i*PI/10;
    bar(gold,[cos(a)*16,80+sin(a)*16,0],[cos(a)*28,80+sin(a)*28,0],1.6)
   }
  }
  break
 }
 case 'orchid': case 'lotus': {
  const tall=kind==='orchid',H=tall?88:24;
  pillar('#317953',0,0,H,tall?7:13);
  for(let i=0;i<18;i++){
   const a=i*2.4,s=i%3,len=63-s*15,h=H-16+s*9;
   const at=(d,t,delta)=>[d*cos(a+delta),t,d*sin(a+delta)];
   leaf([0,h,0],at(len*.66,h+10,-.48),at(len*.66,h+10,.48),at(len,h+18+s*11,0),
    at(len*.64,h+3,0),s===0?'#429b69':petal,s===0?'#207052':s===1?'#d24b86':bone);
   if(detail&&s!==0){
    const p=at(12+r()*9,H+20+r()*14,0);
    bar(gold,[0,H,0],p,.82);ball(sun,...p,2.6)
   }
   if(tall&&s===0){
    const p=at(45,h+10,0),q=at(45,h-23,0);
    bar('#68a558',p,q,.9);ball(accent,...q,4,8,4)
   }
  }
  ball(gold,0,H+5,0,15,12,15);ball(sun,0,H+23,0,9,14,9);
  break
 }
 case 'windmill': {
  pillar(bone,0,0,72,21);disk(ink,71,21);
  part('cone',accent,0,84,0,22,28,22);
  disk(gold,46,23,4);ball(gold,0,99,0,3);
  ball(bronze,0,62,22,6);
  const wheel=B.rotor=new B.constructor();
  for(let i=0;i<4;i++){
   const a=i*PI/2+.4+b.style*.22;
   const arm=(d,p)=>[d*cos(a)-p*sin(a),d*sin(a)+p*cos(a),0];
   wheel.bar(bronze,arm(1,0),arm(52,0),1.6);
   for(let j=0;j<6;j++){
    const l=10+7*j,c=j===4?petal:bone;
    wheel.tri(arm(l,0),arm(l+7,0),arm(l,12),c);wheel.tri(arm(l+7,0),arm(l+7,12),arm(l,12),c);
    if(detail)wheel.bar(gold,arm(l,0),arm(l,12),.4)
   }
  }
  if(detail)for(let i=0;i<16;i++){
   const a=i*PI/8;
   box(ink,sin(a)*18,56,cos(a)*18,4,7,1,a);
   box(sun,sin(a)*18.6,56,cos(a)*18.6,2,5,1,a);
   part('cylinder',bronze,sin(a)*22,49,cos(a)*22,.52,6,.52)
  }
  break
 }
 case 'forge': {
  pillar('#582c3a',0,0,32,28);disk('#fa5825',32,29);
  box(dark,0,42,0,61,18,29);box('#713944',0,51,0,65,3,32);
  for(const s of [-1,1]){
   tri(dark,[30*s,35,15],[30*s,52,15],[54*s,52,0]);
   tri(dark,[30*s,35,-15],[30*s,52,-15],[54*s,52,0]);
   tri('#fb8447',[30*s,52,15],[30*s,52,-15],[54*s,52,0]);
   pillar('#532b3e',s*43,-22,68,11);
   part('cone','#ff6c24',43*s,83,-22,8,38,8)
  }
  box('#441c36',0,71,0,26,28,27);box(gold,0,72,0,28,9,29);
  bar(bronze,[0,77,0],[45,119,0],5);ball(gold,45,119,0,7);
  if(detail)for(let i=0;i<42;i++){
   const a=r()*tau,d=23+r()*32;
   part('ball',i%2?sun:'#ff6827',cos(a)*d,30+r()*47,sin(a)*d,1.5,2.4,1.5)
  }
  break
 }
 case 'nautilus': {
  pillar('#ed8564',0,0,27,21);
  const n=detail?56:19;
  for(let i=0;i<n;i++){
   const f=i/n,a=-f*2.22*tau,d=6+42*f*f,k=6+19*f;
   const u=cos(a)*d,h=54+sin(a)*d;
   ball(i%2?bone:petal,u,h,0,k,k,k*1.19);
   if(detail&&i%4===0){
    bar(gold,[u,h,0],[u+cos(a)*k*1.4,h+sin(a)*k*1.4,0],2)
   }
  }
  ball('#dcffff',0,54,14,10);
  if(detail)for(let i=0;i<14;i++){
   const a=i*tau/14,u=cos(a)*43,w=sin(a)*31;
   ball(i%2?accent:'#ffa080',u,base(u,w)+1,w,6,6+r()*11,5)
  }
  break
 }
 case 'kites': {
  for(let i=-1;i<=1;i++){
   const u=i*19,w=i*33,h=115-i*i*37+i*7,c=i===0?petal:i===1?accent:teal;
   pillar(bronze,u-21,w,h,2.6);ball(gold,u-21,h,w,4);
   ball(c,u+9,h-8,w,24,11,10);
   for(const s of [-1,1]){
    tri(c,[u+20,h-8,w],[u+49,h-8+s*18,w],[u+39,h-8,w+3]);
    tri(gold,[u+6,h-8,w+s*7],[u+18,h-11,w+s*6],[u+24,h-16,w+s*18]);
    ball(bone,u-4,h-6,w+s*8,4);ball(dark,u-5,h-6,w+s*10,2.5);
    if(detail)for(let j=0;j<5;j++){
     bar(j%2?bone:gold,[u+7+j*4,h-2,w+s*6],[u+4+j*4,h-9,w+s*9],1)
    }
   }
   if(detail)bar(gold,[u-21,h,w],[u-14,h-8,w],.7)
  }
  break
 }
 case 'hourglass': {
  pillar(ink,0,0,12,33);disk(gold,13,36);disk(ink,100,36,7);disk(gold,96,36);
  const n=detail?30:10;
  for(let i=0;i<n;i++){
   const a=i*tau/n,t=(i+1)*tau/n;
   tri(i%2?'#ffbe53':sun,[0,51,0],[cos(a)*26,94,sin(a)*26],[cos(t)*26,94,sin(t)*26]);
   if(detail)part('ball',gold,cos(a)*32,104,sin(a)*32,2,4,2)
  }
  part('cone',gold,0,27,0,27,30,27);
  bar(sun,[0,37,0],[0,56,0],1.5);
  for(let i=0;i<6;i++){
   const a=i*tau/6;
   bar(bronze,[cos(a)*31,12,sin(a)*31],[cos(a)*31,102,sin(a)*31],3.5);
   ball(accent,cos(a)*31,108,sin(a)*31,5)
  }
  part('cone',ink,0,110,0,25,15,25);ball(sun,0,120,0,5);
  break
 }
 case 'moth': {
  pillar(ink,0,0,44,9);
  ball(dark,0,62,0,7,29,7);ball(gold,0,87,0,9);
  for(const s of [-1,1]){
   bar(gold,[0,85,0],[s*16,109,0],1.3);ball(sun,s*16,109,0,3);
   for(const j of [-1,1]){
    const at=(u,h,w)=>[s*u,66+j*h,w];
    const U=51+17*j;
    leaf(at(0,0,0),at(25,55,-5),at(U,6,-7),at(U,49,-15),at(U*.66,20,9),ink,accent);
    leaf(at(8,5,2),at(27,43,1),at(U-8,10,0),at(U-3,41,-10),at(U*.66,20,11),petal,gold);
    ball(ink,...at(U*.66,20,12),9,10,4);ball(accent,...at(U*.66,20,15),6,7,3);
    if(detail)for(let i=0;i<6;i++)part('ball',sun,...at(U*i/8,7*i,-1),2,2,2)
   }
  }
  break
 }
 }
}
