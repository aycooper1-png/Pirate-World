// Street-scale emissaries. A colony, a collective mind or a stellar intelligence
// appears as a travelling bell, speaker or avatar rather than its entire habitat.
import {Group,Float32BufferAttribute,Vector3} from 'three';
const {sin,cos,PI}=Math,tau=2*PI;
const ink='#161431',steel='#334563',bone='#fff1c1',gold='#edac39',sun='#ffe890',ice='#4feafe',ruby='#fe4654',violet='#8964ed';
const sides=[-1,1];
export function alienResident(Batch,i,b,quality='balanced'){
 const B=new Batch(),group=new Group(),key=b.alien,lite=quality==='lite',rich=quality==='ultra';
 const count=lite?4:rich?8:5,phase=i*2.4,marks=[];
 // Tag contiguous batches of vertices. The clock, speech, eyes and gait
 // all animate in one draw even for an eight-armed speaker.
 function mark(mode=0,pivot=0,hue=0){
  while(marks.length<B.p.length)marks.push(mode,pivot,hue)
 }
 const gem=(c,x,y,z,w,h=w,d=w)=>B.part('ball',c,x,y,z,w,h,d);
 const orb=(c,x,y,z,w,h=w,d=w)=>B.part(lite?'ball':'round',c,x,y,z,w,h,d);
 function tube(color,start,end,r,q=r,n=count){
  const a=new Vector3(...start),axis=new Vector3(...end).sub(a).normalize();
  const u=new Vector3().crossVectors(axis,Math.abs(axis.y)>.88?new Vector3(1,0,0):new Vector3(0,1,0)).normalize();
  const v=new Vector3().crossVectors(axis,u),pt=(p,t,k)=>p.map((m,j)=>m+k*(u.getComponent(j)*cos(t)+v.getComponent(j)*sin(t)));
  let P=pt(start,0,r),Q=pt(end,0,q);
  for(let j=1;j<=n;j++){
   const R=pt(start,j*tau/n,r),S=pt(end,j*tau/n,q);
   B.tri(P,Q,R,color);B.tri(Q,S,R,color);P=R;Q=S
  }
 }
 function line(color,points,r,q=r,n=4){
  for(let j=1;j<points.length;j++){
   const d=(q-r)/(points.length-1);
   tube(color,points[j-1],points[j],r+(j-1)*d,r+j*d,n)
  }
 }
 function ring(c,at,w=.04,n=lite?14:24){
  // A ribbon follows each orbit. The cut edges pick up the local light.
  for(let j=0;j<n;j++){
   const a=j*tau/n,b=(j+1)*tau/n;
   B.tri(at(a,-w),at(a,w),at(b,w),c);B.tri(at(a,-w),at(b,w),at(b,-w),c)
  }
 }
 function iris(x,y,z,w){
  gem(ink,x,y,z,w,w*1.26,w);
  gem('#ffb243',x*1.055,y,z+w*.36,w*.82,w*.94,w*.84);
  gem(ink,x*1.09,y,z+w,.38*w,.81*w,.36*w);
  gem(bone,x*1.11,y+.39*w,z+1.19*w,.24*w);mark(3,y,.18)
 }
 // Draw a single skinned surface through a set of anatomical cross sections.
 // The rings use a transported frame so curved limbs never twist at bends.
 const normals=[];
 function loft(c,path,n=count+2,vertical=false){
  let last,axis=new Vector3(1,0,0);
  const centres=path.map(([x,y,z])=>new Vector3(x,y,z));
  for(let k=0;k<path.length;k++){
   const [x,y,z,w,d=w,col=c]=path[k];
   const t=vertical?new Vector3(0,1,0):centres[Math.min(path.length-1,k+1)].clone().sub(centres[Math.max(0,k-1)]).normalize();
   axis.addScaledVector(t,-axis.dot(t));
   if(axis.lengthSq()<.001)axis.set(0,0,1).cross(t);
   axis.normalize();
   const side=new Vector3().crossVectors(t,axis);
   const prev=path[Math.max(0,k-1)],next=path[Math.min(path.length-1,k+1)];
   const span=centres[Math.max(0,k-1)].distanceTo(centres[Math.min(path.length-1,k+1)])||1;
   const slope=(next[3]-prev[3])/span;
   const row=[];
   for(let j=0;j<n;j++){
    const a=tau*j/n,cs=cos(a),sn=sin(a);
    const p=centres[k].clone().addScaledVector(axis,cs*w).addScaledVector(side,sn*d);
    const normal=axis.clone().multiplyScalar(cs).addScaledVector(side,sn*w/Math.max(d,.001)).addScaledVector(t,-slope).normalize();
    row.push({p:p.toArray(),normal});
   }
   if(last){
    const start=B.p.length,values=[];
    function face(a,b,d){
     B.tri(a.p,b.p,d.p,col);
     for(const {normal:v} of [a,b,d])values.push(v.x,v.y,v.z)
    }
    for(let j=0;j<n;j++){
     const h=(j+1)%n;
     if(path[k-1][3])face(last[j],last[h],row[j]);
     if(w)face(last[h],row[h],row[j])
    }
    normals.push([start,values])
   }
   last=row
  }
 }
 // Curved split vanes, individually picked out with a bright leading edge.
 function quill(c,a,b,w,arch,side=0,edge=gold){
  const p=(u,r)=>a.map((v,k)=>v+(b[k]-v)*u+(k===1?arch*4*u*(1-u):0)+(k===side?r*w:0));
  let l=a,m=a,r=a;
  for(let j=1;j<=4;j++){
   const t=j/4,s=sin(t*PI),L=p(t,s),M=p(t,0),R=p(t,-s);
   M[2]+=.042*s;
   if(j>1){B.tri(l,m,M,c);B.tri(m,r,M,edge)}
   if(j<4){B.tri(l,M,L,c);B.tri(M,r,R,edge)}
   l=L;m=M;r=R
  }
 }
 let float=0;
 if(key==='velshari'||key==='skaari'){
  const v=key==='velshari',body=v?['#4b348d','#584698','#403887'][i%3]:['#283858','#34435c','#253053'][i%3];
  const deep=v?'#301559':'#151222',shine=v?'#b495fc':'#c68644',crest=['#f4432f','#fc5b1a','#b92443'][i%3];
  const n=lite?7:rich?14:10;
  loft(body,[[0,2.89,-1.96,0],[0,2.93,-1.62,.49,.41],[0,2.99,-.97,.68,.57],[0,3,0,.75,.64],[0,3,.88,.65,.52],[0,3.04,1.41,.43,.38],[0,3.08,1.63,0]],n);
  const head=v?2.08:2.29;
  loft(v?body:'#b84c24',[[0,2.99,.81,.59],[0,3.43,1.44,.433],[0,3.75,1.664,.346],[0,4.06,1.671,.308],[0,4.52,1.426,.271],[0,4.92,1.341,.262],[0,5.316,1.529,.26],[0,5.56,head-.21,.292],[0,5.7,head,.34]],n);
  for(let j=0;j<7;j++){
   const y=3.55+j*.286,z=[1.94,2.014,1.937,1.778,1.633,1.632,1.77][j];
   loft(v?gold:shine,[[0,y+.01,z-.18,.213,.14],[0,y,z,.187,.081],[0,y+.076,z+.045,.133,.046],[0,y+.14,z+.037,0]],5)
  }
  loft(body,[[0,5.65,head-.58,0],[0,5.73,head-.34,.37,.34],[0,5.76,head,.473,.44],[0,5.72,head+.36,.38,.34],[0,5.61,head+.63,.18,.21],[0,5.58,head+.72,0]],n);
  loft('#b58253',[[0,5.71,head+.29,.36,.23],[0,5.64,head+.63,.31,.212],[0,5.54,head+1.02,.221,.153],[0,5.45,head+1.34,.112,.103],[0,5.35,head+1.41,.068,.096,deep],[0,5.14,head+1.45,0,0,deep]],8);
  loft(v?deep:'#502526',[[0,5.51,head+.28,.32,.16],[0,5.42,head+.65,.3,.105],[0,5.365,head+1.08,.218,.085],[0,5.39,head+1.39,0]],6);
  for(let j=0;j<6;j++){
   const a=(v?-.52:.09)+j*(v?.255:.184);
   const end=[(j%2-.5)*.54,5.82+1.73*sin(a),head-.24-1.92*cos(a)];
   quill(crest,[0,5.81,head-.23],end,.125,.066,1,v?gold:'#8c2617');
   quill(gold,[0,5.91,head-.23],end,.095,.04,0,crest)
  }
  if(v){
   gem(gold,0,3.08,1.6,.3,.41,.17);mark();
   gem(ice,0,3.08,1.69,.23,.321,.16);mark(0,0,1.25)
  }else{
   loft(body,[[0,2.98,-1,.59],[0,3.09,-2.03,.43],[0,3.18,-3.61,.235],[0,3.24,-4.47,.088]],8);
   for(let j=0;j<13;j++){
    const z=1.01-j*.39,h=1.15-j*.053;
    quill(shine,[0,3.28,z],[0,3.41+h,z-.45],.128,.09,1,deep);
    if(j>3)tube(deep,[0,3.02+j*.018,z],[0,3.03+j*.018,z-.084],.585-(j-4)*.051)
   }
  }
  mark();
  for(const s of sides){
   iris(s*.414,5.86,head+.12,.142);
   for(let j=0;j<4;j++)quill(v?'#3264aa':deep,[s*.48,5.85,head],[s*.54,5.9-j*.214,head-.87+.097*j],.066,.02,1,v?ice:shine);
   for(let j=0;j<(v?7:17);j++){
    const h=j/(v?7:17),z=1.34-h*(v?1.6:4.3),height=v?4.37-.85*h:5.73-3.4*h;
    quill(v?'#9e2642':j%2?'#5b3b37':'#cc9063',[s*(.19+.29*h),3.28,z],[s*(.41+.27*h),height,z-1.26],.161,.23,1,j%2?deep:shine);
    if(!v){
     quill(steel,[s*.45,3.43,z],[s*(.98-.46*h),height-.8,z-1.68],.214,.213,1,j%3?deep:'#b88057');
     quill('#4279a7',[s*.65,3.32,z],[s*(1.16-.51*h),height-1.42,z-2.11],.198,.12,1,j%2?deep:'#75423a')
    }
   }
   if(v)orb('#5f317b',s*.58,3.46,1.14,.281,.283,.324);
   line(deep,[[s*.44,5.99,head-.08],[s*.51,6.04,head+.23],[s*.46,5.98,head+.42]],.056,.025);
   if(!v){
    for(let j=0;j<4;j++)tube(bone,[s*(.32-.023*j),5.49,head+.45+.126*j],[s*(.31-.023*j),5.32,head+.5+.126*j],.061,0,3);
    orb(steel,s*.67,3.37,.67,.34,.46,.46);
    gem('#778bb4',s*.81,3.48,.64,.25,.37,.38);
    line(deep,[[s*.14,3.51,-.51],[s*.77,3.22,-.51],[s*.7,2.73,-.51],[s*.23,2.39,-.51]],.09);
    for(let j=0;j<3;j++)ring(gold,(a,w)=>[s*.784,3.13+(.094+w)*sin(a),-.74-j*.245+(.094+w)*cos(a)],.033,10)
   }
   line(v?gold:deep,[[0,3,1.58],[s*.58,3.55,1],[s*.68,3.35,.55],[s*.77,3.01,.44],[s*.6,2.61,.6],[0,2.41,.84]],v?.046:.093);
   mark();
   if(v)for(let j=0;j<(lite?8:19);j++)gem([ice,'#f682ce',sun][j%3],s*(.764-.016*(j%7-2)**2),3+.24*sin(j*7),.54-(j%7)*.286,.051+.025*sin(j+1));
   mark(0,0,.73);
   for(const q of v?[-1,1]:[-1]){
    const z=v?q*1.12:-.27;
    const foot=[s*.66,.148,z-.14];
    loft(body,[[s*.48,2.96,z,v?.292:.428],[s*.58,2.63,z+.064,v?.339:.485],[s*.62,2.24,z+.29,v?.22:.364],[s*.67,1.81,z+.36,v?.158:.216],[s*.69,1.39,z+.11,.142,.14,deep],[s*.7,1.02,z-.21,.1],[s*.69,.79,z-.29,.108],[...foot,.095]],count+1);
    for(let j=0;j<5;j++){
     const t=j*.139;
     quill(v?'#50357d':'#275983',[s*(v?.819:.93),2.948-t,z+t*.4],[s*(v?.85:1.04),2.681-t,z-.722+t*.557],.119,.082,1,j%2?deep:shine)
    }
    gem(deep,...foot,.131,.135,.218);
    for(let j=-1;j<=1;j++)loft(v?deep:bone,[[...foot,.094],[foot[0]+j*.16,.133,z+.105,.068],[foot[0]+j*.293,.051,z+.39,0]],4);
    if(!v)loft(ink,[[...foot,.083],[s*.49,.32,z-.04,.131],[s*.48,.49,z+.124,.09],[s*.5,.41,z+.31,0]],5);
    mark(s*q,2.66)
   }
   const hand=[s*1.09,2.62+s*(v?.1:.266),2.53];
   loft(body,[[s*.45,3.38,1.31,.251],[s*.72,3.11,1.61,.169],[s*1.04,2.98,1.78,.19],[...hand,.082]],6);
   for(let j=0;j<5;j++){
    const t=j*.185;
    quill(v?'#345594':'#30638c',[s*1.166,2.96-.236*t,1.79+t],[s*1.309,2.79-.323*t,.946+t*1.64],.146,.069,1,j%2?deep:shine)
   }
   for(let j=-1;j<=1;j++){
    const x=hand[0]+j*.164,y=hand[1]+j*.128;
    loft('#29172a',[[...hand,.084],[x,y-.15,2.69,.081],[x,y-.43,2.76,.06],[x,y-.6,2.66,.046],[x,y-.54,2.42,0]],5)
   }
   mark(v?s*2:0,3.6)
  }
  for(let j=-2;j<=2;j++){
   const start=[0,2.97,v?-1.54:-4.21],end=[j*.472,v?1.38+.48*j:1.81+j*.234,(v?-4.73:-5.85)+j*j*.194];
   const c=v?['#382746','#a03959','#504688','#447dbc','#214b72'][j+2]:deep;
   quill(c,start,end,v?.158:.074,v?.469:.06,1,v?deep:'#ab7252');
   quill(c,start,end,v?.19:.113,v?.469:.06,0,v?deep:'#ab7252');
   if(v){
    gem(gold,...end,.071,.098,.064);
    for(const s of sides)gem('#16b7b4',end[0]+s*.074,end[1],end[2],.063,.071,.067)
   }
  }
  mark(7)
 }else if(key==='lumen'||key==='myco'){
  const bell=key==='lumen',h=bell?5:5.8,R=bell?2.01:2.86,H=bell?1.55:1.05;
  const core=bell?'#ffab2d':'#ff84b2',rim=bell?'#508ee1':'#7245ee',shade=bell?'#142e64':'#481267',edge=bell?'#6dbaff':'#ef72f8';
  const at=(a,r,y)=>[r*cos(a),y,r*sin(a)],N=lite?12:rich?24:18;
  float=bell?.22:0;
  // Umbrella shell, sunlit equator and luminous radiating underbell
  const cap=[[0,h+H,edge],[.31,h+.96*H,rim],[.59,h+.81*H,rim],[.83,h+.56*H,shade],[.97,h+.27*H,shade],[1,h,shade],[.99,h-.064,edge],[.76,h-.19,rim],[.44,h-.45,core],[.21,h-.55,bone],[0,h-.63,core]];
  loft(shade,cap.reverse().map(([r,y,c])=>[0,y,0,r*R,r*R,c]),N,true);
  mark(0,0,.28);
  ring(edge,(a,w)=>at(a,R+.018,h+w),.038,32);
  orb(core,0,h-.51,0,.577,.36,.577);
  mark(0,0,.92);
  if(bell){
   loft(core,[[0,h-.97,0,0],[0,h-.799,0,.565,.565,bone],[0,h-.599,0,1.083],[0,h-.326,0,1.552],[0,h-.14,0,1.764]],N,true);
   mark(0,0,1.04)
  }
  for(let j=0;j<N;j++){
   const a=tau*j/N,step=tau/N;
   if(bell){
    // Hexagonal membrane. Alternating half steps close each cell.
    const pt=(k,l)=>at(a+l*step,1.037*R*sin(.265+k*.412),h+1.036*H*cos(.265+k*.412));
    for(let k=0;k<3;k++){
     const f=.5*(k%2);
     line('#c38b60',[pt(k,f),pt(k+.34,f),pt(k+1,f+.5)],.018,.017,3);
     tube('#c38b60',pt(k+.34,f),pt(k+1,f-.5),.017,.017,3)
    }
    mark(0,0,.31)
   }
   const rib=at(a,R*.59,h-(bell?.61:.44));
   line(bell?'#704023':'#271032',[[0,h-(bell?.96:.71),0],at(a,.49,h-(bell?.846:.68)),rib,at(a-.134,R,h-.04)],.092,.022,4);
   tube(shade,rib,at(a+.134,R,h-.04),.041,.026,4);
   mark();
   gem(bell?sun:ice,...at(a,R*.85,h-.26),.069);
   gem(bone,...rib,.061);
   mark(0,0,1.12);
   if(bell){
    const outer=j%2===0,n=lite?8:14;
    const t=k=>at(a+(outer?1:-1)*k*.39,1.45-k/n*.98+.22*sin(k*.79),h-.22-k/n*(3.5+.65*cos(4*a)));
    if(lite&&!outer)continue;
    for(let k=0;k<n;k++){
     tube(outer?gold:sun,t(k),t(k+1),.022,.018,3);
     if(k%4===1)gem(sun,...t(k),.047)
    }
    gem(bone,...t(n),.074);
    mark(6,a,.63)
   }else{
    const p=[at(a,1.69,.045),at(a,.81,.59),at(a+.31,.42,1.26),at(a+.7,.37,2.49),at(a+.71,.55,3.89),rib];
    loft(j%3?shade:'#752b72',p.map((p,k)=>[...p,[.04,.24,.19,.15,.114,.064][k]]),4);
    line('#391548',[p[4],at(a+.53,1.15,4.41),at(a+.44,2.29,5.63)],.085,.023,3);
    mark();
    for(let k=0;k<4;k++)gem(k%2?ice:edge,...at(a+.37,.45+.26*cos(k*2),1.91+k*.92+sin(a*3)),.058);
    mark(0,0,.87)
   }
  }
  if(bell){
   for(let j=0;j<3;j++)ring(j===0?sun:gold,(a,w)=>at(a,1.14-j*.24+w,4.54-j*.24),.044);
   tube(sun,[0,4.52,0],[0,1.35,0],.046,.013);
   for(let j=0;j<5;j++)gem(bone,0,4.19-j*.66,0,.126,.174,.126);
   mark(0,0,.74)
  }else{
   loft(shade,[[0,0,0,1],[0,.81,0,.52],[0,2.76,0,.37],[0,4.34,0,.54],[0,5.4,0,1.13]],10);
   for(let j=0;j<6;j++){
    const a=j*tau/6,x=1.11*cos(a),z=1.11*sin(a),y=.53+.7*(j%2);
    loft(shade,[[x,.03,z,.134],[x,y,z,.058],[x,y+.12,z,.54,.54,rim],[x,y+.25,z,.396],[x,y+.354,z,0]],7)
   }
   mark();
   ring(edge,(a,w)=>at(a,3.09+w,6.13+.39*cos(a)),.022,36);mark(5,6.13,.69)
  }
 }else if(key==='stone'||key==='rem'){
  const ore=key==='stone',shell=ore?'#403736':'#171529',plate=ore?'#846957':'#464456',edge=ore?'#c69866':'#838999',light=ore?ice:ruby;
  const y=ore?2.08:3.92;
  // Individual raised scutes each have a keeled top plane and a shaded bevel.
  function shield(x,y,z,a,w,h,d){
   const p=(u,v,t)=>[x+u*w*cos(a)+v*h*sin(a),y-u*w*sin(a)+v*h*cos(a),z+t*d];
   const tip=p(0,.48,-1.1),peak=p(0,.63,-.18),front=p(0,0,1);
   for(const s of sides){
    const f=p(s,.09,.33),b=p(s*.92,.28,-.42),e=p(s*.9,-.11,-.43);
    B.tri(front,f,peak,s===1?plate:shell);
    B.tri(f,b,peak,s===1?plate:edge);
    B.tri(peak,b,tip,plate);
    B.tri(f,b,e,shell);B.tri(b,e,tip,ink)
   }
  }
  const size=ore?1.51:1.14,H=ore?1.04:.65;
  loft(shell,[[0,y,-2.15,0],[0,y,-1.39,size*.81,H*.68],[0,y,0,size,H],[0,y,1.04,size*.88,H*.85],[0,y,1.66,size*.48,H*.61],[0,y,1.82,0]],10);
  for(let j=-3;j<=3;j++){
   const dz=j*.52,k=1-.047*j*j;
   for(let m=-4;m<=4;m++){
    if(!ore&&m%2)continue;
    const a=m*.35+.106*(j%2);
    shield(sin(a)*size*k,y+cos(a)*k*H,j*.52,a,.36,.37,.54)
   }
   if(ore){
    const v=y+H*k;
    tube(plate,[0,v,dz],[0,v+.91-j*j*.053,dz-.62],.26,0,5);
    for(const s of sides)tube(light,[s*.33,v,dz],[s*.42,v+.41,dz-.32],.096,0,4)
   }
  }
  mark();
  for(const s of sides)for(let j=-1;j<=1;j++){
   const foot=[s*(ore?1.59:2.84-.64*j*j),.075,j*(ore?1.94:2.66)];
   const knee=[s*(ore?1.44:1.98-.42*j*j),ore?1.14:3.02,j*(ore?1.45:1.96)];
   const a=[s*.71,y-.27,j*.74],h=[s*(ore?1.37:1.49-.46*j*j),ore?1.77:2.22,j*(ore?1.32:1.58)],shin=[s*(ore?1.53:2.44-.55*j*j),ore?.47:1.78,j*(ore?1.64:2.31)];
   if(ore){
    loft(shell,[[...a,.43],[...h,.51],[...knee,.352],[...shin,.284],[...foot,.338]],7);
    for(const [x,y,z] of [h,knee,shin])shield(x+s*.29,y,z,s*1.22,.464,.346,.454);
    for(let d=-1;d<=1;d++)tube(plate,[foot[0]+d*.178,.19,foot[2]],[foot[0]+d*.25,.046,foot[2]+.53],.148,0,5)
   }else{
    tube(shell,a,h,.233,.141);tube(plate,h,knee,.172,.119);
    loft(steel,[[...knee,.1],[...knee.map((v,d)=>v*.75+shin[d]*.25),.224],[...shin,.12],[...foot,0]],6);
    for(const pt of [h,knee,shin])gem(shell,...pt,.18);
    for(const pt of [h,knee])gem(ruby,pt[0]+s*.156,pt[1],pt[2],.058,.08,.08)
   }
   mark(s*(j?1:-1),ore?1.98:2.28)
  }
  if(ore){
   loft(shell,[[0,2.38,1.1,.81,.58],[0,2.17,1.94,.662,.562],[0,1.94,2.51,.47,.33],[0,1.73,2.95,.25,.18],[0,1.37,3.19,.095],[0,1.06,3.16,0]],8);
   for(let j=0;j<4;j++){
    shield(0,2.84-j*.24,1.46+j*.437,0,.49-j*.074,.39,.44);
    tube(plate,[0,2.84-j*.24,1.46+j*.437],[0,3.56-j*.37,1.05+j*.43],.184,0)
   }
   for(const s of sides){
    loft(shell,[[s*.29,2,1.86,.319],[s*.41,1.67,2.42,.201],[s*.36,1.19,2.75,.114],[s*.31,.89,2.74,0]],6);
    for(let j=0;j<3;j++)shield(s*(.69-.087*j),2.43-j*.137,1.54+j*.309,s,.26,.31,.343);
    gem(ink,s*.486,2.07,2.39,.141,.126,.243);mark();
    gem(ice,s*.564,2.117,2.47,.081,.068,.124);mark(0,0,.87)
   }
  }else{
   line(steel,[[0,y+.43,0],[0,5.15,0],[.48,5.39,-.14]],.043);
   for(const s of sides)for(let j=0;j<3;j++){
    const x=s*(.784+j*.125),z=1.08-.51*j;
    gem(steel,x,y,z,.294);gem(ruby,x+s*.16,y,z+.138,.131)
   }
   tube(steel,[0,y,1.18],[0,y,1.87],.634,.53,12);
   tube(ink,[0,y,1.85],[0,y,1.89],.48,.48,12);
   ring(edge,(a,w)=>[(.486+w)*cos(a),y+(.486+w)*sin(a),1.89],.03);
   orb('#680620',0,y,1.79,.491,.491,.261);mark();
   orb(ruby,0,y,1.98,.31,.31,.169);gem(bone,0,y,2.13,.109);mark(0,0,1.3)
  }
 }else if(key==='thal'){
  float=.16;
  const blue=['#26285b','#343269','#263969'][i%3],vein='#6c8ac9';
  loft(blue,[[0,4.44,-2.21,0],[0,4.52,-1.89,.84,.719],[0,4.48,-.81,1.26,1.124],[0,4.18,0,1.13,.99],[0,3.93,.92,.691,.623],[0,3.54,1.43,.42,.369],[0,3.34,1.79,0]],lite?9:14);
  for(const s of sides){
   for(let j=0;j<4;j++){
    const k=.179+j*.182;
    line(vein,[[s*k,4.63-.378*k,1.13],[s*(k+.13),5.21-.543*k,.068],[s*(k+.24),5.58-.565*k,-.916],[s*(k+.059),5.22-.47*k,-1.84]],.041,.023,3);
    gem(j%2?ice:'#f26eff',s*(k+.24),5.58-.565*k,-.916,.068)
   }
   mark(0,0,.34);
   iris(s*.549,4.03,1.207,.184);
   line(vein,[[s*.18,3.95,1.539],[s*.664,4.19,1.23],[s*.945,4.26,.736]],.084,.044);
   mark()
  }
  // Eight continuous, tapering arms. Rear arms lift and front arms curl low.
  for(let j=0;j<8;j++){
   const a=j*tau/8+.34,h=1.83-1.41*sin(a),r=2.76+.54*cos(a*2);
   const pt=(r,y,k=0)=>[r*cos(a+k),y,r*sin(a+k)];
   const p=[[0,3.69,0],pt(.86,3.44),pt(1.63,3.05,.132),pt(r,2.01+.71*h,.21),pt(r+.69,h+.62,.33),pt(r+.77,h+.22,.47),pt(r+.48,h,.59),pt(r+.05,h+.21,.71),pt(r-.16,h+.52,.74)];
   // Cut the corners of each arm, interpolating its radius with the curve.
   const arm=p.map((v,k)=>[...v,[.46,.42,.349,.248,.172,.125,.096,.058,0][k]]);
   const path=[arm[0],arm[1]];
   for(let k=1;k<arm.length-1;k++){
    for(const t of [.23,.77])path.push(arm[k].map((x,d)=>x*(1-t)+arm[k+1][d]*t))
   }
   path.push(arm.at(-1));
   loft(blue,path,count+1);
   for(let n=1;n<7;n++){
    const [x,y,z]=p[n],w=.387-.048*n;
    gem('#d58668',x,y-w,z,w*.54,w*.27,w*.56);
    gem(n%2?sun:ice,x+w*.78*cos(a+.75),y+w*.61,z+w*.78*sin(a+.75),.081-.007*n)
   }
   mark(6,a,.23)
  }
 }else if(key==='arb'||key==='arch'){
  const law=key==='arb',skin=law?'#878696':'#437abb',coat=law?'#191933':'#275193',trim=law?'#cb9754':'#8cefff',edge=law?'#505775':'#508dd8';
  float=law?0:.147;
  const n=lite?8:12;
  // Waist and flared mantle, tall neck, wide temples and defined chin.
  loft(coat,[[0,2.39,0,.481,.384],[0,2.73,0,.56,.417],[0,3.28,0,.441,.357],[0,4.06,0,.817,.53],[0,4.39,0,.93,.43],[0,4.66,0,.427,.28],[0,4.78,0,.201,.177]],n,true);
  loft(law?ink:skin,[[0,4.49,0,.317],[0,5.21,.084,.177],[0,5.66,.16,.24]],8);
  loft(skin,[[0,5.29,.402,.043,.072],[0,5.41,.34,.207,.233],[0,5.7,.17,.397,.51],[0,5.91,.126,.459,.569],[0,6.18,.068,.476,.535],[0,6.42,.04,.392,.408],[0,6.584,.014,.226,.239],[0,6.638,0,0]],n,true);
  loft(law?edge:trim,[[0,5.66,.68,0],[0,5.84,.679,.071],[0,6.198,.606,.056],[0,6.47,.4,.065],[0,6.67,0,.043],[0,6.46,-.34,0]],5);
  if(law){
   loft(coat,[[0,.07,0,1.04,.77],[0,1.73,0,.73,.49],[0,2.83,0,.54,.42]],n,true);
   for(let j=0;j<12;j++){
    const a=j*tau/12;
    tube(j%3===0?trim:edge,[1.049*cos(a),.124,.774*sin(a)],[.553*cos(a),2.76,.425*sin(a)],.034,.02,4)
   }
  }
  mark(0,0,law?0:.33);
  for(const s of sides){
   for(let j=0;j<5;j++){
    const y=4.35-.294*j;
    line(trim,[[0,y-.24,.568-j*.036],[s*(.469-.056*j),y,.459-j*.032],[s*(.812-.09*j),y+.064,.104]],.029,.018,3)
   }
   line(law?gold:ice,[[s*.627,4.47,.36],[s*.174,4.239,.563],[0,3.762,.509],[0,2.46,.415]],.036);
   if(law){
    for(let j=0;j<3;j++){
     const y=4.55-j*.306;
     loft(j%2?ink:edge,[[s*.392,y-.093,0,.26,.35],[s*.773,y,0,.274,.51],[s*1.052,y+.06,0,.178,.374],[s*1.31,y+.41,.06,0]],7);
     line(trim,[[s*.391,y-.118,.26],[s*.76,y+.053,.51],[s*1.31,y+.41,.06]],.047,.012)
    }
    loft(ink,[[s*.29,4.47,-.072,.332,.37],[s*.443,4.996,-.172,.151,.373],[s*.55,5.36,-.327,0]],6);
    line(trim,[[s*.185,4.31,.471],[s*.405,4.88,.221],[s*.55,5.36,-.327]],.043,.024);
    line(trim,[[s*.129,5.51,.53],[s*.398,5.77,.432],[s*.617,6.04,-.237]],.02,.063,4);
    gem(edge,s*.444,6.019,.058,.114,.262,.304);
    gem('#131322',s*.236,5.892,.568,.207,.163,.121)
   }
   mark(0,0,law?0:.71);
   gem(law?sun:bone,s*.241,5.911,.671,law?.061:.101,.054,.041);mark(3,5.911,1.23);
   const hand=law?[s*1.546,2.798+.31*s,.751]:[s*1.996,2.671,.56];
   const elbow=[s*1.224,3.269,.123];
   loft(coat,[[s*.738,4.31,0,.229],[s*.976,4.166,0,.298],[...elbow,.169],[...hand.map((v,n)=>.58*v+.42*elbow[n]),law?.297:.207],[...hand,.142]],7);
   if(law)loft(coat,[[hand[0],1.338,.619,.302,.155],[hand[0],hand[1],.734,.225]],7);
   line(trim,[[s*.966,4.274,.237],[s*1.28,3.26,.303],[hand[0],hand[1],.93]],.028,.016);
   gem(skin,...hand,.173,.234,.16);
   for(let k=-1;k<=2;k++){
    const [x,y,z]=hand;
    loft(skin,[[x+.066*k,y-.061,z+.081,.045],[x+.093*k,y-.249,z+.15,.039],[x+.117*k,y-.33,z+.201,.021]],4)
   }
   mark(0,0,law?0:.531);
   if(!law){
    loft(coat,[[s*.246,2.62,0,.271],[s*.334,2.18,0,.28],[s*.398,1.541,.12,.17],[s*.444,1.139,0,.204],[s*.516,.318,0,.111]],7);
    gem(skin,s*.514,.28,.114,.137,.127,.29);
    line(ice,[[s*.124,2.479,.221],[s*.51,1.51,.186],[s*.507,.379,.113]],.029,.016,3);
    mark(s,2.59,.69);
    const at=(a,w)=>[(3.2+w)*cos(a),4.08+s*.946*cos(a)+.43*sin(a),(2.95+w)*sin(a)];
    ring(gold,at,.107,40);
    ring('#74523e',(a,w)=>{const p=at(a,.104);p[1]+=w;return p},.096,40);
    for(let j=0;j<24;j++){
     const a=j*tau/24;
     gem(ice,...at(a,.134),.052);
     if(j%2===0)tube(trim,at(a,.106),at(a,-.274),.028,.018,3)
    }
    mark(s*5,4.08,.29)
   }else if(s===1){
    tube(ink,[1.55,.07,.77],[1.55,5.39,.77],.069);
    for(const j of sides)loft(trim,[[1.55,4.666,.77,.061],[1.55+j*.319,5.066,.77,.083],[1.55+j*.217,5.466,.77,.067],[1.55+j*.386,5.917,.77,0]],5);
    mark();
    gem(ice,1.55,5.218,.77,.136,.286,.136)
   }
  }
  for(let j=0;j<4;j++)gem(ice,0,4.143-j*.458,.556-.032*j,.087,.172,.067);
  mark(0,0,.92)
 }else if(key==='choir'){
  float=.224;
  // Two broad solar streams anchor the filaments at phone resolution.
  for(const s of sides){
   const point=(u,r)=>{
    const a=4.98*u+(s<0?PI:0);
    return [(3.48*u+r)*cos(a),3.79+(3.48*u+r)*sin(a)*.79,.51*sin(a*2)+.33]
   };
   for(let j=0;j<54;j++){
    const u=j/54,v=(j+1)/54,w=.225*(1-u*.83);
    B.tri(point(u,w),point(u,-w),point(v,w),'#ff8d2c');
    B.tri(point(u,-w),point(v,-w),point(v,w),'#ffdf67')
   }
  }
  mark(4,3.79,1.4);
  orb(sun,0,3.79,0,.48);
  orb(bone,0,3.79,.242,.313);mark(0,0,1.73);
  // Woven luminous dust streams on a warped rotating surface. Counter-rotating
  // chords cross the main arms, so the vortex has depth from any direction.
  for(const sign of sides){
   const n=lite?8:rich?18:14,N=lite?30:48;
   for(let j=0;j<n;j++){
    const c=j%4===0?sun:sign===1?ice:j%3===0?'#bc59fe':'#387cdf';
    const p=(u,w)=>{
     const a=tau*j/n+u*(sign===1?4.03:-2.94),r=.141+u*3.38+w;
     return [r*cos(a),3.79+r*sin(a)*.864,r*.37*sin(2*a+u*4)]
    };
    for(let k=0;k<N;k++){
     const u=k/N,v=(k+1)/N,w=(j%4===0?.072:.034)*(1-.68*u);
     B.tri(p(u,w),p(u,-w),p(v,w),c);B.tri(p(v,w),p(u,-w),p(v,-w),c);
     if(k%9===0)gem(c,...p(u,.04),.044)
    }
   }
   mark(sign*4,3.79,1.16)
  }
 }else throw Error('Unknown visitor '+key);
 mark();
 const mesh=B.finish(),mat=mesh.material.clone();
 mat.flatShading=false;
 for(const [start,values] of normals)mesh.geometry.attributes.normal.array.set(values,start);
 const stride={value:0},blink={value:0},gesture={value:0},clock={value:0};
 mesh.geometry.setAttribute('motion',new Float32BufferAttribute(marks,3));
 mat.onBeforeCompile=shader=>{
  Object.assign(shader.uniforms,{stride,blink,gesture,clock,drift:{value:float},offset:{value:phase}});
  shader.vertexShader='attribute vec3 motion; varying float radiance; uniform float stride,blink,gesture,clock,drift,offset;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   float m=abs(motion.x), t=clock+offset, v=motion.y;
   float pulse=sin(2.7*t+position.y*1.9);
   radiance=motion.z*(.84+.23*pulse+.18*gesture);
   if(m==1.){
    float a=stride*motion.x;
    transformed.z+=a*max(0.,v-position.y);
    transformed.y+=max(0.,a)*.57*max(0.,1.-position.y/v);
   }else if(m==2.){
    transformed.z+=sign(motion.x)*stride*.47;
    transformed.y+=min(1.,gesture)*.22;
   }else if(m==3.){
    transformed.y=mix(position.y,v,blink);
   }else if(m==4.||m==5.){
    float a=sign(motion.x)*t*(m==4.?.91:.44);
    mat2 spin=mat2(cos(a),sin(a),-sin(a),cos(a));
    if(m==4.)transformed.xy=spin*(position.xy-vec2(0.,v))+vec2(0.,v);
    else transformed.xz=spin*position.xz;
   }else if(m==6.){
    float f=1.-smoothstep(.35,3.85,position.y);
    transformed.xz+=vec2(.24*sin(t*2.+v+position.y),.14*cos(t*2.+v))*f;
    transformed.y+=.16*cos(t*3.+v+position.x)*f;
   }else if(m==7.){
    transformed.x+=.14*sin(t*2.1)*max(0.,-position.z-1.);
   }else if(m==8.){
    transformed.xz*=1.+.14*sin(2.7*t);
    transformed.y+=.6*cos(2.7*t);
   }
   transformed.y+=drift*sin(1.67*t);
  `);
  shader.fragmentShader='varying float radiance;\n'+shader.fragmentShader.replace('#include <emissivemap_fragment>',`
   #include <emissivemap_fragment>
   totalEmissiveRadiance+=diffuseColor.rgb*radiance;
  `)
 };
 mesh.material=mat;mesh.castShadow=false;group.add(mesh);
 group.userData={stride,gesture,clock,blink,trade:['watch','courier','neighbor','neighbor','artisan','scholar'][i%6]};
 group.scale.setScalar((key==='choir'?.79:key==='arch'?.89:1)*(.91+.047*(i%4)));
 return group
}
