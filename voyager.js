// The wayfarer's gold compass is repeated on the stern and the sail.
const {PI,sin,cos}=Math, tau=2*PI;
const gold='#ffbe3f',sun='#fff2a3',ink='#121733',blue='#1d4265',silk='#f32c23';
const leather='#6a3026',oak='#a1502e',teal='#197d85',linen='#fff1c7';
function quad(B,a,b,c,d,col){B.tri(a,b,c,col);B.tri(c,d,a,col)}
function compass(B,point,r){
 for(let i=0;i<8;i++){
  const a=i*PI/4,at=(a,h)=>point(sin(a)*r*h,cos(a)*r*h);
  B.tri(at(a-.39,.31),at(a,i%2?.68:1),at(a,0),sun);
  B.tri(at(a,0),at(a,i%2?.68:1),at(a+.39,.31),gold)
 }
}
// Cloth deforms about its sewn edge, always relative to its rest positions.
function flutter(group,B,flag){
 const mesh=B.finish();group.add(mesh);
 const p=mesh.geometry.attributes.position,rest=p.array.slice();
 mesh.frustumCulled=false;
 group.userData.tick=(t,walking)=>{
  if(!group.visible)return;
  const phase=t*(walking?8:4);
  for(let j=0;j<p.count;j++){
   const x=rest[j*3],y=rest[j*3+1],z=rest[j*3+2];
   const f=flag?-x/6:(-.58-z)/3;
   const wave=sin(phase-6*f)*f;
   if(flag)p.setXYZ(j,x,y+.24*wave,z+.73*wave);
   else p.setXYZ(j,x+.38*wave,y+.23*wave+(walking?.7:0)*f,z)
  }
  p.needsUpdate=true;mesh.geometry.computeVertexNormals()
 }
}

export function character(Batch,T){
 const group=new T.Group(),legs=[],arms=[];
 const B=new Batch();
 B.part('round',ink,0,5.3,0,1.08,1.08,1.07);
 B.part('cliff',blue,0,3.2,0,.83,2.23,.7);
 B.part('cliff',ink,0,2.39,0,.91,.88,.77);
 B.part('cylinder',gold,0,2,0,.9,.13,.77);
 B.part('cylinder',leather,0,2.8,0,.85,.37,.74);
 B.part('box',gold,0,2.8,.72,.51,.34,.16);
 B.part('box',leather,0,2.8,.82,.29,.17,.1);
 B.bar(leather,[-.55,4.1,-.48],[.71,2.84,-.58],.14);
 B.part('box',oak,.63,2.76,-.6,.78,.82,.54,-.34);
 B.part('box',leather,.63,2.95,-.65,.81,.4,.59,-.34);
 B.part('ball',gold,.74,2.8,-.94,.13,.13,.09);
 B.part('cylinder',silk,0,4.24,0,.94,.52,.91);
 B.part('cylinder','#c8152b',0,4.09,0,.95,.18,.91);
 B.part('round',silk,.6,4.29,-.7,.41,.39,.41);
 for(const s of [-1,1]){
  B.part('round',sun,s*.4,5.29,.98,.135,.25,.095);
  B.bar(gold,[s*.15,3.94,.68],[s*.31,3.06,.72],.037);
  for(let j=0;j<3;j++)B.part('ball',gold,s*.22,3.81-j*.3,.72,.07,.07,.07);
  B.part('ball',gold,s*.74,4,0,.39,.2,.44);
  B.tri([s*.07,2.4,-.71],[s*.57,1.36,-1.01],[s*.85,2.53,-.39],blue);
  const l=new Batch();
  l.bar(ink,[0,0,0],[s*.16,-2.08,0],.268);
  l.part('cylinder',leather,s*.15,-1.59,0,.32,.91,.34);
  l.part('cylinder',gold,s*.15,-1.19,0,.36,.13,.37);
  l.part('ball',leather,s*.16,-1.96,.18,.43,.34,.63);
  l.part('ball',ink,s*.16,-2.14,.18,.43,.15,.64);
  const leg=l.finish();leg.position.set(s*.34,2.26,0);legs.push(leg);group.add(leg);
  const a=new Batch();
  a.bar(blue,[0,0,0],[s*.55,-1.57,0],.286);
  a.bar(gold,[s*.44,-1.25,0],[s*.5,-1.42,0],.334);
  a.part('ball',leather,s*.57,-1.73,0,.36,.42,.38);
  const arm=a.finish();arm.position.set(.55*s,4.05,0);arms.push(arm);group.add(arm)
 }
 // A curled three-corner brim edged in brass, with a kingfisher plume.
 B.part('cliff',ink,0,6.41,0,1.24,1.07,1.18);
 B.part('cylinder','#b31f30',0,6.17,0,1.24,.39,1.18);
 const brim=(a,f,h=0)=>{
  const fold=.5+.5*cos(3*a);
  const r=.86+f*(1.17-.48*fold);
  return [r*sin(a),5.94+h+.68*f*f*fold,r*cos(a)]
 };
 for(let j=0;j<36;j++){
  const a=tau*j/36,b=tau*(j+1)/36;
  for(const f of [.5,1])quad(B,brim(a,f-.5),brim(b,f-.5),brim(b,f),brim(a,f),f<1?blue:ink);
  quad(B,brim(a,1),brim(b,1),brim(b,1,.1),brim(a,1,.1),gold)
 }
 for(const s of [-1,1]){
  B.part('ball',blue,0,6.38,s*1.37,.44,.47,.15);
  compass(B,(x,y)=>[x,6.38+y,s*1.55],.42)
 }
 const stem=[-.81,6.24,-.68],tip=[-2.18,7.96,-.46],knee=[-1.37,7.35,-.59];
 B.bar(gold,stem,knee,.057);
 B.tri(stem,[-1.78,6.92,-.75],knee,'#18bdc4');
 B.tri(knee,[-1.93,7.31,-.8],tip,'#20ced1');
 B.tri(stem,[-1.15,7.48,-.44],knee,teal);
 B.tri(knee,[-1.15,7.48,-.44],tip,'#b0fff9');
 group.add(B.finish());
 const scarf=new Batch();
 for(const s of [-1,1]){
  const at=(u,v)=>[.6+u*(s===1?2.66:.99),4.26-.98*u+.13*sin(u*7)+v*(1-u*.42)-(s<0?.38*u:0),-.68-u*(s===1?2.25:2.9)];
  for(let i=0;i<10;i++){
   const a=i/10,b=(i+1)/10;
   quad(scarf,at(a,-.33),at(a,.33),at(b,.33),at(b,-.33),i===8?gold:s===1?silk:'#c8192a')
  }
 }
 flutter(group,scarf,false);
 return {group,legs,arms}
}

export function ship(Batch,T){
 const group=new T.Group(),B=new Batch();
 // Width, freeboard and sheer vary independently along the keel.
 const ribs=[[-8.6,2.25,3.1],[-7,3.1,2.5],[-4.5,3.65,2],[-1,3.88,1.85],[2.9,3.7,1.96],[5.7,2.83,2.42],[8,1.35,3.18],[9,0,3.85]];
 const hull=(i,s,h)=>{
  const [z,w,y]=ribs[i];
  return [s*w*(.62+h*.38),-1.3+h*(y+1.3),z]
 };
 const bands=[leather,oak,leather,oak,gold,blue,blue,gold];
 for(let i=0;i<ribs.length;i++){
  for(const s of [-1,1]){
   if(i){
    for(let j=0;j<8;j++)quad(B,hull(i-1,s,j/8),hull(i,s,j/8),hull(i,s,(j+1)/8),hull(i-1,s,(j+1)/8),bands[j]);
    const cap=(i,h)=>{const p=hull(i,s,1);p[1]+=h;return p};
    B.bar(blue,cap(i-1,0),cap(i-1,1.02),.127);
    B.bar(oak,cap(i-1,1),cap(i,1),.145);
    B.bar(gold,cap(i-1,.5),cap(i,.5),.053)
   }
  }
  if(i)quad(B,hull(i-1,-1,1),hull(i-1,1,1),hull(i,1,1),hull(i,-1,1),i%2?'#ce8044':'#b96935');
  else for(let j=0;j<8;j++)quad(B,hull(0,-1,j/8),hull(0,1,j/8),hull(0,1,(j+1)/8),hull(0,-1,(j+1)/8),bands[j])
 }
 // Stern gallery and lanterns
 B.part('box',blue,0,3.56,-6.58,4.64,3.33,3.95);
 B.part('box',gold,0,5.13,-6.58,5.21,.31,4.5);
 B.part('roof',teal,0,5.93,-6.58,4.02,1.36,3.47);
 for(const s of [-1,1]){
  for(const u of [.88,1.71]){
   B.part('box',sun,s*u,4.04,-8.59,.67,1.21,.12);
   B.part('box',gold,s*u,4.03,-8.68,.78,.093,.08);
   B.part('box',sun,s*2.36,4.05,-7+1.57*(u-1.3),.09,1.14,.84)
  }
  B.part('box',gold,s*2.23,4,-8.59,.18,2.21,.21);
  B.part('cylinder',leather,s*2.75,4.18,-7.88,.13,3.5,.13);
  B.part('round','#ff9632',s*2.75,6,-7.88,.5,.63,.5);
  B.part('cone',ink,s*2.75,6.57,-7.88,.58,.54,.58);
  B.bar(gold,[0,1.31,-8.75],[s*2.1,2.37,-8.75],.12);
  for(let i=1;i<6;i++){
   const [x,y,z]=hull(i,s,.75);
   B.part('round',gold,x,y,z,.16,.29,.29);
   B.part('round',ink,x+s*.09,y,z,.14,.2,.2)
  }
 }
 B.part('round',teal,0,2.36,-8.77,.96,.98,.15);
 compass(B,(x,y)=>[x,2.36+y,-8.97],.95);
 // Flying fish figurehead
 B.bar(oak,[0,2,5.5],[0,5.8,11.51],.25);
 B.part('round',gold,0,5.31,10.76,.83,.94,1.6);
 for(const s of [-1,1]){
  B.part('ball',ink,s*.67,5.56,11.32,.18,.24,.25);
  for(let i=0;i<3;i++)B.tri([s*.41,5.5,10.31],[s*(2.94-i*.54),7.3-.47*i,8.56-i*.44],[s*.48,4.79,10.45-i*.4],i%2?gold:sun)
 }
 // Rigging, mainmast and curved canvas. The emblem conforms to its belly.
 B.part('cylinder',leather,0,9.62,0,.25,16.8,.25);
 B.bar(oak,[-5.24,14.41,0],[5.24,14.41,0],.22);
 for(const s of [-1,1]){
  B.bar(leather,[s*5.02,14.41,0],[s*3.28,2.17,-4.56],.068);
  B.bar(gold,[s*5,14.41,0],[0,16.57,0],.071);
  for(let j=0;j<8;j++){
   const u=j/8,v=(j+1)/8;
   const line=u=>[s*3.37*u,15.75-u*13.35,4.86*u];
   const a=line(u),b=line(v);
   B.bar(ink,a,b,.061);
   B.tri(a,b,[a[0]+s*.44,a[1]-.9,a[2]-.99],j%2?gold:silk)
  }
 }
 const cloth=(x,y,d=0)=>[x,y,.36+2.34*sin((y-5.44)*PI/9)-d];
 for(let i=0;i<18;i++){
  const y=5.44+.5*i;
  for(const [a,b] of [[-4.75,-4.21],[-4.21,4.21],[4.21,4.75]]){
   const c=i===1||i===16?gold:i===0||i===17||a!==-4.21?teal:linen;
   quad(B,cloth(a,y),cloth(b,y),cloth(b,y+.5),cloth(a,y+.5),c)
  }
 }
 const seal=(a,r)=>cloth(r*sin(a),9.95+cos(a)*r,.112);
 for(let j=0;j<32;j++){
  const a=tau*j/32,b=tau*(j+1)/32;
  quad(B,seal(a,2.09),seal(b,2.09),seal(b,2.44),seal(a,2.44),silk)
 }
 // Subdivide the central insignia so it stays in front of the convex sail.
 for(let j=0;j<8;j++){
  const a=j*PI/4;
  for(const s of [-1,1]){
   const p=(r,w)=>cloth(r*sin(a)+w*cos(a),9.95+r*cos(a)-w*sin(a),.26);
   const l=j%2?1.99:3.31;
   const c=s<0?blue:teal;
   B.tri(p(0,0),p(.79,s*.49),p(.79,0),c);
   quad(B,p(.79,0),p(.79,s*.49),p(.5*l+.395,s*.245),p(.5*l+.395,0),c);
   B.tri(p(.5*l+.395,s*.245),p(.5*l+.395,0),p(l,0),c)
  }
 }
 B.part('ball',gold,0,17.98,0,.34,.34,.34);
 group.add(B.finish());
 const flag=new Batch();
 for(let i=0;i<10;i++){
  const a=i/10,b=a+.1;
  const at=(u,s)=>[-6*u,16.63+s*(.95-.32*u)+.16*sin(5*u),0];
  quad(flag,at(a,-1),at(b,-1),at(b,1),at(a,1),i===2?gold:silk)
 }
 flutter(group,flag,true);
 return group
}
