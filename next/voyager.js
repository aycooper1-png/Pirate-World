import {captain as seaCaptain} from './real-cast/players.js';
import {captain} from './painted-cast/players.js';
import {seaBoot} from './outfitter.js';
import {shipColours} from './play/ship-colours.js';
import {CUTTER,WHEEL} from './play/ship-deck-layout.js';
import {STAIRS,stairAt} from './play/cutter-interior.mjs';
import {buildCutterInterior} from './play/cutter-interior-art.mjs';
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
 return mesh
}

export function character(Batch,T){
 if(Batch.paintedPeople)return captain();
 if(Batch.realPeople)return seaCaptain();
 const group=new T.Group(),mantle=new T.Group(),legs=[],arms=[],knees=[],elbows=[];
 // Move the pelvis above the midpoint of the figure. Fit the hat and
 // the shoulders independently so the camera framing stays unchanged.
 group.add(mantle);mantle.position.y=.54;mantle.scale.set(.918,1,.918);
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
  const thigh=new Batch(),boot=new Batch(),arm=new Batch(),glove=new Batch();
  tailor(thigh,[[-1.72,.168,.16,.08,ink],[-1.55,.197,.19,.065,navy],[-1.26,.19,.202,.034,blue],
   [-1.13,.207,.204,.017,navy],[-.64,.263,.294,0,navy],[-.23,.288,.336,0,ink],[.12,.217,.22,0]]);
  seaBoot(boot,s,ink,oak,leather,gold);
  tailor(boot,[[-.64,.218,.22,0,leather],[-.5,.256,.29,-.028,gold],[-.455,.27,.3,-.029,leather],[-.322,.286,.29,-.015,ink],
   [-.29,.199,.185,0,navy],[.084,.185,.175,0]]);
  boot.part('box',gold,s*.196,-1.251,0,.046,.122,.18);
  for(let n=0;n<4;n++){
   const h=-.62-.139*n;
   boot.bar(oak,[s*.103,h,.19],[-s*.103,h-.117,.196],.026)
  }
  const leg=set(thigh,group,s*.285,3.38,0);
  leg.rotation.z=s*.034;legs.push(leg);knees.push(set(boot,leg,0,-1.61,.065));
  // Upper sleeves end in a bell fold. The elbow hinge lets the leather
  // gauntlet tuck towards the body while the shoulder swings forward.
  tailor(arm,[[-1.14,.16,.181,0,blue],[-1.025,.193,.194,0,ink],[-.94,.196,.208,0,blue],
   [-.89,.23,.23,0,navy],[-.54,.211,.216,0,blue],[-.28,.279,.285,0,navy],[0,.25,.25,0,navy],[.16,.1,.13,0]]);
  tailor(glove,[[-1.063,.127,.16,0,leather],[-.824,.123,.153,0,gold],
   [-.793,.14,.165,0,teal],[-.439,.211,.203,0,gold],[-.398,.22,.209,0,leather],[-.293,.227,.224,0,navy],
   [-.244,.174,.17,0,blue],[.097,.183,.172,0]]);
  for(let j=0;j<3;j++)glove.part('ball',sun,s*.18,-.467-.11*j,.042,.04,.046,.045);
  glove.part('round',leather,0,-1.01,0,.146,.203,.194);
  glove.part('ball',gold,s*.138,-.989,0,.042,.103,.104);
  for(let j=0;j<4;j++){
   const z=.13-.083*j;
   glove.bar(skin,[0,-1.102,z],[-s*.056,-1.303+.024*Math.abs(j-1),z+.024],.044)
  }
  glove.bar(skin,[-s*.076,-.953,.126],[-s*.123,-1.114,.191],.069);
  const sleeve=set(arm,mantle,s*.763,4.332,0);
  sleeve.rotation.z=s*.113;arms.push(sleeve);elbows.push(set(glove,sleeve,0,-1.012,0))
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
 // Braided half-chain, with a cut turquoise drop over a cream vest.
 for(let i=0;i<16;i++){
  const u=i/15;
  body.part('ball',i%2?gold:sun,.16+.51*u,3.211-.142*sin(PI*u)+.322*u,.51-.263*u*u,.043,.038,.05)
 }
 body.part('round',aqua,.396,3.106,.48,.061,.116,.065);
 const torso=set(body,mantle,0,0,0);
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
  // A tapered almond with a curved lash, a translucent-looking
  // lower iris arc and two painted specular dots, all on one blink rig.
  const rim=(t,top,off=0)=>eye(.108+.417*t,.066*t-.035+(top?.145:-.117)*sin(PI*t)**.68,off);
  for(let j=0;j<10;j++){
   const a=j/10,b=(j+1)/10;
   quad(eyes,rim(a,0),rim(b,0),rim(b,1),rim(a,1),'#fff9eb');
   const lash=t=>{const q=rim(t,1,.083);q[1]+=.022+.038*t;return q};
   quad(eyes,rim(a,1,.082),rim(b,1,.082),lash(b),lash(a),ink)
  }
  function disc(x,y,w,h,d,c){
   const pt=a=>eye(x+cos(a)*w,y+sin(a)*h,d);
   for(let j=0;j<14;j++)eyes.tri(eye(x,y,d+.012),pt(j*tau/14),pt((j+1)*tau/14),c)
  }
  disc(.301,.005,.131,.15,.016,ink);
  disc(.301,-.009,.111,.117,.032,'#007483');
  disc(.301,-.051,.097,.067,.048,aqua);
  disc(.301,.034,.062,.094,.061,ink);
  disc(.3-s*.061,.07,.041,.045,.097,'#fffff5');
  disc(.348,-.063,.021,.02,.087,sun);
  eyes.tri(eye(.399,.13,.082),eye(.472,.067,.08),eye(.599,.142,.051),ink);
  eyes.tri(eye(.429,.119,.083),eye(.508,.059,.081),eye(.557,.179,.049),ink);
  head.tri(p(.101,.969,.014),p(.432,1.065,.013),p(.285,.969,.025),hair);
  head.tri(p(.285,.969,.025),p(.432,1.065,.013),p(.592,1.02,.003),hair);
  for(let j=0;j<3;j++){
   const x=.38+j*.056;
   head.tri(p(x,.569,.01),p(x+.029,.616,.011),p(x+.045,.614,.016),'#ec917e')
  }
 }
 head.tri([0,.79,.77],[-.056,.565,.786],[.023,.543,.882],shadow);
 head.tri([0,.79,.77],[.023,.543,.882],[.057,.567,.779],'#ffd7a0');
 for(let j=0;j<8;j++){
  const lip=(t,h)=>face(.357*t-.174,.365+.063*(2*t-1)**2+.023*t-(1-t)*t*h,-.024);
  const a=j/8,b=(j+1)/8;
  quad(head,lip(a,0),lip(b,0),lip(b,.302),lip(a,.302),'#7f283d');
  const tooth=t=>{const q=lip(t,.138);q[2]+=.014;return q};
  head.tri(lip(a,0),lip(b,0),tooth((a+b)/2),cream)
 }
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
 // Side locks sweep forward under the brim and curl around the ears.
 for(const s of [-1,1])for(let i=0;i<4;i++){
  const a=i*.091;
  strand([s*(.578+a),1.369,.463-a],[s*(.622+a),.496-i*.136,.521-a],.136,s*.064,.12,lock)
 }
 const skull=set(head,torso,0,4.718,0),gaze=set(eyes,skull,0,.768,0);
 skull.scale.set(.717,.722,.721);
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
 // A swept kingfisher half-cape. The scalloped feather ends share
 // one cloth mesh with the split coat and the two tails of the scarf.
 const cape=(u,t,emb=0)=>[
  -.655+u*.934-t*(1.32-.61*u)+.13*sin(t*PI),
  4.547-t*(2.77-.63*u+.162*cos(u*6*PI))-.145*u,
  -.633-t*(1.61+.22*sin(u*PI))+.094*cos(u*6*PI)*t-emb
 ];
 for(let j=0;j<18;j++){
  const a=j/18,b=(j+1)/18;
  const rows=[0,.18,.43,.72,.79,.87,.928,.964,1];
  for(let i=1;i<rows.length;i++){
   const lo=rows[i-1],hi=rows[i],shade=[navy,blue,lapel][j%3];
   quad(cloth,cape(a,lo),cape(b,lo),cape(b,hi),cape(a,hi),j===0||j===17?gold:i<5?shade:i===5?teal:i===6?aqua:i===7?gold:ink)
  }
  if(j%3===0)cloth.tri(cape(a,.865,.018),cape(b,.865,.018),cape((a+b)/2,.574,.018),sun)
 }
 compass(cloth,(x,y)=>cape(.49+.71*x,.424-.37*y,.088),.44);
 flutter(mantle,cloth,false);
 const wave=mantle.userData.tick;
 group.userData.tick=(t,walking,gait)=>{
  if(!group.visible)return;
  wave(t,walking);
  gaze.scale.y=1-.972*Math.max(0,1-Math.abs(t%4.38-3.91)*12);
  skull.rotation.y=(walking?.036:.164)*sin(t*1.42);
  skull.rotation.z=.039*sin(t*1.32)+(walking?.045*legs[0].rotation.x:0);
  skull.rotation.x=walking?.038*sin(t*9):.047*sin(t*1.84);
  torso.position.y=.029*sin(t*2.55);
  // Bend the leading knee so the planted boot stays near level. Lower
  // the pelvis by its lost reach as the two legs spread, compensating
  // for the world's upward swing at full stride.
  const step=!walking?0:gait===undefined?legs[0].rotation.x/.69:sin(gait);
  const angle=.69*Math.abs(step);
  const support=Math.min(1,Math.max(0,(angle-.28)/.22));
  const drop=1.61*(1-cos(angle))+1.67*(1-cos(.31*angle))+.046*angle+.19*Math.abs(step)*support;
  mantle.position.y=.54-drop;
  for(let j=0;j<2;j++){
   const swing=.69*(j?-step:step);
   legs[j].position.y=3.38-drop;
   knees[j].rotation.x=swing<0?-swing*.69:swing*.36;
   elbows[j].rotation.x=-.186-(walking?.31*Math.max(0,-arms[j].rotation.x):.032*sin(t*1.93+j))
  }
 };
 return {group,legs,arms}
}

export function ship(Batch,T,own=false,fit={},preview=false){
 const group=new T.Group(),B=new Batch();
 const yard=own?new T.Group():group;
 const rig=own?new Batch():B;
 const canvas=own?new Batch():B,foreCanvas=own?new Batch():B;
 const sightCloth=[];
 const broadside=[];group.userData.broadside=broadside;
 const cutaway=[];const addCutaway=(batch,meta)=>{const mesh=batch.finish();mesh.material=mesh.material.clone();group.add(mesh);cutaway.push({...meta,mesh});return mesh};
 if(own)group.add(yard);
 // Width, freeboard and sheer vary independently along the keel.
 const ribs=[[-8.6,2.25,3.1],[-7,3.1,2.5],[-4.5,3.65,2],[-1,3.88,1.85],[2.9,3.7,1.96],[5.7,2.83,2.42],[8,1.35,3.18],[9,0,3.85]];
 const hull=(i,s,h)=>{
  const [z,w,y]=ribs[i];
  const breadth=own
   ? .47+.45*h+(fit.hull?.61:.49)*sin(PI*h)*(.59+h*.75)
   : .62+h*.38+(fit.hull?.31:0)*4*h*(1-h)*(1-h);
  return [s*w*breadth,-1.3+h*(y+1.3),z]
 };
 const paint=fit.colours?['#592632','#803950','#592632','#803950','#e5c99c','#a95864','#f0d7b9','#efd4a7']:[leather,oak,leather,oak,gold,blue,blue,gold];
 const bands=paint;
 for(let i=0;i<ribs.length;i++){
  for(const s of [-1,1]){
   if(i){
    const shell=own?new Batch():B;
    for(let j=0;j<8;j++){
     const p=hull(i-1,s,j/8),q=hull(i,s,j/8);
     if(own&&j>0){p[0]+=s*.043;q[0]+=s*.043}
     quad(shell,p,q,hull(i,s,(j+1)/8),hull(i-1,s,(j+1)/8),bands[j]);
     if(own&&j>0){p[0]+=s*.013;q[0]+=s*.013;shell.bar(j===4?'#ab783f':'#563728',p,q,j===4?.070:.028)}
    }
    const cap=(i,h)=>{const p=hull(i,s,1);p[1]+=h;return p};
    shell.bar(fit.colours?paint[6]:blue,cap(i-1,0),cap(i-1,1.02),.127);
    shell.bar(fit.colours?paint[3]:oak,cap(i-1,1),cap(i,1),.145);
    shell.bar(gold,cap(i-1,.5),cap(i,.5),.053);
    if(own)addCutaway(shell,{kind:'shell',side:s,from:ribs[i-1][0],to:ribs[i][0]})
   }
  }
  if(i){
   if(!own)quad(B,hull(i-1,-1,1),hull(i-1,1,1),hull(i,1,1),hull(i,-1,1),i%2?'#ce8044':'#b96935');
   else{
    const lo=ribs[i-1][0],hi=ribs[i][0],splits=[lo,...[STAIRS.top,STAIRS.bottom].filter(z=>z>lo&&z<hi),hi];
    const at=(z,edge)=>{const a=hull(i-1,1,1),b=hull(i,1,1),k=(z-lo)/(hi-lo);return [edge,a[1]+(b[1]-a[1])*k,z]};
    const width=z=>{const a=hull(i-1,1,1),b=hull(i,1,1);return a[0]+(b[0]-a[0])*(z-lo)/(hi-lo)};
    for(let j=1;j<splits.length;j++){
     const a=splits[j-1],b=splits[j],D=new Batch(),open=a>=STAIRS.top&&b<=STAIRS.bottom;
     if(open){
      const p=stairAt(a),q=stairAt(b);
      quad(D,at(a,-width(a)),at(a,p.x-STAIRS.half),at(b,q.x-STAIRS.half),at(b,-width(b)),i%2?'#ce8044':'#b96935');
      quad(D,at(a,p.x+STAIRS.half),at(a,width(a)),at(b,width(b)),at(b,q.x+STAIRS.half),i%2?'#ce8044':'#b96935');
      for(const side of [-1,1])D.bar('#aa7140',at(a,p.x+side*(STAIRS.half+.035)),at(b,q.x+side*(STAIRS.half+.035)),.065);
     }else quad(D,at(a,-width(a)),at(a,width(a)),at(b,width(b)),at(b,-width(b)),i%2?'#ce8044':'#b96935');
     addCutaway(D,{kind:'roof',from:a,to:b})
    }
   }
  }
  else for(let j=0;j<8;j++)quad(B,hull(0,-1,j/8),hull(0,1,j/8),hull(0,1,(j+1)/8),hull(0,-1,(j+1)/8),bands[j])
 }
 // Stern gallery and lanterns
 const gallery=own?new Batch():B;gallery.part('box',blue,0,3.56,-6.58,4.64,3.33,3.95);
 gallery.part('box',gold,0,5.13,-6.58,5.21,.31,4.5);if(own)addCutaway(gallery,{kind:'roof',from:-8.6,to:-4.5});
 if(own){
 // Draw the stern gallery out behind the original walkable deck.
 for(const side of [-1,1]){
  const a=[side*2.63,2.85,-8.68],b=[side*2.51,3.22,-10.05],c=[side*2.72,5.18,-10.23],d=[side*2.91,5.30,-8.63];
  quad(B,a,b,c,d,'#243e51');B.bar(gold,d,c,.10);B.bar(oak,a,b,.16);
  B.bar(oak,[side*2.18,2.56,-8.36],b,.22);
  for(let j=0;j<4;j++)B.bar(blue,[side*2.65,5.13,-10.2+j*.49],[side*2.65,6.07,-10.2+j*.49],.078);
  B.bar(gold,[side*2.65,6.09,-10.22],[side*2.65,6.09,-8.34],.105);
  for(let j=0;j<16;j++){
   const row=j%2,at=hull(1+j%6,side,.28+row*.036),radius=.09+.025*(j%3);
   B.part('round',j%3?'#9b9b82':'#c2b7a0',at[0]+side*.048,at[1]-.02*(j%4),at[2]+.35*(j%4-2),.22,radius,.23)
  }
  // A shroud with short cross-ropes makes a usable-looking ladder from rail to masthead.
  const line=(u,offset)=>[side*(3.28-2.91*u)+offset,2.98+13.72*u,-4.55+3.74*u];
  for(const off of [-.26,.26])B.bar('#a88b64',line(0,off),line(1,off),.057);
  for(let j=1;j<25;j++){const u=j/25;B.bar('#806b50',line(u,-.255),line(u,.255),.052)}
 }
 B.part('box',oak,0,5.27,-9.36,5.36,.30,1.82);
 for(const u of [-1.69,-.59,.59,1.69]){
  B.part('box',leather,u,4.15,-10.14,.88,1.42,.22);
  B.part('box','#e5b86a',u,4.15,-10.27,.74,1.22,.086);
  for(const s of [-1,1])B.bar('#795740',[u-.35,4.15-.54*s,-10.33],[u+.35,4.15+.54*s,-10.33],.033)
 }
 // Replace the cabin roof with the steering platform above the stern windows.
 B.part('box',oak,0,5.4,-6.32,5.6,.36,5.1);
 for(let i=0;i<11;i++)B.part('box',i%2?'#c57844':'#dc8f4a',i*.5-2.5,5.59,-6.32,.48,.055,5);
 for(const s of [-1,1]){
  for(let j=0;j<6;j++)B.bar(blue,[s*2.7,5.48,-8.6+j*.94],[s*2.7,6.28,-8.6+j*.94],.085);
  B.bar(gold,[s*2.7,6.3,-8.72],[s*2.7,6.3,-3.82],.105);
  // Forward staysail with a swallowtail hem.
  const top=[0,15.8,.25],foot=[s*.24,5.3,9.8],clew=[s*2.1,5.6,5];
  B.bar(leather,top,foot,.055);
  foreCanvas.tri(top,foot,clew,s>0?'#d33939':'#b42543');
  foreCanvas.tri(foot,clew,[s*1.7,5.9,6],gold);
  for(const i of [0,1,2]){
   const z=-2.8+i*2.45;
   if(fit.cannons)B.part('box','#a74841',s*3.75,2.87,z,.16,.78,1.35);
   // Each gun is a piece of its own on the captain's ship, so that it can kick back when it fires.
   const G=own?new Batch():B;
   G.part('box',oak,s*3.2,2.5,z,1.35,.63,1.12);
   G.bar(ink,[s*3.05,3.06,z],[s*(fit.cannons?4.98:4.58),3.06,z],fit.cannons ? .44 : .33);
   G.bar(gold,[s*4.37,3.06,z],[s*4.5,3.06,z],.37);
   if(own){const mesh=G.finish();mesh.userData={side:s,gun:2-i};broadside.push(mesh);group.add(mesh)}
  }
  B.bar(blue,[s*2.65,5.46,-8.53],[s*2.65,7.78,-8.53],.095);
  B.part('cylinder',gold,s*2.65,7.55,-8.53,.45,.93,.45);
  B.part('cylinder',sun,s*2.65,7.58,-8.53,.48,.67,.48);
  B.part('cone',blue,s*2.65,8.24,-8.53,.59,.64,.59)
 }
 // Steps from the main deck to the helm and a stern safety rail.
 for(let j=0;j<8;j++){
  B.part('box',oak,1.28,2.21+j*.44,-1.25-j*.35,1.45,.24,.43);
  B.part('box',gold,1.28,2.29+j*.44,-1.05-j*.35,1.45,.055,.08)
 }
 for(let j=-3;j<=3;j++)B.bar(blue,[j*.75,5.58,-8.65],[j*.75,6.18,-8.65],.075);
 B.bar(gold,[-2.65,6.2,-8.65],[2.65,6.2,-8.65],.11);
 const wheel=new Batch(),at=(i,r)=>[r*sin(i*PI/6),r*cos(i*PI/6),0];
 // The deck grew with the hull. The captain's hand spacing and reach stay human sized.
 const wheelRatio=2.12/CUTTER.scale,wheelZ=WHEEL.z+.55*wheelRatio,wheelY=5.62+1.8*wheelRatio;
 B.bar(leather,[0,5.57,wheelZ],[0,wheelY,wheelZ],.17*wheelRatio);
 for(let i=0;i<12;i++){
  wheel.bar(oak,at(i,1),at(i+1,1),.115);
  wheel.bar(gold,at(i,.16),at(i,1.17),.063);
  wheel.bar(leather,at(i,1.14),at(i,1.43),.10);
  wheel.part('ball',gold,...at(i,1.38),.16,.16,.16)
 }
 wheel.part('ball',gold,...at(0,0),.25,.25,.25);
 wheel.part('round',teal,0,0,-.17,.42,.42,.08);
 for(const side of [-1,1]){
  const x=side*2.20,z=-4.62;
  for(let j=0;j<28;j++){
   const p=k=>{
    const a=k*tau/13,r=.48-.006*k;
    return [x+sin(a)*r,5.62+.017*k,z+cos(a)*r*.81]
   };
   B.bar(j%2?'#e5b779':'#b78854',p(j),p(j+1),.075)
  }
  B.part('cylinder',gold,x,5.78,z,.16,.53,.16)
 }

 const helm=wheel.finish();helm.scale.setScalar(.68*wheelRatio);helm.position.set(0,wheelY,wheelZ);group.add(helm);group.userData.helm=helm;
 // Each upgrade adds a visible part on the player's vessel only.
 const fittings=[];
 for(const [kind,limit] of [['hull',4],['sail',4],['cannon',3]])for(let level=1;level<=limit;level++){
  const piece=new Batch();
  for(const side of [-1,1]){
   if(kind==='hull'){
    const x=side*(2.12-.44*(level-1));
    piece.part('box',blue,x,3.24,-8.73,.395,.61,.19);
    const crest=[x,3.12,-8.88];
    for(const k of [-1,1])piece.bar(gold,crest,[x+k*.17,3.44,-8.88],.045);
    for(let j=0;j<4;j++){
     const a=hull(j,side,.26+.105*level),b=hull(j+1,side,.26+.105*level);
     piece.bar(level%2?gold:teal,a,b,.09)
    }
   }else if(kind==='sail'){
    const base=4.5+(level-1)*.62,tip=base+.63,low=7.2+.94*level;
    const corner=(x,y)=>[side*x,y,.24+1.2*sin((y-5.44)*PI/9)];
    quad(piece,corner(base,low-.8),corner(tip,low),corner(tip,14.4),corner(base,14.4),level%2?teal:linen);
    piece.bar(oak,[side*base,14.4,0],[side*tip,14.4,0],.16);
    piece.bar(gold,corner(base,low-.8),corner(tip,low),.1);
    piece.bar(leather,corner(tip,low),[side*base,14.45,0],.052)
   }else{
    const z=level===3?-6.68:-4.56;
    if(level===2){
     for(const k of [3.02,3.56,4.45])piece.bar(gold,[side*k,6.27,z],[side*(k+.16),6.27,z],.37);
    }else{
     piece.part('box',leather,side*2.35,5.88,z,1,.53,.88);
     piece.bar(ink,[side*2.21,6.27,z],[side*4.6,6.27,z],.32);
     piece.bar(gold,[side*4.55,6.27,z],[side*4.69,6.27,z],.36);
     piece.bar(ink,[side*4.66,6.27,z],[side*4.71,6.27,z],.23)
    }
   }
  }
  const mesh=piece.finish();mesh.visible=false;(kind==='sail'?yard:group).add(mesh);fittings.push({mesh,kind,level});
  if(kind==='sail')sightCloth.push(mesh)
 }
 group.userData.studding=fittings.filter(f=>f.kind==='sail');
 group.userData.fit=gear=>{for(const f of fittings)f.mesh.visible=gear[f.kind]>=f.level};
 }else B.part('roof',teal,0,5.93,-6.58,4.02,1.36,3.47);
 for(const s of [-1,1]){
  for(const u of [.88,1.71]){
   B.part('box',sun,s*u,4.04,-8.59,.67,1.21,.12);
   B.part('box',gold,s*u,4.03,-8.68,.78,.093,.08);
   B.part('box',sun,s*2.36,4.05,-7+1.57*(u-1.3),.09,1.14,.84)
   if(own){
    const cx=s*u,z=-8.736;
    B.part('box','#bf8948',cx,4.07,z,.82,1.34,.10);
    B.part('box','#d2a761',cx,4.07,z-.058,.66,1.14,.022);
    for(const k of [-1,1]){
     B.bar('#69513f',[cx-.33,4.07-.55*k,z-.079],[cx+.33,4.07+.55*k,z-.079],.030);
     B.bar('#eac580',[cx+k*.36,3.43,z-.074],[cx+k*.36,4.71,z-.074],.049)
    }
    B.bar('#f3cb7c',[cx-.37,3.43,z-.076],[cx+.37,3.43,z-.076],.06)
   }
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
 // The replacement bowsprit rises thirty degrees from the foredeck.
 B.bar(oak,[0,2.63,5.8],own?[0,8.0,15.1]:[0,5.8,11.51],.29);
 if(own){
  B.bar('#b1915c',[0,7.67,14.5],[0,5.96,14.61],.054);
  const p=[[0,7.29,14.52],[2.0,7.12,14.0],[1.47,6.69,14.14],[1.84,6.41,13.96],[0,6.18,14.61]];
  B.tri(p[0],p[1],p[2],'#843b32');B.tri(p[0],p[2],p[4],'#a64838');B.tri(p[4],p[2],p[3],'#8d372e');
 }
 if(own&&fit.figurehead){
  B.part('round','#ffd292',0,5.9,11.45,.65,.75,.65);
  for(const x of [-.45,.45])for(const z of [11.02,11.9])B.bar('#a96430',[x,5.30,z],[x,6.53,z],.085);
  B.part('cone',gold,0,6.57,11.45,1.14,.46,1.16);B.part('box',oak,0,5.32,11.45,.98,.18,1.02);
 }else if(own){
  // A stylised flying fish leaps under the timber, with two rayed fans and a forked tail.
  B.part('round','#e2ad56',0,5.79,11.20,1.15,1.23,3.10);
  B.part('round','#f2c77f',0,6.54,12.78,.89,.79,1.38);
  B.tri([0,5.89,10.95],[0,7.47,11.14],[0,6.40,12.8],'#c08a4b');
  for(const s of [-1,1]){
   B.part('ball',ink,s*.43,6.73,13.0,.22,.23,.23);
   const root=[s*.40,6.07,11.92],back=[s*.49,5.68,10.77];
   const edge=[[s*1.38,6.90,11.27],[s*2.52,7.46,10.36],[s*3.05,7.19,8.86],[s*2.28,6.47,9.26],[s*1.20,5.77,9.91]];
   for(let j=1;j<edge.length;j++){B.tri(root,edge[j-1],edge[j],j%2?'#f3d083':'#bd823c');B.bar('#9c6435',root,edge[j],.045)}
   B.tri(root,edge.at(-1),back,'#d6a251');
  }
  B.tri([0,5.72,10.4],[0,6.15,9.84],[0,5.61,8.16],'#e7b567');
  B.tri([0,5.72,10.4],[0,5.31,9.72],[0,4.39,8.99],'#c38341');
 }else{
 B.part('round',gold,0,5.31,10.76,.83,.94,1.6);
 for(const s of [-1,1]){
  B.part('ball',ink,s*.67,5.56,11.32,.18,.24,.25);
  for(let i=0;i<3;i++)B.tri([s*.41,5.5,10.31],[s*(2.94-i*.54),7.3-.47*i,8.56-i*.44],[s*.48,4.79,10.45-i*.4],i%2?gold:sun)
 }
 }
 if(own){
  B.bar(leather,[0,1.8,-8.72],[0,-1.54,-8.88],.18);
  if(fit.rudder){
   quad(B,[-.10,1.8,-8.7],[-.10,.72,-10.6],[-.10,-1.7,-11.28],[-.10,-1.16,-8.94],oak);
   quad(B,[.10,1.8,-8.7],[.10,.72,-10.6],[.10,-1.7,-11.28],[.10,-1.16,-8.94],leather);
   for(const x of [-.15,.15])for(let i=0;i<3;i++)B.bar(gold,[x,1.3-i*.88,-8.94],[x,.88-i*.8,-10.16-i*.33],.073);
  }else B.part('box',leather,0,.1,-9.16,.32,2.9,1.1)
 }
 // Rigging, mainmast and curved canvas. The emblem conforms to its belly.
 B.part('cylinder',leather,0,own?11.12:9.62,0,.25,own?19.8:16.8,.25);
 if(own){
  // Aft-face rung ladder plus a proper open crows' nest above the turning yard.
  for(const x of [-.44,.44])B.bar('#b89162',[x,1.96,-.49],[x,16.72,-.49],.069);
  for(let j=0;j<30;j++){const y=2.2+j*.49;B.bar('#b78b52',[-.47,y,-.53],[.47,y,-.53],.071)}
  const rad=(a,r,y)=>[r*cos(a),y,r*sin(a)];
  for(let j=0;j<16;j++){
   const a=j*tau/16,b=(j+1)*tau/16;
   quad(B,rad(a,.28,16.62),rad(a,1.76,16.62),rad(b,1.76,16.62),rad(b,.28,16.62),j%2?'#bd8048':'#c99354');
   quad(B,rad(a,1.76,16.36),rad(a,1.76,16.62),rad(b,1.76,16.62),rad(b,1.76,16.36),blue);
   // Ladder opening faces aft at the platform's rim.
   if(j===11||j===12)continue;
   B.bar(gold,rad(a,1.73,17.63),rad(b,1.73,17.63),.09);
   B.bar(blue,rad(a,1.73,16.62),rad(a,1.73,17.63),.065)
  }
 }
 rig.bar(oak,[-5.24,14.41,0],[5.24,14.41,0],.22);
 for(const s of [-1,1]){
  B.bar('#ac8155',[s*3.28,2.17,-4.56],[0,16.57,0],.087);
  rig.bar('#c09767',[s*5,14.41,0],[0,16.57,0],.071);
  for(let j=0;j<8;j++){
   const u=j/8,v=(j+1)/8;
   const line=u=>[s*3.37*u,15.75-u*13.35,4.86*u+.45*Math.min(1,u*6)*Math.min(1,(1-u)*6)];
   const a=line(u),b=line(v);
   B.bar(ink,a,b,.061);
   B.tri(a,b,[a[0]+s*.44,a[1]-.9,a[2]+.12],j%2?gold:silk)
  }
 }
 const cloth=(x,y,d=0)=>[x,y,.36+2.34*sin((y-5.44)*PI/9)-d];
 for(let i=0;i<18;i++){
  const y=5.44+.5*i;
  for(const [a,b] of [[-4.75,-4.21],[-4.21,4.21],[4.21,4.75]]){
   const c=i===1||i===16?gold:i===0||i===17||a!==-4.21?teal:fit.sails?'#95c2b0':linen;
   quad(canvas,cloth(a,y),cloth(b,y),cloth(b,y+.5),cloth(a,y+.5),c)
  }
 }
 if(own){
  // Uneven replacement cloth and dark stitches on the exposed canvas.
  for(const [a,b,lo,hi,colour] of [[-3.97,-2.7,6.52,7.63,'#b79d73'],[2.76,3.92,10.96,12.38,'#ccb58a'],[1.97,2.93,6.12,6.80,'#d1b889']]){
   const face=(x,y)=>cloth(x,y,-.036);
   for(let j=0;j<4;j++){
    const u=lo+(hi-lo)*j/4,v=lo+(hi-lo)*(j+1)/4;
    quad(canvas,face(a,u),face(b,u),face(b,v),face(a,v),colour);
    for(const x of [a,b])canvas.bar('#816f54',face(x,u+.023),face(x,(u+v)*.5),.023)
   }
   for(const y of [lo,hi])for(let i=0;i<5;i++)canvas.bar(colour,face(a+(b-a)*i/5,y),face(a+(b-a)*(i+.58)/5,y),.035)
  }
 }
 const seal=(a,r)=>cloth(r*sin(a),9.95+cos(a)*r,.112);
 for(let j=0;j<32;j++){
  const a=tau*j/32,b=tau*(j+1)/32;
  quad(canvas,seal(a,2.09),seal(b,2.09),seal(b,2.44),seal(a,2.44),silk)
 }
 // Subdivide the central insignia so it stays in front of the convex sail.
 for(let j=0;j<8;j++){
  const a=j*PI/4;
  for(const s of [-1,1]){
   const p=(r,w)=>cloth(r*sin(a)+w*cos(a),9.95+r*cos(a)-w*sin(a),.26);
   const l=j%2?1.99:3.31;
   const c=s<0?blue:teal;
   canvas.tri(p(0,0),p(.79,s*.49),p(.79,0),c);
   quad(canvas,p(.79,0),p(.79,s*.49),p(.5*l+.395,s*.245),p(.5*l+.395,0),c);
   canvas.tri(p(.5*l+.395,s*.245),p(.5*l+.395,0),p(l,0),c)
  }
 }
 if(own&&fit.sails){
  const z=6.83;
  B.bar(leather,[0,2.44,z],[0,13.7,z],.19);
  // The forward mast sits at the bow of the existing deck lane.
  for(let i=0;i<10;i++){
   const f=i/10,g=(i+1)/10;
   const clothAt=(u,side)=>[side*(1.55+1.15*u),12.9-7.05*u,z+.15+1.37*Math.sin(Math.PI*u)];
   quad(foreCanvas,clothAt(f,-1),clothAt(f,1),clothAt(g,1),clothAt(g,-1),i%3===0?'#70a698':'#94c4b3')
  }
  B.bar(oak,[-1.75,12.94,z],[1.75,12.94,z],.105);B.part('ball',gold,0,13.77,z,.2,.2,.2)
 }
 B.part('ball',gold,0,own?20.99:17.98,0,.34,.34,.34);
 group.add(B.finish());
 if(own){cutaway.push(...buildCutterInterior(Batch,group));group.userData.cutterCutaway=cutaway}
 const flag=new Batch();
 for(let i=0;i<10;i++){
  const a=i/10,b=a+.1;
  const at=(u,s)=>[-6*u,(own?19.63:16.63)+s*(.95-.32*u)+.16*sin(5*u),0];
  quad(flag,at(a,-1),at(b,-1),at(b,1),at(a,1),fit.flag?'#a13a3b':i===2?gold:silk);
  if(fit.flag&&[1,4].includes(i))for(const z of [-.06,.06]){
   const line=(u,v)=>{const p=at(u,v);p[2]=z;return p};
   quad(flag,line(a,-.8),line(b,0),line(b+.08,0),line(a+.09,-.8),'#f6dfaf');
   quad(flag,line(a,.8),line(b,0),line(b+.08,0),line(a+.09,.8),'#f6dfaf')
  }
 }
 const pennant=flutter(group,flag,true);
 if(own){
  const main=canvas.finish(),fore=foreCanvas.finish();main.frustumCulled=false;
  yard.add(rig.finish(),main);group.add(fore);sightCloth.push(main,fore);
  const cloth=main.geometry.attributes.position,rest=cloth.array.slice();
  const flagTick=group.userData.tick, colours=shipColours(group,yard,(x,y,d=0)=>[x,y,.36+2.34*sin((y-5.44)*PI/9)-d],pennant,fit.flag,preview,sightCloth);
  if(!preview){
   const shared=main.material;
   for(const mesh of sightCloth){
    if(mesh.material===shared)mesh.material=mesh.material.clone();
    mesh.userData.sightShadow=mesh.castShadow;
   }
   group.userData.sightCloth=sightCloth
  }
  group.userData.paintColours=save=>colours?.(save,0,false,0,0,false);
  let reef=.68,full=1,push=0,then=0;
  const studding=group.userData.studding;
  group.userData.tick=(t,walking)=>{
   flagTick(t,walking);
   if(!group.visible||typeof Play==='undefined'||!Play.helm||!Play.ship)return;
   const {helm,ship}=Play;
   const bearing=helm.windAt(ship.x,ship.y,Play.time);
   const relative=ship.course-bearing;
   // The cloth falls first and hangs slack, the wind fills it after that, and it gives a little too far before it settles.
   const set=helm.rig.deployed,catching=Math.max(0,Math.min(1.2,helm.rig.fill/Math.max(.04,(set-.14)/.86)));
   reef=.14+.86*Math.pow(set,.73);
   const dt=Math.max(0,Math.min(.05,t-then));then=t;
   push+=((.10+.90*catching-full)*70-push*7.5)*dt;full+=push*dt;
   const slack=Math.max(0,1-full),flat=y=>(1-full)*(.36+2.34*sin(Math.max(0,Math.min(1,(y-5.44)/9))*PI));
   for(const f of studding)f.mesh.scale.z=full;
   for(const g of broadside){
    let kick=0;
    for(const s of Play.sea?.guns?.()||[])if(s.own&&s.side===g.userData.side&&s.gun===g.userData.gun)kick=Math.max(kick,pirateSailDynamics.gunRecoil(s.t));
    g.position.x=-g.userData.side*1.05*kick;g.position.y=.05*kick
   }
   yard.scale.y=reef;yard.position.y=14.41*(1-reef);
   yard.rotation.y=sin(relative)*.66;
   pennant.rotation.y=PI/2+relative;
   const ripple=(helm.luff?.51:.11+Math.min(.16,ship.speed/1300))+.55*slack;
   for(let i=0;i<cloth.count;i++){
    const x=rest[i*3],y=rest[i*3+1],z=rest[i*3+2];
    const belly=Math.max(0,Math.min(1,(14.4-y)/8.96));
    cloth.setXYZ(i,x,y,z-flat(y)+ripple*belly*sin(t*(helm.luff?13:5)+x*.7-belly*5))
   }
   cloth.needsUpdate=true;main.geometry.computeVertexNormals();colours?.(Play.save,t,walking,relative,ripple,helm.luff,flat)
  }
 }
 return group
}
