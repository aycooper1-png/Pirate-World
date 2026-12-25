// Painted botany. Each quadrant is a botanical cutting, rooted at (1/2, 0).
// The empty paper between stems is transparent, including in the shadow pass.
export function botanicalSheet(){
 const sheet=document.createElement('canvas');sheet.width=sheet.height=1024;
 const c=sheet.getContext('2d'),r=rand(52433);
 c.fillStyle='#fff';c.fillRect(0,1008,16,16);
 const ink=(v,w=0)=>'rgb('+v+','+(v-w)+','+(v-w*.75)+')';
 function blade(x,y,a,L,w,v,petal=false){
  c.save();c.translate(x,y);c.rotate(a);
  const curl=(r()-.5)*w*.47;
  c.beginPath();c.moveTo(0,0);
  c.bezierCurveTo(-w*.73,-L*.36,-w*(petal?.68:.36),-L*.86,curl,-L);
  c.bezierCurveTo(w*.57,-L*.83,w*.62,-L*.36,0,0);
  c.fillStyle=ink(v-27);c.fill();
  c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(curl*.32,-L*.51,curl,-L);
  c.bezierCurveTo(w*.57,-L*.83,w*.62,-L*.36,0,0);
  c.fillStyle=ink(v+22,petal?5:0);c.fill();c.restore()
 }
 function stem(x,y,u,v,w){
  c.strokeStyle=ink(78,14);c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()
 }
 for(let tile=0;tile<4;tile++){
  c.save();c.translate(tile%2*512,Math.floor(tile/2)*512);
  c.beginPath();c.rect(7,7,498,498);c.clip();
  if(tile===3){
   // A pinna peels away from the rachis and curls back in the trade wind.
   stem(256,512,256,10,7);
   for(const side of [-1,1])for(let j=0;j<38;j++){
    let t=(j+r()*.48)/39,x=256,y=494-t*455;
    const l=(46+166*Math.sin(t*3.14)**.7)*(1-.19*r()),h=(1.05-t)*-43-50*t-r()*39;
    const X=x+l*side;
    c.beginPath();c.moveTo(x,y+7);c.quadraticCurveTo(x+l*.57*side,y+h*.43,X,y+h);
    c.quadraticCurveTo(x+l*.56*side,y+h*.45-16,x,y-8);
    c.fillStyle=ink(132+r()*121);c.fill()
   }
   c.restore();continue
  }
  const buds=[],pine=tile===2,pink=tile===1;
  if(!pine){
   // A bent leader bearing lateral stems, each of which carries its own
   // alternate leaves. Keep skylights between adjacent sprays of leaves.
   const knots=[[256,511],[242,408],[267,317],[244,235],[260,149],[233,60]];
   for(let i=1;i<knots.length;i++)stem(...knots[i-1],...knots[i],7-i);
   for(let j=0;j<10;j++){
    let [x,y]=knots[1+Math.floor(j/2)];
    const a=(j%2?1:-1)*(1.34-.085*j+.27*(r()-.5)),L=(125+r()*91)*(j>=8?.32:1);
    if(j>7)y+=60;
    for(let k=0;k<4;k++){
     const u=x+Math.sin(a+k*.12)*L/4,v=y-Math.cos(a+k*.12)*L/4;
     stem(x,y,u,v,4-k*.8);
     const d=a+(k%2?1:-1)*(.35+.73*r()),l=27+53*r();
     const p=u+Math.sin(d)*l,q=v-Math.cos(d)*l;
     stem(u,v,p,q,2.3);
     for(let h=0;h<5;h++){
      const t=.15+h*.21;
      buds.push([u+(p-u)*t,v+(q-v)*t,d+(h%2?1:-1)*(h===4?.07:.53+r()*.88),31+25*r(),21+15*r()])
     }
     x=u;y=v
    }
   }
  }else{
  let X=256,Y=510;
   for(let i=0;i<12;i++){
   const t=i/12,x=258+13*Math.sin(t*5),y=466-36*i;
   stem(X,Y,x,y,10-7*t);X=x;Y=y;
   for(const side of [-1,1]){
    const L=194*(.7+.29*r())*(1-t**2.3);
    const rise=62*(.62+.58*r());
    let u=x,v=y;
    for(let j=1;j<=6;j++){
     const q=j/6,a=x+side*L*q,b=y-rise*(q*.63+q*q*.37)+9*Math.sin(q*3+i);
     stem(u,v,a,b,5-q*3);
     const dir=Math.atan2(a-u,v-b);
      for(let k=0;k<12;k++){
       const f=r();buds.push([u+(a-u)*f,v+(b-v)*f,dir+(k%2?1:-1)*(.24+r()*.94),22+36*r(),5+8*r()])
      }
     u=a;v=b
    }
   }
  }
  }
  buds.sort((a,b)=>b[1]-a[1]);
  for(const [x,y,a,l,w] of buds){
   const v=139+82*r()+26*(1-y/512);
   if(pink&&r()<.59){
    const size=13+12*r();
    for(let j=0;j<5;j++)blade(x,y,a+j*1.257,size,size*.91,v+14,true);
    c.fillStyle='#ffc585';c.beginPath();c.arc(x,y,3,0,6.29);c.fill()
   }else blade(x,y,a,l,w,pink?v-41:v)
  }
  c.restore()
 }
 return sheet
}

// All parts use the existing batched material. No camera-facing foliage.
// Near and distant trees share the same primary forks and endpoints.
export function growPainted(B,tint,type,style,fine,origin=[0,0,0],scale=1,seed=0,custom=null,bough=false){
 const {sin,cos,PI}=Math,r=rand(5384+style*751+seed*173);
 const pink=type==='sakura'||type==='candy',pine=type==='pine'||type==='snow',spire=type==='cypress',wet=type==='marsh',flat=type==='savanna',tall=type==='forest'||type==='cloudwood';
 const palm=type==='palm'||type==='canal'||type==='desert',thorn=type==='thorn';
 const bark=tint(pink?'#542c38':palm?'#996344':thorn?'#402f4d':'#593b34');
 const tones=custom||(
  palm?['#134139','#25743e','#7bbf35','#d3e44d']:
  pink?['#9f3f62','#eb789c','#ffc8d3','#fff4de']:
  type==='snow'?['#20435a','#528396','#d3edf4','#fffaff']:
  pine||spire?['#103941','#175c50','#3c9167','#94c968']:
  flat?['#6d4725','#9c7d22','#deac39','#ffde76']:
  type==='sky'||type==='gem'?['#243558','#267794','#46c9bf','#b6ffda']:
  type==='bamboo'?['#154637','#488340','#8fbd3c','#d6ec71']:
  [['#113a42','#226944','#70af38','#c8df62'],['#123d48','#257755','#52b864','#b7e36e'],['#712f29','#c25922','#ff9c28','#ffdf67'],['#123b44','#357048','#71a83b','#c7dd66'],['#193e53','#116655','#54af79','#bcdf86']][style%5]);
 const colors=tones.map(tint);
 const hue=t=>{t=Math.min(2.999,Math.max(0,t));return colors[t|0].clone().lerp(colors[(t|0)+1],t%1)};
 const at=(p,a,d,h)=>[p[0]+cos(a)*d,p[1]+h,p[2]+sin(a)*d];
 const mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
 function vertex(p,c){B.push(origin[0]+scale*p[0],origin[1]+scale*p[1],origin[2]+scale*p[2],c)}
 // Transport a transverse frame along the wood. Lobed rings flare into buttresses.
 function wood(line,width,n=5){
  const norm=v=>{const l=Math.hypot(...v)||1;return v.map(x=>x/l)};
  const cross=([a,b,c],[x,y,z])=>[b*z-c*y,c*x-a*z,a*y-b*x];
  // Hermite interpolation at the parent fork rounds the transition from
  // upward growth to a spreading limb. Secondary twigs stay inexpensive.
  if(fine&&n>=5&&line.length>=5){
   const points=[],radii=[];
   for(let j=1;j<line.length;j++){
    const p=line[j-1],q=line[j],a=line[Math.max(0,j-2)],b=line[Math.min(line.length-1,j+1)];
    points.push(p,p.map((v,i)=>(9*(v+q[i])-a[i]-b[i])/16));
    radii.push(width[j-1],.47*width[j-1]+.53*width[j])
   }
   line=points.concat([line.at(-1)]);width=radii.concat(width.at(-1))
  }
  let prev,binormal=[0,0,1];
  for(let j=0;j<line.length;j++){
   const p=line[j],left=line[Math.max(0,j-1)],right=line[Math.min(j+1,line.length-1)];
   const axis=norm(right.map((x,i)=>x-left[i]));
   if(Math.abs(axis[2])>.94&&!j)binormal=[1,0,0];
   const u=norm(cross(axis,binormal));binormal=norm(cross(u,axis));
   const ring=[];
   for(let i=0;i<n;i++){
    const a=i*2*PI/n+.039*j,rad=width[j]*(1+.103*sin(i*13.1+j*.31));
    const pos=p.map((x,k)=>x+rad*(u[k]*cos(a)+binormal[k]*sin(a)));
    const color=bark.clone().multiplyScalar(.95+.37*cos(a+.5)+.32*sin(15*i)+.18*j/line.length);
    ring.push([pos,color])
   }
   if(prev)for(let i=0;i<n;i++){
    const k=(i+1)%n;
    for(const pair of [prev[i],ring[i],ring[k],prev[i],ring[k],prev[k]])vertex(...pair)
   }
   prev=ring
  }
 }
 // A folded fan with its midrib following a quadratic curve. Roll each fan
 // around the stem so the crown has volume even when seen from below.
 function spray(p,ang,length,rise,width,roll,arch,tone,tile=0,steps=fine?2:1){
  const left=tile%2*.5,bottom=tile>1?0:.5;
  let prev;
  for(let i=0;i<=steps;i++){
   const t=i/steps,h=rise*t+arch*4*t*(1-t),q=at(p,ang,length*t,h);
   const row=[-1,1].map(side=>{
    const twist=roll+(t-.4)*.83*sin(ang*7),span=width*(tile<2?.68+.43*sin(PI*t):1);
    const a=at(q,ang+PI/2,side*span*.5*cos(twist),side*span*.5*sin(twist));
    return [a,hue(tone+.96*t+.13*side+.18*sin(t*PI)),left+(side>0?.5:tile===2?.019:0),bottom+t*.5]
   });
   if(prev){
    const start=B.p.length/3,uv=[];
    for(const [pt,col,u,v] of [prev[0],row[0],prev[1],prev[1],row[0],row[1]]){
     vertex(pt,col);uv.push(u,v)
    }
    (B.sprays??=[]).push([start,null,uv])
   }
   prev=row
  }
 }
 if(bough){
  for(let j=0;j<9;j++){
   const a=seed+j*2.4,reach=7+2*sin(j*13+seed),h=3+4*cos(a*5);
   const mid=at([0,0,0],a+.31,reach*.52,h*.42),tip=at([0,0,0],a,reach,h);
   wood([[0,0,0],mid,tip],[.92,.51,.065],4);
   for(let k=0;k<7;k++)spray(k%2?mid:tip,a+2.4*k,5.7,2.2+3*sin(k+j),6.6,.7*cos(k+j),.88,.8+.59*sin(a*6+k),pink?1:0)
  }
  return
 }
 const base=[0,-2,0],foot=[0,.25,0];
 function roots(w){
  if(!fine)return;
  for(let j=0;j<5;j++){
   const a=j*2.4+style+.52*r(),L=w*(1.48+r()*1.25);
   wood([[0,w*(1.88+r()),0],at(foot,a,w*.79,.45*w),at(foot,a+.17,L*.73,-.34*w),at(foot,a+.29,L,-1.3*w)],[w*.52,w*.59,w*.41,.19],5)
  }
 }
 if(palm){
  const head=[2.8,15,.36];
  wood([base,foot,[-.61,3,0],[-.69,6,.32],[0,10,.68],[1.46,13,.56],head],[1.2,.97,.74,.58,.54,.45,.38],fine?9:4);
  for(let j=0;j<15;j++){
   const a=j*2.4,L=10.8-3.6*(j/15)**2+sin(j)*1.3;
   spray(head,a,L,-6.4+j*.96,4.7+r(),sin(j)*.42,3.1+r()*1.35,.58+j*.087,3,fine?6:3)
  }
  for(let j=0;j<3;j++)B.part('ball','#986329',origin[0]+(2.8+cos(j*2)*.57)*scale,origin[1]+14.5*scale,origin[2]+(.36+sin(j*2)*.57)*scale,.54*scale,.75*scale,.54*scale)
  return
 }
 if(type==='bamboo'){
  for(let i=0;i<5;i++){
   const a=i*2.4,p=at(base,a,2.1,0),h=17+sin(i*7)*5,tip=at(p,a,2,h+2);
   const shoot=[p,mix(p,tip,.42),mix(p,tip,.76),tip];
   if(fine)for(let k=1;k<4;k++)B.bar('#609348',...shoot.slice(k-1,k+1),.26);
   else B.bar('#609348',p,tip,.26);
   for(let k=0;k<(fine?10:4);k++)spray(mix(p,tip,.61+.37*k/(fine?10:4)),a+k*2.4,4.3,1,2.7,sin(k),.66,1.2,2)
  }
  return
 }
 if(pine||spire){
  const H=spire?26:28;
  wood([base,foot,[.24,5,.1],[-.23,14,0],[.13,21,.2],[0,H,0]],[1.45,1.08,.86,.58,.31,.05],fine?8:4);
  roots(.93);
  const n=spire?36:42;
  for(let j=0;j<n;j++){
   const t=(j+.4*sin(j*17))/n,a=j*2.4+style+.38*sin(j*15),origin=[sin(t*5)*.15,(spire?3.3:6.1)+t*(H-(spire?4.3:7.1)),.08];
   const len=(spire?2.85*(.8+.22*sin(t*4)):7.44)*(1-.88*t**(spire?4:1))*(.91+.13*sin(j*17));
   const rise=spire?6.5*(1-t**4):-.41*len+2.13+.66*sin(j*9);
   const tone=(type==='snow'?1.12:.37)+.85*t+.22*sin(a);
   const dir=spire?.84:1;
   if(fine&&j<33)wood([origin,at(origin,a,len*.51,rise*.52-.45),at(origin,a,len*.91,rise*.88)],[.23*(1-t),.13*(1-t),.035],3);
   for(let s of [-1,1])spray(origin,a+s*.19,len*1.19,rise,len*(spire?1.13:.77)+1,s*dir*.59,-.38,tone,2);
   if(fine)for(let s of [-1,1])spray(at(origin,a,len*.43,rise*.42-.39),a+s*.65,len*.57,1+rise*.58,len*.46+.63,s*.41,.33,tone+.42,2)
  }
  return
 }
 const H=tall?24:wet?13:flat?15:pink?13:16,spread=flat?1.32:wet?.87:1;
 const turn=style*1.34+seed*.816,thick=tall?1.78:1.23;
 const path=[base,foot,at(foot,turn,.57,H*.19),at(foot,turn+.26,1.32,H*.37),at(foot,turn+1.04,1.24,H*.51),at(foot,turn+2.06,1.64,H*.68),at(foot,turn+2.35,2.25,H*.86),at(foot,turn+2,2.8,H)];
 wood(path,[1.53,1.28,.94,.76,.58,.43,.26,.05].map(t=>t*thick),fine?13:4);
 roots(thick);
 const branches=9;
 for(let j=0;j<branches;j++){
  const a=j*2.4+turn+.44*sin(j*81+seed),t=j/branches;
  const split=2.32+t*4.66,p=mix(path[split|0],path[(split|0)+1],split%1),reach=spread*(7.8-4*t*t+2.53*sin(j*3.7+turn));
  const h=H*(flat?.97:.67+.47*t)+1.29*sin(j*5.4+turn);
  const shoulder=at(p,a-.36*cos(j),reach*.14,(h-p[1])*.33);
  const bend=at(p,a-.28*sin(j*4+1),reach*.39,(h-p[1])*(.51+.11*sin(j*4+1)));
  const elbow=at(p,a+.118*cos(j*7),reach*.71,(h-p[1])*.78);
  const end=at(p,a,reach,h-p[1]);
  const R=thick*(.47-.28*t);
  wood(fine?[p,shoulder,bend,elbow,end]:[p,elbow,end],fine?[R*1.07,R*.78,R*.51,R*.31,.045]:[R,R*.5,.08],fine?5:3);
  if(wet&&j<4){
   // Prop roots bow out from low on the trunk and turn down into the bank.
   const start=mix(path[2],path[3],.17+.21*j),toe=at(foot,a+.35,3.4+.84*cos(j*3),-1.45);
   const control=at(start,a-.21,2.9+.44*sin(j*3),.26);
   const curve=t=>mix(mix(start,control,t),mix(control,toe,t),t);
   wood([start,curve(.28),curve(.54),curve(.79),toe],[.64,.47,.35,.27,.15],fine?5:3)
  }
  for(let k=-1;k<=1;k++){
   if(thorn&&!fine&&k!==0)continue;
   const start=k===0?end:k<0?bend:elbow,b=a+k*(.84+.37*sin(j*4.1))+.18*sin(j);
   const L=(k===0?1.57:3.31)+.69*cos(10*j+k);
   const tip=at(start,b,L,(k===0?1.22:h-start[1])+.75*sin(a+k));
   const knee=at(mix(start,tip,.52),b+1.57,.26,.22);
   if(fine||thorn)wood([start,knee,tip],[R*.33,R*.16,.012],3);
   if(thorn){
    for(const sign of [-1,1])wood([knee,at(tip,b+sign,1.45,2.25)],[.14,.02],3);
    if(fine&&j%2===0)B.part('ball','#ff994f',...tip,.36,.75,.36);
    continue
   }
   const shade=.46+.81*t+.26*cos(b)+.13*sin(j*5)+(+pink)*.23;
   const size=(flat?1.23:tall?1.19:1)*(.95+.16*sin(j*9+k));
   const count=fine?6:2;
   for(let q=0;q<count;q++){
    const d=b+q*2.4,toward=sin(j*1.72+k*2.36+q*6.91),up=q%3===1;
    const l=size*(up?2.67:3.65)*(fine?1:1.38);
    const lift=(up?2.78:.98)+toward*1.39;
    spray(fine?(q%2?tip:knee):mix(start,tip,.44),d,l,lift*(flat?.48:1),size*(fine?4.35:7.2),.78*cos(d*3+j),.76+.26*toward,shade+(up?.34:0),pink?1:0)
   }
   if(fine&&!flat){
    const twig=at(tip,b+.87,1.82,1.83+sin(a));
    wood([knee,twig],[.118,.012],3);
    spray(twig,b+.93,2.56,.37+sin(j),3.02,.81,.31,shade+.5,pink?1:0)
   }
   if(fine&&(wet||pink||type==='cloudwood')&&k!==0){
    const droop=wet?3.3:2.2,mid=at(tip,b,1.44,-.34),last=at(mid,b+.26,.75,-droop*.63);
    wood([tip,mid,last],[.067,.036,.01],3);
    for(let l=0;l<2;l++){
     const v=mix(mid,last,l*.88),dir=b+(l-.5)*1.6;
     spray(v,dir,1.36,-droop*(.53+.29*cos(j+l)),1.84,.5*sin(l),.19,shade-.07,pink?1:0)
    }
   }
  }
 }
}
