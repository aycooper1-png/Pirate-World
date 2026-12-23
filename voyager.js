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
 const group=new T.Group(),legs=[],arms=[],knees=[];
 const body=new Batch(),head=new Batch(),eyes=new Batch(),cloth=new Batch();
 const skin='#ffb888',shadow='#d36b55',hair='#221b38',lock='#493254',glint='#956080';
 const navy='#15244a',lapel='#147a8c',aqua='#40dfd3',ruby='#d51a40',wine='#8d183e',cream='#ffefd4';
 // The rows of each tailored piece give height, half width, half depth,
 // forward offset and cloth color. Adjacent rows share the same seam.
 function tailor(B,rows,n=10){
  const at=([y,w,d,z],j)=>[w*sin(j*tau/n),y,z+d*cos(j*tau/n)];
  for(let k=1;k<rows.length;k++)for(let j=0;j<n;j++){
   const a=rows[k-1],b=rows[k];
   quad(B,at(a,j),at(a,j+1),at(b,j+1),at(b,j),a[4])
  }
 }
 function set(B,parent,x,y,z){
  const mesh=B.finish();mesh.position.set(x,y,z);parent.add(mesh);return mesh
 }
 tailor(body,[[2.43,0,0,0,navy],[2.64,.61,.43,0,navy],[3,.56,.39,0,blue],
  [3.27,.51,.38,0,navy],[4.13,.72,.46,0,blue],[4.48,.79,.39,0,navy],[4.6,.31,.27,0,skin],[5,.26,.26,0]],12);
 for(const s of [-1,1]){
  body.tri([0,3.38,.45],[s*.44,4.49,.4],[0,4.5,.5],cream);
  body.tri([0,3.38,.45],[s*.66,4.11,.3],[s*.44,4.49,.4],lapel);
  body.bar(gold,[0,3.38,.46],[s*.44,4.49,.41],.034);
  body.part('round',lapel,s*.74,4.35,0,.36,.23,.38);
  body.part('ball',gold,s*.74,4.45,.02,.35,.15,.39);
  for(let j=0;j<3;j++)body.part('ball',gold,s*(.18+.09*j),3.49+.2*j,.425,.059,.064,.052);
  // Shoulder braid and split gold fringe.
  for(let n=-3;n<=3;n++){
   const a=n*.46,at=(u,h)=>[s*(.74+.356*cos(u)),4.4-h,.38*sin(u)];
   body.tri(at(a-.23,0),at(a+.23,0),at(a,.34+.04*cos(n*PI)),n%2?gold:sun)
  }
  // Separate knee and shoulder pivots keep the boots under the trousers.
  const thigh=new Batch(),boot=new Batch(),arm=new Batch();
  tailor(thigh,[[ -1.49,.19,.19,.04,ink],[-1.18,.24,.24,.04,blue],[-.61,.3,.33,0,navy],[-.23,.32,.33,0,ink],[.11,.22,.22,0]]);
  tailor(boot,[[-1.37,.22,.23,0,leather],[-.94,.2,.22,0,leather],[-.47,.28,.27,-.02,oak],
   [-.42,.3,.28,-.02,gold],[-.34,.31,.29,-.02,leather],[-.22,.33,.32,-.02,ink],[-.19,.22,.21,0,navy],[.09,.2,.19,0]]);
  boot.part('round',leather,0,-1.27,.14,.279,.231,.485);
  boot.part('ball',ink,0,-1.415,.14,.31,.113,.53);
  boot.part('box',gold,s*.23,-.95,0,.071,.16,.22);
  const leg=set(thigh,group,s*.32,2.84,0);
  leg.rotation.z=s*.055;legs.push(leg);knees.push(set(boot,leg,0,-1.32,.04));
  tailor(arm,[[-1.78,.146,.15,.23,ink],[-1.71,.19,.18,.22,gold],[-1.63,.214,.2,.21,lapel],
   [-1.36,.25,.23,.12,gold],[-1.3,.26,.25,.11,navy],[-.94,.193,.2,0,blue],
   [-.49,.269,.28,0,navy],[-.19,.315,.32,0,blue],[.02,.278,.28,0,navy],[.16,.15,.17,0]]);
  arm.part('round',leather,0,-1.89,.24,.218,.274,.215);
  arm.part('ball',skin,0,-2.04,.32,.18,.16,.197);
  arm.part('ball',skin,-s*.13,-1.86,.44,.092,.18,.107);
  const sleeve=set(arm,group,s*.765,4.31,0);
  sleeve.rotation.z=s*.156;arms.push(sleeve)
 }
 // A double wrap belt and the compass brooch carry the sail's motif.
 tailor(body,[[2.79,.65,.48,0,wine],[2.96,.662,.5,0,ruby],[3.15,.6,.48,0,leather],[3.38,.6,.46,0,gold],[3.42,.56,.44,0]]);
 body.part('box',gold,.05,3.265,.5,.48,.27,.084);
 body.part('box',leather,.05,3.265,.56,.31,.132,.06);
 body.bar(leather,[-.57,4.41,-.39],[.52,3.15,-.41],.105);
 body.part('box',leather,.55,2.99,-.39,.53,.54,.35,-.36);
 body.part('box',oak,.55,3.12,-.41,.56,.29,.4,-.36);
 body.part('ball',gold,.61,3.06,-.61,.076,.08,.053);
 tailor(body,[[4.27,.49,.51,0,wine],[4.47,.74,.62,0,ruby],[4.61,.63,.58,0,'#fc4750'],[4.78,.56,.52,0,wine],[4.71,.25,.24,0]]);
 body.part('ball',ruby,.46,4.57,-.49,.3,.28,.27);
 body.part('ball',navy,-.26,4.48,.59,.26,.245,.13);
 compass(body,(x,y)=>[x-.26,y+4.48,.74],.225);
 // Brass-ended chart case slung beneath the right shoulder. The rolled
 // parchment continues beyond the leather cap, visible from behind.
 const chart=t=>[-.87+.96*t,2.68+1.096*t,-.565-.057*t];
 for(const [a,b,r,c] of [[0,1,.169,leather],[0,.1,.192,gold],[.8,.85,.19,gold],[.92,1,.192,gold],[1,1.11,.131,cream],[1.11,1.16,.132,sun]]){
  body.bar(c,chart(a),chart(b),r)
 }
 body.part('ball',ruby,-.435,3.16,-.725,.111,.109,.05);
 const torso=set(body,group,0,0,0);
 // Tapered jaw. The facial features sit on a shallow curved plane.
 tailor(head,[[.03,.08,.1,.36,shadow],[.17,.36,.36,.29,skin],[.41,.638,.568,.16,skin],
  [.8,.765,.702,.07,skin],[1.19,.739,.72,.02,skin],[1.5,.55,.5,0,hair],[1.66,0,0,0]],16);
 head.part('round',hair,0,.964,-.191,.84,.911,.78);
 const face=(x,y,d=0)=>[x,y,.783-.58*x*x+d];
 for(const s of [-1,1]){
  head.part('ball',skin,s*.716,.61,.047,.15,.215,.15);
  head.part('ball',gold,s*.79,.437,.12,.088,.096,.086);
  head.part('cliff',aqua,s*.79,.28,.12,.065,.21,.072);
  const p=(x,y,d=0)=>face(s*x,y,d);
  // The eye mesh has its own horizontal blink axis.
  const eye=(x,y,d=0)=>p(x,y,d+.021);
  quad(eyes,eye(.11,-.12),eye(.416,-.105),eye(.51,.166),eye(.153,.137),cream);
  for(const [c,x,y,z,w,h] of [[ink,.292,.018,.044,.143,.188],['#006b77',.292,.005,.076,.125,.16],
    [aqua,.292,-.071,.104,.1,.068],[ink,.292,.048,.126,.07,.134],['#fffdf1',.256,.114,.164,.045,.046]]){
   eyes.part('ball',c,...eye(x,y,z),w,h,.035)
  }
  eyes.tri(eye(.09,.09,.075),eye(.48,.213,.08),eye(.565,.213,.052),ink);
  eyes.bar(ink,eye(.133,.121,.078),eye(.47,.166,.081),.033);
  head.tri(p(.107,.992,.028),p(.49,1.095,.027),p(.235,.982,.046),hair);
  head.tri(p(.369,.551),p(.529,.612,-.027),p(.527,.545,-.024),'#ed866d');
  head.tri(p(.401,.555,.016),p(.43,.548,.018),p(.458,.586,.013),cream);
  eyes.tri(eye(.37,-.069,.111),eye(.294,-.136,.118),eye(.308,-.05,.118),'#adfff6');
  eyes.tri(eye(.366,.183,.079),eye(.511,.154,.084),eye(.533,.251,.056),ink);
  eyes.tri(eye(.328,.109,.171),eye(.356,.068,.167),eye(.385,.114,.16),cream)
 }
 head.tri([0,.681,.761],[-.041,.561,.785],[.037,.574,.813],shadow);
 head.tri([-.139,.397,.726],[.022,.325,.743],[.167,.415,.722],'#80283b');
 head.tri([-.068,.394,.744],[.02,.367,.751],[.136,.409,.741],cream);
 // Each lock has a dark underside, a crest and a narrow painted highlight.
 function strand(root,tip,w,dx,dz,c){
  const [x,y,z]=root,mid=[x+(tip[0]-x)*.39+dx,y+(tip[1]-y)*.42,z+(tip[2]-z)*.39+dz];
  const side=s=>[mid[0]+s*w*dz/.22,mid[1],mid[2]-s*w*dx/.22];
  const l=side(-1),r=side(1),ridge=[mid[0]+dx*.43,mid[1],mid[2]+dz*.43];
  head.tri(root,l,ridge,c);head.tri(root,ridge,r,hair);
  head.tri(l,tip,ridge,hair);head.tri(ridge,tip,r,c);
  head.tri(l,root,r,hair);head.tri(l,r,tip,hair);
  const crest=f=>ridge.map((x,i)=>x+(tip[i]-x)*f+(i===0?dx:i===2?dz:0)*.046);
  head.tri(l,crest(.06),crest(.19),glint)
 }
 for(let j=-5;j<=5;j++){
  const a=PI+j*.324;
  strand([.68*sin(a),1.42,.67*cos(a)-.13],[1.02*sin(a+.19),.13+.23*cos(j*2),1.05*cos(a+.19)-.09],.251,.213*sin(a),.213*cos(a),j%3?lock:glint)
 }
 for(const [x,u,h] of [[-.57,-.74,.36],[-.32,-.59,.84],[-.18,-.33,1.04],[.19,-.083,.85],[.31,.54,1.01],[.55,.733,.435]]){
  strand([x,1.61,.51],[u,h,.86-.88*u*u],.191,.05,.226,lock)
 }
 // Crooked cocked hat with a raised rear rosette and split kingfisher quill.
 tailor(head,[[1.37,.92,.85,0,wine],[1.64,.918,.86,0,ruby],[1.75,.89,.847,0,navy],[2.05,.808,.741,0,ink],[2.16,.04,.04,0]],14);
 const brim=(a,f,h=0)=>{
  const fold=.5+.5*cos(3*a),r=.73+f*(.94-.47*fold);
  return [r*sin(a),1.371+h+.585*f*f*fold+.117*sin(a),r*cos(a)]
 };
 for(let j=0;j<30;j++){
  const a=tau*j/30,b=tau*(j+1)/30;
  for(const f of [.5,1])quad(head,brim(a,f-.5),brim(b,f-.5),brim(b,f),brim(a,f),f<1?blue:ink);
  quad(head,brim(a,1),brim(b,1),brim(b,1,.08),brim(a,1,.08),gold)
 }
 for(const s of [-1,1]){
  const z=s<0?-1.018:1.209;
  head.part('round',lapel,0,1.864,z,.369,.345,.112);
  compass(head,(x,y)=>[x,1.864+y,z+s*.128],.348)
 }
 // Trailing ribbons and embroidered sides of the captain's hat.
 for(let j=0;j<30;j++){
  const a=j*tau/30,b=(j+1)*tau/30;
  quad(head,brim(a,.851,.028),brim(b,.851,.028),brim(b,.906,.028),brim(a,.906,.028),ruby);
  if(j%2===0)head.tri(brim(a,.85,.031),brim(b,.85,.031),brim((a+b)/2,.72,.031),gold)
 }
 const quill=(u,w)=>[-.69-1.89*u+.206*sin(u*PI)+w,1.626+3.19*u-1.97*u*u+w*.887,-.476+.273*sin(u*PI)];
 for(let j=0;j<16;j++){
  const u=j/16,v=(j+1)/16;
  head.bar(sun,quill(u,0),quill(v,0),.025);
  for(const s of [-1,1]){
   const a=.393*s*sin(u*PI),b=.393*s*sin(v*PI);
   quad(head,quill(u,0),quill(v,0),quill(v,b),quill(u,j%3?a:a*.39),j>12?cream:s<0?lapel:aqua);
   head.tri(quill(u,.16*a),quill(v,b),quill(v,.71*b),s<0?aqua:cream)
  }
 }
 for(let j=0;j<10;j++){
  const f=(t,w)=>[-.89-1.47*t+.28*sin(PI*t)+w*.4,1.72+.52*t+.44*sin(PI*t)+w,-.66-.39*t];
  const a=j/10,b=(j+1)/10;
  quad(head,f(a,0),f(b,0),f(b,.22*sin(PI*b)),f(a,.22*sin(PI*a)),j>7?sun:ruby);
  head.tri(f(a,0),f(b,0),f(b,-.14*sin(PI*b)),gold)
 }
 const skull=set(head,torso,0,4.621,0),gaze=set(eyes,skull,0,.766,0);
 // A pair of split indigo coat panels with a chevron border under the scarf.
 for(const s of [-1,1]){
  const panel=(u,h)=>[s*(.057+u*(.581+.58*h)+h*.17),2.965-h*(1.59-.36*u),-.59-.54*h+u*u*.616];
  for(let j=0;j<6;j++){
   const u=j/6,v=(j+1)/6;
   for(const [a,b,c] of [[0,.69,navy],[.69,.889,lapel],[.889,.942,gold],[.942,1,ink]])quad(cloth,panel(u,a),panel(v,a),panel(v,b),panel(u,b),c);
   cloth.tri(panel(u,.69),panel(v,.69),panel((u+v)/2,.852),aqua)
  }
  const at=(u,v)=>[.46+u*(s===1?2.44:.85),4.558-.82*u+.16*sin(u*7)+v*(1-u*.36)-(s<0?.47*u:0),-.59-u*(s===1?2.4:2.93)];
  for(let i=0;i<14;i++){
   const a=i/14,b=(i+1)/14;
   quad(cloth,at(a,-.26),at(a,.26),at(b,.26),at(b,-.26),i===12?gold:s===1?ruby:wine);
   quad(cloth,at(a,.26),at(a,.31),at(b,.31),at(b,.26),i===12?cream:'#ff7151')
  }
 }
 flutter(group,cloth,false);
 const wave=group.userData.tick;
 group.userData.tick=(t,walking)=>{
  if(!group.visible)return;
  wave(t,walking);
  gaze.scale.y=1-.972*Math.max(0,1-Math.abs(t%4.38-3.91)*12);
  skull.rotation.y=(walking?.036:.164)*sin(t*1.42);
  skull.rotation.z=.039*sin(t*1.32)+(walking?.045*legs[0].rotation.x:0);
  skull.rotation.x=walking?.038*sin(t*9):.047*sin(t*1.84);
  torso.position.y=.029*sin(t*2.55);
  for(let j=0;j<2;j++)knees[j].rotation.x=walking?Math.max(0,legs[j].rotation.x)*.52:0
 };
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
