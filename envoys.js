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
 function plume(c,start,end,width,side=false){
  const mid=start.map((m,j)=>m*.54+end[j]*.46);
  const u=[...mid],v=[...mid];u[side?1:0]+=width;v[side?1:0]-=width;
  mid[side?0:1]+=.1;mid[2]+=.095;
  B.tri(start,u,mid,c);B.tri(start,v,mid,gold);B.tri(end,u,mid,c);B.tri(end,v,mid,c)
 }
 function iris(x,y,z,w){
  gem(ink,x,y,z,w,w*1.26,w);
  gem('#ffb243',x*1.055,y,z+w*.36,w*.82,w*.94,w*.84);
  gem(ink,x*1.09,y,z+w,.38*w,.81*w,.36*w);
  gem(bone,x*1.11,y+.39*w,z+1.19*w,.24*w);mark(3,y,.18)
 }
 let float=0;
 if(key==='velshari'||key==='skaari'){
  const trader=key==='velshari',body=trader?['#6233aa','#4254ac','#7331ac'][i%3]:['#ad5727','#b5662a','#914530'][i%3];
  const trim=trader?'#24b5ca':'#ffbc3b',crest=['#fc3c38','#fd5834','#b71742'][i%3];
  orb(body,0,2.84,0,.82,.93,1.43);
  orb(trim,0,3.35,.68,.73,.97,.82);
  tube(body,[0,3.42,.69],[0,4.65,.75],.58,.36);
  tube(body,[0,4.53,.75],[0,5.12,1.23],.34,.5);
  for(let j=0;j<5;j++)gem(trader?bone:gold,0,3.79+j*.25,1.18+.021*j*j,.41-j*.022,.24,.22);
  orb(body,0,5.28,1.28,.56,.58,.76);
  if(trader){
   tube(bone,[0,5.21,1.69],[0,5.12,2.34],.35,.155,7);
   tube(gold,[0,5.13,2.31],[0,4.86,2.38],.17,0);
   gem(gold,0,3.45,1.54,.43,.48,.17);gem(ice,0,3.47,1.67,.31,.35,.13)
  }else{
   tube(body,[0,5.21,1.51],[0,5.12,2.64],.48,.29,8);
   gem(ink,0,5.12,2.62,.28,.18,.16);
   gem('#6e3425',0,4.87,2.05,.39,.19,.68);
   for(let j=0;j<7;j++)plume(j%2?gold:body,[0,3.23,.44-j*.23],[0,4.93-j*.19,-.4-j*.24],.2)
  }
  for(let j=-3;j<=3;j++){
   plume(j%2?crest:gold,[0,5.53,1.25],[j*.26,6.76-Math.abs(j)*.24,-.18+.13*j],.18)
  }
  mark();
  for(const s of sides){
   iris(s*.435,5.39,1.53,.225);
   if(!trader){
    for(let j=0;j<5;j++)tube(bone,[s*.29,5.06,1.85+.15*j],[s*.32,4.88,1.87+.15*j],.064,0,3);
    orb(steel,s*.72,3.72,.63,.45,.51,.61);
    gem(gold,s*.88,3.7,.73,.37,.42,.49)
   }
   line(gold,[[0,3.42,1.46],[s*.65,3.87,.82],[s*.76,3.38,-.45]],.105);
   for(let j=0;j<5;j++)gem(j%2?gold:trim,s*(.79-j*j*.015),2.92,-.18*j,.12);
   mark();
   for(const q of trader?[-1,1]:[-1]){
    const a=[s*.51,2.72,q*.84],k=[s*.67,1.89,q*.84+.39],h=[s*.65,.86,q*.84-.19],foot=[s*.7,.22,q*.84+.15];
    if(!trader){for(const p of [a,k,h,foot])p[2]+=.74}
    tube(body,a,k,trader?.29:.47,.22);gem(gold,...k,.24);
    tube(trader?body:gold,k,h,.19,.14);
    tube(steel,h,foot,.13,.18);
    gem(body,...foot,.22,.19,.32);
    for(let j=-1;j<=1;j++)tube(bone,foot,[foot[0]+j*.21,.035,foot[2]+.59],.11,0,4);
    mark(s*q,2.68)
   }
   const wrist=[s*.74,2.82,1.87];
   line(body,[[s*.64,3.67,.74],[s*.98,2.96,1.21],wrist],.185,.1);
   gem(gold,...wrist,.165);
   for(let j=-1;j<=1;j++)tube(bone,wrist,[wrist[0]+j*.15,2.73+j*.07,2.24],.082,0,4);
   mark(s*2,3.6)
  }
  if(!trader){
   tube(body,[0,3.01,-.8],[0,2.3,-4.4],.6,.09);
   for(let j=0;j<5;j++)gem(ink,0,3.1-j*.165,-1.3-j*.58,.49-j*.08,.37-j*.045,.14);
   line(steel,[[-1.74,2.3,1.81],[2.3,3.55,1.92]],.098);
   for(let j=0;j<4;j++)gem(ice,1.39+j*.17,3.26+.055*j,1.89,.11,.23,.22);
   tube(sun,[2,3.45,1.91],[3,3.79,1.95],.23,0)
  }
  mark();
  for(let j=-2;j<=2;j++){
   const x=j*.66,z=(trader?-3.73:-5.44)+Math.abs(j)*.29,y=trader?1.28+j*j*.19:2.15;
   plume([trim,crest,body,gold,trim][j+2],[0,2.9,trader?-.89:-3.67],[x,y,z],.43);
   if(trader){gem(gold,x*.84,y+.33,z+.47,.32,.18,.33);gem(trim,x*.84,y+.43,z+.47,.23,.17,.24)}
  }
  mark(7)
 }else if(key==='lumen'){
  float=.29;
  const pink=['#f76fa5','#bb6ede','#ec72d7'][i%3];
  orb(pink,0,4.87,0,1.52,1.58,1.52);
  orb('#ffbb62',0,4.31,0,1.49,.88,1.49);mark(0,0,.36);
  const at=(a,j)=>{const r=1.58*sin(.19+j*.44);return [r*cos(a),4.87+1.58*cos(.19+j*.44),r*sin(a)]};
  for(let j=0;j<10;j++){
   const a=tau*j/10;
   for(let n=0;n<4;n++)line(gold,[at(a,n),at(a+.314,n+1),at(a+.628,n)],.032,.032,3);
   const x=1.42*cos(a),z=1.42*sin(a),h=1.17+.72*sin(7*a);
   gem(pink,x,4.09,z,.35,.53,.35);gem(sun,x,3.77,z,.192);
   mark(0,0,.57);
   if(lite&&j%2)continue;
   line(pink,[[x,3.96,z],[x*1.18,2.64,z*1.18],[x,h,z]],.038,.02,3);
   gem(j%2?ice:sun,x,h,z,.13,.24,.13);mark(6,a,.68)
  }
  for(let j=0;j<5;j++){
   const w=.8-.106*j;
   orb(j%2?pink:violet,0,3.66-j*.61,0,w,.53,w);
   gem(sun,0,3.47-j*.61,0,w,.18,w)
  }
  mark(0,0,.44);
  ring(ice,(a,w)=>[(1.83+w)*cos(a),4.7+.31*sin(a),(1.83+w)*sin(a)]);mark(8,4.7,1)
 }else if(key==='stone'||key==='rem'){
  const ore=key==='stone',shell=ore?['#554957','#595263','#394b5f'][i%3]:ink;
  const light=ore?ice:ruby;
  orb(shell,0,2.29,0,1.45,ore?1.44:.86,1.79);
  for(let j=-2;j<=2;j++){
   const y=2.74-j*j*.102,z=j*.58;
   orb(j%2?steel:shell,0,y,z,1.56-.093*j*j,ore?1.24:.65,.68);
   if(ore)tube(light,[0,y+.87,z],[0,y+2.14-.18*j*j,z-.29],.37,0);
   else for(const s of sides)gem(ruby,s*(1.51-.11*j*j),y,z,.08,.13,.23)
  }
  mark();
  for(const s of sides)for(let j=-1;j<=1;j++){
   const foot=[s*(ore?1.43:2.15),.15,j*1.6];
   const k=[s*(ore?1.52:2.04),ore?1.46:2.97,j*1.58],h=[s*(ore?1.62:2.58),.76,j*1.86];
   tube(shell,[s*.91,2.35,j],k,.45,ore?.42:.226);
   tube(steel,k,h,ore?.48:.23,ore?.42:.09);
   tube(shell,h,foot,ore?.35:.139,ore?.29:.036);
   gem(light,...k,.262);
   gem(shell,...foot,ore?.47:.127,.21,.45);mark(s*(j?1:-1),2.48)
  }
  if(ore){
   tube(shell,[0,2.53,1.09],[0,1.68,2.48],.87,.54,9);
   gem(steel,0,1.83,2.39,.76,.62,.51);
   for(const s of sides)tube(bone,[s*.52,1.84,2.33],[s*.12,1.36,3.25],.32,0);
   for(let n=-1;n<=1;n++)gem('#ff971f',n*.38,2.11-.09*n*n,2.71,.132);
   mark(0,0,.18)
  }else{
   line(steel,[[0,3.09,0],[0,3.87,0],[.56,4.49,-.21]],.075);
   gem(ruby,.56,4.49,-.21,.15);
   orb(steel,0,2.43,1.66,.79,.77,.51);mark();
   gem(ruby,0,2.43,2.02,.55,.55,.31);gem(bone,0,2.43,2.29,.25,.25,.12);
   for(const s of sides)for(let n=0;n<3;n++)gem(ruby,s*(.71+.22*sin(n*1.55)),2+n*.45,1.64,.135);
   mark(0,0,1.1)
  }
 }else if(key==='myco'){
  const cap=['#5a238f','#8637ae','#5126ae'][i%3];
  tube('#d5a0ed',[0,.28,0],[.23,2.47,0],.64,.36,9);
  tube('#ecdafa',[.23,2.46,0],[0,4.7,0],.37,.66,9);
  orb('#b989ec',.17,3.5,0,.83,.32,.83);
  orb(violet,0,4.79,0,2.29,.51,2.29);mark(0,0,.26);
  const pt=(j,r,h)=>[r*cos(j*tau/16),h,r*sin(j*tau/16)];
  for(let j=0;j<16;j++){
   const top=[0,6.72,0],a=pt(j,1.41,6.27),d=pt(j+1,1.41,6.27),u=pt(j,2.45,4.78+.19*sin(j*PI/2)),v=pt(j+1,2.45,4.78+.19*sin((j+1)*PI/2));
   B.tri(top,a,d,cap);B.tri(a,d,v,cap);B.tri(u,v,a,cap);B.tri(u,v,[0,4.54,0],j%2?violet:'#fc9efa');mark();
   line('#f4a5fd',[top,a,u],.034,.062,3);
   gem(bone,...pt(j,1.69,4.47),.08,.19,.08);
   mark(0,0,.81);
   if(j%2)continue;
   line('#eed4ff',[[0,1,0],pt(j,1.02,.49),pt(j+.4,1.77,.17)],.23,.018);
   mark(j%4===0?1:-1,1)
  }
 }else if(key==='thal'){
  float=.17;
  const blue=['#445cce','#5832be','#344a95'][i%3];
  orb(blue,0,3.61,0,1.37,1.86,1.27);
  orb(violet,0,2.93,0,1.36,.93,1.38);
  tube(blue,[0,2.82,1.16],[0,2.4,1.83],.318,.221);
  for(let j=-3;j<=3;j++)gem(ink,j*.286,3.01,1.36-j*j*.041,.08,.13,.085);
  mark();
  for(let j=0;j<8;j++){
   const a=j*PI/4,pt=(r,h,k=0)=>[r*cos(a+k),h,r*sin(a+k)];
   for(let k=0;k<4;k++)gem([ice,sun,'#ff9561'][k%3],...pt(1.34-.042*k*k,3.54+.42*k,.17*cos(k)),.134);
   mark(0,0,.62);
   const h=.34+.25*(j%2);
   const p=[[0,2.87,0],pt(1.22,1.83),pt(1.68,h+.27,.16),pt(2.33,h,.31),pt(2.69,h+.76,.46),pt(2.38,h+1.15,.62)];
   line(blue,p,.42,.067,count);
   for(let n=1;n<5;n++)gem(n%2?gold:ice,p[n][0],p[n][1]+.08,p[n][2]+.12,.14);
   mark(6,a,.17)
  }
 }else if(key==='arb'||key==='arch'){
  const law=key==='arb',skin=law?'#9baab8':'#7ddaff',coat=law?ink:'#3a8ad6',trim=law?ice:bone;
  float=law?0:.18;
  tube(coat,[0,law?.24:2.32,0],[0,4.52,0],law?1.07:.52,.7,10);
  gem(coat,0,4.3,0,1.09,.49,.57);
  tube(skin,[0,4.31,0],[0,5.38,0],.21,.28);
  orb(skin,0,5.73,0,.59,.91,.73);mark(0,0,law?0:.46);
  for(const s of sides){
   line(trim,[[s*.63,4.45,.31],[0,3.66,.67],[s*.46,2.58,.67],[s*.32,law?.3:2.49,law?1:.69]],.041);
   if(law){
    plume(steel,[s*.48,4.23,0],[s*.92,5.28,-.35],.39);
    line(ice,[[s*.19,4.96,.31],[s*.26,4.61,.36],[s*.58,4.37,.44]],.04);
    gem(steel,s*.46,5.98,-.17,.186,.52,.56);
   }
   mark(0,0,law?.08:.67);
   gem(law?'#080b1e':bone,s*.268,5.61,.57,.231,.324,.17);
   gem(ice,s*.31,5.71,.69,.071);mark(3,5.61,law?.09:1);
   const hand=[s*1.39,3.83+s*.16,.88];
   line(law?steel:skin,[[s*.65,4.29,0],[s*1.03,3.33,0],hand],.24,.116,count);
   gem(skin,...hand,.221,.18,.24);
   for(let n=-1;n<=2;n++)tube(skin,hand,[hand[0]+n*.12,hand[1]+.39,.94+.063*n],.064,.048,3);
   if(!law){
    ring(gold,(a,w)=>[(2.43+w)*cos(a)+s*1.19*sin(a),3.58+(3.42+w)*sin(a),s*1.44*cos(a)],.069,32);
    for(let n=0;n<9;n++)gem(ice,2.43*cos(n*.698)+s*1.19*sin(n*.698),3.58+3.42*sin(n*.698),s*1.44*cos(n*.698),.12);
    mark(5*s,3.58,.6);
    line(skin,[[s*.24,2.57,0],[s*.36,1.51,.18],[s*.34,.31,0]],.26,.113,count);
    gem(ice,s*.34,.28,.12,.15,.11,.32);mark(s,2.57,.61)
   }else if(s===-1){
    tube(ink,[-1.39,.15,.88],[-1.39,5.25,.88],.079);
    gem(ice,-1.39,5.53,.88,.31);
    for(const j of sides)line(gold,[[-1.39,4.91,.88],[-1.39+j*.46,5.53,.88],[-1.39,6.16,.88]],.054);
    mark()
   }else{
    line(ice,[[1.04,4.72,.88],[1.73,4.72,.88],[1.39,5.32,.88],[1.04,4.72,.88]],.061);
    mark(2,4.35,.35)
   }
  }
  if(law){
   ring(ice,(a,w)=>[(1.31+w)*cos(a),5.63+(1.31+w)*sin(a),-.82]);
   for(let j=0;j<13;j++)gem(ice,1.51*cos(j*tau/13),5.63+1.51*sin(j*tau/13),-.82,.087);
   mark(4,5.63,.53)
  }
 }else if(key==='choir'){
  float=.32;
  orb(sun,0,3.95,0,.94);orb(bone,0,3.95,.27,.73);mark(0,0,1.22);
  for(let j=0;j<(lite?4:rich?8:6);j++){
   const c=[sun,ice,violet,gold][(j+i)%4],phase=j*tau/(lite?4:rich?8:6);
   const pt=(u,v)=>[(u+v)*cos(phase+u*1.61),3.95+(u+v)*sin(phase+u*1.61),.71*sin(u*2+j)];
   for(let m=0;m<16;m++){
    const u=.37+m*.146,h=u+.146,w=(16-m)*.018;
    B.tri(pt(u,w),pt(h,w),pt(h,-w),c);B.tri(pt(u,w),pt(h,-w),pt(u,-w),c);
    if(m%4===3)gem(c,...pt(u,w+.35),.087)
   }
   mark(4,3.95,.88)
  }
  for(const s of sides)ring(ice,(a,w)=>[(2.74+w)*cos(a),3.95+s*1.74*cos(a)+(.58+w)*sin(a),2.22*sin(a)],.037);
  mark(5,3.95,.52)
 }else throw Error('Unknown visitor '+key);
 mark();
 const mesh=B.finish(),mat=mesh.material.clone();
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
