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
const satin='#fff1d5',gold='#f5ad4d',bright='#ffea92',ox='#612d28',tan='#b35a32',night='#17152c',ruby='#d3203d';
const ink='#121a36',mint='#61e2d2';
const jacquard=[
 ['#ba332d','#541d3a','#ffa45a','#ffeecb'],['#216e66','#122b45','#6bc7a5','#f4d8a2'],
 ['#663750','#1f2540','#cd7182','#f3d9aa'],['#333e78','#141933','#799cc9','#f5da96'],
 ['#94411f','#492130','#ffba5d','#fcedcc'],['#375466','#25304a','#a3cbc7','#ffd297']
];
export function costume(M,o){
 const [ocean,sea]=o.uniform||['#194479','#188691'];
 const {hero,east,job,rank,female,seed=0,skin,plain}=o;
 const formal=rank>=2,apron=job==='gardener'||job==='artisan',sailor=job==='sailor';
 const robe=east||o.draped,warrior=job==='watch',fur=o.rugged;
 const merchant=robe&&job==='trader';
 const canal=merchant&&o.b.culture==='roma';
 const [main,base,accent,lite]=hero?[ocean,ink,sea,satin]:canal?['#117e8b','#16244f','#ecb551','#fff6d6']:jacquard[east&&job==='trader'?0:east&&job==='gardener'?1:(seed*5+(o.b?.id||0)*3+o.i)%6];
 const dye=o.guest?.coat||main,lining=warrior?'#25314c':base;
 const belt=hero?ox:robe?lining:'#4f2c29',collar=fur?'#e8cab0':formal?gold:lite;
 const n=hero?32:plain?12:20,m=hero?18:plain?8:12,paints=hero||!plain;
 const part=(fabric='cloth',joint='torso')=>M.part(fabric,joint);
 function loft(rows,count,flutes=0,pants=false){
  const point=(r,a,off=0)=>{
   const [y,w,d,z,,x=0,f=0,tilt=0]=r;
   const dr=off+f*(
    .74*cos(flutes*a+1.7*y)+.32*cos(3*a-4*y)+.18*sin(5*a+.9*y));
   const ease=pants&&y<2.87&&x*sin(a)<0?.88:1;
   return [x+(w+dr)*sin(a)*ease,y+tilt*cos(a),z+(d+dr)*cos(a)]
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
    M.quad(u.p,v.p,w.p,x.p,[tone(c,.978*u.v),tone(c,.978*v.v),tone(c,w.v),tone(c,x.v)])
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
 function petals(f,r,c){
  if(canal){
   // The lock gates are repeated on the hem of the canal merchants.
   M.quad(f(-r,0),f(0,r),f(r,0),f(0,-r),[gold,lite,gold,accent]);return
  }
  for(let j=0;j<5;j++){
   const a=tau*j/5,p=(da,t)=>f(r*t*sin(a+da),r*t*cos(a+da));
   M.quad(p(-.43,.63),p(0,0),p(.43,.63),p(.08,1),[c,accent,c,c])
  }
 }
 // Full neck with the lower contour disappearing into the collar.
 part('skin','neck');
 const neckSize=female?1.04:1.27;
 loft([[4.82,.34,.267,0,tone(skin,.66)],[5.01,.197*neckSize,.188*neckSize,-.012,tone(skin,.84)],
  [5.225,.176*neckSize,.17*neckSize,-.017,tone(skin,.59)],[5.49,.204*neckSize,.182*neckSize,-.018,tone(skin,.67)],[5.59,.153*neckSize,.148*neckSize,-.013]],m);
 part();
 const width=female?.64:.693,waist=female?.432:.494,shoulder=warrior?.732:.697;
 const blouse=hero?ocean:dye,core=loft([
  [2.864,.263,.167,0,hero?'#282549':lining],[2.995,.472,.318,-.02,hero?'#282549':lining],[3.16,.499,.306,-.019,dye,0,.008],
  [3.329,.512,.322,-.016,tone(blouse,.71),0,.011],[3.516,waist+.048,.323,-.01,blouse,0,.009],
  [3.72,waist,.313,-.009,tone(blouse,.8),0,.011],[3.82,waist+.038,.342,0,blouse,0,.016],
  [3.891,waist+.032,.339,.002,tone(blouse,.71),0,.008],[4.085,width-.105,.355,.022,blouse,0,.014],
  [4.316,width-.037,.415,.052,blouse,0,.011],[4.501,width,.44,.05,tone(blouse,1.07),0,.009],
  [4.708,shoulder,.396,.019,blouse,0,.008],[4.865,shoulder-.009,.303,-.011,blouse,0,.003],
  [4.932,.56,.267,-.01,blouse],[5.032,.245,.217,-.01,blouse],[5.066,.16,.15,-.01]
 ],n,7);
 // Each facing is cut on the bias and curves onto the shoulder.
 const throat=hero?3.95:robe?4.075:4.253;
 const opening=(y,v)=>.053+(y-throat)*.56+.026*sin(5*y)+v;
 const fabric=(a,y,l=.023)=>core(a,y,l);
 part('silk');
 if(!apron){
 const bodice=(t,v)=>{
  const y=lerp(throat,hero?4.774:4.889,t);
  return fabric((2*v-1)*opening(y,0),y)
 };
 for(let j=0;j<6;j++)strip((t,v)=>bodice(t,(j+v)/6),10,hero?lite:tone(lite,.87));
 for(const s of [-1,1]){
  const lapel=(t,v)=>{
   const y=lerp(throat-.094,hero?4.728:4.866,t);
   return fabric(s*opening(y,v*(.26+.14*sin(PI*t))),y,.041+.018*sin(PI*v))
  };
  for(const [a,b,c] of [[0,.18,hero?bright:collar],[.18,.76,hero?sea:lining],[.76,1,hero?gold:accent]])
   strip((t,v)=>lapel(t,lerp(a,b,v)),12,c);
  if(hero||formal){
   part('metal');
   for(let j=0;j<4;j++){
    const y=3.871+j*.196;
    oval(fabric(s*(.455+.145*j),y,.045),.039,.043,.031,gold,6,3)
   }
   part('silk')
  }
 }
 }
 // Drapery around the waist and the lower edge of the sash.
 part('silk');
 const obi=hero?(o.marine?'#24384b':ruby):robe?accent:lining;
 const sash=loft([
  [3.134,.646,.469,-.006,tone(obi,.62),0,.004,-.028],[3.245,.649,.451,-.006,obi,0,.015,-.061],
  [3.346,.599,.422,-.009,tone(obi,.72),0,.013,-.027],[3.391,.59,.397,-.013,obi,0,.013,.022],
  [3.515,waist+.087,.381,-.012,tone(obi,.73),0,.009,.024],[3.576,waist+.078,.372,-.012,obi,0,.016,.017],
  [3.683,waist+.04,.355,-.015,tone(obi,.86),0,.009,.008],[3.699,waist-.005,.311,-.018]
 ],n,8);
 part(robe&&!hero?'silk':'leather');
 strip((t,v)=>sash(tau*t,3.39+.169*v-.082*sin(tau*t),.016),n,belt);
 for(const y of [3.383,3.548])strip((t,v)=>sash(tau*t,y+.019*v-.082*sin(tau*t),.028),n,hero?tan:gold);
 part('metal');
 const buckle=(x,y)=>sash(x+.127,3.455+y-.082*sin(x+.127),.047);
 for(const side of [-1,1]){
  strip((t,v)=>buckle(-.243+.486*t,side*(.083+.037*v)),4,gold);
  strip((t,v)=>buckle(side*(.19+.053*v),-.118+.236*t),3,bright)
 }
 if(robe||hero)oval(buckle(0,0),.067,.078,.04,hero?mint:ruby);
 // Bias-cut wrap, garden apron or captain's baldric.
 if(robe&&!hero&&!apron){
  part('silk');
  const obiCross=(t,v)=>fabric(lerp(-.715,.717,t)+.231*v,4.859-1.188*t,.081);
  for(const [u,v,c] of [[0,.22,lite],[.22,.88,lining],[.88,1,accent]])
   strip((t,w)=>obiCross(t,lerp(u,v,w)),15,c);
  if(merchant){
   // Bow gathered at the obi's back.
   for(const s of [-1,1]){
    const fold=(t,v)=>[s*(.049+t*.478),3.469+.145*t+v*(.088+.094*t),-.491-.14*sin(t*PI)+.06*v*v];
    for(let k=-3;k<3;k++)strip((t,v)=>fold(t,(k+v)/3),5,k===2?gold:accent);
    strip((t,v)=>[s*(.235*t+.18*v),3.45-t*.58,-.525-.11*t+.047*v],5,accent)
   }
   oval([0,3.455,-.543],.173,.154,.143,dye)
  }
 }
 if(apron){
  part('suede');
  const apronEdge=(t,v)=>fabric(v*(.556+.43*t**2),4.523-.846*t,.033);
  for(let k=-5;k<5;k++)strip((t,v)=>apronEdge(t,(k+v)/5),10,k===-5||k===4?accent:lite);
  for(const s of [-1,1]){
   const strap=(t,v)=>fabric(s*(.334+.345*t+.178*v),4.499+.405*t,.029);
   strip(strap,5,tone(lite,.8));
   oval(apronEdge(.069,.733*s),.044,.045,.033,ox,6,3)
  }
  petals((x,y)=>fabric(x/.383,4.106+y,.054),.143,dye)
 }
 if(!['plume','reef'].includes(o.kind)&&['gardener','porter','scholar','traveler','artisan'].includes(job)){
  // Follow the bib round the shoulder, rejoin the canvas at its upper lip.
  for(const s of [-1,1]){
   const strap=(v,k)=>fabric(s*(.334+.345*k+.178*v),4.499+.405*k,.029);
   const anchor=job==='artisan'?.252:.516;
   const path=(v)=>[
    strap(v,1),[s*(.403+.081*v),4.957,.171-.041*v],
    [s*(.405+.081*v),4.992,.084-.026*v],
    [s*(.409+.081*v),5.006,-.031],
    [s*(.411+.081*v),4.973,-.133],
    [s*(.416+.077*v),4.904,-.232],
    [s*(.388+.071*v),4.709,-.365],
    [s*(.363+.071*v),4.482,-(anchor-.085)],
    [s*(.349+.071*v),4.138,-anchor]
   ];
   const P=path(0),Q=path(1);
   if(!apron){
    const at=(t,v)=>fabric(s*(.399+.28*t+.178*v),4.534+.37*t,.044);
    strip(at,8,ox);
    oval(at(.02,.5),.049,.048,.028,gold,6,4)
   }
   for(let j=1;j<P.length;j++)
    M.quad(P[j-1],P[j],Q[j],Q[j-1],apron?tone(lite,.8):ox)
  }
 }
 if(hero&&!o.marine){
  part('leather');
  const baldric=(t,v,extra=0)=>fabric(lerp(-1.204,.916,t)+.18*v,4.79-1.181*t+.068*v,.114+extra);
  for(const [a,b,c] of [[-1,-.812,tan],[-.812,.81,ox],[.81,1,tan]])strip((t,v)=>baldric(t,lerp(a,b,v)),22,c);
  part('metal');
  for(const side of [-1,1]){
   strip((t,v)=>baldric(.397+.149*t,side*(.93+.272*v),.022),4,gold);
   strip((t,v)=>baldric(.471+.073*side+.024*v,-1.15+2.3*t,.024),6,bright)
  }
  for(const j of [.285,.612,.683,.754])oval(baldric(j,0,.015),.029,.028,.027,gold,6,3);
  // Broad shoulder mantle with a golden compass rose worked into the silk.
  part('silk');
  const cape=(u,t,l=0)=>[
   (u-.5)*(1.28+.18*t)+.081*t,
   4.878-t*(1.442-.35*cos(tau*u))-.116*cos(tau*u),
   -.313-.319*t-.082*sin(t*PI)-.081*cos(u*PI*6)*t+.098*(u-.5)**2-l
  ];
  for(let j=0;j<18;j++){
   const r=[0,.21,.5,.773,.821,.91,.931,.976,1];
   for(let i=1;i<r.length;i++){
    const c=j===0||j===17?gold:[ink,ocean,ocean,sea,ink,gold,sea,ink][i-1];
    const at=(k,q)=>cape((j+k)/18,r[i-1+q]);
    M.quad(at(0,0),at(1,0),at(1,1),at(0,1),c)
   }
  }
  part('metal');
  const rose=(x,y,e=.039)=>cape(.5+x/1.37,.454-y/1.61,e);
  strip((t,v)=>rose((.36+.019*v)*sin(t*tau),(.36+.019*v)*cos(t*tau)),32,gold);
  sunburst(rose,.463);
  oval(rose(0,0,.059),.079,.076,.051,mint);
  // A double wrap around the neck. Both ends join in a knot behind the shoulder.
  part('silk','chest');
  const neck=loft([
   [4.659,.372,.372,.039,'#721837',0,.019,-.093],[4.719,.633,.466,.035,ruby,0,.019,-.081],
   [4.793,.689,.522,.03,'#a40f33',0,.012,-.102],[4.857,.637,.457,.015,ruby,0,.024,-.075],
   [4.944,.582,.411,.009,'#ff4851',0,.017,-.059],[4.995,.492,.357,-.024,'#bd1633',0,.021,-.025],
   [5.066,.388,.327,-.031,ruby,0,.026,-.034],[5.142,.258,.231,-.008,'#9d183c',0,.012,-.01],
   [5.137,.156,.156,-.013]
  ],n,6);
  for(const y of [4.819,4.978])strip((t,v)=>neck(tau*t,y+.029*v+.052*sin(tau*t),.017),n,'#fa5251');
  oval([-.424,4.937,-.343],.213,.183,.235,'#bd1833',12,6);
  part('metal');
  oval([.314,4.837,.451],.163,.16,.08,gold,12,5);
  oval([.314,4.837,.5],.129,.127,.063,ink,12,5);
  sunburst((x,y)=>[.314+x,4.837+y,.569],.104);
  part('silk','scarf');
  for(let j=0;j<2;j++){
   const tail=(t,v)=>[-.366-t*(j?.773:1.364)+.127*sin(t*8)+v*sin(3*t)*.063,
    4.929-t*(j?1.15:.63)+sin(t*8+j*.51)*.169+v*(.114+.068*t)-.087*t**8*(1-abs(v)),
    -.339-t*(j?1.543:1.92)+.041*v*v];
   for(let k=-3;k<3;k++)strip((t,v)=>tail(t,(k+v)/3),26,t=>t>.88&&t<.921?gold:k===2?'#ff5961':j?'#9d1733':ruby)
  }
 }else{
  part('silk');
  const trim=fur?collar:robe?lining:accent;
  loft([[4.787,.311,.272,.018,trim,0,.003,-.059],[4.84,.376,.459,.029,trim,0,.009,-.039],
   [4.918,.425,.402,0,collar,0,.007,-.022],[4.972,.39,.343,0,trim,0,.005,-.029],
   [5.065,.284,.267,0,lining],[5.084,.146,.138,0]],m,5)
 }
 for(const s of [-1,1]){
  const sign=s>0?'+':'-',leg='leg'+sign,arm='arm'+sign,hand='hand'+sign;
  part('cloth',leg);
  const loose=robe&&!hero||sailor||job==='porter';
  const cloth=hero?'#282549':robe?lining:tone(lining,1.34);
  const W=merchant?.318:loose?.261:.211,D=merchant?.34:loose?.289:.236;
  const trousers=loft([
   [.908,.153,.144,.004,night,.36*s],[1.117,.162,.181,.009,cloth,.36*s,.014],
   [1.301,.171,.185,.03,tone(cloth,.61),.351*s,.006],[1.363,.198,.242,.051,cloth,.354*s,.021,.021],
   [1.436,.181,.202,.065,tone(cloth,.76),.351*s,.013,-.013],[1.53,W*.95,D,.057,cloth,.35*s,.019],
   [1.637,W,D,.07,tone(cloth,1.2),.35*s,.018,.022],[1.812,W,D,.055,cloth,.35*s,.009],
   [2.096,W+.027,D+.051,.027,tone(cloth,1.17),.354*s,.013],
   [2.356,W+.046,D+.068,-.009,cloth,.35*s,.017],
   [2.71,loose?.316:.282,loose?.339:.295,-.012,tone(cloth,.78),.334*s,.021],
   [2.917,.264,.307,-.012,tone(cloth,.62),.299*s,.013],
   [3.055,.23,.283,-.011,cloth,.293*s,.007],[3.184,.234,.296,-.009,cloth,.265*s],[3.259,.13,.179,0,null,.225*s]
  ],m,7,loose);
  if(merchant&&paints){
   for(let j=0;j<4;j++){
    const a=s*(.43+j*.591);
    strip((t,v)=>trousers(a+s*(.047*v+.052*t),1.56+t*1.18,.011),7,tone(accent,.64))
   }
  }
  // Split flaps follow their respective thigh. The upper edge is gathered
  // into a single waistband. No rigid sheet bridges the opening at mid-stride.
  part(hero?'suede':'cloth',leg);
  const front=hero?.093:-.899;
  const bottom=hero?2.47:canal?1.946:merchant?2.26:apron?2.43:formal?2.22:2.74;
  const sheet=(u,t,l=0)=>{
   const a=lerp(front+(hero?.39:.11)*t**2,3.988-.147*t,u);
   const y=lerp(3.291,bottom+.109*cos(3.63*u+.64*s)-(hero?.438:.098)*u,t);
   const b=trousers(s*a,y,.067+l+.036*min(1,max(0,(y-2.45)/.25)));
   const size=min(1,max(0,(y-3.136)/.155));
   const x=s*(.005+(.624-.094*size)*sin(u*PI));
   const z=(.421-.089*size)*cos(u*PI);
   const alpha=max(0,min(1,(y-2.825)*2.22));
   const seam=min(1,abs(.5-u)*2)**3;
   const gather=alpha+(1-alpha)*seam*max(0,min(1,(y-2.641)*3.01));
   return [lerp(b[0],x,gather),y,lerp(b[2],z+Math.sign(z)*l,gather)]
  };
  const cuts=hero?19:plain?9:14;
  const bands=[0,.122,.25,.393,.52,.67,.82,.861,.98,1];
  for(let j=0;j<cuts;j++)for(let k=1;k<bands.length;k++){
   const at=(u,v)=>sheet((j+u)/cuts,bands[k-1+v]);
   const c=hero?j===0||k===7?gold:k===8?sea:ink:apron&&j<cuts*.36?k===7?dye:lite:k===7?accent:k===8?lining:dye;
   M.quad(at(0,0),at(0,1),at(1,1),at(1,0),[tone(c,.78),c,c,tone(c,.809)])
  }
  if(merchant&&paints){
   for(let j=0;j<4;j++){
    const u=.086+.097*j,t=.59-.207*sin(j*1.955);
    petals((x,y)=>sheet(u+x*.062,t-y*.113,.027),j===0?1.06:.72,lite)
   }
  }
  if(hero){
   for(let j=0;j<6;j++){
    const u=(2+j*2)/cuts;
    M.tri(sheet(u-.04,.854,.028),sheet(u,.681,.028),sheet(u+.04,.854,.028),j%2?sea:gold)
   }
  }
  // Boot last. Separate ball, instep, heel and raised toe.
  part('leather',leg);
  const leather=hero?'#6a3026':warrior?'#402635':robe?'#3c2530':'#63372c';
  const lace=hero?tan:robe?tone(lite,.69):accent;
  const x=s*.36;
  const boot=loft([
   [.005,.162,.318,.134,night,x+s*.011],[.051,.177,.343,.143,night,x+s*.012],
   [.088,.179,.349,.15,tone(leather,1.35),x+s*.011],[.117,.175,.345,.146,leather,x+s*.011],
   [.173,.17,.332,.138,leather,x+s*.017],[.225,.161,.28,.097,leather,x+s*.013],
   [.252,.16,.241,.062,tone(leather,.81),x+s*.006],[.339,.151,.181,.002,leather,x,.007,.015],
   [.411,.176,.194,.006,tone(leather,.68),x,.016,.018],[.487,.154,.166,-.013,leather,x,.008,.008],
   [.622,.16,.162,-.026,leather,x],[.907,.199,.207,-.021,leather,x],
   [1.08,.212,.219,-.009,tone(leather,.82),x],[1.182,.218,.228,.007,leather,x],
   [1.239,.148,.157,.019,null,x]
  ],m,5);
  if(hero||formal||merchant){
   const cuff=loft([[1.041,.213,.225,-.008,ox,x,.003,.044],[1.076,.243,.259,-.014,gold,x,.002,.043],
    [1.107,.247,.26,-.013,leather,x,.004,.046],[1.25,.232,.249,.009,tan,x,.004,.042],
    [1.282,.223,.232,.022,ox,x,.004,.038],[1.28,.148,.147,.018,null,x]],m,5);
   strip((t,v)=>cuff(tau*t,1.184+.026*v,.009),m,tan)
  }
  if(apron||hero||warrior||sailor){
   for(const q of [-1,1]){
    strip((t,v)=>boot(tau*t*2,.53+t*.49+.052*v+q*.072*sin(4*PI*t),q<0?.012:.024),m*2,lace)
   }
  }
  if(hero){
   part('metal',leg);
   oval(boot(s*1.29,.413,.016),.026,.067,.065,gold);
   oval(boot(s*1.29,.413,.041),.018,.035,.036,ink);
   sunburst((u,v)=>boot(s*(1.52+u/.185),.885+v,.038),.093)
  }
  // The sleeve and forearm share the elbow cross-section. Cuffs and
  // flared folds are modeled into the surface to prevent exposed joints.
  part('cloth',arm);
  const silk=hero?lite:robe?dye:lining,sz=merchant?.296:apron?.188:.213;
  const sleeve=loft(apron?[
   [3.798,.176,.176,-.052,skin,s*.966],[3.94,.175,.18,-.053,skin,s*.942],
   [4.029,.18,.188,-.042,tone(skin,.75),s*.93],[4.067,.191,.196,-.041,lining,s*.918,.003],
   [4.085,.23,.213,-.039,tone(lite,.86),s*.918,.007,.012],[4.14,.235,.222,-.039,lite,s*.912,.012,.022],
   [4.204,.218,.214,-.039,tone(accent,.81),s*.902,.009,.013],
   [4.239,.222,.219,-.037,accent,s*.891,.011,-.006],[4.275,.216,.214,-.03,tone(dye,.71),s*.884,.008],
   [4.372,.225,.229,-.024,dye,s*.857,.012],[4.571,.222,.221,-.021,dye,s*.817,.009],
   [4.709,.237,.253,-.017,dye,s*.766,.008],[4.804,.202,.21,-.017,dye,s*.71,.007],
   [4.864,.112,.149,-.019,dye,s*.652],[4.895,0,0,-.014,null,s*.611]
  ]:[
   [3.798,.176,.176,-.052,lining,s*.966],[3.83,.192,.194,-.061,lining,s*.956],
   [3.886,sz,.211,-.071,robe?accent:lining,s*.95,.012,.035],
   [3.955,sz+.015,.231,-.068,tone(silk,.66),s*.943,.021,.049],
   [4.036,sz+.062,.261,-.057,silk,s*.934,.026,.058],
   [4.122,sz+.028,.243,-.05,tone(silk,.87),s*.909,.022,.061],
   [4.269,sz+.049,.247,-.041,silk,s*.881,.02,.027],
   [4.499,.261,.253,-.028,silk,s*.832,.018,.013],
   [4.683,.271,.274,-.019,tone(silk,.86),s*.782,.011],
   [4.812,.222,.202,-.019,silk,s*.755,.006],[4.89,.135,.12,-.019,silk,s*.649],
   [4.91,0,0,-.019,null,s*.583]
  ],m,6);
  if(!apron)for(const y of [4.535,4.606])
   strip((t,v)=>sleeve(tau*t,y+.047*v+.053*sin(tau*t*s),.009),m,hero?gold:accent);
  if(hero||warrior){
   // Layered epaulets with bullion loops and a raised bar of enamel.
   part('leather',arm);
   const shoulderDye=hero?ink:'#344362';
   const epaulet=loft([[4.521,.265,.256,-.016,shoulderDye,s*.835,.001,.023],
    [4.618,.326,.316,-.018,gold,s*.805,.002,.031],
    [4.652,.342,.329,-.019,shoulderDye,s*.803,.003,.042],
    [4.744,.332,.298,-.023,sea,s*.783,.003,.052],
    [4.834,.307,.262,-.031,shoulderDye,s*.726,.002,.043],
    [4.936,.217,.151,-.023,shoulderDye,s*.623,.001,.035],
    [4.963,.023,.043,-.004,null,s*.547]],m,3);
   part('metal',arm);
   strip((t,v)=>epaulet(t*tau,4.775+.029*v,.011),m,gold);
   for(let k=0;k<9;k++){
    const angle=s*(.152+.355*k);
    const loop=(t,v)=>{
     const a=angle+s*(.30*v+.028*sin(t*8));
     const r=.324+(k%2?.026:.044)*sin(PI*t*.8);
     return [s*(.8+.032*t)+sin(a)*r,4.652-t*(.082+.155*sin(k*.366))-.046*sin(PI*v)*t,-.019+r*cos(a)]
    };
    strip(loop,3,k%2?gold:bright)
   }
  }
  if(merchant&&paints){
   part('silk',arm);
   for(let k=0;k<4;k++){
    petals((x,y)=>sleeve(s*(.146+.395*k+x*.295),4.251+.096*cos(k*1.83)+y*.079,.028),k===1?1.23:.79,lite)
   }
  }
  const wristcloth=apron||sailor?skin:hero?sea:lining;
  part(apron||sailor?'skin':hero?'leather':'cloth',arm);
  const forearm=loft([
   [2.991,.111,.136,.124,lining,s*1.039],[3.051,.129,.149,.119,hero?gold:accent,s*1.035],
   [3.112,.129,.147,.106,wristcloth,s*1.034],[3.346,.141,.16,.069,wristcloth,s*1.018],
   [3.56,.173,.184,.003,tone(wristcloth,.88),s*.997],[3.642,.181,.191,-.027,tone(wristcloth,.93),s*.982],
   [3.71,.171,.183,-.04,tone(wristcloth,.97),s*.972],
   [3.798,.176,.176,-.052,null,s*.966]
  ],m);
  if(hero||formal){
   part('metal',arm);
   strip((t,v)=>forearm(tau*t,3.597+.067*v,.01),m,gold);
   strip((t,v)=>forearm(tau*t,3.523+.023*v,.01),m,gold);
   strip((t,v)=>forearm(s*(.96+.135*v),3.117+.481*t,.012),6,gold);
   if(hero)for(let j=0;j<3;j++)oval(forearm(s*1.55,3.223+j*.113,.006),.022,.039,.039,bright,6,3)
  }
  // Hands, curved slightly inward, with the four aligned knuckles and
  // thumb web turning under the palm. Short leather sailing gloves.
  const glove=hero||warrior,handColor=glove?ox:skin;
  part(glove?'leather':'skin',hand);
  loft([
   [2.704,.071,.127,.16,handColor,s*1.035],[2.779,.096,.17,.158,handColor,s*1.055],
   [2.904,.099,.167,.147,handColor,s*1.055],[2.999,.1,.133,.13,handColor,s*1.041],
   [3.073,.099,.123,.121,null,s*1.035]
  ],hero?10:7);
  if(hero)oval([s*1.138,2.869,.134],.022,.066,.073,gold,8,3);
  if(!warrior)part('skin',hand);
  for(let j=0;j<4;j++){
   const z=.274-.079*j,h=2.473+.029*abs(j-1)+.023*(j===3);
   const finger=warrior?ox:skin;
   loft([[h,.007,.008,z+.014,finger,s*.928],[h+.031,.029,.03,z+.014,finger,s*.946],
    [h+.101,.032,.034,z+.014,tone(finger,.87),s*1.009],
    [2.717,.04,.04,z,glove?ox:finger,s*1.048],[2.812,.037,.038,z-.005,null,s*1.049]],hero?7:5)
  }
  loft([[2.636,.01,.012,.309,handColor,s*.922],[2.729,.045,.043,.322,handColor,s*.935],
   [2.824,.057,.051,.302,handColor,s*.973],[2.936,.051,.065,.231,null,s*1.033]],hero?8:6)
 }
}
