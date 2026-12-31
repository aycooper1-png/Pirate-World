import {Color,Vector3} from 'three';
import {mix,features} from './likeness.js';
import {captainHeadwear} from '../painted-cast/captain-headwear.mjs';
const {PI,sin,cos,abs,sqrt,max,min}=Math,tau=2*PI;
const gold='#c08a4a',glint='#f3d594';
function tint(c,f){return new Color(c).multiplyScalar(f)}
function arc(a,b,c,d,t){
 const v=1-t;
 return a.map((x,j)=>v**3*x+3*v*v*t*b[j]+3*v*t*t*c[j]+t**3*d[j])
}
export function millinery(M,o){
 const {hero,skin,hair,female,elder,seed,job,east}=o;

 const {width,side,beard,hood}=features(o);
 const silver=hood&&female;
 const tone=silver?'#c3b7a7':elder?'#958c83':hero?o.uniform?mix(hair,'#46201b',.14):female?'#54242c':'#753824':mix(hair,'#46201b',.26);
 const base=mix(tone,'#140f1c',silver?.34:.45);
 const shine=mix(tone,silver?'#fff5ea':hero?o.uniform?mix(hair,'#ffd9a8',.55):female?'#b36140':'#e89250':'#bb794f',silver?.82:hero?.389:.224);
 const part=f=>M.part(f,'head');
 // Swept radial sections, also used for the curls, the hat and the backs of ears.
 function grid(n,m,loc,dye){
  let prior;
  for(let j=0;j<=m;j++){
   const t=j/m,row=[];
   for(let i=0;i<=n;i++){
    const u=i/n;
    row.push([loc(u,t),dye(u,t)]);
    if(prior&&i){
     const vs=[prior[i-1],prior[i],row[i],row[i-1]];
     M.quad(...vs.map(v=>v[0]),vs.map(v=>v[1]))
    }
   }
   prior=row
  }
 }
 const around=(x,y,z,w,h,d,c,n=12,m=7)=>grid(n,m,(u,t)=>[x+w*sin(PI*t)*sin(tau*u),y-h*cos(PI*t),z+d*sin(PI*t)*cos(tau*u)],(u,t)=>tint(c,.55+.65*t));
 function strand(fn,rad,c,steps=10,sides=5){
  let last,v;
  for(let j=0;j<=steps;j++){
   const t=j/steps,origin=new Vector3(...fn(t)),r=typeof rad==='function'?rad(t):rad;
   const axis=new Vector3(...fn(t+.0001)).sub(new Vector3(...fn(t-.0001))).normalize();
   if(!v)v=abs(axis.y)<.93?new Vector3(0,1,0):new Vector3(1,0,0);
   const w=axis.clone().cross(v).normalize();
   v=w.clone().cross(axis).normalize();
   const ring=Array.from({length:sides},(_,i)=>origin.clone().addScaledVector(w,r*cos(i*tau/sides)).addScaledVector(v,r*sin(i*tau/sides)).toArray());
   if(last)for(let k=0;k<sides;k++){
    const b=(k+1)%sides;
    M.quad(last[k],ring[k],ring[b],last[b],c)
   }
   last=ring
  }
 }
 // Each lock has a bevel, a raised crest and a thinner trailing edge.
 // Transport the width vector through the turn. A small twist breaks up
 // the repeated silhouette that comes from using circular sections.
 const broad=[[-1,-.06,.48],[-.76,.47,.66],[-.46,.76,.96],[-.35,.83,.82],[-.17,.914,1],
   [.04,1.02,1.04],[.38,.688,.81],[.84,.27,.61],[1,-.12,.52],[.16,-.73,.37]];
 const short=[[-1,-.06,.53],[-.67,.62,.78],[-.28,.91,1.03],[.038,1,.89],[.52,.6,.7],[1,-.13,.54],[.05,-.77,.41]];
 const fine=[[-1,-.05,.55],[-.23,.97,1.02],[.59,.51,.78],[1,-.08,.53],[0,-.75,.44]];
 function lock(a,b,c,d,r,facing,shade=base,thick=.54,sweep=0,paint=0){
  const path=t=>arc(a,b,c,d,t);
  const shape=o.plain||r<.036?fine:paint&&hero?broad:short;
  const n=shape.length,m=o.plain?4:paint?hero?11:8:r<.04?5:hero?8:6;
  const rows=[],guide=new Vector3(...facing).normalize();
  let old=null;
  for(let j=0;j<=m;j++){
   const t=j/m,v=new Vector3(...path(t+.0001)).sub(new Vector3(...path(t-.0001))).normalize();
   const axis=guide.clone().cross(v).normalize();
   if(old){
    if(old.dot(axis)<0)axis.negate();
    axis.lerp(old,.58).addScaledVector(v,-.58*old.dot(v)).normalize()
   }
   old=axis;
   const w=axis.clone().applyAxisAngle(v,sweep*(t-.31));
   const z=v.clone().cross(w).normalize();
   const size=r*(.36+.867*sin(PI*(.174+.826*t)))*(1-t**2.04)*min(1,.17+5*t);
   rows.push([new Vector3(...path(t)),w,z,size])
  }
  grid(n,m,(u,t)=>{
   const [p,w,z,size]=rows[Math.round(t*m)];
   const [x,y]=shape[Math.round(u*n)%n];
   return p.clone().addScaledVector(w,size*x).addScaledVector(z,size*thick*y).toArray()
  },(u,t)=>{
   const [x,y,value]=shape[Math.round(u*n)%n];
   const cut=max(0,y);
   const band=max(0,1-abs((t-.36-.12*x+.046*sin(a[1]*57))*4.1));
   const flare=abs(x+.28)<.2?.21:.035;
   const glow=cut*(flare+band*band*.28)*(paint?1:.49);
   return tint(mix(shade,shine,glow),value*(.58+.644*sin(PI*(.086+.91*t))))
  })
 }
 // Carved outer ear, warm concha, a single drop earring.
 for(const s of [-1,1]){
  part('skin');
  const x=s*.327*width;
  around(x,5.697,-.012,.062,.114,.068,mix(skin,'#993d2c',.19),9,5);
  around(x+s*.023,5.708,.03,.032,.071,.025,mix(skin,'#6f2827',.53),7,5);
  strand(t=>[x+s*(.015+.026*sin(t*PI)),5.782-.117*t,.042+.013*cos(t*PI)],t=>.015*(1-.6*t),skin,6,4);
  if((hero&&s===-1)||female&&!hood||job==='sailor'){
   part('metal');
   const px=x+s*.017;
   around(px,5.613,.028,.02,.021,.026,glint,7,4);
   strand(t=>[px+.033*cos(t*tau),5.565+.052*sin(t*tau),.028+.023*cos(t*tau)],.008,gold,12,4);
   if(hero)around(px,5.478,.028,.021,.048,.019,'#4dc3b5',7,4)
  }
 }
 part('hair');
 // Hairline, short temple fade and nape.
 const cap=(u,t)=>{
  const a=u*tau,front=cos(a),fall=1.671-.71*front+.103*max(0,1-abs(front)*2)+.031*sin(5*a);
  const b=t*fall;
  const swept=.48+.55*max(0,-front);
  const flow=.5+.5*cos(a*17+2.3*t+sin(7*a+t*5));
  const section=.5+.5*sin(PI*min(1,t*1.32));
  const f=!hood?(.031*flow+.022)*section*swept*max(0,1-abs(t-.54)*3.12):0;
  return [(.364*width+f)*sin(a)*sin(b),5.771+(.517+f)*cos(b),-.037+(.471+f)*cos(a)*sin(b)]
 };
 grid(hero?48:o.plain||hood?22:36,10,cap,(u,t)=>tint(base,(1.31-.41*t+.143*sin(tau*17*u+t*3.1))*(.95+.19*cos(tau*u))));
 const knot=job==='gardener'||!hero&&(east||seed%5===0);
 if(!hood&&!(hero&&female)){
  // The temple tuck and nape wrap behind the ear, leaving the helix exposed.
  for(const s of [-1,1]){
   lock([s*.265,6.039,.198],[s*.353,5.957,.146],[s*.347,5.765,.148],[s*.289,5.664,.178],.078,[s,0,.47],base,.45,-s*.49);
   lock([s*.257,5.982,.211],[s*.346,5.892,.203],[s*.316,5.831,.178],[s*.303,5.732,.217],.036,[s,0,.47],tone,.58,-s*.38);
   for(let i=0;i<3;i++){
    const y=5.94+i*.077;
    lock([s*(.267-i*.038),y+.01,.212],[s*.458,y+.079,.047],[s*.399,y+.021,-.218],[s*(.215-i*.065),y-.182,-.379],.088,[s,.23,0],i===2?tone:base,.49,.39*s,i===2)
   }
   for(let j=0;j<4;j++){
    const a=.134+j*.286,f=sin(a),g=cos(a),x=s*f,h=.037*sin(13*a+s),flow=.043*cos(17*a-s);
    if(hero){
     lock([x*.327,5.757,-.396*g],[x*.434,5.604,-.519*g],[x*.264+flow,5.481,-.376*g],
      [x*.266-.039,5.366+.035*j+h,-.286*g],.083,[x,0,-g],base,.328,.525*s);
     lock([x*.244,6.172,-.231*g],[x*.457+flow,6.015,-.548*g],[x*.446,5.793+h,-.578*g],
      [x*.291+.067,5.654+.025*j+h,-.41*g],.117,[x,.248,-g],base,.52,.671*s)
    }else{
     lock([x*.259,6.093,-.228*g],[x*.478+flow,5.918,-.638*g],[x*.406,5.606,-.518*g],
      [x*.261+.054,5.391+.039*j+h,-.313*g],.119,[x,.113,-g],base,.478,.596*s,j%2===1)
    }
   }
   lock([s*.237,6.017,.233],[s*.323,6.027,.251],[s*.406,5.873,.111],[s*.37,5.864,-.12],.069,[s,.153,.619],base,.539,s*.634);
   if(hero)lock([s*.176,6.067,.216],[s*.221,6.129,.374],[s*.336,5.962,.168],[s*.393,5.936,.05],.089,[s,.153,.613],base,.524,s*.646)
  }
  const crest=(a,b,c,d,r,thick=.55,dye=tone,twist=.21,face=[0,.65,1])=>lock(
    ...[a,b,c,d].map(([x,y,z])=>[side*x,y,z]),r,[side*face[0],face[1],face[2]],dye,thick,side*twist,1);
  if(!knot){
   // The front sweeps from the part across the brow. The terraces extend
   // around the side at the same angle and tuck back toward the crown.
   around(0,6.099,-.026,.359,.219,.377,base,14,7);
   for(const s of [-1,1]){
    const k=s*side;
    for(let i=0;i<3;i++){
     const u=i/2;
     lock([k*(.288-.156*u),5.983+.143*u,.141],[k*(.437-.172*u),6.175+.153*u,-.039],
      [k*(.363-.14*u),6.012+.23*u,-.359],[k*(.167-.163*u),5.817+.092*u,-.491],.131,[k*(1-u),.41+u,-.48],i===1?tone:base,.619,-k*.55,i===1)
    }
    lock([k*.253,6.125,-.194],[k*.201,6.082,-.482],[k*.006,5.912,-.549],[-k*.149,5.738,-.492],.126,[k*.59,.21,-1],base,.49,-k*.55,1)
   }
   crest([.104,6.175,.114],[.078,6.397,.127],[-.206,6.316,-.051],[-.245,6.101,-.377],.142,.65,tone,.79,[0,1,-.16]);
   crest([-.164,6.116,.246],[-.395,6.23,.247],[-.367,6.128,-.054],[-.411,6.168,-.221],.099,.53,base,.56,[-1,.682,.216]);
   crest([.2,6.019,.186],[.312,6.358,-.015],[-.084,6.358,-.247],[-.317,6.163,-.33],.167,.59,base,.68,[0,1,.2]);
   crest([.213,6.027,.172],[.21,6.415,.13],[-.177,6.329,-.034],[-.349,6.29,-.067],.144,.688,tone,-.32,[0,1,.39]);
   crest([.205,6.049,.221],[.072,6.443,.245],[-.27,6.18,.319],[-.458,6.258,.088],.156,.73,tone,-.31);
   crest([.167,6.053,.281],[.019,6.301,.372],[-.311,6.126,.302],[-.432,6.176,.168],.097,.63,base,-.24);
   crest([.19,6.078,.281],[.098,6.236,.462],[-.214,6.012,.43],[-.414,6.116,.191],.099,.656,tone,-.37);
   crest([.208,6.064,.286],[.111,6.144,.46],[-.157,5.982,.466],[-.312,6.024,.361],.053,.636,base,-.37);
   crest([.149,6.13,.249],[.195,6.007,.448],[-.079,6.066,.493],[-.123,5.926,.427],.046,.6,tone,-.51);
   crest([.171,6.081,.232],[.325,6.256,.272],[.359,6.062,.047],[.372,6.035,-.187],.138,.66,base,-.25,[.823,.84,.44]);
   crest([.189,6.038,.198],[.268,6.15,.359],[.399,5.956,.135],[.374,5.941,-.133],.109,.67,tone,-.25,[.54,.421,1]);
   crest([.2,6.014,.237],[.264,6.031,.326],[.333,5.908,.166],[.382,5.919,.114],.057,.68,base,.5);
   if(!o.plain){
    crest([.056,6.182,.269],[-.171,6.365,.256],[-.377,6.172,.078],[-.412,6.293,-.081],.039,.51,tone,.31);
    crest([-.166,6.073,.291],[-.357,6.202,.203],[-.408,6.071,.031],[-.431,6.135,-.138],.06,.53,tone,-.42,[-1,.7,.4]);
    crest([.14,6.128,.311],[.003,6.304,.464],[-.117,6.065,.462],[-.33,6.125,.323],.028,.56,tone,.12);
    crest([.239,6.11,.186],[.361,6.109,.125],[.386,5.912,-.079],[.332,5.911,-.31],.044,.54,tone,-.23,[1,.52,.4])
   }
  }else{
   // Short loose curls escape the cloth tie. The major locks are raked
   // back rather than following parallel slices across the forehead.
   for(let j=-2;j<=2;j++){
    const x=j*.124,h=.04*j*j-.022*j;
    lock([x,6.018-h*.32,.219-.027*j*j],[x*1.081-.084,6.395-h,.256],
     [x+.062,6.346-h*.74,-.322],[x*.22,6.072,-.458],.124,[x,1,.16],j===1?base:tone,.62,-x*.76,1)
   }
   crest([-.268,5.896,.147],[-.303,6.162,.329],[-.084,6.144,.415],[.071,6.195,.224],.119,.697,base,-.38);
   crest([-.124,5.987,.279],[-.049,6.206,.356],[.223,6.104,.387],[.357,5.97,.077],.115,.637,tone,-.36);
   crest([-.267,5.965,.09],[-.334,6.228,.241],[-.031,6.132,.443],[.183,6.171,.176],.101,.677,tone,-.42);
   crest([-.277,5.897,.186],[-.223,6.165,.379],[.013,5.992,.424],[.115,6.025,.335],.079,.581,base,-.57);
   crest([-.162,5.977,.224],[-.153,6.049,.451],[.113,5.977,.394],[.079,5.844,.39],.039,.55,tone,.32);
   if(!o.plain)crest([-.183,5.981,.23],[-.045,6.092,.447],[.082,6.053,.399],[.143,6.019,.352],.027,.68,tone,-.45)
  }
  if(knot||female){
   around(0,6.056,-.469,.166,.173,.148,base);
   for(let i=0;i<4;i++){
    const a=i*PI*.5+.219;
    const loop=(x,y,z)=>[x*cos(a)-y*sin(a),6.049+x*sin(a)+y*cos(a),-.46+z];
    lock(loop(-.131,-.086,.073),loop(-.22,.196,.024),loop(.108,.239,-.186),loop(.135,-.065,-.097),.11,[-sin(a),cos(a),-1],tone,.66,.424,1)
   }
   part('metal');strand(t=>[.177*cos(t*tau),6.029+.149*sin(t*tau),-.389+.063*sin(t*tau)],.021,gold,16,5);part('hair')
  }
 }
 if(hero&&!female&&!o.marine&&!o.headwear){
  // A folded claret sash threaded below the forelock, with tucked tails.
  part('silk');
  const sash=(u,t)=>{
   const a=tau*u,v=cos(a),sn=sin(a),r=.382+.015*sin(PI*t)+.005*sin(2*tau*t+.9*sn);
   return [r*sn,5.796+.134*v+.093*t+.036*sn-.018*sin(t*PI+a*2),-.045+(r+.088)*v]
  };
  grid(50,7,sash,(u,t)=>tint('#992834',.73+.29*sin(t*tau*1.8+3*sin(8*u))+.19*t));
  strand(t=>sash(t,.13),.004,'#c46d48',56,4);
  around(.232,5.734,-.426,.11,.081,.068,'#a02934',10,6);
  for(let i=0;i<2;i++){
   const path=t=>arc([.216,5.732,-.425],[.38,5.657,-.474],[.328+.301*i,5.41+.416*i,-.61],[.468+.18*i,5.212+.309*i,-.48-.19*i],t);
   grid(5,10,(u,t)=>{
    const [x,y,z]=path(t),a=u-.5;
    return [x+.105*a,y+a*.123*(i?-1:.33)+.086*a*a*t,z+a*.096+.019*sin(tau*u+t)]
   },(u,t)=>tint(i?'#862331':'#a62b32',.81+.29*cos(u*tau+t*5)))
  }
  part('metal');strand(t=>[.268+.059*sin(t*tau),5.692+.047*cos(t*tau),-.466+.036*sin(t*tau)],.013,gold,17,5);
  part('hair')
 }
 if(hero&&female&&!o.marine){
  // A storm-felt tricorn, cut over a claret kerchief. The crown shares
  // the same seat as the rim and pitches very slightly over the right eye.
  const felt='#222435',leather='#4b3025',band='#802336';
  for(const s of [-1,1]){
   lock([.197*s,5.978,.226],[.359*s,5.819,.221],[s*.222,5.639,.254],[s*.331,5.367,.319],.07,[s,.21,.65],tone,.621,.588*s,1);
   lock([.231*s,5.951,.224],[.37*s,5.819,.196],[s*.251,5.558,.234],[s*.222,5.484,.352],.03,[s,.21,.65],base,.539,.318*s);
   lock([.259*s,5.972,-.117],[.416*s,5.745,-.219],[.304*s,5.446,-.107],[.407*s,5.196,-.201],.141,[s,0,0],tone,.55,.73*s,1);
   lock([.221*s,5.95,-.184],[.482*s,5.688,-.312],[.29*s,5.388,-.361],[.474*s,5.256,-.408],.135,[s,0,-.6],base,.54,.554*s,1);
   lock([.243*s,5.928,-.125],[.433*s,5.692,-.124],[.289*s,5.442,-.01],[.366*s,5.241,-.098],.078,[s,.093,.368],tone,.58,.627*s,1);
   lock([.294*s,5.815,-.134],[.439*s,5.652,-.241],[.359*s,5.376,-.129],[.471*s,5.277,-.207],.069,[s,0,.077],tone,.54,.679*s,1)
  }
  for(let i=-3;i<=3;i++){
   const a=.356*i,b=sin(a),c=cos(a),d=.12*sin(17*a);
   lock([.337*b,5.993,-.351*c],[.389*b+d,5.73,-.617*c],[.419*b+.12-d,5.448,-.536*c],[.356*b+.084-d,5.204+.068*sin(19*a),-.381*c],.131,[b,0,-c],i%2?base:tone,.571,.593,1);
   if(i%2)lock([b*.325,5.761,-.297*c],[b*.445+.13,5.628,-.627*c],[b*.462+.103,5.431,-.533*c],[b*.412-.065,5.247,-.53*c],.058,[b,0,-c],tone,.607,.8,1)
  }
  lock([-.191,5.997,.236],[-.169,5.872,.461],[.102,6.024,.432],[.183,5.819,.312],.059,[0,0,1],tone,.53,-.47,1);
  lock([-.182,5.972,.261],[-.097,5.846,.442],[.073,5.95,.373],[.114,5.818,.379],.024,[0,0,1],base,.66,-.27)
  if(!o.headwear){
  part('silk');
  const seat=(u,r,h)=>{
   const a=tau*u,x=sin(a),z=cos(a);
   return [x*r,5.965+.052*x+.025*z+h,-.044+z*(r+.061)]
  };
  grid(48,7,(u,t)=>seat(u,.371+.018*sin(PI*t),-.049+.19*t+.014*sin(t*PI+tau*u)),
   (u,t)=>tint(band,.98+.26*sin(u*9.4+t*12)));
  grid(48,10,(u,t)=>{
   const k=sqrt(1-t*t),a=u*tau;
   return [.393*k*sin(a),6.017+.369*t+k*(.052*sin(a)+.025*cos(a)),-.044+.454*k*cos(a)]
  }, (u,t)=>tint(felt,.61+.77*t));
  const lip=(u,t)=>{
   const a=u*tau,curl=.5+.5*cos(a*3-.19);
   const r=.354+.355*t+.112*t*(1-curl)-.23*t*t*curl;
   return seat(u,r,.072-.181*t+.151*t*t+.343*t**2.54*curl)
  };
  part('leather');
  grid(72,12,lip,(u,t)=>tint(felt,.64+.52*t+.22*cos(u*19)));
  strand(t=>lip(t,1),.025,leather,84,7);
  part('silk');strand(t=>lip(t,.998),.019,'#b98652',84,6);
  strand(t=>lip(t,.91),.006,gold,84,5);
  part('metal');
  const [px,py,pz]=lip(.012,.814);
  around(px,py,pz+.012,.089,.098,.026,gold,10,5);
  around(px,py,pz+.035,.067,.071,.018,'#163b48',10,5);
  for(let j=0;j<8;j++){
   const p=(a,r,z)=>[px+r*sin(a),py+r*cos(a),pz+z];
   const a=j*PI/4;
   M.tri(p(a-.74,.021,.058),p(a+.74,.021,.058),p(a,j%2?.049:.09,.062),j%2?gold:glint)
  }
  around(px,py,pz+.063,.02,.021,.017,'#34bcba',8,4);
  part('silk');
  const stem=t=>arc([-.478,6.02,.047],[-.642,6.57,.09],[-.38,6.607,-.327],[-.612,6.651,-.46],t);
  grid(8,23,(u,t)=>{
   const [x,y,z]=stem(t),v=2*u-1,d=v*.117*(1-.17*cos(53*t))*sin(PI*t)**.76;
   return [x+d,y-.085*abs(d)*4+.039*sin(23*t)*d,z+.62*d]
  },(u,t)=>tint(mix('#137e84','#7fc6b1',t*t),u<.5?.62:1.03));
  strand(stem,t=>.01*(1-.92*t),'#deba73',21,5)
  }
 }
 if(hero&&!o.marine&&o.headwear)captainHeadwear(M,o,true);
 if(beard){
  // Lay continuous growth from the sideburns to the chin. The grazing
  // side planes curve under the jaw, leaving the lower lip uncovered.
  const tuft=(a,t)=>{
   const v=abs(a),w=1-t;
   const x=(.335*w+.216*t+.028*sin(PI*t))*sin(a*1.54);
   const top=5.424+.317*v**1.418+.025*max(0,1-abs(a)*13);
   const y=top*w+(5.221+.218*v**2)*t;
   const z=.036+.326*cos(1.515*a)+.042*sin(t*PI)-.054*t**3-.087*v*t;
   return [width*x,y,z]
  };
  grid(hero?36:20,7,(u,t)=>tuft(2*u-1,t),(u,t)=>tint(base,.79-.39*t+.1*sin(68*u)));
  around(0,5.371,.212,.22,.135,.136,base,14,6);
  for(let j=-4;j<=4;j++){
   const a=j*.215,h=tuft(a,0),b=tuft(a,.37),c=tuft(a*.948,.767),d=tuft(a*.812,1);
   d[1]+=.017*sin(j*7)+.025*abs(a)-.009;
   c[0]+=.021*sin(j*7);d[0]*=.743;d[2]-=.017;
   h[2]-=.021;h[1]+=.008;
   b[2]+=.013*sin(j*3.23);
   lock(h,b,c,d,.064+.014*(1-abs(a)),[a*1.45,-.1,1-abs(a)],base,.487,.31,j%2===0&&hero)
  }
  for(const s of [-1,1]){
   lock([.257*s,5.673,.005],[.341*s,5.548,-.064],[.278*s,5.422,.017],[s*.123,5.301,.223],.122,[s,-.436,0],base,.497,.23);
   lock([.326*s,5.749,.106],[.354*s,5.589,.077],[.313*s,5.441,.209],[s*.112,5.321,.298],.077,[s,0,.431],base,.53,.49*s,1);
   lock([.244*s,5.598,.153],[.312*s,5.535,.244],[.228*s,5.407,.329],[.071*s,5.282,.362],.071,[s,0,.58],base,.473,.453*s);
   lock([.276*s,5.666,.125],[.376*s,5.578,.109],[.311*s,5.418,.256],[s*.134,5.274,.339],.073,[s,0,.433],base,.484,.69*s);
   lock([.299*s,5.61,.186],[.291*s,5.53,.219],[.263*s,5.405,.34],[s*.107,5.286,.352],.059,[s,0,.717],base,.56,.63*s,1);
   lock([.298*s,5.619,.155],[.299*s,5.568,.21],[.267*s,5.456,.292],[s*.231,5.439,.333],.041,[s,0,.7],base,.42,.221*s);
   lock([.001*s,5.555,.355],[.053*s,5.558,.422],[.12*s,5.511,.388],[.204*s,5.474,.316],.047,[0,0,1],base,.661,.39*s,1);
   lock([.009*s,5.548,.353],[.036*s,5.553,.407],[.125*s,5.507,.411],[.172*s,5.452,.329],.023,[0,0,1],base,.533,.56*s)
  }
 }
 if(hood){
  // The arched cowl is one shell from collar to peak. Roll its front
  // opening over a dark lining. Part the silver fringe inside the hood.
  for(const s of [-1,1]){
   lock([s*.008,6.222,.14],[s*.091,6.045,.434],[s*.265,5.964,.34],[s*.275,5.672,.225],.093,[s*.41,.224,1],tone,.607,.29*s,1);
   lock([s*.048,6.154,.115],[s*.047,6.023,.432],[s*.236,5.928,.398],[s*.259,5.729,.259],.064,[s*.31,.29,1],base,.55,.59*s,1);
   lock([s*.216,5.988,.196],[s*.299,5.757,.241],[s*.243,5.448,.271],[s*.346,5.214,.358],.088,[.47*s,0,1],base,.61,-.48*s,1);
   lock([s*.251,5.946,.154],[s*.317,5.632,.297],[s*.236,5.451,.296],[s*.274,5.131+.066*s,.359],.062,[.41*s,0,1],tone,.654,.48*s,1);
   lock([s*.172,6.021,.178],[s*.264,5.848,.342],[s*.317,5.718,.345],[s*.234,5.443,.32],.038,[s*.327,0,1],tone,.611,.481*s,1);
   lock([s*.038,6.119,.21],[s*.079,6.049,.44],[s*.256,5.909,.397],[s*.247,5.823,.326],.024,[s*.4,.23,1],tone,.646,.135)
  }
  M.part('cloth','neck');
  const velvet=o.b?.culture==='roma'?'#412735':'#523650';
  // Profiles at successive heights, from shoulder to crown.
  const sections=[
   [4.934,.593,.495,.944],[5.118,.55,.495,1.02],[5.28,.545,.506,1.1],[5.37,.528,.567,1.081],
   [5.581,.474,.53,.986],[5.818,.457,.547,.923],[5.973,.428,.568,.777],
   [6.112,.388,.531,.58],[6.212,.33,.449,.353],[6.267,.268,.391,.12],
   [6.29,.226,.335,0],[6.343,.146,.196,0],[6.371,0,0,0]
  ];
  const cowl=(u,t,pad=0)=>{
   const j=t*(sections.length-1),k=max(0,min(sections.length-2,Math.floor(j))),d=j-k;
   const [y,w,r,cut]=sections[k].map((v,i)=>v*(1-d)+sections[k+1][i]*d);
   const a=cut+(tau-2*cut)*u,v=cos(a),fold=(.038*cos(a*7+t*4)+.021*sin(a*4-t*5))*(1-t);
   if(t>.9999)return [0,6.371+pad,-.07];
   return [(w+fold+pad)*sin(a),y+.024*v-.054*max(0,(t-.707)*3.4)*v,-.07+(r+fold+pad)*v+.121*max(0,v)**3]
  };
  grid(34,12,cowl,(u,t)=>tint(velvet,.58+.51*t+.129*sin(u*41+4*t)+.09*cos(u*17-t*6)));
  grid(34,12,(u,t)=>cowl(u,t,-.039),()=>tint(velvet,.245));
  for(const s of [0,1]){
   const rim=(t,r)=>cowl(s,t*.83333333,r);
   grid(3,18,(u,t)=>rim(t,-.04+.041*u),(u,t)=>tint(velvet,.22+.42*u));
   strand(t=>rim(t,-.013),.027,tint(velvet,1.41),20,6);
   M.part('silk','neck');strand(t=>rim(t,.022),.008,'#bb8856',20,4);M.part('cloth','neck')
  }
 }
}
