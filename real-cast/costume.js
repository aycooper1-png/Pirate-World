// Original seam patterns in the skeleton's neutral pose. Each row describes a
// measured cross-section [height, width, depth, forward, dye, lateral, fold, tilt].
// Overlays sample those same sections, so the embroidery follows the fabric.
import {Color} from 'three';
const {PI,cos,sin,min,max,abs}=Math,tau=2*PI;
const dyes=new Map();
function tone(c,f=1){
 if(typeof c==='string'){
  if(!dyes.has(c))dyes.set(c,new Color(c));
  c=dyes.get(c)
 }
 return f===1?c:c.clone().multiplyScalar(f)
}
const lerp=(a,b,t)=>a+(b-a)*t;
const mix=(a,b,t)=>a.map((x,k)=>lerp(x,b[k],t));

const night='#211b1b',gold='#b48b54',bright='#e0bd83',linen='#dbc99f',ox='#472920',hide='#694130';
const ink='#191a27',SLATE='#34384f',edge='#596078',TEAL='#1d5156',saddle='#915b34',shadow='#291c20';
const market=[
 ['#61343a','#633d2e','#dcb782'],['#27585c','#272e3e','#b09e79'],
 ['#49354b','#214044','#b88049'],['#243658','#302638','#997854'],
 ['#7e4636','#443431','#c9a572'],['#434f36','#523326','#c9a777']
];
export function costume(M,o){
 // Your own captain's coat colour, taken down to wool and sea light. Without one, the first captain's cloth.
 const cloth=(c,to,t)=>'#'+new Color(c).lerp(new Color(to),t).getHexString(),slate=o.marine?'#e2e9e5':o.uniform?cloth(o.uniform[0],'#23242e',.34):SLATE,teal=o.marine?'#28475e':o.uniform?cloth(o.uniform[1],'#2a2620',.42):TEAL;
 const {hero,job,female,skin,seed=0,plain,kind,b}=o;
 const armed=hero||job==='watch',trader=job==='trader',canal=trader&&b.culture==='roma';
 const field=job==='gardener',craft=field||job==='artisan'||job==='porter',bare=(craft||job==='sailor')&&!o.rugged;
 const organic=kind==='plume'||kind==='reef';
 const nobility=job==='envoy'||job==='scholar';
 const [base,lining,trim]=hero?[slate,teal,gold]:armed?['#414757','#592a29',gold]:field?['#777640','#50432c','#b3a060']:
  canal?['#33505b','#412735','#c6a96b']:trader?['#264347','#523650','#c3a679']:
  market[(seed+o.i+b.id)%6];
 const dye=o.guest?.coat?new Color(o.guest.coat).lerp(new Color(base),.51):base;
 const n=hero?36:plain?14:26,m=hero?20:plain?8:14;
 const part=(style='cloth',zone='torso')=>M.part(style,zone);
 function loft(rows,count,flutes=0,pants=false,warp=null,blend=0){
  const point=(r,a,off=0)=>{
   const [y,w,d,z,,x=0,f=0,tilt=0]=r;
   const dr=off+f*(
    .74*cos(flutes*a+1.7*y)+.32*cos(3*a-4*y)+.18*sin(5*a+.9*y));
   const ease=pants&&y<2.87&&x*sin(a)<0?.88:1;
   return [x+(w+dr)*sin(a)*ease,y+tilt*cos(a)+(warp?warp(a,y):0),z+(d+dr)*cos(a)]
  };
  let old;
  for(let j=0;j<rows.length;j++){
   const row=rows[j],prev=rows[j-1];
   const ring=Array.from({length:count},(_,i)=>{
    const a=tau*i/count,c=cos(flutes*a+1.7*row[0]);
    return {p:point(row,a),v:(1+.067*cos(a-.45)+min(.24,abs(row[6]||0)*7)*c)}
   });
   if(old&&prev[4])for(let i=0;i<count;i++){
    const k=(i+1)%count,u=old[i],v=old[k],w=ring[k],x=ring[i],c=prev[4];
    const color=blend&&row[4]?tone(c).clone().lerp(tone(row[4]),blend):c;
    M.quad(u.p,v.p,w.p,x.p,[tone(c,.953*u.v),tone(c,.953*v.v),tone(color,w.v),tone(color,x.v)])
   }
   old=ring
  }
  return (a,y,gap=0)=>{
   let j=1;
   while(j<rows.length-1&&rows[j][0]<y)j++;
   const lo=rows[j-1],hi=rows[j],t=max(0,min(1,(y-lo[0])/(hi[0]-lo[0]||1)));
   return mix(point(lo,a,gap),point(hi,a,gap),t)
  }
 }
 function oval([x,y,z],w,h,d,c,k=8,v=4){
  const at=(a,b)=>[x+w*cos(b)*sin(a),y+h*sin(b),z+d*cos(b)*cos(a)];
  for(let j=0;j<v;j++){
   const b=PI*(j/v-.5),t=b+PI/v,q=tone(c,.67+.54*j/v);
   for(let i=0;i<k;i++){
    const a=tau*i/k,u=a+tau/k;
    if(j)M.tri(at(a,b),at(u,b),at(u,t),q);
    if(j<v-1)M.tri(at(u,t),at(a,t),at(a,b),q)
   }
  }
 }
 // A strip between two smoothly sampled pattern edges.
 function strip(at,steps,c){
  let a=at(0,0),b=at(0,1);
  for(let j=1;j<=steps;j++){
   const d=at(j/steps,0),e=at(j/steps,1);
   M.quad(a,d,e,b,typeof c==='function'?c((j-.5)/steps):c);
   a=d;b=e
  }
 }
 function sunburst(f,r,N=8){
  const p=(a,t)=>f(r*t*sin(a),r*t*cos(a));
  for(let j=0;j<N;j++){
   const a=tau*j/N,h=p(a,j%2?.67:1);
   M.tri(p(a-PI/N,.298),p(a,0),h,bright);
   M.tri(h,p(a,0),p(a+PI/N,.298),gold)
  }
 }

 // Four anchors over the sternum and against the spine. Diagonal tension
 // converges at the buckle, with compression between rib cage and belt.
 const W=female?.609:.753,H=female?.451:.477,N=female?.173:.22;
 part('skin','neck');
 const neck=loft([
  [4.74,W*.589,.231,.013,tone(skin,.68),0,.012,-.075],
  [4.93,W*.602,.284,.014,tone(skin,.83),0,.011,-.066],
  [4.987,W*.638,.304,.004,tone(skin,.97),0,.005,-.048],
  [5.042,W*.519,.284,-.003,tone(skin,1.02),0,.007,-.033],
  [5.119,N*1.378,N*1.144,-.028,skin,0,.006,-.021],
  [5.199,N*1.121,N*1.067,-.031,tone(skin,.84),0,.007],
  [5.324,N*1.065,N*1.046,-.027,tone(skin,.77),0,.008],
  [5.397,N*1.043,N,-.018,tone(skin,.67)],[5.58,N*.656,N*.81,0]
 ],n,4,false,(a,y)=>-.036*cos(a*4)*max(0,1-abs(y-4.97)*5));
 if(bare)for(const s of [-1,1]){
  const shade=(v)=>tone(skin,v*.46+.54);
  // Clavicle and projected front edge of the sternomastoid.
  for(const [a,b,c] of [[0,.62,.843],[.62,1,1.09]]){
   strip((t,v)=>neck(s*(.054+.898*t),4.962+.061*lerp(a,b,v)-.028*t*t,.012*sin(PI*t)),9,shade(c));
   strip((t,v)=>neck(s*(.146+.947*t+.208*lerp(a,b,v)),4.991+t*.341,.01*sin(PI*t)),9,shade(c+.025))
  }
 }
 part(armed?'suede':'cloth');
 const bottom=armed?ink:tone(dye,.63);
 const core=loft([
  [2.805,.33,.239,-.03,bottom],[3.09,.5,.301,-.01,bottom],[3.46,H,.31,-.01,dye],
  [3.651,H+.007,.333,-.02,tone(dye,.55),0,.018],
  [3.743,H+.061,.387,-.017,tone(dye,.77),0,.021,.027],
  [3.815,H+.072,.379,-.004,tone(dye,1.15),0,.027,-.013],
  [3.87,H+.047,.345,.006,tone(dye,.73),0,.026,-.019],
  [3.937,H+.069,.366,.007,dye,0,.028,-.017],[4.029,H+.054,.336,.001,tone(dye,.85),0,.018,-.026],
  [4.108,W-.112,.344,.012,dye,0,.022,-.041],
  [4.288,W-.059,.366,.024,tone(dye,.877),0,.021,-.002],
  [4.38,W-.014,.382,.028,dye,0,.012,.018],
  [4.562,W,.406,.031,tone(dye,1.134),0,.009],
  [4.711,W+.015,.386,.011,dye,0,.017,.018],
  [4.86,W-.01,.328,.01,tone(dye,.88),0,.007],
  [4.939,W-.109,.274,-.01,dye,0,0,bare?-.052:0],
  [4.972,.477,.279,-.018,dye,0,0,bare?-.114:0],[4.98,.407,.238,-.018,null,0,0,bare?-.114:0]
 ],n,6,false,(a,y)=>sin(a*2+y*4.43)*.116*max(0,1-abs(y-3.872)*2.3),.849);
 function ribbon(surface,y,height,col,offset=.015,steps=n){
  strip((t,v)=>surface(tau*t,typeof y==='number'?y+v*height:y(tau*t)+v*height,offset),steps,col)
 }
 function seal(P,r,gem){
  const [x,y,z]=P;
  oval([x,y,z-.063],r*.944,r*.947,.095,ox,12,5);
  oval(P,r,r,.045,gold,12,5);
  oval([x,y,z+.024],r*.834,r*.83,.037,ink,12,5);
  sunburst((u,v)=>[x+u,y+v,z+.064],r*.815);
  oval([x,y,z+.066],r*.233,r*.239,.022,gem)
 }
 // Overlapping cuirass fronts, seamless edge bindings and a folded collar.
 if(armed||trader||nobility){
  for(const s of [-1,1]){
   const panel=(t,v,k=.038)=>{
    const y=3.667+t*1.069;
    const inset=.091*max(0,(t-.729)/.271)+.107*max(0,1-9*t);
    return core(s*(v*(.443+.384*t)+.042+.052*t),y,k+.026*sin(PI*v)-inset)
   };
   part(armed?'leather':'silk');
   for(let j=0;j<6;j++)strip((t,v)=>panel(t,(j+v)/6),17,armed?tone(s<0?slate:base,.81+sin(j*.61)*.32):tone(dye,.782+sin(j*.61)*.28));
   for(const q of [.022,.926])strip((t,v)=>panel(t,q+v*.052,.057),17,armed?edge:trim);
   if(!plain){
    // Bound edge turns back over the seam. Its colour falls off under the wrap.
    strip((t,v)=>panel(.052+t*.857,.087+v*.029,.059),15,t=>tone(armed?s>0?gold:edge:linen,.74+.26*sin(t*PI)));
    if(armed&&s===1){
     const lock=(u,v)=>panel(.591+.11*u,.268+.552*v,.078);
     for(let j=0;j<2;j++){
      strip((t,v)=>lock(.076*v+.74*t+.182*j,.031+.321*t),4,tone(edge,.94))
     }
    }
   }
   if(armed)for(let j=0;j<3;j++){
    const h=.151+j*.161;
    strip((t,v)=>panel(h-.066*cos(.5*PI*t)+v*.029,t,.061),9,tone(ink,1.14));
    strip((t,v)=>panel(h-.066*cos(.5*PI*t)+.029+v*.011,t,.062),9,tone(edge,.759));
    if(!plain)oval(panel(h+.006,.885,.068),.013,.015,.011,trim,5,3)
   }
  }
 }
 if(bare){
  const trimNeck=loft([
   [4.903,.506,.351,.009,tone(lining,.71),0,0,-.123],
   [4.954,.503,.358,.013,lining,0,0,-.117],
   [4.973,.484,.347,.014,trim,0,0,-.107],
   [4.994,.472,.332,.009,tone(lining,1.12),0,0,-.101],
   [5.006,.453,.326,.003,tone(lining,.57),0,0,-.096],
   [4.948,.369,.257,-.015,null,0,0,-.092]
  ],n,5,false,(a,y)=>-.027*cos(a*4)+.013*cos(a*2)-.089*max(0,-cos(a)));
  ribbon(trimNeck,4.936,.012,hide,.007);
  const front=(t,v,d=0)=>core(-1.243+2.136*t+.219*v,3.557+1.244*t+.093*(1-v),.049+.017*sin(PI*v)+d);
  part('leather');
  for(const [a,d,c] of [[0,.076,saddle],[.076,.41,hide],[.41,.924,hide],[.924,1,saddle]])strip((t,v)=>front(t,lerp(a,d,v)),25,c);
  if(!plain){
   // Top stitching follows the shoulder strap instead of cutting across the torso.
   for(const edge of [.121,.834])for(let j=0;j<17;j++)
    strip((t,v)=>front(.091+(.884/17)*(j+t*.593),edge+.031*v,.012),1,tone(trim,.91));
  }
  const last=t=>front(1,t);
  const strap=v=>[last(v),[.535+.166*v,4.946-.05*v,.183],
   [.491+.158*v,4.976-.034*v,.117],[.476+.152*v,4.989-.028*v,.01],
   [.449+.154*v,4.964-.026*v,-.131],[.387+.162*v,4.86,-.291],
   [.308+.142*v,4.52,-.351],[.265+.13*v,4.151,-.51]];
  const L=strap(0),R=strap(1);
  for(let j=1;j<L.length;j++){
   for(const [a,b,c] of [[0,.076,saddle],[.076,.41,hide],[.41,.924,hide],[.924,1,saddle]]){
    const p=(i,t)=>i===0?last(t):mix(L[i],R[i],t);
    M.quad(p(j-1,a),p(j,a),p(j,b),p(j-1,b),c)
   }
  }
  part('metal');
  for(const t of [.25,.32,.745,.792])strip((u,v)=>front(t+.016*v,-.092+1.184*u,.011),4,gold);
  seal(core(-.077,4.556,.019),.089,'#478982');
  if(field){
   // A sprig pinned through the keeper matches the basket of herbs.
   const [x,y,z]=front(.827,.5);
   const petal=(angle,r,w,h,offset,c)=>{
    const p=(t,v)=>[x+r*cos(angle)*t-w*sin(angle)*v,
      y+r*sin(angle)*t+w*cos(angle)*v,z+offset-r*.38*cos(angle)*t+h*t+.012*(1-abs(v))];
    for(const k of [-1,1]){
     const side=tone(c,k>0?1:.74);
     M.quad(p(0,0),p(.51,k),p(.85,.6*k),p(.75,0),side);
     M.tri(p(.75,0),p(.85,.6*k),p(1,0),side)
    }
   };
   part('cloth');
   for(const a of [.298,1.44,3.76,4.73])petal(a,.213,.056,.024,.043,'#80a054');
   for(let j=0;j<6;j++)petal(tau*j/6+.25,.135,.053,.046,.058,'#fff1c3');
   part('metal');oval([x,y,z+.092],.049,.049,.052,'#e5a52e')
  }
  part('leather');
  for(const s of [-1,1]){
   const chain=(t,v)=>core(-.077+s*(.023+.44*t+.022*v),4.556+.288*t+.037*t*t,.021);
   strip(chain,12,shadow);
   if(!plain)strip((t,v)=>core(-.077+s*(.025+.44*t+.007*v),4.556+.288*t+.037*t*t,.028),12,gold);
   strip((t,v)=>mix(chain(1,v),trimNeck(s*(.697+.033*v),4.953,.009),t),4,shadow)
  }
 }
 if(armed||trader||nobility||o.rugged){
  part('silk','chest');
  const sc=armed&&!hero?'#612f36':lining;
  // The mantle is wrapped from the right shoulder down over the breastplate.
  // Draped low on the left, its cloth gathers under the compass pin.
  const cowl=loft([
   [4.49,.448,.396,.043,tone(sc,.39),0,.016,-.031],
   [4.567,.543,.554,.032,tone(sc,.651),0,.012,-.066],
   [4.643,.593,.584,.033,tone(sc,1.144),0,.018,-.066],
   [4.696,.616,.541,.032,tone(sc,.719),0,.017,-.059],
   [4.725,.628,.513,.031,tone(sc,.53),0,.016,-.057],
   [4.794,.684,.564,.024,tone(sc,.963),0,.014,-.057],
   [4.856,.731,.557,.024,tone(sc,1.14),0,.025,-.052],
   [4.895,.699,.507,.019,tone(sc,.812),0,.015,-.048],
   [4.934,.664,.459,.012,tone(sc,.492),0,.016,-.044],
   [5.01,.674,.477,.018,tone(sc,1.067),0,.013,-.038],
   [5.078,.578,.451,0,tone(sc,1.28),0,.017,-.034],
   [5.15,.474,.378,0,tone(sc,1.061),0,.014,-.023],
   [5.192,.326,.318,-.009,tone(sc,.638),0,.01,-.017],
   [5.209,.158,.152,-.027,tone(sc,.488)]
  ],n,6,false,(a,y)=>{
   const fold=Math.max(0,1-(y-4.49)*1.31);
   return sin(a+.156)*.144*fold+.106*sin(a)**4*fold+.043*sin(a*2-y*4.068)+.026*cos(a*3-.387)*fold
  },.89);
  const selvedge=a=>4.609+.009*sin(4*a);
  ribbon(cowl,selvedge,.019,hero?'#437e7e':tone(sc,1.49),.011);
  if(trader){
   part('leather','chest');
   for(const h of [4.62,4.827]){
    const tab=(t,v,k=0)=>cowl(t-.5,h+.079*v+.022*sin(4*t),.023+k);
    strip(tab,14,tone(hide,.86));
    for(const d of [.045,.843])strip((t,v)=>tab(t,d+.102*v,.006),14,saddle);
    part('metal','chest');
    for(const s of [-1,1])oval(tab(.5+s*.399,.46,.024),.03,.036,.026,gold);
    if(!plain){
     for(const s of [1,-1])strip((t,v)=>tab(.5+s*(.074+.024*v),-.16+t*1.31,.022),5,gold);
     for(const y of [-.191,1.08])strip((t,v)=>tab(.409+.182*t,y+v*.116,.022),4,gold)
    }
    part('leather','chest')
   }
  }else{
   part('metal','chest');
   seal(cowl(-.44,4.669,.031),hero?.168:.139,'#6ab5af')
  }
 }
 if((hero||trader)&&!organic&&!o.marine){
  part('cloth','cape');
  const cape=(u,t,d=0)=>[(u-.5)*((hero?1.286:1.227)+.186*t)-.044*t,
    4.956-.126*(2*u-1)**2-t*((hero?2.093:.992)-.31*abs(u-.5)+.103*sin(u*9))+.396*max(0,1-abs(u-.5)*9)*t**7,
    -.325-(hero?.923:.456)*t-(trader?.05*abs(u-.5):0)-.023*t*sin(u*33+1.74*t)-.063*sin(t*PI)-(.024+.085*t)*cos(u*PI*6+t)-d];
  const sun='#ffdc91',lit='#fff1ba',brass='#c38b44',sea=o.uniform?cloth(o.uniform[0],'#ffffff',.05):'#126d71';
  const rows=[0,.16,.32,.49,.62,.78,.82,.86,.916,.954,.98,1];
  for(let j=0;j<22;j++){
   for(let k=1;k<rows.length;k++){
    const f=(a,b)=>cape((j+a)/22,rows[k-1+b]);
    const c=hero?
     k===9?sun:k>9||j===0||j===21?ink:k===8?teal:tone(sea,.594+.665*(k/10)+.243*cos(.822*j+rows[k])):
     j===0||j===21?dye:k===9?trim:k>9?ink:tone(lining,.54+.43*(k/10)+.12*cos(.822*j));
    const light=(x,v)=>tone(c,.953-.127*(k===1)+.185*cos(.863*(x+j)+.6*rows[k-1+v]));
    M.quad(f(0,0),f(0,1),f(1,1),f(1,0),[light(0,0),light(0,1),light(1,1),light(1,0)])
   }
  }
  if(hero){
   // An embroidered compass rose in two golds and lacquered teal. The
   // radiating stitches are laid on the same warp as the flowing cloth.
   part('silk','cape');
   const rose=(x,y,d=.018)=>cape(.5+x*.722,.439-y*.521,d);
   for(const [r,width,c] of [[.356,.029,sun],[.316,.013,brass]]){
    strip((t,v)=>rose(sin(tau*t)*(r+v*width),cos(tau*t)*(r+v*width)),56,c)
   }
   for(let j=0;j<8;j++){
    const a=j*PI/4,r=j%2?.313:.508;
    const x=(t,v)=>rose(r*t*sin(a)+cos(a)*v*.094,r*t*cos(a)-sin(a)*v*.094,.028);
    for(const s of [-1,1])strip((t,v)=>x(t,s*v*(1-t)),11,s===1?lit:brass)
   }
   // A tight central tack. Separate cloth selvages carry tiny pennants
   // that frame the fork and pick up the coat's ochre edge.
   for(let j=0;j<10;j++){
    const a=j*tau/10,h=a+tau/10;
    const p=t=>rose(.082*sin(t),.082*cos(t),.047);
    M.tri(rose(0,0,.064),p(a),p(h),j<4?'#7dc2ac':'#214051')
   }
   for(const s of [-1,1]){
    const edge=(u,t,k=.016)=>cape(.5+s*(.451-u),t,k);
    strip((t,v)=>edge(v*.011,.091+.84*t),19,brass);
    for(const [u,v] of [[.083,.797],[.189,.854]]){
     const p=(q,w)=>edge(u+q,v+w,.024);
     M.tri(p(0,-.094),p(-.051,0),p(0,.063),sun);
     M.tri(p(0,-.094),p(.051,0),p(0,.063),brass)
    }
   }
  }
 }
 // Underbust wrap, cinch strap, two keepers and a cast bronze buckle.
 part('leather');
 const belt=loft([[3.077,.638,.452,-.017,shadow,0,0,-.026],
   [3.15,.653,.457,-.011,tone(hide,.81),0,.007,-.018],
   [3.237,.638,.461,-.009,hide,0,.012,.037],[3.342,.607,.418,-.01,ox,0,.007,.017],
   [3.471,H+.078,.398,-.004,shadow,0,.008,.006],[3.564,H+.086,.391,-.009,hide],
   [3.663,H+.074,.394,-.018,ox,0,.011,.007],[3.703,H+.062,.381,-.012,ox],[3.761,H-.024,.33,-.021]
 ],n,5,false,null,.744);
 ribbon(belt,a=>3.224-.05*sin(a),.014,tone(saddle,.923),.017);
 ribbon(belt,a=>3.337+.085*sin(a),.176,hide,.028);
 for(const y of [3.352,3.479])ribbon(belt,a=>y+.085*sin(a),.012,saddle,.038);
 part('metal');
 const clasp=(u,v)=>belt(u,3.431+v+.081*u,.061);
 for(let s of [-1,1]){
  part('leather');
  for(const h of [.354,1.322])strip((t,v)=>belt(s*(h+v*.093),3.266+.297*t+.063*s,.049),6,h>1?hide:ox);
  part('metal');
  strip((t,v)=>clasp(s*(.237+.056*v),-.134+t*.268),6,gold);
  strip((t,v)=>clasp((t-.5)*.585,s*(.096+.035*v)),7,tone(gold,s===1?1.19:.87));
  for(let j=0;j<3;j++)oval(clasp(s*(.453+.211*j),0),.024,.026,.02,j===1?shadow:gold,6,4)
 }
 strip((t,v)=>clasp(-.24+.282*t,v*.037),4,bright);
 if(hero||trader||craft){
  // Gusset, curved flap, rolled edge and small cast catch.
  part('leather');
  const side=trader?1:-1;
  const bag=(u,t,d=0)=>{
   const h=2.944+t*.575+.044*u**4*(1-t);
   const a=side*(.789+.297*u+.039*(1-t));
   const k=d+.126+.038*sin(t*PI)-.044*u**4-.039*(.5-t)**2;
   return [(.663+k)*sin(a),h+.041*u, (.473+k)*cos(a)+.037]
  };
  for(const s of [-1,1]){
   strip((t,v)=>bag(s,t,-v*.169),7,s<0?ox:hide);
   strip((t,v)=>bag(2*t-1,(1+s)*.5,-v*.169),7,hide)
  }
  for(let j=-4;j<4;j++){
   const pocket=(t,v)=>bag((j+v)/4,t);
   const flap=(t,v,d=0)=>{
    const u=(j+v)/4;
    return bag(u,.517+.124*u*u+.489*t*(1-.251*u*u),.037-.031*t+d)
   };
   strip(pocket,7,tone(hide,1-.047*abs(j+.5)));
   strip(flap,5,tone(saddle,1-.071*abs(j+.5)));
   strip((t,v)=>flap(.069*t,v,.006),2,ox)
  }
  strip((t,v)=>bag(1.007,.118+.69*v,.011-t*.14),6,tone(ox,.91));
  for(const side of [-.78,.78])strip((t,v)=>bag(side+v*.034,.055+t*.564,.012),7,ox);
  // Stitched flap and the folded keeper around the latch.
  if(!plain)for(let j=0;j<16;j++){
   strip((t,v)=>{
    const u=(j+t*.616)/8-1;
    return bag(u,.593+.107*u*u+.014*v,.043)
   },1,tone(trim,.893))
  }
  strip((t,v)=>bag((v-.5)*.473,.263+t*.577,.043),6,ox);
  strip((t,v)=>bag((v-.5)*.421,.257+t*.133,.053),3,saddle);
  part('metal');
  oval(bag(0,.43,.056),.044,.049,.033,gold)
 }
 for(const s of [-1,1]){
  const sign=s>0?'+':'-',leg='leg'+sign,arm='arm'+sign,hand='hand'+sign;
  part('suede',leg);
  const loose=bare||o.rugged;
  const cloth=bare?'#613a2d':o.draped?'#544352':'#292637';
  const W=loose?.246:.206,D=loose?.277:.226;
  const trousers=loft([
   [.908,.153,.144,.004,night,.36*s],[1.117,.162,.181,.009,cloth,.36*s,.014],
   [1.301,.171,.185,.03,tone(cloth,.61),.351*s,.006],[1.363,.198,.242,.051,cloth,.354*s,.021,.021],
   [1.435,.198,.227,.055,tone(cloth,.76),.351*s,.016,-.021],
   [1.492,W*.944,D,.056,cloth,.35*s,.022,.013],[1.54,W*.937,D*.818,.087,tone(cloth,.81),.353*s,.016,.029],
   [1.637,W,D,.07,tone(cloth,1.2),.35*s,.018,.022],[1.812,W,D,.055,tone(cloth,.87),.35*s,.017,-.042],
   [1.868,W-.009,D,.045,tone(cloth,.842),.346*s,.016,-.044],
   [1.935,W+.023,D+.019,.041,cloth,.347*s,.021,-.054],
   [1.979,W+.011,D+.025,.041,tone(cloth,.89),.352*s,.013,-.063],
   [2.096,W+.027,D+.051,.027,tone(cloth,1.17),.354*s,.013],
   [2.356,W+.046,D+.068,-.009,cloth,.35*s,.017],
   [2.71,loose?.316:.282,loose?.339:.295,-.012,tone(cloth,.78),.334*s,.021],
   [2.917,.264,.307,-.012,tone(cloth,.62),.299*s,.013],
   [3.055,.23,.283,-.011,cloth,.293*s,.007],[3.184,.234,.296,-.009,cloth,.265*s],[3.259,.13,.179,0,null,.225*s]
  ],m,5,loose,(a,y)=>(armed?.049:.114)*sin(a*s+y*5)*max(0,1-abs(y-1.884)*2.46),.855);
  // Split flaps follow their respective thigh. The upper edge is gathered
  // into a single waistband. No rigid sheet bridges the opening at mid-stride.
  part(hero?'suede':'cloth',leg);
  const front=armed?-.693:bare?-.884:-.727;
  const bottom=trader?1.577:armed?2.278:bare?2.529:nobility?2.108:2.47;
  const sheet=(u,t,l=0)=>{
   const a=lerp(front+.037*t**2,4.211-.081*t,u);
   const fall=(hero?.466:trader?.203:.109)*u+.055*sin(7*u+.795*s);
   const bias=(armed||trader?.062:.048)*s*cos(u*PI*1.68);
   const y=lerp(3.291,bottom-fall+bias+.069*sin(11*u+.143*s)-.081*abs(sin(8*u-.913)),t);
   const b=trousers(s*a,y,l+.076+(bare?.082:trader?.123:.147)*t*t+.022*sin(u*32));
   b[0]+=s*(.021*t*t+.026*sin(u*19)*t);
   b[2]+=.031*t*sin(u*28+.3*t);
   const size=min(1,max(0,(y-3.077)/.194));
   const x=s*(.033+(.619-.107*size)*sin(u*PI));
   const z=(.443-.098*size)*cos(u*PI);
   const alpha=max(0,min(1,(y-2.664)*2.40));
   const seam=min(1,abs(.5-u)*2)**3;
   const gather=alpha+(1-alpha)*seam*max(0,min(1,(y-2.476)*3.01));
   return [lerp(b[0],x,gather),y,lerp(b[2],z+Math.sign(z)*l,gather)]
  };
  const cuts=hero?22:plain?9:16;
  const bands=[0,.122,.25,.393,.52,.67,.82,.861,.98,1];
  for(let j=0;j<cuts;j++)for(let k=1;k<bands.length;k++){
   const at=(u,v)=>sheet((j+u)/cuts,bands[k-1+v]);
   const c=k===7?armed||trader?trim:tone(dye,.71):k===8?lining:j<cuts*.26&&armed?teal:j<cuts*.18&&trader?lining:dye;
   // Long folds brighten on their crowns. Keep the ridge continuous
   // across all the panels so the skirt doesn't pick up horizontal bands.
   const light=(u,v)=>{
    const y=bands[k-1+v],angle=(j+u)/cuts*31+1.4*y;
    return tone(c,.591+.413*sin(1.73*y)+.162*cos(angle)+.123*sin(2.13*angle))
   };
   M.quad(at(0,0),at(0,1),at(1,1),at(1,0),[light(0,0),light(0,1),light(1,1),light(1,0)])
  }

  if(armed||trader){
   for(const u of [.018,.043,.969])strip((t,v)=>sheet(u+.01*v,t,.022),14,trim);
   if(!plain)for(const u of [.065,.895]){
    const tip=(q,w,l=.024)=>sheet(u+q,.748+w,l);
    M.tri(tip(0,-.112),tip(.037,0),tip(0,.078),bright);
    M.tri(tip(0,-.112),tip(-.037,0),tip(0,.078),trim)
   }
   for(let k=1;k<cuts;k++){
    const t=k/cuts;
    M.tri(sheet(t-.026,.856,.022),sheet(t,.808,.023),sheet(t+.026,.856,.022),trim)
   }
  }
  const leather=armed?'#3e2827':bare?'#66432e':'#473134';
  const lace=bare?'#835737':'#704335';
  // Boot last. Separate ball, instep, heel and raised toe.
  part('leather',leg);
  const x=s*.36;
  const boot=loft([
   [.007,0,0,.129,night,x],[.005,.162,.318,.134,night,x+s*.011],[.051,.177,.343,.143,night,x+s*.012],
   [.088,.179,.349,.15,tone(leather,1.35),x+s*.011],[.117,.175,.345,.146,leather,x+s*.011],
   [.173,.17,.332,.138,leather,x+s*.017],[.225,.161,.28,.097,leather,x+s*.013],
   [.252,.16,.241,.062,tone(leather,.81),x+s*.006],[.339,.151,.181,.002,leather,x,.007,.015],
   [.411,.176,.194,.006,tone(leather,.68),x,.016,.018],[.487,.154,.166,-.013,leather,x,.008,.008],
   [.622,.16,.162,-.026,leather,x],[.907,.199,.207,-.021,leather,x],
   [1.08,.212,.219,-.009,tone(leather,.82),x],[1.182,.218,.228,.007,leather,x],
   [1.239,.148,.157,.019,null,x]
  ],m,5);

  const flap=bare?saddle:hide;
  const cuff=loft([[.862,.194,.196,-.018,ox,x],
    [.893,.234,.231,-.015,tone(flap,.72),x,.009,-.044],
    [1.003,.266,.257,-.011,flap,x,.013,-.029],
    [1.114,.239,.251,.012,tone(flap,.86),x,.006,.039],
    [1.233,.269,.282,.023,flap,x,.018,.036],
    [1.326,.251,.27,.036,ox,x,.003,.062],
    [1.343,.146,.139,.019,null,x]],m,5,false,(a,y)=>.102*sin(a*s-.48)*(.721+.167*cos(y*6.51)));
  ribbon(cuff,1.274,.018,bare?hide:gold,.017,m);
  if(!bare){
   strip((t,v)=>boot(-.288+v*.576,.298+.565*t,.012),8,ox);
   strip((t,v)=>boot((t-.5)*2.953,.168+.072*cos((t-.5)*3.1)+.014*v,.012),14,tone(saddle,.972));
   for(let j=0;j<4;j++)for(const d of [-1,1]){
    strip((t,v)=>boot(d*(t-.5)*1.19,.448+.112*j+.093*t+.029*v,.036),7,lace);
    oval(boot(d*.584,.477+.109*j,.033),.015,.021,.018,gold,5,3)
   }
  }
  ribbon(cuff,a=>1.068+.054*sin(a),.067,ox,.022,m);
  if(bare)for(let j=0;j<4;j++)ribbon(boot,a=>.498+j*.091+.059*sin(a+PI*j),.051,lace,.019+.009*(j%2),m);
  ribbon(boot,a=>.272+.041*cos(a-s*.741),.046,ox,.019,m);
  oval(boot(s*1.027,.339,.033),.032,.033,.039,gold);
  part('metal',leg);
  oval(cuff(s*1.19,1.173,.031),.021,.051,.047,gold);
  if(armed){
   const guard=(u,t,l=0)=>{
    const point=trousers(1.213*u,1.324+.524*t-.128*(1-abs(u))*(1-t)-.073*abs(u)*t,l+.038+.046*(1-abs(u))-.017*t);
    point[2]=.057+(.32+.031*sin(t*PI)+l)*(1-.619*abs(u));
    return point
   };
   for(let i=-4;i<4;i++){
    strip((t,v)=>guard((i+v)/4,t),9,abs(i+.5)>3?edge:slate);
    for(const h of [.042,.905])strip((t,v)=>guard((i+v)/4,h+.052*t,.013),2,gold)
   }
   for(const d of [-1,1]){
    M.tri(guard(d*.263,.631,.022),guard(0,.881,.022),guard(0,.431,.022),d<0?trim:bright);
    oval(guard(d*.777,.511,.02),.018,.021,.016,gold,6,4)
   }
  }
  // Anatomical stations from the ulnar head to the raised deltoid.
  const fabric=bare?skin:trader?dye:armed?tone(slate,.76):lining;
  // Keep the deltoid profile for fitting the short sleeve, but omit the
  // covered skin above the rolled hem so it cannot poke through on a wave.
  const shoulder=craft&&bare?null:fabric;
  part(bare?'skin':'cloth',arm);
  const sleeve=loft([
   [3.612,.143,.153,.012,fabric,s*1.003],[3.756,.174,.173,-.024,fabric,s*.973],
   [3.842,.166,.189,-.068,fabric,s*.955],[3.946,.169,.159,-.041,fabric,s*.947,.009],
   [4.059,bare?.209:.184,bare?.223:.21,-.019,fabric,s*.917,.009],[4.247,bare?.229:.22,bare?.254:.242,-.015,fabric,s*.889,.009],
   [4.389,.207,.218,-.033,fabric,s*.849,.008],[4.542,.249,.262,-.029,shoulder,s*.821],
   [4.702,.277,.292,-.013,shoulder,s*.787],[4.816,.244,.257,-.01,shoulder,s*.753],
   [4.896,.156,.171,-.03,shoulder,s*.707],[4.91,.04,.034,-.02,null,s*.674]
  ],m,5);
  if(craft||!bare){
   part('cloth',arm);
   const cuff=bare?4.344:3.892;
   const draped=trader?lining:dye;
   const hems=[[0,.008,lining],[.031,.054,trim],[.074,.067,draped],[.153,.079,draped],
    [.173,.026,tone(draped,.61)],[.224,.054,draped],[.316,.036,draped],[.407,.047,draped],
    [.485,.051,draped],[.536,.045,draped],[.571,.028,draped]];
   for(let j=1;j<hems.length;j++){
    strip((t,v)=>{
     const [h,r]=hems[j-1+v];
     // The rolled sleeve opens on the outer arm and narrows at the armpit.
     const inner=max(0,-sin(t*tau)*s);
     const width=r*(.95-.61*inner)+.01*sin(18*t);
     return sleeve(t*tau,min(4.902,cuff+h*(bare?1.018:1)+.036*cos(tau*t)+.042*sin(t*tau*s+7*h)),width)
    },m,hems[j-1][2])
   }
   if(bare){
    const edge=(a)=>sleeve(a*tau,min(4.902,cuff+.571*1.018+.036*cos(tau*a)+.042*sin(a*tau*s+7*.571)),.028*(.95-.61*max(0,-sin(tau*a)*s))+.01*sin(18*a));
    strip((t,v)=>v?[s*.641,4.954,-.019]:edge(t),m,dye)
   }
  }
  if(armed||trader){
   const width=trader?.342:s===1?.354:.319;
   const low=trader?4.247:s===1?4.351:4.503;
   const top=trader?5.019:s===1?5.054:5.012;
   part(trader?'silk':'suede',trader?arm:'pauldron'+sign);
   const col=trader?lining:ink;
   const pauldron=loft([[low-.03,.224,.257,-.022,ink,s*.856,.008,.047],
    [low,width+.051,width+.054,-.023,col,s*.857,.009,.042],
    [low+.066,width+.038,width+.045,-.02,trim,s*.858,.009,.041],
    [low+.104,width+.029,width+.037,-.02,col,s*.833,.009,.032],
    [top-.249,width+.056,width+.051,-.017,tone(col,1.19),s*.782,.006,.036],
    [top-.129,width,width+.018,-.022,trader?lining:slate,s*.726,.014,.026],
    [top-.056,width*.887,width*.731,-.014,col,s*.653,.016,.013],
    [top,.238,.226,-.01,col,s*.588],[top-.032,.008,.006,-.013,null,s*.558]
   ],m,6,false,(a,y)=>((trader?.143:.102)*cos(a+s*1.02)+.04*cos(a*2-s*.35))*max(0,1-(y-low)*1.811));
   if(!trader){
    part('suede','pauldron'+sign);
    const fin=(t,v,l=0)=>{
     const u=2*t-1;
     return pauldron(s*(1.143+1.596*u),lerp(low+.159+.112*abs(u),top-.074-.086*u*u,v),.048+l+.048*(1-abs(u)))
    };
    // Roll the ends and undersides of the floating upper plate into the base.
    for(const k of [0,1]){
     strip((t,v)=>fin(t,k,-.113*v),18,k?ink:ox);
     strip((t,v)=>fin(k,t,-.061*v),4,ink)
    }
    // A layered shell with a bevelled top rail and the crest facing forward.
    for(let j=0;j<5;j++)strip((t,v)=>fin(t,(j+v)/5),18,tone(slate,.743+j*.109));
    strip((t,v)=>fin(t,.822+.146*v,.006),18,tone(edge,1.25));
    part('metal','pauldron'+sign);
    strip((t,v)=>fin(t,.09*v,.013),18,tone(trim,.752));
    if(!plain)strip((t,v)=>fin(t,.753+.026*v,.012),18,tone(gold,.795));
    if(hero&&s===1){
     for(let i=0;i<3;i++){
      const t=.246+.064*i;
      const p=(u,v)=>fin(t+.029*u,.37+v*.137,.014);
      M.tri(p(-1,0),p(0,1),p(0,-1),trim);
      M.tri(p(1,0),p(0,1),p(0,-1),gold)
     }
    }
    for(let j=0;j<3;j++)oval(pauldron((.181+.766*j)*s,low+.109,.011),.028,.031,.026,gold,6,3)
   }else{
    ribbon(pauldron,low+.152,.03,trim,.02,m);
    for(let j=0;j<m;j++){
     const a=tau*j/m;
     const v=(u,t)=>pauldron(a+tau*u/m,low+t,.03);
     M.tri(v(-.357,.167),v(0,.229),v(.357,.167),trim)
    }
   }
  }
  const handColor=armed?ox:skin;
  part('leather',arm);
  const bracer=loft([
    [2.996,.117,.148,.126,shadow,s*1.035],[3.052,.136,.159,.107,hide,s*1.036],
    [3.191,.156,.163,.089,leather,s*1.033,.012,.011],
    [3.257,.159,.164,.061,hide,s*1.031,.01,-.013],
    [3.432,.19,.198,.033,leather,s*1.012,.006,.023],
    [3.569,.21,.209,.013,hide,s*.995,.012,.052],
    [3.662,.209,.213,-.007,ox,s*.992,.003,.041],
    [3.713,.148,.136,-.01,null,s*.99]
  ],m,5);
  if(hero||trader){
   part('suede',arm);
   const guard=(u,t,d=0)=>bracer(u+s*.56,3.157+.437*t+.064*abs(u),.028+.036*(1-abs(u))+d);
   for(let j=-3;j<3;j++)strip((t,v)=>guard((j+v)*.269,t),5,tone(hero?slate:lining,1-.15*abs(j+.5)));
   for(const t of [.051,.873])strip((v,u)=>guard((v-.5)*1.611,t+.032*u,.019),6,trim);
   for(const d of [-1,1])M.tri(guard(d*.376,.463,.019),guard(0,.678,.02),guard(0,.183,.014),d===1?trim:gold);
   part('leather',arm)
  }
  for(const h of [3.098,3.503])ribbon(bracer,a=>h+.062*cos(a),.074,bare?hide:ox,.023,m);
  for(let j=0;j<3;j++)oval(bracer(1.247*s,3.178+j*.171,.014),.024,.028,.028,gold,6,3);
  // Hands, curved slightly inward, with the four aligned knuckles and
  // thumb web turning under the palm. Short leather sailing gloves.
  const glove=armed;
  part(glove?'leather':'skin',hand);
  loft([
   [2.704,.071,.127,.16,handColor,s*1.035],[2.779,.096,.17,.158,handColor,s*1.055],
   [2.904,.099,.167,.147,handColor,s*1.055],[2.999,.1,.133,.13,handColor,s*1.041],
   [3.073,.099,.123,.121,null,s*1.035]
  ],hero?10:7);
  if(hero)oval([s*1.138,2.869,.134],.022,.066,.073,gold,8,3);
  part(!glove||hero?'skin':'leather','fingers'+sign);
  for(let j=0;j<4;j++){
   const z=.274-.079*j,h=2.473+.029*abs(j-1)+.023*(j===3);
   const finger=hero?skin:glove?ox:skin;
   loft([[h,.007,.008,z+.014,finger,s*.928],[h+.031,.029,.03,z+.014,finger,s*.946],
    [h+.101,.032,.034,z+.014,tone(finger,.87),s*1.009],
    [2.717,.04,.04,z,glove?ox:finger,s*1.048],[2.775,.029,.031,z-.005,null,s*1.049]],hero?7:5)
  }
  part(glove?'leather':'skin',hand);
  loft([[2.636,.01,.012,.309,handColor,s*.922],[2.729,.045,.043,.322,handColor,s*.935],
   [2.824,.057,.051,.302,handColor,s*.973],[2.936,.051,.065,.231,null,s*1.033]],hero?8:6)
 }
}
